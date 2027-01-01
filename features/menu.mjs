// The Features menu at the top of every page. build.mjs puts the same one in index.html.
import { LOGOS, LOOKS } from './looks.mjs';
import { GROUPS, PAGES } from './pages.mjs';

const BITMAP = ['heygen', 'recraft', 'bria'];
export const icon = (name, size = 24) => `<img class="ic${LOGOS.includes(name) ? ' logo' : ''}" src="/features/icons/${name}.${BITMAP.includes(name) ? 'webp' : 'svg'}" alt="" width="${size}" height="${size}" loading="lazy">`;

const part = (id, path) => { const g = GROUPS.find((x) => x.id === id); return `<div><b>${g.name}</b><ul>${PAGES.filter((p) => p.group === id).map((p) => `<li><a href="/features/${p.slug}"${path === `/features/${p.slug}` ? ' aria-current="page"' : ''}>${icon(LOOKS[p.slug][0], 18)}${p.menu}</a></li>`).join('')}</ul></div>`; };
export const menu = (path = '') => `<details class="mega"><summary>Features<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2.500 4.500 3.500 3.500 3.500-3.500" fill="none" stroke="currentColor" stroke-width="1.400"/></svg></summary><div class="mp"><div class="mc"><section>${part('static', path)}${part('models', path)}</section><section class="wide">${part('video', path)}</section><section>${part('social', path)}</section><section>${part('niche', path)}${part('tools', path)}</section></div><p><a href="/features">See all features</a><a href="/#pricing">Pricing</a><a href="/blog">Blog</a></p></div></details>`;
