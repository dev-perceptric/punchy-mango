// `npm test` loads this first. Everything the tests put in the temp folder goes into one folder of its own, and that's removed at the end,
// also when a test fails. Each test file runs in a process of its own, which gets the folder from the first one.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

if (!process.env.PUNCHY_TEST_TEMP) {
  const folder = mkdtempSync(join(tmpdir(), 'punchy-test-')); process.env.TMPDIR = folder; process.env.PUNCHY_TEST_TEMP = folder;
  process.on('exit', () => rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }));
  // Stopping it halfway, such as with Ctrl+C, cleans up too.
  for (const [signal, code] of [['SIGINT', 130], ['SIGTERM', 143], ['SIGHUP', 129]]) process.on(signal, () => process.exit(code));
}
