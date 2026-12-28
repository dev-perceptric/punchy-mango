// Starts everything. Settings: FAL_KEY switches on the studio, PORT, HOST, DATA_DIR, PUBLIC_URL, MARKUP, DAILY_LIMIT_USD.
// ZERNIO_API_KEY switches on the ad accounts, MAIL_PASSWORD signing up (with MAIL_USER and MAIL_HOST), STRIPE_SECRET_KEY paying.
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createAds } from './ads.mjs';
import { createApp } from './app.mjs';
import { createBilling } from './billing.mjs';
import { createEntry } from './entry.mjs';
import { createFal } from './fal.mjs';
import { createMail } from './mail.mjs';
import { MARKUP } from './models.mjs';
import { openStore } from './store.mjs';
import { createStripe } from './stripe.mjs';
import { createStudio } from './studio.mjs';
import { createZernio } from './zernio.mjs';

const { FAL_KEY, ZERNIO_API_KEY, STRIPE_SECRET_KEY, MAIL_PASSWORD, MAIL_USER = 'login@punchymango.com', MAIL_HOST = 'smtp.purelymail.com', PORT = '8787', HOST = '127.0.0.1' } = process.env;
if (!FAL_KEY) console.log('The studio is off. Set FAL_KEY to switch it on: https://fal.ai/dashboard/keys');
const site = join(import.meta.dirname, '..');
const data = process.env.DATA_DIR ?? join(site, 'data');
mkdirSync(data, { recursive: true });
const store = openStore(join(data, 'punchy.db'));
const folder = join(data, 'files');
const studio = createStudio({ store, folder, fal: FAL_KEY ? createFal(FAL_KEY) : null, markup: Number(process.env.MARKUP ?? MARKUP), dailyUsd: Number(process.env.DAILY_LIMIT_USD ?? 50) });
if (FAL_KEY) studio.resume();
const publicUrl = process.env.PUBLIC_URL ?? `http://localhost:${PORT}`;
const ads = ZERNIO_API_KEY ? createAds({ store, zernio: createZernio(ZERNIO_API_KEY), publicUrl, fileFor: studio.fileOf }) : null;
if (ads) for (const [wait, again] of [[60_000, setTimeout], [6 * 60 * 60_000, setInterval]]) again(() => ads.tidy().catch((error) => console.error('Tidying up failed:', error.name)), wait);
if (!ads) console.log('Ad accounts are off. Set ZERNIO_API_KEY to switch them on.');
// On your own computer the codes show up in the terminal, so nothing has to be set up to try it.
const here = new URL(publicUrl).hostname === 'localhost' ? async ({ subject }) => console.log(subject) : null;
const entry = createEntry({ store, publicUrl, mail: MAIL_PASSWORD ? createMail({ host: MAIL_HOST, user: MAIL_USER, password: MAIL_PASSWORD }) : here });
if (!entry.open) console.log('Sign-up is closed. Set MAIL_PASSWORD so codes can be sent.');
const billing = STRIPE_SECRET_KEY ? createBilling({ store, stripe: createStripe(STRIPE_SECRET_KEY), publicUrl }) : null;
if (billing) {
  billing.ready().then(() => console.log('Payments are on.'), (error) => console.error('Payments aren’t ready:', error.code ?? error.name, error.message));
  for (const [wait, again] of [[20_000, setTimeout], [60 * 60_000, setInterval]]) again(() => billing.refresh(), wait);
} else console.log('Payments are off. Set STRIPE_SECRET_KEY to switch them on.');
createApp({ studio, ads, entry, billing, store, site, folder, publicUrl }).listen(Number(PORT), HOST, () => console.log(`Punchy Mango is on http://localhost:${PORT}. The studio is at /studio.`));
