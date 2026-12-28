// The website, the studio's API and the MCP connection, on plain Node.
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { createMcp } from './mcp.mjs';

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.wav': 'audio/wav' };
// Only these parts of the repo are on the web.
const PAGES = { '/': 'index.html', '/index.html': 'index.html', '/studio': 'studio.html', '/studio.html': 'studio.html', '/ads': 'ads.html', '/ads.html': 'ads.html' };
const FOLDERS = /^\/(fonts|vendor|logo|media)\/[\w./-]+$/;
const MADE = /^\/files\/([0-9a-f]{36}\.(png|jpg|webp|svg|mp4|mp3|wav))$/;
const BIGGEST = 30 * 1024 * 1024;
const WRONG_KEYS = 20;
const WRONG_KEYS_MS = 10 * 60_000;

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
    return req.method === 'HEAD' ? res.end() : createReadStream(path, { start: from, end: to }).pipe(res);
  }
  res.writeHead(200, { ...headers, 'Content-Length': info.size });
  return req.method === 'HEAD' ? res.end() : createReadStream(path).pipe(res);
};
const json = (res, status, body) => { res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }); res.end(body === null ? '' : JSON.stringify(body)); };
const read = async (req) => {
  let size = 0; const parts = [];
  for await (const part of req) { size += part.length; if (size > BIGGEST) throw Object.assign(new Error('big'), { problem: 'Those pictures are too big. Keep them under 20 MB together.', status: 413 }); parts.push(part); }
  try { return JSON.parse(Buffer.concat(parts).toString() || '{}'); } catch { throw Object.assign(new Error('json'), { problem: 'That didn’t come through right.', status: 400 }); }
};

export const createApp = ({ studio, ads = null, store, site, folder, publicUrl }) => {
  const mcp = createMcp({ studio, ads, store, publicUrl });
  const wrong = new Map();
  const accountOf = (req) => {
    const from = req.socket.remoteAddress; const now = Date.now(); const misses = wrong.get(from);
    if (misses && misses.until < now) wrong.delete(from);
    else if (misses?.n >= WRONG_KEYS) return null;
    const account = store.accountFor(/^Bearer (\S+)$/.exec(req.headers.authorization ?? '')?.[1]);
    if (!account && req.headers.authorization) wrong.set(from, { n: (wrong.get(from)?.n ?? 0) + 1, until: now + WRONG_KEYS_MS });
    return account;
  };
  const api = async (req, res, path) => {
    const account = accountOf(req);
    if (!account) { res.setHeader('WWW-Authenticate', 'Bearer'); return json(res, 401, { problem: 'That access key isn’t right.' }); }
    const one = /^\/api\/creations\/([0-9a-f-]{36})$/.exec(path)?.[1];
    if (path === '/mcp') { if (req.method !== 'POST') return json(res, 405, { problem: 'Post only.' }); const answer = await mcp(account.id, await read(req)); return answer ? json(res, 200, answer) : json(res, 202, null); }
    if (req.method === 'GET' && path === '/api/studio') return json(res, 200, { name: account.name, cents: account.cents, models: studio.models(), creations: studio.list(account.id) });
    if (req.method === 'GET' && path === '/api/creations') return json(res, 200, { cents: account.cents, creations: studio.list(account.id) });
    if (req.method === 'POST' && path === '/api/price') return json(res, 200, { cents: studio.price(await read(req)) });
    if (req.method === 'POST' && path === '/api/make') return json(res, 200, await studio.make(account.id, await read(req)));
    if (req.method === 'DELETE' && one) return (await studio.remove(account.id, one)) ? json(res, 200, {}) : json(res, 404, { problem: 'That one can’t be removed.' });
    if (path === '/api/ads' || path.startsWith('/api/ads/')) return adsApi(req, res, path, account);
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
      if (path === '/mcp' || path.startsWith('/api/')) return await api(req, res, path);
      if (!['GET', 'HEAD'].includes(req.method)) return json(res, 405, { problem: 'Not found.' });
      const made = MADE.exec(path)?.[1];
      // A made SVG could carry a script, so it opens in a box where nothing runs.
      if (made) return await sendFile(req, res, join(folder, made), { 'Cache-Control': 'private, max-age=31536000, immutable', 'Content-Security-Policy': `default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox` });
      const page = PAGES[path] ?? (FOLDERS.test(path) && !path.includes('..') ? normalize(path) : null);
      return page ? await sendFile(req, res, join(site, page), { 'Cache-Control': 'no-cache' }) : json(res, 404, { problem: 'Not found.' });
    } catch (error) {
      if (error.problem) return json(res, error.status ?? (error.code === 'not_enough' ? 402 : 400), { problem: error.problem, code: error.code });
      console.error(req.method, 'failed:', error.name);
      return res.headersSent ? res.end() : json(res, 500, { problem: 'Something broke on our side. Try again.' });
    }
  });
};
