import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createApp } from './app.mjs';
import { createEntry } from './entry.mjs';
import { addressOf, createMail } from './mail.mjs';
import { openStore } from './store.mjs';

const VERIFIER = 'v'.repeat(50); const CHALLENGE = createHash('sha256').update(VERIFIER).digest('base64url');
const setUp = async (t, { mail = true, fails = false } = {}) => {
  const at = { now: Date.now() }; const sent = []; const pages = {};
  const store = openStore(join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db'), { now: () => at.now });
  const entry = createEntry({ store, publicUrl: 'https://p.example', now: () => at.now, read: async (id) => pages[id], mail: mail ? async (m) => { if (fails) throw new Error('no'); sent.push(m); } : null });
  const app = createApp({ entry, store, studio: { models: () => [], list: () => [] }, site: join(import.meta.dirname, '..'), folder: tmpdir(), publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => { app.close(); store.close(); });
  const url = `http://127.0.0.1:${app.address().port}`; let cookie = '';
  const ask = async (path, body, headers = {}) => { const r = await fetch(url + path, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { ...(cookie ? { Cookie: cookie } : {}), ...headers }, body: body && (typeof body === 'string' ? body : JSON.stringify(body)) }); const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0]; return { status: r.status, set, head: r.headers, body: await r.json().catch(() => null) }; };
  const code = () => /\d{6}/.exec(sent.at(-1).text)[0];
  return { at, sent, pages, store, entry, ask, code, enter: async (email = 'maya@shop.example') => { await ask('/api/code', { email }); return ask('/api/enter', { email, code: code() }); }, as: (value) => { cookie = value; }, cookie: () => cookie };
};
const wanting = (client, more = {}) => ({ response_type: 'code', client_id: client, redirect_uri: 'https://chat.example/back', state: 's1', code_challenge: CHALLENGE, code_challenge_method: 'S256', resource: 'https://p.example/mcp', ...more });

test('a code by email makes an account the first time and opens the same one after that', async (t) => {
  const s = await setUp(t); assert.equal((await s.ask('/api/entry')).body.email, null); assert.equal((await s.ask('/api/account')).status, 401);
  const said = await s.enter(' Maya@Shop.example '); assert.equal(said.status, 200); assert.match(said.set, /HttpOnly; SameSite=Lax; Max-Age=\d+; Secure/); assert.equal(s.sent[0].to, 'maya@shop.example');
  const mine = (await s.ask('/api/account')).body; assert.equal(mine.email, 'maya@shop.example'); assert.equal(mine.plan.id, 'free'); assert.equal(mine.billing, null); assert.equal((await s.ask('/api/billing/start', { plan: 'pro' })).status, 503);
  const id = s.store.accountIn(s.cookie().split('=')[1]).id; s.at.now += 60_000; await s.enter(); assert.equal(s.store.accountIn(s.cookie().split('=')[1]).id, id);
  const old = s.cookie(); await s.ask('/api/leave', {}); s.as(old); assert.equal((await s.ask('/api/account')).status, 401);
});

test('a code works once, for ten minutes and five tries', async (t) => {
  const s = await setUp(t); const email = 'maya@shop.example'; await s.ask('/api/code', { email }); const right = s.code(); const wrong = right === '000000' ? '000001' : '000000';
  assert.equal((await s.ask('/api/enter', { email: 'sam@shop.example', code: right })).status, 400); assert.equal((await s.ask('/api/enter', { email, code: right })).status, 200); assert.equal((await s.ask('/api/enter', { email, code: right })).status, 400);
  s.at.now += 60_000; await s.ask('/api/code', { email }); for (let i = 0; i < 5; i += 1) await s.ask('/api/enter', { email, code: wrong }); assert.equal((await s.ask('/api/enter', { email, code: s.code() })).status, 400);
  s.at.now += 60_000; await s.ask('/api/code', { email }); s.at.now += 11 * 60_000; assert.equal((await s.ask('/api/enter', { email, code: s.code() })).status, 400);
});

test('codes can’t be used to flood someone, and only real addresses get one', async (t) => {
  const s = await setUp(t); const email = 'maya@shop.example'; assert.equal((await s.ask('/api/code', { email })).status, 200); assert.equal((await s.ask('/api/code', { email })).status, 429);
  for (let i = 0; i < 9; i += 1) { s.at.now += 30_000; await s.ask('/api/code', { email }); } assert.equal(s.sent.length, 6);
  for (const bad of ['maya', 'a@b', 'a@b.c\r\nBcc: x@y.example', 'a b@c.example', '<a@b.example>', null, 7]) { assert.equal(addressOf(bad), null); assert.equal((await s.ask('/api/code', { email: bad })).status, 400); }
  const shut = await setUp(t, { mail: false }); assert.equal((await shut.ask('/api/entry')).body.open, false); assert.equal((await shut.ask('/api/code', { email })).status, 503); const down = await setUp(t, { fails: true }); assert.equal((await down.ask('/api/code', { email })).status, 502);
});

test('other websites can’t act for someone who’s signed in', async (t) => {
  const s = await setUp(t); await s.enter(); assert.equal((await s.ask('/api/account/unlink', { id: 'x' }, { Origin: 'https://evil.example' })).status, 401); assert.equal((await s.ask('/api/enter', { email: 'a@b.example', code: '1' }, { Origin: 'https://evil.example' })).status, 403);
  assert.equal((await s.ask('/api/account/unlink', { id: 'x' }, { Origin: 'https://p.example' })).status, 200); assert.equal((await s.ask('/mcp', { jsonrpc: '2.0', id: 1, method: 'ping' })).status, 401); assert.equal((await s.ask('/start')).head.get('x-frame-options'), 'DENY');
});

test('an AI app finds the sign-in, asks, and gets in once the person says yes', async (t) => {
  const s = await setUp(t); const first = await s.ask('/mcp', { jsonrpc: '2.0', id: 1, method: 'ping' }); assert.match(first.head.get('www-authenticate'), /resource_metadata="https:\/\/p\.example\/\.well-known\/oauth-protected-resource\/mcp"/);
  assert.deepEqual((await s.ask('/.well-known/oauth-protected-resource/mcp')).body.authorization_servers, ['https://p.example']); assert.equal((await s.ask('/.well-known/oauth-authorization-server')).body.authorization_endpoint, 'https://p.example/connect');
  const { status, body: app } = await s.ask('/oauth/register', { client_name: 'ChatGPT', redirect_uris: ['https://chat.example/back'] }); assert.equal(status, 201);
  const asked = wanting(app.client_id); assert.equal((await s.ask('/api/connect/ask', asked)).status, 401); await s.enter();
  assert.deepEqual((await s.ask('/api/connect/ask', asked)).body, { app: 'ChatGPT', to: 'chat.example' });
  const no = new URL((await s.ask('/api/connect/answer', { ...asked, yes: false })).body.url); assert.equal(no.searchParams.get('error'), 'access_denied'); assert.equal(no.searchParams.get('state'), 's1');
  const back = new URL((await s.ask('/api/connect/answer', { ...asked, yes: true })).body.url); assert.equal(back.origin + back.pathname, 'https://chat.example/back');
  const trade = (more) => s.ask('/oauth/token', new URLSearchParams({ grant_type: 'authorization_code', client_id: app.client_id, redirect_uri: 'https://chat.example/back', code_verifier: VERIFIER, code: back.searchParams.get('code'), ...more }).toString());
  const got = await trade(); assert.equal(got.status, 200); assert.equal((await trade()).body.error, 'invalid_grant'); const pass = { Authorization: `Bearer ${got.body.access_token}` };
  s.as(''); assert.equal((await s.ask('/mcp', { jsonrpc: '2.0', id: 1, method: 'ping' }, pass)).status, 200); assert.equal((await s.ask('/api/account', null, pass)).status, 403); assert.equal((await s.ask('/api/ads/limit', { amount: 9 }, pass)).status, 403);
  s.at.now += 2 * 60 * 60_000; assert.equal((await s.ask('/mcp', { jsonrpc: '2.0', id: 1, method: 'ping' }, pass)).status, 401);
  const renew = (token) => s.ask('/oauth/token', new URLSearchParams({ grant_type: 'refresh_token', client_id: app.client_id, refresh_token: token }).toString()); const next = await renew(got.body.refresh_token); assert.equal(next.status, 200); assert.equal((await renew(got.body.refresh_token)).status, 200); s.at.now += 2 * 60_000; assert.equal((await renew(got.body.refresh_token)).status, 400);
  await s.enter(); const [one] = (await s.ask('/api/account')).body.connections; assert.equal(one.name, 'ChatGPT'); await s.ask('/api/account/unlink', { id: one.id }); s.as(''); assert.equal((await s.ask('/mcp', { jsonrpc: '2.0', id: 1, method: 'ping' }, { Authorization: `Bearer ${next.body.access_token}` })).status, 401); assert.equal((await renew(next.body.refresh_token)).status, 400);
});

test('a wrong address, proof or app gets nothing', async (t) => {
  const s = await setUp(t); await s.enter(); const { body: app } = await s.ask('/oauth/register', { client_name: 'App', redirect_uris: ['https://chat.example/back', 'http://127.0.0.1/cb', 'cursor://x/cb'] }); const answer = (more) => s.ask('/api/connect/answer', { ...wanting(app.client_id), yes: true, ...more });
  for (const bad of [{ redirect_uri: 'https://evil.example/back' }, { redirect_uri: 'https://chat.example/back/more' }, { client_id: 'nope' }, { code_challenge_method: 'plain' }, { code_challenge: 'short' }, { resource: 'https://other.example/mcp' }, { response_type: 'token' }]) assert.equal((await answer(bad)).status, 400, JSON.stringify(bad));
  assert.match((await answer({ redirect_uri: 'http://127.0.0.1:51234/cb' })).body.url, /^http:\/\/127\.0\.0\.1:51234\/cb\?code=/); assert.match((await answer({ redirect_uri: 'cursor://x/cb' })).body.url, /^cursor:\/\/x\/cb\?code=/);
  const code = new URL((await answer({})).body.url).searchParams.get('code'); assert.equal((await s.ask('/oauth/token', new URLSearchParams({ grant_type: 'authorization_code', client_id: app.client_id, redirect_uri: 'https://chat.example/back', code_verifier: 'wrong', code }).toString())).status, 400);
  for (const uri of ['http://shop.example/cb', 'javascript:alert(1)', 'data:text/html,x', 'https://a.example/#x', 7]) assert.equal((await s.ask('/oauth/register', { redirect_uris: [uri] })).status, 400, String(uri));
});

test('an app can describe itself on its own web page', async (t) => {
  const s = await setUp(t); await s.enter(); const id = 'https://claude.example/app.json'; s.pages[id] = { client_id: id, client_name: 'Claude <b>', redirect_uris: ['https://chat.example/back'] }; s.pages['https://liar.example/app.json'] = { ...s.pages[id] };
  assert.deepEqual((await s.ask('/api/connect/ask', wanting(id))).body, { app: 'Claude  b', to: 'chat.example' }); assert.equal((await s.ask('/api/connect/ask', wanting('https://liar.example/app.json'))).status, 400);
});

test('an email goes out in the right order, and the password isn’t in what goes wrong', async () => {
  const run = async (refuse) => { const said = []; const socket = new EventEmitter(); const tell = (x) => queueMicrotask(() => socket.emit('data', x)); let body = false;
    Object.assign(socket, { setTimeout() {}, setEncoding() {}, end() {}, destroy() {}, write(x) { said.push(x); if (body) { body = false; return tell('250 ok\r\n'); } if (x.startsWith('QUIT')) return undefined; if (x.startsWith('AUTH') && refuse) return tell('535 no\r\n'); if (x.startsWith('EHLO')) { tell('250-one\r\n'); return tell('250 two\r\n'); } if (x.startsWith('DATA')) { body = true; return tell('354 go\r\n'); } return tell(x.startsWith('AUTH') ? '235 in\r\n' : '250 ok\r\n'); } });
    setTimeout(() => socket.emit('data', '220 hi\r\n'), 1); await createMail({ host: 'mail.example', user: 'login@p.example', password: 'hunter2', open: () => socket })({ to: 'maya@shop.example', subject: 'Hi é', text: 'Hello', html: '<p>Hello</p>' }); return said; };
  const said = await run(false); assert.deepEqual(said.map((x) => x.split(/[ :\r]/)[0]).slice(0, 5), ['EHLO', 'AUTH', 'MAIL', 'RCPT', 'DATA']); assert.match(said[5], /To: <maya@shop\.example>\r\nSubject: =\?utf-8\?B\?SGkgw6k=\?=/); assert.ok(said[5].endsWith('\r\n.\r\n'));
  await assert.rejects(run(true), (e) => /535/.test(e.message) && !/hunter2/.test(e.message));
});
