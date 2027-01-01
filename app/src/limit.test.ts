import { amountIn, perDay, raises } from './limit';

test.each([
  ['50', 50], [' 50 ', 50], ['$50.5', 50.5], ['50,5', 50.5], ['50.25', 50.25], ['1,000', 1000], ['1 000', 1000], ['100,000', 100_000], ['1,000.50', 1000.5], ['1.000,50', 1000.5], ['0', 0], ['.5', 0.5], ['50 €', 50], ['50,25 €', 50.25], ['50.', 50], ['50,', 50], ['1,000.', 1000], ['٥٠', 50], ['٥٠٫٢٥', 50.25], ['١٬٠٠٠', 1000], ['۵۰', 50], ['-5', -5], ['100001', 100_001],
])('“%s” is an amount', (typed, amount) => expect(amountIn(typed)).toBe(amount));

// A point before three numbers is a thousand in one country and a fraction in another, so nobody guesses.
test.each(['', ' ', 'fifty', '1.000', '5.5.5', '1,00,0', '1e3', '12.345', '--5', '.', ',', '€', '5 € 5'])('“%s” isn’t', (typed) => expect(amountIn(typed)).toBeNull());

test('the limit counts in each ad account’s own currency', () => {
  expect(perDay(50, ['USD'])).toBe('$50.00');
  expect(perDay(50, ['EUR', 'EUR'])).toBe('€50.00');
  expect(perDay(5000, ['JPY'])).toBe('¥5,000');
  expect(perDay(50, ['XYZ'])).toBe('50.00 XYZ');
  // One number for all of them, so no sign would be right.
  expect(perDay(1050, ['USD', 'EUR'])).toBe('1,050.00');
  // Nobody knows the currency before anything is connected.
  expect(perDay(50, [])).toBe('50.00');
  // For an ad account that doesn't say, as the server does.
  expect(perDay(50, [null])).toBe('$50.00');
});

test('only a higher limit is raising it, and so is one that’s compared with nothing', () => {
  expect([raises(60, 50), raises(50, 50), raises(40, 50), raises(10, undefined)]).toEqual([true, false, false, true]);
});
