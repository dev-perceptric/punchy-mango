import { useQuery } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { addNetworkStateListener } from 'expo-network';
import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useSyncExternalStore } from 'react';
import { AccessibilityInfo, AppState } from 'react-native';

import { api, BROKE, onPersonSwitch, Problem, samePerson } from './api';
import { problemOf, shortOf, STATUS } from './changeWords';
import { askFresh, onLeaveOrReturn, tick } from './fresh';
import { askForAlerts } from './push';
import type { Change, Changes } from './types';

// Every change the app knows, in one place for all screens, so one that shows twice is still sent once.
// Nothing here is kept on the phone: a change can only be answered after the server listed it since the app started or came back.

const LOOK_MS = 3000;
// After a lost answer the server may still be busy with the change. After this many looks, one that waits really waits.
const MOST_LOOKS = 20;
const NO_ANSWER = 'No answer came back, and it’s still waiting for your yes.';

type How = 'approve' | 'drop';
/** `queued` waits for the one before it, `checking` lost its answer. */
type Step = 'queued' | 'sending' | 'checking';
/** `told` is each problem the server had named before this was sent. */
type Going = { how: How; step: Step; since: number; looks: number; told: readonly string[] };
/** `heard` says which of two answers about a change is newer, and `seen` which list had it last. `endedAt` is only there for what was answered here:
 * the server doesn't say when something was done. */
type Known = Change & { heard: number; seen: number; told: readonly string[]; endedAt?: number };
type Book = {
  known: ReadonlyMap<string, Known>;
  going: ReadonlyMap<string, Going>;
  /** The changes to show on Ads: what waits, and what was over since the last `clearEnded`. */
  listed: readonly string[];
  /** When the app last went away or came back. A list from before that is too old to answer a change from. */
  left: number;
};
const EMPTY: Book = { known: new Map(), going: new Map(), listed: [], left: 0 };

let book = EMPTY;
const readers = new Set<() => void>();
function write(next: Partial<Book>) {
  book = { ...book, ...next };
  readers.forEach((reader) => reader());
}
const subscribe = (reader: () => void) => { readers.add(reader); return () => { readers.delete(reader); }; };
const useBook = () => useSyncExternalStore(subscribe, () => book);

// Answered here and not over yet.
const answered = new Map<string, How>();
// Approvals go one after the other, in the order tapped.
let line: Promise<unknown> = Promise.resolve();
// Everything in that line. What isn't sent yet can be taken out again.
type Batch = { stop: () => void };
const batches = new Set<Batch>();
// Something was approved since the last time we wondered whether to ask about notifications.
let hasApproved = false;
const stopAll = () => batches.forEach((batch) => batch.stop());

onPersonSwitch(() => {
  answered.clear();
  batches.clear();
  line = Promise.resolve();
  hasApproved = false;
  write(EMPTY);
});

onLeaveOrReturn((left) => {
  stopAll();
  write({ left });
});

export const isOver = ({ status }: Change) => status !== 'waiting' && status !== 'sending';

function setGoing(id: string, going: Going | null) {
  const next = new Map(book.going);
  if (going) next.set(id, going);
  else next.delete(id);
  write({ going: next });
}

/** Takes in what the server said about a change, unless something newer is known. What's over stays over. */
function hear(change: Change, heard: number, isListed = false) {
  const was = book.known.get(change.id);
  const seen = isListed ? heard : was?.seen ?? 0;
  if (was && (was.heard > heard || (isOver(was) && !isOver(change)))) {
    // Older words, but the server did list it.
    if (seen > was.seen) write({ known: new Map(book.known).set(change.id, { ...was, seen }) });
    return;
  }
  const told = was?.told ?? [];
  const isSame = was?.status === change.status;
  write({
    known: new Map(book.known).set(change.id, {
      ...change,
      text: change.text || (was?.text ?? ''),
      // The list doesn't repeat why a change that still waits couldn't be sent.
      problem: change.problem ?? (isSame && change.status === 'waiting' ? was!.problem : null),
      costs: change.costs ?? was?.costs,
      heard,
      seen,
      told: change.problem && !told.includes(change.problem) ? [...told, change.problem] : told,
      endedAt: was?.endedAt ?? (isOver(change) && answered.has(change.id) ? Date.now() : undefined),
    }),
  });
  if (isSame || !isOver(change)) return;
  const how = answered.get(change.id);
  answered.delete(change.id);
  const isBad = change.status === 'failed' || change.status === 'unknown';
  if (how || (was && !isOver(was) && isBad)) announce(change.id);
  if (how === 'approve' && change.status === 'done') afterApproval();
}

function afterApproval() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  hasApproved = true;
}

/** After an approval is a good time to ask about notifications, but never in the middle of others. */
function askWhenIdle() {
  if (!hasApproved || batches.size || book.going.size) return;
  hasApproved = false;
  askForAlerts();
}

// An iPhone doesn't read out words that change by themselves.
function announce(id: string) {
  const change = book.known.get(id)!;
  const { words } = problemOf(change);
  const status = change.status === 'waiting' ? '' : STATUS[change.status] ?? STATUS.unknown;
  const said = [status && [status, shortOf(change.text)].filter(Boolean).join(': '), words].filter(Boolean).join('. ');
  if (said) AccessibilityInfo.announceForAccessibility(said);
}

/** Reads every waiting change and the last ones that are over. */
async function readChanges() {
  const isSame = samePerson();
  const { said: { changes }, asked } = await askFresh(() => api.get<Changes>('/api/changes'));
  if (!Array.isArray(changes)) throw new Problem(BROKE, 200);
  if (!isSame()) return;
  changes.forEach((change) => hear(change, asked, true));
  const here = new Set(changes.map(({ id }) => id));
  const fresh = [...here].filter((id) => !isOver(book.known.get(id)!) && !book.listed.includes(id));
  write({ listed: [...fresh, ...book.listed] });
  forgetMissing(here, asked);
  for (const [id, going] of book.going) if (going.step === 'checking' && going.since < asked) settle(id, going, changes.find((change) => change.id === id)?.problem);
  askWhenIdle();
  follow();
}

/** Every waiting change is in the list. One that isn't there ended too long ago to say how. */
function forgetMissing(here: Set<string>, asked: number) {
  const gone: string[] = [];
  for (const change of book.known.values()) {
    if (here.has(change.id) || isOver(change) || change.heard > asked) continue;
    const step = book.going.get(change.id)?.step;
    if (change.status === 'sending' || step === 'checking') hear({ ...change, status: 'unknown', problem: null }, asked);
    else if (!step) gone.push(change.id);
  }
  if (gone.length) write({ known: new Map([...book.known].filter(([id]) => !gone.includes(id))), listed: book.listed.filter((id) => !gone.includes(id)) });
}

/** After a lost answer: what the list says counts, except that a change may wait a little longer before it's sent. A new problem in the list is the answer. */
function settle(id: string, going: Going, problem?: string | null) {
  const change = book.known.get(id);
  if (!change) hear({ id, text: '', status: 'unknown', problem: null, at: Date.now() }, tick());
  if (change?.status !== 'waiting') return setGoing(id, null);
  const looks = going.looks + 1;
  const isAnswer = problem && !going.told.includes(problem);
  if (!isAnswer && looks < MOST_LOOKS) return setGoing(id, { ...going, looks });
  setGoing(id, null);
  answered.delete(id);
  // A reason that only the app still knows is from an earlier try.
  if (!problem) hear({ ...change, problem: NO_ANSWER }, tick());
  announce(id);
}

const hasToLook = () => [...book.going.values()].some(({ step }) => step !== 'queued') || [...book.known.values()].some(({ status }) => status === 'sending');
let follower: (() => boolean) | null = null;
/** Reads the list every 3 seconds for as long as something is being sent or checked. */
async function follow() {
  if (follower?.() || !hasToLook()) return;
  const mine = (follower = samePerson());
  while (mine() && hasToLook()) {
    await pause();
    if (mine() && hasToLook()) await readChanges().catch(() => {});
  }
  if (follower === mine) follower = null;
}

/** 3 seconds, or less when the signal or the person comes back. */
function pause() {
  return new Promise<void>((done) => {
    const stop = () => { clearTimeout(timer); signal.remove(); back.remove(); done(); };
    const timer = setTimeout(stop, LOOK_MS);
    const signal = addNetworkStateListener(({ isConnected }) => { if (isConnected) stop(); });
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') stop(); });
  });
}

const isIdle = (id: string) => !book.going.has(id) && book.known.get(id)?.status === 'waiting';
const canAnswer = (id: string) => isIdle(id) && book.known.get(id)!.seen > book.left;

/** Sends one answer, once. True when the server said what became of it. */
async function send(how: How, id: string) {
  const isSame = samePerson();
  const going: Going = { how, step: 'sending', since: 0, looks: 0, told: book.known.get(id)?.told ?? [] };
  setGoing(id, going);
  answered.set(id, how);
  follow();
  const change = await api.post<Changes>(`/api/ads/${how}`, { ids: [id] }).then(
    ({ changes }) => (Array.isArray(changes) ? changes.find((one) => one.id === id && one.status) : undefined),
    () => undefined,
  );
  if (!isSame()) return false;
  if (!change) {
    const known = book.known.get(id);
    // The list may already have said how it ended.
    setGoing(id, known && isOver(known) ? null : { ...going, step: 'checking', since: tick() });
    follow();
    return false;
  }
  setGoing(id, null);
  hear(change, tick());
  if (isIdle(id)) {
    answered.delete(id);
    announce(id);
  }
  follow();
  return true;
}

/** Approves one after the other. False when some weren't sent and still wait. */
function approveAll(ids: string[], keep: (batch: Batch) => void) {
  const isSame = samePerson();
  const todo = [...new Set(ids)].filter(canAnswer);
  const isWhole = !ids.some((id) => isIdle(id) && !canAnswer(id));
  const queued: Going = { how: 'approve', step: 'queued', since: 0, looks: 0, told: [] };
  todo.forEach((id) => setGoing(id, queued));
  let isStopped = false;
  const stop = () => {
    if (isStopped || !isSame()) return;
    isStopped = true;
    // Only what this batch still has in the line: the others are sent, or belong to a later tap.
    todo.forEach((id) => { if (book.going.get(id) === queued) setGoing(id, null); });
  };
  const batch = { stop };
  batches.add(batch);
  keep(batch);
  const work = line.then(async () => {
    for (const id of todo) {
      if (isStopped || !isSame()) return false;
      // It may have ended while it waited its turn, for example on the website.
      if (book.known.get(id)?.status !== 'waiting') { setGoing(id, null); continue; }
      // Without an answer something is wrong, so everything in the line waits until someone says yes again.
      if (!(await send('approve', id)) && isSame()) stopAll();
    }
    return isWhole;
  }).finally(() => { batches.delete(batch); askWhenIdle(); });
  line = work.catch(() => {});
  return work;
}

/**
 * Sends what someone answered. This is the only way the app approves a change, and only a tap may call it.
 * What's still in the line goes back to waiting when they leave the app, sign out or an answer is lost, and with several ids
 * also when they leave the screen. `approve` then answers false.
 */
export function useAnswer() {
  const several = useRef(new Set<Batch>());
  const isSame = useRef(samePerson());
  useFocusEffect(useCallback(() => {
    const going = several.current;
    return () => going.forEach((batch) => batch.stop());
  }, []));

  const approve = useCallback(async (ids: string[]) => {
    // The iPhone's own question can still be open after someone signed out.
    if (!isSame.current()) return false;
    let mine: Batch | undefined;
    const sent = await approveAll(ids, (batch) => { mine = batch; if (ids.length > 1) several.current.add(batch); });
    several.current.delete(mine!);
    return sent;
  }, []);
  const drop = useCallback(async (ids: string[]) => {
    if (!isSame.current()) return;
    await Promise.all([...new Set(ids)].filter(canAnswer).map((id) => send('drop', id)));
  }, []);
  return { approve, drop };
}

/** A change as it is now, what the app is doing with it, and whether it can be answered. */
export function useChange(change: Change): { now: Change; going?: Going; canAnswer: boolean; endedAt?: number } {
  const { known, going } = useBook();
  const found = known.get(change.id);
  const now = found ? { ...found, text: found.text || change.text, costs: found.costs ?? change.costs } : change;
  return { now, going: isOver(now) ? undefined : going.get(change.id), canAnswer: canAnswer(change.id), endedAt: found?.endedAt };
}

/** What waits for a yes, with the ones that are over since `clearEnded`. */
export function useChanges() {
  const list = useQuery({ queryKey: ['changes'], queryFn: async () => { await readChanges(); return true; } });
  const { known, listed } = useBook();
  const changes = listed.map((id) => known.get(id)!);
  // For “Approve all”. One that needs another look has to be approved by itself.
  const ready = changes.filter((change) => !change.problem && canAnswer(change.id));
  // What waits for a yes, and isn't being sent or checked.
  const idle = changes.filter(({ id }) => isIdle(id));
  return { list, changes, idle, ready };
}

/** How many wait for a yes, for the number on the Ads tab. It asks for nothing itself: Home does. */
export const useWaiting = () => { const { known } = useBook(); return [...known.keys()].filter(isIdle).length; };

/** Everything that's over, the newest first. */
export function usePast() {
  const { list } = useChanges();
  const { known } = useBook();
  return { list, past: [...known.values()].filter(isOver).sort((a, b) => b.at - a.at) };
}

export const clearEnded = () => write({ listed: book.listed.filter((id) => !isOver(book.known.get(id)!)) });
