import assert from 'node:assert/strict';
import { test } from 'node:test';
import { join } from 'node:path';
import { createApp } from './app.mjs';
import { PAGES } from '../features/pages.mjs';
import { MODELS, fromCents } from './models.mjs';

const site = join(import.meta.dirname, '..');

test('every feature page is on the web, in the menu and the sitemap, with working links and today’s prices', async (t) => {
  const app = createApp({ studio: {}, site, folder: site, publicUrl: 'http://localhost', clock: () => Date.parse('2100-01-01') });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close());
  const at = `http://127.0.0.1:${app.address().port}`; const text = async (path) => { const res = await fetch(at + path); assert.equal(res.status, 200, path); return res.text(); };
  const [home, front, blog, map] = await Promise.all(['/', '/features', '/blog', '/sitemap.xml'].map(text)); const seen = new Set();
  for (const p of PAGES) {
    const html = await text(`/features/${p.slug}`); const link = `href="/features/${p.slug}"`;
    for (const [name, page] of Object.entries({ home, front, blog })) assert.ok(page.includes(link), `${p.slug} is on ${name}`);
    assert.ok(map.includes(`/features/${p.slug}<`), `${p.slug} is in the sitemap`);
    assert.doesNotMatch(html, /\{[pn]:|undefined|NaN/, p.slug);
    for (const id of p.facts ? [] : p.models) { const m = MODELS.find((x) => x.id === id); assert.ok(html.includes(`<h3>${m.name}</h3><p>${m.about}</p></div><p><b>$${(fromCents(m) / 100).toFixed(2)}</b>`), `${p.slug} shows an old price for ${id}. Run npm run features`); }
    for (const [, to] of html.matchAll(/(?:src|href|poster)="(\/[^"#]*)"/g)) seen.add(to);
  }
  assert.equal(new Set(PAGES.map((p) => p.slug)).size, PAGES.length);
  await Promise.all([...seen].map(async (to) => assert.equal((await fetch(at + to, { method: 'HEAD' })).status, 200, to)));
  for (const path of ['/features/pages.mjs', '/features/looks.mjs', '/features/build.mjs', '/features/menu.mjs', '/features/nothing-here']) assert.equal((await fetch(at + path)).status, 404, path);
});
