import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { generateKeyPairSync } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { createServer } from 'node:http';
import { connect } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createAds } from './ads.mjs';
import { createAi } from './ai.mjs';
import { createApp } from './app.mjs';
import { createChat } from './chat.mjs';
import { createEntry } from './entry.mjs';
import { createMcp } from './mcp.mjs';
import { openStore } from './store.mjs';

const USAGE = { input_tokens: 100, output_tokens: 50 };
const says = (text) => ({ content: [{ type: 'text', text }], stop_reason: 'end_turn' });
const PAUSE = { content: [{ type: 'tool_use', id: 'use1', name: 'suggest_changes', input: { changes: [{ action: 'pause', type: 'campaign', id: 'c1' }] } }], stop_reason: 'tool_use' };
const gate = () => { let open; const opened = new Promise((done) => { open = done; }); return { open, opened }; };
// Waits for something that happens by itself a little later.
const soon = async (look, what) => { for (const until = Date.now() + 5000; Date.now() < until; await new Promise((done) => { setTimeout(done, 5); })) { const found = await look(); if (found) return found; } throw new Error(`never happened: ${what}`); };

// Every timer that's going on, for as long as the test runs.
const timers = (t) => {
  const ticking = new Set(); const real = { set: setInterval, clear: clearInterval };
  t.mock.method(globalThis, 'setInterval', (...all) => { const timer = real.set(...all); ticking.add(timer); return timer; }); t.mock.method(globalThis, 'clearInterval', (timer) => { ticking.delete(timer); real.clear(timer); });
  return ticking;
};

// The real app, chat, ads and store. The AI plays `replies` back in order: a message, one with `fails`, or one that waits for `until`.
const setUp = async (t, replies = [], { plan = 'plus', agreed = true, off = false, dailyUsd, beatMs, studio = {} } = {}) => {
  const logged = []; t.mock.method(console, 'error', (...words) => { const line = words.join(' '); if (!line.includes('ExperimentalWarning')) logged.push(line); });
  const store = openStore(join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db')); const asked = [];
  const campaign = { id: 'c1', name: 'Taco night', platform: 'facebook', platformCampaignId: '101', platformAdAccountId: 'act_1', status: 'active', budget: { amount: 30, type: 'daily' } };
  const zernio = {
    waitMs: 1000, as: (_who, work) => work(), later: (work) => work(),
    all: async (path) => (path === '/ad-accounts' ? [{ id: 'home1', platform: 'facebook', platformAdAccountId: 'act_1', name: 'Hot sauce', currency: 'USD' }] : []),
    get: async () => campaign, stage: async () => ({ id: 'ch1' }), post: async () => ({ status: 'confirmed', job: null }), remove: async () => {}, patch: async () => {},
  };
  const ai = { beta: { messages: { stream(request) {
    asked.push(request); const reply = replies.shift(); const heard = []; assert.ok(reply, 'asked more often than expected');
    return { on(event, listener) { heard.push(listener); }, async finalMessage() {
      await null; if (reply.fails) throw reply.fails;
      for (const block of reply.content) if (block.type === 'text') for (const hear of heard) hear(block.text);
      await reply.until; return { ...reply, model: request.model, usage: USAGE };
    } };
  } } } };
  const publicUrl = 'https://p.example'; const ads = createAds({ store, zernio, publicUrl }); const entry = createEntry({ store, publicUrl });
  const chat = createChat({ store, ads, ai, publicUrl, againMs: 1, dailyUsd, mcp: createMcp({ studio, ads: { ...ads, ...ads.uncounted }, store, publicUrl }) });
  const app = createApp({ studio, ads, entry, chat: off ? null : chat, store, site: join(import.meta.dirname, '..'), folder: tmpdir(), publicUrl, ...(beatMs ? { beatMs } : {}) });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => { app.closeAllConnections(); app.close(); store.close(); });
  const url = `http://127.0.0.1:${app.address().port}`;
  const person = (email) => { const pass = `pms_${email}`; const id = store.signIn(email, pass, Date.now() + 60_000); store.setPlan(id, plan); store.startAds(id, `p-${email}`, 50); if (agreed) store.agreeAi(id); return { id, auth: { Authorization: `Bearer ${pass}` } }; };
  const maya = person('maya@shop.example'); let n = 0;
  const ask = async (method, path, { body, headers = maya.auth, signal } = {}) => {
    const r = await fetch(url + path, { method, headers, signal, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) }); const text = await r.text();
    const stream = r.headers.get('content-type') === 'text/event-stream; charset=utf-8';
    return { status: r.status, head: r.headers, text, events: stream ? text.split('\n\n').filter((part) => part.startsWith('data: ')).map((part) => JSON.parse(part.slice(6))) : null, body: stream ? null : JSON.parse(text) };
  };
  const message = (more = {}) => ({ key: `k${n += 1}`, chat: null, text: 'How are my ads?', pay: false, ...more });
  const send = (more, options) => ask('POST', '/api/chat', { body: message(more), ...options });
  // Starts a message and answers once its first event is here. `until` reads on to some words, and `rest` to the end.
  const begin = async (more, signal) => {
    const r = await fetch(`${url}/api/chat`, { method: 'POST', headers: maya.auth, body: JSON.stringify(message(more)), signal }); const reader = r.body.getReader(); const words = new TextDecoder(); let heard = '';
    const next = async () => { const { done, value } = await reader.read(); if (!done) heard += words.decode(value, { stream: true }); return !done; };
    const until = async (wanted) => { while (!heard.includes(wanted)) assert.ok(await next(), `it ended before “${wanted}”`); }; await until('\n\n');
    return { start: JSON.parse(heard.split('\n\n')[0].slice(6)), until, rest: async () => { while (await next()); return heard; } };
  };
  return { app, chat, store, ads, asked, logged, maya, person, ask, message, send, begin, used: () => store.planOf(maya.id).messagesUsed, turns: (id) => store.chat(maya.id, id).turns };
};

test('a chat streams and can be read again', async (t) => {
  const s = await setUp(t, [PAUSE, says('See the **card**.')]); const said = await s.send(); assert.equal(said.status, 200);
  assert.equal(said.head.get('content-type'), 'text/event-stream; charset=utf-8'); assert.match(said.head.get('cache-control'), /no-store/); assert.equal(said.head.get('x-content-type-options'), 'nosniff');
  const [start, ...rest] = said.events; assert.equal(start.type, 'start');
  assert.deepEqual(rest, [{ type: 'tool', name: 'suggest_changes' }, { type: 'changes', changes: [{ id: 'ch1', text: 'Meta: Pause the campaign “Taco night”', status: 'waiting', costs: false }] }, { type: 'text', text: 'See the **card**.' }, { type: 'done' }]);
  const { status, body } = await s.ask('GET', `/api/chats/${start.chat}`); assert.equal(status, 200); assert.equal(body.id, start.chat); assert.deepEqual(body.turns.map((turn) => [turn.id, turn.status, turn.asked]), [[start.turn, 'done', 'How are my ads?']]); assert.deepEqual(body.turns[0].shown[1], { type: 'text', text: 'See the **card**.' });
  const list = (await s.ask('GET', '/api/chats')).body; assert.equal(list.chats[0].id, start.chat); assert.deepEqual({ ...list, chats: list.chats.length }, { agreed: true, chats: 1, messages: 150, messagesUsed: 1, extra: 10 });
  assert.deepEqual((await s.ask('DELETE', `/api/chats/${start.chat}`)).body, {}); const again = await s.ask('DELETE', `/api/chats/${start.chat}`); assert.deepEqual([again.status, again.body.code], [404, 'missing']);
  const gone = await s.ask('GET', `/api/chats/${start.chat}`); assert.deepEqual([gone.status, gone.body], [404, { problem: 'That chat isn’t here any more.', code: 'missing' }]);
});

test('words come while the answer is still being made', async (t) => {
  const { open, opened } = gate(); const s = await setUp(t, [{ ...says('Looking good.'), until: opened }]); const { start, until, rest } = await s.begin();
  await until('Looking good.'); assert.equal(s.turns(start.chat)[0].status, 'working');
  open(); assert.match(await rest(), /data: {"type":"done"}\n\n$/);
});

test('E37: hanging up doesn’t lose the answer', async (t) => {
  const { open, opened } = gate(); const s = await setUp(t, [{ ...PAUSE, until: opened }, says('Here it is.')]); const phone = new AbortController(); const left = gate(); s.app.once('request', (_, res) => { res.once('close', left.open); });
  const { start } = await s.begin({}, phone.signal); phone.abort(); await left.opened; assert.equal(s.turns(start.chat)[0].status, 'working'); open();
  const turn = await soon(async () => (await s.ask('GET', `/api/chats/${start.chat}`)).body.turns.find((one) => one.status === 'done'), 'a finished turn');
  assert.deepEqual(turn.shown.at(-1), { type: 'text', text: 'Here it is.' }); assert.equal(s.used(), 1); assert.deepEqual(s.logged, []);
});

test('someone who never reads can’t hold up the answer or keep the line open', async (t) => {
  const s = await setUp(t, [says('x'.repeat(30_000_000)), says('Still here.')], { beatMs: 100 }); const ticking = timers(t); const body = JSON.stringify(s.message());
  const line = connect(s.app.address().port, '127.0.0.1'); line.on('error', () => {}); line.pause(); t.after(() => line.destroy());
  line.write(`POST /api/chat HTTP/1.1\r\nHost: x\r\nAuthorization: ${s.maya.auth.Authorization}\r\nContent-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`);
  await soon(() => { const [chat] = s.store.chats(s.maya.id); return chat && s.turns(chat.id)[0].status === 'done'; }, 'a finished turn'); assert.equal(ticking.size, 0);
  await soon(() => new Promise((done) => { s.app.getConnections((_, n) => done(n === 0)); }), 'the line closing'); assert.equal((await s.send()).events.at(-1).type, 'done'); assert.deepEqual(s.logged, []);
});

test('a quiet line gets a sign of life, and nothing ticks on afterwards', async (t) => {
  const { open, opened } = gate(); const s = await setUp(t, [{ ...says('Hi.'), until: opened }, says('Hi.'), { ...says('Hi.'), until: opened }], { beatMs: 200 }); const ticking = timers(t);
  const { until, rest } = await s.begin(); await until(': wait\n\n'); assert.equal(ticking.size, 1);
  const phone = new AbortController(); await s.send(); await s.begin({}, phone.signal); assert.equal(ticking.size, 2); phone.abort(); await soon(() => ticking.size === 1, 'the left one going quiet');
  open(); await rest(); assert.equal(ticking.size, 0);
});

test('someone who left before the answer began leaves nothing ticking', async (t) => {
  const s = await setUp(t); const ticking = timers(t); const phone = new AbortController(); const left = gate(); const over = gate(); s.app.once('request', (_, res) => { res.once('close', left.open); });
  t.mock.method(s.chat, 'send', async (_account, _message, tell) => { phone.abort(); await left.opened; tell({ type: 'start' }); tell({ type: 'done' }); over.open(); return {}; });
  await assert.rejects(s.send({}, { signal: phone.signal })); await over.opened; await new Promise(setImmediate); assert.equal(ticking.size, 0); assert.deepEqual(s.logged, []);
});

test('the sign of life comes every 15 seconds', async (t) => {
  const s = await setUp(t, [says('Hi.')]); const set = t.mock.method(globalThis, 'setInterval'); await s.send(); assert.deepEqual(set.mock.calls.map((call) => call.arguments[1]), [15_000]);
});

test('E40: two messages at once', async (t) => {
  const { open, opened } = gate(); const s = await setUp(t, [{ ...says('First.'), until: opened }]); const { start, rest } = await s.begin(); const second = await s.send({ chat: start.chat }); assert.equal(second.status, 409); assert.deepEqual(second.body, { problem: 'Your last message is still being answered.', code: 'busy' });
  assert.equal((await s.ask('GET', '/api/chats')).body.messagesUsed, 1); open(); await rest();
});

test('each refusal has its own status', async (t) => {
  const check = async (said, status, code) => { const { body, ...rest } = await said; assert.deepEqual([rest.status, body.code, typeof body.problem], [status, code, 'string']); assert.equal(rest.head.get('content-type'), 'application/json'); };
  const s = await setUp(t, []); const open = (more) => s.store.startTurn({ account: s.maya.id, chat: null, model: 'm', asked: 'x', pay: false, ...more }, { dailyUsd: 50 });
  await check(s.send({ chat: 'nope' }), 404, 'missing'); await check(s.send({ chat: open({ key: 'busy' }).chat }), 409, 'busy');
  const long = open({ key: 'long' }); s.store.finishTurn(long.id, { messages: [], shown: [], usd: 0, size: 80_001 }); await check(s.send({ chat: long.chat }), 409, 'long');
  for (let i = 0; i < 148; i += 1) open({ key: `u${i}` }); await check(s.send(), 402, 'limit');
  s.store.start({ account: s.maya.id, kind: 'picture', model: 'm', cents: s.store.balance(s.maya.id), usd: 0 }, { mostWorking: 9, dailyUsd: 50 }); await check(s.send({ pay: true }), 402, 'not_enough');
  s.store.disagreeAi(s.maya.id); await check(s.send(), 403, 'agree'); assert.equal(s.asked.length, 0);
  await check((await setUp(t, [], { dailyUsd: 0 })).send(), 503, 'daily');
  const off = await setUp(t, [], { off: true }); await check(off.send(), 503, 'off'); await check(off.ask('GET', '/api/chats'), 503, 'off');
});

test('a fourth answer at once is a 429 that the app knows', async (t) => {
  const s = await setUp(t, []); for (const key of ['a', 'b', 'c']) s.store.startTurn({ account: s.maya.id, key, chat: null, model: 'm', asked: 'x', pay: false }, { dailyUsd: 50 });
  const { status, body } = await s.send(); assert.deepEqual([status, body], [429, { problem: 'Three answers are on their way already. Let one finish first.', code: 'slow' }]); assert.equal(s.asked.length, 0);
});

test('an odd message gets plain words and isn’t counted', async (t) => {
  const s = await setUp(t, []); const wrong = async (body, status = 400) => { const said = await s.ask('POST', '/api/chat', { body }); assert.equal(said.status, status, String(body).slice(0, 50)); assert.ok(said.body.problem); assert.doesNotMatch(said.body.problem, /picture/); };
  for (const body of ['', '{"key":', 'null', '[]', '"hi"', '7']) await wrong(body);
  for (const more of [{ key: undefined }, { key: 7 }, { key: '' }, { key: 'k'.repeat(101) }, { chat: 7 }, { chat: ['a'] }, { text: undefined }, { text: { a: 1 } }, { text: '  ' }, { text: 'a'.repeat(4001) }, { pay: 'yes' }, { pay: 1 }, { pay: null }]) await wrong(s.message(more));
  await wrong(s.message({ text: 'a'.repeat(65 * 1024) }), 413); await wrong(s.message({ text: 'a'.repeat(5_000_000) }), 413); assert.equal(s.used(), 0); assert.deepEqual(s.store.chats(s.maya.id), []); assert.deepEqual(s.logged, []);
});

test('chat and pay can be left out', async (t) => {
  const s = await setUp(t, [says('Hi.')]); assert.equal((await s.ask('POST', '/api/chat', { body: { key: 'k', text: 'hi' } })).events.at(-1).type, 'done');
});

test('E38: sending again after a lost answer', async (t) => {
  const { open, opened } = gate(); const s = await setUp(t, [{ ...says('Hi.'), until: opened }]); const { start, rest } = await s.begin({ key: 'same' }); const sent = { chat: start.chat, turn: start.turn };
  const during = await s.send({ key: 'same' }); assert.equal(during.status, 200); assert.equal(during.head.get('content-type'), 'application/json'); assert.deepEqual(during.body, sent);
  open(); await rest(); assert.deepEqual((await s.send({ key: 'same' })).body, sent); assert.equal((await s.ask('GET', '/api/chats')).body.messagesUsed, 1); assert.equal(s.asked.length, 1);
});

test('E51: an old chat shows each change as it is now', async (t) => {
  const s = await setUp(t, [PAUSE, says('See the card.')]); const { chat } = (await s.send()).events[0]; const card = async () => (await s.ask('GET', `/api/chats/${chat}`)).body.turns[0].shown[0].changes[0];
  assert.equal((await card()).status, 'waiting'); await s.ask('POST', '/api/ads/approve', { body: { ids: ['ch1'] } }); assert.deepEqual(await card(), { id: 'ch1', text: 'Meta: Pause the campaign “Taco night”', status: 'done', problem: null, costs: false });
});

test('E56: saying yes and taking it back', async (t) => {
  const s = await setUp(t, [says('Hi.')], { agreed: false }); assert.equal((await s.ask('GET', '/api/chats')).body.agreed, false); assert.equal((await s.send()).status, 403);
  assert.deepEqual((await s.ask('POST', '/api/chat/agree')).body, {}); assert.equal((await s.ask('GET', '/api/chats')).body.agreed, true); assert.equal((await s.send()).status, 200);
  assert.deepEqual((await s.ask('DELETE', '/api/chat/agree')).body, {}); assert.equal((await s.send()).body.code, 'agree'); assert.equal((await s.ask('GET', '/api/chats')).body.chats.length, 1); assert.equal(s.asked.length, 1);
});

test('a yes can be taken back and a chat removed while the chat is switched off', async (t) => {
  const s = await setUp(t, [], { off: true }); const { chat } = s.store.startTurn({ account: s.maya.id, key: 'k', chat: null, model: 'm', asked: 'x', pay: false }, { dailyUsd: 50 });
  assert.equal((await s.ask('DELETE', '/api/chat/agree')).status, 200); assert.equal(s.store.agreedAi(s.maya.id), false); assert.equal((await s.ask('DELETE', `/api/chats/${chat}`)).status, 200); assert.deepEqual(s.store.chats(s.maya.id), []);
});

test('R6: nobody reaches another person’s chat', async (t) => {
  const s = await setUp(t, [says('Hi.')]); const { chat } = (await s.send()).events[0]; const { auth: headers, id } = s.person('sam@shop.example');
  for (const [method, path, body] of [['GET', `/api/chats/${chat}`], ['DELETE', `/api/chats/${chat}`], ['POST', '/api/chat', s.message({ chat })]]) { const said = await s.ask(method, path, { body, headers }); assert.deepEqual([said.status, said.body.code], [404, 'missing']); }
  assert.deepEqual((await s.ask('GET', '/api/chats', { headers })).body.chats, []); await s.ask('DELETE', '/api/chat/agree', { headers }); assert.equal(s.store.agreedAi(id), false); assert.equal(s.store.agreedAi(s.maya.id), true); assert.equal(s.turns(chat).length, 1);
});

test('R10: logs hold no words', async (t) => {
  const s = await setUp(t, [{ fails: new Error('my secret sauce') }, { fails: Object.assign(new TypeError('my secret sauce'), { status: 400 }) }]); const said = await s.send({ text: 'my secret sauce' }); assert.equal(said.events.at(-1).type, 'problem'); await s.send({ text: 'my secret sauce' });
  t.mock.method(s.store, 'startTurn', () => { throw new Error('my secret sauce'); }); assert.equal((await s.send({ text: 'my secret sauce' })).status, 500); await s.ask('POST', '/api/chat', { body: '{"text":"my secret sauce' });
  assert.equal(s.logged.length, 3); assert.doesNotMatch(s.logged.join('\n'), /secret|sauce|maya|pms_|shop\.example/); assert.doesNotMatch(said.text, /secret/);
});

test('an AI app’s pass can’t chat', async (t) => {
  const s = await setUp(t, []); s.store.addPass({ pass: 'pma_x', kind: 'access', account: s.maya.id, app: 'a', appName: 'A', connection: 'c', until: Date.now() + 60_000 }); const headers = { Authorization: 'Bearer pma_x' };
  for (const [method, path] of [['POST', '/api/chat'], ['POST', '/api/chat/agree'], ['DELETE', '/api/chat/agree'], ['GET', '/api/chats'], ['GET', '/api/chats/x'], ['DELETE', '/api/chats/x']]) { assert.equal((await s.ask(method, path, { headers })).status, 403, `${method} ${path}`); assert.equal((await s.ask(method, path, { headers: {} })).status, 401, `${method} ${path}`); }
  assert.equal(s.store.agreedAi(s.maya.id), true);
});

test('an access key can’t say yes to AI for someone, or take it back', async (t) => {
  const s = await setUp(t, []); const { id, key } = s.store.addAccount('Sam', 0); const headers = { Authorization: `Bearer ${key}` }; const agree = (method, as = headers) => s.ask(method, '/api/chat/agree', { headers: as });
  assert.equal((await agree('POST')).status, 403); assert.equal(s.store.agreedAi(id), false); s.store.agreeAi(id); assert.equal((await agree('DELETE')).status, 403); assert.equal(s.store.agreedAi(id), true);
  s.store.signIn('maya@shop.example', 'websession', Date.now() + 60_000); const web = { Cookie: 'pm_session=websession' }; assert.equal((await agree('DELETE', web)).status, 200); assert.equal(s.store.agreedAi(s.maya.id), false); assert.equal((await agree('POST', web)).status, 200); assert.equal(s.store.agreedAi(s.maya.id), true);
});

test('another website can’t send a chat with someone’s cookie', async (t) => {
  const s = await setUp(t, [says('Hi.')]); s.store.signIn('maya@shop.example', 'websession', Date.now() + 60_000); const cookie = { Cookie: 'pm_session=websession' }; const evil = { ...cookie, Origin: 'https://evil.example' };
  for (const [method, path] of [['POST', '/api/chat'], ['POST', '/api/chat/agree'], ['DELETE', '/api/chat/agree'], ['DELETE', '/api/chats/x']]) assert.equal((await s.ask(method, path, { headers: evil, ...(path === '/api/chat' ? { body: s.message() } : {}) })).status, 401, `${method} ${path}`);
  assert.equal(s.asked.length, 0); assert.equal(s.store.agreedAi(s.maya.id), true); assert.equal((await s.send({}, { headers: { ...cookie, Origin: 'https://p.example' } })).status, 200);
});

test('the app can ask what’s switched on before signing in', async (t) => {
  const s = await setUp(t, [], { studio: { on: true } }); assert.deepEqual((await s.ask('GET', '/api/app/about', { headers: {} })).body, { oldest: '1.0.0', chat: true, ads: true, make: true, buy: false });
  const bare = createApp({ studio: { on: false }, store: s.store, site: '.', folder: '.', publicUrl: 'https://p.example', oldest: '1.2.0' }); await new Promise((up) => { bare.listen(0, '127.0.0.1', up); }); t.after(() => bare.close());
  const said = await fetch(`http://127.0.0.1:${bare.address().port}/api/app/about`); assert.deepEqual(await said.json(), { oldest: '1.2.0', chat: false, ads: false, make: false, buy: false }); assert.equal(said.headers.get('cache-control'), 'no-store');
});

test('R10: the AI client never logs and never tries again by itself', async (t) => {
  const before = process.env.ANTHROPIC_LOG; process.env.ANTHROPIC_LOG = 'debug'; t.after(() => { if (before === undefined) delete process.env.ANTHROPIC_LOG; else process.env.ANTHROPIC_LOG = before; });
  const spoken = []; for (const way of ['debug', 'info', 'log', 'warn', 'error']) t.mock.method(console, way, (...words) => { spoken.push(words); }); let sent = 0;
  const ai = createAi('test', async () => { sent += 1; return new Response('{"type":"error","error":{"type":"api_error","message":"no"}}', { status: 500, headers: { 'content-type': 'application/json' } }); });
  await assert.rejects(ai.beta.messages.stream({ model: 'm', max_tokens: 1, messages: [{ role: 'user', content: 'my secret sauce' }] }).finalMessage()); assert.equal(sent, 1); assert.deepEqual(spoken, []);
});

// Starts the real server in its own process, with a folder of its own and only these settings.
const launch = async (t, settings) => {
  const spare = createServer(); await new Promise((up) => { spare.listen(0, '127.0.0.1', up); }); const { port } = spare.address(); await new Promise((done) => { spare.close(done); });
  const server = spawn(process.execPath, [join(import.meta.dirname, 'index.mjs')], { env: { PATH: process.env.PATH, PORT: String(port), DATA_DIR: mkdtempSync(join(tmpdir(), 'punchy-')), ...settings } }); let said = ''; for (const out of [server.stdout, server.stderr]) out.on('data', (part) => { said += part; });
  t.after(() => server.kill()); await soon(() => said.includes('Punchy Mango is on'), 'the server starting'); return { said: () => said, about: await (await fetch(`http://127.0.0.1:${port}/api/app/about`)).json() };
};

test('without a key the server starts with chat off, and with one it’s on', async (t) => {
  const off = await launch(t, {}); assert.deepEqual(off.about, { oldest: '1.0.0', chat: false, ads: false, make: false, buy: false }); assert.match(off.said(), /Chat is off\. Set ANTHROPIC_API_KEY/);
  assert.equal((await launch(t, { ANTHROPIC_API_KEY: 'test' })).about.chat, false);
  const on = await launch(t, { ANTHROPIC_API_KEY: 'test', ZERNIO_API_KEY: 'test', FAL_KEY: 'test', CHAT_DAILY_USD: 'lots', APP_OLDEST: '1.1.0' }); assert.deepEqual(on.about, { oldest: '1.1.0', chat: true, ads: true, make: true, buy: false }); assert.doesNotMatch(on.said(), /Chat is off/);
});

test('with Apple’s settings the server starts with buying on, and with only some of them it says what’s missing', async (t) => {
  const key = generateKeyPairSync('ec', { namedCurve: 'P-256' }).privateKey.export({ type: 'pkcs8', format: 'pem' }); const some = { APPLE_ISSUER_ID: 'i', APPLE_KEY_ID: 'k', APPLE_PRIVATE_KEY: key };
  const on = await launch(t, { ...some, APPLE_APP_ID: '123', APPLE_TESTERS: 'a@shop.example; b@shop.example nobody', REVIEW_EMAIL: 'r@shop.example' }); assert.equal(on.about.buy, true); assert.match(on.said(), /Test purchases count for 3 accounts/); assert.doesNotMatch(on.said(), /shop\.example/); const off = await launch(t, some); assert.equal(off.about.buy, false); assert.match(off.said(), /Set APPLE_APP_ID to switch it on/); assert.ok(!off.said().includes(key.slice(30, 60)));
});

test('each start says that the reviewer’s code is on, and never shows it or the address', async (t) => {
  const review = { REVIEW_EMAIL: 'r@shop.example', REVIEW_CODE: '482913' }; const on = await launch(t, review); assert.equal(on.said().match(/Apple’s reviewer can sign in with a fixed code/g).length, 1); assert.doesNotMatch(on.said(), /shop\.example|482913/);
  for (const half of [{}, { REVIEW_EMAIL: review.REVIEW_EMAIL }, { REVIEW_CODE: review.REVIEW_CODE }]) assert.doesNotMatch((await launch(t, half)).said(), /reviewer can sign in/);
});

test('the server doesn’t start with a bad code for the reviewer, and says why', () => {
  const start = (code) => spawnSync(process.execPath, [join(import.meta.dirname, 'index.mjs')], { env: { PATH: process.env.PATH, PORT: '0', DATA_DIR: mkdtempSync(join(tmpdir(), 'punchy-')), REVIEW_EMAIL: 'r@shop.example', REVIEW_CODE: code }, encoding: 'utf8', timeout: 20_000 });
  for (const [code, why] of [['1234', /REVIEW_CODE has to be 6 digits/], ['123456', /REVIEW_CODE is too easy to guess/]]) { const { status, stdout, stderr } = start(code); assert.equal(status, 1); assert.match(stderr, why); assert.ok(!(stdout + stderr).includes(code)); assert.doesNotMatch(stdout + stderr, /shop\.example|Punchy Mango is on/); }
});

test('a start without the reviewer’s settings ends what the code opened', async (t) => {
  const data = mkdtempSync(join(tmpdir(), 'punchy-')); const store = openStore(join(data, 'punchy.db')); t.after(() => store.close()); const review = { email: 'r@shop.example', code: '482913' };
  const entry = createEntry({ store, publicUrl: 'https://p.example', mail: async () => {}, review, wait: async () => {} }); await entry.sendCode(review.email, 'x'); const { session } = entry.checkCode(review.email, review.code, { app: true });
  await launch(t, { DATA_DIR: data, REVIEW_EMAIL: review.email, REVIEW_CODE: review.code }); assert.ok(store.accountIn(session)); await launch(t, { DATA_DIR: data }); assert.equal(store.accountIn(session), null);
});

test('a start gives back the answers from before it right away, and a second server by mistake ends none', async (t) => {
  const data = mkdtempSync(join(tmpdir(), 'punchy-')); const store = openStore(join(data, 'punchy.db')); t.after(() => store.close()); const { id } = store.addAccount('Maya'); const open = (key) => store.startTurn({ account: id, key, chat: null, model: 'm', asked: 'x', pay: false }, { dailyUsd: 50, mostRunning: 3 });
  const lost = ['a', 'b', 'c'].map(open); assert.equal(open('d').why, 'slow'); const taken = createServer(); await new Promise((up) => { taken.listen(0, '127.0.0.1', up); }); t.after(() => taken.close());
  const second = spawnSync(process.execPath, [join(import.meta.dirname, 'index.mjs')], { env: { PATH: process.env.PATH, PORT: String(taken.address().port), DATA_DIR: data }, encoding: 'utf8', timeout: 20_000 }); assert.equal(second.status, 1); assert.equal(open('d').why, 'slow');
  await launch(t, { DATA_DIR: data }); for (const turn of lost) assert.equal(store.chat(id, turn.chat).turns[0].status, 'failed'); assert.equal(store.planOf(id).messagesUsed, 0); assert.equal(open('d').ok, true);
});

test('a start gives lost messages back and removes old chats, also with chat off', async (t) => {
  const data = mkdtempSync(join(tmpdir(), 'punchy-')); const DAY = 24 * 60 * 60_000; const at = { now: Date.now() - 40 * DAY }; const store = openStore(join(data, 'punchy.db'), { now: () => at.now }); t.after(() => store.close()); const { id } = store.addAccount('Maya');
  const open = (key) => store.startTurn({ account: id, key, chat: null, model: 'm', asked: 'x', pay: false }, { dailyUsd: 50 }); const old = open('old'); store.finishTurn(old.id, { messages: [], shown: [], usd: 0, size: 1 });
  at.now = Date.now() - 6 * 60_000; const lost = open('lost'); at.now = Date.now(); assert.equal(store.planOf(id).messagesUsed, 1); await launch(t, { DATA_DIR: data });
  assert.equal(store.chat(id, lost.chat).turns[0].status, 'failed'); assert.equal(store.planOf(id).messagesUsed, 0); assert.deepEqual(store.chats(id).map((chat) => chat.id), [lost.chat]);
});
