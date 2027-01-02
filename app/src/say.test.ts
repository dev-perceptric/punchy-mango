import { ago, count, listed, money, when } from './say';

describe('E21: amounts follow the currency’s own rules', () => {
  test.each([
    [1132, 'USD', '$1,132'], [18.557, 'USD', '$18.56'], [0, 'USD', '$0'], [1131.6, 'EUR', '€1,131.60'],
    [3000, 'JPY', '¥3,000'], [3000.4, 'JPY', '¥3,000'], [120, 'XYZ', '120 XYZ'], [1200.5, 'XYZ', '1,200.50 XYZ'], [120, 'not a currency', '120 not a currency'],
  ])('%d %s', (amount, currency, words) => expect(money(amount, currency)).toBe(words));
});

test('E22: parts of a result have one decimal at most', () => {
  expect([12.5, 12.449, 61, 1234].map(count)).toEqual(['12.5', '12.4', '61', '1,234']);
});

test('names in a row', () => {
  expect([['Meta'], ['Meta', 'TikTok'], ['Meta', 'TikTok', 'Google']].map(listed)).toEqual(['Meta', 'Meta and TikTok', 'Meta, TikTok and Google']);
});

test('how long ago and at what time', () => {
  const now = new Date(2027, 0, 1, 9, 0).getTime();
  const MINUTE = 60_000;
  expect([0, 1, 59, 60, 23 * 60, 24 * 60, 49 * 60].map((m) => ago(now - m * MINUTE, now))).toEqual(['just now', '1 minute ago', '59 minutes ago', '1 hour ago', '23 hours ago', '1 day ago', '2 days ago']);
  expect(when(new Date(2027, 0, 1, 8, 12).getTime(), now)).toBe('at 8:12\u00a0AM');
  expect(when(new Date(2026, 11, 31, 20, 5).getTime(), now)).toBe('yesterday at 8:05\u00a0PM');
  expect(when(new Date(2026, 11, 28, 8, 12).getTime(), now)).toBe('on December 28 at 8:12\u00a0AM');
});
