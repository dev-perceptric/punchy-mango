// Getting in: a code by email for people, and a sign-in for the AI apps they connect (OAuth 2.1, as MCP asks for).
import { createHash, randomBytes, randomInt } from 'node:crypto';
import { readJson } from './links.mjs';
import { addressOf } from './mail.mjs';

const MINUTE_MS = 60_000; const HOUR_MS = 60 * MINUTE_MS; const DAY_MS = 24 * HOUR_MS;
const CODE_MS = 10 * MINUTE_MS;
// Codes one place can get, and everyone together. An office or a mobile network can be one place, and people stay signed in for weeks.
const PLACE_HOUR = 40; const PLACE_DAY = 60; const ALL_DAY = 5000; const NEARLY = 4000;
const MOST_TRIES = 5;
const SESSION_MS = 60 * DAY_MS;
const GRANT_MS = MINUTE_MS;
const ACCESS_MS = HOUR_MS;
const REFRESH_MS = 90 * DAY_MS;
const TWICE_MS = MINUTE_MS;

const no = (problem, code = 'bad', status = 400) => Object.assign(new Error(problem), { problem, code, status });
const word = (bytes = 32) => randomBytes(bytes).toString('base64url');

// Counts how often something happened lately, in memory. A restart forgets, which is fine for slowing people down. Without `adds` it only
// looks. When it's full, what ran out makes room. If nothing did, new keys are refused for now, so the ones it has keep their limits.
const MOST_KEYS = 50_000;
const SWEEP_MS = 1000;
export const createCounter = (now = Date.now) => {
  const seen = new Map(); let swept = -Infinity;
  // Going through all of them takes a moment, so not for every request.
  const sweep = (at) => { if (at < swept + SWEEP_MS) return; swept = at; for (const [key, { until }] of seen) if (until <= at) seen.delete(key); };
  return (key, most, ms, adds = true) => {
    const at = now(); const held = seen.get(key);
    if (!held && seen.size >= MOST_KEYS) { sweep(at); if (seen.size >= MOST_KEYS) return false; }
    const times = held?.times.filter((t) => t > at - ms) ?? [];
    if (times.length >= most) return false;
    if (adds) seen.set(key, { times: [...times, at], until: at + ms });
    return true;
  };
};

const letter = (code) => ({
  subject: `${code} is your Punchy Mango code`,
  text: `Your code is ${code}\n\nType it on the page where you signed in. It works for 10 minutes.\n\nDidn't ask for this? You can ignore it. Nobody gets in without the code.`,
  html: `<div style="background:#fffefb;padding:32px 20px;font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;color:#130f0c"><div style="max-width:440px;margin:0 auto"><p style="font-size:20px;font-weight:700;margin:0 0 24px">Punchy Mango</p><p style="font-size:16px;margin:0 0 12px">Your code is</p><p style="background:#fff0b8;border-radius:14px;padding:18px 20px;font-size:34px;font-weight:700;letter-spacing:6px;margin:0 0 20px">${code}</p><p style="font-size:16px;line-height:1.5;margin:0 0 12px">Type it on the page where you signed in. It works for 10 minutes.</p><p style="font-size:14px;line-height:1.5;color:#6b6253;margin:0">Didn’t ask for this? You can ignore it. Nobody gets in without the code.</p></div></div>`,
});

// Where an app may send people back to: a secure page, their own computer, or the app itself through its own kind of link.
const LOCAL = ['localhost', '127.0.0.1', '[::1]'];
const NEVER = ['javascript:', 'data:', 'vbscript:', 'file:', 'blob:', 'about:', 'ftp:', 'ws:', 'wss:', 'view-source:'];
const goodReturn = (value) => {
  if (typeof value !== 'string' || value.length > 2000 || !URL.canParse(value)) return false;
  const u = new URL(value);
  if (u.hash || u.username || u.password) return false;
  return u.protocol === 'https:' || (u.protocol === 'http:' ? LOCAL.includes(u.hostname) : !NEVER.includes(u.protocol));
};
// On someone's own computer the port changes each time, so it isn't compared.
const sameReturn = (known, asked) => {
  if (known === asked) return true;
  const [a, b] = [new URL(known), new URL(asked)];
  return a.protocol === 'http:' && b.protocol === 'http:' && LOCAL.includes(a.hostname) && a.hostname === b.hostname && a.pathname === b.pathname && a.search === b.search;
};
const nameOf = (value) => (typeof value === 'string' && value.trim() ? value.replace(/[\p{C}<>]/gu, ' ').trim().slice(0, 60) : null);
const appFrom = (id, about) => {
  const returns = Array.isArray(about?.redirect_uris) ? about.redirect_uris : [];
  if (!returns.length || returns.length > 20 || !returns.every(goodReturn)) return null;
  return { id, name: nameOf(about.client_name) ?? 'An AI app', returns };
};

export const createEntry = ({ store, publicUrl, mail = null, read = readJson, now = Date.now }) => {
  // Apps sign up without an email, so they're counted apart and can't take the room of the codes.
  const count = createCounter(now); const countApps = createCounter(now);
  const resource = `${publicUrl}/mcp`;
  const met = new Map();
  // An app is either one that signed itself up here, or a web address that describes it.
  const appOf = async (id) => {
    if (typeof id !== 'string' || !id) return null;
    if (!id.startsWith('https://')) return store.app(id);
    const held = met.get(id);
    if (held && held.until > now()) return held.app;
    if (!URL.canParse(id) || new URL(id).pathname === '/' || !count('read', 120, MINUTE_MS)) return null;
    const about = await read(id).catch(() => null); const app = about?.client_id === id ? appFrom(id, about) : null;
    if (met.size > 1000) met.clear();
    if (app) met.set(id, { app, until: now() + HOUR_MS });
    return app;
  };
  const checked = async (asked) => {
    const app = await appOf(asked.client_id);
    if (!app) throw no('We don’t know the app that sent you here. Go back to it and connect again.');
    if (!goodReturn(asked.redirect_uri) || !app.returns.some((r) => sameReturn(r, asked.redirect_uri))) throw no('The app that sent you here gave a wrong address, so we stopped. Go back to it and connect again.');
    if (asked.response_type !== 'code' || asked.code_challenge_method !== 'S256' || !/^[\w-]{43}$/.test(asked.code_challenge ?? '')) throw no('That app asked in a way we can’t accept. Update it and connect again.');
    if (asked.resource && ![resource, publicUrl].includes(String(asked.resource).replace(/\/$/, ''))) throw no('That app asked for something that isn’t here.');
    return app;
  };
  const back = (asked, values) => { const u = new URL(asked.redirect_uri); for (const [k, v] of Object.entries({ ...values, state: asked.state, iss: publicUrl })) if (typeof v === 'string') u.searchParams.set(k, v); return u.href; };
  const passes = (account, { app, appName, connection }) => {
    const [access, refresh] = [`pma_${word()}`, `pmr_${word()}`];
    store.addPass({ pass: access, kind: 'access', account, app, appName, connection, until: now() + ACCESS_MS });
    store.addPass({ pass: refresh, kind: 'refresh', account, app, appName, connection, until: now() + REFRESH_MS });
    return { access_token: access, token_type: 'Bearer', expires_in: ACCESS_MS / 1000, refresh_token: refresh };
  };
  const wrong = (error, about) => ({ status: 400, body: { error, error_description: about } });

  return {
    open: Boolean(mail),
    async sendCode(value, from) {
      if (!mail) throw no('Sign-up isn’t open yet. Come back soon.', 'closed', 503);
      const email = addressOf(value);
      if (!email) throw no('That doesn’t look like an email address.');
      // All limits are looked at first, and only a code that's sent counts. So asking in vain fills nothing up.
      const limits = [[`email:${email}`, 6, HOUR_MS], [`from:${from}`, PLACE_HOUR, HOUR_MS], ['all', ALL_DAY, DAY_MS]]; const today = [`day:${from}`, PLACE_DAY, DAY_MS];
      if (!count(`soon:${email}`, 1, 25_000, false)) throw no('We just sent one. Give it a moment, then check your spam folder too.', 'slow', 429);
      if (!limits.every((limit) => count(...limit, false))) throw no('That’s a lot of codes. Try again in an hour.', 'slow', 429);
      if (!count(...today, false)) throw no('That’s a lot of codes from your network today. Try again tomorrow, or from another network.', 'slow', 429);
      for (const limit of [[`soon:${email}`, 1, 25_000], ...limits, today]) count(...limit);
      if (!count('all', NEARLY, DAY_MS, false) && count('told', 1, DAY_MS)) console.error(`${NEARLY} of ${ALL_DAY} codes for one day are used. After that nobody gets one for a while.`);
      const code = String(randomInt(1_000_000)).padStart(6, '0');
      store.setCode(email, code, now() + CODE_MS);
      try { await mail({ to: email, ...letter(code) }); } catch (error) { console.error('A code wasn’t sent:', error.message); if (error.blocked) throw no('Emails to that address came back before, so we can’t send one. Use another address, or write to support@punchymango.com.', 'blocked', 422); throw no('We couldn’t send the email. Try again in a minute.', 'mail', 502); }
      return { email };
    },
    // Answers the word that keeps this browser signed in.
    checkCode(value, code) {
      const email = addressOf(value);
      if (!email || typeof code !== 'string' || !store.useCode(email, code.replace(/\D/g, ''), MOST_TRIES)) throw no('That code isn’t right, or it’s too old. Ask for a new one if it keeps happening.');
      const session = word(); store.signIn(email, session, now() + SESSION_MS);
      return { session, seconds: SESSION_MS / 1000 };
    },

    about: {
      resource: { resource, authorization_servers: [publicUrl], bearer_methods_supported: ['header'], resource_name: 'Punchy Mango' },
      server: { issuer: publicUrl, authorization_endpoint: `${publicUrl}/connect`, token_endpoint: `${publicUrl}/oauth/token`, registration_endpoint: `${publicUrl}/oauth/register`, response_types_supported: ['code'], grant_types_supported: ['authorization_code', 'refresh_token'], code_challenge_methods_supported: ['S256'], token_endpoint_auth_methods_supported: ['none'], client_id_metadata_document_supported: true, authorization_response_iss_parameter_supported: true },
    },
    register(about, from) {
      if (!countApps(from, 200, HOUR_MS)) return { status: 429, body: { error: 'temporarily_unavailable' } };
      const app = appFrom(word(16), about);
      if (!app) return wrong('invalid_redirect_uri', 'Every redirect_uri has to be https, on this computer, or the app’s own.');
      store.addApp(app);
      return { status: 201, body: { client_id: app.id, client_id_issued_at: Math.floor(now() / 1000), client_name: app.name, redirect_uris: app.returns, grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], token_endpoint_auth_method: 'none' } };
    },
    async ask(asked) { const app = await checked(asked); const u = new URL(asked.redirect_uri); return { app: app.name, to: LOCAL.includes(u.hostname) ? 'this computer' : u.protocol === 'https:' ? u.hostname : `the app on this computer (${u.protocol.slice(0, -1)})` }; },
    async allow(account, asked, yes) {
      const app = await checked(asked);
      if (!yes) return back(asked, { error: 'access_denied' });
      const code = word();
      store.addPass({ pass: code, kind: 'grant', account, app: app.id, appName: app.name, connection: word(9), until: now() + GRANT_MS, more: { to: asked.redirect_uri, challenge: asked.code_challenge } });
      return back(asked, { code });
    },
    token(asked) {
      if (asked.grant_type === 'authorization_code') {
        const p = store.usePass(String(asked.code ?? ''), 'grant');
        const proof = createHash('sha256').update(String(asked.code_verifier ?? '')).digest('base64url');
        if (!p || p.app !== asked.client_id || p.more.to !== asked.redirect_uri || p.more.challenge !== proof) return wrong('invalid_grant', 'That code doesn’t work any more.');
        return { status: 200, body: passes(p.account, p) };
      }
      if (asked.grant_type === 'refresh_token') {
        const p = store.usePass(String(asked.refresh_token ?? ''), 'refresh', TWICE_MS);
        return p && (!asked.client_id || p.app === asked.client_id) ? { status: 200, body: passes(p.account, p) } : wrong('invalid_grant', 'Sign in again.');
      }
      return wrong('unsupported_grant_type', 'Use authorization_code or refresh_token.');
    },
  };
};
