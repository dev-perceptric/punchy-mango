// Talks to Zernio's API v2, which holds the connections to every ad platform. Docs: https://docs.zernio.com
// The key only ever goes to Zernio, in a header, and errors never repeat it.
import { randomUUID } from 'node:crypto';

const API = 'https://api.zernio.com/v2';
const ASK_MS = 60_000;

export class ZernioError extends Error {
  constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}

export const createZernio = (key, fetchImpl = fetch) => {
  const send = async (method, path, { query, body } = {}) => {
    const search = new URLSearchParams(Object.entries(query ?? {}).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => [k, String(v)])).toString();
    let response;
    try {
      response = await fetchImpl(`${API}${path}${search ? `?${search}` : ''}`, {
        method, body: body && JSON.stringify(body), signal: AbortSignal.timeout(ASK_MS),
        headers: { Authorization: `Bearer ${key}`, ...(body ? { 'Content-Type': 'application/json' } : {}), ...(method === 'GET' ? {} : { 'Idempotency-Key': randomUUID() }) },
      });
    } catch { throw new ZernioError(0, 'no_answer', 'The ad platform connection did not answer.'); }
    const answer = await response.json().catch(() => null);
    if (response.ok) return answer;
    const why = answer?.error;
    throw new ZernioError(response.status, why?.code ?? 'unknown', typeof why?.message === 'string' ? why.message : `The ad platform connection answered ${response.status}.`);
  };
  return {
    get: (path, query) => send('GET', path, { query }),
    post: (path, body) => send('POST', path, { body }),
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
