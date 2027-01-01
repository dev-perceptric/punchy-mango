// Talks to fal's queue. fal is asked not to keep the request and to delete its files after an hour.
// Errors never repeat what was asked for, and the key only ever goes to fal's queue.
const QUEUE = 'https://queue.fal.run';
const KEEP_SECONDS = 60 * 60;
const ASK_MS = 60_000;
const DOWNLOAD_MS = 5 * 60_000;

export class FalError extends Error {
  // `refused` means the model turned the request down. Asking again the same way won't help.
  // `blocked` means a safety check did.
  constructor(refused, why, blocked = false) { super(why); this.refused = refused; this.blocked = blocked; }
}

const isQueue = (address) => URL.canParse(address) && new URL(address).origin === QUEUE;
const isFile = (address) => { if (!URL.canParse(address)) return false; const u = new URL(address); return u.protocol === 'https:' && (u.hostname === 'fal.media' || u.hostname.endsWith('.fal.media')); };

export const createFal = (key, fetchImpl = fetch) => {
  const headers = { Authorization: `Key ${key}`, 'X-Fal-Store-IO': '0', 'X-Fal-Object-Lifecycle-Preference': JSON.stringify({ expiration_duration_seconds: KEEP_SECONDS }) };
  const send = async (url, body) => {
    if (!isQueue(url)) throw new FalError(false, 'not a fal address');
    let response;
    try {
      response = await fetchImpl(url, { method: body ? 'POST' : 'GET', headers: { ...headers, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(ASK_MS) });
    } catch { throw new FalError(false, 'fal did not answer'); }
    if (!response.ok) {
      const refused = [400, 422].includes(response.status);
      // The body can repeat what was asked for, so only the kind of problem is taken from it: https://fal.ai/docs/documentation/model-apis/errors
      const detail = refused ? (await response.json().catch(() => null))?.detail : await response.body?.cancel().catch(() => {});
      throw new FalError(refused, `fal answered ${response.status}`, Array.isArray(detail) && detail.some((one) => one?.type === 'content_policy_violation'));
    }
    return response.json();
  };
  return {
    // Answers the job's own address, which `news` then asks about.
    async start({ path, input }) {
      const job = (await send(`${QUEUE}/${path}`, input))?.response_url;
      if (!isQueue(job)) throw new FalError(false, 'no job in the answer');
      return job;
    },
    // null while it's still being made, then the address of the finished file.
    async news(job) {
      const state = await send(`${job}/status`);
      if (state?.status !== 'COMPLETED') return null;
      // A job that failed is "completed" too, and says why only here.
      const answer = await send(job);
      // Some models answer with a blacked-out picture and say so here.
      if ([answer?.has_nsfw_concepts].flat().includes(true)) throw new FalError(true, 'blocked', true);
      const file = answer?.images?.[0] ?? answer?.image ?? answer?.video ?? answer?.audio;
      const url = Array.isArray(file) ? file[0]?.url : file?.url;
      if (!isFile(url)) throw new FalError(false, 'no file in the answer');
      return url;
    },
    async download(url) {
      if (!isFile(url)) throw new FalError(false, 'not a fal file');
      const response = await fetchImpl(url, { signal: AbortSignal.timeout(DOWNLOAD_MS) });
      if (!response.ok) throw new FalError(false, `the file answered ${response.status}`);
      return Buffer.from(await response.arrayBuffer());
    },
  };
};
