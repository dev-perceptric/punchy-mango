import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { createAds } from './ads.mjs';
import { createApp } from './app.mjs';
import { createChat } from './chat.mjs';
import { createEntry } from './entry.mjs';
import { createMcp } from './mcp.mjs';
import { createPush } from './push.mjs';
import { openStore } from './store.mjs';

const MINUTE = 60_000; const HOUR = 60 * MINUTE; const DAY = 24 * HOUR;
const NOON = Date.UTC(2027, 0, 15, 12);
const phone = (n) => `ExponentPushToken[phone-${n}]`;
const WORDS = { title: 'Hot sauce', body: 'Ad turned down', open: 'today' };
const SEND = 'https://exp.host/--/api/v2/push/send'; const RECEIPTS = 'https://exp.host/--/api/v2/push/getReceipts';
const gone = (to) => ({ status: 'error', message: `"${to}" is not a registered push notification recipient`, details: { error: 'DeviceNotRegistered' } });
const MANY = { changes: [{ action: 'pause', type: 'campaign', id: 'c1' }, { action: 'pause', type: 'campaign', id: 'c1' }] };

// The real store, app, ads and chat, and a stand-in for Expo that answers as its docs say. Nothing leaves this computer.
// `tickets` and `receipts` say what Expo answers for a phone or a ticket, when it isn't “ok”.
const setUp = async (t, { token, fetchImpl, replies = [] } = {}) => {
  const logged = []; t.mock.method(console, 'error', (...words) => { const line = words.join(' '); if (!line.includes('ExperimentalWarning')) logged.push(line); });
  const at = { now: NOON }; const clock = () => at.now; const calls = []; const tickets = {}; const receipts = {}; let n = 0; let held = 0;
  const path = join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db'); const store = openStore(path, { now: clock });
  const expo = async (url, init) => {
    const body = JSON.parse(init.body); calls.push({ url, method: init.method, headers: init.headers, body });
    const data = url === SEND ? body.map(({ to }) => tickets[to] ?? { status: 'ok', id: `ticket-${n += 1}` }) : Object.fromEntries(body.ids.filter((id) => receipts[id] !== null).map((id) => [id, receipts[id] ?? { status: 'ok' }]));
    return Response.json({ data });
  };
  const push = createPush({ store, fetchImpl: fetchImpl ?? expo, token, now: clock });
  const campaign = { id: 'c1', name: 'Taco night', platform: 'facebook', platformCampaignId: '101', platformAdAccountId: 'act_1', status: 'active', budget: { amount: 30, type: 'daily' } };
  const zernio = { waitMs: 1000, as: (_who, work) => work(), later: (work) => work(), all: async (where) => (where === '/ad-accounts' ? [{ id: 'home1', platform: 'facebook', platformAdAccountId: 'act_1', name: 'Hot sauce', currency: 'USD' }] : []), pages: async () => ({ rows: [{ ...campaign, adCount: 1, metrics: { spend: 20, conversions: 2 } }], metas: [{ syncedAt: new Date(at.now).toISOString() }], more: false }), get: async () => campaign, stage: async () => ({ id: `ch${held += 1}` }) };
  const ai = { beta: { messages: { stream: (request) => { const reply = replies.shift(); return { on() {}, finalMessage: async () => ({ ...reply, model: request.model, usage: { input_tokens: 1, output_tokens: 1 } }) }; } } } };
  const publicUrl = 'https://p.example'; const ads = createAds({ store, zernio, publicUrl, now: clock }); const entry = createEntry({ store, publicUrl, now: clock });
  const chat = createChat({ store, ads, ai, publicUrl, mcp: createMcp({ studio: {}, ads: { ...ads, ...ads.uncounted }, store, publicUrl }) });
  const app = createApp({ studio: {}, ads, entry, chat, push, store, site: tmpdir(), folder: tmpdir(), publicUrl });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => { app.closeAllConnections(); app.close(); store.close(); });
  const person = (name) => { const pass = `pms_${name}`; const id = store.signIn(`${name}@shop.example`, pass, NOON + 365 * DAY); store.setPlan(id, 'plus'); store.startAds(id, `p-${name}`, 50); store.agreeAi(id); return { id, pass, auth: { Authorization: `Bearer ${pass}` } }; };
  const maya = person('maya'); const sam = person('sam');
  const ask = async (method, where, body, headers = maya.auth) => { const r = await fetch(`http://127.0.0.1:${app.address().port}${where}`, { method, headers, body: typeof body === 'string' ? body : JSON.stringify(body) }); const text = await r.text(); return { status: r.status, text, body: r.headers.get('content-type') === 'application/json' && text ? JSON.parse(text) : null }; };
  store.addPass({ pass: 'pma_gpt', kind: 'access', account: maya.id, app: 'a', appName: 'ChatGPT', connection: 'c', until: NOON + DAY });
  const suggest = (args = MANY) => ask('POST', '/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'suggest_changes', arguments: args } }, { Authorization: 'Bearer pma_gpt' });
  const phones = (who = maya) => store.devices(who.id).map((d) => d.token);
  return { at, path, calls, tickets, receipts, logged, store, push, maya, sam, ask, suggest, phones, sent: () => calls.filter((c) => c.url === SEND).flatMap((c) => c.body) };
};
// The store's rows have no prototype, which a strict comparison minds.
const plain = (rows) => rows.map((row) => ({ ...row }));
const settled = () => new Promise((done) => { setTimeout(done, 20); });

test('a phone belongs to whoever signed in last', async (t) => {
  const s = await setUp(t); const body = { token: phone(1), zone: 'America/New_York' };
  assert.deepEqual([(await s.ask('POST', '/api/devices', body)).status, plain(s.store.devices(s.maya.id))], [200, [{ ...body, addedAt: NOON }]]);
  assert.deepEqual((await s.ask('POST', '/api/devices', body, s.sam.auth)).body, {}); assert.deepEqual([s.phones(), s.phones(s.sam)], [[], [phone(1)]]);
  await s.push.tell(s.maya.id, WORDS); assert.equal(s.calls.length, 0);
  // R6: nobody can remove another person's phone.
  assert.equal((await s.ask('DELETE', '/api/devices', { token: phone(1) })).status, 200); assert.deepEqual(s.phones(s.sam), [phone(1)]);
  await s.ask('DELETE', '/api/devices', { token: phone(1) }, s.sam.auth); assert.deepEqual(s.phones(s.sam), []);
  assert.equal((await s.ask('POST', '/api/devices', body, {})).status, 401); assert.equal((await s.ask('GET', '/api/devices')).status, 404);
});

test('only an address from Expo is taken as a phone', async (t) => {
  const s = await setUp(t);
  for (const token of [undefined, null, 7, '', 'x', 'ExponentPushToken[]', 'ExponentPushToken[a', 'xExponentPushToken[a]', 'ExponentPushToken[a]x', 'ExponentPushToken[a]\n', 'ExponentPushToken[a b]', 'PushToken[a]', ['ExponentPushToken[a]'], `ExponentPushToken[${'a'.repeat(300)}]`]) for (const method of ['POST', 'DELETE']) { const said = await s.ask(method, '/api/devices', { token }); assert.equal(said.status, 400, String(token)); assert.ok(said.body.problem); }
  for (const token of ['ExponentPushToken[aB-3_x]', 'ExpoPushToken[aB-3_x]']) assert.equal((await s.ask('POST', '/api/devices', { token, zone: { odd: 1 } })).status, 200);
  assert.deepEqual(s.store.devices(s.maya.id).map((d) => d.zone), [null, null]); assert.doesNotMatch(s.logged.join(' '), /PushToken/);
});

test('someone has ten phones at most, and the oldest goes first', async (t) => {
  const s = await setUp(t); for (let i = 1; i <= 10; i += 1) { s.store.addDevice(s.maya.id, phone(i), null, s.maya.pass); s.at.now += 1; }
  s.store.addDevice(s.sam.id, phone('sam'), null, s.sam.pass); s.store.addDevice(s.maya.id, phone(1), null, s.maya.pass); s.at.now += 1; s.store.addDevice(s.maya.id, phone(11), null, s.maya.pass);
  assert.deepEqual(s.phones().sort(), [1, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(phone).sort()); assert.deepEqual(s.phones(s.sam), [phone('sam')]);
});

test('E67: signing out forgets the phone', async (t) => {
  const s = await setUp(t); const body = { token: phone(1), zone: null }; s.store.addDevice(s.sam.id, phone('sam'), null, s.sam.pass); await s.ask('POST', '/api/devices', body);
  const signIn = (pass) => { s.store.signIn('maya@shop.example', pass, NOON + DAY); return { Authorization: `Bearer ${pass}` }; }; const other = signIn('pms_other'); await s.ask('POST', '/api/devices', { token: phone(2) }, other);
  // Only the phone that used this pass goes, whatever phone is named.
  assert.deepEqual((await s.ask('POST', '/api/app/leave', { device: phone('sam') }, other)).body, {}); assert.deepEqual([s.phones(), s.phones(s.sam)], [[phone(1)], [phone('sam')]]); assert.equal((await s.ask('GET', '/api/account', undefined, other)).status, 401);
  // An old pass that's ended late doesn't take away a phone that signed in again since.
  const again = signIn('pms_again'); await s.ask('POST', '/api/devices', body, again); await s.ask('POST', '/api/app/leave', { device: phone(1) }); assert.deepEqual(s.phones(), [phone(1)]);
  // Signing out works whatever comes with it.
  for (const odd of ['{"device":', '', 'null', { device: { a: 1 } }]) { const more = signIn('pms_more'); await s.ask('POST', '/api/devices', { token: phone(3) }, more); assert.equal((await s.ask('POST', '/api/app/leave', odd, more)).status, 200); assert.equal((await s.ask('GET', '/api/account', undefined, more)).status, 401); assert.deepEqual(s.phones(), [phone(1)]); }
});

test('E67: a phone isn’t told anything once its pass ran out, and is forgotten', async (t) => {
  const s = await setUp(t); s.store.signIn('maya@shop.example', 'pms_short', NOON + DAY); for (const [n, pass] of [[1, 'pms_short'], [2, s.maya.pass]]) s.store.addDevice(s.maya.id, phone(n), null, pass);
  const db = new DatabaseSync(s.path); t.after(() => db.close()); const held = () => db.prepare('select token from devices order by token').all().map((d) => d.token);
  s.store.tidyDevices(); assert.deepEqual(held(), [phone(1), phone(2)]);
  s.at.now += DAY; await s.push.tell(s.maya.id, WORDS); assert.deepEqual(s.sent().map((m) => m.to), [phone(2)]);
  s.store.tidyDevices(); assert.deepEqual(held(), [phone(2)]);
});

test('E67: a phone needs the app’s pass, one that still works', async (t) => {
  const s = await setUp(t); s.store.signIn('maya@shop.example', 'websession', NOON + DAY);
  assert.equal((await s.ask('POST', '/api/devices', { token: phone(1) }, { Cookie: 'pm_session=websession' })).status, 403);
  // Signed out, or another person's, while the phone was being added.
  for (const pass of ['pms_gone', s.sam.pass, undefined]) assert.equal(s.store.addDevice(s.maya.id, phone(1), null, pass), false); assert.deepEqual(s.phones(), []);
});

test('E8: signing out everywhere forgets every phone of that person', async (t) => {
  const s = await setUp(t); for (const i of [1, 2]) s.store.addDevice(s.maya.id, phone(i), null, s.maya.pass); s.store.addDevice(s.sam.id, phone('sam'), null, s.sam.pass);
  assert.equal((await s.ask('POST', '/api/leave/all')).status, 200); assert.deepEqual([s.phones(), s.phones(s.sam)], [[], [phone('sam')]]);
});

test('a notification goes to each phone, the way Expo asks for it', async (t) => {
  const s = await setUp(t); for (const i of [1, 2]) s.store.addDevice(s.maya.id, phone(i), 'Europe/London', s.maya.pass); s.store.addDevice(s.sam.id, phone('sam'), null, s.sam.pass);
  await s.push.tell(s.maya.id, WORDS); const [{ url, method, headers, body }, ...more] = s.calls; assert.deepEqual([url, method, more], [SEND, 'POST', []]); assert.equal(headers['Content-Type'], 'application/json'); assert.equal('Authorization' in headers, false);
  assert.deepEqual(body, [1, 2].map((i) => ({ to: phone(i), title: 'Hot sauce', body: 'Ad turned down', sound: 'default', data: { open: 'today' } })));
  const safe = await setUp(t, { token: 'secret' }); safe.store.addDevice(safe.maya.id, phone(1), null, safe.maya.pass); await safe.push.tell(safe.maya.id, WORDS); safe.at.now += HOUR; await safe.push.receipts();
  assert.deepEqual(safe.calls.map((c) => [c.url, c.headers.Authorization]), [[SEND, 'Bearer secret'], [RECEIPTS, 'Bearer secret']]);
});

test('E66: a phone that’s gone is forgotten', async (t) => {
  const s = await setUp(t); for (const i of [1, 2, 3]) s.store.addDevice(s.maya.id, phone(i), null, s.maya.pass); s.tickets[phone(1)] = gone(phone(1)); s.receipts['ticket-1'] = gone(phone(2));
  await s.push.tell(s.maya.id, WORDS); assert.deepEqual(s.phones(), [phone(2), phone(3)]);
  await s.push.receipts(); assert.equal(s.calls.length, 1, 'it’s too early to ask'); s.at.now += 15 * MINUTE;
  await s.push.receipts(); assert.deepEqual([s.calls[1].url, s.calls[1].body], [RECEIPTS, { ids: ['ticket-1', 'ticket-2'] }]); assert.deepEqual(s.phones(), [phone(3)]);
  await s.push.receipts(); assert.equal(s.calls.length, 2, 'each is asked for until it’s there'); assert.deepEqual(s.logged, []);
});

test('another error keeps the phone, and a receipt that isn’t there yet is asked for again for a day', async (t) => {
  const s = await setUp(t); for (const i of [1, 2, 3]) s.store.addDevice(s.maya.id, phone(i), null, s.maya.pass); s.tickets[phone(1)] = { status: 'error', message: `no ${phone(1)}`, details: { error: 'MessageTooBig' } };
  s.receipts['ticket-1'] = { status: 'error', message: `no ${phone(2)}`, details: { error: 'InvalidCredentials' } }; s.receipts['ticket-2'] = null;
  await s.push.tell(s.maya.id, WORDS); s.at.now += HOUR; await s.push.receipts(); assert.equal(s.phones().length, 3); assert.equal(s.logged.length, 2); assert.match(s.logged.join(' '), /MessageTooBig.*InvalidCredentials/); assert.doesNotMatch(s.logged.join(' '), /PushToken|phone/);
  s.at.now += HOUR; await s.push.receipts(); assert.deepEqual(s.calls.at(-1).body, { ids: ['ticket-2'] }); s.at.now += DAY; await s.push.receipts(); assert.equal(s.calls.length, 3); assert.deepEqual(s.store.tickets(), []);
});

test('a phone that was added again isn’t lost to an old receipt', async (t) => {
  const s = await setUp(t); s.store.addDevice(s.maya.id, phone(1), null, s.maya.pass); await s.push.tell(s.maya.id, WORDS); s.receipts['ticket-1'] = gone(phone(1)); s.at.now += HOUR;
  s.store.addDevice(s.maya.id, phone(1), null, s.maya.pass); await s.push.receipts(); assert.deepEqual(s.phones(), [phone(1)]);
  s.store.dropDevice(phone(1)); assert.deepEqual(s.phones(), []);
});

test('a phone that was added again or taken over during a send stays', async (t) => {
  for (const who of ['maya', 'sam']) for (const answer of [gone(phone(1)), { status: 'ok', id: 'late' }]) {
    const s = await setUp(t, { fetchImpl: async () => { s.at.now += 1; s.store.addDevice(s[who].id, phone(1), null, s[who].pass); return Response.json({ data: [answer] }); } });
    s.store.addDevice(s.maya.id, phone(1), null, s.maya.pass); await s.push.tell(s.maya.id, WORDS); assert.deepEqual(s.phones(s[who]), [phone(1)]); assert.deepEqual(s.store.tickets(), [], 'an older send says nothing about this phone');
  }
});

test('telling says whether a phone got it, or there was none to tell', async (t) => {
  const s = await setUp(t); const tell = () => s.push.tell(s.maya.id, WORDS); assert.equal(await tell(), true); s.store.addDevice(s.maya.id, phone(1), null, s.maya.pass); assert.equal(await tell(), true);
  s.tickets[phone(1)] = { status: 'error' }; assert.equal(await tell(), false); s.store.addDevice(s.maya.id, phone(2), null, s.maya.pass); assert.equal(await tell(), true);
  const down = await setUp(t, { fetchImpl: async () => { throw new TypeError('x'); } }); down.store.addDevice(down.maya.id, phone(1), null, down.maya.pass); assert.equal(await down.push.tell(down.maya.id, WORDS), false);
});

test('a phone that’s told often still has its receipts read', async (t) => {
  const s = await setUp(t); s.store.addDevice(s.maya.id, phone(1), null, s.maya.pass); const tell = () => s.push.tell(s.maya.id, WORDS); const waiting = () => s.store.tickets().map((d) => d.ticket);
  await tell(); s.at.now += 10 * MINUTE; await tell(); assert.deepEqual(waiting(), ['ticket-1']); s.at.now += 5 * MINUTE; await s.push.receipts(); assert.deepEqual(s.calls.at(-1).body, { ids: ['ticket-1'] }); assert.deepEqual(waiting(), []);
  // After a day Expo has forgotten it, so a newer one takes its place.
  await tell(); s.at.now += DAY - 1; await tell(); assert.deepEqual(waiting(), ['ticket-3']); s.at.now += 1; await tell(); assert.deepEqual(waiting(), ['ticket-5']);
});

test('an error without a code says so in the log', async (t) => {
  const s = await setUp(t); s.store.addDevice(s.maya.id, phone(1), null, s.maya.pass); s.tickets[phone(1)] = { status: 'error', message: phone(1) }; await s.push.tell(s.maya.id, WORDS); assert.deepEqual(s.logged, ['A notification wasn’t taken: no reason given']);
});

test('receipts are still asked for after a restart, 1,000 at a time', async (t) => {
  const s = await setUp(t); let owner; for (let i = 0; i < 1001; i += 1) { const pass = `pms_p${i - (i % 10)}`; if (i % 10 === 0) owner = s.store.signIn(`p${i}@shop.example`, pass, NOON + 365 * DAY); s.store.addDevice(owner, phone(i), null, pass); s.store.setTicket(phone(i), `t${i}`); }
  s.at.now += HOUR; const again = openStore(s.path, { now: () => s.at.now }); const sizes = [];
  await createPush({ store: again, now: () => s.at.now, fetchImpl: async (_, { body }) => { const { ids } = JSON.parse(body); sizes.push(ids.length); return Response.json({ data: Object.fromEntries(ids.map((id) => [id, { status: 'ok' }])) }); } }).receipts();
  assert.deepEqual(sizes, [1000, 1]); assert.deepEqual(again.tickets(), []); again.close();
});

test('E69: at night it makes no sound', async (t) => {
  const s = await setUp(t); const loud = async (zone, hour, minute = 0) => { s.at.now = Date.UTC(2027, 0, 15, hour, minute); s.store.addDevice(s.maya.id, phone(1), zone, s.maya.pass); await s.push.tell(s.maya.id, WORDS); const last = s.sent().at(-1); assert.ok(!('sound' in last) || last.sound === 'default'); return 'sound' in last; };
  // New York is five hours behind in January.
  for (const [hour, minute, sound] of [[1, 59, true], [2, 0, false], [5, 0, false], [12, 59, false], [13, 0, true], [20, 0, true]]) assert.equal(await loud('America/New_York', hour, minute), sound, `${hour}:${minute}`);
  for (const zone of [null, '', 'Mars/Olympus', 'x'.repeat(5000)]) for (const hour of [3, 11, 19]) assert.equal(await loud(zone, hour), true, String(zone).slice(0, 20));
});

// Finds problems, and tells about the new ones.
const found = (s, account, adAccount, ...rest) => { const fresh = s.store.setAlerts(account, adAccount, ...rest); s.store.toldAlerts(account, adAccount, fresh.map((p) => p.key)); return fresh; };

test('E65: a problem that comes and goes is told once a day', async (t) => {
  const s = await setUp(t); s.store.addDevice(s.maya.id, phone(1), null, s.maya.pass); const problem = { key: 'link:x', title: 'Broken link', text: 'x' };
  const round = async (...now) => { const fresh = found(s, s.maya.id, 'home1', 'Hot sauce', now); if (fresh.length) await s.push.tell(s.maya.id, { title: 'Hot sauce', body: fresh[0].title, open: 'today' }); s.at.now += 6 * HOUR; };
  await round(problem); await round(); await round(problem); await round(); assert.equal(s.sent().length, 1);
  await round(problem); assert.equal(s.sent().length, 2); await round(); await round(problem); assert.equal(s.sent().length, 2); assert.equal(s.store.alerts(s.maya.id).length, 1, 'it still shows on Today');
});

test('the same problem is new only once', async (t) => {
  const s = await setUp(t); const a = { key: 'a', title: 'A', text: 'one' }; const b = { key: 'b', title: 'B', text: 'two' };
  const set = (problems, options, who = s.maya, home = 'home1') => found(s, who.id, home, 'Hot sauce', problems, options).map((p) => p.key); const open = (who = s.maya) => s.store.alerts(who.id).map((p) => p.key);
  assert.deepEqual(found(s, s.maya.id, 'home1', 'Hot sauce', [a, a]), [a]); assert.deepEqual(set([a]), []); assert.deepEqual(set([]), []); assert.deepEqual(open(), []);
  s.at.now += DAY; assert.deepEqual(set([a]), ['a']); s.at.now += 1; assert.deepEqual(set([{ ...a, text: 'changed' }, b]), ['b']);
  assert.deepEqual(plain(s.store.alerts(s.maya.id)), [{ adAccount: 'home1', name: 'Hot sauce', key: 'b', title: 'B', text: 'two', at: s.at.now }, { adAccount: 'home1', name: 'Hot sauce', key: 'a', title: 'A', text: 'changed', at: s.at.now - 1 }]);
  // Other ad accounts and other people have their own.
  assert.deepEqual(set([a], {}, s.maya, 'home2'), ['a']); assert.deepEqual(set([a], {}, s.sam), ['a']); set([], {}, s.sam); assert.deepEqual(open().sort(), ['a', 'a', 'b']);
});

test('a problem that wasn’t looked at stays open', async (t) => {
  const s = await setUp(t); const [a, b, c] = ['a', 'b', 'c'].map((key) => ({ key, title: key, text: '' })); const set = (...all) => found(s, s.maya.id, 'home1', 'Hot sauce', ...all).map((p) => p.key); const open = () => s.store.alerts(s.maya.id).map((p) => p.key).sort();
  set([a, b]); assert.deepEqual(set([], { unchecked: ['a', 'never seen'] }), []); assert.deepEqual(open(), ['a']);
  s.at.now += DAY; assert.deepEqual(set([c], { partial: true }), ['c']); assert.deepEqual(open(), ['a', 'c']); assert.deepEqual(set([a, c]), []); set([]); assert.deepEqual(open(), []);
});

test('problems of ad accounts that aren’t in use any more close, and closed ones go after 30 days', async (t) => {
  const s = await setUp(t); const set = (home, who = s.maya) => found(s, who.id, home, 'x', [{ key: 'a', title: 'a', text: '' }]).length; const open = (who = s.maya) => s.store.alerts(who.id).map((p) => p.adAccount);
  for (const home of ['h1', 'h2']) set(home); set('h1', s.sam); s.store.keepAlerts(s.maya.id, ['h2']); assert.deepEqual([open(), open(s.sam)], [['h2'], ['h1']]);
  const kept = () => s.store.tidyAlerts(); s.at.now += 30 * DAY; assert.equal(kept(), 0); s.at.now += 1; assert.equal(kept(), 1); assert.equal(kept(), 0); assert.deepEqual(open(), ['h2']); s.store.keepAlerts(s.maya.id, []); assert.deepEqual(open(), []);
});

test('Today shows the open problems', async (t) => {
  const s = await setUp(t); s.store.setAlerts(s.maya.id, 'home1', 'Hot sauce', [{ key: 'a', title: 'Ad turned down', text: 'Too spicy' }]);
  const { alerts, totals, ...rest } = (await s.ask('GET', '/api/today')).body; assert.deepEqual(totals, [{ currency: 'USD', spend: 20, results: 2 }]); assert.equal('problem' in rest, false);
  assert.deepEqual(alerts, [{ adAccount: 'home1', name: 'Hot sauce', key: 'a', title: 'Ad turned down', text: 'Too spicy', at: NOON }]); assert.deepEqual((await s.ask('GET', '/api/today', undefined, s.sam.auth)).body.alerts, []);
});

test('a push service that’s down breaks nothing', async (t) => {
  const secret = phone('secret');
  for (const fetchImpl of [async () => { throw new TypeError(secret); }, () => { throw new Error(secret); }, async () => new Response(`<p>${secret}</p>`, { status: 502 }), async () => Response.json({ errors: [{ code: 'PUSH_TOO_MANY_EXPERIENCE_IDS', message: secret, details: { a: [secret] } }] }, { status: 400 }), async () => Response.json({ errors: [{ code: secret }] }), async () => Response.json({ data: [null] }), async () => Response.json({ data: null }), async () => Response.json(null)]) {
    const s = await setUp(t, { fetchImpl }); s.store.addDevice(s.maya.id, secret, null, s.maya.pass); await s.push.tell(s.maya.id, WORDS); assert.deepEqual(s.store.tickets(), []);
    s.store.setTicket(secret, 'kept'); s.at.now += HOUR; await s.push.receipts(); assert.deepEqual(s.phones(), [secret]); assert.equal(s.store.tickets().length, 1); assert.ok(s.logged.length >= 1); assert.doesNotMatch(s.logged.join(' '), /PushToken|secret/);
  }
});

test('a change from ChatGPT tells the phone, one from our own chat doesn’t', async (t) => {
  const use = { content: [{ type: 'tool_use', id: 'use1', name: 'suggest_changes', input: MANY }], stop_reason: 'tool_use' };
  const s = await setUp(t, { replies: [use, { content: [{ type: 'text', text: 'See the cards.' }], stop_reason: 'end_turn' }] }); s.store.addDevice(s.maya.id, phone(1), null, s.maya.pass); s.store.addDevice(s.sam.id, phone('sam'), null, s.sam.pass);
  const said = await s.ask('POST', '/api/chat', { key: 'k', chat: null, text: 'Pause it', pay: false }); assert.match(said.text, /"type":"changes"/); await settled(); assert.equal(s.calls.length, 0);
  assert.match((await s.suggest()).text, /Ready, but nothing is sent yet/); await settled();
  assert.deepEqual(s.sent(), [{ to: phone(1), title: 'Waiting for your yes', body: '2 changes are ready for you to check.', sound: 'default', data: { open: 'today' } }]);
  await s.suggest({ changes: [MANY.changes[0]] }); await settled(); assert.equal(s.sent()[1].body, '1 change is ready for you to check.'); assert.equal(s.calls.length, 2);
  // Nothing was held, so there's nothing to tell.
  await s.suggest({ changes: [] }); await settled(); assert.equal(s.calls.length, 2); assert.deepEqual(s.logged, []);
});

test('telling the phone never holds up or breaks an answer', async (t) => {
  const s = await setUp(t, { fetchImpl: () => new Promise(() => {}) }); s.store.addDevice(s.maya.id, phone(1), null, s.maya.pass); assert.match((await s.suggest()).text, /Ready, but nothing is sent yet/);
  const held = { id: 'x', text: 'my secret sauce', status: 'waiting' }; const told = [];
  for (const onHeld of [() => { throw new Error('my secret sauce'); }, async () => { throw new Error('my secret sauce'); }, (...all) => { told.push(all); return new Promise(() => {}); }]) {
    const mcp = createMcp({ studio: {}, ads: { launch: async () => held, newForm: async () => held }, store: s.store, publicUrl: 'https://p.example', onHeld });
    for (const name of ['suggest_campaign', 'suggest_lead_form']) assert.match((await mcp(s.maya.id, { id: 1, method: 'tools/call', params: { name, arguments: {} } })).result.content[0].text, /Ready/);
  }
  await settled(); assert.deepEqual(told, [[s.maya.id, [held]], [s.maya.id, [held]]]); assert.equal(s.logged.length, 4); assert.doesNotMatch(s.logged.join(' '), /secret/);
});
