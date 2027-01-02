// The legal pages say when they start. The owner picks that day before the iPhone app goes to Apple. Until it's filled in, they're drafts
// and only open on someone's own computer or network.
import { readFileSync } from 'node:fs';
import { BlockList, isIP } from 'node:net';
import { join } from 'node:path';

const PAGES = ['terms', 'privacy', 'refunds'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// The first pages are from December 2026, and nobody plans a year ahead.
const FIRST = Date.UTC(2026, 11, 1); const TOGETHER = Date.UTC(2027, 0, 1); const YEAR_MS = 365 * 24 * 60 * 60_000;

const PRIVATE = new BlockList();
for (const [net, bits] of [['127.0.0.0', 8], ['10.0.0.0', 8], ['172.16.0.0', 12], ['192.168.0.0', 16]]) PRIVATE.addSubnet(net, bits, 'ipv4');
PRIVATE.addAddress('::1', 'ipv6'); PRIVATE.addSubnet('fc00::', 7, 'ipv6');
// An address that can't be read counts as a public one.
export const isHere = (address) => {
  if (!URL.canParse(address)) return false;
  const host = new URL(address).hostname.replace(/^\[|\]$/g, ''); const kind = isIP(host);
  return kind ? PRIVATE.check(host, `ipv${kind}`) : host === 'localhost' || host.endsWith('.local');
};

// The line with the date, its number, and the day in it as a time, or null when there's no such day.
const whenOf = (html) => {
  const found = /<p class="when">([^<]*)<\/p>/.exec(html); const words = found?.[1] ?? '';
  const [, month, day, year] = /^From ([A-Z][a-z]+) (\d{1,2}), (\d{4})$/.exec(words) ?? []; const at = new Date(Date.UTC(Number(year), MONTHS.indexOf(month), Number(day)));
  const isReal = MONTHS.includes(month) && at.getUTCDate() === Number(day) && at.getUTCMonth() === MONTHS.indexOf(month);
  return { words, line: html.slice(0, found?.index ?? 0).split('\n').length, at: isReal ? at.getTime() : null };
};

// The pages without a real date. `read` gives the text of a page.
export const undated = (read) => PAGES.filter((page) => whenOf(read(page)).at === null);

// Throws on a public address while a page has no real date, or another one than the other pages. Otherwise it answers null, or words for
// the log when the date is real but odd.
export const checkLegal = (site, publicUrl, now = Date.now()) => {
  if (isHere(publicUrl)) return null;
  const pages = PAGES.map((page) => ({ page, ...whenOf(readFileSync(join(site, `${page}.html`), 'utf8')) }));
  const where = (list) => list.map(({ page, line, words }) => `${page}.html, line ${line}: “${words}”`).join('; ');
  const left = pages.filter(({ at }) => at === null);
  if (left.length) throw new Error(`There’s no real start date in ${where(left)}. Write one such as “From February 3, 2027”, the same in all three legal pages. For a test, use a PUBLIC_URL on your own computer or network.`);
  // The first ones started on December 28 and 29, 2026, and later ones start together.
  if (new Set(pages.map(({ at }) => at)).size > 1 && pages.some(({ at }) => at >= TOGETHER)) throw new Error(`The legal pages don’t start on the same day: ${where(pages)}.`);
  const [{ at, words }] = pages;
  return at < FIRST || at > now + YEAR_MS ? `The legal pages say “${words}”. Is that the right day?` : null;
};
