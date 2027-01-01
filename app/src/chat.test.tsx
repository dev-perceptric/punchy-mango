import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import * as WebBrowser from 'expo-web-browser';
import { AccessibilityInfo, ActionSheetIOS, Alert, AppState, FlatList, Image, Linking, useWindowDimensions } from 'react-native';

import { closeSheet, change, noSignal, serve, signedInPhone, tapAtOnce, type Answer } from '../test/phone';
import { setPass } from './api';
import './fresh';
import type { ChatEvent, Turn } from './types';

jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(async () => {}), notificationAsync: jest.fn(async () => {}), ImpactFeedbackStyle: { Light: 'light' }, NotificationFeedbackType: { Error: 'error' } }));
jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn(async () => ({ type: 'opened' })) }));
jest.mock('react-native/Libraries/Utilities/useWindowDimensions');

const ASKED = 'Which ads are wasting money?';
const LOST = 'No answer came back. Try again, and it won’t be counted twice.';
const WORKING = 'Still working on it…';
const NOT_COUNTED = 'That didn’t work, and the message wasn’t counted.';
const AGREE = 'To answer you, Punchy Mango sends your messages and the ad results it needs to Anthropic, the company behind Claude. They’re used to answer you.';
const OUT_PAID = 'You’ve used your 150 messages. Go on for $0.10 each from your AI credit?';
const OUT_FREE = 'You’ve used your 30 messages. You get new ones on February 1.';

const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
const said = () => say.mock.calls.map(([words]) => words);
const button = (name: string | RegExp) => screen.getByRole('button', { name });
const noButton = (name: string | RegExp) => expect(screen.queryByRole('button', { name })).toBeNull();
// Words that are still being written are kept from VoiceOver, so they're looked for on the screen itself.
const sees = (words: string | RegExp) => screen.queryByText(words, { includeHiddenElements: true }) !== null;
// Promises only go on with the made-up clock, a few steps at a time.
const settle = async () => { for (let i = 0; i < 60; i++) await jest.advanceTimersByTimeAsync(4); };
const pass = (ms: number) => act(async () => { if (ms > 240) await jest.advanceTimersByTimeAsync(ms - 240); await settle(); });
const field = () => screen.findByLabelText('Your message');
const typed = () => screen.getByLabelText('Your message').props.value;
const type = async (text: string) => fireEvent.changeText(await field(), text);
const press = async (name: string | RegExp) => { await fireEvent.press(button(name)); await pass(0); };
const ask = async (text = ASKED) => { await type(text); await press('Send'); };
// What listens from the start, also after `mockClear`.
const always = [...jest.mocked(AppState.addEventListener).mock.calls];
const becomes = (state: 'active' | 'background') => act(async () => { [...always, ...jest.mocked(AppState.addEventListener).mock.calls].forEach(([, heard]) => heard(state)); await settle(); });
const asks = () => jest.spyOn(Alert, 'alert').mockReset();
const choose = (asked: ReturnType<typeof asks>, title: string) => act(async () => { asked.mock.lastCall![2]!.find((one) => one.text === title)!.onPress?.(); await settle(); });
const open = async (url = '/chat') => { const shown = await renderRouter('./src/app', { initialUrl: url }); await pass(0); return shown; };
const drafts = async () => Object.fromEntries((await AsyncStorage.multiGet(await AsyncStorage.getAllKeys())).filter(([name]) => name.startsWith('draft:') && !name.endsWith('open chat')).map(([name, kept]) => [name.slice(6), JSON.parse(kept!).text]));

/** A chat answer that comes when the test wants it to. */
const answer = () => {
  let line: ReadableStreamDefaultController<Uint8Array>;
  const parts = new ReadableStream<Uint8Array>({ start(opened) { line = opened; } });
  const then = (work: () => void) => act(async () => { work(); await settle(); });
  return {
    parts,
    say: (...events: ChatEvent[]) => then(() => events.forEach((event) => line.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(event)}\n\n`)))),
    waits: () => then(() => line.enqueue(new TextEncoder().encode(': wait\n\n'))),
    end: () => then(() => line.close()),
    breaks: () => then(() => line.error(new Error('gone'))),
  };
};
const START = { type: 'start', chat: 'c1', turn: 't1' };
const text = (words: string) => ({ type: 'text', text: words });
const DONE = { type: 'done' };
const turn = (more: Partial<Turn> = {}): Turn => ({ id: 't1', asked: ASKED, shown: [text('Two of them.') as never], status: 'done', problem: null, at: Date.now(), ...more });

/** The server with one chat, c1. A test changes `now` to let something happen there. */
const serveChat = (turns: Turn[] = [], more: Record<string, Answer> = {}) => {
  const now = { turns, agreed: true, gone: false };
  const missing = { status: 404, body: { problem: 'That chat isn’t here any more.', code: 'missing' } };
  const server = serve({
    'GET /api/chats': () => ({ body: { agreed: now.agreed, chats: now.turns.length && !now.gone ? [{ id: 'c1', title: 'Wasted spend', at: Date.now() }] : [], messages: 150, messagesUsed: 1, extra: 10 } }),
    'GET /api/chats/c1': () => (now.gone ? missing : { body: { id: 'c1', title: 'Wasted spend', turns: now.turns } }),
    'DELETE /api/chats/c1': () => { now.gone = true; return { body: {} }; },
    'POST /api/chat/agree': () => { now.agreed = true; return { body: {} }; },
    ...more,
  });
  return { ...server, now, missing, sent: () => server.to('POST /api/chat').map((a) => a.body), reads: () => server.to('GET /api/chats/c1').length };
};
const refuses = (status: number, code: string | undefined, problem: string): Answer => ({ status, body: { problem, code } });
// The list is on Home, which is below the chat.
const toHome = async () => { await act(async () => router.dismissTo('/')); await pass(0); };
const openPast = async () => { await toHome(); await press('Your chats'); await pass(0); await press(/^Wasted spend/); await pass(0); };

let minute = new Date(2027, 2, 1, 8, 0).getTime();
beforeEach(async () => {
  // Streams hold on to the first `queueMicrotask` they see, so that one can't be a made-up one that ends with its test.
  jest.useFakeTimers({ now: (minute += 60_000), doNotFake: ['queueMicrotask'] });
  jest.mocked(useWindowDimensions).mockReturnValue({ width: 375, height: 667, scale: 2, fontScale: 1 });
  jest.mocked(AppState.addEventListener).mockClear();
  jest.mocked(WebBrowser.openBrowserAsync).mockClear();
  say.mockClear();
  await signedInPhone();
});
afterEach(() => jest.useRealTimers());

describe('an answer', () => {
  test('shows as it’s written, then its cards', async () => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': { parts: line.parts }, 'GET /api/changes': () => ({ body: { changes: [change('Old banner')] } }) });
    await open();
    await ask();
    await line.say(START);
    expect(server.sent()).toEqual([{ key: expect.any(String), chat: null, text: ASKED, pay: false }]);
    expect(screen.getByText(ASKED)).toBeOnTheScreen();
    expect(typed()).toBe('');
    await line.say({ type: 'tool', name: 'list_ads' });
    expect(screen.getByText('Looking at your ads')).toBeOnTheScreen();
    await line.say(text('Two of '), text('them.'));
    expect(sees('Two of them.')).toBe(true);
    const looks = server.to('GET /api/changes').length;
    await line.say({ type: 'changes', changes: [{ id: 'Old banner', text: 'Meta: Pause the ad “Old banner”', status: 'waiting' }] });
    expect(within(screen.getByTestId('turns')).getByRole('button', { name: 'Approve: pause the ad Old banner' })).toBeOnTheScreen();
    // The buttons depend on the server's own list, so that's read when a card comes.
    expect(server.to('GET /api/changes').length).toBeGreaterThan(looks);
    server.now.turns = [turn({ shown: [{ type: 'text', text: 'Two of them.' }, { type: 'changes', changes: [change('Old banner')] }] })];
    await line.say(DONE);
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
    expect(screen.queryByText('Looking at your ads')).toBeNull();
    expect(within(screen.getByTestId('turns')).getAllByTestId('change')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Wasted spend' })).toBeOnTheScreen();
  });

  test('Send is busy until it’s over, and can’t be tapped twice', async () => {
    const line = answer();
    const server = serveChat([turn()], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await type(ASKED);
    const send = button('Send');
    await tapAtOnce(send, send);
    await line.say(START);
    await type('And now?');
    expect(button('Send')).toBeBusy();
    expect(button('Send')).toBeDisabled();
    await line.say(DONE);
    expect(button('Send')).toBeEnabled();
    expect(server.sent()).toHaveLength(1);
    expect(typed()).toBe('And now?');
  });

  test('the message shows right after Send, before the server has it', async () => {
    const line = answer();
    serveChat([], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await ask();
    expect(screen.getByText(ASKED)).toBeOnTheScreen();
    expect(screen.getByText('Working on it…')).toBeOnTheScreen();
    await line.say(START);
    expect(screen.getAllByText(ASKED)).toHaveLength(1);
  });

  test('a tool or event it doesn’t know is skipped', async () => {
    const line = answer();
    serveChat([turn()], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await ask();
    await line.say(START, { type: 'tool', name: 'read_minds' }, { type: 'sparkles' }, text('Hi.'), { type: 'text' }, { type: 'changes' });
    expect(sees('Hi.')).toBe(true);
    expect(sees(/read_minds|sparkles|undefined/)).toBe(false);
  });

  test('E49: one that fails drops its words, keeps its cards and isn’t counted', async () => {
    const line = answer();
    const second = answer();
    const lines = [line, second];
    const server = serveChat([], { 'POST /api/chat': () => ({ parts: lines.shift()!.parts }) });
    await open();
    await ask();
    await line.say(START, text('Half an ans'), { type: 'changes', changes: [{ id: 'x', text: 'Meta: Pause the ad “x”', status: 'waiting' }] });
    server.now.turns = [turn({ status: 'failed', problem: NOT_COUNTED, shown: [{ type: 'changes', changes: [change('x')] }] })];
    await line.say({ type: 'problem', problem: NOT_COUNTED });
    expect(sees(/Half an ans/)).toBe(false);
    expect(screen.getByText(NOT_COUNTED)).toBeOnTheScreen();
    expect(within(screen.getByTestId('turns')).getAllByTestId('change')).toHaveLength(1);
    expect(said().filter((words) => words === NOT_COUNTED)).toHaveLength(1);
    // The message was given back, so this is a new one.
    await press('Try again');
    await second.say({ ...START, turn: 't2' });
    const [first, again] = server.sent();
    expect(again).toMatchObject({ chat: 'c1', text: ASKED });
    expect(again.key).not.toBe(first.key);
  });

  test('one that asks for less has no Try again', async () => {
    serveChat([turn({ status: 'failed', shown: null, problem: 'That took too long, and the message wasn’t counted. Try asking for less at once.' })]);
    await open();
    await openPast();
    expect(screen.getByText(/^That took too long/)).toBeOnTheScreen();
    noButton('Try again');
  });

  test('VoiceOver hears “Working” once, and the whole answer once', async () => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await ask();
    await line.say(START, { type: 'tool', name: 'list_ads' }, text('Two '), { type: 'tool', name: 'ad_results' });
    await line.say(text('of **them**.'));
    expect(said()).toEqual(['Working']);
    // Not piece by piece.
    expect(screen.queryByText(/of them/)).toBeNull();
    server.now.turns = [turn({ shown: [{ type: 'text', text: 'Two ' }, { type: 'text', text: 'of **them**.' }] })];
    await line.say(DONE);
    await pass(7000);
    expect(said()).toEqual(['Working', 'Two\nof them.']);
  });
});

describe('a lost line', () => {
  test('a dropped line loads the saved answer', async () => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await ask();
    server.now.turns = [turn({ status: 'working', shown: null })];
    await line.say(START, text('Two '));
    await line.breaks();
    expect(screen.getByText(WORKING)).toBeOnTheScreen();
    const first = server.reads();
    await pass(3000);
    expect(server.reads()).toBe(first + 1);
    await pass(3000);
    expect(server.reads()).toBe(first + 2);
    server.now.turns = [turn()];
    await pass(3000);
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
    expect(screen.queryByText(WORKING)).toBeNull();
    const last = server.reads();
    await pass(30_000);
    expect(server.reads()).toBe(last);
    expect(server.sent()).toHaveLength(1);
    expect(said()).toEqual(['Working', 'Two of them.']);
  });

  test('a line that just ends, without saying how, is a lost one too', async () => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await ask();
    server.now.turns = [turn({ status: 'working', shown: null })];
    await line.say(START);
    await line.end();
    expect(screen.getByText(WORKING)).toBeOnTheScreen();
  });

  test('E37: the phone locks, and the finished answer is there when it’s back', async () => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await ask();
    await line.say(START);
    server.now.turns = [turn({ status: 'working', shown: null })];
    await becomes('background');
    const before = server.reads();
    await pass(60_000);
    expect(server.reads()).toBe(before);
    server.now.turns = [turn()];
    await becomes('active');
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
    expect(server.sent()).toHaveLength(1);
  });

  test('a line that goes silent is a lost one, and “: wait” isn’t silence', async () => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await ask();
    await line.say(START, text('Two '));
    server.now.turns = [turn()];
    for (let i = 0; i < 4; i++) { await pass(30_000); await line.waits(); }
    expect(server.reads()).toBe(0);
    await pass(45_000);
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
    expect(server.sent()).toHaveLength(1);
  });

  test.each(['without any reply', 'with a reply but no start'])('%s it stops waiting, and the same key goes again', async (how) => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': () => (how === 'without any reply' ? new Promise(() => {}) : { parts: line.parts }) });
    await open();
    await ask();
    await pass(30_000);
    expect(screen.queryByText(LOST)).toBeNull();
    await pass(15_000);
    expect(screen.getByText(LOST)).toBeOnTheScreen();
    expect(typed()).toBe(ASKED);
    await press('Try again');
    const [first, second] = server.sent();
    expect(second).toEqual(first);
  });

  test('leaving the app before the first reply: the saved chat tells whether it arrived', async () => {
    const server = serveChat([turn()], { 'POST /api/chat': () => new Promise(() => {}) });
    await open();
    await openPast();
    await ask('And now?');
    await becomes('background');
    server.now.turns = [turn(), turn({ id: 't2', asked: 'And now?', shown: [{ type: 'text', text: 'Better.' }] })];
    await becomes('active');
    expect(screen.getByText('Better.')).toBeOnTheScreen();
    expect(screen.queryByText(LOST)).toBeNull();
    expect(typed()).toBe('');
    expect(button('New chat')).toBeEnabled();
    expect(server.sent()).toHaveLength(1);
  });

  test('words asked before aren’t taken for a lost message in a chat that wasn’t read yet', async () => {
    let isOn = false;
    const server = serveChat([turn()], { 'GET /api/chats/c1': () => (isOn ? { body: { id: 'c1', title: 'Wasted spend', turns: [turn()] } } : noSignal()), 'POST /api/chat': () => noSignal() });
    await open();
    await openPast();
    await ask();
    expect(screen.getByText(LOST)).toBeOnTheScreen();
    isOn = true;
    await becomes('background');
    await becomes('active');
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
    expect(screen.getByText(LOST)).toBeOnTheScreen();
    expect(typed()).toBe(ASKED);
    expect(Object.values(await drafts())).toEqual([ASKED]);
    expect(server.sent()).toHaveLength(1);
  });

  test('after a failed answer, Try again is a new message, also when its key is still on the phone', async () => {
    const line = answer();
    const server = serveChat([turn()], { 'POST /api/chat': ({ key }) => {
      if (server.sent().length === 1) return noSignal();
      return key === server.sent()[0].key ? { body: { chat: 'c1', turn: 't2' } } : { parts: line.parts };
    } });
    const shown = await open();
    await openPast();
    await ask('And now?');
    await shown.unmount();
    server.now.turns = [turn(), turn({ id: 't2', asked: 'And now?', status: 'failed', problem: NOT_COUNTED, shown: null })];
    await open();
    await press('Try again');
    await line.say({ ...START, turn: 't3' }, text('Better.'));
    expect(sees('Better.')).toBe(true);
    expect(server.sent().at(-1)).toMatchObject({ chat: 'c1', text: 'And now?' });
    expect(server.sent().at(-1).key).not.toBe(server.sent()[0].key);
  });

  describe('a message that was lost, and failed while the app was closed, goes again with a new key', () => {
    const LATE = turn({ id: 't2', asked: 'And now?', status: 'failed', problem: NOT_COUNTED, shown: null });
    /** Loses a message, and opens the app again after its answer failed. The server knows the old key. */
    const reopens = async (from: 'c1' | null, { fails = [] as string[], chat = {} as Record<string, Answer> } = {}) => {
      const line = answer();
      const server = serveChat(from ? [turn()] : [], { ...chat, 'POST /api/chat': ({ key }) => {
        if (server.sent().length === 1) return noSignal();
        const wrong = fails.shift();
        if (wrong === 'signal') return noSignal();
        if (wrong === 'agree') return refuses(403, 'agree', 'Say yes to using AI first.') as never;
        return key === server.sent()[0].key ? { body: { chat: 'c1', turn: 't2' } } : { parts: line.parts };
      } });
      const shown = await open();
      if (from) await openPast();
      await ask('And now?');
      await shown.unmount();
      server.now.turns = from ? [turn(), LATE] : [LATE];
      const again = await open();
      expect(typed()).toBe('And now?');
      const answered = async (requests: number) => {
        expect(server.sent()).toHaveLength(requests);
        // What they typed stays until the server has the new one.
        await line.say({ ...START, turn: 't3' }, text('Better.'));
        expect(sees('Better.')).toBe(true);
        expect(typed()).toBe('');
        expect(server.sent().at(-1)).toMatchObject({ chat: 'c1', text: 'And now?' });
        expect(server.sent().at(-1).key).not.toBe(server.sent()[0].key);
      };
      return { server, answered, again };
    };

    test('with Send', async () => {
      const { answered } = await reopens('c1');
      await press('Send');
      await answered(3);
    });

    test('with Try again on the lost notice', async () => {
      const { answered } = await reopens('c1', { fails: ['signal'] });
      await press('Try again');
      expect(screen.getByText(LOST)).toBeOnTheScreen();
      await press('Try again');
      await answered(4);
    });

    test('after agreeing again', async () => {
      const { answered } = await reopens('c1', { fails: ['agree'] });
      await press('Try again');
      await press('I agree');
      await answered(4);
    });

    test('when it was the first one of a new chat, which isn’t open here', async () => {
      const { answered } = await reopens(null);
      await press('Send');
      await answered(3);
    });

    test('and stays in the chat that the server made for it, also when the new one is lost', async () => {
      const { server, answered } = await reopens(null, { fails: ['', 'signal'] });
      await press('Send');
      expect(screen.getByText(LOST)).toBeOnTheScreen();
      await press('Try again');
      await answered(4);
      const [, , lost, again] = server.sent();
      expect(again).toEqual(lost);
    });

    test('when the chat couldn’t be read at first', async () => {
      let isOn = true;
      const { server, answered, again } = await reopens('c1', { chat: { 'GET /api/chats/c1': () => (isOn ? { body: { id: 'c1', title: 'Wasted spend', turns: server.now.turns } } : noSignal()) } });
      isOn = false;
      await again.unmount();
      await open();
      // Nobody can tell yet whether it failed, so the message stays and nothing new is sent.
      await press('Send');
      expect(screen.getByText(LOST)).toBeOnTheScreen();
      expect(typed()).toBe('And now?');
      expect(server.sent()).toHaveLength(2);
      isOn = true;
      await press('Send');
      await answered(4);
    });
  });

  test.each(['done', 'failed'] as const)('the first message of a new chat was lost, its answer is %s, and the chat was deleted: it can be sent again', async (status) => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': ({ key }) => {
      if (server.sent().length === 1) return noSignal();
      return key === server.sent()[0].key ? { body: { chat: 'c1', turn: 't1' } } : { parts: line.parts };
    } });
    await open();
    await ask();
    server.now.turns = [turn({ status })];
    server.now.gone = true;
    await press('Try again');
    expect(screen.getByText('That chat isn’t here any more.')).toBeOnTheScreen();
    expect(typed()).toBe(ASKED);
    await press('Send');
    await line.say({ ...START, chat: 'c2', turn: 't2' }, text('Better.'));
    expect(sees('Better.')).toBe(true);
    expect(typed()).toBe('');
    const [first, second, third] = server.sent();
    expect(second).toEqual(first);
    expect(third).toEqual({ ...first, key: third.key });
    expect(third.key).not.toBe(first.key);
  });

  test('a lost message that turns out to be in another chat: that one shows, and nothing of this one', async () => {
    const line = answer();
    let reads = 0;
    const server = serveChat([turn({ asked: 'X' })], {
      'GET /api/chats/c1': () => (reads++ ? noSignal() : { body: { id: 'c1', title: 'Wasted spend', turns: server.now.turns } }),
      'GET /api/chats/c2': { body: { id: 'c2', title: 'Other', turns: [turn({ id: 'y', asked: 'Y', shown: [{ type: 'text', text: 'Here.' }] })] } },
      'POST /api/chat': ({ text: words }) => (words === 'Y' ? { parts: line.parts } : server.sent().length === 1 ? noSignal() : { body: { chat: 'c1', turn: 't1' } }),
    });
    await open();
    await ask('X');
    await ask('Y');
    await line.say({ ...START, chat: 'c2', turn: 'y' }, text('Here.'), DONE);
    expect(screen.getByText('Here.')).toBeOnTheScreen();
    await ask('X');
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
    expect(screen.queryByText('Here.')).toBeNull();
    expect(said().at(-1)).toBe('Two of them.');
  });

  const FAILED_ONE = turn({ id: 't2', asked: 'X', status: 'failed', problem: NOT_COUNTED, shown: null });
  const ANSWERED = turn({ id: 't3', asked: 'X', shown: [{ type: 'text', text: 'Better.' }] });
  test('Try again on an older failed answer keeps the key of the same words that were lost after it', async () => {
    let isOn = true;
    const server = serveChat([turn(), FAILED_ONE], {
      'GET /api/chats/c1': () => (isOn ? { body: { id: 'c1', title: 'Wasted spend', turns: server.now.turns } } : noSignal()),
      'POST /api/chat': ({ text: words }) => {
        if (words === 'Y') return refuses(402, 'limit', OUT_FREE) as never;
        return server.sent().filter((one) => one.text === 'X').length === 1 ? noSignal() : { body: { chat: 'c1', turn: 't3' } };
      },
    });
    await open();
    await openPast();
    isOn = false;
    await press('Try again');
    expect(screen.getByText(LOST)).toBeOnTheScreen();
    // The server did answer it.
    isOn = true;
    server.now.turns = [turn(), FAILED_ONE, ANSWERED];
    await ask('Y');
    await press('OK');
    await press('Try again');
    const [first, , again] = server.sent();
    expect(again).toEqual(first);
    expect(server.sent()).toHaveLength(3);
    expect(screen.getByText('Better.')).toBeOnTheScreen();
    expect(typed()).toBe('Y');
  });

  test('and also when the app was closed in between', async () => {
    const server = serveChat([turn(), FAILED_ONE], { 'POST /api/chat': () => (server.sent().length === 1 ? noSignal() : { body: { chat: 'c1', turn: 't3' } }) });
    const shown = await open();
    await openPast();
    await ask('X');
    await shown.unmount();
    await open();
    // It gets there just after the chat was read.
    server.now.turns = [turn(), FAILED_ONE, ANSWERED];
    await press('Try again');
    const [first, again] = server.sent();
    expect(again).toEqual(first);
    expect(server.sent()).toHaveLength(2);
    expect(screen.getByText('Better.')).toBeOnTheScreen();
  });

  test('locking the phone right after Send in a new chat: the answer is there when it’s back', async () => {
    let reply: (said: { parts: ReadableStream<Uint8Array> }) => void = () => {};
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': () => new Promise((done) => { reply = done; }) });
    await open();
    await ask();
    await becomes('background');
    await act(async () => { reply({ parts: line.parts }); await settle(); });
    await line.say(START);
    server.now.turns = [turn()];
    await becomes('active');
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
    expect(screen.queryByText(LOST)).toBeNull();
    expect(typed()).toBe('');
    expect(server.sent()).toHaveLength(1);
  });

  test('a request without a reply gets 40 seconds from the return', async () => {
    const server = serveChat([], { 'POST /api/chat': () => new Promise(() => {}) });
    await open();
    await ask();
    await pass(30_000);
    await becomes('background');
    await pass(300_000);
    await becomes('active');
    await pass(35_000);
    expect(screen.queryByText(LOST)).toBeNull();
    await pass(10_000);
    expect(screen.getByText(LOST)).toBeOnTheScreen();
    expect(typed()).toBe(ASKED);
    expect(server.sent()).toHaveLength(1);
  });

  test('“Working” is said once when the saved chat has the message before the first reply', async () => {
    const line = answer();
    const server = serveChat([turn()], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await openPast();
    await ask('And now?');
    await becomes('background');
    server.now.turns = [turn(), turn({ id: 't2', asked: 'And now?', status: 'working', shown: null })];
    await becomes('active');
    await line.say({ ...START, turn: 't2' }, text('Better.'));
    expect(sees('Better.')).toBe(true);
    expect(said().filter((words) => words === 'Working')).toHaveLength(1);
  });

  test('one that was lost and arrives after the next one was typed keeps both apart', async () => {
    let isOn = true;
    const server = serveChat([turn()], { 'POST /api/chat': ({ text: words }) => (words === 'X' ? noSignal() : { status: 409, body: { problem: 'Wait for the answer that’s on its way.', code: 'busy' } }), 'GET /api/chats/c1': () => (isOn ? { body: { id: 'c1', title: 'Wasted spend', turns: server.now.turns } } : noSignal()) });
    await open();
    await openPast();
    isOn = false;
    await ask('X');
    isOn = true;
    server.now.turns = [turn(), turn({ id: 't2', asked: 'X', status: 'working', shown: null })];
    await ask('Y');
    expect(typed()).toBe('Y');
    server.now.turns = [turn(), turn({ id: 't2', asked: 'X', status: 'failed', problem: NOT_COUNTED, shown: null })];
    await pass(3100);
    await press('Try again');
    const [x, y, again] = server.sent();
    expect(again).toMatchObject({ text: 'X' });
    expect(new Set([x.key, y.key, again.key]).size).toBe(3);
    expect(typed()).toBe('Y');
    // Y's own key is still on the phone.
    expect(JSON.parse((await AsyncStorage.getItem('draft:c1'))!)).toMatchObject({ text: 'Y', key: y.key });
  });

  test('an old line that ends late says nothing about the next message', async () => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': () => (server.sent().length === 1 ? { parts: line.parts } : new Promise(() => {})) });
    await open();
    await ask();
    server.now.turns = [turn()];
    await line.say(START, DONE);
    await ask('And now?');
    await line.end();
    expect(button('Send')).toBeBusy();
    expect(screen.getByText('Working on it…')).toBeOnTheScreen();
    expect(server.sent()).toHaveLength(2);
  });

  test('Try again in a chat that’s gone by then keeps the words', async () => {
    let isOn = false;
    const server = serveChat([turn()], { 'POST /api/chat': () => (isOn ? { body: { chat: 'c1', turn: 't2' } } : noSignal()) });
    await open();
    await openPast();
    await ask('And now?');
    isOn = true;
    server.now.gone = true;
    await press('Try again');
    await pass(0);
    expect(screen.getByText('That chat isn’t here any more.')).toBeOnTheScreen();
    expect(typed()).toBe('And now?');
  });

  test('nothing is asked any more once the screen is gone', async () => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await ask();
    server.now.turns = [turn({ status: 'working', shown: null })];
    await line.say(START);
    await line.breaks();
    await act(async () => router.dismissTo('/'));
    await pass(0);
    const before = server.reads();
    await pass(30_000);
    expect(server.reads()).toBe(before);
    await act(async () => router.navigate('/chat'));
    await pass(3000);
    expect(server.reads()).toBeGreaterThan(before);
  });

  test('the same message sent again has the same key', async () => {
    const line = answer();
    let isOn = false;
    const server = serveChat([], { 'POST /api/chat': () => (isOn ? { parts: line.parts } : noSignal()) });
    await open();
    await ask();
    expect(screen.getByText(LOST)).toBeOnTheScreen();
    expect(typed()).toBe(ASKED);
    await pass(60_000);
    expect(server.sent()).toHaveLength(1);
    isOn = true;
    await press('Try again');
    await line.say(START, DONE);
    const [first, second] = server.sent();
    expect(second).toEqual(first);
    expect(typed()).toBe('');
  });

  test('and a new message has a new one', async () => {
    const lines = [answer(), answer(), answer()];
    const server = serveChat([turn()], { 'POST /api/chat': () => ({ parts: lines[server.sent().length - 1].parts }) });
    await open();
    for (const [i, words] of ['One', 'Two', 'One'].entries()) {
      await ask(words);
      await lines[i].say({ ...START, turn: `n${i}` }, DONE);
    }
    expect(new Set(server.sent().map(({ key }) => key)).size).toBe(3);
    expect(server.sent().map(({ chat }) => chat)).toEqual([null, 'c1', 'c1']);
  });

  test('E38: the server already has it, so the saved chat is read', async () => {
    const server = serveChat([turn()], { 'POST /api/chat': { body: { chat: 'c1', turn: 't1' } } });
    await open();
    await ask();
    await pass(0);
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
    expect(screen.getAllByText(ASKED)).toHaveLength(1);
    expect(typed()).toBe('');
    expect(server.sent()).toHaveLength(1);
    // It was over already.
    expect(said()).toEqual(['Two of them.']);
  });

  test('in a chat that’s there already, one that did arrive is found without sending again', async () => {
    const server = serveChat([turn()], { 'POST /api/chat': () => { server.now.turns = [turn(), turn({ id: 't2', asked: 'And now?', status: 'working', shown: null })]; return noSignal(); } });
    await open();
    await openPast();
    await ask('And now?');
    await pass(0);
    expect(screen.queryByText(LOST)).toBeNull();
    expect(screen.getByText(WORKING)).toBeOnTheScreen();
    expect(typed()).toBe('');
    server.now.turns = [turn(), turn({ id: 't2', asked: 'And now?', shown: [{ type: 'text', text: 'Better.' }] })];
    await pass(3000);
    expect(screen.getByText('Better.')).toBeOnTheScreen();
    expect(server.sent()).toHaveLength(1);
  });

  test('the key outlives the app being closed', async () => {
    const server = serveChat([], { 'POST /api/chat': () => noSignal() });
    const shown = await open();
    await ask();
    await shown.unmount();
    setPass(null);
    await open();
    expect(typed()).toBe(ASKED);
    await press('Send');
    const [first, second] = server.sent();
    expect(second.key).toBe(first.key);
  });
});

describe('agreeing first', () => {
  const unsure = (line = answer()) => { const server = serveChat([], { 'POST /api/chat': { parts: line.parts } }); server.now.agreed = false; return { server, line }; };

  test('the first message asks to agree first', async () => {
    const { server, line } = unsure();
    await open();
    await ask();
    expect(screen.getByText(AGREE)).toBeOnTheScreen();
    await press('Not now');
    expect(screen.queryByText(AGREE)).toBeNull();
    expect(typed()).toBe(ASKED);
    expect(server.to('POST /api/chat/agree')).toHaveLength(0);
    expect(server.sent()).toHaveLength(0);

    await press('Send');
    await press('I agree');
    await line.say(START);
    expect(server.asked.map(({ what }) => what).filter((what) => what.startsWith('POST'))).toEqual(['POST /api/chat/agree', 'POST /api/chat']);
  });

  test('closing the sheet while the yes is on its way sends nothing, also not for a later tap', async () => {
    let yes = () => {};
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': { parts: line.parts }, 'POST /api/chat/agree': () => new Promise((done) => { yes = () => done({ body: {} }); }) });
    server.now.agreed = false;
    await open();
    await ask();
    await tapAtOnce(button('I agree'));
    await act(async () => closeSheet());
    expect(screen.queryByText(AGREE)).toBeNull();
    await press('Send');
    await act(async () => { yes(); await settle(); });
    expect(server.sent()).toHaveLength(0);
    expect(screen.getByText(AGREE)).toBeOnTheScreen();
    await press('Not now');
    // Nothing is lost, and the yes itself stays.
    expect(typed()).toBe(ASKED);
    await press('Send');
    await line.say(START);
    expect(server.sent()).toHaveLength(1);
  });

  test('a yes that couldn’t be saved sends nothing', async () => {
    const server = serveChat([], { 'POST /api/chat/agree': () => noSignal() });
    server.now.agreed = false;
    await open();
    await ask();
    await press('I agree');
    expect(screen.getByText('No connection. Try again.')).toBeOnTheScreen();
    expect(screen.getByText(AGREE)).toBeOnTheScreen();
    expect(server.sent()).toHaveLength(0);
  });

  test('E56: a yes taken back elsewhere is asked for again, with the same key', async () => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': () => (server.to('POST /api/chat/agree').length ? { parts: line.parts } : refuses(403, 'agree', 'Say yes to using AI first.') as never) });
    await open();
    await ask();
    expect(screen.getByText(AGREE)).toBeOnTheScreen();
    expect(typed()).toBe(ASKED);
    await press('I agree');
    await line.say(START);
    const [first, second] = server.sent();
    expect(second).toEqual(first);
  });

  test('it links to Privacy', async () => {
    unsure();
    await open();
    await ask();
    await fireEvent.press(screen.getByRole('link', { name: 'Privacy Policy' }));
    expect(WebBrowser.openBrowserAsync).toHaveBeenCalledWith('https://punchymango.com/privacy?app');
  });
});

describe('out of messages', () => {
  const paid = { 'GET /api/account': { body: { email: 'maya@shop.example', plan: { id: 'plus' } } } };

  test('on a paid plan it asks once for this chat, and only pays after a yes', async () => {
    const lines = [answer(), answer()];
    const server = serveChat([turn()], { ...paid, 'POST /api/chat': ({ pay }) => (pay ? { parts: lines.shift()!.parts } : refuses(402, 'limit', OUT_PAID) as never) });
    const [one, two] = lines;
    await open();
    await ask();
    expect(screen.getByText(OUT_PAID)).toBeOnTheScreen();
    await press('Not now');
    expect(typed()).toBe(ASKED);
    expect(server.sent().map(({ pay }) => pay)).toEqual([false]);
    await press('Send');
    await press('Go on');
    await one.say(START, DONE);
    expect(server.sent().map(({ pay }) => pay)).toEqual([false, false, true]);
    expect(new Set(server.sent().map(({ key }) => key)).size).toBe(1);
    await ask('And now?');
    await two.say({ ...START, turn: 't2' }, DONE);
    expect(server.sent().at(-1)).toMatchObject({ chat: 'c1', pay: true });
    // Another chat asks again.
    await press('New chat');
    await ask('Something else');
    expect(server.sent().at(-1)).toMatchObject({ chat: null, pay: false });
    expect(screen.getByText(OUT_PAID)).toBeOnTheScreen();
  });

  test('on Free it says when new ones come, without a way to pay', async () => {
    const server = serveChat([], { 'POST /api/chat': refuses(402, 'limit', OUT_FREE) });
    await open();
    await ask();
    expect(screen.getByText(OUT_FREE)).toBeOnTheScreen();
    noButton('Go on');
    await press('OK');
    expect(typed()).toBe(ASKED);
    expect(server.sent()).toHaveLength(1);
  });

  test('without enough credit there’s nothing to say yes to', async () => {
    serveChat([], { ...paid, 'POST /api/chat': refuses(402, 'not_enough', 'There isn’t enough AI credit left for another message. You get new messages on March 20.') });
    await open();
    await ask();
    expect(screen.getByText(/^There isn’t enough AI credit/)).toBeOnTheScreen();
    noButton('Go on');
  });
});

describe('a message that isn’t taken', () => {
  test.each([
    [503, 'daily', 'Chat is taking a break today. Your ads and approvals still work.'], [503, 'off', 'Chat isn’t switched on yet.'], [429, 'slow', 'That’s a lot at once. Wait a minute.'],
  ])('%d %s shows the words and keeps the text', async (status, code, words) => {
    serveChat([], { 'POST /api/chat': refuses(status, code, words) });
    await open();
    await ask();
    expect(screen.getByText(words)).toBeOnTheScreen();
    expect(said()).toEqual([words]);
    expect(typed()).toBe(ASKED);
  });

  test('a long chat goes on in a new one, with the text', async () => {
    const server = serveChat([turn()], { 'POST /api/chat': refuses(409, 'long', 'This chat is getting long. Start a new one to keep going.') });
    await open();
    await openPast();
    await ask('And now?');
    expect(screen.getByText('This chat is getting long. Start a new one to keep going.')).toBeOnTheScreen();
    await fireEvent.press(screen.getAllByRole('button', { name: 'New chat' }).at(-1)!);
    await pass(0);
    expect(screen.queryByText('Two of them.')).toBeNull();
    expect(typed()).toBe('And now?');
    expect(server.sent()).toHaveLength(1);
  });

  test('E52: a chat that’s gone makes room for a new one with the text', async () => {
    const line = answer();
    const server = serveChat([turn()], { 'POST /api/chat': ({ chat }) => (chat ? server.missing : { parts: line.parts }) });
    await open();
    await openPast();
    await ask('And now?');
    await pass(0);
    expect(screen.getByText('That chat isn’t here any more.')).toBeOnTheScreen();
    expect(screen.queryByText('Two of them.')).toBeNull();
    expect(typed()).toBe('And now?');
    await press('Send');
    await line.say({ ...START, chat: 'c2' });
    expect(server.sent().at(-1)).toMatchObject({ chat: null, text: 'And now?' });
  });

  test('E40: another phone is writing, so its answer shows first, and nothing is sent by itself', async () => {
    const server = serveChat([turn()], { 'POST /api/chat': () => { server.now.turns = [turn(), turn({ id: 't2', asked: 'From my iPad', status: 'working', shown: null })]; return refuses(409, 'busy', 'Your last message is still being answered.') as never; } });
    await open();
    await openPast();
    await ask('And now?');
    await pass(0);
    expect(screen.getByText('From my iPad')).toBeOnTheScreen();
    expect(screen.getByText('Your last message is still being answered.')).toBeOnTheScreen();
    expect(typed()).toBe('And now?');
    server.now.turns = [turn(), turn({ id: 't2', asked: 'From my iPad', shown: [{ type: 'text', text: 'Here.' }] })];
    await pass(3000);
    expect(screen.getByText('Here.')).toBeOnTheScreen();
    expect(screen.queryByText('Your last message is still being answered.')).toBeNull();
    expect(server.sent()).toHaveLength(1);
    expect(button('Send')).toBeEnabled();
  });

  test('the pass has ended: one return to sign-in, and the text is kept for the same person', async () => {
    serveChat([], { 'POST /api/chat': { status: 401, body: { problem: 'Sign in first.' } } });
    await open();
    await ask();
    await waitFor(() => expect(screen).toHavePathname('/welcome'));
    await pass(10);
    expect(await drafts()).toEqual({ new: ASKED });
  });

  test('E41: empty, spaces or too long can’t be sent, and a counter shows near the end', async () => {
    const server = serveChat();
    await open();
    for (const [words, counter] of [['', null], [' \n ', null], ['a'.repeat(4001), '4,001 of 4,000']] as const) {
      await type(words);
      expect(button('Send')).toBeDisabled();
      await press('Send');
      if (counter) expect(screen.getByText(counter)).toBeOnTheScreen();
    }
    await type('a'.repeat(3499));
    expect(screen.queryByText(/of 4,000/)).toBeNull();
    // Counted as the server does: an emoji is one.
    await type('🥭'.repeat(4000));
    expect(screen.getByText('4,000 of 4,000')).toBeOnTheScreen();
    expect(button('Send')).toBeEnabled();
    expect(server.sent()).toHaveLength(0);
  });
});

describe('drafts', () => {
  test('a draft survives leaving the screen and the app, for each chat', async () => {
    serveChat([turn()]);
    const shown = await open();
    await type('For a new chat');
    await pass(0);
    await openPast();
    expect(typed()).toBe('');
    await type('For this one');
    await act(async () => router.dismissTo('/'));
    await act(async () => router.navigate('/chat'));
    expect(typed()).toBe('For this one');
    await pass(0);
    await shown.unmount();
    setPass(null);
    await open();
    // Where they left it.
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
    expect(typed()).toBe('For this one');
    await press('New chat');
    expect(typed()).toBe('For a new chat');
  });

  test('it survives being signed out, and never reaches another person', async () => {
    serveChat([], { 'POST /api/chat': { status: 401, body: {} } });
    const shown = await open();
    await ask('Half a mess');
    await waitFor(() => expect(screen).toHavePathname('/welcome'));
    expect(await drafts()).toEqual({ new: 'Half a mess' });
    await shown.unmount();

    // Even one that was written too late for the clean-up doesn't show.
    await signedInPhone();
    await AsyncStorage.multiSet([['owner', 'sam@shop.example'], ['draft:new', JSON.stringify({ owner: 'maya@shop.example', text: 'Half a mess' })]]);
    serveChat();
    await open();
    expect(typed()).toBe('');
  });

  test('a message from Ads is filled in, not sent', async () => {
    const server = serveChat();
    await open('/chat?text=Help%20me');
    expect(typed()).toBe('Help me');
    expect(server.sent()).toHaveLength(0);
  });

  test('and it asks before it replaces what’s there', async () => {
    const asked = asks();
    serveChat();
    await open();
    await type('My own words');
    await act(async () => router.dismissTo('/'));
    await act(async () => router.navigate({ pathname: '/chat', params: { text: 'Help me' } }));
    await pass(0);
    expect(asked).toHaveBeenCalledTimes(1);
    expect(typed()).toBe('My own words');
    await choose(asked, 'Keep mine');
    expect(typed()).toBe('My own words');
    await act(async () => router.dismissTo('/'));
    await act(async () => router.navigate({ pathname: '/chat', params: { text: 'Help me' } }));
    await pass(0);
    await choose(asked, 'Replace');
    expect(typed()).toBe('Help me');
  });
});

describe('cards', () => {
  const CARD = { type: 'changes', changes: [{ id: 'a', text: 'Meta: Pause the ad “a”', status: 'waiting' }] };
  const APPROVE = 'Approve: pause the ad a';
  /** The server's own list, which answers when the test wants it to. */
  const slowList = () => {
    const waiting: ((said: { status?: number; body: unknown }) => void)[] = [];
    return {
      asked: () => waiting.length,
      answer: () => new Promise<{ status?: number; body: unknown }>((done) => { waiting.push(done); }),
      gives: (i: number, ...changes: ReturnType<typeof change>[]) => act(async () => { waiting[i]({ body: { changes } }); await settle(); }),
    };
  };
  // Today reads the list too, and isn't what's tested here.
  const inChat = () => within(screen.getByTestId('turns'));
  const canApprove = () => inChat().queryByRole('button', { name: APPROVE }) !== null;

  test('one in an answer gets its buttons once the server’s own list has it', async () => {
    const line = answer();
    const list = slowList();
    serveChat([], { 'POST /api/chat': { parts: line.parts }, 'GET /api/changes': list.answer });
    await open();
    await ask();
    // This list was asked for before the change was made.
    const before = list.asked();
    expect(before).toBeGreaterThan(0);
    await line.say(START, CARD as never);
    expect(inChat().getByText('Pause the ad “a”')).toBeOnTheScreen();
    expect(list.asked()).toBe(before + 1);
    for (let i = 0; i < before; i++) await list.gives(i);
    expect(canApprove()).toBe(false);
    await list.gives(before, change('a'));
    expect(canApprove()).toBe(true);
  });

  test('one in a saved chat too', async () => {
    const list = slowList();
    serveChat([turn({ shown: [CARD as never] })], { 'GET /api/changes': list.answer });
    await open();
    await openPast();
    expect(inChat().getByText('Pause the ad “a”')).toBeOnTheScreen();
    expect(canApprove()).toBe(false);
    await list.gives(list.asked() - 1, change('a'));
    expect(canApprove()).toBe(true);
  });

  test('the list is read for new cards only, not each time the chat is', async () => {
    const server = serveChat([turn({ shown: [CARD as never] }), turn({ id: 't2', status: 'working', shown: null })], { 'GET /api/changes': { body: { changes: [change('a')] } } });
    await open();
    await openPast();
    const before = server.to('GET /api/changes').length;
    const reads = server.reads();
    await pass(9500);
    expect(server.reads()).toBeGreaterThan(reads + 1);
    expect(server.to('GET /api/changes')).toHaveLength(before);
  });

  test('a card that the AI takes off the list later loses its buttons', async () => {
    const line = answer();
    const now = { changes: [change('a')] };
    const server = serveChat([turn({ shown: [CARD as never] })], { 'POST /api/chat': { parts: line.parts }, 'GET /api/changes': () => ({ body: now }) });
    await open();
    await openPast();
    expect(canApprove()).toBe(true);
    await ask('Forget it');
    await line.say({ ...START, turn: 't2' });
    now.changes = [];
    server.now.turns = [turn({ shown: [{ ...CARD, changes: [{ ...CARD.changes[0], status: 'dropped' }] } as never] }), turn({ id: 't2', asked: 'Forget it' })];
    await line.say(DONE);
    expect(canApprove()).toBe(false);
  });

  test('after coming back they wait for a new list', async () => {
    const list = slowList();
    serveChat([turn({ shown: [CARD as never] })], { 'GET /api/changes': list.answer });
    await open();
    await openPast();
    await list.gives(list.asked() - 1, change('a'));
    expect(canApprove()).toBe(true);
    await becomes('background');
    await becomes('active');
    expect(canApprove()).toBe(false);
    await list.gives(list.asked() - 1, change('a'));
    expect(canApprove()).toBe(true);
  });

  test('when that list can’t be read, it says so', async () => {
    let isOn = false;
    serveChat([turn({ shown: [CARD as never] })], { 'GET /api/changes': () => (isOn ? { body: { changes: [change('a')] } } : noSignal()) });
    await open();
    await openPast();
    expect(canApprove()).toBe(false);
    isOn = true;
    await press('Check again');
    expect(canApprove()).toBe(true);
  });
});

describe('chats', () => {
  test('a saved chat asked for before the app went away is asked for again', async () => {
    let fail = () => {};
    const server = serveChat([turn()], { 'GET /api/chats/c1': () => (server.reads() === 1 ? new Promise((_, no) => { fail = () => no(new TypeError('Network request failed')); }) : { body: { id: 'c1', title: 'Wasted spend', turns: [turn()] } }) });
    await open();
    await openPast();
    await becomes('background');
    // The phone ends the old request only now.
    server.now.gone = true;
    await becomes('active');
    await act(async () => { fail(); await settle(); });
    expect(screen.queryByText('No connection. Try again.')).toBeNull();
    expect(said()).not.toContain('No connection. Try again.');
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
  });

  test('an answer that’s waited for shows right after coming back, also when the last look hangs', async () => {
    let fail = () => {};
    let isOver = false;
    const working = { id: 'c1', title: 'Wasted spend', turns: [turn({ status: 'working', shown: null })] };
    const server = serveChat([turn()], { 'GET /api/chats/c1': () => (isOver ? { body: { ...working, turns: [turn()] } } : server.reads() === 2 ? new Promise((_, no) => { fail = () => no(new TypeError('Network request failed')); }) : { body: working }) });
    await open();
    await openPast();
    await pass(3000);
    expect(server.reads()).toBe(2);
    await becomes('background');
    isOver = true;
    await becomes('active');
    await act(async () => { fail(); await settle(); });
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
  });

  test('a new one starts at its top, also with large text', async () => {
    serveChat();
    await open();
    const end = jest.spyOn(FlatList.prototype, 'scrollToOffset').mockImplementation(() => {});
    await fireEvent(screen.getByTestId('turns'), 'contentSizeChange', 375, 1400);
    expect(end).not.toHaveBeenCalled();
    end.mockRestore();
  });

  test('a message on its way can still bring up a question', async () => {
    let answers = (_: { status: number; body: unknown }) => {};
    serveChat([], { 'POST /api/chat': () => new Promise((done) => { answers = done; }) });
    await open();
    await ask();
    await act(async () => { answers({ status: 402, body: { problem: OUT_FREE, code: 'limit' } }); await settle(); });
    expect(screen.getByText(OUT_FREE)).toBeOnTheScreen();
  });

  test('an empty chat shows three starters, and one tap asks it', async () => {
    const line = answer();
    const server = serveChat([], { 'POST /api/chat': { parts: line.parts } });
    await open();
    for (const name of ['How did my ads do this week?', 'Help me launch a campaign', ASKED]) expect(button(name)).toBeOnTheScreen();
    await press(ASKED);
    await line.say(START);
    expect(server.sent()).toMatchObject([{ text: ASKED }]);
    noButton('How did my ads do this week?');
  });

  test('E51: an old chat shows today’s status, and cards that came later', async () => {
    const server = serveChat([turn({ status: 'failed', problem: NOT_COUNTED, shown: null })], { 'GET /api/changes': () => ({ body: { changes: [change('x', undefined, { status: 'done' })] } }) });
    await open();
    await openPast();
    expect(screen.queryByTestId('change')).toBeNull();
    server.now.turns = [turn({ status: 'failed', problem: NOT_COUNTED, shown: [{ type: 'changes', changes: [change('x', undefined, { status: 'done' })] }] })];
    await becomes('background');
    await becomes('active');
    expect(within(screen.getByTestId('change')).getByText('Done')).toBeOnTheScreen();
  });

  test('a chat that can’t be read can be tried again', async () => {
    let isOn = false;
    serveChat([turn()], { 'GET /api/chats/c1': () => (isOn ? { body: { id: 'c1', title: 'Wasted spend', turns: [turn()] } } : noSignal()) });
    await open();
    await openPast();
    expect(screen.getByText('No connection. Try again.')).toBeOnTheScreen();
    isOn = true;
    await press('Try again');
    expect(screen.getByText('Two of them.')).toBeOnTheScreen();
  });

  test('deleting one asks first, and an open one makes room for a new chat', async () => {
    const asked = asks();
    const server = serveChat([turn()]);
    await open();
    await openPast();
    await toHome();
    await press('Your chats');
    await press('Delete: Wasted spend');
    expect(server.to('DELETE /api/chats/c1')).toHaveLength(0);
    await choose(asked, 'Delete');
    expect(server.to('DELETE /api/chats/c1')).toHaveLength(1);
    expect(screen.queryByText('Wasted spend')).toBeNull();
    await press('Close');
    await act(async () => router.navigate('/chat'));
    await pass(0);
    expect(screen.queryByText('Two of them.')).toBeNull();
    expect(screen.queryByText('That chat isn’t here any more.')).toBeNull();
    expect(screen.getByRole('heading', { name: 'New chat' })).toBeOnTheScreen();
  });

  test('links show their site and open only when tapped, and pictures never load', async () => {
    serveChat([turn({ shown: [{ type: 'text', text: 'See [the page](https://shop.example/a). ![x](https://evil.example/x.png)' }] })]);
    await open();
    await openPast();
    expect(screen.root?.queryAll((one) => one.type === (Image as unknown as string) || one.type === 'Image' || one.type === 'RCTImageView')).toEqual([]);
    expect(WebBrowser.openBrowserAsync).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByText('the page (shop.example)'));
    expect(WebBrowser.openBrowserAsync).toHaveBeenCalledWith('https://shop.example/a');
  });

  test('it only follows new words when someone is at the bottom', async () => {
    const line = answer();
    serveChat([], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await ask();
    await line.say(START, text('One'));
    const list = screen.getByTestId('turns');
    const scrolled = (y: number, height = 2000) => fireEvent.scroll(list, { nativeEvent: { contentOffset: { x: 0, y }, contentSize: { width: 375, height }, layoutMeasurement: { width: 375, height: 500 } } });
    const end = jest.spyOn(FlatList.prototype, 'scrollToOffset').mockImplementation(() => {});
    const grows = (height: number) => fireEvent(list, 'contentSizeChange', 375, height);
    await fireEvent(list, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 375, height: 500 } } });
    await scrolled(1500);
    end.mockClear();
    await grows(2100);
    expect(end.mock.calls).toEqual([[{ offset: 1600, animated: false }]]);
    await scrolled(900, 2100);
    await grows(2200);
    expect(end).toHaveBeenCalledTimes(1);
    await scrolled(1700, 2200);
    await grows(2300);
    expect(end).toHaveBeenCalledTimes(2);
    // The keyboard opens, and the last words stay above it.
    await fireEvent(list, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 375, height: 300 } } });
    expect(end).toHaveBeenLastCalledWith({ offset: 2000, animated: false });
    end.mockRestore();
  });
});

describe('reporting an answer', () => {
  const REPORT = 'Report this answer';
  const opens = jest.spyOn(Linking, 'openURL');
  beforeEach(() => { opens.mockReset().mockResolvedValue(true as never); });
  const pressMore = async (title: string) => {
    const menu = jest.spyOn(ActionSheetIOS, 'showActionSheetWithOptions').mockReset();
    await press('More');
    const [{ options }, pick] = menu.mock.lastCall!;
    await act(async () => { pick(options.indexOf(title)); await settle(); });
  };
  const openSaved = async (turns: Turn[]) => {
    const server = serveChat(turns);
    await AsyncStorage.setItem('draft:open chat', JSON.stringify({ owner: 'maya@shop.example', text: 'c1' }));
    await open();
    await pass(300);
    return server;
  };

  test('opens an email with its id, and none of the words', async () => {
    await openSaved([turn({ id: 'turn-7' })]);
    expect(sees('support@punchymango.com')).toBe(false);
    await pressMore(REPORT);
    const url = decodeURIComponent(opens.mock.lastCall![0]);
    expect(url).toMatch(/^mailto:support@punchymango\.com\?subject=Report an AI answer&body=What’s wrong with it\?\r\n/);
    expect(url).toContain('Your chats, pictures and ads aren’t in this email. Add what you want us to see.');
    expect(url).toContain('Answer: turn-7');
    expect(url).not.toMatch(/Two of them|wasting|Wasted|maya/);
    // Mail can open without an account in it, and then nothing seems to happen.
    expect(sees('support@punchymango.com')).toBe(true);
    expect(sees('Answer: turn-7')).toBe(true);
    expect(sees(/couldn’t open/)).toBe(false);
  });

  test('without an email app the address and the id show, to copy', async () => {
    opens.mockRejectedValue(new Error('no mail'));
    await openSaved([turn({ id: 'turn-7' })]);
    await pressMore(REPORT);
    expect(screen.getByText('support@punchymango.com').props.selectable).toBe(true);
    expect(screen.getByText('Answer: turn-7').props.selectable).toBe(true);
    expect(sees('Your iPhone couldn’t open an email app. Write to us at the address above.')).toBe(true);
  });

  test('is on each finished answer with something in it, and not on one that’s still coming or has nothing', async () => {
    const failed = { status: 'failed' as const, problem: NOT_COUNTED };
    await openSaved([turn({ id: 'a' }), turn({ id: 'b', shown: null, ...failed }), turn({ id: 'c', shown: [{ type: 'changes', changes: [change('x')] }] as never, ...failed }), turn({ id: 'd', shown: null, status: 'working' })]);
    expect(screen.getAllByRole('button', { name: 'More' })).toHaveLength(2);
  });
});
