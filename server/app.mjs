// The website, the studio's API and the MCP connection, on plain Node.
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { isIP } from 'node:net';
import { extname, join, normalize } from 'node:path';
import { pipeline } from 'node:stream';
import { isPublic } from './links.mjs';
import { createMcp } from './mcp.mjs';

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
// Only these parts of the repo are on the web.
const PAGES = { '/': 'index.html', '/features': 'features/index.html', '/index.html': 'index.html', '/studio': 'studio.html', '/studio.html': 'studio.html', '/ads': 'ads.html', '/ads.html': 'ads.html', '/start': 'start.html', '/connect': 'start.html', '/account': 'account.html', '/terms': 'terms.html', '/privacy': 'privacy.html', '/refunds': 'refunds.html', '/blog': 'blog/index.html', '/blog/': 'blog/index.html', '/sitemap.xml': 'blog/sitemap.xml', '/robots.txt': 'robots.txt' };
const FOLDERS = /^\/(?:(?:fonts|vendor|logo|media|blog\/img)\/[\w./-]+|blog\/blog\.(?:css|js)|features\/(?:features\.css|menu\.(?:css|js)|icons\/[a-z0-9-]+\.(?:svg|webp)))$/;
const FEATURE = /^\/features\/([a-z0-9-]+)$/;
const POST = /^\/blog\/([a-z0-9-]+)$/;
const MADE = /^\/files\/([0-9a-f]{36}\.(png|jpg|webp|svg|mp4|mp3|wav))$/;
const BIGGEST = 30 * 1024 * 1024;
const SMALL = 64 * 1024;
const COOKIE = 'pm_session';
const ONLY_PEOPLE = /^\/api\/(ads\/(use|limit|approve)$|billing\/|connect\/answer$)/;
// Nobody can put our pages inside theirs and trick people into clicking.
const PAGE = { 'Cache-Control': 'no-cache', 'X-Frame-Options': 'DENY', 'Content-Security-Policy': `frame-ancestors 'none'`, 'Referrer-Policy': 'strict-origin-when-cross-origin' };

// Closes the file when the visitor leaves, and only ends this answer when the file can't be read.
const send = (file, res) => pipeline(file, res, () => {});
const sendFile = async (req, res, path, extra = {}) => {
  const info = await stat(path).catch(() => null);
  if (!info?.isFile()) return json(res, 404, { problem: 'Not found.' });
  const headers = { 'Content-Type': TYPES[extname(path)] ?? 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Accept-Ranges': 'bytes', ...extra };
  // Safari won't play a video unless it can ask for part of it.
  const part = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
  if (part && (part[1] || part[2])) {
    const from = part[1] ? Number(part[1]) : Math.max(0, info.size - Number(part[2]));
    const to = part[1] && part[2] ? Math.min(Number(part[2]), info.size - 1) : info.size - 1;
    if (from > to) { res.writeHead(416, { 'Content-Range': `bytes */${info.size}` }); return res.end(); }
    res.writeHead(206, { ...headers, 'Content-Range': `bytes ${from}-${to}/${info.size}`, 'Content-Length': to - from + 1 });
    return req.method === 'HEAD' ? res.end() : send(createReadStream(path, { start: from, end: to }), res);
  }
  res.writeHead(200, { ...headers, 'Content-Length': info.size });
  return req.method === 'HEAD' ? res.end() : send(createReadStream(path), res);
};
const json = (res, status, body) => { res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }); res.end(body === null ? '' : JSON.stringify(body)); };
const readRaw = async (req, most) => {
  let size = 0; const parts = [];
  for await (const part of req) { size += part.length; if (size > most) throw Object.assign(new Error('big'), { problem: 'Those pictures are too big. Keep them under 20 MB together.', status: 413 }); parts.push(part); }
  return Buffer.concat(parts);
};
const read = async (req, most = BIGGEST) => {
  const raw = await readRaw(req, most);
  try { return Object(JSON.parse(raw.toString() || '{}')); } catch { throw Object.assign(new Error('json'), { problem: 'That didn’t come through right.', status: 400 }); }
};

// One home or server often has 2^64 IPv6 addresses, which all start the same. So they count as one place.
const placeOf = (address) => {
  const [plain] = address.split('%'); if (isIP(plain) !== 6) return address;
  const old = /^::ffff:([\d.]+)$/i.exec(plain)?.[1]; if (old) return old;
  const [front, back = []] = new URL(`http://[${plain}]`).hostname.slice(1, -1).split('::').map((part) => part.split(':').filter(Boolean));
  return `${[...front, ...Array(8 - front.length - back.length).fill('0'), ...back].slice(0, 4).join(':')}::/64`;
};
// Where a request came from. The host's own server passes it on, and adds the real address last.
const fromOf = (req) => { const near = req.socket.remoteAddress ?? ''; const told = String(req.headers['x-forwarded-for'] ?? '').split(',').at(-1).trim(); return told && !isPublic(near.replace(/^::ffff:/, '')) ? placeOf(told) : placeOf(near); };
const cookieOf = (req) => new RegExp(`(?:^|; )${COOKIE}=([\\w-]+)`).exec(req.headers.cookie ?? '')?.[1];

// A blog post can be on the server before its time. Until then its own page isn't there, and the list and the sitemap leave it out.
const sendBlog = async (req, res, path, now) => {
  const text = await readFile(path, 'utf8').catch(() => null); const live = /<meta property="article:published_time" content="([^"]+)">/.exec(text ?? '')?.[1];
  if (text === null || Date.parse(live) > now) return json(res, 404, { problem: 'Not found.' });
  const shown = text.replace(/<!--live (\S+?)-->([\s\S]*?)<!--\/live-->/g, (_, at, part) => (Date.parse(at) > now ? '' : part));
  const body = Buffer.from(shown.replace(/(<span id="count"[^>]*>)\d+/, (_, open) => open + shown.match(/<li><a href="\/blog\//g).length));
  res.writeHead(200, { 'Content-Type': TYPES[extname(path)], 'X-Content-Type-Options': 'nosniff', ...PAGE, 'Content-Length': body.length });
  return req.method === 'HEAD' ? res.end() : res.end(body);
};
export const createApp = ({ studio, ads = null, entry = null, billing = null, reports = () => false, store, site, folder, publicUrl, clock = Date.now }) => {
  const mcp = createMcp({ studio, ads, store, publicUrl });
  const secure = publicUrl.startsWith('https://');
  const cookie = (value, seconds) => `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${seconds}${secure ? '; Secure' : ''}`;
  const foreign = ({ headers: { origin, host } }) => Boolean(origin) && !(URL.canParse(origin) && [host, new URL(publicUrl).host].includes(new URL(origin).host));
  // Pages use the cookie, AI apps a key or a pass. A cookie never opens /mcp, and only works for changes asked from our own pages.
  const accountOf = (req, path) => {
    const key = /^Bearer (\S+)$/i.exec(req.headers.authorization ?? '')?.[1];
    if (key || path === '/mcp') return store.accountFor(key);
    if (req.method !== 'GET' && foreign(req)) return null;
    return store.accountIn(cookieOf(req));
  };
  // Everything that has to work before someone is signed in.
  const entryApi = async (req, res, path) => {
    if (path === '/.well-known/oauth-protected-resource' || path === '/.well-known/oauth-protected-resource/mcp') return json(res, 200, entry.about.resource);
    if (['/.well-known/oauth-authorization-server', '/.well-known/oauth-authorization-server/mcp', '/.well-known/openid-configuration'].includes(path)) return json(res, 200, entry.about.server);
    if (req.method === 'POST' && path === '/oauth/register') { const { status, body } = entry.register(await read(req, SMALL), fromOf(req)); return json(res, status, body); }
    if (req.method === 'POST' && path === '/oauth/token') { const { status, body } = entry.token(Object.fromEntries(new URLSearchParams((await readRaw(req, SMALL)).toString()))); return json(res, status, body); }
    if (['/api/code', '/api/enter', '/api/leave'].includes(path) && foreign(req)) return json(res, 403, { problem: 'That only works on our own pages.' });
    if (req.method === 'POST' && path === '/api/code') return json(res, 200, await entry.sendCode((await read(req, SMALL)).email, fromOf(req)));
    if (req.method === 'POST' && path === '/api/enter') { const body = await read(req, SMALL); const { session, seconds } = entry.checkCode(body.email, body.code); res.setHeader('Set-Cookie', cookie(session, seconds)); return json(res, 200, {}); }
    if (req.method === 'POST' && path === '/api/leave') { store.signOut(cookieOf(req) ?? ''); res.setHeader('Set-Cookie', cookie('', 0)); return json(res, 200, {}); }
    if (req.method === 'GET' && path === '/api/entry') { const account = store.accountIn(cookieOf(req)); return json(res, 200, { open: entry.open, email: account ? account.email ?? account.name : null }); }
  };
  const accountApi = async (req, res, path, account) => {
    if (req.method === 'GET' && path === '/api/account') return json(res, 200, { email: account.email ?? account.name, plan: store.planOf(account.id), billing: billing?.show(account.id) ?? null, connections: store.connections(account.id), link: `${publicUrl}/mcp` });
    if (req.method !== 'POST') return json(res, 404, { problem: 'Not found.' });
    const body = await read(req, SMALL);
    if (path === '/api/account/unlink') { store.endConnection(account.id, String(body.id)); return json(res, 200, {}); }
    if (entry && path === '/api/connect/ask') return json(res, 200, await entry.ask(body));
    if (entry && path === '/api/connect/answer') return json(res, 200, { url: await entry.allow(account.id, body, body.yes === true) });
    if (!path.startsWith('/api/billing/')) return json(res, 404, { problem: 'Not found.' });
    if (!billing) return json(res, 503, { problem: 'Paid plans aren’t open yet. You can use Free for now.' });
    if (path === '/api/billing/start') return json(res, 200, await billing.start(account.id, body));
    if (path === '/api/billing/credit') return json(res, 200, await billing.credit(account.id, body.dollars));
    if (path === '/api/billing/change') return json(res, 200, await billing.change(account.id, body));
    if (path === '/api/billing/manage') return json(res, 200, await billing.manage(account.id));
    if (path === '/api/billing/check') { await billing.check(account.id, body.session); return json(res, 200, {}); }
    return json(res, 404, { problem: 'Not found.' });
  };
  const api = async (req, res, path) => {
    const account = accountOf(req, path);
    if (!account) {
      res.setHeader('WWW-Authenticate', entry && path === '/mcp' ? `Bearer resource_metadata="${publicUrl}/.well-known/oauth-protected-resource/mcp"` : 'Bearer');
      return json(res, 401, { problem: 'Sign in first.' });
    }
    // An AI app may only use /mcp, so it can't pay, raise a limit or sign other apps in.
    if (path !== '/mcp' && /^Bearer pma_/i.test(req.headers.authorization ?? '')) return json(res, 403, { problem: 'That only works on our own pages.' });
    // An access key is made for AI apps too, so paying, limits, ad accounts, a yes on our pages and signing in other apps take a person.
    if (ONLY_PEOPLE.test(path) && /^Bearer pm_/i.test(req.headers.authorization ?? '')) return json(res, 403, { problem: 'That only works on our own pages.' });
    const one = /^\/api\/creations\/([0-9a-f-]{36})$/.exec(path)?.[1];
    if (path === '/mcp') { if (req.method !== 'POST') return json(res, 405, { problem: 'Post only.' }); const answer = await mcp(account.id, await read(req)); return answer ? json(res, 200, answer) : json(res, 202, null); }
    if (req.method === 'GET' && path === '/api/studio') return json(res, 200, { name: account.name, cents: account.cents, models: studio.models(), creations: studio.list(account.id) });
    if (req.method === 'GET' && path === '/api/creations') return json(res, 200, { cents: account.cents, creations: studio.list(account.id) });
    if (req.method === 'POST' && path === '/api/price') return json(res, 200, { cents: studio.price(await read(req)) });
    if (req.method === 'POST' && path === '/api/make') return json(res, 200, await studio.make(account.id, await read(req)));
    if (req.method === 'DELETE' && one) return (await studio.remove(account.id, one)) ? json(res, 200, {}) : json(res, 404, { problem: 'That one can’t be removed.' });
    if (path === '/api/ads' || path.startsWith('/api/ads/')) return adsApi(req, res, path, account);
    if (/^\/api\/(account|connect|billing)(\/|$)/.test(path)) return accountApi(req, res, path, account);
    return json(res, 404, { problem: 'Not found.' });
  };
  const adsApi = async (req, res, path, account) => {
    if (!ads) return json(res, 503, { problem: 'Ad accounts aren’t switched on yet.' });
    const login = /^\/api\/ads\/logins\/([\w-]+)$/.exec(path)?.[1];
    if (req.method === 'GET' && path === '/api/ads') return json(res, 200, { name: account.name, ...await ads.overview(account.id) });
    if (req.method === 'DELETE' && login) { await ads.disconnect(account.id, login); return json(res, 200, {}); }
    if (req.method !== 'POST') return json(res, 404, { problem: 'Not found.' });
    const body = await read(req);
    if (path === '/api/ads/connect') return json(res, 200, await ads.connect(account.id, body.platform));
    // These two are only here, never in the AI app, so the agent can't raise its own limit or swap ad accounts.
    if (path === '/api/ads/use') { await ads.choose(account.id, body.id, body.used === true); return json(res, 200, {}); }
    if (path === '/api/ads/limit') return json(res, 200, { dailyLimit: await ads.setLimit(account.id, body.amount) });
    if (path === '/api/ads/approve') return json(res, 200, { changes: await ads.approve(account.id, body.ids) });
    if (path === '/api/ads/drop') return json(res, 200, { changes: await ads.drop(account.id, body.ids) });
    return json(res, 404, { problem: 'Not found.' });
  };
  return createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (path === '/stripe' && req.method === 'POST' && billing) return (await billing.hear(await readRaw(req, 1024 * 1024), req.headers['stripe-signature'])) ? json(res, 200, {}) : json(res, 400, { problem: 'Not signed.' });
      if (path === '/claritia' && req.method === 'POST') return reports(await readRaw(req, SMALL), req.headers['claritia-signature']) ? json(res, 200, {}) : json(res, 401, { problem: 'Not signed.' });
      if (entry) { await entryApi(req, res, path); if (res.headersSent) return undefined; }
      if (path === '/mcp' || path.startsWith('/api/')) return await api(req, res, path);
      if (!['GET', 'HEAD'].includes(req.method)) return json(res, 405, { problem: 'Not found.' });
      const made = MADE.exec(path)?.[1];
      // A made SVG could carry a script, so it opens in a box where nothing runs.
      if (made) return await sendFile(req, res, join(folder, made), { 'Cache-Control': 'private, max-age=31536000, immutable', 'Content-Security-Policy': `default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox` });
      const post = POST.exec(path)?.[1];
      const page = PAGES[path] ?? (post ? `blog/${post}.html` : null) ?? (FEATURE.test(path) ? `${path.slice(1)}.html` : null) ?? (FOLDERS.test(path) && !path.includes('..') ? normalize(path) : null);
      if (post || /^blog\/(index\.html|sitemap\.xml)$/.test(page)) return await sendBlog(req, res, join(site, page), clock());
      return page ? await sendFile(req, res, join(site, page), page.endsWith('.html') && page !== 'index.html' ? PAGE : { 'Cache-Control': 'no-cache' }) : json(res, 404, { problem: 'Not found.' });
    } catch (error) {
      if (error.problem) return json(res, error.status ?? (error.code === 'not_enough' ? 402 : 400), { problem: error.problem, code: error.code });
      console.error(req.method, 'failed:', error.name);
      return res.headersSent ? res.end() : json(res, 500, { problem: 'Something broke on our side. Try again.' });
    }
  });
};
