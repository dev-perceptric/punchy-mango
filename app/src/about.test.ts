import { isOlder } from './about';

test.each([
  ['1.0.0', '1.0.1', true], ['1.9.0', '1.10.0', true], ['1.0', '1.0.1', true], ['1.2.3', '2', true],
  ['1.0.0', '1.0.0', false], ['1.0', '1.0.0', false], ['2.0.0', '1.9.9', false],
  // Something we can't read never blocks the app.
  ['1.0.0', undefined, false], ['1.0.0', 'soon', false], [undefined, '9.0.0', false],
])('%s is older than %s: %s', (mine, oldest, older) => {
  expect(isOlder(mine, oldest)).toBe(older);
});
