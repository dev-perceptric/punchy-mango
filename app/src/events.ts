import { AppState } from 'react-native';

import type { ChatEvent } from './types';

const LINE_END = 10;
/** The server says something every 15 seconds, if only “: wait”. After this long without anything, nobody is there any more. */
export const SILENT_MS = 40_000;

/** Waits for `work`, but not longer than the server may be silent, and not after `signal` stops it. Time away doesn't count, and the wait begins again at the return. */
export async function inTime<T>(work: Promise<T>, signal?: AbortSignal): Promise<T> {
  let stop = () => {};
  const stopped = new Promise<never>((_, fail) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const wait = (state?: string | null) => {
      if (state === 'inactive') return;
      clearTimeout(timer);
      if (state !== 'background') timer = setTimeout(() => fail(new Error('silent')), SILENT_MS);
    };
    wait(AppState.currentState);
    const moved = AppState.addEventListener('change', wait);
    const leave = () => fail(new Error('stopped'));
    if (signal?.aborted) leave();
    signal?.addEventListener('abort', leave);
    stop = () => { clearTimeout(timer); moved.remove(); signal?.removeEventListener('abort', leave); };
  });
  return Promise.race([work, stopped]).finally(stop);
}

/**
 * The events in a chat answer, as they come. Only whole lines are turned into text, so a letter or an emoji that
 * comes in two parts is never broken. Lines without an event, such as “: wait”, are skipped. Throws when the line goes silent.
 */
export async function* readEvents(stream: ReadableStream<Uint8Array>, signal?: AbortSignal): AsyncGenerator<ChatEvent> {
  const reader = stream.getReader();
  const words = new TextDecoder();
  let begun: Uint8Array[] = [];
  try {
    for (;;) {
      const { done, value } = await inTime(reader.read(), signal);
      if (done) return;
      let from = 0;
      for (let end = value.indexOf(LINE_END); end >= 0; end = value.indexOf(LINE_END, from)) {
        const event = eventIn(words.decode(joined([...begun, value.subarray(from, end)])));
        begun = [];
        from = end + 1;
        if (event) yield event;
      }
      if (from < value.length) begun.push(value.slice(from));
    }
  } finally {
    // Also when whoever listens stops halfway.
    reader.cancel().catch(() => {});
  }
}

function joined(parts: Uint8Array[]) {
  const all = new Uint8Array(parts.reduce((size, part) => size + part.length, 0));
  let at = 0;
  for (const part of parts) { all.set(part, at); at += part.length; }
  return all;
}

function eventIn(line: string): ChatEvent | null {
  if (!line.startsWith('data:')) return null;
  try {
    const event = JSON.parse(line.slice(5));
    return typeof event?.type === 'string' ? event : null;
  } catch {
    return null;
  }
}
