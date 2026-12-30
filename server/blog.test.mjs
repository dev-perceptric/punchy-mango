import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createApp } from './app.mjs';

const site = join(import.meta.dirname, '..');
const slugs = readdirSync(join(site, 'blog/posts')).map((f) => f.replace(/^\d+-|\.md$/g, ''));

test('the blog, its posts, pictures and sitemap are on the web, and its sources are not', async (t) => {
  const app = createApp({ studio: {}, site, folder: site, publicUrl: 'http://localhost', clock: () => Date.parse('2100-01-01') });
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
    const said = html.replace(/<(script|style|pre|code)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '');
    assert.doesNotMatch(said, /\*\S[^*\n]{0,80}\*|^\s*&gt; /m, `${slug} shows its marks`);
    const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(id), `${slug} #${id}`);
    for (const [, src] of html.matchAll(/(?:src|href)="(\/(?:blog\/(?:img|blog\.)|fonts|logo)[^"]*)"/g)) seen.add(src);
  }
  for (const src of seen) assert.equal((await fetch(at + src)).status, 200, src);
  for (const path of ['/blog/posts/01-best-ai-agents-for-running-paid-ads.md', '/blog/build.mjs', '/blog/tools.mjs', '/blog/nothing-here']) assert.equal((await fetch(at + path)).status, 404, path);
});

test('a post that has a later time stays hidden until then', async (t) => {
  const folder = mkdtempSync(join(tmpdir(), 'blog-')); mkdirSync(join(folder, 'blog')); let now = Date.parse('2026-12-30T14:22:00Z');
  const at = '2026-12-30T14:23:00Z'; const later = (s, when = at) => `<!--live ${when}-->${s}<!--/live-->`;
  writeFileSync(join(folder, 'blog/soon.html'), `<meta property="article:published_time" content="${at}"><p>Soon</p>`);
  writeFileSync(join(folder, 'blog/index.html'), `<span id="count" aria-live="polite">2 guides</span>${later('<li><a href="/blog/soon">Soon</a></li>')}<li><a href="/blog/old">Old</a></li>`);
  writeFileSync(join(folder, 'blog/sitemap.xml'), `<urlset>${later('<url>last</url>', '2026-12-30T20:00:00Z')}${later('<url>soon</url>')}<url>old</url></urlset>`);
  const app = createApp({ studio: {}, site: folder, folder, publicUrl: 'http://localhost', clock: () => now });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close());
  const get = async (path) => { const res = await fetch(`http://127.0.0.1:${app.address().port}${path}`); return [res.status, await res.text()]; };
  assert.equal((await get('/blog/soon'))[0], 404);
  const [, front] = await get('/blog'); assert.ok(!front.includes('soon') && front.includes('>1 guides') && !front.includes('2026'));
  assert.equal((await get('/sitemap.xml'))[1], '<urlset><url>old</url></urlset>');
  now += 60_000;
  assert.equal((await get('/blog/soon'))[0], 200); assert.ok((await get('/blog'))[1].includes('>2 guides')); assert.equal((await get('/sitemap.xml'))[1], '<urlset><url>soon</url><url>old</url></urlset>');
});
