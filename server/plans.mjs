// What each plan gives. Prices are in dollars, `year` is the price of one month when paid yearly, credit is in cents.
// `tasks` is null when there is no limit. The homepage shows the same numbers, and a test checks that they match.
export const PLANS = {
  free: { name: 'Free', month: 0, year: 0, adAccounts: 1, extra: null, tasks: 15, credit: 0, messages: 30 },
  plus: { name: 'Plus', month: 29, year: 24, adAccounts: 3, extra: 10, tasks: null, credit: 500, messages: 150 },
  pro: { name: 'Pro', month: 99, year: 82, adAccounts: 10, extra: 10, tasks: null, credit: 2000, messages: 500 },
  agency: { name: 'Agency', month: 199, year: 165, adAccounts: 25, extra: 5, tasks: null, credit: 4000, messages: 1000 },
};
// What one more chat message costs, in credit, on a paid plan that has used its month's messages.
export const EXTRA_MESSAGE = 10;
// Given once on the Free plan, after the first ad account is connected.
export const WELCOME = 100;

const DAY_MS = 24 * 60 * 60_000;
// A Free account nobody has used for this long gets its ad logins disconnected, because each one costs us money.
export const QUIET_MS = 14 * DAY_MS;
// Once an ad account has been worked on, it keeps its place in the plan at least this long.
export const STAYS_MS = 7 * DAY_MS;

// The same day `n` months later, or the last day of that month when it's shorter.
export const addMonths = (from, n) => {
  const d = new Date(from); const day = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n);
  d.setUTCDate(Math.min(day, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()));
  return d.getTime();
};
// Until when a time from Apple is paid, in our months. Apple's can be an hour or a few days longer, and that can't bring one more month of credit.
export const paidTo = (from, ends) => Math.min(ends, addMonths(from, Math.max(1, Math.round((ends - from) / (30.44 * DAY_MS)))));
// Which month of a plan it is now, counted from the day it began, and when the next one starts.
export const monthOf = (from, now) => {
  const a = new Date(from); const b = new Date(now);
  let n = Math.max(0, (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth());
  if (n > 0 && addMonths(from, n) > now) n -= 1;
  return { n, next: addMonths(from, n + 1) };
};
