import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createAds } from './ads.mjs';
import { createApp } from './app.mjs';
import { openStore } from './store.mjs';
import { createWatch } from './watch.mjs';

const MINUTE = 60_000; const HOUR = 60 * MINUTE; const DAY = 24 * HOUR;
const NOON = Date.UTC(2027, 0, 15, 12);
const down = { key: 'a', title: 'Ad turned down', text: 'Too spicy' }; const broken = { key: 'link:x', title: 'Broken link', text: 'x: 404' }; const late = { key: 'b', title: 'Card declined', text: 'Pay $40' };
const never = () => new Promise(() => {});

// The real store, with a stand-in for the ads and the phones. `found` says what a look at somebody gives: a list, or something to run.
const setUp = (t, options = {}) => {
  // Node's own notice about SQLite comes whenever it likes, and isn't ours.
  const logged = []; t.mock.method(console, 'error', (...words) => { const line = words.join(' '); if (!line.includes('ExperimentalWarning')) logged.push(line); });
  const at = { now: NOON }; const clock = () => at.now; const store = openStore(join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db'), { now: clock }); t.after(() => store.close());
  const looked = []; const told = []; const found = {};
  const ads = { look: async (id) => { looked.push(id); const answer = found[id] ?? []; return typeof answer === 'function' ? answer() : answer; } };
  const push = { tell: async (account, words) => { told.push({ account, ...words }); return true; }, receipts: async () => {} };
  const start = (more) => createWatch({ store, ads, push, now: clock, ...options, ...more });
  const person = (name) => { const { id } = store.addAccount(name); store.startAds(id, `p-${name}`, 50); return id; };
  const home = (problems, { id = 'home1', name = 'Sunny’s', ...more } = {}) => ({ home: { id, name }, problems, unchecked: [], partial: false, syncedAt: new Date(at.now - HOUR).toISOString(), ...more });
  const open = (id) => store.alerts(id).map((a) => a.key).sort();
  return { at, store, ads, push, looked, told, found, logged, start, person, home, open, watch: start() };
};
const settled = () => new Promise((done) => { setTimeout(done, 20); });

test('E61: several problems make one notification for each ad account', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); const sam = s.person('sam'); const words = (n) => `${n} new problems found. Tap to see them.`;
  s.found[maya] = [s.home([down, broken, late]), s.home([down], { id: 'home2', name: 'Hot sauce' }), s.home([], { id: 'home3', name: 'Fine' })]; s.found[sam] = [s.home([down, late], { name: null })];
  await s.watch.round();
  assert.deepEqual(s.told, [{ account: maya, title: 'Sunny’s', body: words(3), open: 'today' }, { account: maya, title: 'Hot sauce', body: 'Ad turned down', open: 'today' }, { account: sam, title: 'This ad account', body: words(2), open: 'today' }]);
  assert.deepEqual(s.open(maya), ['a', 'a', 'b', 'link:x']);
});

test('a notification never has an amount or an ad’s text in it', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); const titles = ['Spent $40 of $50', 'Over the 50 EUR limit', '“Half price tacos” was turned down', 'Ad "Taco night" was turned down', 'Ad \'Taco night\' was rejected', 'Ad ‘Taco night’ was rejected', '’Taco night’ was rejected', '‹Taco night› was rejected', '「Taco night」 was rejected'];
  s.found[maya] = titles.map((title, i) => s.home([{ key: title, title, text: 'Pay $40' }], { id: `home${i}` }));
  await s.watch.round(); assert.deepEqual(s.told.map((n) => n.body), titles.map(() => '1 new problem found. Tap to see it.')); assert.doesNotMatch(JSON.stringify(s.told.map(({ title, body }) => [title, body])), /\$|40|50|taco/i);
  s.told.length = 0; const plain = ['Can\'t deliver', 'Can’t deliver', 'Your ads’ page is down']; s.found[maya] = plain.map((title, i) => s.home([{ key: title, title, text: '' }], { id: `home${i}` })); await s.watch.round(); assert.deepEqual(s.told.map((n) => n.body), plain);
});

test('a notification that wasn’t taken is tried again at the next round, once', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); const sent = []; let taken = false; s.push.tell = async (account, { body }) => { sent.push(body); return taken; }; s.found[maya] = [s.home([down])];
  await s.watch.round(); s.at.now += 6 * HOUR; taken = true; await s.watch.round(); s.at.now += 6 * HOUR; await s.watch.round(); s.at.now += 2 * DAY; await s.watch.round(); assert.deepEqual(sent, ['Ad turned down', 'Ad turned down']);
  // The server stops while it's being sent.
  s.found[maya] = [s.home([down, broken])]; s.push.tell = never; s.at.now += 6 * HOUR; s.watch.round(); await settled(); s.push.tell = async (account, { body }) => { sent.push(body); return true; };
  await s.start().wake(); await s.start().wake(); assert.deepEqual(sent.slice(2), ['Broken link']);
  // One that's gone again before it could be told isn't told.
  taken = false; s.push.tell = async (account, { body }) => { sent.push(body); return taken; }; s.found[maya] = [s.home([late])]; s.at.now += 6 * HOUR; const w = s.start(); await w.round(); taken = true; s.found[maya] = [s.home([])]; await w.round(); assert.deepEqual(sent.slice(3), ['Card declined']);
});

test('nothing new, nothing sent', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.found[maya] = () => [s.home([down, broken])];
  await s.watch.round(); s.at.now += 2 * DAY; await s.watch.round(); assert.equal(s.told.length, 1); assert.equal(s.looked.length, 2);
  s.found[maya] = () => [s.home([])]; await s.watch.round(); assert.deepEqual(s.open(maya), []); assert.equal(s.told.length, 1);
});

test('E64: an ad account that couldn’t be checked keeps its alerts', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.found[maya] = [s.home([down]), s.home([late], { id: 'home2' })]; await s.watch.round(); const before = s.told.length; s.at.now += 7 * HOUR;
  const set = t.mock.method(s.store, 'setAlerts'); const shut = (id) => s.home(null, { id, syncedAt: null });
  s.found[maya] = [shut('home1'), shut('home2')]; await s.watch.round(); assert.equal(set.mock.callCount(), 0); assert.deepEqual(s.open(maya), ['a', 'b']);
  s.found[maya] = () => { throw Object.assign(new Error('x'), { problem: 'No answer.', code: 'no_answer' }); }; await s.watch.round(); assert.deepEqual(s.open(maya), ['a', 'b']);
  // One that isn't in use any more is different.
  s.found[maya] = [shut('home1')]; await s.watch.round(); assert.deepEqual(s.open(maya), ['a']); s.found[maya] = []; await s.watch.round(); assert.deepEqual(s.open(maya), []);
  assert.equal(s.told.length, before);
});

test('old or unfinished looks close nothing, and still tell about new problems', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.found[maya] = [s.home([down, broken])]; await s.watch.round();
  const look = async (problems, more) => { s.at.now += HOUR; s.found[maya] = [s.home(problems, more)]; await s.watch.round(); return s.open(maya); };
  assert.deepEqual(await look([late], { syncedAt: null }), ['a', 'b', 'link:x']); assert.equal(s.told.at(-1).body, 'Card declined');
  assert.deepEqual(await look([], { syncedAt: new Date(s.at.now - DAY).toISOString() }), ['a', 'b', 'link:x']);
  assert.deepEqual(await look([], { syncedAt: 'soon' }), ['a', 'b', 'link:x']); assert.deepEqual(await look([], { partial: true }), ['a', 'b', 'link:x']);
  assert.deepEqual(await look([], { unchecked: ['link:x'] }), ['link:x']); assert.deepEqual(await look([]), []); assert.equal(s.told.length, 2);
});

test('once nothing runs, the problems of running ads close, whatever the last reading', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); const look = async (problems, more) => { s.at.now += HOUR; s.found[maya] = [s.home(problems, more)]; await s.watch.round(); return s.open(maya); };
  assert.deepEqual(await look([down, broken, late]), ['a', 'b', 'link:x']); assert.deepEqual(await look([late], { syncedAt: null }), ['a', 'b', 'link:x']);
  assert.deepEqual(await look([late], { syncedAt: null, idle: true }), ['b']); assert.deepEqual(await look([], { syncedAt: new Date(NOON - 30 * DAY).toISOString(), idle: true }), []);
});

test('one account failing doesn’t stop the others', async (t) => {
  const s = setUp(t); const [maya, sam, kim] = ['maya', 'sam', 'kim'].map(s.person); s.found[maya] = () => { throw new TypeError('secret words'); }; s.found[sam] = s.found[kim] = [s.home([down])];
  const tell = s.push.tell; s.push.tell = async (account, words) => { if (account === sam) throw new Error('secret words'); return tell(account, words); };
  await s.watch.round(); assert.deepEqual(s.looked, [maya, sam, kim]); assert.deepEqual(s.told.map((n) => n.account), [kim]);
  assert.deepEqual(s.logged, ['Couldn’t check one account: TypeError', 'Couldn’t check one account: Error']);
});

test('one that hangs is left behind, and what it finds later is not used', async (t) => {
  const s = setUp(t, { mostMs: 30 }); const maya = s.person('maya'); const sam = s.person('sam'); let answer; s.found[maya] = () => new Promise((done) => { answer = done; }); s.found[sam] = [s.home([down])];
  // The time limit alone doesn't keep a program running, so something else does here.
  const alive = setInterval(() => {}, 10); await s.watch.round(); clearInterval(alive); assert.deepEqual(s.told.map((n) => n.account), [sam]); assert.deepEqual(s.logged, ['Couldn’t check one account: too_long']);
  answer([s.home([down])]); await settled(); assert.deepEqual([s.told.length, s.open(maya)], [1, []]); assert.equal(s.store.adsOf(maya).watchedAt, null);
  await s.watch.wake(); assert.equal(s.looked.length, 2, 'their turn is over');
});

test('people are checked one after the other', async (t) => {
  const s = setUp(t); let busy = 0; let most = 0; for (const name of ['a', 'b', 'c']) s.found[s.person(name)] = async () => { busy += 1; most = Math.max(most, busy); await new Promise((done) => { setTimeout(done, 5); }); busy -= 1; return []; };
  await s.watch.round(); assert.deepEqual([s.looked.length, most], [3, 1]);
});

test('two rounds never overlap', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); let go; s.found[maya] = () => new Promise((done) => { go = () => done([]); });
  const first = s.watch.round(); await settled(); await s.watch.round(); s.at.now += 7 * HOUR; await s.watch.wake(); assert.equal(s.looked.length, 1);
  go(); await first; s.found[maya] = []; await s.watch.round(); assert.equal(s.looked.length, 2);
});

test('E58: waking up checks only when it’s time', async (t) => {
  const s = setUp(t); s.person('maya'); s.person('sam');
  await Promise.all(Array.from({ length: 10 }, () => s.watch.wake())); assert.equal(s.looked.length, 2);
  s.at.now += 6 * HOUR - 1; await s.watch.wake(); await s.start().wake(); assert.equal(s.looked.length, 2);
  s.at.now += 1; await s.start().wake(); assert.equal(s.looked.length, 4);
  const off = s.start({ hours: 0 }); s.at.now += DAY; await off.wake(); assert.equal(s.looked.length, 4);
  await s.start({ hours: 48 }).wake(); assert.equal(s.looked.length, 4); await s.start({ hours: NaN }).wake(); assert.equal(s.looked.length, 6);
});

test('E60: a round that was cut off goes on with the ones checked longest ago', async (t) => {
  const s = setUp(t); const [maya, sam, kim, lee] = ['maya', 'sam', 'kim', 'lee'].map(s.person); await s.watch.wake(); assert.deepEqual(s.looked, [maya, sam, kim, lee]);
  s.at.now += 6 * HOUR; s.looked.length = 0; s.found[sam] = never; s.watch.wake(); await settled(); assert.deepEqual(s.looked, [maya, sam]);
  // The server stopped while it looked at Sam, and starts again. Sam may be why, so he gets one more try, after everyone else.
  s.at.now += MINUTE; s.start().wake(); await settled(); assert.deepEqual(s.looked, [maya, sam, kim, lee, sam]);
  // It stopped again. That was his last try in this round.
  s.at.now += MINUTE; await s.start().wake(); await s.start().wake(); assert.equal(s.looked.length, 5);
  // A whole new round begins with the ones checked longest ago too, and with new tries.
  s.at.now += 6 * HOUR; s.looked.length = 0; s.found[sam] = []; s.found[kim] = never; s.start().wake(); await settled(); assert.deepEqual(s.looked, [maya, sam, kim]);
  s.found[kim] = [s.home([down])]; await s.start().wake(); assert.deepEqual(s.looked, [maya, sam, kim, lee, kim]); assert.deepEqual(s.told.map((n) => n.account), [kim]); await s.start().wake(); assert.equal(s.looked.length, 5);
  // When the next round is due first, it takes over.
  s.found[sam] = never; s.at.now += 6 * HOUR; s.start().wake(); await settled(); s.looked.length = 0; s.found[sam] = [];
  s.at.now += 7 * HOUR; await s.start().wake(); assert.deepEqual(s.looked, [kim, lee, maya, sam]);
});

test('someone who connects between two rounds has their first check at the next wake-up, once', async (t) => {
  const s = setUp(t); s.person('maya'); await s.watch.wake(); s.at.now += HOUR; const sam = s.person('sam'); await s.watch.wake(); await s.watch.wake(); assert.deepEqual(s.looked.slice(1), [sam]);
});

test('accounts without ads, or asleep, are skipped', async (t) => {
  const s = setUp(t); s.store.addAccount('bare'); const maya = s.person('maya'); const sam = s.person('sam'); s.store.setAsleep(maya, 1);
  await s.watch.round(); assert.deepEqual(s.looked, [sam]);
  // Put to sleep while it was being looked at.
  s.found[sam] = () => { s.store.setAsleep(sam, 1); return [s.home([down])]; }; await s.watch.round(); assert.deepEqual([s.told, s.open(sam)], [[], []]);
});

test('an ad account switched off during the look stays quiet', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.found[maya] = () => { s.store.pick(maya, 'home1', false); return [s.home([down]), s.home([late], { id: 'home2' })]; };
  await s.watch.round(); assert.deepEqual([s.open(maya), s.told.length], [['b'], 1]);
});

test('when it was last checked is only kept after a real look', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); const at = () => s.store.adsOf(maya).watchedAt; assert.equal(at(), null);
  s.found[maya] = [s.home(null, { syncedAt: null })]; await s.watch.round(); assert.equal(at(), null); s.found[maya] = []; await s.watch.round(); assert.equal(at(), null);
  s.found[maya] = [s.home([]), s.home(null, { id: 'home2', syncedAt: null })]; await s.watch.round(); assert.equal(at(), null, 'one of them wasn’t read'); s.found[maya] = [s.home([]), s.home([], { id: 'home2' })]; await s.watch.round(); assert.equal(at(), NOON);
  s.at.now += HOUR; s.found[maya] = () => { throw new Error('x'); }; await s.watch.round(); assert.equal(at(), NOON);
});

// The real ads, with a stand-in for Zernio, and the real server.
const online = async (t) => {
  const s = setUp(t); const zernio = { waitMs: 1000, as: (_who, work) => work(), later: (work) => work(), all: async (where) => (where === '/ad-accounts' ? [{ id: 'home1', platform: 'facebook', platformAdAccountId: 'act_1', name: 'Hot sauce', currency: 'USD' }] : []), pages: async (where) => ({ rows: where.endsWith('/alerts') ? [{ title: 'Ad turned down', message: 'Too spicy', entity: { id: '1' } }] : [], metas: [], more: false }) };
  const ads = createAds({ store: s.store, zernio, publicUrl: 'https://p.example', now: () => s.at.now }); const watch = s.start({ ads }); const wakes = [];
  const app = createApp({ studio: {}, ads, watch: { wake: () => { wakes.push(1); return watch.wake(); } }, store: s.store, site: tmpdir(), folder: tmpdir(), publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => { app.closeAllConnections(); app.close(); });
  const ask = (path, options) => fetch(`http://127.0.0.1:${app.address().port}${path}`, options);
  return { ...s, ads, watch, wakes, ask };
};

test('E70: being checked isn’t a visit, and uses no task', async (t) => {
  const s = await online(t); const maya = s.person('maya'); const seen = () => s.store.awake().find((a) => a.id === maya).seen; const before = seen();
  s.at.now += 5 * DAY; await s.watch.wake(); assert.equal(s.told.length, 1); assert.equal(s.store.planOf(maya).tasksUsed, 0); assert.equal(seen(), before);
  s.at.now += 10 * DAY; await s.watch.wake(); await s.ads.tidy(); assert.notEqual(s.store.adsOf(maya).asleep, 0);
});

test('E59: anyone can open /api/wake, and it shows and starts nothing more', async (t) => {
  const s = await online(t); const key = s.store.addAccount('maya').key; const maya = s.store.accountFor(key).id; s.store.startAds(maya, 'p0', 50); const today = async () => (await s.ask('/api/today', { headers: { Authorization: `Bearer ${key}` } })).json();
  assert.equal((await today()).watchedAt, null); const look = t.mock.method(s.ads, 'look');
  const answers = await Promise.all(Array.from({ length: 10 }, () => s.ask('/api/wake'))); for (const r of answers) assert.deepEqual([r.status, await r.text()], [200, '{}']);
  await settled(); assert.deepEqual([s.wakes.length, look.mock.callCount(), s.told.length], [10, 1, 1]); assert.equal((await today()).watchedAt, NOON);
  const head = await s.ask('/api/wake', { method: 'HEAD' }); assert.deepEqual([head.status, await head.text(), s.wakes.length, look.mock.callCount()], [200, '', 11, 1]);
  assert.equal((await s.ask('/api/wake', { method: 'POST' })).status, 401);
});

test('/api/wake answers before the check is done, and without one', async (t) => {
  const s = await online(t); const maya = s.person('maya'); t.mock.method(s.ads, 'look', never); assert.equal((await s.ask('/api/wake')).status, 200); assert.equal(s.store.adsOf(maya).watchedAt, null);
  const bare = createApp({ studio: {}, store: s.store, site: tmpdir(), folder: tmpdir(), publicUrl: 'https://p.example' }); await new Promise((up) => { bare.listen(0, '127.0.0.1', up); }); t.after(() => bare.close());
  assert.equal(await (await fetch(`http://127.0.0.1:${bare.address().port}/api/wake`)).text(), '{}');
});

test('a wake-up that fails bothers nobody', async (t) => {
  const s = setUp(t); t.mock.method(s.store, 'setting', () => { throw new Error('secret words'); }); await s.watch.wake(); assert.deepEqual(s.logged, ['Checking ads failed: Error']);
});

test('a check that wasn’t complete says so until one is', async (t) => {
  const s = await online(t); const key = s.store.addAccount('maya').key; const maya = s.store.accountFor(key).id; s.store.startAds(maya, 'p0', 50);
  const today = async () => (await (await s.ask('/api/today', { headers: { Authorization: `Bearer ${key}` } })).json()).unchecked; let answer; t.mock.method(s.ads, 'look', async () => answer());
  const look = async (...homes) => { s.at.now += 7 * HOUR; answer = () => homes.map((h) => h()); await s.watch.round(); return today(); };
  const fine = () => s.home([]); const with_ = (more) => () => s.home([], more);
  assert.equal(await today(), false); assert.equal(await look(fine), false);
  for (const more of [{ unchecked: ['link:x'] }, { partial: true }, { syncedAt: null }, { problems: null }]) { assert.equal(await look(fine, with_({ id: 'home2', ...more })), true, JSON.stringify(more)); assert.equal(await look(fine), false); }
  // A reading that's old is fine where nothing runs.
  assert.equal(await look(with_({ syncedAt: null, idle: true })), false);
  s.at.now += 7 * HOUR; answer = () => { throw Object.assign(new Error('x'), { code: 'no_answer' }); }; await s.watch.round(); assert.equal(await today(), true); assert.equal(await look(fine), false);
  // One that isn't in use doesn't matter.
  s.store.pick(maya, 'home2', false); assert.equal(await look(fine, with_({ id: 'home2', partial: true })), false);
});
