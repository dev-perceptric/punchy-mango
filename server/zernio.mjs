// Talks to Zernio's API v2: connects social accounts and publishes posts. Docs: https://docs.zernio.com/quickstart.mdx
// The key only ever goes to Zernio, in a header, and errors never repeat it.
import { createHash } from 'node:crypto';

const API = 'https://api.zernio.com/v2';
const ASK_MS = 60_000;

export class ZernioError extends Error {
  constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}

// The same post always gets the same key, so sending it again after a lost answer can't publish it twice.
const sameKey = (body) => createHash('sha256').update(JSON.stringify(body)).digest('hex');

export const createZernio = (key, fetchImpl = fetch) => {
  const send = async (method, path, body, idempotencyKey) => {
    let response;
    try {
      response = await fetchImpl(API + path, { method, headers: { Authorization: `Bearer ${key}`, ...(body ? { 'Content-Type': 'application/json' } : {}), ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(ASK_MS) });
    } catch { throw new ZernioError(0, 'no_answer', 'Zernio did not answer.'); }
    const answer = await response.json().catch(() => null);
    if (!response.ok) { const why = answer?.error ?? answer; throw new ZernioError(response.status, why?.code ?? 'unknown', typeof why?.message === 'string' ? why.message : `Zernio answered ${response.status}.`); }
    return answer;
  };
  const part = encodeURIComponent;
  const imagePost = ({ platform, accountId, image, words }) => {
    if (!URL.canParse(image) || new URL(image).protocol !== 'https:') throw new ZernioError(0, 'bad_image', 'The picture needs to be an https link.');
    return { content: words, mediaItems: [{ type: 'image', url: image }], platforms: [{ platform, accountId }], publishNow: true };
  };
  return {
    profiles: async () => (await send('GET', '/profiles?limit=100')).data,
    accounts: async () => (await send('GET', '/accounts?limit=100')).data,
    // Answers an `authUrl` for the person to open. It works for 3 hours.
    connect: (platform, profileId) => send('POST', '/connections', { platform, profileId }),
    connection: (id) => send('GET', `/connections/${part(id)}`),
    // For a login that offers a choice, such as which Page to use.
    choose: (id, optionIds) => send('POST', `/connections/${part(id)}/complete`, { optionIds }),
    // Goes live straight away. Only call it after the person has said yes to the words and the picture.
    publish: (post) => { const body = imagePost(post); return send('POST', '/posts', body, sameKey(body)); },
    post: (id) => send('GET', `/posts/${part(id)}`),
  };
};
