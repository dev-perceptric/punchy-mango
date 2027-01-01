// Apple cuts off or refuses what's too long, so this counts the App Store texts before someone pastes them.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { PRODUCTS } from './apple.mjs';
import { PLANS } from './plans.mjs';

const FOLDER = join(import.meta.dirname, '..', 'plans', 'app-store');
const PACKS = { 1000: 'Small', 2500: 'Medium', 5000: 'Large' };
const LIMITS = {
  'listing.md': {
    Name: [30, 'characters'], Subtitle: [30, 'characters'], 'Promotional text': [170, 'characters'], Description: [4000, 'characters'],
    Keywords: [100, 'bytes'], 'What\'s New': [4000, 'characters'], 'Subscription group name': [30, 'characters'],
  },
  'review-notes.md': { Notes: [4000, 'bytes'] },
};
const sizeOf = (text, unit) => (unit === 'bytes' ? Buffer.byteLength(text) : [...text].length);
// The first box under a heading, before the next one.
const boxIn = (page, name) => page.split(/^#{2,3} /m).find((part) => part.startsWith(`${name} (`))?.match(/^```text\n([\s\S]*?)\n```$/m)?.[1];
const read = (file) => readFileSync(join(FOLDER, file), 'utf8');

for (const [file, fields] of Object.entries(LIMITS)) for (const [name, [most, unit]] of Object.entries(fields)) {
  test(`${file}: ${name} fits in ${most} ${unit}`, () => {
    const text = boxIn(read(file), name); assert.ok(text?.trim(), `There's no box under "${name}".`);
    const size = sizeOf(text, unit); assert.ok(size <= most, `${name} has ${size} ${unit}, and Apple takes ${most}.`);
  });
}

test('keywords are long enough, and none is there twice or in the name', () => {
  const page = read('listing.md'); const words = boxIn(page, 'Keywords').split(',');
  const taken = `${boxIn(page, 'Name')} ${boxIn(page, 'Subtitle')}`.toLowerCase().split(' ');
  assert.equal(new Set(words).size, words.length);
  for (const word of words) { assert.ok(word.length > 2 && word === word.trim(), word); assert.ok(!taken.includes(word), word); }
});

test('every product is listed once, fits, and says what its plan gives', () => {
  const rows = [...read('listing.md').matchAll(/^\| `(com\.punchymango\.[\w.]+)` \|(.+)\|$/gm)].map(([, id, rest]) => [id, rest.split('|').map((cell) => cell.trim())]);
  assert.deepEqual(rows.map(([id]) => id).sort(), Object.keys(PRODUCTS).sort());
  for (const [id, [, , name, about]] of rows) {
    assert.ok(name.length >= 2 && sizeOf(name, 'characters') <= 30, `${id}: ${name}`); assert.ok(about && sizeOf(about, 'characters') <= 45, `${id}: ${about}`);
    const { plan, cents } = PRODUCTS[id];
    if (plan) assert.equal(about, `${PLANS[plan].adAccounts} ad accounts and ${PLANS[plan].messages.toLocaleString('en-US')} messages a month`);
    else assert.equal(name, `${PACKS[cents]} AI credit`);
    assert.ok(!name.includes('$'), `${id}: Apple doesn't want prices in names.`);
  }
});
