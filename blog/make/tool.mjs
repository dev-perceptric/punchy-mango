// Gets what a new tool needs: its homepage picture, its logo, and the words on its homepage and pricing page to read prices from.
//   node blog/make/tool.mjs <id> <homepage> [pricing page]
// Writes blog/img/shots/<id>.webp and blog/img/logos/<id>.webp, and prints the words. Look at both pictures before using them.
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { open } from './webp.mjs';

const [id, home, pricing] = process.argv.slice(2); const IMG = join(import.meta.dirname, '../img');
if (!/^[a-z0-9]+$/.test(id ?? '') || !home) throw new Error('Use: node blog/make/tool.mjs <id> <homepage> [pricing page]');
const { chromium } = createRequire(import.meta.url)('playwright'); const b = await chromium.launch(); const { toWebp } = await open(b);
const YES = /^(accept( all)?( cookies)?|allow( all)?( cookies)?|i agree|agree|got it|ok|okay|accept and continue)$/i;
const visit = async (url) => {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, locale: 'en-US', timezoneId: 'America/New_York' });
  const res = await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(4000);
  if (!res || res.status() >= 400) throw new Error(`${url} answered ${res?.status()}, so nothing was saved. Use another tool, or read it another way.`);
  for (const k of await p.locator('button, [role=button], a[role=button]').all()) if (YES.test((await k.innerText().catch(() => '')).trim()) && await k.isVisible().catch(() => false)) { await k.click({ timeout: 2000 }).catch(() => {}); break; }
  await p.evaluate(() => { // Chat bubbles and cookie boxes that float over the page.
    for (const n of document.querySelectorAll('body *')) {
      const s = getComputedStyle(n); if (!['fixed', 'sticky'].includes(s.position)) continue;
      const r = n.getBoundingClientRect(); const menu = r.top <= 1 && r.height < 140 && r.width > innerWidth * 0.8; const big = r.width * r.height > innerWidth * innerHeight * 0.6;
      if (!menu && (!big || /cookie|consent/i.test(n.innerText || ''))) n.remove();
    }
    scrollTo(0, 0);
  });
  await p.waitForTimeout(400); console.log(`\n=== ${p.url()} (${res?.status()})\n${(await p.evaluate(() => document.body.innerText)).slice(0, 12000)}`);
  return p;
};
const p = await visit(home).catch(async (e) => { console.error(e.message); await b.close(); process.exit(1); });
await toWebp(await p.screenshot(), 1440, 900, join(IMG, `shots/${id}.webp`), 0.8);
const icons = await p.evaluate(() => {
  const worth = (l) => (l.rel.includes('apple') ? 500 : /svg/.test(l.type + l.href) ? 450 : parseInt(l.sizes?.value, 10) || 0);
  return [...[...document.querySelectorAll('link[rel~="icon"],link[rel^="apple-touch-icon"]')].sort((x, y) => worth(y) - worth(x)).map((l) => l.href), `${location.origin}/apple-touch-icon.png`, `${location.origin}/favicon.ico`];
});
let logo; for (const url of icons) {
  const res = await p.request.get(url).catch(() => null); if (!res?.ok()) continue;
  if (await toWebp(await res.body(), 108, 108, join(IMG, `logos/${id}.webp`), 0.95, 48, /svg/.test(url) ? 'image/svg+xml' : undefined).catch(() => false)) { logo = url; break; }
}
if (pricing) await visit(pricing).catch((e) => console.log('Pricing page failed:', e.message));
console.log(`\nLogo: ${logo ?? 'NOT FOUND, make blog/img/logos/' + id + '.webp another way'}`); await b.close();
