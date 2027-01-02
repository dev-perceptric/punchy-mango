import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { openStore } from './store.mjs';

// What the owner runs when someone reports something the AI made.
const setUp = (t) => {
  const folder = mkdtempSync(join(tmpdir(), 'punchy-')); const store = openStore(join(folder, 'punchy.db')); t.after(() => store.close());
  const { id } = store.addAccount('maya@shop.example', 500); store.agreeAi(id);
  const find = (...args) => new Promise((done) => { execFile(process.execPath, [join(import.meta.dirname, 'find.mjs'), ...args], { env: { ...process.env, DATA_DIR: folder } }, (error, out, wrong) => done({ code: error?.code ?? 0, out, wrong })); });
  const card = { type: 'make', key: 'card-key', model: 'seedream-5.5', ask: { prompt: 'A red bottle\u001b[2J' }, cents: 8 };
  const opened = store.startTurn({ account: id, key: 'k1', chat: null, model: 'claude-sonnet-5-6', asked: 'Secret question', pay: false }, { dailyUsd: 50, mostSize: 1000 });
  store.finishTurn(opened.id, { messages: [], shown: [{ type: 'text', text: 'Secret answer' }, card], usd: 0, size: 1 });
  const make = (key) => store.start({ account: id, key, kind: 'picture', model: 'seedream-5.5', cents: 8, usd: 0.05 }, { mostWorking: 6, dailyUsd: 50 }).id;
  return { folder, store, id, turn: opened.id, chat: opened.chat, make, find };
};

test('a reported answer is found with its account, date and model, and its words only when asked', async (t) => {
  const s = setUp(t); const { code, out } = await s.find(s.turn); assert.equal(code, 0);
  for (const part of [s.turn, s.id, new Date().toISOString().slice(0, 10), 'claude-sonnet-5-6']) assert.ok(out.includes(part), part);
  assert.doesNotMatch(out, /Secret|red bottle|maya@|card-key/);
  const all = await s.find(s.turn, '--words'); assert.match(all.out, /Secret question/); assert.match(all.out, /Secret answer/); assert.match(all.out, /A red bottle/); assert.ok(!all.out.includes('\u001b'), 'nothing in it can steer the terminal');
  s.store.removeChat(s.id, s.chat); const gone = await s.find(s.turn, '--words'); assert.ok(gone.out.includes(s.id)); assert.match(gone.out, /words are gone/);
});

test('a reported picture is found too, with the words of its card when there was one', async (t) => {
  const s = setUp(t); const [typed, fromCard] = [s.make('other'), s.make('card-key')];
  const { out } = await s.find(fromCard); for (const part of [fromCard, s.id, new Date().toISOString().slice(0, 10), 'seedream-5.5', 'picture']) assert.ok(out.includes(part), part); assert.doesNotMatch(out, /red bottle|maya@/);
  assert.match((await s.find(fromCard, '--words')).out, /A red bottle/); assert.match((await s.find(typed, '--words')).out, /never kept/);
});

test('it changes nothing, also while the server runs, and says so when there’s nothing', async (t) => {
  const s = setUp(t); const bytes = () => readdirSync(s.folder).filter((name) => !name.endsWith('-shm')).map((name) => [name, readFileSync(join(s.folder, name)).toString('base64')]); const before = bytes();
  await s.find(s.turn, '--words'); assert.deepEqual(bytes(), before);
  const none = await s.find('00000000-0000-4000-8000-000000000000'); assert.equal(none.code, 1); assert.match(none.wrong, /Nothing/);
  for (const args of [[], ['x', 'y'], [s.turn, '--nope']]) { const wrong = await s.find(...args); assert.equal(wrong.code, 1); assert.match(wrong.wrong, /^Use: /); }
});
