// Talks to Zernio's API v2, which holds the connections to every ad platform. Docs: https://docs.zernio.com
// The key only ever goes to Zernio, in a header, and errors never repeat it.
import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';

const API = 'https://api.zernio.com/v2';
const ASK_MS = 60_000;
// Zernio takes 20 lists at once and a number of requests a minute, from all our customers together: https://docs.zernio.com/guides/v2-limits
// So this many reads go out at once, and the rest wait in line. What goes first may go a little over that, still under 20.
const AT_ONCE = 12;
const AHEAD = 4;
// How often a busy Zernio is asked again, and how long one piece of work may wait for its turn and for that.
const TRIES = 3;
const WAIT_MS = 30_000;
export const BUSY = 'We’re a bit busy. Try again in a minute.';

export class ZernioError extends Error {
  // `scope` is the limit of Zernio's own that refused it. Then nothing was done. A platform that's busy has none.
  constructor(status, code, message, scope) { super(status === 429 ? BUSY : message); this.status = status; this.code = code; this.scope = scope; }
}

// Who a request is for, whether it goes `first`, and until when it may wait. There's one for all, as Node never lets go of these.
const caller = new AsyncLocalStorage();

export const createZernio = (key, fetchImpl = fetch, { waitMs = WAIT_MS } = {}) => {
  const line = []; const running = new Map(); let out = 0; let heldUntil = 0;
  const giveUp = (one) => { line.splice(line.indexOf(one), 1); clearTimeout(one.timer); one.fail(new ZernioError(429, 'rate_limited')); };
  // What goes first, then whoever has the fewest reads out, then whoever came first. While the minute is used up, only what goes first is tried.
  const next = () => {
    const held = heldUntil > Date.now(); if (held) for (const one of line.filter((x) => !x.first && x.until < heldUntil)) giveUp(one);
    for (;;) {
      const free = line.filter((x) => (x.first ? out < AT_ONCE + AHEAD : !held && out < AT_ONCE)); if (!free.length) return;
      const busy = (x) => running.get(x.who) ?? 0; const one = free.reduce((a, b) => ((b.first - a.first || busy(a) - busy(b)) > 0 ? b : a));
      line.splice(line.indexOf(one), 1); clearTimeout(one.timer); out += 1; running.set(one.who, busy(one) + 1); one.go();
    }
  };
  const turn = ({ who, first = false, until }) => new Promise((go, fail) => { const one = { who, first, until, go, fail }; one.timer = setTimeout(() => giveUp(one), Math.max(0, until - Date.now())); line.push(one); next(); });
  const leave = ({ who }) => { out -= 1; const left = running.get(who) - 1; if (left) running.set(who, left); else running.delete(who); next(); };
  const hold = (ms) => { const until = Date.now() + Math.min(ms, ASK_MS); if (until <= heldUntil) return; heldUntil = until; setTimeout(next, until - Date.now() + 1).unref(); next(); };

  const send = async (method, path, { query, body, patience = Infinity } = {}) => {
    const search = new URLSearchParams(Object.entries(query ?? {}).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => [k, String(v)])).toString();
    const me = { until: Date.now() + waitMs, ...caller.getStore() }; const reads = method === 'GET';
    const headers = { Authorization: `Bearer ${key}`, ...(body ? { 'Content-Type': 'application/json' } : {}), ...(reads ? {} : { 'Idempotency-Key': randomUUID() }) };
    for (let tries = 1; ; tries += 1) {
      let response; let answer; if (reads) await turn(me);
      try {
        response = await fetchImpl(`${API}${path}${search ? `?${search}` : ''}`, { method, body: body && JSON.stringify(body), signal: AbortSignal.timeout(ASK_MS), headers });
        answer = await response.json().catch(() => null);
      } catch { throw new ZernioError(0, 'no_answer', 'The ad platform connection did not answer.'); } finally { if (reads) leave(me); }
      if (response.ok) return answer;
      const why = answer?.error; const scope = response.status === 429 ? why?.details?.scope : undefined;
      const error = new ZernioError(response.status, why?.code ?? 'unknown', typeof why?.message === 'string' ? why.message : `The ad platform connection answered ${response.status}.`, scope);
      if (response.status !== 429) throw error;
      const after = Number(response.headers?.get('Retry-After') ?? 1); const wait = after >= 0 ? after * 1000 : 1000; if (scope === 'minute') hold(wait);
      // A write is only sent again when it's certain that nothing was done.
      if (!(reads || scope) || tries > TRIES || wait > patience || Date.now() + wait > me.until) { console.error('Zernio is busy:', scope ?? 'platform'); throw error; }
      await new Promise((done) => { setTimeout(done, wait); });
    }
  };
  return {
    waitMs,
    // Everything `work` asks is for `who`, and together it waits no longer than `wait`.
    as: (who, work, { first = false, wait = waitMs } = {}) => caller.run({ who, first, until: Date.now() + wait }, work),
    // The part of it that can let others go first.
    later: (work) => caller.run({ until: Date.now() + waitMs, ...caller.getStore(), first: false }, work),
    get: (path, query) => send('GET', path, { query }),
    // With `patience`, it isn't sent again after a longer wait than that.
    post: (path, body, { patience } = {}) => send('POST', path, { body, patience }),
    patch: (path, body) => send('PATCH', path, { body }),
    remove: (path) => send('DELETE', path),
    // Checks a write and holds it. Nothing reaches the ad platform until it is confirmed.
    stage: (method, path, body) => send(method, path, { query: { stage: 'true' }, body }),
    // Every row of a list, up to `most`.
    async all(path, query = {}, most = 500) {
      const rows = []; let cursor;
      do { const page = await send('GET', path, { query: { limit: 100, ...query, cursor } }); rows.push(...page.data); cursor = page.pagination?.nextCursor; } while (cursor && rows.length < most);
      return rows;
    },
    // Puts a file where the ad platforms can fetch it, and answers its address.
    async upload(name, type, bytes) {
      const { id, uploadUrl } = await send('POST', '/media/uploads', { body: { filename: name, contentType: type, size: bytes.length } });
      const put = await fetchImpl(uploadUrl, { method: 'PUT', headers: { 'Content-Type': type }, body: bytes, signal: AbortSignal.timeout(5 * ASK_MS) }).catch(() => null);
      if (!put?.ok) throw new ZernioError(put?.status ?? 0, 'upload_failed', 'The picture or video didn’t upload.');
      return (await send('POST', `/media/uploads/${encodeURIComponent(id)}/complete`)).url;
    },
  };
};
