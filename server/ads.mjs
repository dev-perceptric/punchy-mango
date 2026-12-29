// Everything Punchy Mango does in people's ad accounts, through Zernio.
// Three rules hold everywhere here: people only reach their own ad accounts, no change is sent before someone says yes to it,
// and nothing is sent that would take an ad account past its daily limit.
// Their plan says how many ad accounts it works on and, on Free, how many tasks it does in a month.
import { aimOf, campaignBody, formBody } from './campaigns.mjs';
import { checkLink } from './links.mjs';
import { QUIET_MS, STAYS_MS } from './plans.mjs';
import { ZernioError } from './zernio.mjs';

// `login` is what Zernio needs to know for each one. Pinterest and Amazon share every ad account of the login.
export const PLATFORMS = [
  { id: 'metaads', name: 'Meta', also: 'Facebook and Instagram', answers: ['facebook', 'instagram'], login: { hostedSelection: true, pickAdAccounts: true } },
  { id: 'googleads', name: 'Google', also: 'Search, YouTube and more', answers: ['google'], login: { pickAdAccounts: true } },
  { id: 'tiktokads', name: 'TikTok', answers: ['tiktok'], login: { pickAdAccounts: true } },
  { id: 'linkedinads', name: 'LinkedIn', answers: ['linkedin'], login: { hostedSelection: true, pickAdAccounts: true } },
  { id: 'pinterestads', name: 'Pinterest', answers: ['pinterest'], login: { hostedSelection: true } },
  { id: 'snapchatads', name: 'Snapchat', answers: ['snapchat'], login: { pickAdAccounts: true } },
  { id: 'redditads', name: 'Reddit', answers: ['reddit'], login: { pickAdAccounts: true } },
  { id: 'microsoftads', name: 'Microsoft', also: 'Bing search', answers: ['microsoft'], login: { pickAdAccounts: true } },
  { id: 'amazonads', name: 'Amazon', answers: ['amazon'], login: {} },
  { id: 'appleads', name: 'Apple', also: 'App Store', answers: ['apple'], login: { pickAdAccounts: true } },
];
export const FIRST_DAILY_LIMIT = 50;
const MOST_DAILY_LIMIT = 100_000;
const MOST_CHANGES = 20;
const MOST_FORMS = 10;
const MOST_LEADS = 100;
const JOB_MS = 50_000;
const DAY_MS = 24 * 60 * 60_000;
const WAITS_MS = 7 * DAY_MS;
const BEHIND_MS = 15 * 60_000;

const many = (n, what) => `${n} ${what}${n === 1 ? '' : 's'}`;
const dayOf = (at) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' }).format(at);
const no = (problem, code = 'bad') => Object.assign(new Error(problem), { problem, code });
const part = encodeURIComponent;
const words = (value, most = 3000) => (typeof value === 'string' && value.trim() ? value.trim().slice(0, most) : undefined);
const nameOf = (answers) => PLATFORMS.find((p) => p.answers.includes(answers))?.name ?? answers;
export const money = (amount, currency) => { try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency || 'USD' }).format(amount); } catch { return `${amount} ${currency}`; } };

// What a budget can cost in a day. A budget for a whole campaign is spread over its days, or counted in full when it has no end.
export const daily = (budget, schedule) => {
  if (!budget || !(budget.amount > 0)) return 0;
  if (budget.type !== 'lifetime') return budget.amount;
  const days = (Date.parse(schedule?.endDate) - Date.parse(schedule?.startDate)) / DAY_MS;
  return days >= 1 ? budget.amount / days : budget.amount;
};

// The most a day can cost, once `plans` have happened. A plan says what gets switched on or off and which budgets change.
export const dailyTotal = ({ campaigns, sets }, plans) => {
  const on = {}; const budget = {};
  for (const plan of plans) { Object.assign(on, plan.on); Object.assign(budget, plan.budget); }
  const c = Object.fromEntries(campaigns.map((x) => [`c:${x.id}`, x])); const s = Object.fromEntries(sets.map((x) => [`s:${x.id}`, x]));
  const runs = (key, row) => on[key] ?? row?.on ?? false;
  let total = 0;
  for (const key of new Set([...Object.keys(c), ...Object.keys(on).filter((k) => k.startsWith('c:'))])) if (runs(key, c[key])) total += budget[key] ?? c[key]?.daily ?? 0;
  for (const key of new Set([...Object.keys(s), ...Object.keys(on).filter((k) => k.startsWith('s:'))])) {
    const parent = s[key]?.campaign && `c:${s[key].campaign}`;
    if (runs(key, s[key]) && (!parent || runs(parent, c[parent]))) total += budget[key] ?? s[key]?.daily ?? 0;
  }
  return Math.round(total * 100) / 100;
};

const PAGE = /^(linkurl|link|finalurls?|destinationurl|landingpageurl|websiteurl|calltoactionlink)$/i;
// The pages an ad sends people to, wherever its platform keeps them.
export const linksIn = (value, found = new Set()) => {
  if (Array.isArray(value)) value.forEach((v) => linksIn(v, found));
  else if (value && typeof value === 'object') for (const [key, inner] of Object.entries(value)) {
    if (PAGE.test(key)) for (const link of [inner].flat()) { if (typeof link === 'string' && /^https?:\/\//.test(link)) found.add(link); }
    if (inner && typeof inner === 'object') linksIn(inner, found);
  }
  return [...found];
};

const inGroups = async (list, size, work) => { const out = []; for (let i = 0; i < list.length; i += size) out.push(...await Promise.all(list.slice(i, i + size).map(work))); return out; };

export const createAds = ({ store, zernio, publicUrl, fileFor, check = checkLink, pollMs = 2000, now = Date.now }) => {
  const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });
  // Zernio's reasons are about the request, so they're worth passing on. The rest stay plain.
  const ask = async (work) => {
    try { return await work(); } catch (error) {
      if (!(error instanceof ZernioError)) throw error;
      if ([401, 403].includes(error.status) && error.code !== 'ads_allowance_exceeded') { console.error('Zernio refused:', error.code); throw no('That ad account isn’t letting us in. Connect it again.', 'reconnect'); }
      throw no(error.status >= 400 && error.status < 500 ? error.message : 'The ad platform didn’t answer. Try again in a minute.', error.code);
    }
  };
  const starting = new Map();
  const mine = async (account) => {
    const held = store.adsOf(account);
    if (held) return held;
    // Two requests at once still make one profile.
    if (!starting.has(account)) starting.set(account, (async () => {
      const [found] = (await zernio.get('/profiles', { externalId: account })).data.filter((p) => p.externalId === account);
      store.startAds(account, (found ?? await zernio.post('/profiles', { name: `Customer ${account.slice(0, 8)}`, externalId: account })).id, FIRST_DAILY_LIMIT);
      return store.adsOf(account);
    })().finally(() => starting.delete(account)));
    return starting.get(account);
  };
  // Which of these ad accounts have a place in the plan. One that was worked on lately keeps its place even when it's
  // disconnected, so nobody can pass many ad accounts through one place.
  const places = (account, list) => {
    const most = store.planOf(account).adAccounts; const here = new Set(list.map((a) => a.id));
    const lines = store.picks(account); const holding = lines.filter((p) => p.used && (here.has(p.id) || p.workedAt > now() - STAYS_MS)).slice(0, most);
    return { most, lines, used: new Set(holding.map((p) => p.id)), stays: new Map(holding.filter((p) => p.workedAt > now() - STAYS_MS).map((p) => [p.id, p.workedAt + STAYS_MS])) };
  };
  // New ad accounts take the free places by themselves, in the order the platform lists them.
  const adAccountsOf = async (account) => {
    const held = store.adsOf(account);
    if (!held) return [];
    const list = await zernio.all('/ad-accounts', { profileId: held.profile });
    const { most, lines, used } = places(account, list); const known = new Set(lines.map((p) => p.id));
    for (const a of list) if (used.size < most && !known.has(a.id)) { store.pick(account, a.id, true); used.add(a.id); store.welcome(account, `${a.platform}:${a.platformAdAccountId}`); }
    return list.map((a) => ({ ...a, used: used.has(a.id) }));
  };
  // Only ad accounts with a place in the plan can be worked on.
  const placed = (account, home) => {
    if (!home.used) { const plan = store.planOf(account); throw no(`${home.name ?? 'That ad account'} isn’t one of the ${many(plan.adAccounts, 'ad account')} in use on your ${plan.name} plan. Choose which ones to use at ${publicUrl}/ads.`, 'plan'); }
    store.workedOn(account, home.id);
    return home;
  };
  const adAccount = async (account, id) => placed(account, (await adAccountsOf(account)).find((a) => a.id === id || a.platformAdAccountId === id) ?? (() => { throw no('No connected ad account has that id. List the ad accounts first.'); })());
  // One look at the ads, or one set of suggestions, is one task. One that didn't work isn't counted.
  const task = async (account, work) => {
    if (!store.takeTask(account)) { const plan = store.planOf(account); throw no(`You’ve used all ${plan.tasks} tasks on the ${plan.name} plan this month. You get new ones on ${dayOf(plan.next)}. Paid plans have no task limit: ${publicUrl}/#pricing`, 'plan'); }
    try { return await ask(work); } catch (error) { store.giveTask(account); throw error; }
  };
  const loginsOf = (profile) => zernio.all('/accounts', { profileId: profile, category: 'ads' });

  // The login an ad account came in through. Lead forms belong to the login, not to the ad account.
  const loginOf = async (account, home) => {
    const { profile } = await mine(account); const kind = PLATFORMS.find((p) => p.answers.includes(home.platform)).id;
    const logins = (await loginsOf(profile)).filter((l) => l.platform === kind);
    if (logins.length > 1) for (const l of logins) if ((await zernio.all('/ad-accounts', { profileId: profile, connectionId: l.id })).some((a) => a.id === home.id)) return l.id;
    return logins[0]?.id ?? (() => { throw no('That ad account isn’t letting us in. Connect it again.', 'reconnect'); })();
  };
  const needsForms = (home) => { if (!['Meta', 'LinkedIn', 'TikTok'].includes(nameOf(home.platform))) throw no(`${nameOf(home.platform)} has no lead forms here. Meta, LinkedIn and TikTok do.`); };
  const formsAt = (home, page) => (nameOf(home.platform) === 'Meta' ? { pageId: page } : { adAccountId: home.platformAdAccountId });
  // Asks Zernio not to keep what people type into lead forms, so it's read from the platform each time.
  const keepNoLeads = async (account) => { const { profile } = await mine(account); await zernio.patch(`/profiles/${part(profile)}`, { contentRetention: 'none' }).catch((error) => { console.error('Couldn’t switch off keeping leads:', error.code); }); };
  // The tracking tag a sales campaign counts with. With several, the person picks.
  const pixelFor = async (home, wanted, code) => {
    const tags = await zernio.all('/tracking/tags', { adAccountId: home.id }); const live = tags.filter((t) => t.status !== 'inactive'); const names = (some) => some.map((t) => `${t.name} (${t.id})`).join(', ');
    const pixel = wanted ? tags.find((t) => t.id === wanted || t.siteTagId === wanted) : live.length === 1 ? live[0] : tags.length === 1 ? tags[0] : null;
    if (!tags.length) throw no(`This ad account has no tracking tag, so ${nameOf(home.platform)} can’t tell when someone buys or signs up. Put its tag on your site first, or pick the goal traffic.`);
    if (!pixel) throw no(`${wanted ? 'No tracking tag has that id.' : 'There’s more than one tracking tag.'} Say which one to count with: ${names(tags)}.`);
    const counted = home.platform === 'tiktok' && Array.isArray(pixel.events) ? pixel.events.filter((e) => e.optimizationEvent && e.custom !== true) : null;
    if (counted && !counted.some((e) => e.optimizationEvent === code)) throw no(`The TikTok tag “${pixel.name}” doesn’t count that yet. ${counted.length ? `It counts: ${counted.map((e) => e.name).join(', ')}.` : 'It isn’t counting anything yet.'} Set it up in TikTok first, or pick another event.`);
    return pixel;
  };

  // Reads one campaign, ad set or ad, and makes sure it's in this person's own ad account.
  const PLACES = { campaign: 'campaigns', ad_set: 'ad-sets', ad: 'ads' };
  const target = async (account, type, id) => {
    if (!PLACES[type] || typeof id !== 'string' || !id) throw no('Say which campaign, ad set or ad.');
    const [row, own] = await Promise.all([zernio.get(`/${PLACES[type]}/${part(id)}`, type === 'ad' ? { include: 'details' } : {}).catch((error) => { if ([400, 404].includes(error.status)) return null; throw error; }), adAccountsOf(account)]);
    const home = row && own.find((a) => a.platformAdAccountId === row.platformAdAccountId && nameOf(a.platform) === nameOf(row.platform));
    if (!home) throw no(`No ${type.replace('_', ' ')} of yours has that id.`);
    return { row, home: placed(account, home) };
  };

  // What can spend in an ad account right now.
  const spending = async (profile, home) => {
    const at = `/ad-accounts/${part(home.id)}`;
    const [active, sets] = await Promise.all([zernio.all(`${at}/campaigns`, { profileId: profile, status: 'active', includeMetrics: false }), zernio.all(`${at}/ad-sets`, { status: 'not_deleted' })]);
    const campaigns = await inGroups(active, 8, async (c) => { const full = await zernio.get(`/campaigns/${part(c.id)}`); return { id: c.platformCampaignId, on: true, daily: daily(full.budget, full.schedule) }; });
    return { campaigns, sets: sets.map((s) => ({ id: s.platformAdSetId, campaign: s.platformCampaignId, on: s.status === 'active', daily: daily(s.budget, s.schedule) })) };
  };
  // Our own changes from the last few minutes are added in, because the list can be behind them.
  const checkLimit = async (account, home, plans) => {
    if (!plans.some((p) => p.costs)) return;
    const { profile, dailyLimit } = await mine(account);
    const total = dailyTotal(await spending(profile, home), [...store.doneSince(account, home.id, Date.now() - BEHIND_MS), ...plans]);
    if (total > dailyLimit) throw no(`That could spend ${money(total, home.currency)} a day in ${home.name ?? 'this ad account'}, and your limit is ${money(dailyLimit, home.currency)}. You can change the limit at ${publicUrl}/ads.`, 'over_limit');
  };

  const shown = (row) => ({ id: row.id, text: row.text, status: row.status === 'waiting' && row.at < Date.now() - WAITS_MS ? 'old' : row.status, problem: row.problem, at: row.at });
  const hold = async (account, home, { method, path, body, text, plan }) => {
    const { id } = await zernio.stage(method, path, body);
    store.addChange({ id, account, adAccount: home.id, text: `${nameOf(home.platform)}: ${text}`, plan });
    return shown(store.change(account, id));
  };

  // Turns one asked-for change into the write it needs, the words people see, and what it does to spend.
  const prepare = async (account, asked) => {
    const type = asked?.type; const { row, home } = await target(account, type, asked?.id);
    const kind = type.replace('_', ' '); const name = `“${row.name ?? 'No name'}”`; const path = `/${PLACES[type]}/${part(row.id)}`;
    const key = type === 'campaign' ? `c:${row.platformCampaignId}` : type === 'ad_set' ? `s:${row.platformAdSetId}` : null;
    if (asked.action === 'pause') return { home, method: 'PATCH', path, body: { status: 'paused' }, text: `Pause the ${kind} ${name}`, plan: { on: key ? { [key]: false } : {} } };
    if (asked.action === 'resume') {
      const plan = { costs: true, on: {}, budget: {} };
      if (type === 'campaign') { plan.on[key] = true; plan.budget[key] = daily(row.budget, row.schedule); }
      if (type === 'ad_set') { plan.on[key] = true; plan.budget[key] = daily(row.budget, row.schedule); }
      if (type !== 'campaign' && row.platformCampaignId) {
        // Switching on one ad can start its campaign spending, even when the list shows that campaign as stopped.
        const [found] = (await zernio.get(`/ad-accounts/${part(home.id)}/campaigns`, { campaignId: row.platformCampaignId, limit: 1 })).data;
        const parent = found && await zernio.get(`/campaigns/${part(found.id)}`);
        if (parent) { plan.on[`c:${row.platformCampaignId}`] = true; plan.budget[`c:${row.platformCampaignId}`] = daily(parent.budget, parent.schedule); }
      }
      return { home, method: 'PATCH', path, body: { status: 'active' }, text: `Switch on the ${kind} ${name}`, plan };
    }
    if (asked.action === 'budget') {
      const amount = Math.round(Number(asked.daily_budget) * 100) / 100;
      if (type === 'ad') throw no('Budgets live on the campaign or the ad set, not on one ad.');
      if (!(amount > 0)) throw no('Say the new daily budget.');
      if (!row.budget) throw no(type === 'campaign' ? 'This campaign’s budgets are on its ad sets. Change those instead.' : 'This ad set’s budget is on its campaign. Change that instead.');
      if (row.budget.type === 'lifetime') throw no('This one has a budget for its whole run, not a daily one. Change it on the ad platform.');
      return { home, method: 'PATCH', path, body: { budget: { amount, type: 'daily' } }, text: `Change the daily budget of ${name} from ${money(row.budget.amount, home.currency)} to ${money(amount, home.currency)}`, plan: { costs: amount > row.budget.amount, on: {}, budget: { [key]: amount } } };
    }
    if (asked.action === 'link') {
      const link = words(asked.link); if (type !== 'ad') throw no('Links are on ads. Say which ad.');
      if (!link || !URL.canParse(link) || new URL(link).protocol !== 'https:') throw no('The new link needs to start with https://');
      return { home, method: 'PATCH', path, body: home.platform === 'google' ? { finalUrls: [link] } : { creative: { linkUrl: link } }, text: `Send ${name} to ${link}`, plan: { on: {} } };
    }
    if (asked.action === 'words') {
      const creative = Object.fromEntries([['headline', words(asked.headline)], ['body', words(asked.body)]].filter(([, v]) => v));
      if (type !== 'ad' || !Object.keys(creative).length) throw no('Say which ad, and its new headline or text.');
      if (home.platform === 'google') throw no('Google keeps lists of headlines. Make a new ad instead.');
      return { home, method: 'PATCH', path, body: { creative }, text: `Rewrite ${name}: ${Object.values(creative).join(' / ')}`, plan: { on: {} } };
    }
    throw no('Pick pause, resume, budget, link or words.');
  };

  const settle = async (jobId) => {
    for (const until = Date.now() + JOB_MS; Date.now() < until; await wait(pollMs)) {
      const job = await zernio.get(`/jobs/${part(jobId)}`);
      if (job.status === 'succeeded') return { status: 'done' };
      if (job.status === 'failed') return { status: 'failed', problem: job.errors?.[0]?.message ?? 'The ad platform turned it down.' };
    }
    return { status: 'done', problem: 'It was sent and is still being set up.' };
  };
  const sendOne = async (account, id) => {
    const row = store.change(account, id);
    if (!row) return { id, text: '', status: 'failed', problem: 'No change of yours has that id.' };
    if (row.status !== 'waiting' || shown(row).status === 'old') return shown(row);
    const plan = JSON.parse(row.plan);
    try { await ask(async () => checkLimit(account, await adAccount(account, row.ad_account), [plan])); } catch (error) { if (error.problem) return { ...shown(row), problem: error.problem }; throw error; }
    if (!store.takeChange(account, id)) return shown(store.change(account, id));
    try {
      const answer = await zernio.post(`/ads/changes/${part(id)}/confirm`);
      const job = answer?.job?.id ?? (answer?.progress ? answer.id : null);
      const end = job ? await settle(job).catch(() => ({ status: 'unknown', problem: 'It was sent, but we lost track of it. Check it on the ad platform.' })) : { status: answer?.status === 'failed' ? 'failed' : 'done', problem: answer?.error?.message };
      store.endChange(id, end.status, end.problem);
    } catch (error) {
      if (!(error instanceof ZernioError)) { store.endChange(id, 'unknown', 'Something broke while sending it. Check it on the ad platform.'); throw error; }
      // It changed on the platform since it was suggested, so nothing was sent and it needs a fresh look.
      if (error.code === 'change_target_changed') store.endChange(id, 'waiting', 'This changed on the ad platform since it was suggested. Look again, then approve it.');
      else if (error.status === 0 || error.status >= 500 || error.code === 'change_outcome_unknown') store.endChange(id, 'unknown', 'It was sent, but no answer came back. Check it on the ad platform.');
      else store.endChange(id, 'failed', error.message);
    }
    return shown(store.change(account, id));
  };
  // Two approvals at once wait for each other, so together they can't slip past the limit.
  const lines = new Map();
  const several = (ids) => { const list = [...new Set([ids].flat().filter((id) => typeof id === 'string' && id))]; if (!list.length) throw no('Say which changes.'); if (list.length > MOST_CHANGES) throw no(`${MOST_CHANGES} at a time at most.`); return list; };

  return {
    async overview(account) {
      const held = store.adsOf(account);
      const [logins, adAccounts] = held ? await ask(() => Promise.all([loginsOf(held.profile), adAccountsOf(account)])) : [[], []];
      return {
        platforms: PLATFORMS.map((p) => ({ id: p.id, name: p.name, also: p.also ?? null, logins: logins.filter((l) => l.platform === p.id).map((l) => ({ id: l.id, name: l.displayName ?? l.username, ok: l.status === 'connected' && !l.needsReconnection })) })),
        adAccounts: adAccounts.map((a) => ({ id: a.id, platform: nameOf(a.platform), name: a.name ?? a.platformAdAccountId, currency: a.currency, used: a.used })),
        plan: store.planOf(account), asleep: held?.asleep === 1,
        dailyLimit: held?.dailyLimit ?? FIRST_DAILY_LIMIT, changes: store.changes(account).map(shown),
      };
    },
    // Answers a page to open. The person signs in there and picks which ad accounts to share.
    async connect(account, id) {
      const platform = PLATFORMS.find((p) => p.id === id || p.name.toLowerCase() === String(id).toLowerCase()) ?? (() => { throw no(`Pick one of: ${PLATFORMS.map((p) => p.name).join(', ')}.`); })();
      const { profile } = await ask(() => mine(account));
      const [logins, list] = await ask(() => Promise.all([loginsOf(profile), adAccountsOf(account)]));
      const mended = logins.some((l) => l.platform === platform.id && (l.status !== 'connected' || l.needsReconnection));
      const { most, used } = places(account, list);
      // Every login is paid for by the day, so there's never more of them than ad accounts in the plan.
      if (!mended && Math.max(used.size, logins.length) >= most) { const plan = store.planOf(account); throw no(`Your ${plan.name} plan has room for ${many(most, 'ad account')}, and ${most === 1 ? 'it’s' : 'they’re'} taken. Disconnect one first, or see the bigger plans at ${publicUrl}/#pricing`, 'plan'); }
      store.setAsleep(account, 0);
      const { authUrl } = await ask(async () => zernio.post('/connections', { platform: platform.id, profileId: profile, redirectUrl: `${publicUrl}/ads`, ...platform.login }));
      if (!authUrl) throw no('The ad platform didn’t give us a sign-in page. Try again in a minute.');
      return { platform: platform.name, url: authUrl };
    },
    async disconnect(account, id) {
      const held = store.adsOf(account);
      const own = held ? await ask(() => loginsOf(held.profile)) : [];
      if (!own.some((l) => l.id === id)) throw no('That isn’t connected.');
      await ask(() => zernio.remove(`/accounts/${part(id)}`));
    },
    // Gives an ad account a place in the plan, or takes it back.
    async choose(account, id, used) {
      const list = await ask(() => adAccountsOf(account)); const home = list.find((a) => a.id === id);
      if (!home) throw no('That ad account isn’t connected.');
      if (home.used === Boolean(used)) return;
      const { most, used: taken, stays } = places(account, list);
      if (used && taken.size >= most) {
        const gone = [...stays].filter(([key]) => !list.some((a) => a.id === key)).map(([, until]) => until);
        throw no(gone.length ? `An ad account you disconnected keeps its place until ${dayOf(Math.min(...gone))}.` : `Your plan has room for ${many(most, 'ad account')}. Stop using one first.`, 'plan');
      }
      if (!used && stays.has(id)) throw no(`${home.name ?? 'This ad account'} was worked on this week, so it keeps its place until ${dayOf(stays.get(id))}.`, 'plan');
      store.pick(account, id, Boolean(used));
    },
    // Disconnects logins nobody needs, because each one costs money every day: all of them when a Free account has been quiet
    // for two weeks, and the ones without a used ad account when there are more than the plan has room for.
    async tidy() {
      for (const { id, seen, profile } of store.awake()) {
        try {
          const plan = store.planOf(id); const quiet = plan.id === 'free' && seen < now() - QUIET_MS;
          const logins = await loginsOf(profile);
          if (quiet) {
            for (const l of logins) await zernio.remove(`/accounts/${part(l.id)}`);
            store.setAsleep(id, logins.length ? 1 : 2);
          } else if (logins.length > plan.adAccounts) {
            const used = new Set((await adAccountsOf(id)).filter((a) => a.used).map((a) => a.id));
            for (const l of logins) if (!(await zernio.all('/ad-accounts', { profileId: profile, connectionId: l.id })).some((a) => used.has(a.id))) await zernio.remove(`/accounts/${part(l.id)}`);
          }
        } catch (error) { if (!(error instanceof ZernioError)) throw error; console.error('Couldn’t tidy one account:', error.code); }
      }
    },
    async setLimit(account, amount) {
      const limit = Math.round(Number(amount) * 100) / 100;
      if (!(limit >= 0) || limit > MOST_DAILY_LIMIT) throw no('Pick a limit from 0 to 100,000.');
      await ask(() => mine(account)); store.setDailyLimit(account, limit); return limit;
    },
    results: (account, { ad_account: id, days = 7 }) => task(account, async () => {
      const home = await adAccount(account, id); const { profile } = await mine(account);
      const back = Math.min(90, Math.max(1, Math.round(Number(days)) || 7)); const day = (n) => new Date(Date.now() - n * DAY_MS).toISOString().slice(0, 10);
      const { data, pagination } = await zernio.get(`/ad-accounts/${part(home.id)}/campaigns`, { profileId: profile, fromDate: day(back - 1), toDate: day(0), sort: 'spend-desc', status: 'not_deleted', include: 'adSets', limit: 25 });
      return { home, days: back, campaigns: data, more: Boolean(pagination?.hasMore) };
    }),
    list: (account, { ad_account: id, campaign, days = 7 }) => task(account, async () => {
      const home = await adAccount(account, id); const { profile } = await mine(account); const back = Math.min(90, Math.max(1, Math.round(Number(days)) || 7));
      const { data, pagination } = await zernio.get(`/ad-accounts/${part(home.id)}/ads`, { profileId: profile, campaignId: words(campaign), fromDate: new Date(Date.now() - (back - 1) * DAY_MS).toISOString().slice(0, 10), sort: 'spend-desc', status: 'not_deleted', include: 'metrics,details', limit: 25 });
      return { home, days: back, ads: data.map((a) => ({ ...a, links: linksIn(a.details) })), more: Boolean(pagination?.hasMore) };
    }),
    problems: (account, { ad_account: id }) => task(account, async () => {
      const home = await adAccount(account, id); const { profile } = await mine(account); const at = part(home.id); const quiet = (work) => work.catch((error) => { if (error.status === 429 || error.status === 0) throw error; return { data: null }; });
      const [alerts, tags, ads] = await Promise.all([zernio.get(`/ad-accounts/${at}/alerts`), quiet(zernio.get('/tracking/tags', { adAccountId: home.id })), zernio.get(`/ad-accounts/${at}/ads`, { profileId: profile, status: 'active', include: 'details', limit: 50 })]);
      const health = home.platform === 'facebook' ? await inGroups((tags.data ?? []).slice(0, 5), 5, async (t) => ({ tag: t.name, checks: (await quiet(zernio.get(`/tracking/tags/${part(t.id)}/diagnostics`, { adAccountId: home.id }))).data ?? [] })) : [];
      const links = new Map(); for (const ad of ads.data) for (const link of linksIn(ad.details)) links.set(link, [...(links.get(link) ?? []), { id: ad.id, name: ad.name }]);
      const checked = await inGroups([...links], 8, async ([link, used]) => ({ link, used, ...await check(link) }));
      return { home, alerts: alerts.data, tags: tags.data, health, links: checked };
    }),
    // Every change is checked and held together, so a list that would break the limit holds nothing.
    change: (account, asked) => task(account, async () => {
      const list = [asked].flat().filter(Boolean);
      if (!list.length) throw no('Say what to change.'); if (list.length > MOST_CHANGES) throw no(`${MOST_CHANGES} changes at a time at most.`);
      const ready = await inGroups(list, 5, (one) => prepare(account, one));
      const homes = new Map(); for (const r of ready) homes.set(r.home.id, [...(homes.get(r.home.id) ?? []), r]);
      for (const group of homes.values()) await checkLimit(account, group[0].home, group.map((r) => r.plan));
      const held = []; for (const r of ready) held.push(await hold(account, r.home, r));
      return held;
    }),
    // A new campaign with one ad. It's always made paused, so it needs a second yes before it spends anything.
    launch: (account, asked) => task(account, async () => {
      const home = await adAccount(account, asked.ad_account); const { dailyLimit } = await mine(account); const aim = aimOf(home, nameOf(home.platform), asked);
      const name = words(asked.name, 120) ?? 'New campaign'; const link = words(asked.link); const budget = Math.round(Number(asked.daily_budget) * 100) / 100;
      const joins = words(asked.ad_set);
      if (link && (!URL.canParse(link) || new URL(link).protocol !== 'https:')) throw no('The link needs to start with https://');
      if (!joins && !(budget > 0)) throw no('Say the daily budget.');
      if (!joins && budget > dailyLimit) throw no(`Your limit is ${money(dailyLimit, home.currency)} a day. You can change it at ${publicUrl}/ads.`, 'over_limit');
      let set; if (joins) { const found = await target(account, 'ad_set', joins); if (found.home.id !== home.id) throw no('That ad set is in another ad account.'); set = found.row; }
      const address = async (value, kinds) => {
        if (!words(value)) return undefined;
        if (/^https:\/\//.test(value)) return value;
        const file = await fileFor(account, value);
        if (!file || !kinds.test(file.type)) throw no('That picture or video isn’t here. Use an id of something made here, or an https link.');
        return zernio.upload(file.name, file.type, file.bytes);
      };
      const [picture, video] = [await address(asked.picture, /^image\/(png|jpeg)$/), await address(asked.video, /^video\/mp4$/)];
      const ages = ['age_from', 'age_to'].map((k) => (asked[k] === undefined ? undefined : Number(asked[k])));
      if (ages.some((a) => a !== undefined && !(Number.isInteger(a) && a >= 18 && a <= 65)) || ages[0] > ages[1]) throw no('Ages go from 18 to 65.');
      // People say an interest in words. The platform knows it by an id, so its closest match is used and shown before the yes.
      const interests = joins ? [] : await inGroups((Array.isArray(asked.interests) ? asked.interests : []).map((x) => words(x, 80)).filter(Boolean).slice(0, 10), 5, async (word) => {
        const [found] = (await zernio.get(`/ad-accounts/${part(home.id)}/targeting/search`, { q: word, dimension: 'interest', limit: 1 })).results ?? [];
        return found ? { id: found.id, name: found.name } : (() => { throw no(`${nameOf(home.platform)} has no interest called “${word}”. Try another word.`); })();
      });
      const people = [interests.length && `people into ${interests.map((i) => i.name).join(', ')}`, (ages[0] || ages[1]) && `ages ${ages[0] ?? 18} to ${ages[1] ?? 65}`].filter(Boolean).join(', ');
      const platform = nameOf(home.platform); const pixel = aim.picks ? await pixelFor(home, words(asked.pixel), aim.code) : words(asked.pixel) && { id: words(asked.pixel) };
      const { body, countries, extra } = campaignBody({ platformName: platform, aim, asked, name, link, budget, picture, video, interests, ages, pixel, set });
      const path = `/ad-accounts/${part(home.id)}/ads`;
      // Google and Meta say what they think of it without making anything. Meta can't look at a new video this way.
      if (home.platform === 'google' || (nameOf(home.platform) === 'Meta' && !video)) await zernio.post(`${path}/validations`, body).catch((error) => { if ([400, 422].includes(error.status) && !['feature_not_available', 'platform_not_supported'].includes(error.code) && !/image|picture/i.test(error.message)) throw error; });
      const does = joins ? `Add the ad “${name}”, paused, to “${set.name}”` : `Make the campaign “${name}”, paused, at ${money(budget, home.currency)} a day${countries ? ` in ${countries.join(', ')}` : ''}${people ? `, for ${people}` : ''}`;
      return hold(account, home, { method: 'POST', path, body, plan: { on: {} }, text: [`${does}${body.linkUrl ? `, sending people to ${link}` : ''}`, ...extra].join('. ') });
    }),
    // The forms people fill in without leaving the platform.
    forms: (account, { ad_account: id, page }) => task(account, async () => {
      const home = await adAccount(account, id); needsForms(home); const login = await loginOf(account, home);
      const { data, pagination } = await zernio.get(`/accounts/${part(login)}/lead-forms`, { ...formsAt(home, words(page)), limit: 50 });
      return { home, forms: data, more: Boolean(pagination?.hasMore) };
    }),
    newForm: (account, asked) => task(account, async () => {
      const home = await adAccount(account, asked.ad_account); const { body, shown: text } = formBody({ home, asked }); const login = await loginOf(account, home);
      await keepNoLeads(account); return hold(account, home, { method: 'POST', path: `/accounts/${part(login)}/lead-forms`, body, plan: { on: {} }, text });
    }),
    // Who filled in a form. These are other people's names and addresses, so they're only passed on, never kept here.
    leads: (account, { ad_account: id, form, page, days = 7 }) => task(account, async () => {
      const home = await adAccount(account, id); needsForms(home); if (home.platform === 'tiktok') throw no('TikTok’s leads can’t be read from here. See them in TikTok Ads Manager.');
      const login = await loginOf(account, home); const back = Math.min(90, Math.max(1, Math.round(Number(days)) || 7)); await keepNoLeads(account);
      const own = await zernio.all(`/accounts/${part(login)}/lead-forms`, formsAt(home, words(page)), 200); const wanted = words(form);
      if (wanted && !own.some((f) => String(f.id) === wanted)) throw no('No lead form of yours has that id. List the lead forms first.');
      const which = (wanted ? own.filter((f) => String(f.id) === wanted) : own).slice(0, MOST_FORMS);
      const found = (await inGroups(which, 5, async (f) => (await zernio.all('/leads', { accountId: login, formId: String(f.id), ...formsAt(home, words(page)), since: Math.floor(now() / 1000) - back * 24 * 60 * 60 }, MOST_LEADS)).map((lead) => ({ at: lead.createdTime, form: f.name ?? lead.formName ?? f.id, answers: lead.fields ?? {} })))).flat();
      return { home, days: back, forms: which.length, skipped: wanted ? 0 : own.length - which.length, leads: found.sort((x, y) => Date.parse(y.at) - Date.parse(x.at)).slice(0, MOST_LEADS), more: found.length > MOST_LEADS };
    }),
    waiting: (account) => store.changes(account).map(shown).filter((c) => c.status === 'waiting'),
    // One after the other, so each is checked against the limit with the ones before it already counted.
    approve(account, ids) {
      const list = several(ids);
      const work = (lines.get(account) ?? Promise.resolve()).then(async () => { const out = []; for (const id of list) out.push(await sendOne(account, id)); return out; });
      const line = work.catch(() => {}).then(() => { if (lines.get(account) === line) lines.delete(account); }); lines.set(account, line);
      return work;
    },
    async drop(account, ids) {
      const out = [];
      for (const id of several(ids)) {
        if (store.takeChange(account, id)) { store.endChange(id, 'dropped'); await zernio.remove(`/ads/changes/${part(id)}`).catch(() => {}); }
        const row = store.change(account, id); out.push(row ? shown(row) : { id, text: '', status: 'failed', problem: 'No change of yours has that id.' });
      }
      return out;
    },
  };
};
