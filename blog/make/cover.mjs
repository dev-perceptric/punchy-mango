// Draws a post's cover with the owner's cover kit in Punchy Mango's colours. The kit lives in its own private repo and never gets copied in here.
//   node blog/make/cover.mjs <cover kit folder> '<spec>'
// List posts:   {"slug":"best-…","type":"list","tools":["mango","adspirer","ryze","groas"],"tone":"yolk"}      four or five tool ids
// How-to posts: {"slug":"how-to-…","type":"flow","from":["chatgpt"],"via":"mango","to":["googleads"],"tone":"paper"}
// Tones are yolk, paper and sun; use a different one from the post before. Other logo names are in the kit's cover-logos folder.
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { open } from './webp.mjs';

const [kit, raw] = process.argv.slice(2); const spec = JSON.parse(raw); const IMG = join(import.meta.dirname, '../img');
const from = join(kit, 'site/build'); if (!existsSync(join(from, 'cover-kit.mjs'))) throw new Error(`No cover kit in ${from}`);
const site = join(mkdtempSync(join(tmpdir(), 'cover-')), 'site'); const build = join(site, 'build'); cpSync(from, build, { recursive: true }); mkdirSync(join(site, 'public'), { recursive: true });
for (const f of ['index.html', 'icon.svg']) cpSync(join(kit, 'site/public', f), join(site, 'public', f));
const { chromium } = createRequire(import.meta.url)('playwright'); const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 180, height: 180 } });
const shoot = async (svg, name) => { await page.setContent(`<body style="margin:0;color:#130f0c">${svg}`); await page.waitForTimeout(150); await page.screenshot({ path: join(build, 'cover-logos', `${name}.png`), omitBackground: true }); };
const img = (file, type) => `<img width="180" height="180" src="data:image/${type};base64,${readFileSync(file).toString('base64')}">`;
for (const f of readdirSync(join(IMG, 'logos'))) await shoot(img(join(IMG, 'logos', f), 'webp'), f.slice(0, -5));
await shoot(img(join(import.meta.dirname, '../../logo/app-icon.svg'), 'svg+xml'), 'mango');
const home = readFileSync(join(import.meta.dirname, '../../index.html'), 'utf8'); const paint = [...home.matchAll(/<(linearGradient|radialGradient|clipPath|mask) id="[\s\S]*?<\/\1>/g)].map((m) => m[0]).join('');
for (const [symbol, name] of home.matchAll(/<symbol id="i-(googleads|meta|openai|claude|cursor)"[\s\S]*?<\/symbol>/g)) await shoot(`<svg width="0" height="0" style="position:absolute">${paint}${symbol}</svg><svg style="margin:22px" width="136" height="136"><use href="#i-${name}"/></svg>`, name);

const swap = (file, pairs) => { let s = readFileSync(join(build, file), 'utf8'); for (const [a, z] of pairs) { if (!(a instanceof RegExp ? a.test(s) : s.includes(a))) throw new Error(`The cover kit changed: ${a} isn't in ${file}`); s = s.replace(a, z); } writeFileSync(join(build, file), s); };
swap('covers.mjs', [
  ['#ffd202;--side:#f2bf00', '#ffc414;--side:#f0a800'], ['--cr:#b58d00', '--cr:#b57800'], ['fill:#fff2b1}.k .yd{fill:#c79f00}', 'fill:#ffe9ab}.k .yd{fill:#c98a00}'],
  ['.k.sun{--y:#fff2b1;--side:#ffe58a;--cr:#c79f00;--ink:#262209;--mid:#5d5420;--lo:#c9c3a0}', '.k.sun{--y:#fff0c2;--side:#ffdf8f;--cr:#c98a00;--ink:#130f0c;--mid:#5d4d20;--lo:#cdbf98}'], ['--ink:#262622', '--ink:#130f0c'], [/.*const sharp = require.*\n/, ''],
]);
swap('cover-stage.mjs', [[/paper: \{ bg.*/, 'paper: { bg: "#fffaf0", day: "#f6eedd", on: "#ffdf85" },'], [/yolk: \{ bg.*/, 'yolk: { bg: "#fff3cf", day: "#ffe7a6", on: "#ffd25a" },'], [/ {2}sun: \{ bg.*/, '  sun: { bg: "#ffc414", day: "#fbb900", on: "#ffd658" },']]);
const { pageFor } = await import(pathToFileURL(join(build, 'covers.mjs')));
const big = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 }); await big.setContent(pageFor(spec), { waitUntil: 'load' }); const png = await big.screenshot();
const { toWebp } = await open(b); await toWebp(png, 1600, 840, join(IMG, `covers/${spec.slug}.webp`), 0.86); await toWebp(png, 1200, 630, join(IMG, `covers/${spec.slug}.jpg`), 0.86);
await b.close(); console.log(`blog/img/covers/${spec.slug}.webp`);
