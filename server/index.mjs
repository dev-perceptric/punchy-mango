// Starts everything. Settings: FAL_KEY switches on the studio, PORT, HOST, DATA_DIR, PUBLIC_URL, MARKUP, DAILY_LIMIT_USD.
// ZERNIO_API_KEY switches on the ad accounts, STRIPE_SECRET_KEY paying. ANTHROPIC_API_KEY switches on the chat, which needs the ad accounts,
// and CHAT_DAILY_USD is the most it may cost in a day. APP_OLDEST is the oldest version of the iPhone app that still works.
// APPLE_ISSUER_ID, APPLE_KEY_ID, APPLE_PRIVATE_KEY and APPLE_APP_ID switch on buying in the iPhone app. Purchases from Apple's test shop
// only count for the emails in APPLE_TESTERS and for REVIEW_EMAIL.
// REVIEW_EMAIL and REVIEW_CODE together let Apple's reviewer sign in with a fixed code. Remove both after the review.
// EXPO_ACCESS_TOKEN proves to Expo that a notification is from us, once its dashboard asks for that.
// WATCH_HOURS is how often everyone's ads are checked for problems, and 0 switches that off.
// CLARITIA_API_KEY opens sign-up, and CLARITIA_WEBHOOK_SECRET hears about bounces. Without them MAIL_PASSWORD does it (with MAIL_USER and MAIL_HOST).
import { accessSync, constants, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createAds } from './ads.mjs';
import { createApp } from './app.mjs';
import { createApple, openApple, testersIn } from './apple.mjs';
import { createBilling } from './billing.mjs';
import { createChat } from './chat.mjs';
import { createClaritia, createReports } from './claritia.mjs';
import { createEntry, reviewOf, tidyCounters } from './entry.mjs';
import { createFal } from './fal.mjs';
import { createGoodbye } from './goodbye.mjs';
import { checkLegal, isHere } from './legal.mjs';
import { createMail } from './mail.mjs';
import { createMcp } from './mcp.mjs';
import { MARKUP } from './models.mjs';
import { createPush } from './push.mjs';
import { openStore } from './store.mjs';
import { createStripe } from './stripe.mjs';
import { createStudio } from './studio.mjs';
import { createWatch } from './watch.mjs';
import { createZernio } from './zernio.mjs';

const { FAL_KEY, ZERNIO_API_KEY, STRIPE_SECRET_KEY, APPLE_ISSUER_ID, APPLE_KEY_ID, APPLE_PRIVATE_KEY, APPLE_APP_ID, APPLE_TESTERS, REVIEW_EMAIL, REVIEW_CODE, ANTHROPIC_API_KEY, APP_OLDEST, EXPO_ACCESS_TOKEN, CLARITIA_API_KEY, CLARITIA_WEBHOOK_SECRET, CLARITIA_URL, MAIL_PASSWORD, MAIL_USER = 'login@punchymango.com', MAIL_HOST = 'smtp.purelymail.com', PORT = '8787', HOST = '127.0.0.1' } = process.env;
const stop = (why) => { console.error(`The server didn’t start. ${why}`); process.exit(1); };
// A number from 0 up. Anything else becomes the usual one, and the log says so without showing what was there.
const numberFrom = (name, usual) => {
  const text = process.env[name]?.trim(); if (!text) return usual;
  const value = Number(text); if (Number.isFinite(value) && value >= 0) return value;
  console.error(`${name} isn’t a number from 0 up, so it’s ${usual} now.`); return usual;
};
// A package that isn't installed only switches off what needs it. Any other error still stops the start.
const unlessMissing = async (what, work) => {
  try { return await work(); } catch (error) {
    if (error.code !== 'ERR_MODULE_NOT_FOUND' || !/Cannot find package|node_modules/.test(error.message)) throw error;
    console.error(`${what} is off, because a package it needs isn’t installed. Run npm ci and start the server again.`); return null;
  }
};
let review; try { review = reviewOf({ email: REVIEW_EMAIL, code: REVIEW_CODE }); } catch (error) { stop(error.message); }
if (Boolean(REVIEW_EMAIL) !== Boolean(REVIEW_CODE)) console.error(`${REVIEW_CODE ? 'REVIEW_EMAIL' : 'REVIEW_CODE'} isn’t set, so there’s no fixed code for Apple’s reviewer. Set both, or remove both after the review.`);
if (!/^\d+$/.test(PORT) || Number(PORT) > 65_535) stop('PORT has to be a number up to 65535.');
if (!FAL_KEY) console.log('The studio is off. Set FAL_KEY to switch it on: https://fal.ai/dashboard/keys');
const started = Date.now(); const site = join(import.meta.dirname, '..');
const publicUrl = process.env.PUBLIC_URL ?? `http://localhost:${PORT}`;
if (!/^https?:\/\//i.test(publicUrl) || !URL.canParse(publicUrl)) stop('PUBLIC_URL has to be the whole address, such as https://punchymango.com.');
if (/^http:/i.test(publicUrl) && !isHere(publicUrl)) console.error('PUBLIC_URL doesn’t begin with https://, so sign-ins and links aren’t protected on their way.');
try { const odd = checkLegal(site, publicUrl); if (odd) console.error(odd); } catch (error) { stop(error.message); }
const data = process.env.DATA_DIR ?? join(site, 'data');
const folder = join(data, 'files'); let store;
try { mkdirSync(folder, { recursive: true }); for (const place of [data, folder]) accessSync(place, constants.W_OK); store = openStore(join(data, 'punchy.db')); } catch (error) { stop(`It can’t use the folder in DATA_DIR, ${data}: ${error.message}`); }
// A change that was being sent when the server stopped would say so forever.
// A chat answer would too, and its message has to come back. Chats go after 30 days, also while the chat is off.
const often = (what, work, wait) => { const go = () => { try { work(); } catch (error) { console.error(`${what} failed:`, error.name); } }; go(); setInterval(go, wait).unref(); };
often('Ending lost changes', () => store.endSending(), 60_000);
often('Ending lost chat answers', () => store.endTurns(), 60_000);
often('Removing old chats', () => store.tidyChats(), 6 * 60 * 60_000);
// Before what’s left of deleted accounts, as that also empties the database's log.
often('Removing codes that ran out', () => store.tidyCodes(), 60 * 60_000);
often('Forgetting ended sessions', () => store.tidyStopped(), 60 * 60_000);
often('Forgetting old counts', tidyCounters, 60 * 60_000);
often('Forgetting phones that are signed out', () => store.tidyDevices(), 60 * 60_000);
often('Removing what’s left of deleted accounts', () => store.tidyDeleted(), 60 * 60_000);
often('Removing old problems', () => store.tidyAlerts(), 6 * 60 * 60_000);
// What became of each notification. They're in the database, so the ones from before a restart are asked about too.
const push = createPush({ store, token: EXPO_ACCESS_TOKEN });
often('Reading notification receipts', () => push.receipts(), 15 * 60_000);
const studio = createStudio({ store, folder, fal: FAL_KEY ? createFal(FAL_KEY) : null, markup: numberFrom('MARKUP', MARKUP), dailyUsd: numberFrom('DAILY_LIMIT_USD', 50) });
studio.resume();
const ads = ZERNIO_API_KEY ? createAds({ store, zernio: createZernio(ZERNIO_API_KEY), publicUrl, fileFor: studio.fileOf }) : null;
if (ads) for (const [wait, again] of [[60_000, setTimeout], [6 * 60 * 60_000, setInterval]]) again(() => ads.tidy().catch((error) => console.error('Tidying up failed:', error.name)), wait);
// GET /api/wake asks for it too, as these stop together with the server.
const hours = numberFrom('WATCH_HOURS', 6);
const watch = ads ? createWatch({ store, ads, push, hours }) : null;
if (watch) for (const [wait, again] of [[60_000, setTimeout], [30 * 60_000, setInterval]]) again(() => watch.wake(), wait);
if (!ads) console.log('Ad accounts are off. Set ZERNIO_API_KEY to switch them on.');
// The Anthropic client is only loaded with a key, so without one the server needs nothing installed.
const ai = ANTHROPIC_API_KEY && ads ? await unlessMissing('The chat', async () => (await import('./ai.mjs')).createAi(ANTHROPIC_API_KEY)) : null;
// In the chat the message is what's counted, so its looks at the ads take no tasks.
const chat = ai ? createChat({ store, ads, studio, ai, publicUrl, mcp: createMcp({ studio, ads: { ...ads, ...ads.uncounted }, store, publicUrl }), dailyUsd: numberFrom('CHAT_DAILY_USD', 50) }) : null;
if (!ANTHROPIC_API_KEY || !ads) console.log(`Chat is off. Set ANTHROPIC_API_KEY${ads ? '' : ' and ZERNIO_API_KEY'} to switch it on.`);
// On your own computer the codes show up in the terminal, so nothing has to be set up to try it.
const here = new URL(publicUrl).hostname === 'localhost' ? async ({ subject }) => console.log(subject) : null;
const mail = CLARITIA_API_KEY ? createClaritia({ key: CLARITIA_API_KEY, url: CLARITIA_URL || undefined }) : MAIL_PASSWORD ? createMail({ host: MAIL_HOST, user: MAIL_USER, password: MAIL_PASSWORD }) : here;
const entry = createEntry({ store, publicUrl, mail, review });
entry.endOldReview();
if (review) console.log('Apple’s reviewer can sign in with a fixed code. Remove REVIEW_EMAIL and REVIEW_CODE after the review.');
if (CLARITIA_API_KEY) console.log('Emails go through Claritia.');
if (!entry.open) console.log('Sign-up is closed. Set CLARITIA_API_KEY so codes can be sent.');
const billing = STRIPE_SECRET_KEY ? createBilling({ store, stripe: createStripe(STRIPE_SECRET_KEY), publicUrl }) : null;
if (billing) {
  billing.ready().then(() => console.log('Payments are on.'), (error) => console.error('Payments aren’t ready:', error.code ?? error.name, error.message));
  for (const [wait, again] of [[20_000, setTimeout], [60 * 60_000, setInterval]]) again(() => billing.refresh(), wait);
} else console.log('Payments are off. Set STRIPE_SECRET_KEY to switch them on.');
// While it's off, Apple's news gets a 503, so Apple sends it again later.
const shop = await unlessMissing('Buying in the iPhone app', () => openApple({ issuerId: APPLE_ISSUER_ID, keyId: APPLE_KEY_ID, privateKey: APPLE_PRIVATE_KEY, appId: APPLE_APP_ID }));
const testers = testersIn(APPLE_TESTERS, REVIEW_EMAIL);
const apple = shop ? createApple({ store, ...shop, testers }) : null;
if (apple) console.log(`Test purchases count for ${testers.length} account${testers.length === 1 ? '' : 's'}.`);
if (apple) for (const [wait, again] of [[30_000, setTimeout], [60 * 60_000, setInterval]]) again(() => apple.refresh(), wait);
// Accounts whose deletion was cut off go on now, and each time GET /api/wake is opened.
const goodbye = createGoodbye({ store, entry, ads, studio, billing });
goodbye.round();
const app = createApp({ studio, ads, entry, billing, apple, chat, push, watch, goodbye, oldest: APP_OLDEST || undefined, reports: createReports({ secret: CLARITIA_WEBHOOK_SECRET }), store, site, folder, publicUrl });
app.on('error', (error) => stop(error.code === 'EADDRINUSE' ? `PORT ${PORT} is in use already. Is another server still running?` : error.code === 'EACCES' ? `It may not use PORT ${PORT}.` : `It can’t listen on HOST ${HOST}: ${error.code ?? error.name}.`));
app.listen(Number(PORT), HOST, () => {
  // The port is ours, so the server from before is gone, and so is every answer it was working on. Their people can ask again right away.
  try { store.endTurns(started); } catch (error) { console.error('Ending lost chat answers failed:', error.name); }
  console.log(`Punchy Mango is on http://localhost:${PORT}. The studio is at /studio.`);
});
