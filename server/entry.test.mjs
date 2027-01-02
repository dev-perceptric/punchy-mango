import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createApp } from './app.mjs';
import { createCounter, createEntry, reviewOf, tidyCounters } from './entry.mjs';
import { addressOf, createMail } from './mail.mjs';
import { openStore } from './store.mjs';

const VERIFIER = 'v'.repeat(50); const CHALLENGE = createHash('sha256').update(VERIFIER).digest('base64url');
const setUp = async (t, { mail = true, fails = false, review = null, slow = 0 } = {}) => {
  const at = { now: Date.now() }; const sent = []; const waited = []; const pages = {};
  const store = openStore(join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db'), { now: () => at.now });
  const entry = createEntry({ store, publicUrl: 'https://p.example', now: () => at.now, read: async (id) => pages[id], mail: mail ? async (m) => { if (fails) throw new Error('no'); at.now += slow; sent.push(m); } : null, review, wait: async (ms) => { waited.push(ms); } });
  const app = createApp({ entry, store, studio: { models: () => [], list: () => [] }, site: join(import.meta.dirname, '..'), folder: tmpdir(), publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => { app.close(); store.close(); });
  const url = `http://127.0.0.1:${app.address().port}`; let cookie = '';
  const ask = async (path, body, headers = {}) => { const r = await fetch(url + path, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { ...(cookie ? { Cookie: cookie } : {}), ...headers }, body: body && (typeof body === 'string' ? body : JSON.stringify(body)) }); const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0]; return { status: r.status, set, head: r.headers, body: await r.json().catch(() => null) }; };
  const code = () => /\d{6}/.exec(sent.at(-1).text)[0];
  return { at, sent, waited, pages, store, entry, ask, code, enter: async (email = 'maya@shop.example') => { await ask('/api/code', { email }); return ask('/api/enter', { email, code: code() }); }, as: (value) => { cookie = value; }, cookie: () => cookie };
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

test('someone who asks for a lot of codes doesn’t lift the limits', async (t) => {
  const s = await setUp(t); const email = 'maya@shop.example'; const asks = (to, from) => s.entry.sendCode(to, from).then(() => 'sent', (error) => error.problem); await asks(email, 'maya');
  for (let i = 0; i < 50_100; i += 1) await asks(`a${i}@b.example`, 'one'); assert.equal(s.sent.length, 41); assert.match(await asks('new@b.example', 'one'), /a lot of codes/); assert.match(await asks(email, 'maya'), /just sent one/); assert.equal(await asks('sam@shop.example', 'sam'), 'sent');
  for (let i = 0; i < 5100; i += 1) await asks(`c${i}@b.example`, `from${i}`); assert.equal(s.sent.length, 5000); assert.match(await asks('last@shop.example', 'last'), /a lot of codes/);
});

test('a few busy places leave codes for everyone else', async (t) => {
  const s = await setUp(t); let n = 0; const asks = (from) => s.entry.sendCode(`a${n += 1}@b.example`, from).then(() => 'sent', (error) => error.problem); const said = [];
  for (let hour = 0; hour < 13; hour += 1) { for (const from of ['one', 'two']) for (let i = 0; i < 45; i += 1) said.push(await asks(from)); s.at.now += 60 * 60_000 + 1; }
  assert.equal(s.sent.length, 120); assert.equal(await asks('home'), 'sent'); assert.match(said.at(-1), /from your network today.*tomorrow/); assert.match(said[44], /in an hour/);
  // Someone who is signed in can still delete their account from there, and the next day it all starts again.
  const id = s.store.signIn('maya@shop.example', 'x', s.at.now + 9e9); await s.entry.sendDeleteCode(id, 'one'); assert.equal(s.sent.at(-1).to, 'maya@shop.example'); s.at.now += 24 * 60 * 60_000; assert.equal(await asks('one'), 'sent');
});

test('one line in the log says when the codes for today are nearly used up, without an address', async (t) => {
  const s = await setUp(t); const lines = []; t.mock.method(console, 'error', (...words) => lines.push(words.join(' ')));
  const send = async (most) => { for (let i = 0; i < most; i += 1) await s.entry.sendCode(`c${s.sent.length}@b.example`, `from${i}`); };
  await send(3999); assert.deepEqual(lines, []); await send(500); assert.equal(lines.length, 1); assert.match(lines[0], /4000 of 5000 codes/); assert.ok(!/@|from\d/.test(lines[0]));
  s.at.now += 25 * 60 * 60_000; await send(4000); assert.equal(lines.length, 2);
});

test('many places that sign up apps don’t stop anyone from getting a code', async (t) => {
  const s = await setUp(t); for (let i = 0; i < 50_100; i += 1) s.entry.register({}, `from${i}`);
  assert.equal(s.entry.register({}, 'new').status, 429); await s.entry.sendCode('maya@shop.example', 'maya'); assert.equal(s.sent.length, 1); await assert.rejects(s.entry.sendCode('maya@shop.example', 'maya'), /just sent one/);
});

test('a full counter keeps what still counts, takes nothing new and makes room once something ran out', () => {
  const at = { now: 1_000_000 }; const count = createCounter(() => at.now); assert.equal(count('long', 1, 9_000_000), true); assert.equal(count('only asked', 1, 9_000_000, false), true);
  for (let i = 1; i < 50_000; i += 1) count(`k${i}`, 1, 60_000); const began = performance.now();
  for (let i = 0; i < 50_000; i += 1) assert.equal(count(`new${i}`, 1, 60_000), false); assert.ok(performance.now() - began < 2000); assert.equal(count('k7', 1, 60_000), false); assert.equal(count('k7', 2, 60_000), true); assert.equal(count('long', 1, 9_000_000), false);
  at.now += 60_001; assert.equal(count('new', 1, 60_000), true); assert.equal(count('long', 1, 9_000_000), false);
});

test('the round forgets what no longer counts in every counter, and nothing that still does', () => {
  tidyCounters(); const at = { now: 1_000_000 }; const [codes, apps] = [1, 2].map(() => createCounter(() => at.now)); const HOUR = 60 * 60_000;
  codes('hour', 2, HOUR); codes('day', 2, 24 * HOUR); apps('minute', 1, 60_000); assert.equal(tidyCounters(), 0);
  at.now += 30 * 60_000; codes('hour', 2, HOUR); assert.equal(tidyCounters(), 1); assert.equal(apps('minute', 1, 60_000), true);
  // Used twice, so it goes an hour after the last time. Until then both still count.
  assert.equal(codes('hour', 2, HOUR), false); at.now += HOUR - 1; assert.equal(tidyCounters(), 1); assert.equal(codes('hour', 1, HOUR, false), false); at.now += 1000; assert.equal(tidyCounters(), 1);
  at.now += 22 * HOUR; assert.equal(tidyCounters(), 0); assert.equal(codes('day', 1, 24 * HOUR, false), false); at.now += HOUR; assert.equal(tidyCounters(), 1); assert.equal(tidyCounters(), 0);
});

test('one home with many IPv6 addresses counts as one place', async (t) => {
  const s = await setUp(t); let n = 0; const from = async (address) => { n += 1; return (await s.ask('/api/code', { email: `a${n}@b.example` }, { 'X-Forwarded-For': address })).status; };
  for (let i = 1; i <= 40; i += 1) assert.equal(await from(i % 2 ? `2001:db8:0:2::${i}` : `2001:DB8:0:2:${i}:0:0:1`), 200); assert.equal(await from('2001:db8::2:9:9:9:9'), 429);
  for (const other of ['2001:db8:0:3::1', '2001:db8::1', '203.0.113.7', '::ffff:203.0.113.8', 'fe80::1%eth0']) assert.equal(await from(other), 200, other);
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

const PING = { jsonrpc: '2.0', id: 1, method: 'ping' };
const appIn = async (s, email = 'maya@shop.example') => { await s.ask('/api/code', { email }); const said = await s.ask('/api/app/enter', { email, code: s.code() }); return { ...said, auth: { Authorization: `Bearer ${said.body?.pass}` } }; };

test('an app signs in with a code and uses a pass', async (t) => {
  const s = await setUp(t); const said = await appIn(s); assert.equal(said.status, 200); assert.match(said.body.pass, /^pms_/); assert.equal(said.body.seconds, 365 * 24 * 60 * 60); assert.equal(said.set, null);
  const mine = await s.ask('/api/account', null, said.auth); assert.equal(mine.status, 200); assert.equal(mine.body.email, 'maya@shop.example');
  assert.equal((await s.ask('/api/entry', null, said.auth)).body.email, 'maya@shop.example'); assert.equal((await s.ask('/api/account/unlink', { id: 'x' }, said.auth)).status, 200);
  s.at.now += 364 * 24 * 60 * 60_000; assert.equal((await s.ask('/api/account', null, said.auth)).status, 200); s.at.now += 2 * 24 * 60 * 60_000; assert.equal((await s.ask('/api/account', null, said.auth)).status, 401);
});

test('an app pass doesn’t open /mcp', async (t) => {
  const s = await setUp(t); const { auth } = await appIn(s); assert.equal((await s.ask('/mcp', PING, auth)).status, 401);
});

test('a pass and a website session can’t stand in for each other', async (t) => {
  const s = await setUp(t); const { body: { pass }, auth } = await appIn(s); s.as(`pm_session=${pass}`);
  assert.equal((await s.ask('/api/account')).status, 401); assert.equal((await s.ask('/api/entry')).body.email, null); await s.ask('/api/leave', {}); assert.equal((await s.ask('/api/account', null, auth)).status, 200);
  s.at.now += 60_000; s.as(''); await s.enter(); const web = s.cookie(); const bearer = { Authorization: `Bearer ${web.split('=')[1]}` }; s.as('');
  assert.equal((await s.ask('/api/account', null, bearer)).status, 401); assert.equal((await s.ask('/api/entry', null, bearer)).body.email, null); await s.ask('/api/app/leave', {}, bearer); s.as(web); assert.equal((await s.ask('/api/account')).status, 200);
});

test('leaving ends the pass', async (t) => {
  const s = await setUp(t); const { auth } = await appIn(s); s.at.now += 60_000; const other = await appIn(s);
  assert.equal((await s.ask('/api/app/leave', {}, auth)).status, 200); assert.equal((await s.ask('/api/account', null, auth)).status, 401); assert.equal((await s.ask('/api/account', null, other.auth)).status, 200);
});

test('signing out everywhere ends the website and the phone', async (t) => {
  const s = await setUp(t); await s.enter(); const web = s.cookie(); s.as(''); s.at.now += 60_000; const phone = await appIn(s); const sam = await appIn(s, 'sam@shop.example');
  const { body: app } = await s.ask('/oauth/register', { client_name: 'ChatGPT', redirect_uris: ['https://chat.example/back'] }); s.as(web);
  const back = new URL((await s.ask('/api/connect/answer', { ...wanting(app.client_id), yes: true })).body.url);
  const ai = { Authorization: `Bearer ${(await s.ask('/oauth/token', new URLSearchParams({ grant_type: 'authorization_code', client_id: app.client_id, redirect_uri: 'https://chat.example/back', code_verifier: VERIFIER, code: back.searchParams.get('code') }).toString())).body.access_token}` };
  assert.equal((await s.ask('/api/leave/all', {}, { Origin: 'https://evil.example' })).status, 401); s.as(''); assert.equal((await s.ask('/api/leave/all', {}, ai)).status, 403); assert.equal((await s.ask('/api/leave/all', {})).status, 401);
  s.as(web); const said = await s.ask('/api/leave/all', {}); assert.equal(said.status, 200); assert.match(said.set, /^pm_session=;.*Max-Age=0/);
  s.as(web); assert.equal((await s.ask('/api/account')).status, 401); s.as(''); assert.equal((await s.ask('/api/account', null, phone.auth)).status, 401);
  assert.equal((await s.ask('/api/account', null, sam.auth)).body.email, 'sam@shop.example'); assert.equal((await s.ask('/mcp', PING, ai)).status, 200);
});

test('another website can’t use app sign-in', async (t) => {
  const s = await setUp(t); const evil = { Origin: 'https://evil.example' }; await s.ask('/api/code', { email: 'maya@shop.example' });
  assert.equal((await s.ask('/api/app/enter', { email: 'maya@shop.example', code: s.code() }, evil)).status, 403); assert.equal((await s.ask('/api/app/leave', {}, evil)).status, 403);
});

test('E2: after a new code is asked for, the old one fails with plain words', async (t) => {
  const s = await setUp(t); const email = 'maya@shop.example'; await s.ask('/api/code', { email }); const old = s.code(); s.at.now += 60_000; do { s.at.now += 30_000; await s.ask('/api/code', { email }); } while (s.code() === old);
  const said = await s.ask('/api/app/enter', { email, code: old }); assert.equal(said.status, 400); assert.equal(said.body.problem, 'That code isn’t right, or it’s too old. Ask for a new one if it keeps happening.');
  assert.equal((await s.ask('/api/app/enter', { email, code: s.code() })).status, 200);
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

// The one address that Apple's reviewer signs in with.
const REVIEW = { email: 'review@p.example', code: '482913' };
const comeIn = async (s, email = REVIEW.email, code = REVIEW.code) => { await s.ask('/api/code', { email }); return s.ask('/api/app/enter', { email, code }); };

test('the reviewer gets in with the fixed code, more than once and without an email', async (t) => {
  const s = await setUp(t, { review: REVIEW }); const first = await comeIn(s); assert.equal(first.status, 200); assert.match(first.body.pass, /^pms_/);
  s.at.now += 60_000; const again = await comeIn(s, ' Review@P.example ', '482 913'); assert.equal(again.body.id, first.body.id); assert.equal(s.sent.length, 0);
  s.at.now += 60_000; await s.ask('/api/code', { email: REVIEW.email }); assert.equal((await s.ask('/api/enter', REVIEW)).status, 200);
});

test('the fixed code opens the account that address already has', async (t) => {
  const s = await setUp(t, { review: REVIEW }); const id = s.store.signIn(REVIEW.email, 'x', s.at.now + 1000); assert.equal((await comeIn(s)).body.id, id);
});

test('the fixed code works for no other address, and not before a code was asked for', async (t) => {
  const s = await setUp(t, { review: REVIEW }); assert.equal((await s.ask('/api/app/enter', REVIEW)).status, 400); await s.ask('/api/code', { email: REVIEW.email });
  for (const email of ['maya@shop.example', 'review+1@p.example', 'review@p.example.evil.example']) { await s.ask('/api/code', { email }); if (s.code() !== REVIEW.code) assert.equal((await s.ask('/api/app/enter', { email, code: REVIEW.code })).status, 400, email); }
});

test('wrong tries for the reviewer are limited as for everyone', async (t) => {
  const s = await setUp(t, { review: REVIEW }); const { email } = REVIEW; await s.ask('/api/code', { email });
  for (let i = 0; i < 5; i += 1) assert.equal((await s.ask('/api/app/enter', { email, code: '739164' })).status, 400); assert.equal((await s.ask('/api/app/enter', REVIEW)).status, 400);
  s.at.now += 60_000; await s.ask('/api/code', { email }); s.at.now += 11 * 60_000; assert.equal((await s.ask('/api/app/enter', REVIEW)).status, 400);
  const asks = []; for (let i = 0; i < 6; i += 1) { s.at.now += 30_000; asks.push((await s.ask('/api/code', { email })).status); } assert.deepEqual(asks, [200, 200, 200, 200, 429, 429]);
});

test('from outside, the reviewer’s address looks like any other', async (t) => {
  const s = await setUp(t, { review: REVIEW, slow: 700 }); const told = async (email) => { const all = []; for (const [path, body] of [['/api/code', { email }], ['/api/code', { email }], ['/api/app/enter', { email, code: '000000' }], ['/api/enter', { email, code: 7 }]]) { const r = await s.ask(path, body); all.push([r.status, r.set, JSON.stringify(r.body).replace(email, 'them')]); } return all; };
  assert.deepEqual(await told(REVIEW.email), await told('maya@shop.example'));
  // No email takes no time, so the answer waits: a guess before the first email, and then as long as a real one took.
  assert.ok(s.waited[0] >= 300 && s.waited[0] < 800); s.at.now += 60_000; await s.ask('/api/code', { email: REVIEW.email }); assert.equal(s.waited[1], 700);
  const shut = await setUp(t, { mail: false, review: REVIEW }); assert.equal((await shut.ask('/api/code', { email: REVIEW.email })).status, 503);
});

test('deleting the reviewer’s account takes a code from its email', async (t) => {
  const s = await setUp(t, { review: REVIEW }); const { id } = (await comeIn(s)).body; await s.entry.sendDeleteCode(id, 'x'); assert.equal(s.sent.length, 1); assert.equal(s.sent[0].to, REVIEW.email);
  if (s.code() !== REVIEW.code) assert.throws(() => s.entry.checkDeleteCode(id, REVIEW.code), /isn’t right/); s.entry.checkDeleteCode(id, s.code());
});

test('asking in vain for the code to delete an account uses nothing up', async (t) => {
  const s = await setUp(t); const id = s.store.signIn('maya@shop.example', 'x', s.at.now + 9e9); for (let i = 0; i < 40; i += 1) await s.entry.sendCode(`a${i}@b.example`, 'busy');
  for (let i = 0; i < 8; i += 1) await assert.rejects(s.entry.sendDeleteCode(id, 'busy'), /a lot of codes/); await s.entry.sendDeleteCode(id, 'home'); assert.equal(s.sent.at(-1).to, 'maya@shop.example');
});

test('without the settings the fixed code is dead at once, and a new one only works after asking again', async (t) => {
  const s = await setUp(t, { review: REVIEW }); const { email } = REVIEW; await s.ask('/api/code', { email }); const later = (review) => createEntry({ store: s.store, publicUrl: 'https://p.example', now: () => s.at.now, mail: async (m) => { s.sent.push(m); }, review, wait: async () => {} });
  assert.throws(() => later(null).checkCode(email, REVIEW.code), /isn’t right/); const other = later({ email, code: '730518' }); for (const code of [REVIEW.code, '730518']) assert.throws(() => other.checkCode(email, code), /isn’t right/);
  const plain = later(null); await plain.sendCode(email, 'x'); assert.equal(s.sent.at(-1).to, email); assert.ok(plain.checkCode(email, s.code()).account);
});

test('what the fixed code opened ends once the settings change or go', async (t) => {
  const s = await setUp(t, { review: REVIEW }); const start = (review) => createEntry({ store: s.store, publicUrl: 'https://p.example', now: () => s.at.now, review }).endOldReview();
  const inside = async () => { s.at.now += 60_000; const { body: { pass, id } } = await comeIn(s); for (const [kind, connection] of [['refresh', 'c'], ['access', 'c'], ['grant', 'just now']]) s.store.addPass({ pass: kind, kind, account: id, app: 'a', appName: 'A', connection, until: s.at.now + 9e9, more: {} }); return { id, open: () => Boolean(s.store.accountIn(pass)), apps: () => s.store.connections(id).length }; };
  const maya = s.store.signIn('maya@shop.example', 'maya', s.at.now + 9e9); s.store.addPass({ pass: 'mayas', kind: 'refresh', account: maya, app: 'a', appName: 'A', connection: 'm', until: s.at.now + 9e9 });
  for (const next of [null, { ...REVIEW, code: '730518' }, { ...REVIEW, email: 'other@p.example' }]) { const it = await inside(); start(REVIEW); assert.ok(it.open()); assert.equal(it.apps(), 1); start(next); assert.equal(it.open(), false); assert.equal(it.apps(), 0); for (const kind of ['refresh', 'access', 'grant']) assert.equal(s.store.usePass(kind, kind), null, kind); assert.ok(s.store.usePass('mayas', 'refresh', 9e9)); }
  assert.ok(s.store.accountIn('maya'));
});

test('the reviewer’s settings have to be a real address and six digits that aren’t easy to guess', () => {
  assert.deepEqual(reviewOf({ email: ' Review@P.example ', code: '482913' }), REVIEW); for (const half of [{}, { email: REVIEW.email }, { code: REVIEW.code }, { email: '', code: '' }, { email: 'nonsense' }]) assert.equal(reviewOf(half), null);
  for (const code of ['12345', '1234567', 'abcdef', '48291x', '482 913', '٤٨٢٩١٣']) for (const email of [REVIEW.email, undefined]) assert.throws(() => reviewOf({ email, code }), (e) => /REVIEW_CODE has to be 6 digits/.test(e.message) && !e.message.includes(code));
  for (const code of ['000000', '123456', '654321', '012345', '890123', '111222', '121212', '123123', '112233', '999998']) assert.throws(() => reviewOf({ email: REVIEW.email, code }), (e) => /REVIEW_CODE is too easy to guess/.test(e.message) && !e.message.includes(code), code);
  assert.throws(() => reviewOf({ email: 'a@p.example, b@p.example', code: REVIEW.code }), (e) => /REVIEW_EMAIL/.test(e.message) && !e.message.includes('p.example'));
});

test('an email goes out in the right order, and the password isn’t in what goes wrong', async () => {
  const run = async (refuse) => { const said = []; const socket = new EventEmitter(); const tell = (x) => queueMicrotask(() => socket.emit('data', x)); let body = false;
    Object.assign(socket, { setTimeout() {}, setEncoding() {}, end() {}, destroy() {}, write(x) { said.push(x); if (body) { body = false; return tell('250 ok\r\n'); } if (x.startsWith('QUIT')) return undefined; if (x.startsWith('AUTH') && refuse) return tell('535 no\r\n'); if (x.startsWith('EHLO')) { tell('250-one\r\n'); return tell('250 two\r\n'); } if (x.startsWith('DATA')) { body = true; return tell('354 go\r\n'); } return tell(x.startsWith('AUTH') ? '235 in\r\n' : '250 ok\r\n'); } });
    setTimeout(() => socket.emit('data', '220 hi\r\n'), 1); await createMail({ host: 'mail.example', user: 'login@p.example', password: 'hunter2', open: () => socket })({ to: 'maya@shop.example', subject: 'Hi é', text: 'Hello', html: '<p>Hello</p>' }); return said; };
  const said = await run(false); assert.deepEqual(said.map((x) => x.split(/[ :\r]/)[0]).slice(0, 5), ['EHLO', 'AUTH', 'MAIL', 'RCPT', 'DATA']); assert.match(said[5], /To: <maya@shop\.example>\r\nSubject: =\?utf-8\?B\?SGkgw6k=\?=/); assert.ok(said[5].endsWith('\r\n.\r\n'));
  await assert.rejects(run(true), (e) => /535/.test(e.message) && !/hunter2/.test(e.message));
});
