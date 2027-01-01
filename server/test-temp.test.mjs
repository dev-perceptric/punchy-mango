import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const ROOT = join(import.meta.dirname, '..'); const COMMAND = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).scripts.test;

for (const stopped of [false, true]) test(`a test run leaves nothing in the temp folder, also when ${stopped ? 'it’s stopped halfway' : 'a test fails'}`, { timeout: 30_000 }, async () => {
  const [temp, tests] = ['temp-', 'tests-'].map((name) => mkdtempSync(join(tmpdir(), name))); const file = join(tests, 'bad.test.mjs'); const sign = join(tests, 'began');
  writeFileSync(file, `import { mkdtempSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { test } from 'node:test';
test('bad', async () => { const folder = mkdtempSync(join(tmpdir(), 'punchy-')); writeFileSync(join(folder, 'p.db'), 'x'); writeFileSync('${sign}', folder); ${stopped ? 'await new Promise((on) => { setTimeout(on, 20_000); });' : ''} throw new Error('no'); });`);
  // The same command as `npm test`, for this one file. Without these two it runs as it would from a terminal.
  const { NODE_TEST_CONTEXT: _, PUNCHY_TEST_TEMP: __, ...env } = process.env; const [, ...args] = COMMAND.replace('"server/*.test.mjs"', file).split(' ');
  const run = spawn(process.execPath, args, { cwd: ROOT, env: { ...env, TMPDIR: temp }, stdio: 'ignore' }); const ended = new Promise((done) => { run.on('exit', done); });
  if (stopped) { while (!existsSync(sign)) await new Promise((on) => { setTimeout(on, 50); }); run.kill('SIGINT'); }
  assert.notEqual(await ended, 0); assert.ok(readFileSync(sign, 'utf8').startsWith(temp)); assert.deepEqual(readdirSync(temp), []);
});
