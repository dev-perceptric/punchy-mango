import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { onPersonSwitch } from './api';
import { moveDraft, NEW_CHAT, readDraft, saveDraft } from './phone';

// What's typed in one place, for everyone who shows it: the field on Home and the one in a new chat are the same. A chat that's closed
// with a message on its way keeps its place, so the message still leaves the field once the server has it.
type Place = {
  /** Null until it's read. */
  text: string | null;
  /** The message that was tried, with its key. */
  tried: { text: string; key: string } | null;
  /** How many fields show it. */
  fields: number;
  /** Goes up with every change, so something older that was read doesn't come over it. */
  n: number;
  reading: Promise<void>;
  readers: Set<() => void>;
};
const places = new Map<string, Place>();
onPersonSwitch(() => places.clear());

const nameFor = (owner: string, where: string) => `${owner}\n${where}`;
function placeOf(owner: string, where: string) {
  const name = nameFor(owner, where);
  const found = places.get(name) ?? { text: null, tried: null, fields: 0, n: 0, reading: Promise.resolve(), readers: new Set() };
  places.set(name, found);
  return found;
}
function write(place: Place, text: string | null) {
  place.text = text;
  place.n += 1;
  place.readers.forEach((reader) => reader());
}
function read(place: Place, owner: string, where: string) {
  const { n } = place;
  place.reading = readDraft(owner, where).then((kept) => {
    if (place.n !== n) return;
    place.tried = kept?.key ? { text: kept.text.trim(), key: kept.key } : null;
    write(place, kept?.text ?? '');
  });
}
const keyFor = ({ tried }: Place, text: string) => (tried?.text === text.trim() ? tried.key : undefined);
function change(place: Place, owner: string, where: string, text: string) {
  write(place, text);
  return saveDraft(owner, where, { text, key: keyFor(place, text) });
}

/** The place for a field that's about to show. When nobody showed it until now, what the phone kept counts. */
function openPlace(owner: string, where: string) {
  const place = placeOf(owner, where);
  if (place.fields) return place;
  place.text = null;
  read(place, owner, where);
  return place;
}

/** Counts one more field for as long as it's there. */
function show(place: Place) {
  place.fields += 1;
  return () => { place.fields -= 1; };
}

/** Puts other words in a field, which may show right now. */
export const fillDraft = (owner: string, where: string, text: string) => change(placeOf(owner, where), owner, where, text);

/** Takes what was typed in a chat, or for one, to a new one. See `moveDraft`. */
export async function carryDraft(owner: string, from: string | null, more: string) {
  await moveDraft(owner, from, more);
  const [old, next] = [from ? places.get(nameFor(owner, from)) : undefined, places.get(nameFor(owner, NEW_CHAT))];
  if (old) { old.tried = null; write(old, ''); }
  if (!next) return;
  read(next, owner, NEW_CHAT);
  await next.reading;
}

/** What's typed in a chat and not sent yet. It's kept on the phone with every letter, for this person and this chat. */
export function useDraft(owner: string, chat: string | null) {
  const [place, setPlace] = useState(() => openPlace(owner, chat ?? NEW_CHAT));
  // A talk can outlive its screen, so this is read from there too.
  const at = useRef({ place, where: chat ?? NEW_CHAT, isShown: false });
  const text = useSyncExternalStore(useCallback((reader) => { place.readers.add(reader); return () => { place.readers.delete(reader); }; }, [place]), () => place.text);

  useEffect(() => {
    const mine = at.current;
    mine.isShown = true;
    const leave = show(place);
    return () => { mine.isShown = false; leave(); };
  }, [place]);

  const set = useCallback((next: string) => change(at.current.place, owner, at.current.where, next), [owner]);

  /** The message that was tried before, with the key it goes with. */
  const tried = useCallback(() => at.current.place.tried, []);

  /** Keeps the key for a message that's about to go, when it's the one in the field. */
  const keep = useCallback(async (sent: string, key: string) => {
    const { place: now } = at.current;
    if (now.text?.trim() !== sent) { now.tried = null; return; }
    now.tried = { text: sent, key };
    await set(now.text);
  }, [set]);

  /** The server has the message, so only what was typed after it stays. */
  const taken = useCallback(async (sent: string, into: string) => {
    const { place: was, where: from, isShown } = at.current;
    if (was.text === null) await was.reading;
    const now = was.text ?? '';
    const isTried = was.tried?.text === sent;
    const rest = isTried && now.trimStart().startsWith(sent) ? now.trimStart().slice(sent.length).trimStart() : now;
    // It can also be an earlier one that turns up now, while another one waits here with its own key.
    if (isTried) was.tried = null;
    // What someone typed since they left was for a new chat.
    if (from === into || !isShown) return void change(was, owner, from, rest);
    const next = placeOf(owner, into);
    next.tried = was.tried;
    was.tried = null;
    at.current.place = next;
    at.current.where = into;
    change(was, owner, from, '');
    change(next, owner, into, rest);
    setPlace(next);
  }, [owner]);

  return { text, change: set, tried, keep, taken };
}
