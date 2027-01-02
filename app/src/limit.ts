import { money } from './say';

// The daily limit is one number that counts in each ad account, in that ad account's own currency, as on the website.
export const MOST = 100_000;

const sortsOf = (currencies: (string | null | undefined)[]) => [...new Set(currencies.map((currency) => currency || 'USD'))];
/** An amount with its sign, or without one when it counts in several currencies or nobody knows which. */
export function perDay(amount: number, currencies: (string | null | undefined)[]) {
  const [one, ...more] = sortsOf(currencies);
  return !one || more.length ? amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : money(amount, one, false);
}
/** The currencies, when there's more than one. */
export const severalOf = (currencies: (string | null | undefined)[]) => (sortsOf(currencies).length > 1 ? sortsOf(currencies) : []);

// The numerals of an Arabic and a Persian keypad start here.
const ZEROS = [0x0660, 0x06f0];
const plainDigit = (digit: string) => String(digit.charCodeAt(0) - ZEROS.findLast((zero) => zero <= digit.charCodeAt(0))!);

/** What someone typed as a number, or null when it isn't clear. A keypad has a comma or a point, depending on the country. */
export function amountIn(typed: string) {
  const plain = typed
    // Spaces, and the marks that only say which way to read.
    .replace(/[\s\u200e\u200f\u061c]/g, '').replace(/^\p{Sc}|\p{Sc}$/u, '')
    .replace(/[\u0660-\u0669\u06f0-\u06f9]/g, plainDigit).replace(/\u066b/g, '.').replace(/\u066c/g, ',');
  if (/^-?(\d+|\d{1,3}(,\d{3})+)?(\.\d{0,2})?$/.test(plain) && /\d/.test(plain)) return Number(plain.replace(/,/g, ''));
  if (/^-?(\d+|\d{1,3}(\.\d{3})+)?,\d{0,2}$/.test(plain) && /\d/.test(plain)) return Number(plain.replace(/\./g, '').replace(',', '.'));
  return null;
}

/** When nobody knows what it is now, any limit could be a higher one. */
export const raises = (amount: number, now: number | undefined) => now === undefined || amount > now;
