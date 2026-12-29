import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { createApp } from './app.mjs';

const site = join(import.meta.dirname, '..');
const slugs = readdirSync(join(site, 'blog/posts')).map((f) => f.replace(/^\d+-|\.md$/g, ''));

test('the blog, its posts, pictures and sitemap are on the web, and its sources are not', async (t) => {
  const app = createApp({ studio: {}, site, folder: site, publicUrl: 'http://localhost' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close());
  const at = `http://127.0.0.1:${app.address().port}`;
  const front = await (await fetch(`${at}/blog`)).text(); const map = await (await fetch(`${at}/sitemap.xml`)).text();
  assert.match(await (await fetch(`${at}/robots.txt`)).text(), /sitemap\.xml/);
  const seen = new Set();
  for (const slug of slugs) {
    const res = await fetch(`${at}/blog/${slug}`); const html = await res.text();
    assert.equal(res.status, 200, slug); assert.match(res.headers.get('content-type'), /text\/html/);
    assert.ok(front.includes(`href="/blog/${slug}"`) && map.includes(`/blog/${slug}<`), `${slug} is listed`);
    assert.ok(html.match(/<section class="tool"/g).length >= 11, `${slug} has 11 tools or more`);
    const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(id), `${slug} #${id}`);
    for (const [, src] of html.matchAll(/(?:src|href)="(\/(?:blog\/(?:img|blog\.)|fonts|logo)[^"]*)"/g)) seen.add(src);
  }
  for (const src of seen) assert.equal((await fetch(at + src)).status, 200, src);
  for (const path of ['/blog/posts/01-best-ai-agents-for-running-paid-ads.md', '/blog/build.mjs', '/blog/tools.mjs', '/blog/nothing-here']) assert.equal((await fetch(at + path)).status, 404, path);
});
