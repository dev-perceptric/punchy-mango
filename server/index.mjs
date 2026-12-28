// Starts everything. Settings: FAL_KEY (needed), PORT, HOST, DATA_DIR, PUBLIC_URL, MARKUP, DAILY_LIMIT_USD.
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createApp } from './app.mjs';
import { createFal } from './fal.mjs';
import { MARKUP } from './models.mjs';
import { openStore } from './store.mjs';
import { createStudio } from './studio.mjs';

const { FAL_KEY, PORT = '8787', HOST = '127.0.0.1' } = process.env;
if (!FAL_KEY) { console.error('Set FAL_KEY first. Get one at https://fal.ai/dashboard/keys'); process.exit(1); }
const site = join(import.meta.dirname, '..');
const data = process.env.DATA_DIR ?? join(site, 'data');
mkdirSync(data, { recursive: true });
const store = openStore(join(data, 'punchy.db'));
const folder = join(data, 'files');
const studio = createStudio({ store, folder, fal: createFal(FAL_KEY), markup: Number(process.env.MARKUP ?? MARKUP), dailyUsd: Number(process.env.DAILY_LIMIT_USD ?? 50) });
studio.resume();
createApp({ studio, store, site, folder, publicUrl: process.env.PUBLIC_URL ?? `http://localhost:${PORT}` }).listen(Number(PORT), HOST, () => console.log(`Punchy Mango is on http://localhost:${PORT}. The studio is at /studio.`));
