// Starts the real server in a process of its own, with settings that are missing or wrong, and reads what it says.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { generateKeyPairSync } from 'node:crypto';
import { cpSync, existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const folder = () => mkdtempSync(join(tmpdir(), 'punchy-start-'));
const freePort = async () => { const spare = createServer(); await new Promise((up) => { spare.listen(0, '127.0.0.1', up); }); const { port } = spare.address(); await new Promise((done) => { spare.close(done); }); return port; };
// Waits until it's on or has stopped. `code` is null while it's on.
const start = async (t, settings = {}, from = import.meta.dirname) => {
  const port = await freePort(); const server = spawn(process.execPath, [join(from, 'index.mjs')], { env: { PATH: process.env.PATH, PORT: String(port), DATA_DIR: folder(), ...settings } }); t.after(() => server.kill());
  let said = ''; const code = await new Promise((done) => { for (const out of [server.stdout, server.stderr]) out.on('data', (part) => { said += part; if (said.includes('Punchy Mango is on')) done(null); }); server.on('close', done); });
  return { code, said: () => said, at: `http://127.0.0.1:${port}` };
};
const lines = (said, about) => said().split('\n').filter((line) => about.test(line));
// One line that says what's wrong, and no stack of an error.
const refuses = ({ code, said }, why) => { assert.equal(code, 1, said()); assert.equal(lines(said, /The server didn’t start\./).length, 1, said()); assert.match(said(), why); assert.doesNotMatch(said(), /\n\s+at |Node\.js v|Punchy Mango is on/); };

test('without the packages the server starts, and only the chat and buying in the app are off', async (t) => {
  // A copy of the server in a place without any packages.
  const site = folder(); cpSync(import.meta.dirname, join(site, 'server'), { recursive: true, filter: (path) => !path.endsWith('.test.mjs') });
  const key = generateKeyPairSync('ec', { namedCurve: 'P-256' }).privateKey.export({ type: 'pkcs8', format: 'pem' });
  const s = await start(t, { ANTHROPIC_API_KEY: 'secret-ai', ZERNIO_API_KEY: 'test', APPLE_ISSUER_ID: 'i', APPLE_KEY_ID: 'k', APPLE_PRIVATE_KEY: key, APPLE_APP_ID: '123' }, join(site, 'server')); assert.equal(s.code, null, s.said());
  assert.match(s.said(), /The chat is off.*Run npm ci/); assert.match(s.said(), /Buying in the iPhone app is off.*Run npm ci/); assert.equal(lines(s.said, /npm ci/).length, 2); assert.doesNotMatch(s.said(), /Set ANTHROPIC_API_KEY|secret-ai/);
  const about = await (await fetch(`${s.at}/api/app/about`)).json(); assert.equal(about.chat, false); assert.equal(about.buy, false); assert.equal(about.ads, true);
  // Apple sends its news again after any answer but a 200, so nothing is lost until it's on again.
  const news = await fetch(`${s.at}/apple`, { method: 'POST', body: '{"signedPayload":"x"}' }); assert.equal(news.status, 503); assert.ok((await news.json()).problem);
});

test('another error in our own code still stops the start', async (t) => {
  const site = folder(); cpSync(import.meta.dirname, join(site, 'server'), { recursive: true, filter: (path) => !path.endsWith('.test.mjs') }); writeFileSync(join(site, 'server', 'ai.mjs'), `import './gone.mjs';`);
  const s = await start(t, { ANTHROPIC_API_KEY: 'test', ZERNIO_API_KEY: 'test' }, join(site, 'server')); assert.equal(s.code, 1); assert.match(s.said(), /gone\.mjs/); assert.doesNotMatch(s.said(), /npm ci/);
});

test('a folder for the data that can’t be used stops the start with one clear line', async (t) => {
  const taken = join(folder(), 'taken'); writeFileSync(taken, 'x'); for (const data of [taken, join(taken, 'data')]) refuses(await start(t, { DATA_DIR: data }), /DATA_DIR.*taken/);
  const broken = folder(); writeFileSync(join(broken, 'punchy.db'), 'this is no database, but it is long enough to be read as one'.repeat(20)); refuses(await start(t, { DATA_DIR: broken }), /DATA_DIR.*not a database/);
  const files = folder(); writeFileSync(join(files, 'files'), 'x'); refuses(await start(t, { DATA_DIR: files }), /DATA_DIR/);
});

test('a wrong address or port stops the start with one clear line', async (t) => {
  refuses(await start(t, { HOST: '203.0.113.7' }), /HOST.*203\.0\.113\.7/); for (const port of ['lots', '99999']) refuses(await start(t, { PORT: port }), /PORT/);
  const other = createServer(); await new Promise((up) => { other.listen(0, '127.0.0.1', up); }); t.after(() => other.close()); refuses(await start(t, { PORT: String(other.address().port) }), /PORT.*in use/);
});

test('PUBLIC_URL needs its https://', async (t) => {
  for (const address of ['punchymango.com', 'localhost:8787', 'ftp://p.example']) { const data = join(folder(), 'new'); refuses(await start(t, { PUBLIC_URL: address, DATA_DIR: data }), /PUBLIC_URL.*https:\/\//); assert.equal(existsSync(data), false); }
  // This one works, so it only gets a line. As long as the legal pages are drafts, those stop it.
  const open = await start(t, { PUBLIC_URL: 'http://192.0.2.7.example' }); assert.equal(lines(open.said, /PUBLIC_URL.*https:\/\//).length, 1); if (open.code !== null) refuses(open, /start date/);
  for (const address of ['http://localhost:8787', 'http://192.168.1.5:8787']) { const s = await start(t, { PUBLIC_URL: address }); assert.equal(s.code, null, s.said()); assert.doesNotMatch(s.said(), /PUBLIC_URL/); }
});

test('half of the reviewer’s settings, and numbers that are none, each get one line with what happens now', async (t) => {
  const s = await start(t, { REVIEW_EMAIL: 'r@shop.example', WATCH_HOURS: 'often', CHAT_DAILY_USD: '$20', ZERNIO_API_KEY: 'test', ANTHROPIC_API_KEY: 'test' }); assert.equal(s.code, null, s.said());
  assert.equal(lines(s.said, /REVIEW_CODE/).length, 1); assert.deepEqual(lines(s.said, /WATCH_HOURS/), ['WATCH_HOURS isn’t a number from 0 up, so it’s 6 now.']); assert.deepEqual(lines(s.said, /CHAT_DAILY_USD/), ['CHAT_DAILY_USD isn’t a number from 0 up, so it’s 50 now.']); assert.doesNotMatch(s.said(), /shop\.example|\$20/);
  const code = await start(t, { REVIEW_CODE: '482913', WATCH_HOURS: '-1' }); assert.equal(lines(code.said, /REVIEW_EMAIL/).length, 1); assert.match(code.said(), /WATCH_HOURS isn’t/); assert.doesNotMatch(code.said(), /482913/);
  const fine = await start(t, { WATCH_HOURS: '0', CHAT_DAILY_USD: '', DAILY_LIMIT_USD: '12.5' }); assert.doesNotMatch(fine.said(), /isn’t a number|REVIEW_/);
});
