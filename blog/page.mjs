// The frame around every blog and feature page: the head, the menu and the footer.
import { menu } from '../features/menu.mjs';

export const SITE = 'https://punchymango.com';
export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const page = ({ title, desc, path, image, type = 'website', live, data = [], css = '', main }) => `<!doctype html>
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
<link rel="stylesheet" href="/features/menu.css">${css && `\n<link rel="stylesheet" href="${css}">`}
${data.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to the text</a>
<header><div class="r"><a class="logo" href="/"><img src="/logo/wordmark.svg" alt="Punchy Mango" width="265" height="32"></a><nav aria-label="Main">${menu(path)}<a href="/#connect">Product</a><a href="/#jobs">What it does</a><a href="/#pricing">Pricing</a><a href="/blog"${path === '/blog' ? ' aria-current="page"' : ''}>Blog</a></nav><a class="btn" href="/start">Get Started</a></div></header>
<main id="main">
${main}
</main>
<footer><div class="r"><img src="/logo/wordmark.svg" alt="Punchy Mango" width="199" height="24"><p>The friendly agent that runs your paid ads. Other names and logos belong to their owners.</p><nav aria-label="Footer"><a href="/">Home</a><a href="/features">Features</a><a href="/blog">Blog</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/refunds">Refunds</a><a href="mailto:support@punchymango.com">Contact</a></nav></div></footer>
<script src="/blog/blog.js" defer></script>
<script src="/features/menu.js" defer></script>
</body>
</html>
`;
