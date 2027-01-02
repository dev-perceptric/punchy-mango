import { queryOptions, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { addNetworkStateListener } from 'expo-network';
import { useFocusEffect, useIsFocused } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { AccessibilityInfo, AppState } from 'react-native';

import { accountQuery } from './account';
import { api, BROKE, onPersonSwitch, Problem, samePerson } from './api';
import { askFresh } from './fresh';
import { readDraft, readOpenMake, readOwner, readPayer, restOpenMake, saveDraft, saveOpenMake, type OpenMake } from './phone';
import { credit } from './say';
import type { Creation, Creations, Made, Price, Studio, StudioModel } from './types';
import { ICONS, type Icon } from './ui/icons';

// Making pictures, videos and sound, paid from someone's credit. The website has the same under Studio.

/** Studio's own names and questions. */
export const KINDS: Record<string, { name: string; about: string; icon: Icon; asks: string; example: string }> = {
  picture: { name: 'Picture', about: 'From your words, and from photos you add', icon: ICONS.picture, asks: 'What should it show?', example: 'A bottle of mango hot sauce on a red table, hard summer light, a hand reaching in' },
  video: { name: 'Video', about: 'A short clip, also from a picture', icon: ICONS.video, asks: 'What happens?', example: 'The camera pushes in slowly while sauce drips onto a taco' },
  talking: { name: 'Talking ad', about: 'The person in your photo says your words', icon: ICONS.talking, asks: 'What do they say?', example: 'Okay, I put this on everything now. Sweet first, then it bites back.' },
  voice: { name: 'Voice', about: 'Your words, read out loud', icon: ICONS.voice, asks: 'What should it say?', example: 'Sweet first. Then it bites back. Sunny’s mango hot sauce.' },
  music: { name: 'Music', about: 'A tune to go with your ad', icon: ICONS.music, asks: 'What should it sound like?', example: 'Sunny surf guitar with handclaps, no singing, 20 seconds' },
  sound: { name: 'Sound', about: 'One short effect, such as a sizzle', icon: ICONS.sound, asks: 'What’s the sound?', example: 'Hot pan sizzle, close up' },
  fix: { name: 'Fix', about: 'Does something to a picture you have', icon: ICONS.fix, asks: '', example: '' },
};
/** What to show of what they've created. */
export const SHOWN = [{ id: 'all', name: 'All' }, { id: 'pictures', name: 'Pictures' }, { id: 'videos', name: 'Videos' }, { id: 'sound', name: 'Sound' }];
/** Which of those one is in. Its file says it best, and until that's there its kind does. */
export function shownIn({ kind, mime }: Creation) {
  const type = mime?.split('/')[0];
  if (type === 'video' || (!type && isSlow({ kind }))) return 'videos';
  return type === 'audio' || (!type && ['voice', 'music', 'sound'].includes(kind)) ? 'sound' : 'pictures';
}
export const nameOf = (kind: string) => KINDS[kind]?.name ?? 'Something new';
const isSlow = ({ kind }: { kind: string }) => kind === 'video' || kind === 'talking';
export const waitOf = (creation: Creation) => (isSlow(creation) ? 'Takes a minute or two' : 'Won’t be long');
export const failedOf = ({ problem, refunded, cents }: Creation) => `${problem ?? 'That didn’t work.'}${refunded ? ` Your ${credit(cents)} is back.` : ''}`;
/** One that can be used to make something else. */
export const isPicture = ({ status, mime }: Creation) => status === 'done' && /^image\/(png|jpeg|webp)$/.test(mime ?? '');

/** What the server gets. The price is for exactly this. */
export type Ask = { model: string; prompt?: string; text?: string; pictures: string[]; shape?: string; size?: string; seconds?: number; voice?: string };
/** What was on the screen at a tap, with the price they saw. */
export type Tap = { ask: Ask; cents: number; words: string };
export type Choices = Partial<Pick<Ask, 'shape' | 'size' | 'seconds' | 'voice'>>;

/** What was picked, as far as this model knows it, and otherwise its usual. */
export function choicesFor(model: StudioModel, { shape, size, seconds, voice }: Choices): Choices {
  const one = <T,>(all: T[] | undefined, picked: T | undefined, usual: T | undefined) => (all?.length ? (picked !== undefined && all.includes(picked) ? picked : usual ?? all[0]) : undefined);
  const [least, most] = model.seconds ?? [];
  const isLength = seconds !== undefined && least !== undefined && seconds >= least && seconds <= most!;
  return {
    shape: one(model.shapes, shape, model.shapes?.[0]),
    size: one(model.sizes, size, model.size),
    seconds: model.seconds ? (isLength ? seconds : model.second ?? least) : undefined,
    voice: one(model.voices, voice, model.voice),
  };
}

/** What still has to be there before anything can be made. */
export function missingIn(model: StudioModel, words: string, pictures: number) {
  if (model.needs.includes('picture') && !pictures) return 'Add a picture first';
  if (model.needs.includes('text') && !words.trim()) return 'Write the words first';
  if (model.needs.includes('prompt') && !words.trim()) return 'Say what you want first';
  return null;
}

export const studioQuery = queryOptions({ queryKey: ['studio'], queryFn: async () => {
  const { said } = await askFresh(() => api.get<Studio>('/api/studio'));
  if (!Array.isArray(said.models)) throw new Problem(BROKE, 200);
  return said;
} });
async function readCreations() {
  const said = await api.get<Creations>('/api/creations');
  if (!Array.isArray(said.creations)) throw new Problem(BROKE, 200);
  return said;
}
export const creationsQuery = queryOptions({ queryKey: ['creations'], queryFn: async () => (await askFresh(readCreations)).said });

/** Puts something newer in the list. A list that's still on its way is from before this. */
export async function changeList(client: QueryClient, change: (was: Creations | undefined) => Creations | undefined) {
  const isSame = samePerson();
  await client.cancelQueries(creationsQuery);
  if (isSame()) client.setQueryData(creationsQuery.queryKey, change);
}

const MINUTE = 60_000;
// When this phone first saw each thing being made. The server's clock can say something else than the phone's.
const firstSeen = new Map<string, number>();
/** How long until the next look at what's being made. */
function pauseFor(working: Creation[], now = Date.now()) {
  const pauses = working.map((one) => {
    if (!firstSeen.has(one.id)) firstSeen.set(one.id, now);
    const going = now - firstSeen.get(one.id)!;
    return going > 10 * MINUTE ? 30_000 : isSlow(one) || going > MINUTE ? 10_000 : 3000;
  });
  return Math.min(...pauses);
}

/** What they made, the newest first. While something is being made it looks now and then, as long as someone is on the screen. */
export function useCreations() {
  const query = useQuery(creationsQuery);
  const { data, dataUpdatedAt, errorUpdatedAt, refetch } = query;
  const [isHere, setHere] = useState(false);
  useFocusEffect(useCallback(() => {
    const look = (state: string) => {
      if (state === 'inactive') return;
      setHere(state !== 'background');
      // One that's on its way already is fine.
      if (state !== 'background') refetch({ cancelRefetch: false });
    };
    look(AppState.currentState ?? 'active');
    const moves = AppState.addEventListener('change', look);
    return () => { moves.remove(); setHere(false); };
  }, [refetch]));
  useEffect(() => {
    const working = data?.creations.filter(({ status }) => status === 'working') ?? [];
    if (!isHere || !working.length) return;
    const next = setTimeout(() => refetch({ cancelRefetch: false }), pauseFor(working));
    return () => clearTimeout(next);
  }, [data, dataUpdatedAt, errorUpdatedAt, isHere, refetch]);
  return query;
}

// The website waits this long too, so not every letter asks for a price.
const TYPING_MS = 180;
// The price is the same for any picture, so the picture itself stays here.
const ANY_PICTURE = 'https://x/';

/** The server's price for exactly this, or null while it isn't known. An answer for anything else never shows. */
export function usePrice(ask: Ask | null) {
  // Another visit to the screen asks again, because the price can have changed.
  const [visit, setVisit] = useState(0);
  const [isHere, setHere] = useState(false);
  const [found, setFound] = useState<{ key: string; cents?: number; problem?: string } | null>(null);
  useFocusEffect(useCallback(() => {
    const move = (state: string) => {
      // Something over the app, such as a phone call, isn't leaving it.
      if (state === 'inactive' || (state !== 'background') === wasHere) return;
      wasHere = !wasHere;
      setHere(wasHere);
      setVisit((n) => n + 1);
    };
    let wasHere = false;
    move(AppState.currentState ?? 'active');
    const moves = AppState.addEventListener('change', move);
    return () => { moves.remove(); setHere(false); };
  }, []));
  const body = ask && JSON.stringify({ ...ask, pictures: ask.pictures.map(() => ANY_PICTURE) });
  const key = body && isHere ? `${visit} ${body}` : null;
  useEffect(() => {
    if (!key) return;
    let isLatest = true;
    const wait = setTimeout(() => {
      api.post<Price>('/api/price', JSON.parse(body!)).then(({ cents }) => {
        if (!Number.isInteger(cents) || cents <= 0) throw new Problem(BROKE, 200);
        if (isLatest) setFound({ key, cents });
      }).catch((wrong: Problem) => { if (isLatest) setFound({ key, problem: wrong.message }); });
    }, TYPING_MS);
    return () => { isLatest = false; clearTimeout(wait); };
  }, [key, body]);
  const now = found && found.key === key ? found : null;
  return { cents: now?.cents ?? null, problem: now?.problem ?? '', again: useCallback(() => setVisit((n) => n + 1), []) };
}

// Create starts one thing at a time, in one place for the whole app, because it costs money. Each picture card in a chat is a place of its
// own, so what went wrong with one shows nowhere else. Each tap has a key, and the server makes one
// thing for one key. The key stays the same until the server names what it made, or says that it's gone. So whatever happens in between,
// nobody pays twice. Create keeps its key on the phone. A card's key comes from the server and is saved with the chat, so it's the same for
// every tap, on every phone and after every restart, and another tap is always safe.

const LOOK_MS = 3000;
// It's in the list nearly as soon as the server has the ask. After this many lists without it, nobody can say.
const MOST_LOOKS = 5;
const UNSURE = 'We don’t know if this one was started. It isn’t in your list yet, so look again in a minute.';
const STARTED = 'It was started.';
const AGAIN = 'The first one was started after all, so here it is. For a new one, go back and make it again.';
const GONE = 'The first one was started after all, and then deleted. Tap again to make a new one.';
const UNSURE_CARD = 'We don’t know if this one was started. Tap again to find out. You won’t pay twice.';
const NOT_KEPT = 'Your iPhone couldn’t save this, so nothing was sent. Try again.';

type Making = {
  /** `checking` lost its answer, and `unsure` couldn't find it either. */
  step: 'idle' | 'starting' | 'checking' | 'unsure';
  problem: string;
  /** The server said that there isn't enough credit. */
  isShort: boolean;
  /** Something that was started without its page opening by itself, or another one than someone may expect. */
  news: { id: string; words: string } | null;
  /** What was tapped, while they're asked for their yes. It's here because the form can be another one by then. */
  asking: Tap | null;
  /** A card's picture was made and then deleted, so its key is used up. */
  isGone: boolean;
};
const IDLE: Making = { step: 'idle', problem: '', isShort: false, news: null, asking: null, isGone: false };
/** `card` is the key of a card in a chat, or null for Create. `sent` is the key that's open, which Create keeps on the phone too, for the next start of the app. */
type Place = { card: string | null; making: Making; sent: (OpenMake & { owner: string }) | null };
const form: Place = { card: null, making: IDLE, sent: null };
const cards = new Map<string, Place>();
function placeOf(card: string) {
  const place = cards.get(card) ?? { card, making: IDLE, sent: null };
  cards.set(card, place);
  return place;
}
const readers = new Set<() => void>();
function write(place: Place, next: Partial<Making>) {
  place.making = { ...place.making, ...next };
  readers.forEach((reader) => reader());
  // An iPhone doesn't read out words that come by themselves.
  const words = next.problem || next.news?.words;
  if (words) AccessibilityInfo.announceForAccessibility(words);
}
const subscribe = (reader: () => void) => { readers.add(reader); return () => { readers.delete(reader); }; };
onPersonSwitch(() => { form.sent = null; cards.clear(); firstSeen.clear(); write(form, IDLE); });

// Looks wait while the app is away.
let isAway = false;
AppState.addEventListener('change', (state) => { if (state !== 'inactive') isAway = state === 'background'; });
/** 3 seconds, or less when the signal or the person comes back. */
function pause() {
  return new Promise<void>((done) => {
    const stop = () => { clearTimeout(timer); signal.remove(); back.remove(); done(); };
    const timer = setTimeout(() => { if (!isAway) stop(); }, LOOK_MS);
    const signal = addNetworkStateListener(({ isConnected }) => { if (isConnected && !isAway) stop(); });
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') stop(); });
  });
}

const newKey = () => [Date.now(), ...Array.from({ length: 3 }, () => Math.floor(Math.random() * 2 ** 52))].map((part) => part.toString(36)).join('-');
/** The key that's still open, or a new one. Throws when it isn't safely on the phone. */
async function openKey(owner: string) {
  const kept = await readOpenMake(owner);
  const open = { key: kept?.key ?? newKey(), isWaiting: true };
  await saveOpenMake(owner, open);
  const now = await readOpenMake(owner);
  if (now?.key !== open.key || !now.isWaiting) throw new Error('Not kept');
  return { ...open, owner, isNew: !kept };
}
/** The server named what it made with this key, or said that it's gone. So the next tap gets a new one. */
function end(place: Place, next: Partial<Making> = {}) {
  if (place.sent && place.card === null) saveOpenMake(place.sent.owner, null);
  place.sent = null;
  write(place, { ...IDLE, ...next });
}
/** Nobody waits for it any more, but its key stays for the next tap. */
function rest(place: Place, next: Partial<Making> = {}) {
  if (place.sent && place.card === null) {
    place.sent = { ...place.sent, isWaiting: false };
    saveOpenMake(place.sent.owner, { key: place.sent.key, isWaiting: false });
  } else place.sent = null;
  write(place, { ...IDLE, ...next });
}

/** Takes in a list while a key is open, and answers what it made. */
function settle(place: Place, { creations }: Creations) {
  const { sent, card } = place;
  const found = sent && creations.find(({ key }) => key === sent.key);
  // A card shows what it made by itself.
  if (found) end(place, card === null ? { news: { id: found.id, words: STARTED } } : {});
  return found ?? null;
}

async function look(client: QueryClient, place: Place, mostLooks: number): Promise<Creation | null> {
  const isSame = samePerson();
  const tried = place.sent;
  const isOver = () => !isSame() || place.sent !== tried || !tried;
  write(place, { step: 'checking', problem: '' });
  for (let looks = 0; looks < mostLooks;) {
    if (mostLooks > 1) await pause();
    if (isOver()) return null;
    const list = await readCreations().catch(() => null);
    if (isOver()) return null;
    if (list) {
      await changeList(client, () => list);
      if (isOver()) return null;
      const found = settle(place, list);
      if (found) return found;
      looks++;
    } else if (mostLooks === 1) break;
  }
  if (place.card === null) write(place, { step: 'unsure', problem: UNSURE });
  else rest(place, { problem: UNSURE_CARD });
  return null;
}

/** Starts one thing, once. Answers what was started, that the price has changed, or null. */
async function start(client: QueryClient, place: Place, tap: Tap): Promise<Creation | 'price' | null> {
  const { ask, cents, words } = tap;
  const { card } = place;
  if (place.making.step !== 'idle') return null;
  write(place, { ...IDLE, step: 'starting' });
  const isSame = samePerson();
  let tried: Awaited<ReturnType<typeof openKey>>;
  try {
    const owner = await readPayer();
    if (!owner) throw new Error('Nobody');
    tried = card === null ? await openKey(owner) : { owner, key: card, isWaiting: true, isNew: true };
  } catch {
    if (isSame()) write(place, { ...IDLE, problem: NOT_KEPT });
    return null;
  }
  const { owner, key, isNew } = tried;
  if (!isSame()) return null;
  place.sent = { owner, key, isWaiting: true };
  // The words on a card belong to its chat, and go with it. So the phone keeps none of them.
  const keep = (id: string) => { if (card === null) { keepWords(id, words); keepAsk(id, tap); } };
  try {
    const { creation, cents: left, again } = await api.post<Made>('/api/make', { ...ask, key, cents });
    if (!creation?.id) throw new Problem(BROKE, 200);
    // Without them, the key stays, so the next time they're here they hear what came of it.
    if (!isSame()) return null;
    await changeList(client, (was) => {
      const creations = was?.creations ?? [];
      const isListed = creations.some(({ id }) => id === creation.id);
      return { agreed: true, ...was, cents: typeof left === 'number' ? left : was?.cents ?? 0, creations: isListed ? creations.map((one) => (one.id === creation.id ? creation : one)) : [creation, ...creations] };
    });
    if (!isSame()) return null;
    // The words on the screen can be other ones than the first one was made with.
    if (!again) keep(creation.id);
    end(place, again && card === null ? { news: { id: creation.id, words: AGAIN } } : {});
    return creation;
  } catch (error) {
    const wrong = error instanceof Problem ? error : new Problem(BROKE, 0);
    // Only a clear no means that nothing was started. 408 can come from something between us and the server.
    if (wrong.status >= 400 && wrong.status < 500 && wrong.status !== 408) {
      // Their pass can have ended with this answer, and the key still has to be right when they're back.
      if (!isSame()) { if (card === null) await restOpenMake(owner, key); }
      else if (wrong.code === 'gone') end(place, card === null ? { problem: GONE } : { isGone: true });
      else if (wrong.code === 'agree') {
        await changeList(client, (was) => was && { ...was, agreed: false });
        if (isSame()) rest(place, { asking: tap });
      } else rest(place, { problem: wrong.message, isShort: wrong.code === 'not_enough' });
      return wrong.code === 'price' ? 'price' : null;
    }
    if (!isSame()) return null;
    const found = await look(client, place, MOST_LOOKS);
    if (found && isNew) keep(found.id);
    return found;
  }
}

/** What a tap does in this place, and asking for their yes before it. Only a tap may call `make`. */
const tapsOf = (client: QueryClient, place: () => Place) => ({
  make: async (tap: Tap) => {
    const made = await start(client, place(), tap);
    if (made && typeof made === 'object') client.invalidateQueries(accountQuery);
    return made;
  },
  /** Asks for their yes first. Nothing is sent before that. */
  askFirst: (tap: Tap) => { if (place().making.step === 'idle') write(place(), { ...IDLE, asking: tap }); },
  notNow: () => write(place(), { asking: null }),
  /** Saves their yes, and answers what to make now. That's nothing when they closed the sheet meanwhile. */
  agree: async () => {
    const tap = place().making.asking;
    if (!(await setAgreed(client, true)) || !tap || place().making.asking !== tap) return null;
    write(place(), { asking: null });
    return tap;
  },
});

/** The same for a picture card in a chat, which stays where it is and shows what came of it. */
export function useCardMaking(card: string) {
  const client = useQueryClient();
  const making = useSyncExternalStore(subscribe, () => cards.get(card)?.making ?? IDLE);
  const taps = useMemo(() => tapsOf(client, () => placeOf(card)), [client, card]);
  return { ...making, ...taps };
}

/** Starting something in Create, and what became of it. */
export function useMaking(creations: Creations | undefined) {
  const client = useQueryClient();
  const now = useSyncExternalStore(subscribe, () => form.making);
  const taps = useMemo(() => tapsOf(client, () => form), [client]);
  const done = useCallback(() => { client.invalidateQueries(accountQuery); }, [client]);
  // The app can have been closed before an answer came.
  useEffect(() => {
    const isSame = samePerson();
    (async () => {
      const owner = await readPayer().catch(() => null);
      const kept = owner ? await readOpenMake(owner).catch(() => null) : null;
      if (!kept || !isSame() || form.making.step !== 'idle' || form.sent) return;
      form.sent = { ...kept, owner: owner! };
      const list = client.getQueryData(creationsQuery.queryKey);
      if (!(list && settle(form, list)) && kept.isWaiting) await look(client, form, MOST_LOOKS);
    })();
  }, [client]);
  // It can still turn up in a later list, also after someone started over.
  useEffect(() => { if (creations && (form.making.step === 'unsure' || form.making.step === 'idle') && settle(form, creations)) done(); }, [creations, done]);
  return {
    ...now,
    ...taps,
    /** For when they aren't on the form any more, so its page doesn't open. */
    tell: ({ id }: Creation) => { if (form.making.step === 'idle' && !form.making.news) write(form, { news: { id, words: STARTED } }); },
    lookAgain: () => (form.making.step === 'unsure' ? look(client, form, 1) : Promise.resolve(null)),
    startOver: () => { if (form.making.step === 'unsure') rest(form); },
    clear: useCallback(() => { if (form.making.step === 'idle' && form.making.problem) write(form, { problem: '', isShort: false }); }, []),
  };
}

/** What there is to say about this one on its own page, for as long as that's open. */
export function useNews(id: string) {
  const { news } = useSyncExternalStore(subscribe, () => form.making);
  useEffect(() => () => { if (form.making.news?.id === id) write(form, { news: null }); }, [id]);
  return news?.id === id ? news.words : '';
}

/** Their yes to sending words and photos to the companies that make things, or taking it back. False when someone else is here by then. */
export async function setAgreed(client: QueryClient, agreed: boolean) {
  const isSame = samePerson();
  await (agreed ? api.post('/api/make/agree') : api.remove('/api/make/agree'));
  if (!isSame()) return false;
  // An older answer that's still on its way would say something else.
  await changeList(client, (was) => was && { ...was, agreed });
  return isSame();
}

// The words behind each thing stay on this phone, as they do in the browser on the website.
const SAID = 'make:said';
const MOST_SAID = 200;
async function readWords(owner: string) {
  const kept = await readDraft(owner, SAID);
  try { return Object.entries(JSON.parse(kept?.text ?? '{}') as Record<string, string>); } catch { return []; }
}
async function keepWords(id: string, words: string) {
  const owner = await readOwner().catch(() => null);
  if (!owner || !words.trim()) return;
  const all = [...(await readWords(owner)), [id, words.trim().slice(0, 300)]].slice(-MOST_SAID);
  await saveDraft(owner, SAID, { text: JSON.stringify(Object.fromEntries(all)) });
}
/** What puts the form back as it was: all the words, and what was picked. The pictures aren't kept. */
export type Before = { words: string; style?: string } & Choices;
// Only while the app runs: the phone itself keeps no more than what the Privacy Policy says, which is `SAID`.
const asked = new Map<string, Before>();
onPersonSwitch(() => asked.clear());
const keepAsk = (id: string, { words, ask: { text, prompt, shape, size, seconds, voice } }: Tap) => { if (words) asked.set(id, { words, style: text === undefined ? undefined : prompt, shape, size, seconds, voice }); };
/** What one of their things was asked for with, or null when this phone doesn't know all its words. Saved ones are cut at 300 letters. */
export async function readBefore(owner: string, id: string): Promise<Before | null> {
  const before = asked.get(id);
  if (before) return before;
  const words = (await readWords(owner)).find(([one]) => one === id)?.[1];
  return words && words.length < 300 ? { words } : null;
}
/** Whether this one can go back into the form. */
export function useHasBefore(id: string) {
  const [has, setHas] = useState(false);
  useEffect(() => {
    let isHere = true;
    readOwner().then(async (owner) => { const found = Boolean(owner && await readBefore(owner, id)); if (isHere) setHas(found); }, () => {});
    return () => { isHere = false; };
  }, [id]);
  return has;
}

/** What someone asked for, by the id of what came of it. Only for what was made on this phone. */
export function useWords(creations: Creation[] | undefined) {
  const [words, setWords] = useState<Record<string, string>>({});
  useEffect(() => {
    let isHere = true;
    readOwner().then(async (owner) => { if (owner) { const all = await readWords(owner); if (isHere) setWords(Object.fromEntries(all)); } }, () => {});
    return () => { isHere = false; };
  }, [creations]);
  return words;
}

/** The kind and the models someone picked last. */
export type Last = { kind?: string; models: Record<string, string> };
const LAST = 'make:last';
export async function readLast(owner: string): Promise<Last> {
  const kept = await readDraft(owner, LAST);
  try { return { models: {}, ...(JSON.parse(kept?.text ?? '{}') as Partial<Last>) }; } catch { return { models: {} }; }
}
export const keepLast = (owner: string, last: Last) => saveDraft(owner, LAST, { text: JSON.stringify(last) });

/** Whether someone is on this screen, and the same for handlers that outlive a render. Not any more once it's gone. */
export function useHere() {
  const isFocused = useIsFocused();
  const here = useRef(false);
  useEffect(() => {
    here.current = isFocused;
    return () => { here.current = false; };
  }, [isFocused]);
  return { isFocused, here };
}
