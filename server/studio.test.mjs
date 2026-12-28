import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createApp } from './app.mjs';
import { createFal } from './fal.mjs';
import { centsFor, MODELS, readAsk } from './models.mjs';
import { openStore } from './store.mjs';
import { createStudio } from './studio.mjs';

const PNG = Buffer.from('89504e470d0a1a0a0000', 'hex');
const MP4 = Buffer.concat([Buffer.alloc(4), Buffer.from('ftypisom')]);
const reply = (body, status = 200) => new Response(body instanceof Buffer ? body : JSON.stringify(body), { status });

// A stand-in for fal: remembers every request, and answers with `file` or fails with `refuse`.
const setUp = (t, { cents = 1000, refuse = false, file = PNG, dailyUsd = 50, hold = false } = {}) => {
  const sent = []; const state = { hold };
  const fetchImpl = async (url, init = {}) => {
    sent.push({ url, method: init.method ?? 'GET', headers: init.headers ?? {}, body: init.body ? JSON.parse(init.body) : null });
    if (url.startsWith('https://v3b.fal.media')) return reply(url.includes('sound') ? Buffer.from('ID3x') : file);
    if (init.method === 'POST') return reply({ response_url: `${url}/requests/1` });
    if (url.endsWith('/status')) return reply({ status: state.hold ? 'IN_PROGRESS' : 'COMPLETED' });
    if (refuse) return reply({ detail: 'no' }, 422);
    return reply(url.includes('tts') ? { audio: { url: 'https://v3b.fal.media/sound.mp3' } } : { images: [{ url: 'https://v3b.fal.media/x.png' }] });
  };
  const data = mkdtempSync(join(tmpdir(), 'punchy-')); const folder = join(data, 'files');
  const store = openStore(join(data, 'p.db')); const { id, key } = store.addAccount('Maya', cents);
  const parts = { store, folder, fal: createFal('secret', fetchImpl), pollMs: 1, dailyUsd };
  const studio = createStudio(parts);
  t.after(() => store.close());
  return { sent, state, store, studio, id, key, folder, again: () => createStudio(parts) };
};
const usual = (m, more = {}) => ({ model: m.id, prompt: 'a mango', text: 'Hello there', pictures: m.needs.includes('picture') ? ['https://x.example/a.png'] : [], ...more });

test('every model has a price and a request for its usual settings', () => {
  for (const m of MODELS) {
    const { model, ask } = readAsk(usual(m));
    assert.ok(centsFor(model.usd(ask)) >= 1 && Number.isFinite(model.usd(ask)), m.id);
    for (const [key, value] of Object.entries(model.order(ask).input)) assert.notEqual(value, undefined, `${m.id} ${key}`);
  }
});

test('prices match fal’s own examples, times 1.8', () => {
  const price = (body) => { const { model, ask } = readAsk(body); return centsFor(model.usd(ask)); };
  assert.equal(price({ model: 'h3-max-turbo', prompt: 'x', seconds: 5, size: '768p' }), 36);
  assert.equal(price({ model: 'kling-4', prompt: 'x', seconds: 5, size: '1080p' }), 212);
  assert.equal(price({ model: 'seedream-5.5', prompt: 'x', size: '2K', pictures: ['https://a/1', 'https://a/2'] }), 14);
  assert.equal(price({ model: 'eleven-music', prompt: 'x', seconds: 61 }), 216);
});

test('making a picture charges once, keeps the file and sends fal the privacy headers', async (t) => {
  const s = setUp(t);
  const { creation, cents } = await s.studio.make(s.id, { model: 'muse-image-2', prompt: 'a mango' });
  assert.equal(cents, 998);
  await s.studio.settled();
  const done = s.studio.get(s.id, creation.id);
  assert.equal(done.status, 'done'); assert.match(done.file, /^\/files\/[0-9a-f]{36}\.png$/);
  assert.equal(readdirSync(s.folder).length, 1);
  const ordered = s.sent.find((r) => r.method === 'POST');
  assert.equal(ordered.headers['X-Fal-Store-IO'], '0'); assert.equal(ordered.headers.Authorization, 'Key secret');
  assert.ok(s.sent.filter((r) => r.url.includes('fal.media')).every((r) => !r.headers.Authorization));
});

test('a refusal gives the credit back, once', async (t) => {
  const s = setUp(t, { refuse: true });
  const { creation } = await s.studio.make(s.id, { model: 'flux-3.1-fast', prompt: 'x' });
  await s.studio.settled(); s.store.fail(creation.id, 'again');
  assert.equal(s.store.balance(s.id), 1000); assert.equal(s.studio.get(s.id, creation.id).refunded, true);
});

test('no credit, too many at once and the daily limit all stop it before fal is asked', async (t) => {
  const poor = setUp(t, { cents: 1 });
  await assert.rejects(poor.studio.make(poor.id, { model: 'ideogram-4.6', prompt: 'x' }), { code: 'not_enough' });
  const capped = setUp(t, { dailyUsd: 0.05 });
  await assert.rejects(capped.studio.make(capped.id, { model: 'ideogram-4.6', prompt: 'x' }), { code: 'daily' });
  assert.equal(poor.sent.length + capped.sent.length, 0);
  const busy = setUp(t, { hold: true });
  for (let i = 0; i < 6; i++) await busy.studio.make(busy.id, { model: 'muse-image-2', prompt: 'x' });
  await assert.rejects(busy.studio.make(busy.id, { model: 'muse-image-2', prompt: 'x' }), { code: 'too_many' });
  busy.state.hold = false; await busy.studio.settled();
});

test('removing something still counts it towards the daily limit', async (t) => {
  const s = setUp(t, { dailyUsd: 0.07 });
  const { creation } = await s.studio.make(s.id, { model: 'ideogram-4.6', prompt: 'x' });
  await s.studio.settled(); assert.equal(await s.studio.remove(s.id, creation.id), true);
  assert.equal(readdirSync(s.folder).length, 0); assert.equal(s.studio.list(s.id).length, 0);
  await assert.rejects(s.studio.make(s.id, { model: 'ideogram-4.6', prompt: 'x' }), { code: 'daily' });
});

test('a talking video makes the voice first, then the person', async (t) => {
  const s = setUp(t, { file: MP4 });
  const { creation } = await s.studio.make(s.id, { model: 'avatar-6', text: 'Try this sauce.', pictures: ['https://x.example/me.png'] });
  await s.studio.settled();
  const orders = s.sent.filter((r) => r.method === 'POST');
  assert.match(orders[0].url, /eleven-v4$/); assert.match(orders[1].url, /avatar-6/); assert.equal(orders[1].body.audio_url, 'https://v3b.fal.media/sound.mp3');
  assert.equal(s.studio.get(s.id, creation.id).mime, 'video/mp4');
});

test('after a restart, jobs go on and ones that never began are refunded', async (t) => {
  const s = setUp(t); const base = { account: s.id, kind: 'picture', model: 'x', cents: 10, usd: 0.05 }; const limits = { mostWorking: 9, dailyUsd: 9 };
  const lost = s.store.start(base, limits); const going = s.store.start(base, limits);
  s.store.setJob(going.id, 'https://queue.fal.run/a/requests/1');
  const next = s.again(); next.resume(); await next.settled();
  assert.equal(next.get(s.id, lost.id).status, 'failed'); assert.equal(next.get(s.id, going.id).status, 'done'); assert.equal(s.store.balance(s.id), 990);
});

test('the same payment adds credit once', (t) => { const s = setUp(t); s.store.topUp(s.id, 'pay_1', 500); s.store.topUp(s.id, 'pay_1', 500); assert.equal(s.store.balance(s.id), 1500); });

test('over the web: keys are needed, others’ things stay hidden, private files aren’t served', async (t) => {
  const s = setUp(t); const other = s.store.addAccount('Sam', 100);
  const app = createApp({ studio: s.studio, store: s.store, site: join(import.meta.dirname, '..'), folder: s.folder, publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close());
  const at = `http://127.0.0.1:${app.address().port}`;
  const ask = (path, key, body, method = body ? 'POST' : 'GET') => fetch(at + path, { method, headers: key ? { Authorization: `Bearer ${key}` } : {}, body: body && JSON.stringify(body) });
  assert.equal((await ask('/api/studio')).status, 401); assert.equal((await ask('/mcp', 'pm_nope', {})).status, 401);
  const { creation } = await (await ask('/api/make', s.key, { model: 'muse-image-2', prompt: 'x' })).json(); await s.studio.settled();
  assert.equal((await ask(`/api/creations/${creation.id}`, other.key, undefined, 'DELETE')).status, 404);
  assert.equal((await (await ask('/api/creations', other.key)).json()).creations.length, 0);
  const file = await fetch(at + s.studio.get(s.id, creation.id).file); assert.equal(file.status, 200); assert.match(file.headers.get('content-security-policy'), /sandbox/);
  for (const path of ['/server/index.mjs', '/data/punchy.db', '/.git/config', '/fonts/..%2fserver/index.mjs', '/files/..%2fp.db']) assert.equal((await fetch(at + path)).status, 404, path);
  const tell = async (method, params) => (await (await ask('/mcp', s.key, { jsonrpc: '2.0', id: 1, method, params })).json()).result;
  assert.equal((await tell('initialize', { protocolVersion: '2025-06-18' })).protocolVersion, '2025-06-18');
  assert.equal((await tell('tools/list')).tools.length, 10);
  assert.match((await tell('tools/call', { name: 'make_picture', arguments: { prompt: 'a mango' } })).content[0].text, /^Done: https:\/\/p\.example\/files\//);
  assert.equal((await tell('tools/call', { name: 'make_video', arguments: { prompt: 'x', seconds: 99 } })).isError, true);
  assert.equal((await ask('/mcp', s.key, { jsonrpc: '2.0', method: 'notifications/initialized' })).status, 202);
});
