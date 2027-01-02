import { execFileSync } from 'node:child_process';
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const src = join(__dirname, '../src');
const webOnly = globSync('**/*.web.{ts,tsx}', { cwd: src }).map((file) => join(src, file));
const leadTo = (platform: string): string[] =>
  JSON.parse(execFileSync(process.execPath, [join(__dirname, 'resolve.cjs'), platform, ...webOnly.map((file) => file.replace(/\.web\.tsx?$/, ''))], { encoding: 'utf8' }));

test('files for the browser, such as its stand-in for secure storage, never go into an iPhone build', () => {
  expect(webOnly).toContain(join(src, 'pass.web.ts'));
  expect(leadTo('web')).toEqual(webOnly);
  expect(leadTo('ios')).toEqual(webOnly.map((file) => file.replace('.web.', '.')));
  // Naming such a file in full is the only other way in.
  const all = globSync('**/*.{ts,tsx}', { cwd: src });
  expect(all.filter((file) => /['"][^'"]+\.web(\.tsx?)?['"]/.test(readFileSync(join(src, file), 'utf8')))).toEqual([]);
});
