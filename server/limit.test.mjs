// The daily limit against a made-up world. The world holds the truth: what really runs on the ad platform and for how much. Zernio's
// lists and single pages are copies of it, each read at its own times. Nothing in here uses the code's own rules about time: a fault
// is only ever judged by the truth, so a mistake in those rules can't hide in the test too.
// LIMIT_SEEDS=5000 node --test server/limit.test.mjs runs more of them, and LIMIT_FROM says where to start.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createAds } from './ads.mjs';
import { openStore } from './store.mjs';
import { createZernio } from './zernio.mjs';

const SECOND = 1000; const MINUTE = 60 * SECOND; const HOUR = 60 * MINUTE; const DAY = 24 * HOUR; const LIMIT = 50; const START = Date.parse('2027-01-01T12:00:00Z');
// Mulberry32, so a failing seed fails again.
const dice = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 2 ** 32; };
const iso = (at) => new Date(at).toISOString();

const createWorld = (seed) => {
  const roll = dice(seed); const upTo = (n) => Math.floor(roll() * n); const pick = (list) => list[upTo(list.length)]; const chance = (p) => roll() < p;
  // What this seed is like. Half have people who also change things on the platform itself.
  const edits = seed % 2 === 0; const quick = seed % 3 === 0; const silent = seed % 5 === 0; const crowded = seed % 16 === 5; const gap = () => MINUTE + upTo(110 * MINUTE);
  // How an ad set reads that's off: Meta says whether it or its campaign was paused, `plain` only tells about the ad set itself, and with
  // `vague` nobody can tell why it's off.
  const kind = ['meta', 'meta', 'plain', 'vague'][Math.floor(seed / 2) % 4]; const meta = kind === 'meta';
  // With `live`, Zernio reads a budget on the platform when a change is suggested and again when it's sent, as it does on most platforms.
  // The list and the page can still be behind then.
  const live = Math.floor(seed / 8) % 3 !== 0;
  const world = { now: START, limit: LIMIT, flying: [], faults: [], log: [], calm: START - DAY, failed: new Set(), mode: 'fine', things: new Map(), seen: { list: new Map(), page: new Map() }, jobs: new Map(), later: [], held: new Map(), sent: [], count: {} };
  const { things, seen } = world; const tally = (what) => { world.count[what] = (world.count[what] ?? 0) + 1; };
  const money = (from, to) => (chance(0.15) ? { amount: 10 * (from + upTo(to)), type: 'lifetime', days: 10 } : { amount: from + upTo(to), type: 'daily' });
  // In a set, `parent` is its campaign, and `adOn` is false when its only ad is off, so it doesn't run although it's on itself. `hidden` has what each field was before edits that may not be known yet.
  const add = (thing) => { const full = { on: false, adOn: true, budget: null, word: pick(['active', 'active', 'pending_review', 'error']), createdAt: null, hidden: {}, ...thing }; things.set(full.id, full); return full; };
  const rate = (budget) => (!budget ? 0 : budget.type === 'lifetime' ? budget.amount / budget.days : budget.amount);
  // What one of our changes does, as [thing, field, value].
  const effects = ({ path, body }) => {
    const [, kind, id] = path.split('/'); if (kind === 'ad-accounts') return []; if (id === 'ad2') return [[things.get('s4'), 'adOn', true], [things.get('k3'), 'on', true]]; const thing = kind === 'ads' ? things.get('k2') : things.get(id);
    return [...(body.budget ? [[thing, 'budget', body.budget]] : []), ...(body.status ? [[thing, 'on', body.status === 'active']] : []), ...(body.status === 'active' && thing.parent ? [[things.get(thing.parent), 'on', true]] : [])];
  };
  // What a day costs at the most, once what's still on its way has landed or not. With `told`, every edit on the platform that
  // might not be known yet is taken at its cheapest.
  const cost = (told) => {
    const coming = world.flying.flatMap(effects); const on = new Map(); const rates = new Map(); let sum = 0;
    for (const thing of things.values()) {
      const past = (field) => (told ? thing.hidden[field] ?? [] : []); const due = (field) => coming.filter(([x, f]) => x === thing && f === field).map(([, , value]) => value);
      on.set(thing.id, (thing.on && !past('on').includes(false) && !(told && thing.hidden.made)) || due('on').includes(true));
      rates.set(thing.id, Math.max(Math.min(...[thing.budget, ...past('budget')].map(rate)), ...due('budget').map(rate)));
    }
    const shows = (thing) => thing.adOn || coming.some(([x, f]) => x === thing && f === 'adOn');
    for (const thing of things.values()) if (on.get(thing.id) && shows(thing) && (!thing.parent || on.get(thing.parent))) sum += rates.get(thing.id);
    return Math.round(sum * 100) / 100;
  };
  const copy = (thing, half) => ({ on: thing.on, adOn: thing.adOn, budget: half ? null : structuredClone(thing.budget), word: thing.word, parentOn: thing.parent ? things.get(thing.parent).on : true, readAt: world.now });
  const stamp = (at) => (silent ? null : iso(at - 110 * SECOND + upTo(220 * SECOND)));
  const reads = []; const readLater = (thing, view, first) => reads.push({ thing, view, at: world.now + first });
  const look = (r) => { const fresh = !seen[r.view].has(r.thing.id); r.thing.createdAt ??= world.now; seen[r.view].set(r.thing.id, { ...copy(r.thing, fresh && r.thing.ours && chance(0.3)), syncedAt: stamp(world.now), since: r.thing.editedAt && !(seen[r.view].get(r.thing.id)?.readAt > r.thing.editedAt) ? world.now : seen[r.view].get(r.thing.id)?.since ?? world.now }); r.at = world.now + gap(); };

  const k1 = add({ id: 'k1', on: true, budget: money(5, seed % 5 ? 25 : 70) }); const k2 = add({ id: 'k2', budget: money(5, 40) }); add({ id: 'k3', on: chance(0.5) }); add({ id: 's1', parent: 'k3', on: true, budget: money(3, 15) }); add({ id: 's2', parent: 'k3', budget: money(5, 30) }); add({ id: 's3', parent: 'k3', on: true, budget: money(1, 8) });
  if (chance(0.5)) add({ id: 's4', parent: 'k3', on: chance(0.8), adOn: false, budget: money(5, 30) });
  // Campaigns that are on and have no budget anywhere. They cost nothing.
  if (chance(0.4)) add({ id: 'k4', on: true });
  for (const thing of things.values()) { thing.createdAt = START - 90 * DAY; for (const view of ['list', 'page']) { seen[view].set(thing.id, { ...copy(thing), syncedAt: stamp(START - MINUTE * 5) }); readLater(thing, view, gap()); } }
  const crowd = crowded ? Array.from({ length: 1040 }, (_, i) => ({ id: `a${i}`, platformAdSetId: `na${String(i).padStart(4, '0')}`, platformCampaignId: 'nk3', status: i % 2 ? 'active' : 'paused', budget: null, syncedAt: null })) : [];

  // Time goes by: Zernio reads things, slow jobs land, and an edit counts as known once both copies have had it for a good while.
  const settle = () => {
    for (let next; ;) {
      next = [...reads, ...world.later].filter((x) => x.at <= world.now).sort((a, b) => a.at - b.at)[0]; if (!next) break;
      const until = world.now; world.now = next.at; if (next.view) look(next); else { world.later.splice(world.later.indexOf(next), 1); next.work(); } world.now = until;
    }
    for (const thing of things.values()) if (thing.editedAt && ['list', 'page'].every((view) => seen[view].get(thing.id)?.readAt > thing.editedAt) && world.now > Math.max(...['list', 'page'].map((view) => seen[view].get(thing.id).since)) + 30 * MINUTE) { thing.hidden = {}; thing.editedAt = null; }
  };
  world.pass = (ms) => { world.now += ms; settle(); };
  world.edit = (wanted) => {
    world.wanted = new Set(wanted); world.calm = world.now; tally('edit');
    if (chance(0.25)) { const id = `p${things.size}`; const kind = pick(['campaign', 'set', 'set', 'both']); const fresh = [];
      if (kind === 'both') fresh.push(add({ id: `${id}c`, on: true }));
      fresh.push(add({ id, on: true, budget: money(1, 20), ...(kind === 'campaign' ? {} : { parent: kind === 'set' ? 'k3' : `${id}c` }) }));
      for (const thing of fresh) { thing.editedAt = world.now; thing.hidden = { made: true }; readLater(thing, 'page', upTo(10 * MINUTE)); readLater(thing, 'list', gap()); } return; }
    const waiting = [...things.values()].filter((x) => x.budget && world.wanted.has(x.id)); const thing = pick(waiting.length && chance(0.5) ? waiting : [...things.values()].filter((x) => x.budget)); const field = pick(['on', 'budget', 'budget']); (thing.hidden[field] ??= []).push(structuredClone(thing[field]));
    const now = Math.floor(rate(thing.budget)); thing[field] = field === 'on' ? !thing.on : live && now > 2 && chance(0.6) ? { amount: 1 + upTo(now - 1), type: 'daily' } : money(1, 45); thing.editedAt = world.now;
  };

  // One of our changes reaches the platform, at once or later.
  const land = (change) => {
    const { path, body } = change; const [, kind, id] = path.split('/'); world.calm = world.now; world.flying = world.flying.filter((x) => x !== change);
    // Sometimes Zernio reads the thing just before our change lands, and its clock can be ahead of ours.
    if (chance(0.3)) for (const r of reads) if (r.thing.id === id && r.at > world.now) look(r);
    if (kind === 'ad-accounts') {
      const split = chance(0.5); const made = add({ id: `n${things.size}`, ours: true, budget: split ? null : { amount: body.budgetAmount, type: 'daily' } }); const all = [made, ...(split ? [add({ id: `n${things.size}`, ours: true, parent: made.id, on: true, budget: { amount: body.budgetAmount, type: 'daily' } })] : [])];
      for (const thing of all) for (const view of ['list', 'page']) readLater(thing, view, upTo(60 * MINUTE)); for (const r of reads) if (all.includes(r.thing)) r.at = Math.min(r.at, world.now + 60 * MINUTE);
    }
    for (const [thing, field, value] of effects(change)) {
      thing[field] = structuredClone(value); delete thing.hidden[field]; delete thing.hidden.made; if (thing.parent) delete things.get(thing.parent).hidden.made;
      if (quick) for (const view of ['list', 'page']) { const shown = seen[view].get(thing.id); if (shown) shown[field] = structuredClone(value); }
    }
  };
  const same = (a, b) => a?.amount === b?.amount && a?.type === b?.type;
  const diffOf = (c) => ({ diff: [['amount', c.base.amount, c.body.budget.amount], ['type', c.base.type, c.body.budget.type]].filter(([, before, after]) => before !== after).map(([field, before, after]) => ({ field: `budget.${field}`, before, after, beforeAvailable: true })), preview: { before: { budget: { amount: c.base.amount, type: c.base.type } }, after: { budget: c.body.budget } } });
  // One of our changes is sent. This is where the limit holds or doesn't. With `later` it lands by then instead of now.
  const send = (change, later) => {
    const before = cost(true); const really = cost(false);
    // A budget that's lower than one somebody changed on the platform a moment ago looked like a cut to everyone.
    const looksLower = !live && effects(change).some(([thing, field, value]) => field === 'budget' && thing.hidden.budget?.some((old) => rate(old) >= rate(value)));
    if (later) { world.flying.push(change); world.later.push({ at: world.now + SECOND + upTo(later), work: () => land(change) }); } else land(change);
    const [after, realAfter] = [cost(true), cost(false)];
    if (realAfter > Math.max(world.limit, really)) { if (after > Math.max(world.limit, before) && !looksLower) world.faults.push(`${change.path} ${JSON.stringify(change.body)} took a day from ${really} to ${realAfter}`); else tally('excused'); }
  };
  // The most a day would cost after a list of things asked for, when nothing else happens. With `loosely`, every ad set of a campaign
  // that's switched on runs too, unless it says that it was paused itself, and so does one whose ads are off. Nobody can see that here.
  world.after = (asked, loosely) => {
    const kept = [...things.values()].map((x) => [x, x.on, x.adOn, x.budget]);
    for (const a of asked) {
      const thing = a.type === 'ad' ? things.get(a.id === 'ad2' ? 's4' : 'k2') : things.get(a.id); if (a.action === 'budget') { thing.budget = { amount: a.daily_budget, type: 'daily' }; continue; }
      if (loosely && a.action === 'resume') for (const x of things.values()) if (x.parent === (thing.parent ?? thing.id) && !(meta && !x.on)) x.on = x.adOn = true;
      if (a.id === 'ad2') thing.adOn = true; else { thing.on = a.action === 'resume'; if (loosely && thing.on) thing.adOn = true; } if (a.action === 'resume' && thing.parent) things.get(thing.parent).on = true;
    }
    const sum = cost(false); for (const [x, on, adOn, budget] of kept) Object.assign(x, { on, adOn, budget }); return sum;
  };
  // A true cut: lower than what's really there, than what its own page says, and than everything we sent for it in the last 3 hours and more.
  // One that waits was also compared with what Zernio read on the platform for it.
  world.isCut = (a, id) => { const c = world.held.get(id); if (c?.base && !(c.base.type === 'daily' && a.daily_budget < c.base.amount)) return false; const shown = seen.page.get(a.id)?.budget; const real = things.get(a.id).budget; return [shown, real].every((b) => b?.type === 'daily' && a.daily_budget < b.amount) && world.sent.every((x) => x.id !== a.id || a.daily_budget < x.amount || x.at < world.now - 4 * HOUR); };

  const statusOf = (thing, c) => (!c.on || !c.adOn || (thing.parent && kind !== 'plain' && !c.parentOn) ? 'paused' : c.word);
  const whyOff = (c) => (kind === 'vague' ? (c.on && c.parentOn && c.adOn ? 'ON' : 'OFF') : !meta ? null : !c.on ? 'PAUSED' : !c.parentOn ? 'CAMPAIGN_PAUSED' : 'ACTIVE');
  const row = (thing, view) => {
    const c = seen[view].get(thing.id); const budget = c.budget && { amount: c.budget.amount, type: c.budget.type }; const schedule = c.budget?.type === 'lifetime' ? { startDate: iso(START), endDate: iso(START + c.budget.days * DAY) } : null;
    const base = { id: thing.id, name: thing.id, platform: 'facebook', platformCampaignId: `n${thing.parent ?? thing.id}`, status: statusOf(thing, c) };
    if (!thing.parent && view === 'list') return { ...base, campaignName: thing.id, adCount: 1 };
    return { ...base, ...(thing.parent ? { platformAdSetId: `n${thing.id}`, platformStatus: whyOff(c) } : {}), platformAdAccountId: 'act_1', budget, schedule, syncedAt: c.syncedAt, createdAt: iso(thing.createdAt) };
  };
  const answer = (body, status = 200) => ({ ok: status < 300, status, json: async () => body }); const bad = (message, status = 400) => answer({ error: { code: 'invalid', message } }, status);
  const rowsOf = (sets) => [...(sets ? crowd : []), ...[...things.values()].filter((x) => Boolean(x.parent) === sets && seen.list.has(x.id)).map((x) => row(x, 'list'))];
  const paged = (rows, q) => { if (!(Number(q.limit ?? 50) <= 100)) return bad('limit'); const from = Number(q.cursor ?? 0); const to = from + Number(q.limit ?? 50); return answer({ data: rows.slice(from, to), pagination: { nextCursor: to < rows.length ? String(to) : null, hasMore: to < rows.length } }); };
  const confirm = (id) => {
    const c = world.held.get(id); const real = c.base && things.get(c.path.split('/')[2]).budget;
    if (real && !same(real, c.base)) { c.base = structuredClone(real); tally('moved on'); return answer({ error: { code: 'change_target_changed', message: 'x' } }, 409); }
    const luck = roll(); world.calm = world.now; const [, , thing] = c.path.split('/'); if (c.body.budget) world.sent.push({ id: thing, amount: c.body.budget.amount, at: world.now });
    if (luck < 0.04) return bad('no', 422); if (luck < 0.08) return bad('x', 502); if (luck < 0.13) { send(c); return bad('x', 502); }
    if (luck < 0.17) { send(c, 5 * MINUTE); throw Error('timed out'); }
    if (luck < 0.3) { const job = `j${world.jobs.size}`; tally('slow'); world.jobs.set(job, 'running'); if (chance(0.85)) send(c, 55 * MINUTE); return answer({ id, status: 'confirmed', job: { id: job, status: 'queued' } }, 202); }
    send(c); if (luck < 0.4) { const job = `j${world.jobs.size}`; world.jobs.set(job, 'succeeded'); return answer({ id, status: 'confirmed', job: { id: job } }, 202); }
    return answer({ id, status: 'confirmed', job: null });
  };
  world.fetch = async (address, { method, body: text }) => {
    const url = new URL(address); const path = url.pathname.replace('/v2', ''); const q = Object.fromEntries(url.searchParams); const body = text && JSON.parse(text); world.asked = (world.asked ?? 0) + 1;
    world.pass(upTo(3) * SECOND);
    const [, kind, id, what] = path.split('/'); const isList = kind === 'ad-accounts' && what;
    if (method === 'GET' && ((world.mode === 'dark' && isList) || (world.mode === 'shaky' && chance(0.12)))) { world.failed.add(isList ? 'list' : id ?? kind); return bad('down', 503); }
    if (path === '/ad-accounts') return answer({ data: [{ id: 'home1', platform: 'facebook', platformAdAccountId: 'act_1', name: 'Hot sauce', currency: 'USD' }], pagination: { nextCursor: null } });
    if (kind === 'jobs') return answer({ id, status: world.jobs.get(id) });
    if (method === 'GET' && id === 'changes') { const c = world.held.get(what); return answer({ id: what, status: 'staged', stale: true, ...diffOf(c) }); }
    // An edit reads the budget on the platform again, and the next confirm compares with that.
    if (method === 'PATCH' && id === 'changes') { const c = world.held.get(what); if (c.base) c.base = structuredClone(things.get(c.path.split('/')[2]).budget); return answer({ id: what, status: 'staged', stale: false, ...(c.base ? diffOf(c) : {}) }); }
    if (path.endsWith('/confirm')) return confirm(path.split('/')[3]);
    if (q.stage === 'true') { const key = `ch${world.held.size}`; const c = { path, body, base: live && body.budget ? structuredClone(things.get(id).budget) : null }; world.held.set(key, c); return answer({ id: key, status: 'staged', ...(c.base ? diffOf(c) : {}) }, 202); }
    if (path.endsWith('/validations')) return answer({});
    if (isList) {
      const sets = what === 'ad-sets'; if (q.campaignId?.split(',').length > (sets ? 1 : 100) || q.adSetId?.split(',').length > 100) return bad('too many ids');
      return paged(rowsOf(sets).filter((x) => (!q.status || q.status === 'not_deleted' || x.status === q.status) && (!q.campaignId || q.campaignId.split(',').includes(x.platformCampaignId)) && (!q.adSetId || q.adSetId.split(',').includes(x.platformAdSetId))), q);
    }
    if (kind === 'ads') return answer({ id, name: id, platform: 'facebook', platformAdAccountId: 'act_1', platformAdSetId: id === 'ad2' ? 'ns4' : null, platformCampaignId: id === 'ad2' ? 'nk3' : 'nk2', status: 'paused' });
    const thing = things.get(id) ?? things.get(id.slice(1)); return thing && seen.page.has(thing.id) && Boolean(thing.parent) === (kind === 'ad-sets') ? answer(row(thing, 'page')) : bad('Not found.', 404);
  };
  return Object.assign(world, { roll, upTo, pick, chance, edits, live, tally, cost });
};

const play = async (seed, totals) => {
  const world = createWorld(seed); const { upTo, pick, chance } = world;
  const store = openStore(':memory:', { now: () => world.now });
  try {
    const me = store.addAccount('Maya').id; store.setPlan(me, 'pro'); store.startAds(me, 'p0', LIMIT);
    const ads = createAds({ store, zernio: createZernio('sk', world.fetch), publicUrl: 'https://p.example', pollMs: 0, jobMs: 0, now: () => world.now, fileFor: async () => null, check: async () => ({ ok: true }) });
    const visible = () => [...world.things.values()].filter((x) => world.seen.page.has(x.id));
    // Most trouble comes from several changes to one thing, so each seed has one that's picked more often.
    const favourite = pick(['k1', 'k2', 's1', 's2']);
    // Budgets that were lowered on the platform while the page still has the old one. Anything in between looks like a cut and is a raise.
    const between = () => visible().map((x) => [x, world.seen.page.get(x.id).budget]).filter(([x, shown]) => world.live && x.on && shown?.type === 'daily' && x.budget?.type === 'daily' && shown.amount > x.budget.amount + 1);
    const anyIdea = () => {
      const behind = between(); if (behind.length && chance(0.5)) { const [x, shown] = pick(behind); return { type: x.parent ? 'ad_set' : 'campaign', id: x.id, action: 'budget', daily_budget: x.budget.amount + 1 + upTo(shown.amount - x.budget.amount) }; }
      if (chance(0.1)) return { type: 'ad', id: world.things.has('s4') ? pick(['ad1', 'ad2', 'ad2']) : 'ad1', action: 'resume' };
      const thing = favourite && chance(0.4) ? world.things.get(favourite) : pick(visible()); const daily = world.seen.page.get(thing.id).budget?.type === 'daily'; const action = pick(daily ? ['pause', 'resume', 'resume', 'budget', 'budget', 'budget', 'budget'] : ['pause', 'resume', 'resume']);
      // Half the time a budget is a little more than what was sent before, so lists that are behind make it look like a cut.
      const last = world.sent.findLast((x) => x.id === thing.id); const amount = last && chance(0.5) ? last.amount + 1 + upTo(15) : 1 + upTo(chance(0.5) ? 15 : 45);
      return { type: thing.parent ? 'ad_set' : 'campaign', id: thing.id, action, ...(action === 'budget' ? { daily_budget: amount } : {}) };
    };
    // Left to chance, little comes near the limit. So often the one that fills it up best is picked, or one that would go past it, best of all
    // one that looks like a cut on its page.
    const lower = ({ id, daily_budget: amount }) => Number(amount <= (world.seen.page.get(id)?.budget?.amount ?? 0));
    const idea = () => {
      const mood = pick(['any', 'fill', 'push', 'push']); const some = Array.from({ length: mood === 'any' ? 1 : 8 }, anyIdea).map((one) => ({ one, sum: world.after([one]) }));
      const good = some.filter(({ sum }) => (mood === 'push' ? sum > world.limit : sum <= world.limit)); if (mood === 'fill') good.sort((a, b) => b.sum - a.sum); else good.sort((a, b) => lower(b.one) - lower(a.one)); return (good[0] ?? some[0]).one;
    };
    const harmless = (a, id) => a.action === 'pause' || (a.action === 'budget' && world.isCut(a, id)); const couldAsk = (asked) => !asked.some((a) => world.failed.has(a.id)) && !world.failed.has('ad-accounts') && !world.failed.has('changes');
    const fits = (asked) => world.now > world.calm + 8 * HOUR && !world.failed.size && !world.later.length && world.after(asked) <= world.limit && world.after(asked, true) <= world.limit;
    const pool = [];
    for (let step = 0; step < 26; step += 1) {
      world.mode = pick(['fine', 'fine', 'fine', 'fine', 'shaky', 'dark']); world.failed.clear(); world.log.push(`-- ${step} ${world.mode}, ${Math.round((world.now - START) / MINUTE)} min, ${world.cost(true)}`);
      const suggest = async () => {
        if (chance(0.1)) { try { pool.push({ held: await ads.launch(me, { ad_account: 'home1', name: 'New', headline: 'Hot', daily_budget: 5 + upTo(40), link: 'https://shop.example', picture: 'https://shop.example/a.png' }) }); } catch (error) { if (!error.problem) throw error; } return; }
        const asked = Array.from({ length: 1 + upTo(3) }, idea); const safe = asked.every(harmless) && asked.every((a, i) => asked.slice(0, i).every((b) => b.id !== a.id || a.action === 'pause' || b.action === 'pause' || a.daily_budget <= b.daily_budget)); const ok = fits(asked);
        try { (await ads.change(me, asked)).forEach((held, i) => pool.push({ held, asked: asked[i] })); } catch (error) {
          if (!error.problem) throw error;
          if (safe && asked.every(harmless) && couldAsk(asked)) world.faults.push(`a cut or a pause wasn’t taken: ${JSON.stringify(asked)}: ${error.problem}`); else if (ok && couldAsk(asked) && !world.failed.size) world.faults.push(`something that fits wasn’t taken: ${JSON.stringify(asked)}: ${error.problem}`);
        }
      };
      await Promise.all(Array.from({ length: chance(0.2) ? 2 : 1 }, suggest));
      if (world.edits && chance(0.2)) world.edit(pool.map((p) => p.asked?.id));
      // Someone who lowers budgets on the platform also lowers the limit to what runs now. Then every raise goes past it.
      if (between().length && chance(0.4)) { world.limit = Math.max(1, Math.floor(world.cost(false))); await ads.setLimit(me, world.limit); } else if (![25, LIMIT, 70].includes(world.limit) && chance(0.2)) { world.limit = LIMIT; await ads.setLimit(me, LIMIT); }
      if (chance(0.05)) { world.limit = pick([25, LIMIT, LIMIT, 70]); await ads.setLimit(me, world.limit); }
      world.pass(pick([0, 0, 1000, MINUTE, 7 * MINUTE, 16 * MINUTE, 25 * MINUTE, 50 * MINUTE, 100 * MINUTE, step % 6 === 5 ? 9 * HOUR : 0]));
      if (pool.length && chance(0.75)) {
        world.failed.clear(); const go = Array.from({ length: Math.min(pool.length, 1 + upTo(3)) }, () => pool.splice(upTo(pool.length), 1)[0]); const before = go.map(({ asked, held }) => asked && harmless(asked, held.id)); const alone = go.length === 1 && go[0].asked && fits([go[0].asked]);
        const how = async () => (chance(0.5) ? ads.approve(me, go.map((g) => g.held.id)) : (await Promise.all(go.map((g) => ads.approve(me, g.held.id)))).flat());
        let answers; try { answers = await how(); } catch (error) { if (!error.problem) throw error; answers = []; }
        answers.forEach((c, i) => {
          const { asked } = go[i]; world.log.push(`${c.text}: ${c.status} ${c.problem ?? ''}`); world.tally(`${asked?.action ?? 'launch'} ${c.status}`); if (c.status === 'waiting') pool.push(go[i]);
          if (c.status === 'waiting' && !c.problem.startsWith('This changed on the ad platform') && asked && couldAsk([asked]) && ((before[i] && harmless(asked, c.id)) || (alone && !world.failed.size))) world.faults.push(`${before[i] ? 'a cut or a pause' : 'something that fits'} wasn’t sent: ${JSON.stringify(asked)}: ${c.problem}`);
        });
      }
      if (chance(0.1)) store.endSending();
      assert.deepEqual(world.faults, [], `seed ${seed}, step ${step}:\n${world.log.join('\n')}`);
    }
  } finally { store.close(); }
  for (const [what, n] of Object.entries(world.count)) totals[what] = (totals[what] ?? 0) + n;
};

test('R2: whatever happens, our changes never pass the limit, and no true cut or pause is refused', async () => {
  const from = Number(process.env.LIMIT_FROM ?? 1); const seeds = Number(process.env.LIMIT_SEEDS ?? 120); const totals = {}; const failed = [];
  for (let seed = from; seed < from + seeds; seed += 1) { try { await play(seed, totals); } catch (error) { if (!process.env.LIMIT_ALL) throw error; failed.push([seed, error.message.split('\n').find((l) => l.startsWith("+   '")) ?? error.message.split('\n')[0]]); } }
  if (process.env.LIMIT_ALL) { console.log(JSON.stringify(totals)); console.log(failed.length, failed.slice(0, 12)); }
  // It only means something when each kind was really sent, and raises were really refused.
  for (const how of ['budget done', 'budget waiting', 'budget unknown', 'resume done', 'resume waiting', 'resume unknown', 'pause done', 'launch done', 'slow', 'edit', 'excused', 'moved on']) assert.ok(totals[how] > 3, `${how}: ${totals[how]}`);
});

// Seeds that went wrong once.
test('R2: a budget that’s put back on the platform while a raise waits doesn’t get past the limit', async () => { await play(80058, {}); });
