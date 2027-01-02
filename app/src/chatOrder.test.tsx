import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { act, renderRouter, screen } from 'expo-router/testing-library';
import { AppState } from 'react-native';

import { serve, signedInPhone } from '../test/phone';
import { setPass } from './api';
import './fresh';
import type { Turn } from './types';

jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(async () => {}), notificationAsync: jest.fn(async () => {}), ImpactFeedbackStyle: { Light: 'light' }, NotificationFeedbackType: { Error: 'error' } }));

// What can happen around a message, in any order. After every step:
// no more messages on the server than the person meant to send, no text is lost, “Working” ends in time, and nothing is in the wrong chat.
const RUNS = Number(process.env.RUNS ?? 40);
const STEPS = 30;
// A silent line is noticed after 40 seconds, and the saved chat is read at most 3 seconds later.
const LIMIT = 40_000 + 3000 + 1000;
const BUSY = 'Wait for the answer that’s on its way.';
const GONE = 'That chat isn’t here any more.';
const OUT = 'You’ve used your 30 messages.';
const FAILED = 'That didn’t work, and the message wasn’t counted.';
const LOST = 'No answer came back. Try again, and it won’t be counted twice.';
const WORKING = /^(Working on it…|Still working on it…|Looking at your ads)$/;
const always = [...jest.mocked(AppState.addEventListener).mock.calls];

/** The same numbers for the same seed, so a run that fails can be run again. */
const dice = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

type Line = { turn: string; isSilent: boolean; to: ReadableStreamDefaultController<Uint8Array> | null };
type Sent = { key: string; chat: string | null; text: string };
const bytes = (words: string) => new TextEncoder().encode(words);

/** Counts like ours: a key is one message, a chat answers one message at a time, and a failed answer is free. */
function createServer() {
  const chats = new Map<string, Turn[]>();
  const byKey = new Map<string, { chat: string; turn: string }>();
  const now = { isOn: true, agreed: true, reply: 'start' as 'start' | 'never' | 'lost before' | 'lost after' | 'late' | 'limit', misses: 0 };
  let line: Line | null = null;
  const closing: Line[] = [];
  // Deleted on another phone. Their messages still count, and so do their keys.
  const deleted = new Set<string>();
  const missing = { status: 404, body: { problem: GONE, code: 'missing' } };
  const tell = (event: object) => { if (line?.to && !line.isSilent && now.isOn) line.to.enqueue(bytes(`data: ${JSON.stringify(event)}\n\n`)); };
  const gone = () => { throw new TypeError('Network request failed'); };
  const server = serve({
    'GET /api/chats': () => (now.isOn ? { body: { agreed: now.agreed, chats: [...chats].filter(([id]) => !deleted.has(id)).map(([id]) => ({ id, title: `Chat ${id}`, at: Date.now() })) } } : gone()),
    'POST /api/chat/agree': () => { if (!now.isOn) return gone(); now.agreed = true; return { body: {} }; },
    'POST /api/chat': ({ key, chat, text }: Sent) => {
      if (!now.isOn || now.reply === 'lost before') return gone();
      if (!now.agreed) return { status: 403, body: { problem: 'Say yes to using AI first.', code: 'agree' } };
      const was = byKey.get(key);
      if (was) return { body: was };
      if (chat && deleted.has(chat)) return missing;
      if (chat && chats.get(chat)!.some(({ status }) => status === 'working')) return { status: 409, body: { problem: BUSY, code: 'busy' } };
      if (now.reply === 'limit') return { status: 402, body: { problem: OUT, code: 'limit' } };
      const id = chat ?? `c${chats.size + 1}`;
      const turn = `t${byKey.size + 1}`;
      chats.set(id, [...(chats.get(id) ?? []), { id: turn, asked: text, shown: null, status: 'working', problem: null, at: Date.now() }]);
      byKey.set(key, { chat: id, turn });
      const mine: Line = line = { turn, isSilent: false, to: null };
      // The saved chat can't be read for a moment either.
      if (now.reply === 'lost after') { now.misses = 1; return gone(); }
      if (now.reply === 'never') return new Promise(() => {});
      const parts = () => ({ parts: new ReadableStream<Uint8Array>({
        start(to) {
          to.enqueue(bytes(`data: ${JSON.stringify({ type: 'start', chat: id, turn })}\n\n`));
          // A late reply can be about an answer that's over already.
          if (chats.get(id)!.some((one) => one.id === turn && one.status === 'working')) mine.to = to;
          else to.close();
        },
        cancel() { mine.to = null; },
      }) });
      return now.reply === 'late' ? new Promise((done) => { setTimeout(() => done(parts()), 20_000); }) : parts();
    },
  });
  // Each chat has its own address.
  const ask = globalThis.fetch;
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    const id = /\/api\/chats\/(c\d+)$/.exec(url)?.[1];
    if (!id) return ask(url, init);
    if (!now.isOn || now.misses-- > 0) return gone();
    now.misses = 0;
    if (deleted.has(id)) return new Response(JSON.stringify(missing.body), { status: 404 });
    return new Response(JSON.stringify({ id, title: `Chat ${id}`, turns: chats.get(id) }));
  }) as typeof fetch;
  const working = () => [...chats.values()].flat().filter(({ status }) => status === 'working');
  const end = (status: 'done' | 'failed') => {
    for (const [id, turns] of chats) {
      chats.set(id, turns.map((turn) => (turn.status !== 'working' ? turn : { ...turn, status, problem: status === 'failed' ? FAILED : null, shown: status === 'failed' ? null : [{ type: 'text', text: `Answer ${turn.id} in ${id}.` }] })));
    }
    tell(status === 'done' ? { type: 'done' } : { type: 'problem', problem: FAILED });
    // The line itself closes a little later.
    if (line?.to && !line.isSilent && now.isOn) closing.push(line);
    line = null;
  };
  return {
    chats, deleted, byKey, now, working, end,
    sent: () => server.to('POST /api/chat').map(({ body }) => body as Sent),
    writes() { const [turn] = working(); if (turn && line?.turn === turn.id) tell({ type: 'text', text: 'Some words. ' }); },
    waits() { if (line?.to && !line.isSilent && now.isOn) line.to.enqueue(bytes(': wait\n\n')); },
    closes() { for (const { to } of closing.splice(0)) to?.close(); },
    silent() { if (line) line.isSilent = true; },
    cut() { const to = line?.to; if (line) line.to = null; to?.error(new Error('gone')); },
  };
}

const settle = async () => { for (let i = 0; i < 25; i++) await jest.advanceTimersByTimeAsync(4); };
const field = () => screen.queryByLabelText('Your message');
const buttonNamed = (name: string) => screen.queryAllByRole('button', { name }).find((one) => !one.props.accessibilityState?.disabled);
const drafts = async () => (await AsyncStorage.multiGet(await AsyncStorage.getAllKeys())).filter(([name]) => name.startsWith('draft:')).map(([, kept]) => JSON.parse(kept!).text as string);

beforeEach(async () => { jest.useFakeTimers({ doNotFake: ['queueMicrotask'] }); jest.mocked(AppState.addEventListener).mockClear(); await signedInPhone(); });
afterEach(() => jest.useRealTimers());

test.each(Array.from({ length: RUNS }, (_, i) => i + 1))('run %d', async (seed) => {
  const roll = dice(seed);
  const pick = <T,>(from: readonly T[]) => from[Math.floor(roll() * from.length)]!;
  const server = createServer();
  const steps: string[] = [];
  const open = async () => { const shown = await renderRouter('./src/app', { initialUrl: '/chat' }); await act(settle); return shown; };
  let shown = await open();
  let isAway = false;
  // Since when nothing keeps the app from knowing that an answer is over.
  let clear = Date.now();
  // How often each text was meant to be sent, and the last one sent.
  const meant = new Map<string, number>();
  let last: Sent | null = null;
  // How many taps in a row only said that the chat is gone.
  let inVain = 0;
  const TEXTS = ['Apples', 'Pears', 'Plums'];
  const sentAs = (text: string) => [...server.chats.values()].flat().filter(({ asked }) => asked === text).sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));
  const onServer = (text: string) => sentAs(text).length;
  const onScreen = (text: string) => { const turns = screen.queryByTestId('turns'); return turns ? within(turns).queryAllByText(text).length : 0; };
  // What the person sent in this chat and hasn't seen arrive, with how many of it there were before. The same words again are
  // the same message until then, or until its answer failed or its chat was deleted.
  const unsettled = new Map<string, { onServer: number; onScreen: number }>();
  // It shows while it's on its way too, but then it's still in the field.
  const isGone = (text: string) => server.deleted.has([...server.chats].find(([, turns]) => turns.includes(sentAs(text).at(-1)!))![0]);
  const settles = () => { for (const [text, was] of unsettled) if (onServer(text) > was.onServer && ((onScreen(text) > was.onScreen && field()?.props.value !== text) || sentAs(text).at(-1)!.status === 'failed' || isGone(text))) unsettled.delete(text); };
  // The one that's still in the field of a chat is the same message when they're back there. In another chat it's a new one.
  const left = new Map<string, [string, { onServer: number; onScreen: number }]>();
  // Home has the same field as a new chat.
  const isHome = () => !screen.queryByTestId('turns');
  const place = async () => { if (isHome()) return 'new'; const at = await AsyncStorage.getItem('draft:open chat'); return at ? (JSON.parse(at).text as string) : 'new'; };
  const moving = async (go: () => Promise<unknown>) => {
    settles();
    const from = await place();
    const was = last && unsettled.get(last.text);
    const kept = await AsyncStorage.getItem(`draft:${from}`);
    left.delete(from);
    if (was && kept && JSON.parse(kept).text === last!.text) left.set(from, [last!.text, was]);
    unsettled.clear();
    await go();
    const to = await place();
    const back = left.get(to);
    left.delete(to);
    if (back) unsettled.set(...back);
    clear = Date.now();
  };

  /** Taps something that sends. */
  const sends = async (tap: () => unknown) => {
    const before = server.sent().length;
    settles();
    const was = new Map(TEXTS.map((text) => [text, { onServer: onServer(text), onScreen: onScreen(text) }]));
    // An old key can turn out to be a failed answer's, and then the same tap sends a new one.
    await act(async () => { tap(); await settle(); });
    const first = server.sent().length;
    expect(first).toBeLessThanOrEqual(before + 2);
    const agree = buttonNamed('I agree');
    if (agree) await act(async () => { fireEvent.press(agree); await settle(); });
    const all = server.sent();
    expect(all.length).toBeLessThanOrEqual(first + 2);
    if (buttonNamed('I agree')) await act(async () => { fireEvent.press(buttonNamed('Not now')!); await settle(); });
    const sent = all.at(-1);
    if (all.length === before || !sent) return;
    clear = Date.now();
    // It's on the server, or the person sees why not, or still has it. The notice of an older failed answer says nothing about this tap.
    const isThere = onServer(sent.text) > was.get(sent.text)!.onServer || (onScreen(sent.text) > was.get(sent.text)!.onScreen && sentAs(sent.text).at(-1)?.status !== 'failed')
      || (unsettled.has(sent.text) && onServer(sent.text) > unsettled.get(sent.text)!.onServer);
    const isTold = [LOST, BUSY, OUT, GONE].some((words) => screen.queryByText(words)) || field()?.props.value === sent.text;
    if (!isThere && !isTold) throw new Error(`“${sent.text}” went nowhere, and nothing says so`);
    inVain = screen.queryByText(GONE) && onServer(sent.text) === was.get(sent.text)!.onServer && server.now.reply === 'start' ? inVain + 1 : 0;
    // The second can be about another chat.
    if (inVain > 2) throw new Error(`“${sent.text}” can’t be sent any more`);
    if (!unsettled.has(sent.text)) {
      meant.set(sent.text, (meant.get(sent.text) ?? 0) + 1);
      unsettled.set(sent.text, was.get(sent.text)!);
    }
    last = sent;
    const ok = buttonNamed('OK');
    if (ok) await act(async () => { fireEvent.press(ok); await settle(); });
  };
  const time = async (ms: number) => {
    for (let gone = 0; gone < ms; gone += 15_000) await act(async () => { server.closes(); server.waits(); await jest.advanceTimersByTimeAsync(Math.min(15_000, ms - gone)); await settle(); });
  };
  const moves = (state: 'active' | 'background') => act(async () => { [...always, ...jest.mocked(AppState.addEventListener).mock.calls].forEach(([, heard]) => heard(state)); await settle(); });

  // What the server says next, when that isn't left to the dice.
  let replies: (typeof server.now.reply)[] = [];
  const can: Record<string, () => Promise<unknown>> = {
    async send() {
      if (isAway || !field()) return;
      const text = pick(TEXTS);
      settles();
      // Typed over by the person, so not lost.
      if (last?.text !== text) last = null;
      await act(async () => { fireEvent.changeText(field()!, text); await settle(); });
      const tap = buttonNamed('Send');
      if (!tap) return;
      server.now.reply = replies.shift() ?? pick(['start', 'start', 'start', 'never', 'lost before', 'lost after', 'late', 'limit', 'limit']);
      await sends(() => fireEvent.press(tap));
    },
    async 'send what’s there'() {
      const tap = buttonNamed('Send');
      if (isAway || !tap || !TEXTS.includes(field()?.props.value)) return;
      server.now.reply = replies.shift() ?? pick(['start', 'start', 'lost before', 'lost after']);
      await sends(() => fireEvent.press(tap));
    },
    async 'chat goes'() { const id = pick([...server.chats.keys(), null]); if (id) { server.deleted.add(id); clear = Date.now(); } },
    async 'takes back the yes'() { server.now.agreed = false; },
    async again() {
      // Today has such buttons too.
      const chat = screen.queryByTestId('turns');
      const tap = chat && within(chat).queryAllByRole('button', { name: 'Try again' })[0];
      if (isAway || !tap) return;
      server.now.reply = replies.shift() ?? pick(['start', 'start', 'lost after']);
      await sends(() => fireEvent.press(tap));
    },
    async closes() { await act(async () => { server.closes(); await settle(); }); },
    async writes() { await act(async () => { server.writes(); await settle(); }); },
    async done() { if (server.working().length) clear = Date.now(); await act(async () => { server.end('done'); await settle(); }); },
    async fails() { if (server.working().length) clear = Date.now(); await act(async () => { server.end('failed'); await settle(); }); },
    async silence() { server.silent(); },
    async cut() { await act(async () => { server.cut(); await settle(); }); },
    async 'no signal'() { server.now.isOn = false; },
    async signal() { if (!server.now.isOn) clear = Date.now(); server.now.isOn = true; server.now.misses = 0; },
    async 'goes away'() { if (!isAway) { isAway = true; await moves('background'); server.cut(); } },
    async 'comes back'() { if (isAway) { isAway = false; clear = Date.now(); await moves('active'); } },
    restart: () => moving(async () => {
      await shown.unmount();
      server.cut();
      setPass(null);
      jest.mocked(AppState.addEventListener).mockClear();
      if (isAway) { isAway = false; always.forEach(([, heard]) => heard('active')); }
      shown = await open();
    }),
    async 'starts without a signal'() { server.now.isOn = false; await can.restart(); await can.signal(); },
    async 'new chat'() { const tap = buttonNamed('New chat'); if (!isAway && tap) await moving(() => act(async () => { fireEvent.press(tap); await settle(); })); },
    async 'goes Home'() { if (!isAway && !isHome()) await moving(() => act(async () => { fireEvent.press(buttonNamed('Back')!); await settle(); })); },
    async 'opens the app’s last chat'() { if (!isAway && isHome()) await moving(() => act(async () => { router.navigate('/chat'); await settle(); })); },
    async 'other chat'() {
      await can['goes Home']();
      const tap = buttonNamed('Your chats');
      if (isAway || !tap || !server.chats.size) return;
      await act(async () => { fireEvent.press(tap); await settle(); });
      const title = `Chat ${pick([...server.chats.keys()])}`;
      const row = screen.queryAllByRole('button', { name: new RegExp(`^${title}\\b`) })[0];
      await moving(() => act(async () => { fireEvent.press(row ?? screen.getByRole('button', { name: 'Close' })); await settle(); }));
    },
    // Someone who taps on without waiting.
    async hurry() {
      const [next, said] = pick<[string[], typeof replies]>([
        [['fails', 'again', 'done', 'send', 'again'], []],
        [['send', 'fails', 'again', 'done', 'send', 'again'], ['start', 'lost after', 'limit', 'start']],
        [['send', 'restart', 'fails', 'again', 'send what’s there'], []],
        [['send', 'restart', 'fails', 'send what’s there'], []],
        [['new chat', 'send', 'chat goes', 'send what’s there', 'send what’s there', 'send what’s there'], ['lost after', 'start', 'start', 'start']],
      ]);
      replies = said;
      for (const step of next) { await can[step]!(); await check(); }
      replies = [];
    },
    'a moment': () => time(3000),
    'a while': () => time(45_000),
  };

  const check = async () => {
    const turns = [...server.chats].flatMap(([chat, all]) => all.map((turn) => ({ ...turn, chat })));
    for (const text of TEXTS) if (onServer(text) > (meant.get(text) ?? 0)) throw new Error(`“${text}” is on the server ${onServer(text)} times, and was meant ${meant.get(text) ?? 0} times`);
    // What didn't arrive is still on the phone, or in the chat with its failed answer.
    if (last && !server.byKey.has(last.key) && !(await drafts()).some((text) => text.split('\n\n').includes(last!.text)) && !turns.some(({ asked, chat }) => asked === last!.text && chat === last!.chat)) throw new Error(`“${last.text}” is lost`);
    const at = (await AsyncStorage.getItem('draft:open chat'));
    const chat = at ? (JSON.parse(at).text as string) : null;
    for (const { children } of screen.queryAllByText(/^Answer t\d+ in c\d+\.$/, { includeHiddenElements: true })) expect(String(children[0])).toMatch(new RegExp(`in ${chat}\\.$`));
    const isOver = !server.working().length && server.now.isOn && !isAway;
    if (isOver && Date.now() - clear > LIMIT) expect(screen.queryAllByText(WORKING)).toEqual([]);
    return chat;
  };

  try {
    for (let i = 0; i < STEPS; i++) {
      const step = pick(Object.keys(can).concat('hurry', 'send', 'send', 'again', 'again', 'fails', 'silence', 'restart', 'a moment', 'a while'));
      steps.push(step);
      await can[step]();
      await check();
    }
    steps.push('the end');
    await can.signal();
    await can['comes back']();
    await can['opens the app’s last chat']();
    // A chat that couldn't be read is read again when someone comes back.
    if (screen.queryAllByText('No connection. Try again.').length || screen.queryByText(LOST)) await can['goes away']();
    await can['comes back']();
    await can.done();
    await time(60_000);
    const chat = await check();
    expect(screen.queryAllByText(WORKING)).toEqual([]);
    const here = chat ? server.chats.get(chat)! : [];
    expect(screen.queryAllByTestId('turn')).toHaveLength(here.length);
    for (const { asked } of here) expect(screen.queryAllByText(asked).length).toBeGreaterThan(0);
  } catch (wrong) {
    (wrong as Error).message = `Run ${seed}: ${steps.join(', ')}\n${(wrong as Error).message}`;
    throw wrong;
  }
}, 30_000);
