// Zernio's own request limits: 20 lists at once and a number of requests a minute, shared by every customer of ours.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createAds } from './ads.mjs';
import { openStore } from './store.mjs';
import { createZernio, ZernioError } from './zernio.mjs';

const BUSY = 'We’re a bit busy. Try again in a minute.';
const pause = (ms) => new Promise((done) => { setTimeout(done, ms); });
const answer = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), { status, headers });
const refused = (scope, after) => answer({ error: { code: 'rate_limited', message: 'Limit of 600 requests per minute reached. Retry after 1 seconds.', details: scope ? { scope } : {} } }, 429, after === undefined ? {} : { 'Retry-After': String(after) });
const isList = (method, path) => method === 'GET' && !/^\/(campaigns|ad-sets|ads|jobs)\/[^/]+$|^\/ads\/changes\//.test(path);

// A stand-in for Zernio that counts. Every customer has one ad account with five running campaigns of $1, two of them with the budget
// on an ad set, and a paused one. `say` can answer instead. `left` is what's left of the minute, and with a `limit` every answer says so.
const setUp = (t, { say = () => null, customers = 1, slow = 3, options = { waitMs: 3000 } } = {}) => {
  const seen = { asked: [], most: 0, lists: 0, left: Infinity, limit: 0, sent: [], gone: [] }; const held = new Map();
  const at = (home) => ({ platform: 'facebook', platformAdAccountId: `act_${home}` });
  const campaigns = (home) => [0, 1, 2, 3, 4, 5].map((i) => ({ ...at(home), id: `c${home}x${i}`, name: `C${i}`, platformCampaignId: `k${home}x${i}`, status: i === 5 ? 'paused' : 'active', budget: i === 3 || i === 4 ? null : { amount: 1, type: 'daily' } }));
  const sets = (home) => [3, 4].map((i) => ({ ...at(home), id: `s${home}x${i}`, name: `S${i}`, platformAdSetId: `a${home}x${i}`, platformCampaignId: `k${home}x${i}`, status: 'active', budget: { amount: 1, type: 'daily' } }));
  const fetchImpl = async (address, { method, headers }) => {
    const url = new URL(address); const path = url.pathname.replace('/v2', ''); const q = Object.fromEntries(url.searchParams); const list = isList(method, path);
    seen.asked.push({ method, path, q, key: headers['Idempotency-Key'] }); const said = say({ method, path, q, seen }); if (said) return said;
    if (list && seen.lists >= 20) return refused('in_flight', 1); if (seen.left <= 0) return refused('minute', 1); seen.left -= 1;
    if (list) { seen.lists += 1; seen.most = Math.max(seen.most, seen.lists); } await pause(slow); if (list) seen.lists -= 1;
    const told = seen.limit ? { 'RateLimit-Limit': String(seen.limit), 'RateLimit-Remaining': String(seen.left), 'RateLimit-Reset': String(Math.ceil((Date.now() + 200) / 1000)) } : {};
    const rows = (all) => answer({ data: all.filter((x) => (!q.status || q.status === 'not_deleted' || x.status === q.status) && (!q.campaignId || q.campaignId.split(',').includes(x.platformCampaignId)) && (!q.adSetId || q.adSetId.split(',').includes(x.platformAdSetId))), pagination: { nextCursor: null } }, 200, told);
    const [, kind, id, what] = path.split('/');
    if (path === '/ad-accounts') return answer({ data: [{ id: `h${q.profileId}`, ...at(q.profileId), name: 'Shop', currency: 'USD' }], pagination: {} }, 200, told);
    if (method === 'DELETE') { seen.gone.push(path); return answer({ id: 'job', status: 'succeeded' }); } if (path === '/accounts') return answer({ data: seen.gone.includes(`/accounts/l${q.profileId}`) || q.status ? [] : [{ id: `l${q.profileId}`, platform: 'metaads', status: 'connected', profileId: q.profileId }], pagination: {} }, 200, told);
    if (path === '/profiles') return answer({ data: seen.gone.includes(`/profiles/p${q.externalId}`) ? [] : [{ id: `p${q.externalId}`, externalId: q.externalId, isDefault: false }] }, 200, told); if (['alerts', 'ads'].includes(what)) return answer({ data: [], pagination: {} }, 200, told);
    if (what === 'campaigns') return rows(campaigns(id.slice(1))); if (what === 'ad-sets') return rows(sets(id.slice(1)));
    if (path.endsWith('/confirm')) { seen.sent.push(what); return answer({ status: 'confirmed', job: null }); }
    if (q.stage) { const key = `ch${held.size}`; held.set(key, path); return answer({ id: key, status: 'staged' }, 202); }
    const home = id.slice(1).split('x')[0]; const row = (kind === 'campaigns' ? campaigns : sets)(home).find((x) => x.id === id || x.platformCampaignId === id); return row ? answer(row) : answer({ error: { code: 'not_found', message: 'x' } }, 404);
  };
  const store = openStore(':memory:'); t.after(() => store.close()); t.mock.method(console, 'error', () => {});
  const people = Array.from({ length: customers }, (_, i) => { const { id } = store.addAccount(`P${i}`); store.setPlan(id, 'pro'); store.startAds(id, `${i}`, 50); return id; });
  const zernio = createZernio('sk', fetchImpl, options); const ads = createAds({ store, zernio, publicUrl: 'https://p.example', pollMs: 1, jobMs: 0, fileFor: async () => null });
  const budget = (i, amount) => ads.change(people[i], { action: 'budget', type: 'campaign', id: `c${i}x0`, daily_budget: amount }).then(([c]) => c);
  return { seen, store, people, zernio, ads, budget, approve: async (i, held) => (await ads.approve(people[i], held.id))[0] };
};

test('six suggestions at once all get an answer', async (t) => {
  const s = setUp(t, { customers: 6 }); const held = await Promise.all(s.people.map((_, i) => s.budget(i, 5)));
  assert.deepEqual(held.map((c) => c.status), Array(6).fill('waiting')); assert.ok(s.seen.most <= 16, `${s.seen.most} lists at once`);
  const done = await Promise.all(held.map((c, i) => s.approve(i, c))); assert.deepEqual(done.map((c) => c.status), Array(6).fill('done')); assert.ok(s.seen.most <= 16);
});

test('a customer with a lot to read doesn’t hold up another', async (t) => {
  const s = setUp(t); let big = 0; const all = Promise.all(Array.from({ length: 120 }, () => s.zernio.as('big', () => s.zernio.get('/ad-accounts', { profileId: '0' })).then(() => { big += 1; })));
  await s.zernio.as('small', () => s.zernio.get('/ad-accounts', { profileId: '0' })); assert.ok(big <= 24, `${big} before it`); await all; assert.equal(s.seen.most, 12);
});

test('a cut and a pause come through while raises wait', async (t) => {
  const s = setUp(t, { customers: 12 }); const order = []; const raises = s.people.slice(1).map((_, i) => s.budget(i + 1, 5).then(() => order.push('raise'))); await pause(1);
  const cut = s.budget(0, 0.5); const off = s.ads.change(s.people[0], { action: 'pause', type: 'campaign', id: 'c0x1' }); const [a, [b]] = await Promise.all([cut, off]);
  assert.deepEqual([(await s.approve(0, a)).status, (await s.approve(0, b)).status], ['done', 'done']); assert.ok(order.length < 11, 'after every raise'); await Promise.all(raises);
  // And when the minute is used up: the cut is there first once there's room again.
  const empty = setUp(t, { customers: 2, options: { waitMs: 15_000 } }); const held = await empty.budget(0, 0.5); empty.seen.left = 0; let over = false; const raise = empty.ads.change(empty.people[1], { action: 'resume', type: 'campaign', id: 'c1x5' }).then(() => { over = true; });
  // As with 600 a minute: room for one more every tenth of a second.
  const refill = setInterval(() => { empty.seen.left = Math.min(empty.seen.left + 1, 5); }, 100); t.after(() => clearInterval(refill));
  const from = Date.now(); assert.equal((await empty.approve(0, held)).status, 'done'); assert.ok(Date.now() - from < 5000); await raise; assert.equal(over, true);
});

test('a busy Zernio at the yes: with a scope nothing was sent, without one nobody knows', async (t) => {
  let confirm = null; let tries = 0; const s = setUp(t, { say: ({ path }) => { if (!path.endsWith('/confirm')) return null; tries += 1; return confirm?.(); } });
  const raise = await s.budget(0, 46); confirm = () => refused('in_flight', 60); let c = await s.approve(0, raise);
  assert.deepEqual([c.status, c.problem, tries], ['waiting', BUSY, 1]); assert.equal(s.store.sentSince(s.people[0], 'h0', 0).length, 0);
  // The same yes works later. A short wait is waited, and the same key says it's the same request.
  tries = 0; confirm = () => (tries === 1 ? refused('in_flight', 0) : null); c = await s.approve(0, raise); assert.deepEqual([c.status, tries], ['done', 2]); const keys = s.seen.asked.filter((r) => r.path.endsWith('/confirm')).map((r) => r.key); assert.equal(keys.at(-1), keys.at(-2));
  // From the platform itself, part of it may have been done. It counts, and it's never sent again by itself.
  const other = setUp(t, { say: ({ path }) => (path.endsWith('/confirm') ? (tries += 1, refused(null, 0)) : null) }); tries = 0; c = await other.approve(0, await other.budget(0, 46)); assert.deepEqual([c.status, tries], ['unknown', 1]); assert.match(c.problem, /Check it/);
  await assert.rejects(other.ads.change(other.people[0], { action: 'resume', type: 'campaign', id: 'c0x5' }), { code: 'over_limit' });
});

test('a raise isn’t sent long after its check, and a cut waits a little', async (t) => {
  let tries = 0; const say = ({ path }) => { if (!path.endsWith('/confirm')) return null; tries += 1; return tries === 1 ? refused('minute', 2.5) : null; };
  const raise = setUp(t, { say }); const held = await raise.budget(0, 5); assert.equal((await raise.approve(0, held)).status, 'waiting'); assert.equal(tries, 1);
  tries = 0; const cut = setUp(t, { say }); const lower = await cut.budget(0, 0.5); assert.equal((await cut.approve(0, lower)).status, 'done'); assert.equal(tries, 2);
});

test('when Zernio is always busy it ends in time, with our own words', async (t) => {
  for (const after of [0, 1, 60, undefined, 'soon']) {
    let on = false; const s = setUp(t, { say: () => (on ? refused('minute', after) : null), options: { waitMs: 400 } }); const held = [await s.budget(0, 0.5), await s.budget(0, 0.6), await s.budget(0, 5)]; on = true; const from = Date.now();
    await assert.rejects(s.budget(0, 5), { problem: BUSY }); await assert.rejects(s.ads.overview(s.people[0]), { problem: BUSY });
    const out = await s.ads.approve(s.people[0], held.map((c) => c.id)); assert.deepEqual(out.map((c) => [c.status, c.problem]), Array(3).fill(['waiting', BUSY])); assert.ok(Date.now() - from < 2000, `${after}: ${Date.now() - from} ms`);
    assert.ok(s.seen.asked.length < 60, `${after}: ${s.seen.asked.length} requests`);
  }
  // Slow answers don't keep anyone in line for longer either.
  const s = setUp(t, { slow: 300, options: { waitMs: 50 } }); const many = await Promise.allSettled(Array.from({ length: 20 }, () => s.zernio.get('/ad-accounts', { profileId: '0' }))); assert.equal(many.filter((x) => x.status === 'fulfilled').length, 12); assert.ok(many.filter((x) => x.reason).every(({ reason }) => reason instanceof ZernioError && reason.status === 429 && reason.message === BUSY));
});

test('after a raise that Zernio was too busy for, the cut and the pause behind it still come through', async (t) => {
  let until = 0; const s = setUp(t, { say: () => (Date.now() < until ? refused('second', 0.1) : null), options: { waitMs: 2000 } });
  const held = [await s.budget(0, 5), await s.budget(0, 0.5), (await s.ads.change(s.people[0], { action: 'pause', type: 'campaign', id: 'c0x1' }))[0], (await s.ads.change(s.people[0], { action: 'resume', type: 'campaign', id: 'c0x5' }))[0]];
  // Busy for longer than one change keeps trying.
  until = Date.now() + 500; const out = await s.ads.approve(s.people[0], [held[0], held[3], held[1], held[2]].map((c) => c.id)); assert.deepEqual(out.map((c) => c.status), ['waiting', 'waiting', 'done', 'done']); assert.deepEqual(s.seen.sent, [held[1].id, held[2].id]);
  // Twenty of them don't each wait for the whole time.
  const more = []; for (let i = 0; i < 20; i += 1) more.push(await s.budget(0, 0.5)); until = Infinity; const from = Date.now(); assert.ok((await s.ads.approve(s.people[0], more.map((c) => c.id))).every((c) => c.status === 'waiting')); assert.ok(Date.now() - from < 4500, `${Date.now() - from} ms`);
});

test('one check reads the lists of a small ad account once, and a long list still by what can spend', async (t) => {
  const s = setUp(t); await s.budget(0, 5); const lists = s.seen.asked.filter((r) => /\/(campaigns|ad-sets)$/.test(r.path)); assert.deepEqual(lists.map((r) => [r.path, r.q.status]).sort(), [['/ad-accounts/h0/ad-sets', 'not_deleted'], ['/ad-accounts/h0/campaigns', 'not_deleted']]);
  // Several changes at once ask for the ad accounts once.
  const from = s.seen.asked.length; await s.ads.change(s.people[0], [0, 1, 2].map((i) => ({ action: 'pause', type: 'campaign', id: `c0x${i}` }))); assert.equal(s.seen.asked.slice(from).filter((r) => r.path === '/ad-accounts').length, 1);
});

test('a slow job is asked about less and less, and a busy moment doesn’t lose it', async () => {
  const asked = []; const store = openStore(':memory:'); const { id } = store.addAccount('P'); store.setPlan(id, 'pro'); store.startAds(id, '0', 50);
  const zernio = createZernio('sk', async (address, { method }) => {
    const path = new URL(address).pathname.replace('/v2', ''); if (path === '/ad-accounts') return answer({ data: [{ id: 'h0', platform: 'facebook', platformAdAccountId: 'act_0', currency: 'USD' }], pagination: {} });
    if (path.startsWith('/jobs/')) { asked.push(path); return asked.length < 6 ? refused(null, 60) : answer({ status: asked.length < 9 ? 'running' : 'succeeded' }); } if (path.endsWith('/confirm')) return answer({ job: { id: 'j1' } }, 202);
    return method === 'PATCH' ? answer({ id: 'ch0' }, 202) : answer({ id: 'c1', name: 'C', platform: 'facebook', platformAdAccountId: 'act_0', platformCampaignId: 'k1', status: 'active', budget: { amount: 9, type: 'daily' } });
  }); const ads = createAds({ store, zernio, publicUrl: 'https://p.example', pollMs: 1, jobMs: 2000, fileFor: async () => null }); const error = console.error; console.error = () => {};
  try { const [held] = await ads.change(id, { action: 'pause', type: 'campaign', id: 'c1' }); const [c] = await ads.approve(id, held.id); assert.deepEqual([c.status, c.problem, asked.length], ['done', null, 9]); } finally { console.error = error; store.close(); }
});

// The checks of everyone's ads and the yes of one person go through the same line.
test('checks in the background never hold up a yes, however many there are', async (t) => {
  const s = setUp(t, { customers: 21, slow: 20 }); const held = await s.budget(0, 5); s.seen.most = 0; let over = 0; const checks = Promise.all(s.people.slice(1).map((id) => s.ads.look(id).then((all) => { over += 1; return all; })));
  await pause(50); assert.ok(s.seen.most <= 4, `${s.seen.most} at once`); assert.equal((await s.approve(0, held)).status, 'done'); assert.ok(over < 20, 'after every check');
  assert.ok((await checks).every(([l]) => l.problems), 'and every check still gets its answer');
});

test('checks in the background leave half of the minute to people, and wait when it’s used up', async (t) => {
  const s = setUp(t, { customers: 31, slow: 1, options: { waitMs: 300 } }); const held = await s.budget(0, 5); s.seen.limit = 60; s.seen.left = 60; let least = 60; const watching = setInterval(() => { least = Math.min(least, s.seen.left); }, 1); t.after(() => clearInterval(watching));
  const checks = Promise.all(s.people.slice(1).map((id) => s.ads.look(id))); await pause(300); assert.ok(least >= 25, `${least} left`);
  const from = Date.now(); assert.equal((await s.approve(0, held)).status, 'done'); assert.ok(Date.now() - from < 250, `${Date.now() - from} ms`); clearInterval(watching);
  // Used up by something else. A person hears that it's busy, and a check waits for the next minute.
  s.seen.left = 0; await pause(1100); await assert.rejects(s.ads.overview(s.people[0]), { problem: BUSY }); s.seen.left = 1000; s.seen.limit = 1000; await pause(1100); await s.ads.overview(s.people[0]); assert.ok((await checks).every(([l]) => l.problems));
});

test('tidying up waits for each account, and goes after people', async (t) => {
  let n = 0; const s = setUp(t, { customers: 3, say: ({ path }) => (path === '/accounts' && (n += 1) === 1 ? refused('second', 0.3) : null), options: { waitMs: 50 } });
  for (const id of s.people) s.store.setPlan(id, 'free'); const later = createAds({ store: s.store, zernio: s.zernio, publicUrl: 'https://p.example', now: () => Date.now() + 15 * 24 * 60 * 60_000 });
  await later.tidy(); assert.deepEqual(s.seen.gone.sort(), ['/accounts/l0', '/accounts/l1', '/accounts/l2']);
});

test('disconnecting at a deletion gets through a busy minute', async (t) => {
  let until = 0; const s = setUp(t, { say: () => (Date.now() < until ? refused('minute', 0.2) : null), options: { waitMs: 50 } }); const [id] = s.people; const held = await s.budget(0, 0.5);
  until = Date.now() + 300; await s.ads.disconnectAll(id); assert.deepEqual(s.seen.gone, [`/ads/changes/${held.id}`, '/accounts/l0']);
  s.seen.gone.length = 0; until = Date.now() + 300; await s.ads.removeProfile(id); assert.equal(s.seen.gone.at(-1), `/profiles/p${id}`);
});

test('a yes that waits for a busy Zernio isn’t sent any more once the account is locked', async (t) => {
  let tries = 0; const s = setUp(t, { say: ({ path }) => (path.endsWith('/confirm') ? (tries += 1, refused('in_flight', 0.1)) : null) }); const [id] = s.people; const held = [await s.budget(0, 0.5), await s.budget(0, 0.4)];
  const yes = s.ads.approve(id, held.map((c) => c.id)); while (!tries) await pause(1); s.store.startDeleting(id); const asked = s.seen.asked.length;
  assert.deepEqual((await yes).map((c) => c.status), ['waiting', 'waiting']); assert.equal(tries, 1); assert.equal(s.store.isSending(id), false); assert.equal(s.seen.asked.length, asked, 'and nothing more is read for it');
});

test('an account that’s gone while its yes or its look waits in line leaves nothing behind', async (t) => {
  let go; const s = setUp(t, { customers: 2 }); const [id] = s.people; const held = await s.budget(0, 5); const gone = new Promise((done) => { go = done; }); const real = s.zernio.get; let stop = false;
  s.zernio.get = async (path, query) => { if (stop && path.endsWith('/campaigns')) { stop = false; go(); } return real(path, query); };
  stop = true; const yes = s.ads.approve(id, [held.id]); await gone; s.store.startDeleting(id); s.store.clearAccount(id); const [c] = await yes; assert.deepEqual([c.status, c.text], ['failed', '']); assert.deepEqual(s.seen.sent, []);
  // The list of ad accounts comes in after the account was cleared.
  const [, other] = s.people; const look = s.ads.overview(other); s.store.startDeleting(other); s.store.clearAccount(other); await look.catch(() => {}); assert.deepEqual(s.store.picks(other), []);
  const made = s.seen.asked.length; await assert.rejects(s.ads.setLimit(other, 5), { code: 'deleting' }); assert.equal(s.store.adsOf(other), null); assert.equal(s.seen.asked.length, made);
});

test('a cut that Zernio was too busy for is still a cut', async (t) => {
  const s = setUp(t, { say: ({ path }) => (path.endsWith('/confirm') ? refused('in_flight', 60) : null) }); const cut = await s.budget(0, 0.5); const raise = await s.budget(0, 5);
  assert.deepEqual([await s.approve(0, cut), await s.approve(0, raise)].map((c) => [c.status, c.problem, c.costs]), [['waiting', BUSY, false], ['waiting', BUSY, true]]);
  // Unless it moved on and we couldn't read to what.
  const { id, text } = cut; s.store.movedOn(id, { text, plan: { ...JSON.parse(s.store.change(s.people[0], id).plan), read: false } }, 'x'); s.store.endChange(id, 'waiting', BUSY); assert.equal(s.ads.waiting(s.people[0]).find((c) => c.id === id).costs, true);
});

test('what our own chat reads has the person’s name on it too', async (t) => {
  const s = setUp(t); const who = []; const real = s.zernio.as; s.zernio.as = (...all) => { who.push(all[0]); return real(...all); }; await s.ads.uncounted.results(s.people[0], { ad_account: 'h0' }); assert.deepEqual(who, s.people);
});

test('a check of someone’s own ads doesn’t put their yes behind everyone else’s', async (t) => {
  const s = setUp(t, { slow: 30, say: ({ q }) => (q.long ? pause(300).then(() => answer({ data: [] })) : null) }); const order = []; const read = (who, options) => s.zernio.as(who, () => s.zernio.get('/ad-accounts', { profileId: '0', long: options?.last }), options).then(() => order.push(who));
  const all = [...Array.from({ length: 4 }, () => read('x', { last: true })), ...Array.from({ length: 8 }, (_, i) => read(`y${i}`))]; await pause(5); const yes = read('x').then(() => order.length); const rest = Array.from({ length: 24 }, (_, i) => read(`z${i}`));
  const place = await yes; assert.ok(place <= 16, `${place}th`); await Promise.all([...all, ...rest]);
});

test('with few requests a minute, checks leave nearly all of them to people, and then try one at a time', async (t) => {
  const s = setUp(t, { customers: 31, slow: 5 }); await s.budget(0, 5); s.seen.limit = 60; s.seen.left = 60; const small = Promise.all(s.people.slice(1).map((id) => s.ads.look(id)));
  await pause(300); const left = s.seen.left; assert.ok(left >= 48 && left < 55, `${left} left`);
  // Room comes back one request at a time, and each answer says it's still scarce. The checks don't take it all.
  await pause(2500); assert.ok(left - s.seen.left <= 1, `${left - s.seen.left} more`);
  // Once any answer says there's room again, they go on.
  s.seen.limit = s.seen.left = 1000; await s.ads.overview(s.people[0]); assert.ok((await small).every(([l]) => l.problems));
  // With 600 a minute it's tried again after a second, by one, and goes on as soon as there's room.
  const big = setUp(t, { customers: 31, slow: 5 }); await big.budget(0, 5); big.seen.limit = 600; big.seen.left = 299; const checks = Promise.all(big.people.slice(1).map((id) => big.ads.look(id)));
  await pause(300); const few = big.seen.left; assert.ok(few >= 295, `${few} left`); big.seen.most = 0; await pause(1300); assert.ok(few - big.seen.left >= 1 && big.seen.most === 1, `${few - big.seen.left} more, ${big.seen.most} at once`);
  big.seen.left = 600; assert.ok((await checks).every(([l]) => l.problems)); assert.equal(big.seen.most, 4);
});

test('a suggestion that’s still being prepared when its account goes ends in the usual answer', async (t) => {
  let go = null; const s = setUp(t, { say: ({ method }) => { if (method === 'PATCH') go?.(); return null; } }); const [id] = s.people;
  go = () => { s.store.startDeleting(id); s.store.clearAccount(id); }; await assert.rejects(s.budget(0, 5), { code: 'deleting', problem: 'This account is being deleted.' }); assert.deepEqual(s.store.changes(id), []);
});

test('a yes whose account goes while its budget is read again ends in the usual answer', async (t) => {
  for (const read of [false, undefined]) {
    let go = null; const s = setUp(t, { say: ({ method, path }) => { if (!path.startsWith('/ads/changes/') || path.endsWith('/confirm')) return null; go?.(); return answer({ id: 'w', status: 'staged', stale: method === 'GET', diff: [{ field: 'budget.amount', before: 60, after: 55, beforeAvailable: true }] }); } }); const [id] = s.people;
    s.store.addChange({ id: 'w', account: id, adAccount: 'h0', text: 'Meta: Change it from $10.00 to $55.00', plan: { costs: true, on: {}, budget: { 'c:k0x0': 55 }, ids: { 'c:k0x0': 'c0x0' }, live: { 'c:k0x0': 10 }, liveAt: 0, read } });
    go = () => { s.store.startDeleting(id); s.store.clearAccount(id); }; const [c] = await s.ads.approve(id, ['w']); assert.deepEqual([c.status, c.text], ['failed', '']); assert.deepEqual(s.seen.sent, []);
  }
});

test('a list can get less time for each request, and time that runs out halfway through an answer is no answer', async (t) => {
  const halfway = (_url, { signal }) => new Response(new ReadableStream({ start(line) { line.enqueue(new TextEncoder().encode('{"data":[')); signal.addEventListener('abort', () => line.error(new Error('stopped'))); } }));
  const never = (_url, { signal }) => new Promise((_, fail) => { signal.addEventListener('abort', () => fail(new Error('stopped'))); });
  const awake = setInterval(() => {}, 1000); t.after(() => clearInterval(awake));
  for (const fetchImpl of [halfway, never]) { const start = Date.now(); await assert.rejects(createZernio('k', fetchImpl).pages('/campaigns', {}, 500, { askMs: 20 }), (e) => e instanceof ZernioError && e.status === 0 && e.later === false); assert.ok(Date.now() - start < 2000); }
});
