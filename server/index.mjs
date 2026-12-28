// Starts everything. Settings: FAL_KEY switches on the studio, PORT, HOST, DATA_DIR, PUBLIC_URL, MARKUP, DAILY_LIMIT_USD.
// ZERNIO_API_KEY switches on the ad accounts.
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createAds } from './ads.mjs';
import { createApp } from './app.mjs';
import { createFal } from './fal.mjs';
import { MARKUP } from './models.mjs';
import { openStore } from './store.mjs';
import { createStudio } from './studio.mjs';
import { createZernio } from './zernio.mjs';

const { FAL_KEY, ZERNIO_API_KEY, PORT = '8787', HOST = '127.0.0.1' } = process.env;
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
createApp({ studio, ads, store, site, folder, publicUrl }).listen(Number(PORT), HOST, () => console.log(`Punchy Mango is on http://localhost:${PORT}. The studio is at /studio.`));
