import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { WORDMARK } from './Wordmark';

const root = join(__dirname, '../../..');

test('the name is drawn as on the website', () => {
  expect(WORDMARK).toBe(readFileSync(join(root, 'logo/wordmark.svg'), 'utf8').trim());
});

test.each(['ad-2.jpg', 'ad-3.jpg', 'ad-4.jpg'])('%s is the website’s own picture', (name) => {
  expect(readFileSync(join(root, 'app/assets', name)).equals(readFileSync(join(root, 'media', name)))).toBe(true);
});
