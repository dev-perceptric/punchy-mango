// Amounts, counts and times in words. In English (US), like everything the server writes.
const US = 'en-US';
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** By the currency's own rules, without cents when there are none. With `isShort` false those show too, as in $50.00. One without a sign of its own comes after the amount. */
export function money(amount: number, currency: string, isShort = Number.isInteger(amount)) {
  const options = isShort ? { minimumFractionDigits: 0, maximumFractionDigits: 0 } : {};
  try {
    const words = new Intl.NumberFormat(US, { style: 'currency', currency, ...options }).format(amount);
    return words.includes(currency) ? `${words.replace(currency, '').trim()} ${currency}` : words;
  } catch {
    return `${amount.toLocaleString(US, { maximumFractionDigits: 2 })} ${currency}`;
  }
}

export const count = (amount: number) => amount.toLocaleString(US, { maximumFractionDigits: 1 });
export const many = (n: number, what: string) => `${count(n)} ${what}${n === 1 ? '' : 's'}`;
/** “Meta, TikTok and Google” */
export const listed = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names.join(''));

export function ago(at: number, now = Date.now()) {
  const past = now - at;
  const [n, unit] = past >= DAY ? [past / DAY, 'day'] : past >= HOUR ? [past / HOUR, 'hour'] : [past / MINUTE, 'minute'];
  return n < 1 ? 'just now' : `${many(Math.floor(n), unit)} ago`;
}

/** Credit, which is always in dollars. */
export const credit = (cents: number) => money(cents / 100, 'USD', false);
/** “February 1” */
export const day = (at: number) => new Date(at).toLocaleDateString(US, { month: 'long', day: 'numeric' });

/** “at 8:12 AM”, “yesterday at 8:12 AM” or “on December 28 at 8:12 AM”, in the phone's own time zone. */
export function when(at: number, now = Date.now()) {
  const date = new Date(at);
  const today = new Date(now);
  // A space that keeps the time on one line.
  const time = `at ${date.toLocaleTimeString(US, { hour: 'numeric', minute: '2-digit' }).replace(/\s/g, '\u00a0')}`;
  const isSameDay = (day: Date) => day.toDateString() === date.toDateString();
  if (isSameDay(today)) return time;
  if (isSameDay(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1))) return `yesterday ${time}`;
  return `on ${day(at)} ${time}`;
}
