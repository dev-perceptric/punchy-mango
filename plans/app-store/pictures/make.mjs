// Makes the App Store pictures from the app's own screens, with made-up data. How to run it is in README.md.
// It uses no real account and no outside service: the app talks to the small server in this file.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

import { centsFor, MODELS } from '../../../server/models.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));
// Another folder to save in, to look first.
const OUT = process.env.OUT ?? HERE;
const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const PORT = Number(process.env.PORT ?? 8231);
const SERVER = `http://localhost:${PORT}`;

// In store order. The headlines are here. `numbers` adds “Example numbers”, and `isWhole` is a screen without tabs.
const PICTURES = [
  { name: '1-home', headline: ['Ask about your ads', 'in plain words'], numbers: true, take: home },
  { name: '2-your-yes', headline: ['You approve each', 'change first'], numbers: true, take: yes, isWhole: true },
  { name: '3-ads', headline: ['See how your ads', 'are doing'], numbers: true, take: ads },
  { name: '4-create', headline: ['Create pictures', 'for your next ad'], numbers: true, take: create },
  { name: '5-problems', headline: ['Find out when', 'an ad needs fixing'], numbers: true, take: problems },
];
// Apple's sizes are three times these.
const SIZES = [{ width: 440, height: 956 }, { width: 402, height: 874 }];
const SCALE = 3;
// The room an iPhone keeps for the clock, and the web version's own tab bar. The iPhone draws another one, so the picture ends above it.
const CLOCK = 62;
const TABS = 84;

// The made-up shop, Sunny. The same numbers come back in every picture: $412 and 38 results, of which “Taco night” has $231 and 27.
const NOW = new Date('2027-01-12T09:41:00-05:00').getTime();
const MINUTE = 60_000;
const META = 'Sunny (Meta)';
const GOOGLE = 'Sunny (Google)';
// What was spent each day, which adds up to $412. Today isn't over yet, so it's lower.
const DAILY = [52.3, 61.8, 58.4, 70.2, 66.9, 77.8, 24.6].map((spend, i) => ({ date: `2027-01-${String(6 + i).padStart(2, '0')}`, spend }));
const SPENT = Math.round(DAILY.reduce((sum, { spend }) => sum + spend, 0) * 100) / 100;
const CHANGES = [
  { id: 'budget', text: 'Meta: Change the daily budget of “Taco night” from $35.00 to $40.00', status: 'waiting', problem: null, costs: true, at: NOW - 4 * MINUTE },
];
const turn = (id, asked, text, changes) => ({ id, asked, shown: [{ type: 'text', text }, ...(changes ? [{ type: 'changes', changes }] : [])], status: 'done', problem: null, at: NOW - 4 * MINUTE });
const CHATS = {
  yes: { title: 'Can I spend more on Taco night?', turns: [turn('t1', 'Can I spend more on Taco night?', 'Yes. **Taco night** spent $231 in the last 7 days and got 27 results, at $8.56 each.\n\nIt goes from $35.00 to $40.00 a day. Your daily limit for this ad account is $100.00.\n\nNothing changes in your ads before you approve\u00a0it.', CHANGES)] },
};
// Pictures of Sunny's sauce that are on our website too.
const PHOTOS = ['ad-2.jpg', 'ad-3.jpg', 'ad-1.jpg', 'splash-video.jpg'];
const made = (n) => ({ id: `00000000-0000-4000-8000-00000000000${n}`, key: null, kind: 'picture', model: 'seedream-5.5', status: 'done', cents: 8, refunded: false, problem: null, file: `/files/${String(n).padStart(36, '0')}.jpg`, mime: 'image/jpeg', at: NOW - (n + 1) * 1440 * MINUTE });
const LOGINS = { metaads: 'Meta', googleads: 'Google' };

// The app shows two moments: with a change that waits and no problems, and after that change, with problems from a later check.
let isLater = false;
const LAST_CHECK = NOW - 29 * MINUTE;
const ALERTS = [
  { adAccount: 'g', name: GOOGLE, key: 'link', title: 'Broken link', text: '', at: LAST_CHECK },
  { adAccount: 'm', name: META, key: 'ad', title: 'Ad turned down', text: '', at: LAST_CHECK },
  { adAccount: 'm', name: META, key: 'card', title: 'Card declined', text: '', at: LAST_CHECK },
];

const answers = {
  '/api/app/about': () => ({ oldest: '1.0.0', make: true, buy: true }),
  '/api/account': () => ({ id: '1', email: 'hello@sunny.example', plan: { id: 'pro', name: 'Pro' }, biller: 'apple' }),
  '/api/ads': () => ({
    platforms: Object.entries(LOGINS).map(([id, name]) => ({ id, name, also: null, logins: [{ id: `login-${id}`, name: 'Sunny', ok: true }] })),
    adAccounts: [{ id: 'm', platform: 'Meta', name: META, used: true, currency: 'USD' }, { id: 'g', platform: 'Google', name: GOOGLE, used: true, currency: 'USD' }],
    plan: { adAccounts: 10 }, asleep: false, dailyLimit: 100,
  }),
  '/api/today': () => ({
    days: 7, totals: [{ currency: 'USD', spend: SPENT, results: 38, daily: DAILY }], missing: [], checkedAt: NOW - 6 * MINUTE, unchecked: false,
    waiting: isLater ? 0 : CHANGES.length, alerts: isLater ? ALERTS : [], watchedAt: isLater ? LAST_CHECK : LAST_CHECK - 360 * MINUTE,
  }),
  '/api/changes': () => ({ changes: isLater ? [] : CHANGES }),
  '/api/chats': () => ({ agreed: true, chats: Object.entries(CHATS).map(([id, { title }]) => ({ id, title, at: NOW - 4 * MINUTE })) }),
  '/api/studio': () => ({ models: MODELS.map(({ usd, order, also = [], ...model }) => ({ ...model, also, cents: 1 })) }),
  '/api/creations': () => ({ agreed: true, cents: 1840, creations: PHOTOS.map((_, i) => made(i)) }),
  // The real price, from the server's own list.
  '/api/price': (ask) => ({ cents: centsFor(MODELS.find(({ id }) => id === ask.model).usd({ ...ask, pictures: ask.pictures ?? [] })) }),
};

// The screens. Each one stops where the picture is taken.
async function home(page) {
  await page.goto(SERVER);
  await page.getByText('1 change needs your yes').waitFor();
  await page.getByText('Help me launch a campaign').waitFor();
}
async function ads(page) {
  await page.goto(`${SERVER}/ads`);
  await page.getByTestId('days-line').waitFor();
  await page.getByText('This can spend money.').waitFor();
  await page.getByText('No problems found.').waitFor();
}
async function yes(page) {
  await openChat(page, 'yes');
  await page.getByTestId('turn').getByRole('button', { name: /^Approve: / }).waitFor();
}
async function create(page) {
  await page.goto(`${SERVER}/create`);
  await page.getByLabel('What should it show?').fill('Our mango hot sauce on a picnic table, with tacos and warm summer light');
  await page.getByRole('button', { name: /^Create for/ }).waitFor();
  await page.waitForFunction((count) => [...document.images].filter((one) => one.complete && one.naturalWidth >= 600).length === count, PHOTOS.length);
}
async function problems(page) {
  isLater = true;
  await page.goto(`${SERVER}/ads`);
  await page.getByText('Last checked for problems').waitFor();
}
async function openChat(page, id) {
  await page.addInitScript((text) => localStorage.setItem('draft:open chat', JSON.stringify({ owner: 'x', text })), id);
  await page.goto(`${SERVER}/chat`);
}

const TYPES = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
function serve(web) {
  const sendFile = (res, file) => { res.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream'); res.end(readFileSync(file)); };
  return createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, SERVER).pathname));
    const photo = /^\/files\/0*(\d)\.jpg$/.exec(path);
    if (photo) return sendFile(res, join(ROOT, 'media', PHOTOS[photo[1]]));
    if (path.startsWith('/api/')) {
      let sent = '';
      for await (const part of req) sent += part;
      const id = path.replace('/api/chats/', '');
      const answer = CHATS[id] ? { id, ...CHATS[id] } : answers[path]?.(sent ? JSON.parse(sent) : {});
      if (!answer) console.error('The app asked for something that isn’t made up here:', path);
      res.writeHead(answer ? 200 : 404, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(answer ?? {}));
    }
    const file = join(web, path);
    return sendFile(res, existsSync(file) && statSync(file).isFile() ? file : join(web, 'index.html'));
  });
}

/** The app's screen, without the clock and the tab bar. */
async function takeScreen(browser, { width, height }, { take, isWhole }) {
  // A screen without tabs has its field where the picture ends.
  const shown = height - CLOCK - TABS;
  const context = await browser.newContext({ viewport: { width, height: isWhole ? shown : shown + TABS }, deviceScaleFactor: SCALE, locale: 'en-US', timezoneId: 'America/New_York', colorScheme: 'light', reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.on('pageerror', (error) => { throw error; });
  await page.clock.setFixedTime(NOW);
  await page.addInitScript(() => {
    for (const [key, value] of [['installed', '1'], ['owner', 'x'], ['make is on', '1'], ['alerts asked', '1']]) localStorage.setItem(key, value);
    sessionStorage.setItem('web-look-pass', 'pms_look');
  });
  await take(page);
  // A browser on another computer doesn't have the iPhone's own letters, and Inter is close. This is a name it asks for.
  await page.addStyleTag({ content: `@font-face{font-family:"Segoe UI";src:url(${file('fonts/inter-latin-wght-normal.woff2', 'font/woff2')});font-weight:100 900}` });
  // What only a browser shows.
  await page.addStyleTag({ content: '*{outline:none!important;caret-color:transparent!important;scrollbar-width:none!important}textarea{resize:none!important;field-sizing:content}' });
  await page.evaluate(() => document.activeElement?.blur());
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  const shot = await page.screenshot({ clip: { x: 0, y: 0, width, height: shown } });
  await context.close();
  return shot;
}

const file = (path, type) => `data:${type};base64,${readFileSync(join(ROOT, path)).toString('base64')}`;
function layout({ width, height }, { headline, numbers }, shot) {
  const top = Math.round(height * 0.187);
  const scale = (height - top - 8) / (height - TABS);
  return `<!doctype html><html lang="en"><meta charset="utf-8"><style>
@font-face{font-family:Commissioner;src:url(${file('fonts/commissioner-latin-wght-normal.woff2', 'font/woff2')});font-weight:100 900}
@font-face{font-family:Hanken;src:url(${file('fonts/hanken-grotesk-latin-wght-normal.woff2', 'font/woff2')});font-weight:100 900}
@font-face{font-family:Inter;src:url(${file('fonts/inter-latin-wght-normal.woff2', 'font/woff2')});font-weight:100 900}
*{box-sizing:border-box;margin:0}
body{position:relative;width:${width}px;height:${height}px;overflow:hidden;background:#ffc414;color:#130f0c;text-align:center}
.words{height:${top}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:15px;padding-top:16px}
h1{font:600 ${width * 0.101}px/1.04 Commissioner;letter-spacing:-.045em}
.note{font:500 14.5px/1 Hanken}
.phone{position:absolute;left:50%;top:${top}px;width:${width * scale + 16}px;height:${height}px;margin-left:-${(width * scale + 16) / 2}px;padding:8px;background:#130f0c;border-radius:${52 * scale + 8}px}
.screen{height:100%;overflow:hidden;background:#fff;border-radius:${52 * scale}px}
.screen>div{width:${width}px;zoom:${scale}}
.clock{height:${CLOCK}px;padding:21px 34px 0 52px;display:flex;justify-content:space-between;align-items:flex-start;font:600 17px/22px Inter}
.clock svg{height:13px;margin-top:5px;overflow:visible}
img{display:block;width:${width}px}
</style><div class="words"><h1>${headline.join('<br>')}</h1>${numbers ? '<p class="note">Example numbers</p>' : ''}</div>
<div class="phone"><div class="screen"><div><div class="clock"><span>9:41</span><svg viewBox="0 0 54 13" fill="#130f0c"><rect y="8" width="3.4" height="5" rx="1"/><rect x="5" y="5.5" width="3.4" height="7.5" rx="1"/><rect x="10" y="3" width="3.4" height="10" rx="1"/><rect x="15" width="3.4" height="13" rx="1"/><rect x="26.5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="#130f0c" opacity=".45"/><rect x="28.5" y="2.5" width="19" height="8" rx="2"/><path d="M51 4.5v4c1-.3 1.7-1.1 1.7-2s-.7-1.7-1.7-2z" opacity=".45"/></svg></div><img src="data:image/png;base64,${shot.toString('base64')}"></div></div></div></html>`;
}

const { chromium } = createRequire(import.meta.url)('playwright');
let web = process.argv[2];
const isOurs = !web;
if (isOurs) {
  web = mkdtempSync(join(tmpdir(), 'punchy-pictures-'));
  const { status } = spawnSync('npx', ['expo', 'export', '-p', 'web', '--clear', '--output-dir', web], { cwd: join(ROOT, 'app'), stdio: 'inherit', env: { ...process.env, PUNCHY_SERVER: SERVER, EXPO_NO_TELEMETRY: '1' } });
  if (status) process.exit(status);
}
const server = serve(web);
await new Promise((ready, fail) => { server.once('error', fail); server.listen(PORT, '127.0.0.1', ready); });
const browser = await chromium.launch();
try {
  for (const size of SIZES) {
    for (const picture of PICTURES) {
      isLater = false;
      const shot = await takeScreen(browser, size, picture);
      const page = await browser.newPage({ viewport: size, deviceScaleFactor: SCALE });
      await page.setContent(layout(size, picture, shot));
      await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((one) => one.decode())]));
      const path = join(OUT, `${picture.name}-${size.width * SCALE}x${size.height * SCALE}.png`);
      await page.screenshot({ path });
      await page.close();
      console.log(path);
    }
  }
} finally {
  await browser.close();
  server.close();
  if (isOurs) rmSync(web, { recursive: true, force: true });
}
