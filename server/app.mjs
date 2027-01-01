// The website, the studio's API and the MCP connection, on plain Node.
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { isIP } from 'node:net';
import { extname, join, normalize } from 'node:path';
import { pipeline } from 'node:stream';
import { twiceWords } from './apple.mjs';
import { createCounter } from './entry.mjs';
import { isPublic } from './links.mjs';
import { createMcp } from './mcp.mjs';
import { EXTRA_MESSAGE } from './plans.mjs';
import { isPhone, waitingWords } from './push.mjs';
import { SUSPENDED } from './store.mjs';

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
// Only these parts of the repo are on the web.
const PAGES = { '/': 'index.html', '/features': 'features/index.html', '/index.html': 'index.html', '/studio': 'studio.html', '/studio.html': 'studio.html', '/ads': 'ads.html', '/ads.html': 'ads.html', '/start': 'start.html', '/connect': 'start.html', '/account': 'account.html', '/terms': 'terms.html', '/privacy': 'privacy.html', '/refunds': 'refunds.html', '/blog': 'blog/index.html', '/blog/': 'blog/index.html', '/sitemap.xml': 'blog/sitemap.xml', '/robots.txt': 'robots.txt' };
const FOLDERS = /^\/(?:(?:fonts|vendor|logo|media|blog\/img)\/[\w./-]+|blog\/blog\.(?:css|js)|features\/(?:features\.css|menu\.(?:css|js)|icons\/[a-z0-9-]+\.(?:svg|webp)))$/;
const FEATURE = /^\/features\/([a-z0-9-]+)$/;
const POST = /^\/blog\/([a-z0-9-]+)$/;
// The iPhone app opens these with ?app.
const LEGAL = /^\/(?:terms|privacy|refunds)$/;
const MADE = /^\/files\/([0-9a-f]{36}\.(png|jpg|webp|svg|mp4|mp3|wav))$/;
const OURS = 'https://punchymango.com';
const BIGGEST = 30 * 1024 * 1024;
const SMALL = 64 * 1024;
const COOKIE = 'pm_session';
const ONLY_PEOPLE = /^\/api\/(ads\/(use|limit|approve)$|billing\/|connect\/answer$)/;
// How often a chat answer that's still being made shows it's alive, so nothing in between closes the line.
const BEAT_MS = 15_000;
// The app acts on these, for example by showing the agree sheet or by waiting for the answer already on its way.
const CHAT_STATUS = { agree: 403, suspended: 403, limit: 402, not_enough: 402, missing: 404, busy: 409, long: 409, slow: 429, daily: 503, off: 503 };
// Without Apple's settings nothing is for sale in the app.
const NO_SHOP = { problem: 'Buying in the app isn’t open yet.', code: 'off' };
// The same for making something. What isn’t here is a 400.
const MAKE_STATUS = { not_enough: 402, agree: 403, price: 409, gone: 410, rules: 422, suspended: 403 };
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
  for await (const part of req) { size += part.length; if (size > most) throw Object.assign(new Error('big'), { problem: most === BIGGEST ? 'Those pictures are too big. Keep them under 20 MB together.' : 'That’s too much to send at once. Make it shorter.', status: 413 }); parts.push(part); }
  return Buffer.concat(parts);
};
const UNCLEAR = 'That didn’t come through right.';
// Turning something with its own `toString` or `valueOf` into text or a number breaks wherever that happens, so it's refused here for
// everything at once. Half a character, such as an emoji that was cut in two, becomes the usual sign for one.
const plain = (key, value) => { if (key === 'toString' || key === 'valueOf') throw new Error('odd'); return typeof value === 'string' ? value.toWellFormed() : value; };
const read = async (req, most = BIGGEST) => {
  const raw = await readRaw(req, most);
  try { return Object(JSON.parse(raw.toString() || '{}', plain)); } catch { throw Object.assign(new Error('json'), { problem: UNCLEAR, status: 400 }); }
};

// An answer that comes in parts, as server-sent events. The work behind it never waits for the phone: once the phone has left its
// parts go nowhere, and a line that takes nothing in for four beats is closed. An answer is short enough to hold until then.
const partsTo = (res, beatMs) => {
  let beat; const stop = () => clearInterval(beat);
  res.on('close', stop); res.on('error', stop);
  return {
    send(event) {
      if (res.destroyed) return;
      if (!res.headersSent) {
        res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store, no-transform', 'X-Accel-Buffering': 'no', 'X-Content-Type-Options': 'nosniff' });
        res.setTimeout(4 * beatMs); beat = setInterval(() => { if (!res.destroyed) res.write(': wait\n\n'); }, beatMs).unref();
      }
      res.write(`data: ${JSON.stringify(event)}\n\n`);
    },
    stop,
  };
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
const bearerOf = (req) => /^Bearer (\S+)$/i.exec(req.headers.authorization ?? '')?.[1];
// The iPhone app's pass is a session that only works as a Bearer, and a website session only works as a cookie.
const isPass = (value) => Boolean(value?.startsWith('pms_'));
const passOf = (req) => { const key = bearerOf(req); return isPass(key) ? key : null; };
const cookieOf = (req) => { const value = new RegExp(`(?:^|; )${COOKIE}=([\\w-]+)`).exec(req.headers.cookie ?? '')?.[1]; return isPass(value) ? undefined : value; };
// An access key is made for AI apps too, so it doesn't show that a person is here. A cookie or the iPhone's pass does.
const isPersonHere = (req) => !bearerOf(req) || Boolean(passOf(req));

// A page that was changed on its way out.
const sendText = (req, res, path, text) => {
  const body = Buffer.from(text);
  res.writeHead(200, { 'Content-Type': TYPES[extname(path)], 'X-Content-Type-Options': 'nosniff', ...PAGE, 'Content-Length': body.length });
  return req.method === 'HEAD' ? res.end() : res.end(body);
};
// A blog post can be on the server before its time. Until then its own page isn't there, and the list and the sitemap leave it out.
const sendBlog = async (req, res, path, now) => {
  const text = await readFile(path, 'utf8').catch(() => null); const live = /<meta property="article:published_time" content="([^"]+)">/.exec(text ?? '')?.[1];
  if (text === null || Date.parse(live) > now) return json(res, 404, { problem: 'Not found.' });
  const shown = text.replace(/<!--live (\S+?)-->([\s\S]*?)<!--\/live-->/g, (_, at, part) => (Date.parse(at) > now ? '' : part));
  return sendText(req, res, path, shown.replace(/(<span id="count"[^>]*>)\d+/, (_, open) => open + shown.match(/<li><a href="\/blog\//g).length));
};
// A legal page for the iPhone app: the same file without its menu and footer. Apple doesn't let the app lead to other ways to buy, so of
// our own pages it only links to the legal ones, and the words of the other links stay.
const sendLegal = async (req, res, path) => {
  const text = await readFile(path, 'utf8');
  const shown = text.replace(/<(header|footer)>[\s\S]*?<\/\1>\n?/g, '').replace(/<a href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (link, to, words) => {
    const { origin, pathname, hash } = new URL(to, OURS);
    if (origin !== OURS) return link;
    return LEGAL.test(pathname) ? `<a href="${pathname}?app${hash}">${words}</a>` : words;
  });
  return sendText(req, res, path, shown);
};
export const createApp = ({ studio, ads = null, entry = null, billing = null, apple = null, chat = null, push = null, watch = null, goodbye = null, reports = () => false, store, site, folder, publicUrl, oldest = '1.0.0', beatMs = BEAT_MS, clock = Date.now }) => {
  // Only other AI apps come through here. Our own chat shows its changes itself, so it has one that tells no phone.
  const mcp = createMcp({ studio, ads, store, publicUrl, onHeld: (account, changes) => push?.tell(account, waitingWords(changes.length)) });
  const asksNow = createCounter(clock);
  const secure = publicUrl.startsWith('https://');
  const cookie = (value, seconds) => `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${seconds}${secure ? '; Secure' : ''}`;
  const foreign = ({ headers: { origin, host } }) => Boolean(origin) && !(URL.canParse(origin) && [host, new URL(publicUrl).host].includes(new URL(origin).host));
  // Pages use the cookie, the iPhone app its pass, AI apps a key or a pass of their own. A cookie or the iPhone's pass never opens /mcp,
  // and a cookie only works for changes asked from our own pages.
  const accountOf = (req, path) => {
    const key = bearerOf(req);
    if (path !== '/mcp' && isPass(key)) return store.accountIn(key);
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
    if (['/api/code', '/api/enter', '/api/leave', '/api/app/enter', '/api/app/leave'].includes(path) && foreign(req)) return json(res, 403, { problem: 'That only works on our own pages.' });
    if (req.method === 'POST' && path === '/api/code') return json(res, 200, await entry.sendCode((await read(req, SMALL)).email, fromOf(req)));
    if (req.method === 'POST' && path === '/api/enter') { const body = await read(req, SMALL); const { session, seconds } = entry.checkCode(body.email, body.code); res.setHeader('Set-Cookie', cookie(session, seconds)); return json(res, 200, {}); }
    if (req.method === 'POST' && path === '/api/leave') { store.signOut(cookieOf(req) ?? ''); res.setHeader('Set-Cookie', cookie('', 0)); return json(res, 200, {}); }
    if (req.method === 'POST' && path === '/api/app/enter') { const body = await read(req, SMALL); const { account, session, seconds } = entry.checkCode(body.email, body.code, { app: true }); return json(res, 200, { id: account, pass: session, seconds }); }
    // Forgets the phone that used this pass too. Signing out works whatever comes with it.
    if (req.method === 'POST' && path === '/api/app/leave') { store.signOut(passOf(req) ?? ''); return json(res, 200, {}); }
    // How a deletion went, for an app whose pass ended with the account. It never says whose it was.
    if (goodbye && req.method === 'POST' && path === '/api/account/deletion') {
      if (!asksNow(fromOf(req), 60, 60_000)) return json(res, 429, { problem: 'That’s a lot at once. Wait a minute.', code: 'slow' });
      return json(res, 200, { state: goodbye.howIs((await read(req, SMALL)).id) });
    }
    if (req.method === 'GET' && path === '/api/entry') { const account = store.accountIn(passOf(req) ?? cookieOf(req)); return json(res, 200, { open: entry.open, email: account ? account.email ?? account.name : null }); }
  };
  const accountApi = async (req, res, path, account) => {
    if (req.method === 'GET' && path === '/api/account') return json(res, 200, { id: account.id, email: account.email ?? account.name, plan: store.planOf(account.id), biller: store.billingOf(account.id).biller, twice: twiceWords(store.billsOf(account.id)), billing: billing?.show(account.id) ?? null, connections: store.connections(account.id), link: `${publicUrl}/mcp` });
    if (req.method !== 'POST') return json(res, 404, { problem: 'Not found.' });
    const body = await read(req, SMALL);
    if (path === '/api/account/unlink') { store.endConnection(account.id, String(body.id)); return json(res, 200, {}); }
    if (goodbye && ['/api/account/delete', '/api/account/delete/code'].includes(path)) {
      // Only for a person who's signed in.
      if (!isPersonHere(req)) return json(res, 403, { problem: 'That only works on our own pages.' });
      if (path === '/api/account/delete/code') { await goodbye.sendCode(account.id, fromOf(req)); return json(res, 200, {}); }
      const said = await goodbye.start(account.id, body.code, body.id); if (cookieOf(req)) res.setHeader('Set-Cookie', cookie('', 0)); return json(res, 200, said);
    }
    if (entry && path === '/api/connect/ask') return json(res, 200, await entry.ask(body));
    if (entry && path === '/api/connect/answer') return json(res, 200, { url: await entry.allow(account.id, body, body.yes === true) });
    if (path === '/api/apple/purchase') return apple ? json(res, 200, await apple.take(account.id, body.transaction)) : json(res, 503, NO_SHOP);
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
      // Still a 401, so every version of the iPhone app signs out on it.
      const pass = path !== '/mcp' && passOf(req); if (pass && store.isStopped(pass)) return json(res, 401, { problem: SUSPENDED, code: 'suspended' });
      return json(res, 401, { problem: 'Sign in first.' });
    }
    // An AI app may only use /mcp, so it can't pay, raise a limit or sign other apps in.
    if (path !== '/mcp' && /^Bearer pma_/i.test(req.headers.authorization ?? '')) return json(res, 403, { problem: 'That only works on our own pages.' });
    // An access key is made for AI apps too, so paying, limits, ad accounts, a yes on our pages and signing in other apps take a person.
    if (ONLY_PEOPLE.test(path) && /^Bearer pm_/i.test(req.headers.authorization ?? '')) return json(res, 403, { problem: 'That only works on our own pages.' });
    // Ends the website's and the iPhone app's sessions. AI apps stay, as each has its own Disconnect.
    if (req.method === 'POST' && path === '/api/leave/all') { store.signOutAll(account.id); if (cookieOf(req)) res.setHeader('Set-Cookie', cookie('', 0)); return json(res, 200, {}); }
    // A yes to sending something to another company is only ever the person's own.
    if (['/api/chat/agree', '/api/make/agree'].includes(path) && !isPersonHere(req)) return json(res, 403, { problem: 'That only works on our own pages.' });
    const one = /^\/api\/creations\/([0-9a-f-]{36})$/.exec(path)?.[1];
    if (path === '/mcp') { if (req.method !== 'POST') return json(res, 405, { problem: 'Post only.' }); const answer = await mcp(account.id, await read(req)); return answer ? json(res, 200, answer) : json(res, 202, null); }
    if (req.method === 'GET' && path === '/api/studio') return json(res, 200, { name: account.name, cents: account.cents, models: studio.models(), creations: studio.list(account.id) });
    if (req.method === 'GET' && path === '/api/creations') return json(res, 200, { cents: account.cents, creations: studio.list(account.id), agreed: store.agreedMaking(account.id) });
    if (req.method === 'POST' && path === '/api/price') return json(res, 200, { cents: studio.price(await read(req)) });
    if (req.method === 'POST' && path === '/api/make') return json(res, 200, await studio.make(account.id, await read(req), { fromApp: Boolean(passOf(req)) }));
    // The yes the iPhone app asks for before anything goes to fal.
    if (path === '/api/make/agree' && ['POST', 'DELETE'].includes(req.method)) { if (req.method === 'POST') store.agreeMaking(account.id); else store.disagreeMaking(account.id); return json(res, 200, {}); }
    if (req.method === 'DELETE' && one) return (await studio.remove(account.id, one)) ? json(res, 200, {}) : json(res, 404, { problem: 'That one can’t be removed.' });
    if (['/api/ads', '/api/today', '/api/changes'].includes(path) || path.startsWith('/api/ads/')) return adsApi(req, res, path, account);
    if (path === '/api/devices' && ['POST', 'DELETE'].includes(req.method)) return deviceApi(req, res, account);
    if (/^\/api\/chats?(\/|$)/.test(path)) return chatApi(req, res, path, account);
    if (/^\/api\/(account|connect|billing|apple)(\/|$)/.test(path)) return accountApi(req, res, path, account);
    return json(res, 404, { problem: 'Not found.' });
  };
  // The phones that get notifications.
  const deviceApi = async (req, res, account) => {
    const { token, zone } = await read(req, SMALL);
    if (!isPhone(token)) return json(res, 400, { problem: 'That didn’t come through right.' });
    if (req.method === 'DELETE') { store.removeDevice(account.id, token); return json(res, 200, {}); }
    // A phone hears something for as long as its pass works, so it needs one.
    const pass = passOf(req); if (!pass) return json(res, 403, { problem: 'That only works in the iPhone app.' });
    return store.addDevice(account.id, token, typeof zone === 'string' && zone.length <= 100 ? zone : null, pass) ? json(res, 200, {}) : json(res, 401, { problem: 'Sign in first.' });
  };
  // Our own chat. What goes wrong before the answer begins is JSON with a status, and after that it's one of the events.
  const chatApi = async (req, res, path, account) => {
    const one = /^\/api\/chats\/([\w-]+)$/.exec(path)?.[1]; const missing = () => json(res, CHAT_STATUS.missing, { problem: 'That chat isn’t here any more.', code: 'missing' });
    // Taking a yes back and removing a chat work even while the chat is switched off.
    if (req.method === 'DELETE' && path === '/api/chat/agree') { store.disagreeAi(account.id); return json(res, 200, {}); }
    if (req.method === 'DELETE' && one) return store.removeChat(account.id, one) ? json(res, 200, {}) : missing();
    if (!chat) return json(res, CHAT_STATUS.off, { problem: 'Chat isn’t switched on yet.', code: 'off' });
    if (req.method === 'POST' && path === '/api/chat/agree') { store.agreeAi(account.id); return json(res, 200, {}); }
    if (req.method === 'GET' && path === '/api/chats') { const { messages, messagesUsed } = store.planOf(account.id); return json(res, 200, { agreed: store.agreedAi(account.id), chats: store.chats(account.id), messages, messagesUsed, extra: EXTRA_MESSAGE }); }
    if (req.method === 'GET' && one) { const found = chat.read(account.id, one); return found ? json(res, 200, found) : missing(); }
    if (req.method !== 'POST' || path !== '/api/chat') return json(res, 404, { problem: 'Not found.' });
    const { key, chat: into = null, text, pay = false } = await read(req, SMALL);
    if (typeof key !== 'string' || typeof text !== 'string' || (into !== null && typeof into !== 'string') || typeof pay !== 'boolean') return json(res, 400, { problem: 'That didn’t come through right.', code: 'bad' });
    const parts = partsTo(res, beatMs);
    try {
      const sent = await chat.send(account.id, { key, chat: into, text, pay }, parts.send);
      // Without any events it's a message we already have, so the app reads that chat instead.
      return res.headersSent || res.destroyed ? res.end() : json(res, 200, sent);
    } catch (error) { if (error.problem) error.status = CHAT_STATUS[error.code] ?? 400; throw error; } finally { parts.stop(); }
  };
  const adsApi = async (req, res, path, account) => {
    if (!ads) return json(res, 503, { problem: 'Ad accounts aren’t switched on yet.' });
    const login = /^\/api\/ads\/logins\/([\w-]+)$/.exec(path)?.[1];
    if (req.method === 'GET' && path === '/api/ads') return json(res, 200, { name: account.name, ...await ads.overview(account.id) });
    if (req.method === 'GET' && path === '/api/today') {
      // Without numbers, the problems and what's waiting for a yes still show.
      const shown = await ads.today(account.id).catch((error) => { if (error.unread) return error.unread; throw error; });
      const held = store.adsOf(account.id); return json(res, 200, { ...shown, alerts: store.alerts(account.id), watchedAt: held?.watchedAt ?? null, unchecked: held?.unchecked === 1 });
    }
    if (req.method === 'GET' && path === '/api/changes') return json(res, 200, { changes: ads.changes(account.id) });
    if (req.method === 'DELETE' && login) { await ads.disconnect(account.id, login); return json(res, 200, {}); }
    if (req.method !== 'POST') return json(res, 404, { problem: 'Not found.' });
    const body = await read(req);
    if (path === '/api/ads/connect') return json(res, 200, await ads.connect(account.id, body.platform, { app: body.app === true }));
    // These two are only here, never in the AI app, so the agent can't raise its own limit or swap ad accounts.
    if (path === '/api/ads/use') { await ads.choose(account.id, body.id, body.used === true); return json(res, 200, {}); }
    if (path === '/api/ads/limit') return json(res, 200, { dailyLimit: await ads.setLimit(account.id, body.amount) });
    if (path === '/api/ads/approve') return json(res, 200, { changes: await ads.approve(account.id, body.ids) });
    if (path === '/api/ads/drop') return json(res, 200, { changes: await ads.drop(account.id, body.ids) });
    return json(res, 404, { problem: 'Not found.' });
  };
  return createServer(async (req, res) => {
    try {
      let path; try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return json(res, 400, { problem: UNCLEAR }); }
      if (path === '/stripe' && req.method === 'POST' && billing) return (await billing.hear(await readRaw(req, 1024 * 1024), req.headers['stripe-signature'])) ? json(res, 200, {}) : json(res, 400, { problem: 'Not signed.' });
      if (path === '/apple' && req.method === 'POST') {
        if (!apple) return json(res, 503, NO_SHOP);
        // Apple sends it again after any answer but a 200.
        let signed; try { signed = JSON.parse((await readRaw(req, 1024 * 1024)).toString())?.signedPayload; } catch (error) { if (error.problem) throw error; }
        return (await apple.hear(signed)) ? json(res, 200, {}) : json(res, 401, { problem: 'Not signed.' });
      }
      if (path === '/claritia' && req.method === 'POST') return reports(await readRaw(req, SMALL), req.headers['claritia-signature']) ? json(res, 200, {}) : json(res, 401, { problem: 'Not signed.' });
      // Where the sign-in page of an ad platform sends people back to. It only ever opens the iPhone app, and passes on nothing.
      if (path === '/app/connected' && req.method === 'GET') { res.writeHead(302, { Location: `punchymango://connected${new URL(req.url, 'http://x').searchParams.has('error') ? '?error=1' : ''}`, 'Cache-Control': 'no-store' }); return res.end(); }
      if (path === '/api/app/about' && req.method === 'GET') return json(res, 200, { oldest, chat: Boolean(chat), ads: Boolean(ads), make: Boolean(studio.on), buy: Boolean(apple) });
      // Something outside opens this every hour, because the host stops a quiet server. Whoever asks, it says nothing and only checks when it's time.
      // Accounts that are still being deleted go on then too.
      if (path === '/api/wake' && ['GET', 'HEAD'].includes(req.method)) { json(res, 200, {}); watch?.wake(); goodbye?.round(); return undefined; }
      if (entry) { await entryApi(req, res, path); if (res.headersSent) return undefined; }
      if (path === '/mcp' || path.startsWith('/api/')) return await api(req, res, path);
      if (!['GET', 'HEAD'].includes(req.method)) return json(res, 405, { problem: 'Not found.' });
      const made = MADE.exec(path)?.[1];
      // A made SVG could carry a script, so it opens in a box where nothing runs.
      if (made) return await sendFile(req, res, join(folder, made), { 'Cache-Control': 'private, max-age=31536000, immutable', 'Content-Security-Policy': `default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox` });
      const post = POST.exec(path)?.[1];
      const page = PAGES[path] ?? (post ? `blog/${post}.html` : null) ?? (FEATURE.test(path) ? `${path.slice(1)}.html` : null) ?? (FOLDERS.test(path) && !path.includes('..') ? normalize(path) : null);
      if (post || /^blog\/(index\.html|sitemap\.xml)$/.test(page)) return await sendBlog(req, res, join(site, page), clock());
      if (LEGAL.test(path) && new URL(req.url, 'http://x').searchParams.has('app')) return await sendLegal(req, res, join(site, page));
      return page ? await sendFile(req, res, join(site, page), page.endsWith('.html') && page !== 'index.html' ? PAGE : { 'Cache-Control': 'no-cache' }) : json(res, 404, { problem: 'Not found.' });
    } catch (error) {
      if (error.problem && !res.headersSent) return json(res, error.status ?? MAKE_STATUS[error.code] ?? 400, { problem: error.problem, code: error.code });
      console.error(req.method, 'failed:', error.name);
      return res.headersSent ? res.end() : json(res, 500, { problem: 'Something broke on our side. Try again.' });
    }
  });
};
