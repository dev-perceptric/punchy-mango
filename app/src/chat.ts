import { queryOptions, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { addNetworkStateListener } from 'expo-network';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { AccessibilityInfo, AppState } from 'react-native';

import { plainOf } from './answerWords';
import { api, BROKE, onPersonSwitch, Problem, showable } from './api';
import { inTime } from './events';
import { askFresh } from './fresh';
import type { Account, Chat, ChatChange, ChatEvent, Chats, MakeCard, Part, Sent, Turn as SavedTurn } from './types';

// Every message counts, so this file never sends one by itself. Each message has one key, and the server counts a key once.

const LOOK_MS = 3000;
// How often new words show while an answer is written.
const SHOW_MS = 60;
const LOST = 'No answer came back. Try again, and it won’t be counted twice.';
export const FAILED = 'That didn’t work, and the message wasn’t counted.';

/** What shows while a tool is busy. One that isn't here doesn't show. */
export const TOOLS: Record<string, string> = {
  ad_accounts: 'Looking at your ad accounts',
  ad_results: 'Looking at your results',
  list_ads: 'Looking at your ads',
  find_problems: 'Looking for problems',
  suggest_changes: 'Getting a change ready',
  suggest_campaign: 'Getting a campaign ready',
  lead_forms: 'Looking at your lead forms',
  suggest_lead_form: 'Getting a lead form ready',
  drop_changes: 'Taking a change off the list',
  credit: 'Looking at your plan',
  suggest_picture: 'Getting a picture ready',
};

/** The lines about tools only show while the answer is written. */
export type Turn = Omit<SavedTurn, 'shown'> & { shown: (Part | { type: 'tool'; name: string })[] | null };
/** Why a message wasn't taken. Its `text` isn't lost: it can be sent again. */
export type Refusal = { words: string; text: string; help?: 'again' | 'new chat' | 'connect' };
/** A question that comes before sending `text`. */
/** `out` is out of messages, and `short` is out of credit too. */
export type Question = { kind: 'agree' | 'pay' | 'out' | 'short'; words: string; text: string };
type State = {
  id: string | null;
  title: string;
  turns: readonly Turn[];
  /** The chat isn't here yet. */
  isLoading: boolean;
  loadProblem: string;
  /** On its way, and not taken by the server yet. */
  isSending: boolean;
  /** The message that's on its way. */
  sending: string | null;
  /** An answer is coming in right now, and not later from the saved chat. */
  isLive: boolean;
  problem: Refusal | null;
  question: Question | null;
};
export type Listener = {
  /** Before a message goes, so its key can be kept. */
  onKey: (text: string, key: string) => Promise<void>;
  /** The server has the message, in this chat. */
  onTaken: (text: string, chat: string) => void;
  /** The chat isn't there any more. `text` is a message it didn't take. */
  onGone: (words: string, text?: string) => void;
  /** Cards came in, from an answer or with the saved chat. */
  onCards: () => void;
};

export const chatsQuery = queryOptions({ queryKey: ['chats'], queryFn: () => api.get<Chats>('/api/chats') });

// Chats where someone said yes to paying for each message, until the app closes.
const paying = new Set<string>();
onPersonSwitch(() => paying.clear());

const randomPart = () => Math.random().toString(36).slice(2);
const newKey = () => `${Date.now().toString(36)}-${randomPart()}${randomPart()}`;
const isWorking = ({ status }: Turn) => status === 'working';
const isText = (words: unknown): words is string => typeof words === 'string' && words !== '';
/** Only a whole card shows, because its words and price are what someone says yes to. */
const isCard = ({ key, model, ask, cents }: ChatEvent) => isText(key) && isText(model) && isText(ask?.prompt) && Number.isInteger(cents);
export const failedWords = (problem: string | null) => showable(problem) ?? FAILED;

type Talk = ReturnType<typeof createTalk>;

/** One chat for as long as it's open. `first` is its id, or null for a new one. */
function createTalk(first: string | null, client: QueryClient) {
  let state: State = { id: first, title: '', turns: [], isLoading: first !== null, loadProblem: '', isSending: false, sending: null, isLive: false, problem: null, question: null };
  const readers = new Set<() => void>();
  const write = (next: Partial<State>) => { state = { ...state, ...next }; readers.forEach((reader) => reader()); };
  let listener: Listener | null = null;
  let isClosed = false;
  let isFocused = false;
  let isAwake = AppState.currentState !== 'background';
  const isHere = () => isFocused && isAwake && !isClosed;
  const say = (words: string) => { if (words && isHere()) AccessibilityInfo.announceForAccessibility(words); };

  const keys = new Map<string, string>();
  let isPaying = false;
  let request: AbortController | null = null;
  /** The turn whose answer is coming in now. */
  let live: string | null = null;
  const setLive = (turn: string | null) => { live = turn; if (state.isLive !== (turn !== null)) write({ isLive: turn !== null }); };
  /** Messages that may have arrived, each with the turns that were there before it. Null when that wasn't known: then only its key can tell. */
  const unsure = new Map<string, Set<string> | null>();
  /** The turn of the newest request, when the saved chat had it before the first reply came. */
  let found: string | null = null;
  /** The status of each card. */
  const cards = new Map<string, string>();
  /** The chat the server made for a message that isn't taken yet. */
  const made = new Map<string, string>();

  // Which of two reads is newer, and which turns began after a read was asked for.
  let clock = 0;
  let newest = 0;
  const born = new Map<string, number>();

  const setAgreed = (agreed: boolean) => client.setQueryData(chatsQuery.queryKey, (was) => was && { ...was, agreed });
  const isBusy = () => state.isSending || state.turns.some(isWorking);
  /** Answers whether any of these cards is new or changed. */
  const addCards = (shown: Turn['shown']) => (shown ?? []).flatMap((part) => (part.type === 'changes' ? part.changes : [])).filter(({ id, status }) => cards.get(id) !== status && cards.set(id, status)).length > 0;
  const needsReading = () => state.id !== null && live === null && state.turns.some(isWorking);

  function readOut({ status, shown, problem }: Turn) {
    if (status === 'failed') return say(failedWords(problem));
    const words = (shown ?? []).map((part) => (part.type === 'text' ? plainOf(part.text) : '')).filter(Boolean);
    const cards = (shown ?? []).reduce((sum, part) => sum + (part.type === 'changes' ? part.changes.length : 0), 0);
    const pictures = (shown ?? []).filter((part) => part.type === 'make' && !part.made && !part.isGone).length;
    say([...words, cards ? `${cards === 1 ? 'A change is' : `${cards} changes are`} below.` : '', pictures ? `${pictures === 1 ? 'A picture to make is' : `${pictures} pictures to make are`} below.` : ''].filter(Boolean).join('\n'));
  }

  /** Takes in the saved chat. What's known here only stays when the server isn't further yet. */
  function take(chat: Chat, since: number) {
    const known = new Map(state.turns.map((turn) => [turn.id, turn]));
    const over: Turn[] = [];
    const turns = chat.turns.map((turn: Turn) => {
      const was = known.get(turn.id);
      if (!was) return turn;
      if (isWorking(turn)) return was;
      if (isWorking(was)) over.push(turn);
      return JSON.stringify(was) === JSON.stringify(turn) ? was : turn;
    });
    const saved = new Set(turns.map(({ id }) => id));
    const later = state.turns.filter(({ id }) => !saved.has(id) && (born.get(id) ?? 0) > since);
    const all = [...turns, ...later];
    write({ title: chat.title, turns: all, isLoading: false, loadProblem: '', ...(state.problem && !state.problem.help && !all.some(isWorking) && over.length && { problem: null }) });
    over.forEach(readOut);
    if (chat.turns.filter(({ shown }) => addCards(shown)).length) listener?.onCards();
    for (const [text, before] of unsure) {
      const arrived = before && all.find(({ id, asked }) => asked === text && !before.has(id));
      if (!arrived) continue;
      unsure.delete(text);
      keys.delete(text);
      if (state.sending === text) found = arrived.id;
      write({ ...(state.problem?.text === text && { problem: null }), ...(state.sending === text && { sending: null }) });
      if (isWorking(arrived)) say('Working');
      else readOut(arrived);
      listener?.onTaken(text, chat.id);
    }
    // The whole answer is here, so its request has nothing more to say.
    if (found && all.some((turn) => turn.id === found && !isWorking(turn))) request?.abort();
  }

  async function read() {
    const { id } = state;
    if (!id || isClosed) return;
    try {
      const { chat, since } = await ask(id);
      if (isClosed || since < newest || state.id !== id) return;
      newest = since;
      take(chat, since);
      // Someone else, or this phone before it was restarted, asked something that's still being answered.
      follow(false);
    } catch (error) {
      if (isClosed || state.id !== id) return;
      const { status, message } = error as Problem;
      if (status === 404) {
        // Nobody will see the answers to these here any more.
        const unanswered = new Set([...unsure.keys(), ...state.turns.filter(isWorking).map(({ asked }) => asked)]);
        return listener?.onGone('That chat isn’t here any more.', [...unanswered].join('\n\n'));
      }
      if (!state.isLoading || status === 401) return;
      write({ isLoading: false, loadProblem: message });
      say(message);
    }
  }

  let isFollowing = false;
  let stopWaiting: (() => void) | null = null;
  /** Reads the saved chat every 3 seconds, for as long as an answer is being made and someone is here to see it. */
  async function follow(isAtOnce = true) {
    if (isFollowing) return isAtOnce ? stopWaiting?.() : undefined;
    isFollowing = true;
    for (let isFirst = !isAtOnce; isHere() && needsReading(); isFirst = false) {
      if (!isFirst) await read();
      if (!isHere() || !needsReading()) break;
      await new Promise<void>((done) => {
        const go = () => { clearTimeout(timer); signal.remove(); stopWaiting = null; done(); };
        const timer = setTimeout(go, LOOK_MS);
        const signal = addNetworkStateListener(({ isConnected }) => { if (isConnected) go(); });
        stopWaiting = go;
      });
    }
    isFollowing = false;
  }

  function taken({ chat, turn }: Sent, text: string) {
    keys.delete(text);
    unsure.delete(text);
    if (isPaying) paying.add(chat);
    born.set(turn, ++clock);
    const fresh: Turn = { id: turn, asked: text, shown: [], status: 'working', problem: null, at: Date.now() };
    write({ id: chat, isSending: false, sending: null, turns: state.turns.some(({ id }) => id === turn) ? state.turns : [...state.turns, fresh] });
    listener?.onTaken(text, chat);
  }

  /** Changes a turn that's still being answered. */
  const change = (id: string, next: (turn: Turn) => Partial<Turn>) => write({ turns: state.turns.map((turn) => (turn.id === id && isWorking(turn) ? { ...turn, ...next(turn) } : turn)) });

  function end(id: string, problem?: string) {
    const was = state.turns.find((turn) => turn.id === id);
    if (!was || !isWorking(was)) return;
    const isBad = problem !== undefined;
    change(id, ({ shown }) => ({ status: isBad ? 'failed' : 'done', problem: problem ?? null, shown: (shown ?? []).filter(({ type }) => type === 'changes' || type === 'make' || (type === 'text' && !isBad)) }));
    readOut(state.turns.find((turn) => turn.id === id)!);
    client.invalidateQueries({ queryKey: chatsQuery.queryKey });
    // What's saved counts, and has the chat's own title.
    read();
  }

  /** Shows an answer as it comes. Answers whether the server took the message. */
  async function listen(events: AsyncGenerator<ChatEvent>, text: string) {
    let turn: string | null = null;
    let words = '';
    let timer: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      clearTimeout(timer);
      timer = undefined;
      const more = words;
      words = '';
      if (!more || !turn || live !== turn) return;
      change(turn, ({ shown }) => {
        const last = shown?.at(-1);
        return { shown: last?.type === 'text' ? [...shown!.slice(0, -1), { type: 'text', text: last.text + more }] : [...(shown ?? []), { type: 'text', text: more }] };
      });
    };
    const add = (part: NonNullable<Turn['shown']>[0]) => { show(); change(turn!, ({ shown }) => ({ shown: [...(shown ?? []), part] })); };
    try {
      for await (const event of events) {
        if (isClosed && turn) break;
        if (!turn) {
          if (event.type !== 'start' || !isText(event.chat) || !isText(event.turn)) continue;
          turn = event.turn;
          setLive(turn);
          taken({ chat: event.chat, turn }, text);
          if (turn !== found) say('Working');
          // The app may have gone to the background before this, or someone left the chat.
          if (!isAwake || isClosed) break;
          continue;
        }
        if (live !== turn) break;
        if (event.type === 'text' && isText(event.text)) {
          words += event.text;
          timer ??= setTimeout(show, SHOW_MS);
        } else if (event.type === 'tool' && isText(event.name) && Object.hasOwn(TOOLS, event.name)) {
          add({ type: 'tool', name: event.name });
        } else if (event.type === 'changes' && Array.isArray(event.changes)) {
          add({ type: 'changes', changes: event.changes as ChatChange[] });
          if (addCards([event as Part])) listener?.onCards();
        } else if (event.type === 'make' && isCard(event)) {
          add(event as MakeCard);
        } else if (event.type === 'done') {
          show();
          setLive(null);
          end(turn);
        } else if (event.type === 'problem') {
          words = '';
          setLive(null);
          end(turn, event.problem ?? '');
        }
      }
    } catch { /* The line broke. The saved chat tells the rest. */ }
    show();
    clearTimeout(timer);
    if (turn && live === turn) setLive(null);
    if (turn) follow();
    return turn !== null;
  }

  const isOnPaidPlan = async () => {
    const { plan } = await client.fetchQuery({ queryKey: ['account'], queryFn: () => api.get<Account>('/api/account') });
    return isText(plan?.id) && plan.id !== 'free';
  };

  async function refuse(error: unknown, text: string, wasPaying: boolean) {
    const { status, code, message } = error instanceof Problem ? error : new Problem(BROKE, 0);
    const problem = (words: string, help?: Refusal['help']) => { write({ problem: { words, text, help } }); say(words); };
    const question = (kind: Question['kind'], words = '') => write({ question: { kind, words, text } });
    // Without a word from the server itself, nobody knows whether it arrived.
    const isUnsure = status !== 401 && status !== 404 && (!code || code === 'offline');
    if (!isUnsure) unsure.delete(text);
    // They're on their way to signing in. What they typed is kept.
    if (status === 401) return;
    if (code === 'agree') { setAgreed(false); return question('agree'); }
    if (code === 'limit') {
      const canPay = !wasPaying && await isOnPaidPlan().catch((wrong: Problem) => wrong);
      return canPay instanceof Problem ? problem(canPay.message, 'again') : question(canPay ? 'pay' : 'out', message);
    }
    if (code === 'not_enough') return question('short', message);
    if (status === 404) return listener?.onGone(showable(message) ?? BROKE, text);
    if (code === 'busy') { problem(message); return void await read(); }
    if (code === 'long') return problem(message, 'new chat');
    if (code === 'reconnect') return problem(message, 'connect');
    if (!isUnsure) return problem(message);
    // A chat that's there already can tell, and otherwise the same key does.
    await read();
    if (!unsure.has(text) || isClosed) return void follow(false);
    problem(status === 0 ? LOST : message, 'again');
  }

  /** The chat with this id as it's saved now, and when it was asked for. */
  async function ask(id: string) {
    const since = ++clock;
    const { said: chat } = await askFresh(() => api.get<Chat>(`/api/chats/${encodeURIComponent(id)}`));
    if (!Array.isArray(chat.turns)) throw new Problem(BROKE, 200);
    return { chat, since };
  }

  async function send(words: string, pay = false) {
    const text = words.trim();
    if (!text || isClosed || isBusy()) return;
    isPaying ||= pay || (state.id !== null && paying.has(state.id));
    write({ isSending: true, problem: null, question: null });
    found = null;
    const stop = request = new AbortController();
    try {
      const { agreed } = client.getQueryData(chatsQuery.queryKey) ?? await client.fetchQuery(chatsQuery).catch((error: Problem) => {
        // Nothing was sent yet, so there's nothing to wonder about.
        if (error.status !== 401) { write({ problem: { words: error.message, text, help: error.code === 'off' ? undefined : 'again' } }); say(error.message); }
        return { agreed: null };
      });
      if (agreed === null || isClosed) return;
      if (!agreed) return write({ question: { kind: 'agree', words: '', text } });
      write({ sending: text });
      const payNow = isPaying;
      // The same words can be in a chat that couldn't be read yet, from long ago.
      if (!unsure.has(text)) unsure.set(text, state.id === null || newest || born.size ? new Set(state.turns.map(({ id }) => id)) : null);
      try {
        const post = async (chat: string | null) => {
          const key = keys.get(text) ?? newKey();
          keys.set(text, key);
          await listener?.onKey(text, key);
          return isClosed ? null : inTime(api.stream<Sent>('/api/chat', { key, chat, text, pay: payNow }, stop.signal), stop.signal);
        };
        let answer = await post(state.id ?? made.get(text) ?? null);
        if (answer && 'said' in answer && isText(answer.said.chat) && isText(answer.said.turn)) {
          const { chat, turn } = answer.said;
          // The screen only knows when it has the turn, and its answer is over. When the chat can't be read, the message stays as it
          // is, with its key.
          const known = state.turns.find((one) => one.id === turn && !isWorking(one));
          const saved = known ? null : await inTime(ask(chat), stop.signal);
          if (isClosed) return;
          const all: readonly Turn[] = saved?.chat.turns ?? state.turns;
          if (!all.some(({ id, status }) => id === turn && status === 'failed')) {
            // It came through before. Its answer is in the chat.
            taken(answer.said, text);
            if (saved && saved.since > newest) {
              newest = saved.since;
              take(saved.chat, saved.since);
            } else await read();
            if (turn !== found && state.turns.some((one) => one.id === turn && isWorking(one))) say('Working');
            return void follow(false);
          }
          // The key is of a failed answer, which wasn't counted. Only now is it sure that a new one can't count twice.
          keys.delete(text);
          unsure.set(text, new Set([...state.turns, ...all].map(({ id }) => id)));
          made.set(text, chat);
          answer = await post(state.id ?? chat);
        }
        if (!answer) return;
        if (!('events' in answer)) throw new Problem(BROKE, 0);
        if (!await listen(answer.events, text)) throw new Problem(LOST, 0);
      } catch (error) {
        if (!isClosed) await refuse(error, text, payNow);
      }
    } finally {
      // What's left of the line isn't needed any more, and a newer message has its own.
      stop.abort();
      if (request === stop) {
        request = null;
        if (state.isSending && !isClosed) write({ isSending: false, sending: null });
      }
    }
  }

  const look = () => { if (!isHere()) return; if (needsReading()) follow(); else read(); };
  return {
    subscribe: (reader: () => void) => { readers.add(reader); return () => { readers.delete(reader); }; },
    now: () => state,
    send,
    /** Something new may be in the saved chat. */
    look,
    listenWith: (next: Listener) => { listener = next; },
    /** From the last time the app was open. */
    remember: (text: string, key: string) => { keys.set(text, key); },
    again: () => { write({ isLoading: true, loadProblem: '' }); read(); },
    async agree() {
      const { question } = state;
      await api.post('/api/chat/agree');
      setAgreed(true);
      // They closed the sheet meanwhile, and maybe opened it again for something else. That needs its own tap.
      if (state.question !== question) return;
      write({ question: null });
      if (question) send(question.text);
    },
    goOn() { const { question } = state; write({ question: null }); if (question) send(question.text, true); },
    notNow: () => write({ question: null }),
    setFocused(next: boolean) { isFocused = next; if (next) look(); else stopWaiting?.(); },
    setAwake(next: boolean) {
      if (next === isAwake) return;
      isAwake = next;
      if (next) return look();
      // An iPhone stops the line soon after this, without saying so. The saved chat has the whole answer later.
      // A request without a reply goes on, because only its reply says which new chat it's in.
      if (live) { setLive(null); request?.abort(); }
      stopWaiting?.();
    },
    open: () => { isClosed = false; },
    /** A message that's on its way goes on until the server has it, so it doesn't stay in the field as if it wasn't sent. */
    close() { isClosed = true; live = null; if (state.sending === null) request?.abort(); stopWaiting?.(); },
  };
}

/** One chat: what's in it, and sending a message. Give the component a new `key` for another chat. */
export function useChat(id: string | null, listener: Listener) {
  const client = useQueryClient();
  const [talk] = useState<Talk>(() => createTalk(id, client));
  const state = useSyncExternalStore(talk.subscribe, talk.now);
  useEffect(() => { talk.listenWith(listener); }, [talk, listener]);
  useEffect(() => {
    talk.open();
    const moved = AppState.addEventListener('change', (next) => { if (next !== 'inactive') talk.setAwake(next === 'active'); });
    return () => { moved.remove(); talk.close(); };
  }, [talk]);
  useFocusEffect(useCallback(() => {
    talk.setFocused(true);
    return () => talk.setFocused(false);
  }, [talk]));
  const isWorkingNow = state.turns.some(isWorking);
  const { sending } = state;
  const turns = useMemo(() => (sending === null ? state.turns : [...state.turns, { id: 'sending', asked: sending, shown: null, status: 'working' as const, problem: null, at: 0 }]), [sending, state.turns]);
  return { ...state, turns, talk, busy: state.isSending || isWorkingNow, isWaiting: isWorkingNow && !state.isLive };
}
