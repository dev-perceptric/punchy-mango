// Everything Punchy Mango does in people's ad accounts, through Zernio.
// Three rules hold everywhere here: people only reach their own ad accounts, no change is sent before someone says yes to it,
// and nothing is sent that would take an ad account past its daily limit.
// Their plan says how many ad accounts it works on and, on Free, how many tasks it does in a month.
import { aimOf, campaignBody, formBody, inSentences } from './campaigns.mjs';
import { checkLink } from './links.mjs';
import { QUIET_MS, STAYS_MS } from './plans.mjs';
import { BUSY, ZernioError } from './zernio.mjs';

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
// Statuses that surely spend nothing. Any other could, and towards the limit it counts.
const STOPPED = ['paused', 'rejected', 'completed', 'cancelled'];
// Statuses that spend, will once the platform has looked at the ads, or may.
const MAY_SPEND = ['active', 'pending_review', 'error'];
const LOST_MS = 3 * 60 * 60_000;
// How much our clock and Zernio's may differ.
const CLOCK_MS = 2 * 60_000;
// A raise that Zernio is too busy for isn't sent again after a longer wait than this, as what was added up gets old.
const SOON_MS = 2000;
// Budgets have to be added up whole, so a list that's longer than this isn't added up at all.
const MOST_COUNTED = 5000;

const many = (n, what) => `${n} ${what}${n === 1 ? '' : 's'}`;
const dayOf = (at) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' }).format(at);
const no = (problem, code = 'bad') => Object.assign(new Error(problem), { problem, code });
const part = encodeURIComponent;
const words = (value, most = 3000) => (typeof value === 'string' && value.trim() ? value.trim().slice(0, most) : undefined);
// Text from a platform, cut without leaving half an emoji at the end.
const brief = (value, most) => (words(value, most) ?? '').replace(/[\uD800-\uDBFF]$/, '');
// The earliest of these, or null when one of them is missing.
const oldest = (dates) => (dates.length && dates.every((d) => Number.isFinite(Date.parse(d))) ? dates.reduce((a, b) => (Date.parse(b) < Date.parse(a) ? b : a)) : null);
const nameOf = (answers) => PLATFORMS.find((p) => p.answers.includes(answers))?.name ?? answers;
export const money = (amount, currency) => { try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency || 'USD' }).format(amount); } catch { return `${amount} ${currency}`; } };

// What a budget can cost in a day. A budget for a whole campaign is spread over its days, or counted in full when it has no end.
export const daily = (budget, schedule) => {
  if (!budget || !(budget.amount > 0)) return 0;
  if (budget.type !== 'lifetime') return budget.amount;
  const days = (Date.parse(schedule?.endDate) - Date.parse(schedule?.startDate)) / DAY_MS;
  return days >= 1 ? budget.amount / days : budget.amount;
};

// The most a day can cost once `asked` happens, after what was `sent` before it, and whether any of `asked` can raise it.
// The platform's list can be behind, so what we sent ourselves counts until the list was read after it. `soon` is when the first
// 15 minutes began: what we sent since then goes over the list, and for what's older the higher of the two counts. Something that
// only may have happened can also still happen later, so its cost counts whatever was sent after it. One that's `open` was still
// under way when we last heard of it, so the same goes for its lower budget when deciding what's a raise.
// A plan says what gets switched on or off and which budgets change. A budget of something the same plan switches on was only read
// from the list, so it only counts when nothing newer says what the budget is. What no list shows counts as on, and so does a
// `loose` ad set, whose campaign no list shows. `least` on a row is the lowest its budget can be in a day. `unseen` is true when
// `asked` switches on a campaign whose budget nobody can tell.
export const costAfter = ({ campaigns, sets }, sent, asked, soon = 0) => {
  const rows = new Map([...campaigns.map((x) => [`c:${x.id}`, x]), ...sets.map((x) => [`s:${x.id}`, x])]);
  const states = new Map(); const listed = (key) => rows.get(key)?.daily ?? 0; const lowest = (key) => rows.get(key)?.least ?? listed(key);
  const stateOf = (key) => { if (!states.has(key)) states.set(key, { on: rows.get(key)?.on ?? true, most: listed(key), least: lowest(key), maybe: { on: false, most: 0, least: Infinity } }); return states.get(key); };
  const standing = (key, { sure, at }) => (!sure ? 'maybe' : Date.parse(rows.get(key)?.syncedAt) > at + CLOCK_MS ? 'listed' : at > soon ? 'sure' : 'behind');
  let raises = false;
  const apply = (plan, howOf, { isAsked = false, open = false } = {}) => {
    for (const [key, on] of Object.entries(plan.on ?? {})) {
      const state = stateOf(key); const how = howOf(key); const inList = rows.get(key)?.on ?? false;
      if (how === 'maybe') state.maybe.on ||= on; else state.on = how === 'listed' ? inList : on || (how === 'behind' && inList);
      if (isAsked && on) raises = true;
    }
    for (const [key, amount] of Object.entries(plan.budget ?? {})) {
      const state = stateOf(key); const how = howOf(key);
      if (plan.on?.[key]) { if (how !== 'listed') state.most ||= amount; continue; }
      if (how === 'maybe') state.maybe.most = Math.max(state.maybe.most, amount);
      if (isAsked && amount > Math.min(lowest(key), state.least, state.maybe.least)) raises = true;
      if (how === 'maybe') { state.least = Math.min(state.least, amount); if (open) state.maybe.least = Math.min(state.maybe.least, amount); continue; }
      state.most = Math.max(...(how === 'listed' ? [] : [amount]), ...(how === 'sure' ? [] : [listed(key)]));
      state.least = Math.min(...(how === 'listed' ? [] : [amount]), ...(how === 'sure' ? [] : [lowest(key)]));
    }
  };
  for (const change of sent) apply(change.plan, (key) => standing(key, change), change);
  for (const plan of asked) apply(plan, () => 'sure', { isAsked: true });
  for (const key of rows.keys()) stateOf(key);
  const isOn = (state) => state.on || state.maybe.on; const mostOf = (state) => Math.max(state.most, state.maybe.most);
  // A campaign we just made can be in the list before its budget is. Until then one without a budget counts as the dearest one we
  // made, unless Zernio already had it before we sent that.
  const madeFor = (row) => Math.max(0, ...sent.filter((c) => c.plan.made && !(Date.parse(row?.createdAt) < (c.from ?? 0) - CLOCK_MS)).map((c) => c.plan.made));
  // Only ad sets that count themselves say that its budget is there.
  const funded = new Set(sets.filter((x) => isOn(stateOf(`s:${x.id}`)) && mostOf(stateOf(`s:${x.id}`)) > 0).map((x) => `c:${x.campaign}`));
  let total = 0;
  for (const [key, state] of states) {
    const row = rows.get(key); const parent = row?.campaign && !row.loose && `c:${row.campaign}`;
    if (!isOn(state) || (key.startsWith('s:') && parent && !(states.has(parent) && isOn(states.get(parent))))) continue;
    total += mostOf(state) || (key.startsWith('c:') && !funded.has(key) ? madeFor(row) : 0);
  }
  const unseen = asked.some((p) => Object.entries(p.on ?? {}).some(([key, on]) => on && key.startsWith('c:') && !rows.has(key) && !funded.has(key) && !mostOf(states.get(key))));
  return { total: Math.round(total * 100) / 100, raises, unseen };
};
export const dailyTotal = (listed, plans) => costAfter(listed, [], plans).total;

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

export const createAds = ({ store, zernio, publicUrl, fileFor, check = checkLink, pollMs = 2000, jobMs = JOB_MS, now = Date.now }) => {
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
  const target = async (account, type, id, homes = () => adAccountsOf(account)) => {
    if (!PLACES[type] || typeof id !== 'string' || !id) throw no('Say which campaign, ad set or ad.');
    const [row, own] = await Promise.all([zernio.get(`/${PLACES[type]}/${part(id)}`, type === 'ad' ? { include: 'details' } : {}).catch((error) => { if ([400, 404].includes(error.status)) return null; throw error; }), homes()]);
    const home = row && own.find((a) => a.platformAdAccountId === row.platformAdAccountId && nameOf(a.platform) === nameOf(row.platform));
    if (!home) throw no(`No ${type.replace('_', ' ')} of yours has that id.`);
    return { row, home: placed(account, home) };
  };

  const spends = (row) => !STOPPED.includes(row.status);
  const whyOf = (rows) => { const on = rows.filter(spends).map((row) => row.status); return !on.length || on.includes('active') ? undefined : on.includes('error') ? 'error' : on.includes('pending_review') ? 'review' : undefined; };
  const unread = () => no('We can’t see every budget in this ad account right now, so we can’t tell if this fits your limit. Try again in a few minutes.', 'unread');
  // One campaign or ad set by itself, or null when Zernio doesn't have it.
  const pageOf = (type, id) => zernio.get(`/${PLACES[type]}/${part(id)}`).catch((error) => { if ([400, 404].includes(error.status)) return null; throw error; });
  // Everything that can spend in an ad account, and what `plans` name. Zernio is only asked for what runs, will run after its review
  // or may run. Other ad sets are only read for campaigns that run without a budget of their own, because on Meta an ad set can say
  // it's off only because its campaign is. When everything fits on one page, that page is read once instead. Where a list and a page
  // differ, the higher budget counts, and the older reading.
  // `why` on a row is what makes it count when that isn't easy to see.
  const spending = async (profile, home, sent, asked) => {
    const plans = [...sent.map((c) => c.plan), ...asked]; const ids = Object.assign({}, ...plans.map((p) => p.ids)); const keys = plans.flatMap((p) => [...Object.keys(p.on ?? {}), ...Object.keys(p.budget ?? {}), ...(p.under ? [p.under] : [])]);
    const named = (kind) => [...new Set(keys.filter((key) => key.startsWith(kind)).map((key) => key.slice(2)))]; const woken = new Set(plans.flatMap((p) => Object.keys(p.on ?? {}).filter((key) => p.on[key])));
    const read = async (what, query) => {
      const rows = await zernio.all(`/ad-accounts/${part(home.id)}/${what}`, { ...(what === 'campaigns' ? { profileId: profile, includeMetrics: false } : {}), ...query }, MOST_COUNTED + 1);
      if (rows.length > MOST_COUNTED) throw no('There’s more in this ad account than we can add up, so we can’t tell if this fits your limit. Change it on the ad platform. Lower budgets and pausing still work here.', 'too_many');
      return rows;
    };
    // Everything but what's deleted, or null when that's more than a page.
    const whole = async (what) => { const { data, pagination } = await zernio.get(`/ad-accounts/${part(home.id)}/${what}`, { ...(what === 'campaigns' ? { profileId: profile, includeMetrics: false } : {}), status: 'not_deleted', limit: 100 }); return pagination?.nextCursor ? null : data; };
    const byId = async (what, field, list) => (await Promise.all(Array.from({ length: Math.ceil(list.length / 100) }, (_, i) => read(what, { [field]: list.slice(i * 100, i * 100 + 100).join(',') })))).flat();
    const running = async (what, page) => page?.filter((row) => MAY_SPEND.includes(row.status)) ?? (await Promise.all(MAY_SPEND.map((status) => read(what, { status })))).flat();
    // What's deleted isn't on the page, so these are still asked for when they aren't there.
    const these = async (what, page, field, own, list) => { const there = (page ?? []).filter((row) => list.includes(row[own])); return [...there, ...await byId(what, field, list.filter((id) => !there.some((row) => row[own] === id)))]; };
    const grouped = (rows, field, into = new Map()) => { for (const row of rows) into.set(row[field], [...(into.get(row[field]) ?? []), row]); return into; };

    const [allCampaigns, allSets] = await Promise.all([whole('campaigns'), whole('ad-sets')]); const campaignsOf = (list) => these('campaigns', allCampaigns, 'campaignId', 'platformCampaignId', list);
    const rows = await Promise.all([running('campaigns', allCampaigns), campaignsOf(named('c:')), running('ad-sets', allSets), these('ad-sets', allSets, 'adSetId', 'platformAdSetId', named('s:'))]);
    const inList = grouped(rows.slice(0, 2).flat(), 'platformCampaignId'); const sets = grouped(rows.slice(2).flat(), 'platformAdSetId');
    const pages = await inGroups(named('s:'), 8, async (id) => { const page = await pageOf('ad_set', sets.get(id)?.[0].id ?? ids[`s:${id}`] ?? id); return page?.platformAdSetId === id ? [page] : []; });
    grouped(pages.flat(), 'platformAdSetId', sets);
    grouped(await campaignsOf([...new Set([...sets.values()].flat().map((x) => x.platformCampaignId))].filter((id) => id && !inList.has(id))), 'platformCampaignId', inList);

    const campaigns = (await inGroups([...new Set([...inList.keys(), ...named('c:')])], 8, async (id) => {
      const rows = inList.get(id) ?? [];
      if (rows.length && !rows.some(spends) && !keys.includes(`c:${id}`)) return { id, on: false, daily: 0, steady: false };
      const full = (await Promise.all([...new Set(rows.length ? rows.map((c) => c.id) : [ids[`c:${id}`] ?? id])].map((one) => pageOf('campaign', one)))).filter((page) => page?.platformCampaignId === id);
      if (!full.length && rows.some(spends)) throw unread();
      return full.length || rows.length ? { id, on: [...rows, ...full].some(spends), steady: [...rows, ...full].every(spends), why: whyOf([...rows, ...full]), daily: Math.max(0, ...full.map((c) => daily(c.budget, c.schedule))), syncedAt: oldest(full.map((c) => c.syncedAt)), createdAt: oldest(full.map((c) => c.createdAt)) } : null;
    })).filter(Boolean);
    const split = new Set([...campaigns.filter((c) => (c.on || woken.has(`c:${c.id}`)) && !c.daily).map((c) => c.id), ...named('c:').filter((id) => woken.has(`c:${id}`) && !campaigns.some((c) => c.id === id))]);
    grouped((await inGroups([...split], 8, (campaignId) => allSets?.filter((x) => x.platformCampaignId === campaignId) ?? read('ad-sets', { campaignId }))).flat(), 'platformAdSetId', sets);
    const known = new Map(campaigns.map((c) => [c.id, c])); const isMeta = nameOf(home.platform) === 'Meta';
    // Only Meta surely says when an ad set was paused itself. Elsewhere paused can also mean that its campaign or its ads are off.
    const mayStart = (row) => row.status === 'paused' && !(isMeta && row.platformStatus === 'PAUSED');
    // Whether a campaign that's switched on can start its paused ad sets. One that ran all along can't: those were paused themselves.
    // After a wake of ours they count until they were read again.
    // A plan from before we saved more than the campaign could be for one ad, so there every paused ad set counts.
    const bare = (plan) => !plan.ids && !plan.under && !Object.keys(plan.on).some((key) => key.startsWith('s:'));
    const wakes = (id, campaign, readAt) => {
      const key = `c:${campaign}`; const row = known.get(campaign); const hits = (plan) => plan.under === `s:${id}` || (plan.on?.[key] && !row?.daily);
      const stops = !row?.steady || sent.some((c) => c.plan.on?.[key] === false);
      return asked.some((plan) => hits(plan) && (plan.under === `s:${id}` || plan.ids?.[key] || stops || bare(plan))) || sent.some((c) => hits(c.plan) && !(c.sure && Date.parse(readAt) > c.at + CLOCK_MS));
    };
    const all = [...sets].map(([id, rows]) => {
      const campaign = rows.find((x) => x.platformCampaignId)?.platformCampaignId; const syncedAt = oldest(rows.map((x) => x.syncedAt)); const on = rows.some((x) => spends(x) || x.platformStatus === 'CAMPAIGN_PAUSED'); const starts = !on && rows.some(mayStart) && wakes(id, campaign, syncedAt);
      return { id, campaign, loose: !known.has(campaign), on: on || starts, why: starts ? 'paused' : whyOf(rows), daily: Math.max(...rows.map((x) => daily(x.budget, x.schedule))), syncedAt };
    });
    // An ad whose ad set nobody shows, in a campaign without a budget, could spend anything.
    if (asked.some((p) => p.under && !sets.has(p.under.slice(2)) && Object.keys(p.on).some((key) => !known.get(key.slice(2))?.daily))) throw unread();
    return { campaigns, sets: all };
  };
  // What counts towards a refused total without being easy to see, in plain words. Only what makes the total higher is named.
  const hidden = (found, sent, plans, soon, total) => {
    const less = (rows, changes = sent) => costAfter(rows, changes, plans, soon).total < total; const without = (why) => { const off = (list) => list.map((x) => (x.why === why ? { ...x, on: false } : x)); return { campaigns: off(found.campaigns), sets: off(found.sets) }; };
    const [paused, review, error] = ['paused', 'review', 'error'].map((why) => less(without(why)));
    const unsure = sent.filter((c) => !c.sure && (Object.values(c.plan.on ?? {}).some(Boolean) || Object.keys(c.plan.budget ?? {}).length)); const ago = (at) => { const minutes = Math.round((now() - at) / 60_000); return minutes < 1 ? 'a moment ago' : minutes < 60 ? `${many(minutes, 'minute')} ago` : `${many(Math.round(minutes / 60), 'hour')} ago`; };
    return [
      paused && 'Paused ad sets that may start too are counted.',
      (review || error) && `Ads ${[review && 'in review', error && 'with an error'].filter(Boolean).join(' or ')} count too.`,
      unsure.length > 0 && less(found, sent.filter((c) => c.sure)) && (unsure.length === 1 ? `A change from ${ago(unsure[0].from ?? unsure[0].at)} counts until we know how it went.` : `${unsure.length} recent changes count until we know how they went.`),
    ].filter(Boolean).map((words) => ` ${words}`).join('');
  };
  // Checked when a change is suggested and again when it's sent. Pausing always goes through, and so does a budget that's lower than
  // both the one it has now and what we sent for it. That only takes a look at the thing itself, so nothing else can get in its way.
  // `pages` has the campaigns and ad sets that were just read, by key. A budget for the whole run can't be compared with a daily one.
  // That page is Zernio's copy. What it read on the platform itself for this change is in the plan, and the lower of the two counts,
  // also when the page is newer, as Zernio only sends the change while the platform still has what it read for it. Answers whether
  // everything had to be added up, as for a raise.
  const checkLimit = async (account, home, plans, pages = {}) => {
    const wakes = plans.some((p) => Object.values(p.on ?? {}).some(Boolean)); const keys = [...new Set(plans.flatMap((p) => Object.keys(p.budget ?? {})))];
    if (!wakes && !keys.length) return false;
    const { profile } = await mine(account); const sent = store.sentSince(account, home.id, now() - LOST_MS); const soon = now() - BEHIND_MS;
    if (!wakes) {
      const ids = Object.assign({}, ...plans.map((p) => p.ids)); const own = { 'c:': [], 's:': [] };
      await Promise.all(keys.map(async (key) => {
        const row = pages[key] ?? await pageOf(key.startsWith('c:') ? 'campaign' : 'ad_set', ids[key] ?? key.slice(2)).catch((error) => { if (error instanceof ZernioError && error.status !== 429) return null; throw error; });
        const live = plans.filter((p) => Number.isFinite(p.live?.[key])).map((p) => p.live[key]);
        if (row) own[key.slice(0, 2)].push({ id: key.slice(2), on: true, daily: daily(row.budget, row.schedule), least: Math.min(row.budget?.type === 'lifetime' ? 0 : daily(row.budget), ...live), syncedAt: row.syncedAt });
      }));
      if (!costAfter({ campaigns: own['c:'], sets: own['s:'] }, sent, plans, soon).raises) return false;
    }
    const found = await zernio.later(() => spending(profile, home, sent, plans)); const { total, unseen } = costAfter(found, sent, plans, soon);
    // It may have been changed while all of that was read.
    const { dailyLimit } = store.adsOf(account);
    if (total > dailyLimit) throw no(`That could spend ${money(total, home.currency)} a day in ${home.name ?? 'this ad account'}, and your limit is ${money(dailyLimit, home.currency)}.${hidden(found, sent, plans, soon, total)} You can change the limit at ${publicUrl}/ads.`, 'over_limit');
    if (unseen) throw unread();
    return true;
  };

  const shown = (row) => ({ id: row.id, text: row.text, status: row.status === 'waiting' && row.at < now() - WAITS_MS ? 'old' : row.status, problem: row.problem, at: row.at });
  const notYours = (id) => ({ id, text: '', status: 'failed', problem: 'No change of yours has that id.' });
  // The daily budget Zernio read on the platform for a change that's held, and whether it's one for the `whole` run. Null when it can't tell.
  const liveBudget = ({ diff, preview }, amount) => {
    const entry = (field) => diff?.find((d) => d?.field === `budget.${field}` && d.beforeAvailable !== false); const was = preview?.before?.budget;
    // A value that's already what it would become isn't in the list of differences.
    const found = entry('amount'); const before = found ? found.before : was?.amount;
    return Number.isFinite(before) && before > 0 && (!found || found.after === amount) ? { before, whole: (entry('type')?.before ?? was?.type) === 'lifetime' } : null;
  };
  // The words and the plan of a budget change with that budget in it.
  const withLive = ({ before, whole }, text, plan, currency) => {
    const [[key, amount]] = Object.entries(plan.budget);
    return { text: `${text.slice(0, text.lastIndexOf(' from '))} from ${money(before, currency)}${whole ? ' for its whole run' : ''}${text.slice(text.lastIndexOf(' to '))}`, plan: { ...plan, costs: whole || before < amount, live: { [key]: whole ? 0 : before }, liveAt: now() } };
  };
  const changesBudget = (plan) => Object.keys(plan.budget ?? {}).length > 0 && !Object.keys(plan.on).length;
  const hold = async (account, home, { method, path, body, text, plan }) => {
    const answer = await zernio.stage(method, path, body); const { id } = answer;
    // Zernio reads the budget on the platform here, so what looked like a cut can turn out to be a raise. Our list can be behind.
    if (changesBudget(plan) && Array.isArray(answer.diff)) {
      const live = liveBudget(answer, Object.values(plan.budget)[0]);
      if (live) ({ text, plan } = withLive(live, text, plan, home.currency)); else if (answer.diff.some((d) => d?.field?.startsWith?.('budget'))) plan = { ...plan, costs: true };
    }
    store.addChange({ id, account, adAccount: home.id, text: `${nameOf(home.platform)}: ${text}`, plan });
    return shown(store.change(account, id));
  };

  // Turns one asked-for change into the write it needs, the words people see, and what it does to spend.
  // `costs` isn't read here any more. It's for the version before this one, which only checks the limit for plans that have it, should
  // the website ever go back to that, and for the app's version.
  const prepare = async (account, asked, homes) => {
    const type = asked?.type; const { row, home } = await target(account, type, asked?.id, homes);
    const kind = type.replace('_', ' '); const name = `“${row.name ?? 'No name'}”`; const path = `/${PLACES[type]}/${part(row.id)}`;
    const key = type === 'campaign' ? `c:${row.platformCampaignId}` : type === 'ad_set' ? `s:${row.platformAdSetId}` : null;
    if (asked.action === 'pause') return { home, method: 'PATCH', path, body: { status: 'paused' }, text: `Pause the ${kind} ${name}`, plan: { on: key ? { [key]: false } : {} } };
    if (asked.action === 'resume') {
      const plan = { costs: true, on: {}, budget: {}, ...(key ? { ids: { [key]: row.id } } : {}) };
      if (type === 'campaign') { plan.on[key] = true; plan.budget[key] = daily(row.budget, row.schedule); }
      if (type === 'ad_set') { plan.on[key] = true; plan.budget[key] = daily(row.budget, row.schedule); }
      if (type !== 'campaign' && row.platformCampaignId) {
        // Switching on one ad can start its campaign spending, even when the list shows that campaign as stopped.
        const [found] = (await zernio.get(`/ad-accounts/${part(home.id)}/campaigns`, { campaignId: row.platformCampaignId, limit: 1 })).data;
        const parent = found && await zernio.get(`/campaigns/${part(found.id)}`);
        plan.on[`c:${row.platformCampaignId}`] = true; if (parent) plan.budget[`c:${row.platformCampaignId}`] = daily(parent.budget, parent.schedule);
      }
      // Its ad set can read paused only because this ad is.
      if (type === 'ad' && row.platformAdSetId) plan.under = `s:${row.platformAdSetId}`;
      return { home, method: 'PATCH', path, body: { status: 'active' }, text: `Switch on the ${kind} ${name}`, plan };
    }
    if (asked.action === 'budget') {
      const amount = Math.round(Number(asked.daily_budget) * 100) / 100;
      if (type === 'ad') throw no('Budgets live on the campaign or the ad set, not on one ad.');
      if (!(amount > 0)) throw no('Say the new daily budget.');
      if (!row.budget) throw no(type === 'campaign' ? 'This campaign’s budgets are on its ad sets. Change those instead.' : 'This ad set’s budget is on its campaign. Change that instead.');
      if (row.budget.type === 'lifetime') throw no('This one has a budget for its whole run, not a daily one. Change it on the ad platform.');
      return { home, method: 'PATCH', path, body: { budget: { amount, type: 'daily' } }, text: `Change the daily budget of ${name} from ${money(row.budget.amount, home.currency)} to ${money(amount, home.currency)}`, row, plan: { costs: amount > row.budget.amount, on: {}, budget: { [key]: amount }, ids: { [key]: row.id } } };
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
    for (let until = Date.now() + jobMs, gap = pollMs; ; await wait(Math.min(gap, until - Date.now())), gap *= 1.5) {
      // A busy moment says nothing about the job, so it's asked again.
      const job = await zernio.get(`/jobs/${part(jobId)}`).catch((error) => { if (error.status === 429) return {}; throw error; });
      if (job.status === 'succeeded') return { status: 'done' };
      if (job.status === 'failed') return { status: 'failed', problem: job.errors?.[0]?.message ?? 'The ad platform turned it down.' };
      if (Date.now() >= until) return { status: 'done', problem: 'It was sent and is still being set up.', open: true };
    }
  };
  const LOST = 'It was sent, but no answer came back. Check it on the ad platform.';
  const ended = (answer) => {
    if (!answer || answer.error?.code === 'change_outcome_unknown') return { status: 'unknown', problem: LOST, open: true };
    return answer.status === 'failed' ? { status: 'failed', problem: answer.error?.message } : { status: 'done' };
  };
  const lookAgain = (fresh) => `This changed on the ad platform since it was suggested${fresh ? '' : ', and we couldn’t read what it is now'}. Look again, then approve it.`;
  // A change whose target moved on, as Zernio has it now: its words and plan with what the platform has today, or null when that can't
  // be read for certain. Zernio compares the next confirm with these same values. What gets sent never changes, so those words stay.
  const readAgain = async (row, currency) => {
    try {
      const { status, stale, diff, preview } = await zernio.get(`/ads/changes/${part(row.id)}`); if (status !== 'staged' || stale !== true || !Array.isArray(diff)) return null;
      const plan = JSON.parse(row.plan); const said = plan.said ?? row.text; const entry = (end) => diff.find((d) => typeof d?.field === 'string' && end.test(d.field) && d.beforeAvailable !== false);
      const was = preview?.before; const shows = (words) => ({ text: `${said} (${words} now)`, plan: { ...plan, said, read: true } });
      if (changesBudget(plan)) {
        const live = liveBudget({ diff, preview }, Object.values(plan.budget)[0]); if (!live) return null;
        const fresh = withLive(live, said, plan, currency); return { text: fresh.text, plan: { ...fresh.plan, said, read: true } };
      }
      const state = entry(/^status$/)?.before ?? was?.status; if (typeof state === 'string' && state) return shows(`it’s ${state === 'active' ? 'on' : brief(state, 40).replaceAll('_', ' ')}`);
      const one = (value) => brief([value].flat().filter((v) => typeof v === 'string').join(' / '), 200).replace(/\s+/g, ' '); const link = one(entry(/(^|\.)(linkUrl|finalUrls)$/)?.before); if (link) return shows(`it goes to ${link}`);
      const old = ['headline', 'body'].map((f) => one(entry(new RegExp(`(^|\\.)${f}$`))?.before)).filter(Boolean).join(' / '); return old ? shows(`it says “${old}”`) : null;
    } catch (error) { console.error('Couldn’t read a change again:', error.code ?? error.name); return null; }
  };
  // A raise that's refused can be a cut by now. Giving Zernio the same body again sends nothing and makes it read the platform again, and
  // the next confirm is compared with that. Null when it's no cut, or when Zernio doesn't tell.
  const cutByNow = async (row, currency) => {
    const plan = JSON.parse(row.plan); if (!changesBudget(plan) || !plan.live || !(plan.costs || plan.read === false)) return null; const [amount] = Object.values(plan.budget); const said = plan.said ?? row.text;
    const live = liveBudget(await zernio.patch(`/ads/changes/${part(row.id)}`, { body: { budget: { amount, type: 'daily' } } }).catch((error) => { if (error instanceof ZernioError) return null; throw error; }) ?? {}, amount);
    const fresh = live && withLive(live, said, plan, currency); return fresh && !fresh.plan.costs ? { text: fresh.text, plan: { ...fresh.plan, said, read: true } } : null;
  };
  // When a change went back to waiting because it had changed on the platform. Counted in steps, not time, so nothing is ever at the same moment.
  const movedOn = new Map(); let step = 0;
  // `asked` is the step when the person said yes.
  const sendOne = async (account, id, asked) => {
    let row = store.change(account, id);
    if (!row) return notYours(id);
    if (row.status !== 'waiting' || shown(row).status === 'old') return shown(row);
    // This yes came before the person could look again, so it isn't one for the change as it is now.
    if (movedOn.get(id) > asked) return shown(row);
    let plan = JSON.parse(row.plan); let home; let raises;
    try {
      home = await ask(() => adAccount(account, row.ad_account));
      // We couldn't read its budget the last time. Another try, as a cut would count as a raise without it.
      const fresh = plan.read === false && changesBudget(plan) ? await readAgain(row, home.currency) : null; if (fresh) { store.setWords(id, fresh, lookAgain(true)); row = store.change(account, id); plan = JSON.parse(row.plan); }
      raises = await ask(() => checkLimit(account, home, [plan]));
    } catch (error) {
      if (!error.problem) throw error;
      // The yes was for a raise. When it's a cut by now, that's shown first, and only the next yes sends it.
      const cut = home && error.problem !== BUSY ? await cutByNow(row, home.currency) : null; if (!cut) return { ...shown(row), problem: error.problem };
      store.setWords(id, cut, lookAgain(true)); movedOn.set(id, ++step); return shown(store.change(account, id));
    }
    if (!store.takeChange(account, id)) return shown(store.change(account, id));
    movedOn.delete(id);
    try {
      const answer = await zernio.post(`/ads/changes/${part(id)}/confirm`, undefined, raises ? { patience: SOON_MS } : {});
      const job = answer?.job?.id ?? (answer?.progress ? answer.id : null);
      const end = job ? await settle(job).catch(() => ({ status: 'unknown', problem: 'It was sent, but we lost track of it. Check it on the ad platform.', open: true })) : ended(answer);
      store.endChange(id, end.status, end.problem, end.open);
    } catch (error) {
      if (!(error instanceof ZernioError)) { store.endChange(id, 'unknown', 'Something broke while sending it. Check it on the ad platform.', true); throw error; }
      // It changed on the platform since it was suggested, so nothing was sent and it needs a fresh look.
      // Zernio keeps the change and takes another confirm, so it isn't prepared again. The limit is looked at again with each yes.
      if (error.code === 'change_target_changed') {
        // A budget we couldn't read can be anything, so the change counts as a raise until Zernio's page is newer.
        const fresh = await readAgain(row, home.currency); store.movedOn(id, fresh ?? { text: row.text, plan: { ...plan, read: false, ...(changesBudget(plan) ? { live: Object.fromEntries(Object.keys(plan.budget).map((key) => [key, 0])), liveAt: now() } : {}) } }, lookAgain(fresh)); movedOn.set(id, ++step);
      }
      // Zernio's own limit, so nothing was done. Without a scope it's the platform that was busy, and part of it may have been done.
      else if (error.status === 429) { if (error.scope) store.endChange(id, 'waiting', error.message); else store.endChange(id, 'unknown', 'The ad platform was too busy. Check it there.'); }
      else if (error.status === 0 || error.status >= 500 || error.code === 'change_outcome_unknown') store.endChange(id, 'unknown', LOST, error.status === 0);
      else store.endChange(id, 'failed', error.message);
    }
    return shown(store.change(account, id));
  };
  // Two approvals at once wait for each other, so together they can't slip past the limit.
  const lines = new Map();
  const several = (ids) => { const list = [...new Set([ids].flat().filter((id) => typeof id === 'string' && id))]; if (!list.length) throw no('Say which changes.'); if (list.length > MOST_CHANGES) throw no(`${MOST_CHANGES} at a time at most.`); return list; };

  const service = {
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
    change: (account, asked) => { const list = [asked].flat().filter(Boolean); return zernio.as(account, () => task(account, async () => {
      if (!list.length) throw no('Say what to change.'); if (list.length > MOST_CHANGES) throw no(`${MOST_CHANGES} changes at a time at most.`);
      let own; const once = () => (own ??= adAccountsOf(account)); const ready = await inGroups(list, 5, (one) => prepare(account, one, once));
      const homes = new Map(); for (const r of ready) homes.set(r.home.id, [...(homes.get(r.home.id) ?? []), r]);
      for (const group of homes.values()) await checkLimit(account, group[0].home, group.map((r) => r.plan), Object.assign({}, ...group.filter((r) => r.row).map((r) => ({ [Object.keys(r.plan.budget)[0]]: r.row }))));
      const held = []; for (const r of ready) held.push(await hold(account, r.home, r));
      return held;
    }), { first: list.every((one) => ['pause', 'budget'].includes(one.action)) }); },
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
      return hold(account, home, { method: 'POST', path, body, plan: { on: {}, ...(joins ? {} : { made: budget }) }, text: inSentences([`${does}${body.linkUrl ? `, sending people to ${link}` : ''}`, ...extra]) });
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
      const list = several(ids); const asked = ++step;
      const work = (lines.get(account) ?? Promise.resolve()).then(async () => {
        // Lower budgets and pausing go ahead of what's read for other things. Once Zernio stays too busy for one change, the raises don't
        // wait for it any more, and the rest share one more wait.
        const out = []; let until;
        for (const id of list) {
          const plan = JSON.parse(store.change(account, id)?.plan ?? '{"costs":true}'); const first = !plan.costs && !Object.values(plan.on ?? {}).some(Boolean);
          const wait = until && (first ? Math.max(0, until - Date.now()) : 0);
          out.push(await zernio.as(account, () => sendOne(account, id, asked), { first, wait })); if (out.at(-1).problem === BUSY) until ??= Date.now() + zernio.waitMs;
        }
        return out;
      });
      const line = work.catch(() => {}).then(() => { if (lines.get(account) === line) lines.delete(account); }); lines.set(account, line);
      return work;
    },
    async drop(account, ids) {
      const out = [];
      for (const id of several(ids)) {
        if (store.takeChange(account, id)) { store.endChange(id, 'dropped'); await zernio.remove(`/ads/changes/${part(id)}`).catch(() => {}); }
        const row = store.change(account, id); out.push(row ? shown(row) : notYours(id));
      }
      return out;
    },
  };
  // Zernio's limits are for all our customers together, so it knows who asks and everyone gets a turn.
  return Object.fromEntries(Object.entries(service).map(([name, work]) => [name, (account, ...rest) => zernio.as(account, () => work(account, ...rest))]));
};
