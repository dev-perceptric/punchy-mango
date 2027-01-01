// Turns pages.mjs into the pages under /features, and puts the Features menu in index.html. Run `npm run features`, which also
// rebuilds the blog, because its pages have the same menu and its sitemap lists these pages.
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { SITE, esc, page } from '../blog/page.mjs';
import { MODELS, centsFor, fromCents } from '../server/models.mjs';
import { GROUP_ICON, LOOKS, MAKER } from './looks.mjs';
import { icon, menu } from './menu.mjs';
import { GROUPS, PAGES, SHOT } from './pages.mjs';

const HERE = import.meta.dirname; const SHARE = '/media/share.png';
const dollars = (cents) => `$${(cents / 100).toFixed(2)}`;
const modelOf = (id) => MODELS.find((m) => m.id === id) ?? (() => { throw new Error(`No model called ${id}`); })();
const priceOf = (id, size, seconds) => {
  const m = modelOf(id); if (!size && !seconds) return dollars(fromCents(m));
  if (size && !m.sizes.includes(size)) throw new Error(`${id} has no ${size}`); if (seconds && (seconds < m.seconds[0] || seconds > m.seconds[1])) throw new Error(`${id} can’t do ${seconds} seconds`);
  return dollars(centsFor(m.usd({ pictures: [], text: '', size: size || m.size, seconds: Number(seconds) || m.second })));
};
const voices = new Set(MODELS.filter((m) => m.kind === 'voice').flatMap((m) => m.voices)).size;
const fill = (s) => s.replace(/\{p:([\w.-]+):?(\w*):?(\d*)\}/g, (_, ...a) => priceOf(a[0], a[1], a[2])).replace('{n:voices}', voices);
const t = (s) => esc(fill(s)); const plain = (s) => fill(s);
const what = (m) => ({ picture: `One picture, ${m.size}`, video: `${m.second} seconds, ${m.size}`, talking: 'About 14 seconds of script', voice: 'A 150-letter line', music: m.second ? 'Up to a minute' : 'One song or jingle', sound: `${m.second} seconds`, fix: 'One picture' })[m.kind];

for (const p of PAGES) {
  for (const key of ['menu', 'title', 'h1', 'lede', 'desc', 'me', 'ai', 'note', 'ask', 'steps', 'gets', 'limits', 'faq', 'next']) if (!p[key]?.length) throw new Error(`${p.slug} has no ${key}`);
  for (const n of p.next) if (n === p.slug || !PAGES.some((x) => x.slug === n)) throw new Error(`${p.slug} leads to ${n}`);
  if (plain(p.desc).length > 160 || p.title.length > 62) throw new Error(`${p.slug}: the title or description is too long for a search page`);
  if (!LOOKS[p.slug] || LOOKS[p.slug][2].length !== p.gets.length || !p.gets.length) throw new Error(`${p.slug} needs an icon for each thing in looks.mjs`);
  if (p.shot && !SHOT[p.shot]) throw new Error(`${p.slug} has no picture ${p.shot}`);
}

const media = (s) => (s.poster ? `<video src="${s.src}" poster="${s.poster}" width="${s.w}" height="${s.h}" controls playsinline preload="none" aria-label="${esc(s.alt)}"></video>` : `<img src="${s.src}" width="${s.w}" height="${s.h}" alt="${esc(s.alt)}">`);
const talk = (p) => { const s = SHOT[p.shot]; return `<figure class="demo"><div class="win" role="group" aria-label="Example chat"><p class="me"><span class="sr">You: </span>${t(p.me)}</p><div class="ai"><img class="face" src="/logo/app-icon.svg" alt="" width="34" height="34"><div>${s ? `<div class="made${s.h > s.w * 1.3 ? ' tall' : ''}">${media(s)}${s.by ? `<small>${esc(s.by)}</small>` : ''}</div>` : ''}<p><span class="sr">Punchy Mango: </span>${t(p.ai)}</p></div></div></div><figcaption>${t(p.note)}</figcaption></figure>`; };
const table = (p) => (p.facts
  ? `<h2>${p.platform ? `What ${p.platform} needs` : 'What each platform needs'}</h2><dl>${p.facts.map(([k, v]) => `<div><dt>${p.platform ? '' : icon(k.toLowerCase())}${t(k)}</dt><dd>${t(v)}</dd></div>`).join('')}</dl>`
  : `<h2>Models and prices</h2><ul class="cost">${p.models.map(modelOf).map((m) => `<li>${icon(MAKER[m.maker])}<div><h3>${esc(m.name)}</h3><p>${esc(m.about)}</p></div><p><b>${dollars(fromCents(m))}</b><small>${what(m)}</small></p></li>`).join('')}</ul><p class="small">These prices are for the usual size. The exact price is shown before anything is made.</p>`);
const card = (p) => `<li><a href="/features/${p.slug}">${icon(LOOKS[p.slug][0])}<h3>${p.menu}</h3><p>${esc(LOOKS[p.slug][1])}</p></a></li>`;
// The picture ads at the top of the list show what they make.
const PEEK = { 'ai-ad-generator': 'headline', 'ai-static-ads': 'table', 'ai-display-ads': 'seedream', 'carousel-maker': 'ideogram' };
const big = (p) => { const s = SHOT[PEEK[p.slug]]; return s ? card(p).replace('">', `"><span class="peek"><img src="${s.src}" alt="" width="${s.w}" height="${s.h}" loading="lazy"></span>`) : card(p); };
const WALL = ['talk', 'headline', 'pour', 'gpt', 'kling45'];
const wall = WALL.map((k) => SHOT[k]).map((s) => (s.poster ? `<li><video src="${s.src}" poster="${s.poster}" width="${s.w}" height="${s.h}" muted playsinline preload="none" data-once aria-label="${esc(s.alt)}"></video></li>` : `<li><img src="${s.src}" width="${s.w}" height="${s.h}" alt="${esc(s.alt)}"></li>`)).join('');
const crumbs = (list) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })) });

const keep = new Set(['index.html', ...PAGES.map((p) => `${p.slug}.html`)]);
for (const f of readdirSync(HERE)) if (f.endsWith('.html') && !keep.has(f)) rmSync(join(HERE, f));
for (const p of PAGES) {
  const group = GROUPS.find((g) => g.id === p.group); const path = `/features/${p.slug}`;
  writeFileSync(join(HERE, `${p.slug}.html`), page({
    title: `${p.title} | Punchy Mango`, desc: plain(p.desc), path, image: SHARE, css: '/features/features.css',
    data: [crumbs([['Features', '/features'], [p.menu, path]]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) }],
    main: `<section class="hero feat"><div class="r"><div class="two"><div><nav class="crumb" aria-label="Breadcrumb"><a href="/features">Features</a> / <span>${group.name}</span></nav>${icon(LOOKS[p.slug][0], 34)}<h1>${t(p.h1)}</h1><p class="lede">${t(p.lede)}</p><p class="act"><a class="btn" href="/start">Start free</a><a class="btn soft" href="#prompt">Copy a prompt</a></p><p class="small">Works in ChatGPT, Claude and Cursor. No card needed.</p></div>${talk(p)}</div></div></section>
<section class="r band" id="prompt"><h2>Ask for it like this</h2><div class="prompt"><div><b>Change the parts in brackets</b><button type="button" data-copy>Copy text</button></div><pre>${t(p.ask)}</pre></div></section>
<section class="r band"><h2>How it works</h2><ol class="steps">${p.steps.map(([h, x]) => `<li><h3>${t(h)}</h3><p>${t(x)}</p></li>`).join('')}</ol></section>
<section class="r band"><h2>What you can make</h2><ul class="gets">${p.gets.map(([h, x], i) => `<li>${icon(LOOKS[p.slug][2][i])}<h3>${t(h)}</h3><p>${t(x)}</p></li>`).join('')}</ul></section>
<section class="r band split"><div>${table(p)}</div><div class="know"><h2>Good to know first</h2><ul>${p.limits.map((x) => `<li>${t(x)}</li>`).join('')}</ul></div></section>
<section class="r band faq"><h2>Questions</h2><div>${p.faq.map(([q, a]) => `<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('')}</div></section>
<section class="r band last"><div class="join"><h2>Try it on your own ads</h2><p>Add one link to ChatGPT or Claude, connect an ad account and ask for your first ad.</p><a class="btn" href="/start">Start free</a><small>One ad account and 15 tasks a month.</small></div><h2>Keep looking</h2><ul class="tiles n3">${p.next.map((n) => card(PAGES.find((x) => x.slug === n))).join('')}</ul></section>`.replace('<h2>What you can make</h2>', p.group === 'social' ? '<h2>What you get</h2>' : '<h2>What you can make</h2>'),
  }));
}
writeFileSync(join(HERE, 'index.html'), page({
  title: 'Features: AI ads, video, models and campaigns | Punchy Mango', desc: 'Everything Punchy Mango can do from ChatGPT or Claude: picture ads, video ads, the newest AI models and campaigns on ten ad platforms.', path: '/features', image: SHARE, css: '/features/features.css',
  main: `<section class="hero index feat"><div class="r"><div class="lead"><div><h1>Everything Punchy Mango<br>can do for your ads</h1></div><p>Make the picture or the video, set up the campaign and see what sells. All in ChatGPT or Claude, and nothing goes live without your yes.</p></div><ul class="wall">${wall}</ul><p class="small">All made with Punchy Mango, for a made-up hot sauce.</p></div></section>
${GROUPS.map((g) => `<section class="r band" id="${g.id}"><div class="gh"><h2>${icon(GROUP_ICON[g.id])}${g.name}</h2><p>${g.line}</p></div><ul class="tiles n${PAGES.filter((p) => p.group === g.id).length}">${PAGES.filter((p) => p.group === g.id).map(big).join('')}</ul></section>`).join('\n')}`,
}));

const home = join(HERE, '../index.html'); const was = readFileSync(home, 'utf8');
if (!/<!--features-->[\s\S]*?<!--\/features-->/.test(was)) throw new Error('index.html has lost the marks around its Features menu');
writeFileSync(home, was.replace(/<!--features-->[\s\S]*?<!--\/features-->/, () => `<!--features-->${menu()}<!--/features-->`));
console.log(`${PAGES.length} feature pages`);
