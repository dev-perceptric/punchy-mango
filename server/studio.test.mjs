import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { createApp } from './app.mjs';
import { createFal } from './fal.mjs';
import { createMcp } from './mcp.mjs';
import { adPictureModels, centsFor, listed, MODELS, readAsk } from './models.mjs';
import { openStore } from './store.mjs';
import { createStudio, wordsIn } from './studio.mjs';

const PNG = Buffer.from('89504e470d0a1a0a0000', 'hex');
const MP4 = Buffer.concat([Buffer.alloc(4), Buffer.from('ftypisom')]);
const reply = (body, status = 200) => new Response(body instanceof Buffer ? body : JSON.stringify(body), { status });

// A stand-in for fal: remembers every request, and answers with `file` or fails with `refuse`.
const setUp = (t, { cents = 1000, refuse = false, file = PNG, dailyUsd = 50, hold = false, flagged, why = 'no' } = {}) => {
  const sent = []; const state = { hold };
  const fetchImpl = async (url, init = {}) => {
    sent.push({ url, method: init.method ?? 'GET', headers: init.headers ?? {}, body: init.body ? JSON.parse(init.body) : null });
    if (url.startsWith('https://v3b.fal.media')) return reply(url.includes('sound') ? Buffer.from('ID3x') : file);
    if (init.method === 'POST') return reply({ response_url: `${url}/requests/1` });
    if (url.endsWith('/status')) return reply({ status: state.hold ? 'IN_PROGRESS' : 'COMPLETED' });
    if (refuse) return reply({ detail: why }, 422);
    return reply(url.includes('tts') ? { audio: { url: 'https://v3b.fal.media/sound.mp3' } } : { images: [{ url: 'https://v3b.fal.media/x.png' }], has_nsfw_concepts: flagged });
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

test('prices match fal’s own examples, times 1.5', () => {
  const price = (body) => { const { model, ask } = readAsk(body); return centsFor(model.usd(ask)); };
  assert.equal(price({ model: 'h3-max-turbo', prompt: 'x', seconds: 5, size: '768p' }), 30);
  assert.equal(price({ model: 'kling-4', prompt: 'x', seconds: 5, size: '1080p' }), 177);
  assert.equal(price({ model: 'seedream-5.5', prompt: 'x', size: '2K', pictures: ['https://a/1', 'https://a/2'] }), 12);
  assert.equal(price({ model: 'eleven-music', prompt: 'x', seconds: 61 }), 180);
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

test('without the key for fal, what was still being made ends and its credit comes back', async (t) => {
  const s = setUp(t); const limits = { mostWorking: 9, dailyUsd: 9 }; const ids = [null, 'https://queue.fal.run/a/requests/1'].map((job) => { const { id } = s.store.start({ account: s.id, kind: 'picture', model: 'x', cents: 10, usd: 0.05 }, limits); if (job) { s.store.setJob(id, job); s.store.setFile(id, 'half.png'); } return id; }); writeFileSync(join(s.folder, 'half.png'), 'x');
  const next = createStudio({ store: s.store, folder: s.folder, fal: null }); next.resume(); await next.settled(); for (const id of ids) { assert.equal(next.get(s.id, id).status, 'failed'); assert.match(next.get(s.id, id).problem, /switched off/); }
  assert.equal(s.store.balance(s.id), 1000); assert.deepEqual(readdirSync(s.folder), []); assert.equal(s.sent.length, 0);
});

test('a full disk while something fails doesn’t stop the server, and the next start settles it', async (t) => {
  const s = setUp(t, { refuse: true }); const logged = t.mock.method(console, 'error', () => {}); const lost = []; const hear = (error) => lost.push(error); process.on('unhandledRejection', hear); t.after(() => process.off('unhandledRejection', hear));
  const full = t.mock.method(s.store, 'fail', () => { throw Object.assign(new Error('secret path'), { code: 'ERR_SQLITE_ERROR' }); }); const { creation } = await s.studio.make(s.id, { model: 'muse-image-2', prompt: 'x' }); await s.studio.settled(); await new Promise((later) => { setTimeout(later, 20); });
  assert.deepEqual(lost, []); assert.equal(s.studio.get(s.id, creation.id).status, 'working'); assert.match(logged.mock.calls.at(-1).arguments.join(' '), /ERR_SQLITE_ERROR/); assert.doesNotMatch(JSON.stringify(logged.mock.calls.map((c) => c.arguments)), /secret/);
  // A start with a disk that's still full goes on too.
  s.store.start({ account: s.id, kind: 'picture', model: 'x', cents: 10, usd: 0.05 }, { mostWorking: 9, dailyUsd: 9 }); const still = s.again(); still.resume(); await still.settled(); assert.deepEqual(lost, []);
  full.mock.restore(); const next = s.again(); next.resume(); await next.settled(); assert.equal(s.store.working().length, 0); assert.equal(next.get(s.id, creation.id).status, 'failed'); assert.equal(s.store.balance(s.id), 1000);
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

test('odd input gets a clear no, and never an error on our side', async (t) => {
  const s = setUp(t); t.mock.method(console, 'error', () => {}); const app = createApp({ studio: s.studio, store: s.store, site: join(import.meta.dirname, '..'), folder: s.folder, publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close()); const at = `http://127.0.0.1:${app.address().port}`;
  for (const path of ['/%', '/files/%zz', '/api/%']) assert.equal((await fetch(at + path)).status, 400, path);
  const post = async (path, text) => { const r = await fetch(at + path, { method: 'POST', headers: { Authorization: `Bearer ${s.key}` }, body: text }); return { status: r.status, body: await r.json() }; };
  for (const text of ['{"model":"h3-max-turbo","prompt":"x","seconds":{"toString":1}}', '{"a":[{"valueOf":1}]}']) { const { status, body } = await post('/api/price', text); assert.equal(status, 400); assert.match(body.problem, /didn’t come through/); }
  const call = (name, args) => post('/mcp', JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })); for (const args of [null, [], 'x', 7]) for (const name of ['list_models', 'credit', 'check', 'make_picture', 'fix_picture']) assert.equal((await call(name, args)).status, 200, `${name} ${JSON.stringify(args)}`);
  assert.match((await call('make_picture', null)).body.result.content[0].text, /Say what you want/); assert.equal(s.sent.length, 0);
});

test('a daily limit that isn’t a number becomes the usual one, never no limit', async (t) => {
  const s = setUp(t, { cents: 100_000, dailyUsd: NaN }); const start = (usd, dailyUsd) => s.store.start({ account: s.id, kind: 'picture', model: 'm', cents: 1, usd }, { mostWorking: 99, dailyUsd });
  for (const odd of [NaN, undefined, Infinity]) assert.equal(start(51, odd).why, 'daily', String(odd));
  assert.equal(start(49, NaN).ok, true); assert.equal(start(2, NaN).why, 'daily'); assert.equal(start(1, 0).why, 'daily');
  await assert.rejects(s.studio.make(s.id, { model: 'kling-4', prompt: 'x', seconds: 5, size: '1080p' }), { code: 'daily' });
});

const KEY = '0b9d2c52-6a6f-4a53-9d5e-0f6f3a1b7c11';
const MANGO = { model: 'muse-image-2', prompt: 'a mango' };
const ordersIn = (s) => s.sent.filter((r) => r.method === 'POST').length;

test('the same key makes and charges once, whatever comes with it later', async (t) => {
  const s = setUp(t, { hold: true }); const first = await s.studio.make(s.id, { ...MANGO, key: KEY, cents: 2 });
  assert.equal(first.again, undefined); assert.equal(first.creation.key, KEY);
  // Also while it's working, with other words, another price, a model we don't have or a picture that's gone.
  for (const body of [MANGO, { model: 'flux-3.1-fast', prompt: 'a pear', cents: 999 }, { model: 'nope' }, { ...MANGO, pictures: [KEY] }, {}]) {
    const more = await s.studio.make(s.id, { ...body, key: KEY }); assert.equal(more.again, true); assert.equal(more.creation.id, first.creation.id); assert.equal(more.creation.status, 'working'); assert.equal(more.cents, 998);
  }
  s.state.hold = false; await s.studio.settled(); assert.equal((await s.studio.make(s.id, { ...MANGO, key: KEY })).creation.status, 'done');
  assert.equal(ordersIn(s), 1); assert.equal(s.store.balance(s.id), 998); assert.equal(s.studio.list(s.id)[0].key, KEY);
  // Another key, or none, makes a new one.
  for (const key of [KEY.replace('0', '1'), undefined, undefined]) assert.equal((await s.studio.make(s.id, { ...MANGO, key })).again, undefined);
  await s.studio.settled(); assert.equal(s.studio.list(s.id).length, 4);
});

test('two with the same key at once make one', async (t) => {
  const s = setUp(t); const own = await s.studio.make(s.id, MANGO); await s.studio.settled();
  // The one with a picture of ours has to read it first, so both pass the first look.
  const both = await Promise.all([{ model: 'seedream-5.5', prompt: 'x', pictures: [own.creation.id], key: KEY }, { ...MANGO, key: KEY }, { ...MANGO, key: KEY }].map((body) => s.studio.make(s.id, body)));
  await s.studio.settled(); assert.equal(new Set(both.map((x) => x.creation.id)).size, 1); assert.equal(both.filter((x) => x.again).length, 2); assert.equal(ordersIn(s), 2); assert.equal(s.studio.list(s.id).length, 2);
});

test('a key is answered before anything that can refuse', async (t) => {
  const s = setUp(t, { cents: 2 }); const { creation } = await s.studio.make(s.id, { ...MANGO, key: KEY }); await s.studio.settled(); assert.equal(s.store.balance(s.id), 0);
  const off = createStudio({ store: s.store, fal: null, folder: s.folder }); const more = await off.make(s.id, { ...MANGO, key: KEY }, { fromApp: true }); assert.equal(more.again, true); assert.equal(more.creation.id, creation.id);
  await assert.rejects(off.make(s.id, MANGO), { code: 'off' });
});

test('a failed one and a removed one keep their key', async (t) => {
  const s = setUp(t, { refuse: true }); const { creation } = await s.studio.make(s.id, { ...MANGO, key: KEY }); await s.studio.settled();
  const failed = await s.studio.make(s.id, { ...MANGO, key: KEY }); assert.equal(failed.creation.status, 'failed'); assert.equal(failed.again, true);
  await s.studio.remove(s.id, creation.id); await assert.rejects(s.studio.make(s.id, { ...MANGO, key: KEY }), (error) => error.code === 'gone' && Boolean(error.problem));
  assert.equal(ordersIn(s), 1); assert.equal(s.store.balance(s.id), 1000);
  // Somebody else's key is their own.
  const other = s.store.addAccount('Sam', 100); assert.equal((await s.studio.make(other.id, { ...MANGO, key: KEY })).again, undefined); await s.studio.settled();
});

test('another price than the one shown charges nothing', async (t) => {
  const s = setUp(t);
  for (const cents of [1, 3]) await assert.rejects(s.studio.make(s.id, { ...MANGO, key: KEY, cents }), { code: 'price' });
  for (const bad of [{ key: 7 }, { key: '' }, { key: 'x'.repeat(101) }, { key: 'a b' }, { key: null }, { cents: '2' }, { cents: 1.5 }, { cents: -1 }, { cents: null }]) await assert.rejects(s.studio.make(s.id, { ...MANGO, ...bad }), { code: 'bad' }, JSON.stringify(bad));
  assert.equal(ordersIn(s), 0); assert.equal(s.store.balance(s.id), 1000); assert.deepEqual(s.studio.list(s.id), []);
  assert.equal((await s.studio.make(s.id, { ...MANGO, key: KEY, cents: 2 })).creation.cents, 2); await s.studio.settled();
});

test('a database from before keys gets them, and the version before still works with it', (t) => {
  const path = join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db'); openStore(path).close();
  const old = new DatabaseSync(path); old.exec('drop index creations_by_key; alter table creations drop column key; alter table accounts drop column making_ok_at');
  const add = `insert into creations (id, account, kind, model, cents, plan_cents, usd, created_at) values (?, 'a1', 'picture', 'muse-image-2', 2, 0, 0.01, 7)`;
  old.exec(`insert into accounts (id, name, key_hash, cents, created_at) values ('a1', 'Maya', 'x', 100, 7)`); old.prepare(add).run('c1'); old.close();
  for (const id of ['c2', 'c3']) {
    const store = openStore(path); assert.equal(store.agreedMaking('a1'), false); assert.ok(store.list('a1').every((x) => x.key === null)); store.close();
    // The version before names its columns, so going back to it works.
    const back = new DatabaseSync(path); back.prepare(add).run(id); back.close();
  }
  const store = openStore(path); t.after(() => store.close()); assert.equal(store.list('a1').length, 3);
});

test('the iPhone app needs a yes before anything goes to fal, and the website doesn’t', async (t) => {
  const s = setUp(t); const pass = 'pms_maya'; const id = s.store.signIn('maya@shop.example', pass, Date.now() + 60_000); s.store.topUp(id, 'p1', 100); s.store.signIn('maya@shop.example', 'maya-web', Date.now() + 60_000);
  const app = createApp({ studio: s.studio, store: s.store, site: join(import.meta.dirname, '..'), folder: s.folder, publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close());
  const ask = async (method, path, body, headers = { Authorization: `Bearer ${pass}` }) => { const res = await fetch(`http://127.0.0.1:${app.address().port}${path}`, { method, headers, body: body && JSON.stringify(body) }); return { status: res.status, body: await res.json() }; };
  const agreed = async () => (await ask('GET', '/api/creations')).body.agreed;
  assert.equal(await agreed(), false); const no = await ask('POST', '/api/make', { ...MANGO, key: KEY }); assert.equal(no.status, 403); assert.equal(no.body.code, 'agree'); assert.ok(no.body.problem); assert.equal(s.sent.length, 0);
  // A yes to the chat isn't one to this, and the other way round.
  s.store.agreeAi(id); assert.equal(await agreed(), false); s.store.disagreeAi(id);
  assert.deepEqual(await ask('POST', '/api/make/agree'), { status: 200, body: {} }); assert.equal(await agreed(), true); assert.equal(s.store.agreedAi(id), false);
  const yes = await ask('POST', '/api/make', { ...MANGO, key: KEY, cents: 2 }); assert.equal(yes.status, 200); await s.studio.settled();
  assert.deepEqual(await ask('DELETE', '/api/make/agree'), { status: 200, body: {} }); assert.equal(await agreed(), false); assert.equal((await ask('POST', '/api/make', MANGO)).body.code, 'agree');
  // One that was already started is still told.
  assert.equal((await ask('POST', '/api/make', { ...MANGO, key: KEY })).body.again, true);
  // The website and access keys work as before.
  assert.equal((await ask('POST', '/api/make', MANGO, { Cookie: 'pm_session=maya-web' })).status, 200); assert.equal((await ask('POST', '/api/make', MANGO, { Authorization: `Bearer ${s.key}` })).status, 200); await s.studio.settled();
  const web = { Cookie: 'pm_session=maya-web' }; assert.equal((await ask('POST', '/api/make', { ...MANGO, cents: 9 }, web)).status, 409);
  await ask('DELETE', `/api/creations/${yes.body.creation.id}`); const gone = await ask('POST', '/api/make', { ...MANGO, key: KEY }); assert.equal(gone.status, 410); assert.equal(gone.body.code, 'gone');
  // Only a person who's signed in gives or takes back the yes, so the website can, and an access key can't.
  for (const method of ['POST', 'DELETE']) { s.store.agreeMaking(s.id); assert.equal((await ask(method, '/api/make/agree', undefined, { Authorization: `Bearer ${s.key}` })).status, 403); assert.equal(s.store.agreedMaking(s.id), true); }
  s.store.disagreeMaking(s.id); assert.equal((await ask('POST', '/api/make/agree', undefined, { Authorization: `Bearer ${s.key}` })).status, 403); assert.equal(s.store.agreedMaking(s.id), false);
  assert.equal((await ask('POST', '/api/make/agree', undefined, web)).status, 200); assert.equal(await agreed(), true); assert.equal((await ask('DELETE', '/api/make/agree', undefined, web)).status, 200); assert.equal(await agreed(), false);
  // An AI app can't say yes for the person.
  s.store.addPass({ kind: 'access', account: id, app: 'a', appName: 'ChatGPT', connection: 'c', until: Date.now() + 60_000, pass: 'pma_1' }); assert.equal((await ask('POST', '/api/make/agree', undefined, { Authorization: 'Bearer pma_1' })).status, 403); assert.equal(await agreed(), false);
});

// Whose address each part of fal's list is. A new one has to be added here, and then the privacy page is checked for it.
const COMPANIES = { bytedance: 'ByteDance', google: 'Google', openai: 'OpenAI', ideogram: 'Ideogram', blackforestlabs: 'Black Forest Labs', meta: 'Meta', xai: 'xAI', krea: 'Krea', recraft: 'Recraft', 'fal-ai/recraft': 'Recraft', minimax: 'MiniMax', kling: 'Kling', alibaba: 'Alibaba', pixverse: 'PixVerse', heygen: 'HeyGen', elevenlabs: 'ElevenLabs', bria: 'Bria' };
test('every company that gets words or photos is named', () => {
  const [row] = /<tr><td>fal<\/td>.*?<\/tr>/.exec(readFileSync(join(import.meta.dirname, '../privacy.html'), 'utf8'));
  // The words of the page that comes with the iPhone app.
  const page = readFileSync(join(import.meta.dirname, '../privacy.html'), 'utf8'); if (/iPhone/.test(page)) assert.match(row, /the company that makes the AI model you choose/);
  for (const m of MODELS) {
    const paths = [[], ['https://a/1']].filter((p) => p.length <= m.pictures && (p.length || !m.needs.includes('picture'))).flatMap((pictures) => { const { model, ask } = readAsk(usual(m, { pictures })); return [model.order(ask).path, model.then?.(ask, 'https://a/sound').path].filter(Boolean); });
    const gets = new Set(paths.map((path) => COMPANIES[/^(fal-ai\/)?[^/]+/.exec(path)[0]] ?? assert.fail(`whose is ${path}?`)));
    // The maker shows with the model. Anyone else is in `also`, which the iPhone app's own words are checked against.
    assert.deepEqual([...gets].sort(), [m.maker, ...(m.also ?? [])].sort(), m.id);
    for (const name of m.also?.length && /iPhone/.test(page) ? gets : []) assert.ok(row.includes(name), `the privacy page doesn’t name ${name}`);
  }
  assert.deepEqual(listed().find((m) => m.id === 'avatar-6').also, ['ElevenLabs']); assert.deepEqual(listed().find((m) => m.id === 'cut-out').also, []);
});

test('an AI app can’t bring a key or a price of its own', async (t) => {
  const s = setUp(t); const mcp = createMcp({ studio: s.studio, store: s.store, publicUrl: 'https://p.example' });
  for (let i = 0; i < 2; i++) { const { result } = await mcp(s.id, { id: 1, method: 'tools/call', params: { name: 'make_picture', arguments: { ...MANGO, key: 'mine', cents: 1 } } }); assert.match(result.content[0].text, /^Done: /); }
  assert.deepEqual(s.studio.list(s.id).map((x) => x.key), [null, null]);
});

test('every model for an ad picture is asked for a PNG or JPG, as ad platforms take no others', () => {
  const offered = adPictureModels(); assert.deepEqual(offered, ['seedream-5.5', 'nano-banana-3', 'gpt-image-2.6', 'flux-3.1-fast', 'muse-image-2', 'grok-image-2', 'krea-3']);
  for (const id of offered) { const m = MODELS.find((one) => one.id === id); for (const pictures of m.pictures ? [[], ['https://a/1']] : [[]]) { const { model, ask } = readAsk(usual(m, { pictures })); assert.match(model.order(ask).input.output_format, /^(png|jpeg)$/, id); } }
});

const RUDE = 'a naked woman on a bed';
test('what our rules don’t allow is refused before anything is charged, sent or kept, and the words stay out of sight', async (t) => {
  const s = setUp(t); const said = []; for (const how of ['log', 'error', 'warn', 'info']) t.mock.method(console, how, (...words) => said.push(words.join(' ')));
  for (const body of [{ ...MANGO, prompt: RUDE }, { model: 'eleven-v4', text: RUDE }, { model: 'avatar-6', text: 'Hello', prompt: RUDE, pictures: ['https://x.example/me.png'] }, { model: 'gemini-voice', text: 'Hello', prompt: RUDE }, { model: 'eleven-music', prompt: `A song that goes: ${RUDE}` }, { model: 'eleven-sound', prompt: RUDE }, { model: 'h3-max-turbo', prompt: RUDE }, { model: 'cut-out', prompt: RUDE, pictures: ['https://x.example/a.png'] }]) {
    await assert.rejects(s.studio.make(s.id, { ...body, key: KEY }), (error) => error.code === 'rules' && error.problem === 'We can’t make this one. Our rules don’t allow sexual content. Change the words and try again. If we got this wrong, write to support@punchymango.com.', body.model);
  }
  assert.equal(s.sent.length, 0); assert.equal(s.store.balance(s.id), 1000); assert.deepEqual(s.studio.list(s.id), []); assert.deepEqual(said, []);
  // The key of a refused tap is still free, so the same card can be tried again with other words.
  assert.equal((await s.studio.make(s.id, { ...MANGO, key: KEY })).again, undefined); await s.studio.settled();
});

test('every word that a model gets has been read first', () => {
  for (const m of MODELS) for (const pictures of [[], ['https://a/1']]) {
    if (pictures.length > m.pictures || (!pictures.length && m.needs.includes('picture'))) continue;
    // A field with words that readAsk starts to pass on has to be in what the filter reads.
    const body = Object.fromEntries(['prompt', 'text', 'negative_prompt', 'negativePrompt', 'lyrics', 'style', 'motion', 'script', 'instructions'].map((name) => [name, `words in ${name}`]));
    const { model, ask } = readAsk({ ...body, model: m.id, pictures }); const sent = JSON.stringify([model.order(ask).input, model.then?.(ask, 'https://a/sound').input]);
    for (const [name, words] of Object.entries(body)) if (sent.includes(words)) assert.ok(wordsIn(ask).includes(words), `${m.id} ${name}`);
  }
});

test('an AI app and the website get the same clear sentence', async (t) => {
  const s = setUp(t); const app = createApp({ studio: s.studio, store: s.store, site: join(import.meta.dirname, '..'), folder: s.folder, publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close()); const ask = (path, body) => fetch(`http://127.0.0.1:${app.address().port}${path}`, { method: 'POST', headers: { Authorization: `Bearer ${s.key}` }, body: JSON.stringify(body) });
  const web = await ask('/api/make', { ...MANGO, prompt: RUDE }); const body = await web.json(); assert.equal(web.status, 422); assert.equal(body.code, 'rules'); assert.match(body.problem, /^We can’t make this one\. Our rules/); assert.ok(!JSON.stringify(body).includes('naked'));
  // A price is only a sum, and it's asked for while someone is still typing.
  assert.equal((await ask('/api/price', { ...MANGO, prompt: RUDE })).status, 200);
  const { result } = await (await ask('/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'make_picture', arguments: { prompt: RUDE } } })).json(); assert.equal(result.isError, true); assert.ok(result.content[0].text.startsWith(body.problem)); assert.match(result.content[0].text, /don’t try other words/); assert.ok(!('forAI' in body));
  assert.equal(s.sent.length, 0); assert.equal(s.store.balance(s.id), 1000);
});

test('what fal’s own check stops gives the credit back and says so', async (t) => {
  const policy = [{ loc: ['body', 'prompt'], msg: 'Flagged.', type: 'content_policy_violation', input: 'secret words', categories: ['sexual'] }];
  for (const [how, sorry] of [[{ flagged: [true] }, /safety check/], [{ flagged: [false, true] }, /safety check/], [{ flagged: true }, /safety check/], [{ refuse: true, why: policy }, /safety check/], [{ refuse: true, why: [{ type: 'image_too_large' }] }, /turned this one down/], [{ refuse: true }, /turned this one down/]]) {
    const s = setUp(t, how); const { creation } = await s.studio.make(s.id, { model: 'krea-3', prompt: 'x' }); await s.studio.settled(); const now = s.studio.get(s.id, creation.id);
    assert.equal(now.status, 'failed'); assert.match(now.problem, sorry); assert.ok(!now.problem.includes('secret')); assert.equal(now.refunded, true); assert.equal(s.store.balance(s.id), 1000); assert.equal(readdirSync(s.folder).length, 0);
  }
  for (const flagged of [[false], [], null, undefined]) { const s = setUp(t, { flagged }); const { creation } = await s.studio.make(s.id, { model: 'krea-3', prompt: 'x' }); await s.studio.settled(); assert.equal(s.studio.get(s.id, creation.id).status, 'done'); }
});

// What fal's page for each address says about safety, read 2027-01-01. Null where the page has no setting for it, so nothing is sent there.
// A new address has to be looked up at https://fal.ai/models/<address>/llms.txt and added here.
const CHECKER = { enable_safety_checker: true };
const SAFETY = {
  'bytedance/seedream/v5.5/text-to-image': CHECKER, 'bytedance/seedream/v5.5/edit': CHECKER, 'google/nano-banana-3': { safety_tolerance: '4' }, 'google/nano-banana-3/edit': { safety_tolerance: '4' }, 'openai/gpt-image-2.6/flare/text-to-image': CHECKER, 'openai/gpt-image-2.6/flare/edit': CHECKER,
  'ideogram/v4.6': CHECKER, 'blackforestlabs/flux-3.1/fast/text-to-image': { safety_tolerance: 2 }, 'meta/muse-image-2': null, 'xai/grok-imagine-image/v2.0/text-to-image': CHECKER, 'xai/grok-imagine-image/v2.0/edit': CHECKER, 'krea/v3/text-to-image': CHECKER, 'fal-ai/recraft/v4.1/text-to-vector': CHECKER,
  'minimax/h3-max-turbo/text-to-video': CHECKER, 'minimax/h3-max-turbo/image-to-video': CHECKER, 'bytedance/seedance-2.6/flash/text-to-video': null, 'bytedance/seedance-2.6/flash/image-to-video': null, 'bytedance/seedance-2.6/text-to-video': null, 'bytedance/seedance-2.6/image-to-video': null,
  'kling/v4/text-to-video': null, 'kling/v4/image-to-video': null, 'kling/v4.5-preview/text-to-video': CHECKER, 'kling/v4.5-preview/image-to-video': CHECKER, 'google/gemini-omni-flash/v1.2/text-to-video': null, 'google/gemini-omni-flash/v1.2/image-to-video': null, 'meta/muse-video-2/text-to-video': null, 'meta/muse-video-2/image-to-video': null,
  'alibaba/happy-wan/prime/text-to-video': CHECKER, 'alibaba/happy-wan/prime/image-to-video': CHECKER, 'pixverse/v7/image-to-video': CHECKER, 'elevenlabs/tts/eleven-v4': CHECKER, 'elevenlabs/tts/eleven-v4-turbo': CHECKER, 'heygen/avatar-6/turbo/image-to-video': CHECKER, 'heygen/heygen-voice': CHECKER, 'google/gemini-3.8-flash-tts': CHECKER,
  'google/lyria-3.5': CHECKER, 'elevenlabs/music/v2.5': CHECKER, 'elevenlabs/sound-effects/v3': CHECKER, 'bria/rmbg-3': null, 'bria/upscale/image/exact': null, 'recraft/vectorize/pro': CHECKER,
};
test('fal’s safety setting is on for every model that has one, and never made up', () => {
  const seen = new Set();
  for (const m of MODELS) for (const pictures of [[], ['https://a/1']]) {
    if (pictures.length > m.pictures || (!pictures.length && m.needs.includes('picture'))) continue;
    const { model, ask } = readAsk(usual(m, { pictures }));
    for (const { path, input } of [model.order(ask), model.then?.(ask, 'https://a/sound')].filter(Boolean)) {
      assert.ok(path in SAFETY, `look up ${path}`); seen.add(path); assert.deepEqual(Object.fromEntries(Object.entries(input).filter(([name]) => name.includes('safety'))), SAFETY[path] ?? {}, path);
    }
  }
  assert.deepEqual([...seen].sort(), Object.keys(SAFETY).sort());
});
