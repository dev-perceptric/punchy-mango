import { fetch as fetchParts } from 'expo/fetch';
import { AppState } from 'react-native';

import { readEvents } from './events';
import { SERVER } from './server';
import type { ChatEvent, DeletionState } from './types';

export const BROKE = 'Something broke. Try again.';
export const PLAN = 'That’s all your plan has for now.';
// Apple doesn't allow sending people to prices on the website, so words with a web address never show. An email address is fine.
const EMAIL = /[\w.+%-]+@[\w.-]+/g;
const ENDINGS = 'com|net|org|io|co|app|dev|ai|shop|store|online|site|info|biz|eu|uk|de|nl|fr|es|ca|au';
const WEB_ADDRESS = new RegExp(`https?://|www\\.|\\b(?:[\\w-]+\\.)+(?:(?:${ENDINGS})\\b|[a-z]{2,}/)`, 'i');
/** Words from the server that may be shown as they are, or null. */
export const showable = (words: unknown) => (typeof words === 'string' && words && !WEB_ADDRESS.test(words.replace(EMAIL, '')) ? words : null);

// Anything that went wrong with a request. `message` can always be shown as it is. Status 0 means no answer came.
export class Problem extends Error {
  constructor(message: string, readonly status: number, readonly code?: string) {
    super(message);
  }
}

// The pass is only held here while the app runs, and in the phone's secure storage (pass.ts).
let pass: string | null = null;
let onEnded: ((code?: string) => void) | null = null;
// Changes with every pass, so work for one person can tell that it's over.
let person = {};
const onSwitch = new Set<(hasPass: boolean) => void>();
function change(value: string | null) {
  if (value === pass) return;
  pass = value;
  person = {};
  onSwitch.forEach((listener) => listener(value !== null));
}
export const setPass = change;
export const hasPass = () => pass !== null;

/** Puts the pass out of use, and answers what it was. */
export const takePass = () => { const was = pass; change(null); return was; };
/** Answers a function that says whether the same person is still signed in. */
export const samePerson = () => { const now = person; return () => now === person; };
/** Called at once when a pass goes out of use, with false, and when one comes into use, with true. */
export const onPersonSwitch = (listener: (hasPass: boolean) => void) => { onSwitch.add(listener); };
/** Called once when the server no longer knows the pass, however many requests find out at the same time. `code` is there when the server says why. */
export const onPassEnded = (listener: ((code?: string) => void) | null) => { onEnded = listener; };

// A request that hangs is given up on, which says nothing about whether the server did it. Our server waits up to a minute for
// an ad platform, so whatever changes something gets that long.
const READ_MS = 30_000;
const CHANGE_MS = 60_000;
// Photos take long on a slow line, so each megabyte after the first adds 20 seconds. Our server stops listening after 5 minutes.
const changeMs = (sent = '') => Math.min(300_000, CHANGE_MS + Math.max(0, sent.length - 1e6) / 50);

// The iPhone stops the app a little after someone leaves it. An answer that came in meanwhile gets this long after they're back.
const MOMENT_MS = 5_000;
let isAway = AppState.currentState === 'background';
const clocks = new Set<() => void>();
AppState.addEventListener('change', (state) => {
  // Something over the app, such as a phone call, doesn't stop it.
  if (state === 'inactive' || (state === 'background') === isAway) return;
  isAway = !isAway;
  clocks.forEach((move) => move());
});

/** Fails when it takes too long, without the time in the background. `stop` is called then. It gets `moment` at least after they're back. */
export function inTime<T>(work: Promise<T>, ms: number, stop?: () => void, moment = MOMENT_MS): Promise<T> {
  let late: ReturnType<typeof setTimeout> | undefined;
  let left = ms;
  let move = () => {};
  const tooLong = new Promise<never>((_, fail) => {
    let since = 0;
    const count = () => {
      since = Date.now();
      late = setTimeout(() => { fail(new Error('Too long')); stop?.(); }, left);
    };
    move = () => {
      clearTimeout(late);
      if (isAway) left -= Date.now() - since;
      else {
        left = Math.max(left, moment);
        count();
      }
    };
    if (!isAway) count();
  });
  clocks.add(move);
  return Promise.race([work, tooLong]).finally(() => { clearTimeout(late); clocks.delete(move); });
}

const NO_ANSWER = () => new Problem('No connection. Try again.', 0, 'offline');
const requestFor = (method: string, body: object | undefined, sentWith: string | null) => ({
  method,
  credentials: 'omit' as const,
  headers: { ...(body && { 'Content-Type': 'application/json' }), ...(sentWith && { Authorization: `Bearer ${sentWith}` }) },
  body: body && JSON.stringify(body),
});

async function ask<T>(method: string, path: string, body?: object, sentWith = pass): Promise<T> {
  let response: Response;
  let text: string;
  const giveUp = new AbortController();
  const request = requestFor(method, body, sentWith);
  try {
    [response, text] = await inTime((async () => {
      const answer = await fetch(SERVER + path, { ...request, signal: giveUp.signal });
      return [answer, await answer.text()] as const;
    })(), method === 'GET' ? READ_MS : changeMs(request.body), () => giveUp.abort());
  } catch {
    throw NO_ANSWER();
  }
  return answerIn<T>(response, text, sentWith);
}

/** What the server said, or a Problem. */
function answerIn<T>({ status, ok }: { status: number; ok: boolean }, text: string, sentWith: string | null) {
  const said = read(text);
  const { problem, code } = (said ?? {}) as { problem?: unknown; code?: string };
  // A late answer about an old pass says nothing about the one in use now.
  if (status === 401 && sentWith && sentWith === pass) {
    change(null);
    onEnded?.(code);
  }
  if (ok && said) return said as T;
  if (code === 'plan') throw new Problem(PLAN, status, code);
  throw new Problem(showable(problem) ?? BROKE, status, code);
}

/** Sends something that's answered in parts. Answers the events as they come, or what the server said when there are none. */
async function askForParts<T>(path: string, body: object, signal: AbortSignal): Promise<{ events: AsyncGenerator<ChatEvent> } | { said: T }> {
  const sentWith = pass;
  let response: Awaited<ReturnType<typeof fetchParts>>;
  let text: string | null;
  const giveUp = new AbortController();
  const stop = () => giveUp.abort();
  signal.addEventListener('abort', stop);
  try {
    // A stream only has to begin in time, and events.ts notices when it goes silent. Anything else has to be whole.
    // The iPhone may have cut off an answer that takes long, so the wait begins again at the return, as in events.ts.
    [response, text] = await inTime((async () => {
      const answer = await fetchParts(SERVER + path, { ...requestFor('POST', body, sentWith), signal: giveUp.signal });
      const isStream = answer.ok && answer.body && /^text\/event-stream\b/.test(answer.headers.get('content-type') ?? '');
      return [answer, isStream ? null : await answer.text()] as const;
    })(), CHANGE_MS, stop, CHANGE_MS);
    if (text === null) return { events: readEvents(response.body!, signal) };
  } catch {
    throw NO_ANSWER();
  }
  return { said: answerIn<T>(response, text, sentWith) };
}

function read(text: string): object | null {
  try {
    return Object(JSON.parse(text));
  } catch {
    return null;
  }
}

export const api = {
  get: <T>(path: string) => ask<T>('GET', path),
  post: <T>(path: string, body: object = {}) => ask<T>('POST', path, body),
  stream: askForParts,
  remove: <T>(path: string, body?: object) => ask<T>('DELETE', path, body),
  /** Without a pass, as that ends with the account. */
  howDeletionWent: (id: string) => ask<DeletionState>('POST', '/api/account/deletion', { id }, null),
};

// The pass goes along in a header, so only to our own files.
const FILE = /^\/files\/[0-9a-f]{36}\.\w+$/;
/** Where a picture, video or sound of theirs plays from, or null for anything that isn't a file of ours, and while nobody is signed in. */
export const fileSource = (file: string | null) => (pass && file && FILE.test(file) ? { uri: SERVER + file, headers: { Authorization: `Bearer ${pass}` } } : null);

/**
 * Ends a pass that's out of use. True once the server has answered for good, false when it has to be asked again.
 * `device` is this phone's address for notifications, for when someone signs out right now.
 */
export const endPass = (old: string, device?: string | null) => ask('POST', '/api/app/leave', device ? { device } : {}, old).then(() => true, (problem: Problem) => problem.status === 401);
