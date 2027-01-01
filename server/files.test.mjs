import assert from 'node:assert/strict';
import fs, { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { get } from 'node:http';
import { syncBuiltinESMExports } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createApp } from './app.mjs';

const SIZE = 20 * 1024 * 1024;
// Remembers every file the server opens. `before` runs right before that.
const setUp = async (t) => {
  const site = mkdtempSync(join(tmpdir(), 'punchy-files-')); mkdirSync(join(site, 'media')); const path = join(site, 'media', 'a.mp4'); writeFileSync(path, Buffer.alloc(SIZE, 1));
  const real = fs.createReadStream; const s = { opened: [], before: () => {} };
  fs.createReadStream = (...given) => { s.before(); const file = real(...given); s.opened.push(file); return file; }; syncBuiltinESMExports();
  const app = createApp({ studio: {}, store: {}, site, folder: site, publicUrl: 'http://localhost' }); await new Promise((up) => { app.listen(0, '127.0.0.1', up); });
  t.after(() => { fs.createReadStream = real; syncBuiltinESMExports(); app.closeAllConnections(); app.close(); rmSync(site, { recursive: true }); });
  return Object.assign(s, { path, url: `http://127.0.0.1:${app.address().port}/media/a.mp4` });
};
const settled = async (is) => { for (let i = 0; i < 100 && !is(); i += 1) await new Promise((on) => { setTimeout(on, 20); }); return is(); };

for (const headers of [{}, { Range: 'bytes=5-' }]) test(`a file is closed when the visitor leaves halfway${headers.Range ? ', also for a part of it' : ''}`, async (t) => {
  const s = await setUp(t);
  for (let i = 0; i < 5; i += 1) await new Promise((on) => { const asked = get(s.url, { headers }, (res) => { res.once('data', () => { asked.destroy(); on(); }); res.on('error', () => {}); }); asked.on('error', () => {}); });
  assert.equal(s.opened.length, 5); assert.ok(await settled(() => s.opened.every((file) => file.closed)), 'some files are still open');
});

for (const headers of [{}, { Range: 'bytes=5-' }]) test(`the server goes on when a file disappears just before it’s sent${headers.Range ? ', also for a part of it' : ''}`, async (t) => {
  const s = await setUp(t); s.before = () => rmSync(s.path);
  await assert.rejects(fetch(s.url, { headers }).then((r) => r.arrayBuffer())); s.before = () => {};
  assert.equal((await fetch(s.url)).status, 404); writeFileSync(s.path, 'back'); assert.equal(await (await fetch(s.url)).text(), 'back');
});

test('whole files and parts come through complete', async (t) => {
  const s = await setUp(t); const all = await fetch(s.url); assert.equal(all.status, 200); assert.equal((await all.arrayBuffer()).byteLength, SIZE);
  const part = await fetch(s.url, { headers: { Range: 'bytes=10-19' } }); assert.equal(part.status, 206); assert.equal((await part.arrayBuffer()).byteLength, 10);
  assert.ok(await settled(() => s.opened.every((file) => file.closed)));
});
