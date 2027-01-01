import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { createAds } from './ads.mjs';
import { createApp } from './app.mjs';
import { createBilling } from './billing.mjs';
import { createChat } from './chat.mjs';
import { deleteFor } from './delete.mjs';
import { createEntry } from './entry.mjs';
import { createGoodbye } from './goodbye.mjs';
import { createMcp } from './mcp.mjs';
import { createPush } from './push.mjs';
import { openStore, SUSPENDED } from './store.mjs';
import { createStudio } from './studio.mjs';
import { suspendFor } from './suspend.mjs';
import { createWatch } from './watch.mjs';

const MINUTE = 60_000; const DAY = 24 * 60 * MINUTE; const EMAIL = 'maya@shop.example'; const PHONE = 'ExponentPushToken[maya]';
const PNG = Buffer.from('89504e470d0a1a0a0000', 'hex');
const gate = () => { let open; const opened = new Promise((done) => { open = done; }); return { open, opened }; };
const soon = async (look, what) => { for (const until = Date.now() + 5000; Date.now() < until; await new Promise((done) => { setTimeout(done, 2); })) { const found = await look(); if (found) return found; } throw new Error(`never happened: ${what}`); };

// The real server with every part switched on, and the command with a database connection of its own, as it's another program. Zernio,
// Stripe, fal, the AI and Expo are stand-ins.
const setUp = async (t) => {
  const logged = []; t.mock.method(console, 'error', (...words) => { const line = words.join(' '); if (!line.includes('ExperimentalWarning')) logged.push(line); });
  const at = { now: Date.now() }; const now = () => at.now; const data = mkdtempSync(join(tmpdir(), 'suspend-')); const path = join(data, 'punchy.db'); const store = openStore(path, { now }); const own = openStore(path, { now }); const raw = new DatabaseSync(path);
  const mails = []; const sent = []; const told = []; const removed = []; const paged = []; const has = { confirm: async () => ({ status: 'confirmed', job: null }), campaigns: async () => [], homes: async () => {}, stripe: async () => ({ data: [] }), page: async () => ({}), ai: async () => {}, alerts: [] }; let held = 0;
  const row = { id: 'c1', name: 'Taco night', platform: 'facebook', platformCampaignId: '101', platformAdAccountId: 'act_1', status: 'active', budget: { amount: 30, type: 'daily' } };
  const zernio = {
    waitMs: 1000, as: (_who, work) => work(), later: (work) => work(),
    all: async (what) => (what === '/ad-accounts' ? await has.homes() ?? [{ id: 'home1', platform: 'facebook', platformAdAccountId: 'act_1', name: 'Hot sauce', currency: 'USD' }] : what === '/accounts' ? [{ id: 'login1', platform: 'metaads', status: 'connected', createdAt: new Date(at.now - 30 * DAY).toISOString() }] : []),
    pages: async (what) => { if (what.endsWith('/alerts')) { await has.campaigns(); return { rows: has.alerts, metas: [], more: false }; } return { rows: [], metas: [], more: false }; },
    get: async () => row, stage: async () => ({ id: `ch${held += 1}` }), patch: async () => {}, remove: async (what) => { removed.push(what); return {}; },
    post: async (what) => { sent.push(what); return has.confirm(); },
  };
  const ai = { beta: { messages: { stream: (request) => ({ on() {}, async finalMessage() { await has.ai(); return { content: [{ type: 'tool_use', id: 'u1', name: 'check_ads', input: {} }], stop_reason: 'tool_use', model: request.model, usage: { input_tokens: 1, output_tokens: 1 } }; } }) } } };
  const fal = { start: async () => 'https://queue.fal.run/x/requests/1', news: async () => 'https://v3b.fal.media/x.png', download: async () => PNG }; const publicUrl = 'https://p.example'; const folder = join(data, 'files');
  const entry = createEntry({ store, publicUrl, now, mail: async (m) => { mails.push(m); } }); const studio = createStudio({ store, folder, fal, pollMs: 1 }); const ads = createAds({ store, zernio, publicUrl, now, pollMs: 1, jobMs: 40, againMs: 1 });
  const push = createPush({ store, now, fetchImpl: async (_url, { body }) => { const all = JSON.parse(body); told.push(...[all].flat()); return new Response(JSON.stringify({ data: all.map(() => ({ status: 'ok', id: 'x' })) })); } }); const watch = createWatch({ store, ads, push, now });
  const stripe = { get: async (what, values) => has.stripe(what, values), post: async (what) => { paged.push(what); return has.page(what); }, remove: async () => {} }; const billing = createBilling({ store, stripe, publicUrl, now });
  const goodbye = createGoodbye({ store, entry, ads, studio, billing, now, pollMs: 1 }); const chat = createChat({ store, ads, studio, ai, publicUrl, againMs: 1, mcp: createMcp({ studio, ads: { ...ads, ...ads.uncounted }, store, publicUrl }) });
  const app = createApp({ studio, ads, entry, billing, chat, push, watch, goodbye, store, site: join(import.meta.dirname, '..'), folder, publicUrl });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(async () => { app.closeAllConnections(); app.close(); await studio.settled(); raw.close(); own.close(); store.close(); rmSync(data, { recursive: true }); });
  const ask = async (method, where, { body, headers = {} } = {}) => { const r = await fetch(`http://127.0.0.1:${app.address().port}${where}`, { method, headers, redirect: 'manual', body: body && (typeof body === 'string' ? body : JSON.stringify(body)) }); const text = await r.text(); let read = null; try { read = JSON.parse(text); } catch { /* A file or a page. */ } return { status: r.status, set: r.headers.get('set-cookie'), body: read }; };
  // Maya has a browser, the iPhone app with alerts, an access key, and an AI app.
  const { id, key } = store.addAccount(EMAIL, 500); store.signIn(EMAIL, 'maya-web', at.now + 90 * DAY); store.signIn(EMAIL, 'pms_maya', at.now + 90 * DAY); store.addDevice(id, PHONE, null, 'pms_maya');
  const pass = (kind, word) => store.addPass({ pass: word, kind, account: id, app: 'a', appName: 'ChatGPT', connection: 'c', until: at.now + 90 * DAY }); pass('access', 'pma_maya'); pass('refresh', 'pmr_maya');
  store.startAds(id, 'p-maya', 500); store.setPlan(id, 'pro'); store.agreeAi(id); store.agreeMaking(id);
  const ways = { 'the website': { Cookie: 'pm_session=maya-web' }, 'the iPhone app': { Authorization: 'Bearer pms_maya' }, 'an access key': { Authorization: `Bearer ${key}` }, 'an AI app': { Authorization: 'Bearer pma_maya' } };
  const said = []; const asked = []; const run = (email = EMAIL, answer = email, more = {}) => suspendFor({ store: own, email, say: (line) => said.push(line), ask: async (question) => { asked.push(question); return answer; }, waitMs: 2000, pollMs: 1, closePages: createBilling({ store: own, stripe, publicUrl, now }).closePages, ...more });
  const everything = () => Object.fromEntries(raw.prepare(`select name from sqlite_master where type = 'table'`).all().map(({ name }) => [name, raw.prepare(`select * from ${name}`).all().map((x) => ({ ...x }))]));
  const suggest = () => { const change = `ch${held += 1}`; store.addChange({ id: change, account: id, adAccount: 'home1', text: 'Meta: Pause the campaign “Taco night”', plan: { costs: false, on: { 'c:101': false } } }); return change; };
  const code = async (email = EMAIL) => { at.now += MINUTE; await ask('POST', '/api/code', { body: { email } }); return /\d{6}/.exec(mails.at(-1).text)[0]; };
  return { paged, at, data, store, own, raw, id, key, ways, mails, sent, told, removed, has, logged, entry, studio, ads, billing, push, watch, goodbye, chat, ask, said, asked, run, everything, suggest, code };
};

// Every way in that needs someone, with what would do something if it got through.
const DOORS = [
  ['POST', '/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'approve_changes', arguments: { ids: ['ch1'] } } }], ['POST', '/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'make_picture', arguments: { prompt: 'a mango' } } }], ['POST', '/api/leave/all'],
  ['GET', '/api/studio'], ['GET', '/api/creations'], ['POST', '/api/price', { model: 'muse-image-2', prompt: 'x' }], ['POST', '/api/make', { model: 'muse-image-2', prompt: 'a mango' }], ['POST', '/api/make/agree'], ['DELETE', '/api/make/agree'], ['DELETE', '/api/creations/$made'],
  ['GET', '/api/ads'], ['GET', '/api/today'], ['GET', '/api/changes'], ['POST', '/api/ads/connect', { platform: 'Meta' }], ['POST', '/api/ads/use', { id: 'home1', used: true }], ['POST', '/api/ads/limit', { amount: 900 }], ['POST', '/api/ads/approve', { ids: ['ch1'] }], ['POST', '/api/ads/drop', { ids: ['ch1'] }], ['DELETE', '/api/ads/logins/login1'],
  ['POST', '/api/devices', { token: PHONE }], ['DELETE', '/api/devices', { token: PHONE }], ['POST', '/api/chat', { key: 'k1', text: 'How are my ads?' }], ['GET', '/api/chats'], ['GET', '/api/chats/$chat'], ['DELETE', '/api/chats/$chat'], ['POST', '/api/chat/agree'], ['DELETE', '/api/chat/agree'],
  ['GET', '/api/account'], ['POST', '/api/account/unlink', { id: 'c' }], ['POST', '/api/account/delete/code', {}], ['POST', '/api/account/delete', { code: '000000' }], ['POST', '/api/connect/ask', {}], ['POST', '/api/connect/answer', { yes: true }], ['POST', '/api/apple/purchase', { transaction: 'x' }],
  ['POST', '/api/billing/start', { plan: 'pro' }], ['POST', '/api/billing/credit', { dollars: 10 }], ['POST', '/api/billing/change', { plan: 'plus' }], ['POST', '/api/billing/manage', {}], ['POST', '/api/billing/check', { session: 'x' }],
];
// The ones that work for anyone, as they say nothing about an account or have tests of their own below.
const OPEN = ['/stripe', '/apple', '/claritia', '/app/connected', '/api/app/about', '/api/wake', '/oauth/register', '/oauth/token', '/api/code', '/api/enter', '/api/leave', '/api/app/enter', '/api/app/leave', '/api/account/deletion', '/api/entry', '/.well-known/oauth-protected-resource', '/.well-known/oauth-protected-resource/mcp', '/.well-known/oauth-authorization-server', '/.well-known/oauth-authorization-server/mcp', '/.well-known/openid-configuration'];

test('every address of the server is in one of the two lists', () => {
  const source = readFileSync(join(import.meta.dirname, 'app.mjs'), 'utf8'); const found = new Set([...source.slice(source.indexOf('export const createApp')).matchAll(/'(\/(?:api|mcp|oauth|stripe|apple|claritia|app|\.well-known)[\w./-]*)'/g)].map(([, path]) => path).filter((path) => !path.endsWith('/')));
  const known = new Set([...OPEN, ...DOORS.map(([, path]) => path)]); assert.deepEqual([...found].filter((path) => !known.has(path)), []); assert.ok(found.size > 40, String(found.size));
});

test('with a suspended account every door is shut, for every way in, and nothing changes', async (t) => {
  const s = await setUp(t); s.suggest(); const { creation } = await s.studio.make(s.id, { model: 'muse-image-2', prompt: 'x' }); await s.studio.settled(); const turn = s.store.startTurn({ account: s.id, key: 'old', chat: null, model: 'm', asked: 'Hi', pay: false }, {}); s.store.finishTurn(turn.id, { messages: [], shown: [], usd: 0, size: 1 });
  const all = DOORS.map(([method, path, body]) => [method, path.replace('$made', creation.id).replace('$chat', turn.chat), body]);
  // Each way in works before, where it may be used.
  for (const [who, headers] of Object.entries(s.ways)) assert.equal((await s.ask(who === 'an AI app' ? 'POST' : 'GET', who === 'an AI app' ? '/mcp' : '/api/account', { headers, body: who === 'an AI app' ? { jsonrpc: '2.0', id: 1, method: 'tools/list' } : undefined })).status, 200, who);
  const file = s.studio.get(s.id, creation.id).file; assert.equal(await s.run(), 0); const before = s.everything(); const mails = s.mails.length;
  for (const [who, headers] of Object.entries(s.ways)) for (const [method, path, body] of all) { const { status, body: said } = await s.ask(method, path, { headers, body }); assert.equal(status, 401, `${who}: ${method} ${path}`); assert.deepEqual(said, who === 'the iPhone app' && path !== '/mcp' ? { problem: SUSPENDED, code: 'suspended' } : { problem: 'Sign in first.' }); }
  assert.deepEqual(s.everything(), before); assert.deepEqual(s.sent, []); assert.equal(s.mails.length, mails); assert.deepEqual(s.told, []);
  // The AI app can't get a new pass with its old one, and the page doesn't know them any more.
  const refresh = await s.ask('POST', '/oauth/token', { body: 'grant_type=refresh_token&refresh_token=pmr_maya' }); assert.equal(refresh.status, 400); assert.equal(refresh.body.error, 'invalid_grant');
  assert.equal((await s.ask('GET', '/api/entry', { headers: s.ways['the website'] })).body.email, null);
  // Files open by their link, as before.
  assert.equal((await s.ask('GET', file)).status, 200);
});

test('only a right code says that an account is suspended', async (t) => {
  const s = await setUp(t); await s.run();
  const first = await s.ask('POST', '/api/code', { body: { email: EMAIL } }); const other = await s.ask('POST', '/api/code', { body: { email: 'new@shop.example' } }); assert.deepEqual({ ...first, body: null }, { ...other, body: null }); assert.deepEqual([first.body, other.body], [{ email: EMAIL }, { email: 'new@shop.example' }]); assert.equal(s.mails.length, 2); assert.equal(s.mails[0].text.replace(/\d{6}/g, ''), s.mails[1].text.replace(/\d{6}/g, ''));
  for (const path of ['/api/enter', '/api/app/enter']) {
    const right = await s.code(); const wrong = right === '111111' ? '222222' : '111111'; const guess = await s.ask('POST', path, { body: { email: EMAIL, code: wrong } }); assert.deepEqual(guess, await s.ask('POST', path, { body: { email: 'nobody@shop.example', code: wrong } })); assert.doesNotMatch(JSON.stringify(guess), /suspended/);
    const { status, body, set } = await s.ask('POST', path, { body: { email: ' Maya@Shop.example', code: right } }); assert.deepEqual([status, body, set], [403, { problem: SUSPENDED, code: 'suspended' }, null]);
    // The code is used up, and no second account was made.
    assert.equal((await s.ask('POST', path, { body: { email: EMAIL, code: right } })).status, 400);
  }
  assert.equal(SUSPENDED, 'This account is suspended. Write to support@punchymango.com.'); assert.equal(s.raw.prepare('select count(*) as n from accounts').get().n, 1); assert.equal(s.raw.prepare('select count(*) as n from sessions').get().n, 0);
});

test('what’s kept of an ended session goes once it would have run out, without anyone signing in', async (t) => {
  const s = await setUp(t); const kept = () => s.raw.prepare('select count(*) as n from stopped').get().n; s.store.signIn(EMAIL, 'pms_short', s.at.now + 1000); await s.run(); const all = kept(); assert.ok(all > 1);
  s.at.now += 999; s.store.tidyStopped(); assert.equal(kept(), all); s.at.now += 1; s.store.tidyStopped(); assert.equal(kept(), all - 1);
});

test('the iPhone’s own pass hears why it ended, for as long as the account is suspended', async (t) => {
  const s = await setUp(t); const app = s.ways['the iPhone app']; const ask = async (headers = app) => { const { status, body } = await s.ask('GET', '/api/account', { headers }); assert.equal(status, 401); return body; }; const plain = { problem: 'Sign in first.' }; const why = { problem: SUSPENDED, code: 'suspended' };
  // One that was signed out before, one that had run out, one of someone else and one that never was say nothing.
  const sam = s.store.signIn('sam@shop.example', 'pms_sam', s.at.now + DAY); s.store.signIn(EMAIL, 'pms_out', s.at.now + DAY); s.store.signOut('pms_out'); s.store.signIn(EMAIL, 'pms_old', s.at.now + 1000); s.at.now += 2000; await s.run();
  assert.deepEqual(await ask(), why); for (const pass of ['pms_out', 'pms_old', 'pms_never']) assert.deepEqual(await ask({ Authorization: `Bearer ${pass}` }), plain, pass); assert.equal((await s.ask('GET', '/api/account', { headers: { Authorization: 'Bearer pms_sam' } })).status, 200);
  s.store.signOutAll(sam); assert.deepEqual(await ask({ Authorization: 'Bearer pms_sam' }), plain);
  // Signing out forgets it, and so does taking the suspension back or deleting the account.
  await s.ask('POST', '/api/app/leave', { headers: app }); assert.deepEqual(await ask(), plain);
  for (const end of [() => s.run(EMAIL, EMAIL, { undo: true }), () => s.store.startDeleting(s.id)]) {
    s.store.unsuspend(s.id); assert.equal(s.store.signIn(EMAIL, 'pms_maya', s.at.now + DAY), s.id); s.store.suspend(s.id); assert.deepEqual(await ask(), why); await end(); assert.deepEqual(await ask(), plain); assert.equal(s.raw.prepare('select count(*) as n from stopped').get().n, 0);
  }
});

test('whatever was let in a moment before gets nothing that works', async (t) => {
  const s = await setUp(t); const change = s.suggest(); s.own.suspend(s.id);
  // Each of these was past the door when the command ran.
  assert.equal(s.store.signIn(EMAIL, 'late', s.at.now + DAY), null); assert.equal(s.store.addDevice(s.id, PHONE, null, 'pms_maya'), false);
  s.store.addPass({ pass: 'pma_late', kind: 'access', account: s.id, app: 'a', appName: 'x', connection: 'd', until: s.at.now + DAY }); assert.equal(s.store.accountFor('pma_late'), null); for (const table of ['sessions', 'passes', 'devices']) assert.equal(s.raw.prepare(`select count(*) as n from ${table}`).get().n, 0, table);
  await assert.rejects(s.studio.make(s.id, { model: 'muse-image-2', prompt: 'x' }), { code: 'suspended', problem: SUSPENDED }); await assert.rejects(s.chat.send(s.id, { key: 'k', text: 'Hi' }), { code: 'suspended', problem: SUSPENDED });
  for (const act of [() => s.billing.start(s.id, { plan: 'pro' }), () => s.billing.credit(s.id, 10), () => s.billing.manage(s.id)]) await assert.rejects(act(), { code: 'suspended', status: 403 });
  const [still] = await s.ads.approve(s.id, [change]); assert.equal(still.status, 'waiting'); assert.deepEqual(s.sent, []); assert.equal(s.store.balance(s.id) > 0, true);
});

test('a change that’s being sent is waited for, and after “Done” nothing is sent', async (t) => {
  const s = await setUp(t); const ids = [s.suggest(), s.suggest()]; const sending = gate(); s.has.confirm = async () => { await sending.opened; return { status: 'confirmed', job: null }; };
  const approved = s.ads.approve(s.id, ids); await soon(() => s.store.isSending(s.id), 'sending'); let over = false; const done = s.run().then((code) => { over = true; return code; });
  await soon(() => s.store.isSuspended(s.id), 'suspended'); await new Promise((wait) => { setTimeout(wait, 30); }); assert.equal(over, false); assert.match(s.said.at(-1), /being sent right now/);
  sending.open(); assert.equal(await done, 0); const count = s.sent.length; const all = await approved; assert.deepEqual(all.map((c) => c.status).sort(), ['done', 'waiting']); assert.equal(count, 1); assert.equal(s.sent.length, 1);
});

test('a yes that’s still being looked at when the command runs sends nothing', async (t) => {
  const s = await setUp(t); const change = s.suggest(); const listing = gate(); let asked = 0; s.has.homes = async () => { asked += 1; await listing.opened; };
  const approved = s.ads.approve(s.id, [change]); await soon(() => asked, 'looking'); assert.equal(await s.run(), 0); listing.open(); const [still] = await approved; assert.equal(still.status, 'waiting'); assert.deepEqual(s.sent, []);
});

test('a change that never ends is told about, and the account is suspended all the same', async (t) => {
  const s = await setUp(t); const change = s.suggest(); assert.equal(s.store.takeChange(s.id, change), true);
  assert.equal(await s.run(EMAIL, EMAIL, { waitMs: 10 }), 2); assert.match(s.said.at(-1), /is suspended, but 1 change was still being sent/); assert.equal(s.store.isSuspended(s.id), true);
  // Running it again only looks how that went, and asks nothing.
  s.at.now += 6 * MINUTE; s.store.endSending(); assert.equal(await s.run(EMAIL, 'never asked'), 0); assert.equal(s.asked.length, 1);
});

test('a busy Zernio isn’t asked again with a yes from before', async (t) => {
  const s = await setUp(t); const change = s.suggest(); let still; s.has.confirm = async () => ({ status: 'confirmed', job: null });
  const ads = createAds({ store: s.store, publicUrl: 'https://p.example', now: () => s.at.now, zernio: { waitMs: 1, as: (_w, work) => work(), later: (work) => work(), all: async () => [{ id: 'home1', platform: 'facebook', platformAdAccountId: 'act_1', name: 'Hot sauce', currency: 'USD' }], get: async () => ({}), post: async (_path, _body, more) => { still = more.still; return { status: 'confirmed', job: null }; } } });
  await ads.approve(s.id, [change]); assert.equal(still(), true); s.own.suspend(s.id); assert.equal(still(), false);
});

test('a chat that’s being answered stops at its next step, and the message comes back', async (t) => {
  const s = await setUp(t); const thinking = gate(); s.has.ai = () => thinking.opened; const events = []; const sent = s.chat.send(s.id, { key: 'k1', text: 'Hi' }, (event) => events.push(event)); await soon(() => events.length, 'began');
  s.own.suspend(s.id); thinking.open(); await sent; assert.deepEqual(events.at(-1), { type: 'problem', problem: SUSPENDED }); assert.equal(s.store.planOf(s.id).messagesUsed, 0);
});

test('background checks skip it, no alert goes out, and its logins stay connected', async (t) => {
  const s = await setUp(t); s.has.alerts = [{ title: 'Payment failed', message: 'Your card was declined.', entity: { id: 'x' } }]; const looking = gate(); let looks = 0; s.has.campaigns = async () => { looks += 1; await looking.opened; };
  // One check is under way when the command runs.
  const round = s.watch.round(); await soon(() => looks, 'looking'); s.own.suspend(s.id); looking.open(); await round; assert.deepEqual(s.told, []); assert.deepEqual(s.store.alerts(s.id), []);
  s.at.now += 7 * 60 * MINUTE; await s.watch.wake(); await s.watch.round(); assert.equal(looks, 1); assert.deepEqual(s.store.toWatch(), []); assert.equal(s.store.startWatch(s.id, s.at.now), false);
  await s.push.tell(s.id, { title: 'x', body: 'y', open: 'today' }); assert.deepEqual(s.told, []);
  // On Free, logins end when someone stays away for two weeks. They can't come by, so that waits, also right after it's taken back.
  s.store.setPlan(s.id, 'free'); s.at.now += 30 * DAY; await s.ads.tidy(); assert.deepEqual(s.removed, []); assert.equal(await s.run(EMAIL, EMAIL, { undo: true }), 0); await s.ads.tidy(); assert.deepEqual(s.removed, []); assert.equal(s.store.adsOf(s.id).asleep, 0); assert.deepEqual(s.store.toWatch(), [s.id]);
});

test('taking it back brings everything back but the sign-ins', async (t) => {
  const s = await setUp(t); const change = s.suggest(); await s.studio.make(s.id, { model: 'muse-image-2', prompt: 'x' }); await s.studio.settled(); const before = s.everything(); assert.equal(await s.run(), 0); assert.equal(await s.run(EMAIL, EMAIL, { undo: true }), 0);
  const after = s.everything(); const rest = ({ accounts, sessions: _s, passes: _p, devices: _d, ...more }) => ({ ...more, accounts: accounts.map(({ seen_at: _, ...a }) => a) }); assert.deepEqual(rest(after), rest(before)); for (const table of ['sessions', 'passes', 'devices']) assert.deepEqual(after[table], [], table);
  assert.match(s.said.at(-1), /have to sign in again/); for (const who of ['the website', 'the iPhone app', 'an AI app']) assert.equal((await s.ask('POST', '/mcp', { headers: s.ways[who], body: {} })).status, 401, who); assert.equal((await s.ask('GET', '/api/account', { headers: s.ways['an access key'] })).status, 200);
  const entered = await s.ask('POST', '/api/app/enter', { body: { email: EMAIL, code: await s.code() } }); assert.equal(entered.status, 200); assert.equal(entered.body.id, s.id); const { body } = await s.ask('POST', '/api/ads/approve', { headers: { Authorization: `Bearer ${entered.body.pass}` }, body: { ids: [change] } }); assert.equal(body.changes[0].status, 'done');
});

test('it shows the number, the plan and what goes on, and needs the address twice', async (t) => {
  const s = await setUp(t); s.store.setCustomer(s.id, 'cus_1'); s.store.setBilling(s.id, { sub: 'sub_1', plan: 'pro', extra: 0, yearly: false, leaving: false, from: s.at.now - DAY, paidUntil: s.at.now + 20 * DAY, until: s.at.now + 23 * DAY, later: null });
  s.store.setApple(s.id, { id: '1000', shop: 'Production', signed: 1, plan: 'plus', yearly: false, from: s.at.now - DAY, paidUntil: s.at.now + 20 * DAY, until: s.at.now + 23 * DAY, ends: s.at.now + 20 * DAY, period: 'a', later: null, leaving: false, renewal: false, over: false, free: false });
  s.store.startTurn({ account: s.id, key: 'old', chat: null, model: 'm', asked: 'My secret plan', pay: false }, {});
  for (const answer of ['', 'yes', 'sam@shop.example', undefined]) assert.equal(await s.run(EMAIL, answer ?? null), 1); assert.equal(s.store.isSuspended(s.id), false); assert.equal(s.asked.length, 4);
  for (const email of ['', 'maya', 'nobody@shop.example', null]) assert.equal(await s.run(email, email), 1); assert.equal(s.asked.length, 4);
  const shown = s.said.join('\n'); for (const part of [new RegExp(`Account ${s.id}, on the Pro plan`), /Ads that run now keep running.*We don’t touch them/, /Nothing is deleted/, /Stripe keeps charging them for the Pro plan\. Cancel it there.*cus_1/, /Apple keeps charging them for the Plus plan, and only they can stop that.*Subscriptions/]) assert.match(shown, part);
  assert.doesNotMatch(shown, /secret|Taco|ChatGPT/); assert.equal(await s.run(' Maya@shop.example '), 0); assert.equal(await s.run(EMAIL, 'never asked'), 0); assert.match(s.said.join('\n'), /suspended since \d{4}-\d\d-\d\d/);
  // Undo asks too, and has nothing to do for someone who isn't suspended.
  assert.equal(await s.run(EMAIL, 'x', { undo: true }), 1); assert.equal(s.store.isSuspended(s.id), true); assert.equal(await s.run(EMAIL, EMAIL, { undo: true }), 0); const asked = s.asked.length; assert.equal(await s.run(EMAIL, EMAIL, { undo: true }), 1); assert.equal(s.asked.length, asked);
});

test('payments and refunds still count while it’s suspended', async (t) => {
  const s = await setUp(t); s.store.setPlan(s.id, 'free'); s.store.setCustomer(s.id, 'cus_1'); await s.run(); const had = s.store.balance(s.id); const plan = { sub: 'sub_1', plan: 'plus', extra: 0, yearly: false, leaving: false, from: s.at.now, paidUntil: s.at.now + 30 * DAY, until: s.at.now + 33 * DAY, later: null };
  s.store.setBilling(s.id, plan); assert.equal(s.store.accountOfCustomer('cus_1'), s.id); assert.equal(s.store.planOf(s.id).id, 'plus'); s.store.topUp(s.id, 'pi_1', 1000); assert.ok(s.store.balance(s.id) >= had + 1000); const withIt = s.store.balance(s.id); assert.equal(s.store.takeBack(s.id, 'pi_1', 1000), true); assert.equal(s.store.balance(s.id), withIt - 1000);
  s.store.endBilling(s.id, 'sub_1'); assert.equal(s.store.planOf(s.id).id, 'free'); assert.ok(s.store.buyer(s.id)); assert.equal(s.store.isSuspended(s.id), true);
});

test('a suspended account can be deleted by email, and one that’s being deleted can’t be suspended', async (t) => {
  const s = await setUp(t); await s.run(); s.has.confirm = async () => { throw new Error('nothing is sent'); }; const said = [];
  const gone = createGoodbye({ store: s.store, entry: s.entry, ads: { disconnectAll: async () => {}, removeProfile: async () => {} }, studio: s.studio, billing: null, now: () => s.at.now, pollMs: 1 });
  s.raw.exec(`update accounts set customer = null, sub = null`); assert.equal(await deleteFor({ store: s.own, email: EMAIL, say: (line) => said.push(line), ask: async () => EMAIL, wake: () => gone.round(), waitMs: 2000, pollMs: 1 }), 0);
  assert.match(said.join('\n'), /suspended now\. Once it’s deleted that’s over too/); const left = s.raw.prepare('select * from accounts').get(); assert.equal(left.email, null); assert.equal(left.suspended_at, null); assert.ok(left.deleted_at);
  const sam = s.store.signIn('sam@shop.example', 'sam', s.at.now + DAY); s.store.startDeleting(sam); assert.equal(await s.run('sam@shop.example'), 1); assert.match(s.said.at(-1), /being deleted/); assert.equal(s.store.suspend(sam), false);
});

test('a database from before gets the column, and older code still works with it', (t) => {
  const path = join(mkdtempSync(join(tmpdir(), 'suspend-')), 'p.db'); openStore(path).close(); const old = new DatabaseSync(path); for (const table of ['sessions', 'passes', 'devices']) old.exec(`drop trigger ${table}_not_for_suspended`); old.exec('alter table accounts drop column suspended_at'); old.close();
  const store = openStore(path); t.after(() => store.close()); const id = store.signIn(EMAIL, 'web', Date.now() + DAY); assert.ok(store.accountIn('web')); assert.equal(store.suspend(id), true); assert.equal(store.suspend(id), false); assert.equal(store.accountIn('web'), null); assert.equal(store.unsuspend(id), true); assert.equal(store.unsuspend(id), false); assert.equal(store.signIn(EMAIL, 'web', Date.now() + DAY), id);
});

test('as a command it makes no new database, and no answer changes nothing', async (t) => {
  const s = await setUp(t); const run = (folder, args, input) => spawnSync(process.execPath, [join(import.meta.dirname, 'suspend.mjs'), ...args], { env: { PATH: process.env.PATH, DATA_DIR: folder }, input, encoding: 'utf8', timeout: 20_000 });
  const none = join(s.data, 'none'); assert.equal(run(none, [EMAIL], '').status, 1); assert.equal(existsSync(none), false); for (const args of [[], ['a', 'b'], [EMAIL, '--now']]) { const { status, stderr } = run(s.data, args, ''); assert.equal(status, 1); assert.match(stderr, /^Use: npm run suspend/m); }
  const no = run(s.data, [EMAIL], ''); assert.equal(no.status, 1); assert.match(no.stdout, /Nothing changed/); assert.equal(s.store.isSuspended(s.id), false);
  // The server that's running takes note at once.
  assert.equal(run(s.data, [EMAIL], `${EMAIL}\n`).status, 0); assert.equal((await s.ask('GET', '/api/account', { headers: s.ways['the website'] })).status, 401); assert.equal(run(s.data, [EMAIL, '--undo'], `${EMAIL}\n`).status, 0); assert.equal((await s.ask('GET', '/api/account', { headers: s.ways['an access key'] })).status, 200);
});

test('open payment pages close, and when Stripe doesn’t answer it says so and suspends all the same', async (t) => {
  const s = await setUp(t); s.store.setCustomer(s.id, 'cus_1'); const pages = async (what, values) => ({ data: what === '/checkout/sessions' && values.status === 'open' ? [{ id: 'cs_1' }, { id: 'cs_2' }] : [] });
  s.has.stripe = async () => { throw new Error('away'); }; assert.equal(await s.run(), 2); assert.equal(s.store.isSuspended(s.id), true); assert.ok(s.said.some((line) => /Stripe didn’t answer, so a payment page .* may still work/.test(line))); assert.ok(!s.said.some((line) => /^Done/.test(line)));
  s.has.stripe = pages; assert.equal(await s.run(), 0); assert.deepEqual(s.paged, ['/checkout/sessions/cs_1/expire', '/checkout/sessions/cs_2/expire']);
  s.said.length = 0; assert.equal(await s.run(EMAIL, EMAIL, { closePages: undefined }), 2); assert.ok(s.said.some((line) => /STRIPE_SECRET_KEY isn’t set here/.test(line)));
});

test('a payment page that’s being made while it’s suspended is closed again', async (t) => {
  const s = await setUp(t); s.store.setCustomer(s.id, 'cus_1'); s.has.stripe = async (what) => (what === '/customers/cus_1' ? { id: 'cus_1' } : { data: [] });
  s.has.page = async (what) => { if (what === '/checkout/sessions') { assert.equal(await s.run(), 0); return { id: 'cs_9', url: 'https://pay' }; } return { id: 'x', secret: 's' }; };
  await assert.rejects(s.billing.credit(s.id, 10), { code: 'suspended' }); assert.equal(s.paged.at(-1), '/checkout/sessions/cs_9/expire');
});

test('settings that are still being looked up when it’s suspended aren’t written', async (t) => {
  for (const [what, act] of Object.entries({ choose: (s) => s.ads.choose(s.id, 'home1', false), connect: (s) => s.ads.connect(s.id, 'TikTok') })) {
    const s = await setUp(t); const listing = gate(); let asked = 0; s.has.homes = async () => { asked += 1; await listing.opened; }; const doing = act(s); doing.catch(() => {}); await soon(() => asked, what); assert.equal(await s.run(), 0); const before = s.everything(); listing.open();
    await assert.rejects(doing, { code: 'suspended', problem: SUSPENDED }, what);
    // Looking up writes down which ad accounts there are, and nothing else.
    const { picks, ...rest } = s.everything(); const { picks: _, ...had } = before; assert.deepEqual(rest, had); assert.ok(picks.every((pick) => pick.used === 1)); assert.deepEqual(s.sent, []);
  }
  const s = await setUp(t); s.own.suspend(s.id); const before = s.everything(); await assert.rejects(s.ads.setLimit(s.id, 900), { code: 'suspended' }); await assert.rejects(s.ads.disconnect(s.id, 'login1'), { code: 'suspended' }); assert.deepEqual(s.everything(), before); assert.deepEqual(s.removed, []);
});

test('a busy database is tried again, and otherwise nothing changes and it says so', async (t) => {
  const s = await setUp(t); const busy = () => Object.assign(new Error('database is locked'), { code: 'ERR_SQLITE_ERROR', errcode: 5 }); const suspend = s.own.suspend; let times = 0;
  s.own.suspend = () => { times += 1; throw busy(); }; assert.equal(await s.run(), 1); assert.equal(times, 3); assert.equal(s.said.at(-1), 'The database is busy. Nothing changed, run it again.'); assert.equal(s.store.isSuspended(s.id), false);
  times = 0; s.own.suspend = (id) => { times += 1; if (times < 3) throw busy(); return suspend(id); }; assert.equal(await s.run(), 0); assert.equal(s.store.isSuspended(s.id), true);
});

test('the command itself says it when the database stays locked, without a trace', async (t) => {
  const s = await setUp(t); s.raw.exec('begin immediate'); t.after(() => { try { s.raw.exec('rollback'); } catch { /* It's closed. */ } });
  const { status, stdout, stderr } = spawnSync(process.execPath, [join(import.meta.dirname, 'suspend.mjs'), EMAIL], { env: { ...process.env, DATA_DIR: s.data, STRIPE_SECRET_KEY: '' }, input: `${EMAIL}\n`, encoding: 'utf8' });
  assert.equal(status, 1); assert.match(stdout + stderr, /The database is busy\. Nothing changed, run it again\./); assert.doesNotMatch(stdout + stderr, /\n\s+at /); assert.equal(s.store.isSuspended(s.id), false); s.raw.exec('rollback');
});
