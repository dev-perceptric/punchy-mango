import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createApp } from './app.mjs';
import { checkLegal, undated } from './legal.mjs';

const SITE = join(import.meta.dirname, '..'); const PAGES = ['terms', 'privacy', 'refunds'];
const setUp = async (t) => {
  const app = createApp({ store: {}, studio: {}, site: SITE, folder: tmpdir(), publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close());
  return async (path, method = 'GET') => { const r = await fetch(`http://127.0.0.1:${app.address().port}${path}`, { method }); return { status: r.status, head: r.headers, text: await r.text() }; };
};
const words = (html) => /<main>([\s\S]*)<\/main>/.exec(html)[1].replace(/<[^>]+>/g, '');
// Everything in a page that could lead out of the app to buy something. Only tags for text are fine, and only links to the legal pages
// with ?app, to email and to other companies.
const TEXT = ['main', 'section', 'div', 'h1', 'h2', 'h3', 'p', 'ul', 'ol', 'li', 'b', 'strong', 'em', 'br', 'table', 'thead', 'tbody', 'tr', 'th', 'td'];
const GOOD = /^(?:\/(?:terms|privacy|refunds)\?app(?:#[\w-]+)?|mailto:[^\s"?]+|https:\/\/[a-z0-9.-]+(?:\/[^\s"]*)?)$/;
const waysOut = (html) => [...html.slice(html.search(/<body/i)).matchAll(/<([a-z][^\s>\/]*)([^>]*)>/gi)].filter(([, tag, rest]) => {
  const name = tag.toLowerCase(); if (['body', ...TEXT].includes(name)) return /\s(?:on\w+|href|style)\s*=/i.test(rest);
  const to = /^ href="([^"]*)"$/.exec(rest)?.[1]; return name !== 'a' || !GOOD.test(to ?? '') || /^https:\/\/(?:[^/]*\.)?(?:punchymango|stripe)\.com(?:\/|$)/.test(to);
}).map(([tag]) => tag);

// The pages that tell about the iPhone app go live on their own start date. Until they're here, the tests of what they say wait.
const WAITS = !/iPhone/.test(readFileSync(join(SITE, 'privacy.html'), 'utf8')) && 'The pages about the iPhone app aren’t here yet.';

test('in the app, the legal pages have the same words without the menu and the footer', async (t) => {
  const open = await setUp(t);
  for (const page of PAGES) for (const query of ['?app', '?app=1']) {
    const { status, head, text } = await open(`/${page}${query}`); const normal = readFileSync(join(SITE, `${page}.html`), 'utf8');
    assert.equal(status, 200); assert.equal(words(text), words(normal)); assert.doesNotMatch(text, /<(?:header|nav|footer|script)/i); assert.match(text, /<meta name="viewport"/);
    assert.match(head.get('content-type'), /^text\/html/); assert.equal(head.get('x-frame-options'), 'DENY'); assert.equal(head.get('content-security-policy'), `frame-ancestors 'none'`); assert.equal(head.get('x-content-type-options'), 'nosniff'); assert.equal(head.get('cache-control'), 'no-cache');
  }
});

test('in the app, the legal pages only link to each other, to email and to other companies', async (t) => {
  const open = await setUp(t);
  const pages = {}; for (const page of PAGES) { pages[page] = (await open(`/${page}?app`)).text; assert.deepEqual(waysOut(pages[page]), [], page); }
  assert.match(pages.terms, /<a href="\/refunds\?app">/); if (!WAITS) assert.match(pages.privacy, /<a href="https:\/\/docs\.expo\.dev\/push-notifications\/faq\/">/);
});

test('a later edit that leads out of the app is caught', () => {
  const page = (part) => `<html><head><link rel="canonical" href="https://punchymango.com/terms"></head><body>\n<main><p>${part}</p></main>\n</body></html>`;
  for (const fine of ['Words', '<a href="/refunds?app">a</a>', '<a href="/refunds?app#ask">a</a>', '<a href="mailto:support@punchymango.com">a</a>', '<a href="https://www.anthropic.com/legal">a</a>']) assert.deepEqual(waysOut(page(fine)), [], fine);
  for (const bad of ['<A HREF="/#pricing">a</A>', '<a HREF="/account">a</a>', "<a href='/account'>a</a>", '<a href=/account>a</a>', '<a class="x" href="/account">a</a>', '<a href="/refunds">a</a>', '<a href="https://punchymango.com">a</a>', '<a href="https://www.punchymango.com/terms">a</a>', '<a href="https://docs.punchymango.com/account/plans">a</a>', '<a href="https://PunchyMango.com/">a</a>', '<a href="//punchymango.com/">a</a>', '<a href="http://punchymango.com/">a</a>', '<a href="https://buy.stripe.com/x">a</a>', '<form action="/start"></form>', '<BUTTON>Buy</BUTTON>', '<button type="button">Buy</button>', '<input type="submit">', '<iframe src="/"></iframe>', '<script src="/x.js"></script>', '<p onclick="x()">a</p>', '<HEADER class="top">a</HEADER>', '<svg><a href="/">a</a></svg>']) assert.notDeepEqual(waysOut(page(bad)), [], bad);
});

test('the website’s own legal pages stay as they are, and only these three have a view for the app', async (t) => {
  const open = await setUp(t);
  for (const page of PAGES) { assert.equal((await open(`/${page}`)).text, readFileSync(join(SITE, `${page}.html`), 'utf8')); const head = await open(`/${page}?app`, 'HEAD'); assert.equal(head.status, 200); assert.equal(head.text, ''); }
  assert.equal((await open('/account?app')).text, readFileSync(join(SITE, 'account.html'), 'utf8'));
});

const shown = (page) => readFileSync(join(SITE, `${page}.html`), 'utf8');
const doc = (name) => readFileSync(join(SITE, 'docs', 'account', `${name}.mdx`), 'utf8');

const DRAFT = 'From [start date]';
test('the three pages start on the same day, which is a real one or the placeholder', { skip: WAITS }, () => {
  const days = new Set(PAGES.map((page) => /<p class="when">([^<]*)<\/p>/.exec(shown(page))?.[1])); assert.equal(days.size, 1);
  const [day] = days; if (day !== DRAFT) assert.deepEqual(undated(shown), []);
});

const folderOf = (t) => {
  const site = mkdtempSync(join(tmpdir(), 'legal-')); t.after(() => rmSync(site, { recursive: true }));
  return { site, write: (day, pages = PAGES) => { for (const page of pages) writeFileSync(join(site, `${page}.html`), `<main>\n<h1>A</h1>\n<p class="when">${day}</p>`); } };
};
const LIVE = 'https://p.example'; const NOW = Date.UTC(2027, 0, 20);

test('pages without a real date can’t go live, and the message says where to look', (t) => {
  const { site, write } = folderOf(t);
  for (const day of [DRAFT, 'From soon', 'From January 2027', 'From February 31, 2027', 'From January 0, 2027', 'From February 29, 2027', 'From [start date] February 3, 2027', '']) { write(day); assert.throws(() => checkLegal(site, LIVE, NOW), /privacy\.html, line 3/, day); }
  write('From February 3, 2027'); assert.equal(checkLegal(site, LIVE, NOW), null); write('From February 29, 2028', ['terms', 'privacy', 'refunds']); assert.doesNotThrow(() => checkLegal(site, LIVE, NOW));
  write('From February 3, 2027'); write(DRAFT, ['refunds']); assert.throws(() => checkLegal(site, LIVE, NOW), (e) => /refunds\.html, line 3/.test(e.message) && !/terms\.html/.test(e.message));
});

test('three different dates can’t go live either', (t) => {
  const { site, write } = folderOf(t); write('From February 3, 2027'); write('From February 4, 2027', ['terms']);
  assert.throws(() => checkLegal(site, LIVE, NOW), /terms\.html, line 3: “From February 4, 2027”/); assert.equal(checkLegal(site, 'http://localhost:8787', NOW), null);
});

test('the first pages, which started a day apart, can stay live until new ones come', (t) => {
  const { site, write } = folderOf(t); write('From December 28, 2026'); write('From December 29, 2026', ['privacy']); assert.equal(checkLegal(site, LIVE, NOW), null);
  write('From February 3, 2027', ['privacy']); assert.throws(() => checkLegal(site, LIVE, NOW), /same day/);
});

test('a draft only opens on your own computer or network', (t) => {
  const { site, write } = folderOf(t); write(DRAFT);
  for (const url of ['http://punchymango.com', 'HTTPS://punchymango.com', ' https://punchymango.com', 'https://punchymango.com', '', 'punchymango.com', 'http://localhost.punchymango.com', 'http://10.punchymango.com', 'http://127.0.0.1.punchymango.com', 'http://8.8.8.8', 'http://172.32.0.1', 'http://[2001:db8::1]', 'https://notlocal']) assert.throws(() => checkLegal(site, url, NOW), /no real start date/, url);
  for (const url of ['http://localhost:8787', 'https://localhost', 'http://127.0.0.1:1', 'http://10.0.0.4:8787', 'http://192.168.1.20:8787', 'http://172.16.0.1', 'http://172.31.255.1', 'http://[::1]:8787', 'http://[fd12::1]', 'http://mayas-mac.local:8787']) assert.equal(checkLegal(site, url, NOW), null, url);
});

test('a real date that looks odd starts, with a line for the log', (t) => {
  const { site, write } = folderOf(t);
  for (const day of ['From January 1, 2020', 'From March 3, 2099']) { write(day); assert.match(checkLegal(site, LIVE, NOW), new RegExp(day.slice(5))); }
});

test('the server itself doesn’t start with a draft on a public address', (t) => {
  if (!undated(shown).length) return t.skip('The pages have a date.');
  const data = mkdtempSync(join(tmpdir(), 'legal-')); t.after(() => rmSync(data, { recursive: true }));
  const { status, stderr } = spawnSync(process.execPath, [join(SITE, 'server', 'index.mjs')], { env: { PATH: process.env.PATH, PUBLIC_URL: 'https://p.example', PORT: '0', DATA_DIR: join(data, 'new') }, encoding: 'utf8', timeout: 20_000 });
  assert.equal(status, 1); assert.match(stderr, /didn’t start.*privacy\.html/); assert.equal(existsSync(join(data, 'new')), false);
});

test('no page or help page says that the iPhone app still has to come', () => {
  for (const text of [...PAGES.map((page) => words(shown(page))), ...['billing', 'plans', 'safety-and-privacy'].map(doc)]) assert.doesNotMatch(text, /(?:isn|’|')t out yet|not out yet|making an iPhone app|once you can use it/);
});

test('what’s bought through Apple is cancelled and refunded at Apple, on every page that talks about paying', { skip: WAITS }, () => {
  for (const text of [shown('terms'), shown('refunds'), doc('billing')]) assert.match(text, /https:\/\/apps\.apple\.com\/account\/subscriptions/);
  for (const text of [shown('refunds'), doc('billing')]) assert.match(text, /https:\/\/reportaproblem\.apple\.com\//);
  for (const text of [shown('privacy'), shown('terms'), shown('refunds'), doc('safety-and-privacy')].map((html) => html.replace(/<[^>]+>|\*\*/g, ''))) assert.match(text, /until you cancel it/);
});

// The app's pages and these say the same. The button only exists in the app: a delete button on the website needs new words here.
test('deleting an account is where the pages say it is, and they name what stays', { skip: WAITS }, () => {
  const row = 'Delete account'; assert.match(readFileSync(join(SITE, 'app/src/app/(account)/account.tsx'), 'utf8'), new RegExp(`title="${row}"`));
  for (const page of ['privacy', 'terms']) assert.match(words(shown(page)), new RegExp(`Account (?:in the iPhone App )?and tap “${row}”, or email|Account and tap “${row}”\\.`));
  assert.match(doc('safety-and-privacy'), /tap \*\*Delete account\*\*/); assert.doesNotMatch(readFileSync(join(SITE, 'account.html'), 'utf8'), /account\/delete/);
  const stays = /<h2 id="delete">[^<]*<\/h2>([\s\S]*?)<h2/.exec(shown('privacy'))[1];
  for (const part of ['Payments and refunds', 'after 30 days if that is sooner', 'also after a refund', 'opened a payment page or “Card and bills”', 'may remain there for some time', 'for one more day', 'we do not call these numbers anonymous', 'Stripe has your email address and your Account number', 'some are deleted after 30 days and others after 90', 'no end date']) assert.ok(stays.replace(/<[^>]+>/g, '').includes(part), part);
});

// Numbers and facts that live in the code. Change the page together with them.
test('the privacy page says what the code keeps', { skip: WAITS }, () => {
  const page = words(shown('privacy')); const make = readFileSync(join(SITE, 'app/src/make.ts'), 'utf8'); const entry = readFileSync(join(SITE, 'server/entry.mjs'), 'utf8');
  const most = /MOST_SAID = (\d+)/.exec(make)[1]; const long = /words\.trim\(\)\.slice\(0, (\d+)\)/.exec(make)[1];
  assert.ok(page.includes(`the last ${most} items you made on this phone, up to ${long} characters of each`)); assert.ok(page.includes(`does not use it for ${/REFRESH_MS = (\d+) \* DAY_MS/.exec(entry)[1]} days`)); assert.ok(page.includes(`are valid for ${/CODE_MS = (\d+) \* MINUTE_MS/.exec(entry)[1]} minutes`));
  assert.match(readFileSync(join(SITE, 'server/index.mjs'), 'utf8'), /store\.tidyCodes\(\), 60 \* 60_000/); for (const name of ['ElevenLabs', 'HeyGen']) assert.match(shown('privacy'), new RegExp(`<a href="https://[^"]+">${name}</a>`));
});

test('the privacy page says where the words on a picture card in the chat are kept, and when they’re sent', { skip: WAITS }, () => {
  const page = words(shown('privacy'));
  for (const told of ['The words on a picture card are kept with that Chat', 'Nothing is made until you tap the card', 'only after you have given the separate permission', 'The words on its picture cards are deleted with it', 'whether each one was made, failed or was deleted', 'The picture itself is not sent', 'any picture cards, with their words and the outcome of each one']) assert.ok(page.includes(told), told);
  // Each promise that we don't save words names the studio, Create and AI apps, and says right away that the chat is different.
  const promises = [...page.matchAll(/(?:does not save the words|The words you send to make Content)/g)]; assert.equal(promises.length, 2);
  for (const { index } of promises) { const near = page.slice(index, index + 620); assert.match(near, /in the studio, on the Create screen or through an AI App/); assert.match(near, /picture card/); }
});

test('what the summary of the privacy policy promises also stands in the policy itself', { skip: WAITS }, () => {
  const [, summary, rest] = /<section class="short">([\s\S]*?)<\/section>([\s\S]*)/.exec(shown('privacy')).map((html) => html.replace(/<[^>]+>/g, ''));
  for (const told of ['We keep only the Personal Data that we need to operate the Service', 'We do not sell Personal Data, show you advertisements or use tracking tools', 'We do not train AI with your advertising data, your Chats or the Content you make']) { assert.ok(summary.includes(told), told); assert.ok(rest.includes(told), told); }
});

test('the pages say who sees a new campaign before the yes, and that nothing is made then', { skip: WAITS }, () => {
  assert.match(readFileSync(join(SITE, 'server/ads.mjs'), 'utf8'), /home\.platform === 'google' \|\| \(nameOf\(home\.platform\) === 'Meta' && !video\)\) await zernio\.post\(`\$\{path\}\/validations`/);
  for (const page of ['privacy', 'terms']) for (const told of ['to Google, or to Meta if it contains no video', 'we also search for them on the Ad Platform', 'Nothing is created, and no change is made in an Ad Account']) assert.ok(words(shown(page)).includes(told), `${page}: ${told}`);
});

test('the pages say what a suspension means, and that words are checked and not kept', { skip: WAITS }, () => {
  const terms = words(shown('terms')); const privacy = words(shown('privacy'));
  for (const told of ['Active advertisements continue to run', 'Each Subscription continues to renew until it is canceled', 'If you disagree with a suspension, write to support@punchymango.com', 'extremely violent content, content that encourages self-harm']) assert.ok(terms.includes(told), told);
  for (const told of ['the date on which the suspension began', 'Until the suspension ends or your Account is deleted', 'you cannot sign in, so please request deletion by email', 'the check does not keep them', 'We do not check the photos you add']) assert.ok(privacy.includes(told), told);
});

test('the pages say when credit comes back, how long an IP address counts and what stays of an ended session', { skip: WAITS }, () => {
  const store = readFileSync(join(SITE, 'server/store.mjs'), 'utf8'); const entry = readFileSync(join(SITE, 'server/entry.mjs'), 'utf8'); const privacy = words(shown('privacy'));
  assert.match(store, /if \(row\.plan_cents > 0 && !ended\) move\(row\.account, 'plan_refund'/);
  for (const page of ['terms', 'refunds']) for (const told of ['is not returned if the month for which it was included, or the Subscription, has ended by then', 'Credit you bought is always returned']) assert.ok(words(shown(page)).includes(told), `${page}: ${told}`);
  assert.match(entry, /\[`day:\$\{from\}`, PLACE_DAY, DAY_MS\]/); assert.ok(privacy.includes('for each IP address, over a period of up to one day')); assert.ok(privacy.includes('held only in the memory of our server')); assert.ok(privacy.includes('An entry is deleted within about one hour after that period ends'));
  assert.match(store, /create table if not exists stopped \(hash text primary key, account text not null references accounts, until integer not null\)/); assert.ok(privacy.includes('a hashed (scrambled) number of the session and the date on which it would have expired')); assert.ok(privacy.includes('or within about one hour after the session would have expired'));
  const index = readFileSync(join(SITE, 'server/index.mjs'), 'utf8'); for (const round of ['tidyCounters', '() => store.tidyStopped()']) assert.ok(index.includes(`${round}, 60 * 60_000)`), round);
  for (const page of PAGES) assert.doesNotMatch(words(shown(page)), /\bMake (?:screen|tab)|in Make\b/);
});

test('every section that the legal pages point to is there', { skip: WAITS }, () => {
  for (const page of PAGES) {
    const html = shown(page); const there = new Set([...html.matchAll(/<h2 id="[\w-]+">(\d+)\. |<b class="n">(\d+\.\d+)<\/b>/g)].map(([, section, part]) => section ?? part));
    const named = [...words(html).matchAll(/Section (\d+(?:\.\d+)?)/g)].map(([, at]) => at); assert.ok(named.length); for (const at of named) assert.ok(there.has(at), `${page} has no Section ${at}`);
  }
});

// The pages share their header by copying it, so each of them has to have the lines that let it grow.
test('the header goes on a second line on small phones, and a heading someone jumps to isn’t under it', () => {
  for (const page of [...PAGES, 'studio', 'ads', 'account']) {
    const text = readFileSync(join(SITE, `${page}.html`), 'utf8'); assert.match(text, /@media\(max-width:480px\)\{[^\n]*header\{height:auto;min-height:64px;flex-wrap:wrap;[^\n]*nav\{flex-wrap:wrap\}/, page);
    if (PAGES.includes(page)) assert.match(text, /\nh2\{[^}]*scroll-margin-top:100px/, page);
  }
});
