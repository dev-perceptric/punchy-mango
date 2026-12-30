// Turns blog/posts/*.md into the blog's pages, plus sitemap.xml. Run `npm run blog` after changing a post.
// A post with `live: 2026-12-30T14:23:00Z` instead of a date stays hidden until then: server/app.mjs reads the marks this leaves.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { TOOLS } from './tools.mjs';

const HERE = import.meta.dirname; const SITE = 'https://punchymango.com';
const curly = (s) => s.replace(/(?<![\w’])'(?=\w)/g, '‘').replace(/'/g, '’').replace(/(^\**|[\s(\[]\**)"/g, '$1“').replace(/"/g, '”');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*+|`/g, '');
const idOf = (s) => plain(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const inline = (s) => esc(curly(s))
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(?=\S)([^*]*[^*\s])\*/g, '<em>$1</em>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, to) => `<a href="${to}"${/^https?:/.test(to) ? ' rel="nofollow noopener" target="_blank"' : ''}>${text}</a>`);
const dayOf = (d, month = 'long') => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month, day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const items = (lines, mark) => lines.map((l) => `<li>${inline(l.replace(mark, ''))}</li>`).join('');

const toolCard = (id, n, lines) => {
  const t = TOOLS[id]; if (!t) throw new Error(`No tool called ${id} in tools.mjs`);
  const said = (key) => lines.find((l) => l.startsWith(`${key}: `))?.slice(key.length + 2); const pros = lines.filter((l) => l.startsWith('+ ')); const cons = lines.filter((l) => l.startsWith('- ')); const does = lines.filter((l) => l.startsWith('* '));
  const text = lines.filter((l) => l && !/^([+*-]|best:|how:|overall:) /.test(l));
  const out = id === 'mango' ? '' : ' rel="nofollow noopener" target="_blank"'; const what = t.shot ?? `${t.name}’s homepage`;
  if (!said('best') || !said('overall')) throw new Error(`${id} needs best and overall`);
  const full = does.length > 0; // The fuller review: what it does, then pros and cons with a name each. Posts without it keep the older words.
  return `<section class="tool" id="${id}"><h3><img src="/blog/img/logos/${id}.webp" alt="" width="36" height="36" loading="lazy">${n}. ${esc(t.name)}</h3>
<figure><a href="${t.url}"${out}><span class="bar" aria-hidden="true"><i></i><i></i><i></i><em>${t.site}</em></span><img src="/blog/img/shots/${id}.webp" width="1440" height="900" alt="${esc(what)}" loading="lazy" decoding="async"></a></figure>
<ul class="facts"><li><b>Best for:</b> ${inline(said('best'))}</li><li><b>Pricing:</b> ${esc(t.start)}</li>${said('how') ? `<li><b>How I’d use it:</b> ${inline(said('how'))}</li>` : ''}</ul>
${text.map((p) => `<p>${inline(p)}</p>`).join('\n')}${full ? `\n<h4>Key features of ${esc(t.name)}</h4><ul class="does">${items(does, /^\* /)}</ul>` : ''}
<div class="pc"><div><h4>${full ? 'Pros' : `What I like about ${esc(t.name)}`}</h4><ul class="pros">${items(pros, /^\+ /)}</ul></div><div><h4>${full ? 'Cons' : `Some cons with ${esc(t.name)}`}</h4><ul class="cons">${items(cons, /^- /)}</ul></div></div>
<p>${full ? '<b>Verdict:</b> ' : ''}${inline(said('overall'))}</p>
<h4>${esc(t.name)} pricing</h4><ul class="price">${items(t.price, /^$/)}</ul>${t.plans ? `<p class="more">You can view the ${esc(t.name)} pricing details <a href="${t.plans}"${out}>here</a>.</p>` : ''}</section>`;
};

// A small part of Markdown, plus blocks that start with ::: (tool, names, prompt, chat).
const render = (body) => {
  const lines = body.split('\n'); const html = []; const jump = []; const tools = []; let i = 0;
  const take = (test) => { const got = []; while (i < lines.length && test(lines[i])) got.push(lines[i++]); return got; };
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }
    const block = /^::: (\w+) ?(.*)$/.exec(line);
    if (block) {
      i += 1; const inside = take((l) => l !== ':::'); i += 1; const [, kind, more] = block;
      if (kind === 'tool') { tools.push(more); html.push(toolCard(more, tools.length, inside)); jump.push({ id: more, text: `${tools.length}. ${TOOLS[more].name}`, sub: true }); }
      else if (kind === 'names') html.push('<names>');
      else if (kind === 'prompt') html.push(`<div class="prompt"><div><b>${inline(more)}</b><button type="button" data-copy>Copy text</button></div><pre>${esc(inside.join('\n').trim())}</pre></div>`);
      else if (kind === 'chat') html.push(`<div class="chat" role="group" aria-label="${esc(more)}">${inside.filter(Boolean).map((l) => { const [, who, said] = /^(\w+): (.*)$/.exec(l); return `<p class="${who === 'You' ? 'me' : 'ai'}"><b>${who}</b>${inline(said)}</p>`; }).join('')}<small>${inline(more)}</small></div>`);
      else throw new Error(`Unknown block ${kind}`);
    } else if (/^#{2,3} /.test(line)) {
      const level = line.startsWith('###') ? 3 : 2; const text = line.slice(level + 1); const id = idOf(text); i += 1;
      html.push(`<h${level} id="${id}">${inline(text)}</h${level}>`); if (level === 2) jump.push({ id, text: plain(text) });
    } else if (line.startsWith('|')) {
      const rows = take((l) => l.startsWith('|')).filter((l) => !/^\|[-| ]+\|$/.test(l)).map((l) => l.slice(1, -1).split('|').map((c) => inline(c.trim())));
      html.push(`<div class="tb" tabindex="0" role="group" aria-label="Table"><table><thead><tr>${rows[0].map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map((r) => `<tr>${r.map((c, k) => (k ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if (line.startsWith('- ')) html.push(`<ul>${items(take((l) => l.startsWith('- ')), /^- /)}</ul>`);
    else if (/^\d+\. /.test(line)) html.push(`<ol>${items(take((l) => /^\d+\. /.test(l)), /^\d+\. /)}</ol>`);
    else if (line.startsWith('>')) html.push(`<blockquote>${render(take((l) => l.startsWith('>')).map((l) => l.replace(/^> ?/, '')).join('\n')).html}</blockquote>`);
    else html.push(`<p>${inline(take((l) => l.trim() && !/^(>|#{2,3} |\||- |\d+\. |::: )/.test(l)).join(' '))}</p>`);
  }
  const names = `<ul>${tools.map((id) => `<li><a href="#${id}">${esc(TOOLS[id].name)}</a></li>`).join('')}</ul>`;
  return { html: html.join('\n').replace('<names>', names), jump, tools };
};

const posts = readdirSync(join(HERE, 'posts')).filter((f) => f.endsWith('.md')).sort().map((file) => {
  const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(join(HERE, 'posts', file), 'utf8'));
  const meta = Object.fromEntries(head.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 2)]));
  const made = render(body); const words = plain(body).split(/\s+/).length;
  if (meta.live && !/^\d{4}-\d\d-\d\dT\d\d:\d\d:00Z$/.test(meta.live)) throw new Error(`${file}: live has to look like 2026-12-30T14:23:00Z`);
  return { ...meta, live: meta.live ?? `${meta.date}T00:00:00Z`, date: meta.live?.slice(0, 10) ?? meta.date, timed: Boolean(meta.live), ...made, slug: file.replace(/^\d+-|\.md$/g, ''), minutes: Math.max(1, Math.round(words / 230)), url: `/blog/${file.replace(/^\d+-|\.md$/g, '')}` };
});
for (const p of posts) for (const [, slug] of p.html.matchAll(/href="\/blog\/([\w-]+)"/g)) {
  const to = posts.find((o) => o.slug === slug); if (!to || to.live > p.live) throw new Error(`${p.slug} links to ${slug}, which isn't there yet`);
}
const later = (p, html) => (p.timed ? `<!--live ${p.live}-->${html}<!--/live-->` : html);

const page = ({ title, desc, path, image, type = 'website', live, data = [], main }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="${type}">${live ? `\n<meta property="article:published_time" content="${live}">` : ''}
<meta property="og:site_name" content="Punchy Mango">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#fffefb">
<link rel="icon" href="/logo/favicon.svg">
<link rel="preload" href="/fonts/commissioner-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/blog/blog.css">
${data.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to the text</a>
<header><div class="r"><a class="logo" href="/"><img src="/logo/wordmark.svg" alt="Punchy Mango" width="265" height="32"></a><nav aria-label="Main"><a href="/#connect">Product</a><a href="/#jobs">What it does</a><a href="/#pricing">Pricing</a><a href="/blog"${path === '/blog' ? ' aria-current="page"' : ''}>Blog</a></nav><a class="btn" href="/start">Get Started</a></div></header>
<main id="main">
${main}
</main>
<footer><div class="r"><img src="/logo/wordmark.svg" alt="Punchy Mango" width="199" height="24"><p>The friendly agent that runs your paid ads. Other names and logos belong to their owners.</p><nav aria-label="Footer"><a href="/">Home</a><a href="/blog">Blog</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/refunds">Refunds</a><a href="mailto:support@punchymango.com">Contact</a></nav></div></footer>
<script src="/blog/blog.js" defer></script>
</body>
</html>
`;
const cover = (p, lazy = true) => `<img src="/blog/img/covers/${p.slug}.webp" width="1600" height="840" alt=""${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
const card = (p, front) => `<li><a href="${p.url}">${cover(p)}<div><small>${front ? '<b class="new">Latest</b>' : ''}<time datetime="${p.date}">${dayOf(p.date, 'short')}</time> · ${p.minutes} min read</small><h2>${esc(p.title)}</h2><p>${esc(p.desc)}</p><span class="tag">${p.tools.length} tools</span></div></a></li>`;

for (const p of posts) {
  // Only posts that are out when this one is, so a related link never leads nowhere.
  const out = posts.filter((o) => o !== p && o.live <= p.live); const more = [...out.filter((o) => o.kind === p.kind), ...out.filter((o) => o.kind !== p.kind)];
  const at = posts.indexOf(p); const next = [0, 1, 2].map((k) => more[(at + k) % more.length]);
  const jump = [...p.jump, { id: 'related', text: 'Related posts' }];
  writeFileSync(join(HERE, `${p.slug}.html`), page({
    title: p.title, desc: p.desc, path: p.url, type: 'article', live: p.timed && p.live, image: `/blog/img/covers/${p.slug}.jpg`,
    data: [
      { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.desc, datePublished: p.timed ? p.live : p.date, dateModified: p.timed ? p.live : p.date, image: `${SITE}/blog/img/covers/${p.slug}.jpg`, mainEntityOfPage: SITE + p.url, author: { '@type': 'Organization', name: 'Punchy Mango', url: SITE }, publisher: { '@type': 'Organization', name: 'Punchy Mango', url: SITE } },
    ],
    main: `<section class="hero"><div class="r"><div class="lead"><div><nav class="crumb" aria-label="Breadcrumb"><a href="/blog">Blog</a> / <span>${p.kind}</span></nav><h1>${esc(p.title)}</h1></div>
<div class="by"><p>By the Punchy Mango team</p><p><time datetime="${p.date}">${dayOf(p.date)}</time> · ${p.minutes} min read</p><p class="try">Your ads, run from ChatGPT or Claude. <a class="btn" href="/start">Start free</a></p></div></div>${cover(p, false).replace('<img', '<img class="cover"')}</div></section>
<div class="r body"><aside class="jump"><details open><summary>Jump to</summary><ol>${jump.map((j) => `<li${j.sub ? ' class="sub"' : ''}><a href="#${j.id}">${esc(j.text)}</a></li>`).join('')}</ol></details></aside>
<article>
${p.html}
<section class="join"><h2 id="try-it">Try it on your own ads</h2><p>Connect one ad account, ask what’s going wrong, and see what comes back. Nothing changes until you say yes.</p><ol><li><b>Add Punchy Mango to ChatGPT or Claude.</b> You paste one link and sign in with your email.</li><li><b>Connect an ad account.</b> You sign in on the ad platform’s own page.</li><li><b>Ask it to check your ads.</b> It lists the problems and suggests fixes.</li></ol><a class="btn" href="/start">Start free</a><small>One ad account and 15 tasks a month. No card needed.</small></section>
</article></div>
<section class="r related" id="related"><h2>Related posts</h2><ul class="cards">${next.map((o) => card(o)).join('')}</ul></section>`,
  }));
}

const newest = [...posts].sort((a, b) => b.live.localeCompare(a.live));
writeFileSync(join(HERE, 'index.html'), page({
  title: 'The Punchy Mango blog: guides to running ads with AI', desc: 'Plain guides to running Google, Meta, TikTok and other ads with AI, with real prices and honest limits.', path: '/blog', image: `/blog/img/covers/${posts[0].slug}.jpg`,
  main: `<section class="hero index"><div class="r"><div class="lead"><div><span class="chip">Blog</span><h1>The Punchy Mango blog.<br>Better ads, less fuss.</h1></div><p>How to run ads with AI, which tools are worth your money, and what they can’t do.</p></div></div></section>
<div class="r list"><div class="tools"><span id="count" aria-live="polite">${posts.length} guides</span><label><span class="sr">Search guides</span><input type="search" id="find" placeholder="Search guides"></label></div><ul class="cards" id="cards">${newest.map((p) => later(p, card(p, true))).join('')}</ul><p id="none" hidden>Nothing here with those words. Try “Google” or “Claude”.</p></div>`,
}));
writeFileSync(join(HERE, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/terms', '/privacy', '/refunds'].map((u) => `<url><loc>${SITE}${u}</loc></url>`).join('\n')}\n<url><loc>${SITE}/blog</loc></url>\n${posts.map((p) => later(p, `<url><loc>${SITE}${p.url}</loc><lastmod>${p.date}</lastmod></url>`)).join('\n')}\n</urlset>\n`);
for (const p of posts) console.log(`${p.slug}: ${p.tools.length} tools, ${p.minutes} min`);
