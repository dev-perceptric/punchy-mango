import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import { ActionSheetIOS, Alert, AppState, Clipboard, Share, useWindowDimensions } from 'react-native';

import { adsAnswer, change, noSignal, serve, signedInPhone, tapAtOnce, todayAnswer, type Answer } from '../test/phone';
import { setPass } from './api';
import { sendInNewChat } from './openChat';
import { openFrom } from './push';
import type { ChatEvent, Turn } from './types';

jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(async () => {}), notificationAsync: jest.fn(async () => {}), ImpactFeedbackStyle: { Light: 'light' }, NotificationFeedbackType: { Error: 'error' } }));
jest.mock('react-native/Libraries/Utilities/useWindowDimensions');

const ME = 'maya@shop.example';
const settle = async () => { for (let i = 0; i < 60; i++) await jest.advanceTimersByTimeAsync(4); };
const pass = (ms = 0) => act(async () => { await jest.advanceTimersByTimeAsync(ms); await settle(); });
const button = (name: string | RegExp) => screen.getByRole('button', { name });
const press = async (name: string | RegExp) => { await fireEvent.press(button(name)); await pass(); };
const field = () => screen.getByLabelText('Your message');
const type = (text: string) => fireEvent.changeText(field(), text);
// Ads is there too, and shows some of the same.
const home = () => within(screen.getByTestId('home'));
const open = async (initialUrl = '/') => { const shown = await renderRouter('./src/app', { initialUrl }); await pass(); return shown; };
const always = [...jest.mocked(AppState.addEventListener).mock.calls];
const becomes = (state: 'active' | 'background') => act(async () => { [...always, ...jest.mocked(AppState.addEventListener).mock.calls].forEach(([, heard]) => heard(state)); await settle(); });
const kept = async (chat: string) => JSON.parse((await AsyncStorage.getItem(`draft:${chat}`)) ?? 'null');
const menus = jest.spyOn(ActionSheetIOS, 'showActionSheetWithOptions');
const pick = (title: string) => act(async () => { const [{ options }, done] = menus.mock.lastCall!; done(options.indexOf(title)); await settle(); });
const turn = (more: Partial<Turn> = {}): Turn => ({ id: 't1', asked: 'Hello', shown: [{ type: 'text', text: 'Two of **them**.' }], status: 'done', problem: null, at: Date.now(), ...more });

/** An answer that comes in parts. */
const answer = () => {
  let line: ReadableStreamDefaultController<Uint8Array>;
  const parts = new ReadableStream<Uint8Array>({ start(opened) { line = opened; } });
  return { parts, say: (...events: ChatEvent[]) => act(async () => { events.forEach((event) => line.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(event)}\n\n`))); await settle(); }) };
};
const START = { type: 'start', chat: 'c1', turn: 't1' };
const serveChat = (more: Record<string, Answer> = {}, turns: Turn[] = []) => {
  const server = serve({
    'GET /api/chats': { body: { agreed: true, chats: [{ id: 'c1', title: 'Wasted spend', at: Date.now() }], messages: 30, messagesUsed: 0, extra: 10 } },
    'GET /api/chats/c1': { body: { id: 'c1', title: 'Wasted spend', turns } },
    ...more,
  });
  return { ...server, sent: () => server.to('POST /api/chat').map((a) => a.body) };
};

let minute = new Date(2027, 2, 1, 8, 0).getTime();
beforeEach(async () => {
  jest.useFakeTimers({ now: (minute += 60_000), doNotFake: ['queueMicrotask'] });
  jest.mocked(useWindowDimensions).mockReturnValue({ width: 375, height: 667, scale: 2, fontScale: 1 });
  jest.mocked(AppState.addEventListener).mockClear();
  menus.mockReset();
  await signedInPhone();
});
afterEach(() => jest.useRealTimers());

describe('sending from Home', () => {
  test('opens a new chat with the message on its way, and Home is empty after it', async () => {
    const line = answer();
    const server = serveChat({ 'POST /api/chat': { parts: line.parts } });
    // A chat that was open before has nothing to do with it.
    await AsyncStorage.setItem('draft:open chat', JSON.stringify({ owner: ME, text: 'c1' }));
    await open();
    expect(button('Send')).toBeDisabled();
    await type('  Hello ');
    await press('Send');
    expect(screen).toHavePathname('/chat');
    // The address says nothing about it.
    expect(screen).toHaveSearchParams({});
    expect(within(screen.getByTestId('turns')).getByText('Hello')).toBeOnTheScreen();
    expect(field().props.value).toBe('');
    expect(await kept('new')).toMatchObject({ key: expect.any(String) });
    await line.say(START);
    expect(server.sent()).toEqual([{ key: expect.any(String), chat: null, text: 'Hello', pay: false }]);
    expect(await kept('new')).toBeNull();
    await press('Back');
    expect(screen).toHavePathname('/');
    expect(field().props.value).toBe('');
    // Coming back doesn't send it again.
    await act(async () => { router.navigate('/chat'); });
    await pass();
    expect(server.sent()).toHaveLength(1);
  });

  test('two taps at once send it once', async () => {
    const server = serveChat({ 'POST /api/chat': { parts: answer().parts } });
    await open();
    await type('Hello');
    await tapAtOnce(button('Send'), button('Send'));
    await pass();
    expect(server.sent()).toHaveLength(1);
    await press('Back');
    expect(screen).toHavePathname('/');
  });

  // A tap on Home's own button, also when the chat is over it already.
  const tapSend = () => act(async () => { fireEvent.press(within(screen.getByTestId('home-screen', { includeHiddenElements: true })).getByRole('button', { name: 'Send', includeHiddenElements: true })); });
  const ways: [string, () => Promise<void>][] = [
    ['an old chat', async () => {
      await press('Your chats');
      await press(/^Wasted spend/);
      expect(screen.getByRole('heading', { name: 'Wasted spend' })).toBeOnTheScreen();
      expect(screen.getByText('Two of them.')).toBeOnTheScreen();
    }],
    ['a new chat', async () => {
      await act(async () => { router.navigate('/chat'); });
      await pass();
      await press('New chat');
      expect(screen.getByRole('heading', { name: 'New chat' })).toBeOnTheScreen();
      expect(field().props.value).toBe('');
    }],
    ['a notification, and a chat from Ads', async () => {
      await act(async () => openFrom());
      await pass();
      expect(screen).toHavePathname('/ads');
      await act(async () => { router.navigate({ pathname: '/chat', params: { text: 'Help me' } }); });
      await pass();
      expect(field().props.value).toBe('Help me');
    }],
    ['a link with words', async () => {
      await act(async () => { router.navigate({ pathname: '/chat', params: { text: 'Help me' } }); });
      await pass();
      expect(field().props.value).toBe('Help me');
    }],
  ];
  const moments = [null, 0, 1, 20, 60, 150, 300, 2000];
  test.each(ways.flatMap(([name, go]) => moments.map((ms) => [ms, name, go] as const)))('a second tap after %p ms leaves nothing for %s', async (ms, _, go) => {
    const line = answer();
    const server = serveChat({ 'POST /api/chat': { parts: line.parts } }, [turn()]);
    await open();
    await type('Hello');
    if (ms === null) await tapAtOnce(button('Send'), button('Send'));
    else {
      await tapSend();
      if (ms) await act(async () => { await jest.advanceTimersByTimeAsync(ms); });
      await tapSend();
    }
    await pass();
    expect(server.sent()).toHaveLength(1);
    await line.say(START);
    await press('Back');
    await go();
    await pass(1000);
    expect(server.sent().map(({ text }) => text)).toEqual(['Hello']);
  });

  test('a late tap on a suggestion sends nothing and types nothing', async () => {
    const line = answer();
    const server = serveChat({ 'POST /api/chat': { parts: line.parts } }, [turn()]);
    await open();
    await type('Hello');
    await press('Send');
    await line.say(START);
    await act(async () => { fireEvent.press(within(screen.getByTestId('home', { includeHiddenElements: true })).getByRole('button', { name: 'Help me launch a campaign', includeHiddenElements: true })); });
    await pass();
    await press('Back');
    expect(field().props.value).toBe('');
    await ways[0]![1]();
    expect(server.sent()).toHaveLength(1);
  });

  test('words whose chat never opened aren’t sent by another one', async () => {
    const server = serveChat({ 'POST /api/chat': noSignal }, [turn()]);
    await open();
    // Something else took the way before the chat could open.
    sendInNewChat('Hello');
    await ways[0]![1]();
    await press('Back');
    await ways[3]![1]();
    expect(server.sent()).toEqual([]);
  });

  test('a suggestion is sent with one tap, and they make room for typed words', async () => {
    const server = serveChat({ 'POST /api/chat': { parts: answer().parts } });
    await open();
    for (const name of ['How did my ads do this week?', 'Which ads are wasting money?', 'Help me launch a campaign']) expect(button(name)).toBeEnabled();
    await type('H');
    expect(screen.queryByRole('button', { name: 'Help me launch a campaign' })).toBeNull();
    await type('');
    await press('Help me launch a campaign');
    expect(server.sent()).toMatchObject([{ text: 'Help me launch a campaign' }]);
  });

  test.each([['no signal', noSignal], ['a no', { status: 429, body: { problem: 'That’s a lot at once. Wait a moment.', code: 'slow' } }]] as [string, Answer][])('with %s the words are still there, in the chat and back on Home', async (_, reply) => {
    const server = serveChat({ 'POST /api/chat': reply });
    await open();
    await type('Hello');
    await press('Send');
    expect(screen.getByRole('alert')).toBeOnTheScreen();
    expect(field().props.value).toBe('Hello');
    await press('Back');
    expect(field().props.value).toBe('Hello');
    await press('Send');
    // The server counts a key once, whichever field it went from.
    const keys = server.sent().map(({ key }) => key);
    expect(keys.length).toBeGreaterThan(1);
    expect(new Set(keys).size).toBe(1);
  });

  test('a lost answer: the same words have the same key, also after the app was closed', async () => {
    const server = serveChat({ 'POST /api/chat': noSignal });
    const shown = await open();
    await type('Hello');
    await press('Send');
    await press('Back');
    await shown.unmount();
    setPass(null);
    await open();
    expect(field().props.value).toBe('Hello');
    await press('Send');
    expect(new Set(server.sent().map(({ key }) => key)).size).toBe(1);
  });

  test('leaving before the server has it: it leaves the field once it’s there, and what was typed since stays', async () => {
    const line = answer();
    const server = serveChat({ 'POST /api/chat': { parts: line.parts } });
    await open();
    await type('Hello');
    await press('Send');
    await press('Back');
    expect(field().props.value).toBe('Hello');
    await type('Hello and something else');
    await line.say(START);
    expect(server.sent()).toHaveLength(1);
    expect(field().props.value).toBe('and something else');
    // The chat it's in is the last one now.
    await act(async () => { router.navigate('/chat'); });
    await pass();
    expect(server.to('GET /api/chats/c1').length).toBeGreaterThan(0);
  });

  test('coming back before the server has it shows that chat once it’s there, unless they’re typing something else', async () => {
    const line = answer();
    serveChat({ 'POST /api/chat': { parts: line.parts } }, [turn()]);
    await open();
    await type('Hello');
    await press('Send');
    await press('Back');
    await act(async () => { router.navigate('/chat'); });
    await pass();
    expect(screen.queryByText('Two of them.')).toBeNull();
    await line.say(START);
    await pass();
    expect(screen.getByRole('heading', { name: 'Wasted spend' })).toBeOnTheScreen();
    expect(field().props.value).toBe('');
  });

  test('and with something else typed they stay where they are', async () => {
    const line = answer();
    serveChat({ 'POST /api/chat': { parts: line.parts } }, [turn()]);
    await open();
    await type('Hello');
    await press('Send');
    await press('Back');
    await act(async () => { router.navigate('/chat'); });
    await pass();
    await type('Something else');
    await line.say(START);
    await pass();
    expect(screen.getByRole('heading', { name: 'New chat' })).toBeOnTheScreen();
    expect(field().props.value).toBe('Something else');
  });

  test('without a yes nothing goes, and Not now leaves the words', async () => {
    const server = serveChat({ 'GET /api/chats': { body: { agreed: false, chats: [] } } });
    await open();
    await type('Hello');
    await press('Send');
    expect(screen.getByText('Before you start')).toBeOnTheScreen();
    await press('Not now');
    await press('Back');
    expect(field().props.value).toBe('Hello');
    expect(server.sent()).toEqual([]);
  });

  test('another app can’t send anything with a link', async () => {
    const server = serveChat();
    await open('/chat?message=Hello&send=1&text=Hello');
    await pass(1000);
    expect(server.sent()).toEqual([]);
    expect(field().props.value).toBe('Hello');
  });

  test('someone else on this phone gets nothing of it', async () => {
    const server = serveChat({ 'POST /api/chat': { status: 401, body: {} } });
    const shown = await open();
    await type('Hello');
    await press('Send');
    await waitFor(() => expect(screen).toHavePathname('/welcome'));
    await shown.unmount();
    await signedInPhone();
    await AsyncStorage.multiSet([['owner', 'sam@shop.example'], ['draft:new', JSON.stringify({ owner: ME, text: 'Hello' })]]);
    await open();
    expect(field().props.value).toBe('');
    await act(async () => { router.navigate('/chat'); });
    await pass();
    expect(server.sent()).toHaveLength(1);
    expect(screen.queryByText('Hello')).toBeNull();
  });
});

describe('the “+” of the field', () => {
  const offered = { 'GET /api/app/about': { body: { oldest: '1.0.0', make: true } }, 'GET /api/studio': { body: { models: [] } } };
  test.each(['/', '/chat'])('on %s it offers a picture and a video, and leads to Create', async (from) => {
    await AsyncStorage.setItem('make is on', '1');
    serveChat(offered);
    await open(from);
    await type('Half a mess');
    await press('Create something');
    expect(menus.mock.lastCall![0]).toMatchObject({ options: ['Create a picture', 'Create a video', 'Cancel'], cancelButtonIndex: 2 });
    await pick('Cancel');
    expect(screen).toHavePathname(from);
    await pick('Create a video');
    expect(screen).toHavePathname('/create');
    expect(router.canDismiss()).toBe(false);
    await act(async () => { router.navigate('/'); });
    await pass();
    expect(screen.getAllByLabelText('Your message').at(-1)!.props.value).toBe('Half a mess');
  });

  test('isn’t there when nothing can be created', async () => {
    serveChat();
    await open();
    expect(screen.queryByRole('button', { name: 'Create something' })).toBeNull();
  });
});

describe('what Home says', () => {
  test.each([[4, 'Good evening'], [5, 'Good morning'], [11, 'Good morning'], [12, 'Good afternoon'], [17, 'Good afternoon'], [18, 'Good evening'], [23, 'Good evening']])('at %d o’clock: %s', async (hour, words) => {
    jest.setSystemTime(new Date(2027, 5, 1, hour, 10));
    serve();
    await open();
    expect(screen.getByRole('heading', { name: words })).toBeOnTheScreen();
  });

  test('three numbers, and with several currencies where the others are', async () => {
    serve({ 'GET /api/today': { body: todayAnswer({ totals: [{ currency: 'USD', spend: 412, results: 38 }, { currency: 'EUR', spend: 7, results: 1 }] }) } });
    await open();
    expect(home().getByLabelText('Spent in 7 days: $412, Results: 38, Each: $10.84')).toBeOnTheScreen();
    expect(home().getByText('This is in USD. Another currency is in Ads.')).toBeOnTheScreen();
    expect(home().queryByText('€7')).toBeNull();
  });

  test('without results it doesn’t divide by zero', async () => {
    serve({ 'GET /api/today': { body: todayAnswer({ totals: [{ currency: 'USD', spend: 412, results: 0 }] }) } });
    await open();
    expect(home().getByLabelText('Spent in 7 days: $412, Results: 0, Each: nothing yet')).toBeOnTheScreen();
  });

  test('what needs a yes and what’s wrong are one row each, and lead to Ads', async () => {
    const alert = (key: string, title: string) => ({ adAccount: 'a1', name: 'Hot sauce', key, title, text: '', at: Date.now() });
    serve({ 'GET /api/changes': { body: { changes: [change('a'), change('b')] } }, 'GET /api/today': { body: todayAnswer({ alerts: [alert('x', 'Card declined'), alert('y', 'Broken link')], waiting: 2 }) } });
    await open();
    expect(home().getByText('Pause the ad “a” and 1 more')).toBeOnTheScreen();
    await press(/^2 problems to fix, Card declined and 1 more$/);
    expect(screen).toHavePathname('/ads');
    await act(async () => { router.navigate('/'); });
    await press(/^2 changes need your yes, /);
    expect(screen).toHavePathname('/ads');
  });

  test('numbers that aren’t whole say so, and old ones how old they are', async () => {
    let isOn = true;
    serve({ 'GET /api/today': () => (isOn ? { body: todayAnswer({ missing: ['TikTok'] }) } : noSignal()) });
    await open();
    expect(home().getByText('TikTok didn’t answer, so it isn’t in these numbers.')).toBeOnTheScreen();
    isOn = false;
    await becomes('background');
    await pass(2 * 3_600_000);
    await becomes('active');
    expect(home().getByText(/Updated 2 hours ago\.$/)).toBeOnTheScreen();
    expect(home().getByText('No connection. Try again.')).toBeOnTheScreen();
    isOn = true;
    await fireEvent.press(home().getByRole('button', { name: 'Try again' }));
    await pass();
    expect(home().queryByText('No connection. Try again.')).toBeNull();
  });

  test('without any signal the field still works', async () => {
    serve({ 'GET /api/today': noSignal, 'GET /api/changes': noSignal, 'GET /api/ads': noSignal, 'GET /api/account': noSignal, 'GET /api/app/about': noSignal, 'GET /api/chats': noSignal });
    await open();
    expect(home().getAllByText('No connection. Try again.')).toHaveLength(1);
    await type('Hello');
    expect(button('Send')).toBeEnabled();
  });

  test('without ads there’s a way to connect them, and the suggestions stay', async () => {
    serve({ 'GET /api/ads': { body: adsAnswer() }, 'GET /api/today': { body: todayAnswer({ totals: [] }) } });
    await open();
    expect(home().getByText('Connect your ads')).toBeOnTheScreen();
    expect(button('How did my ads do this week?')).toBeOnTheScreen();
    await fireEvent.press(home().getByRole('button', { name: 'Connect' }));
    expect(screen).toHavePathname('/connect');
  });

  test('at the largest text sizes the numbers come below each other', async () => {
    jest.mocked(useWindowDimensions).mockReturnValue({ width: 375, height: 667, scale: 2, fontScale: 3.1 });
    serve();
    await open();
    expect(home().getByLabelText(/^Spent in 7 days/)).toHaveStyle({ flexDirection: 'column' });
  });
});

describe('the chats', () => {
  test('one opens from the list, and deleting one that was open last makes the next a new one', async () => {
    const asked = jest.spyOn(Alert, 'alert').mockReset();
    serveChat({ 'DELETE /api/chats/c1': { body: {} } }, [turn()]);
    await open();
    await press('Your chats');
    expect(screen.getByText('A chat is deleted 30 days after its last message.')).toBeOnTheScreen();
    await press(/^Wasted spend/);
    expect(screen).toHavePathname('/chat');
    expect(screen.getByRole('heading', { name: 'Wasted spend' })).toBeOnTheScreen();
    await press('Back');
    await press('Your chats');
    await press('Delete: Wasted spend');
    await act(async () => { asked.mock.lastCall![2]![1]!.onPress!(); await settle(); });
    await press('Close');
    await act(async () => { router.navigate('/chat'); });
    await pass();
    expect(screen.getByRole('heading', { name: 'New chat' })).toBeOnTheScreen();
  });

  test('an answer can be copied and shared, without its signs', async () => {
    const copy = jest.spyOn(Clipboard, 'setString').mockImplementation(() => {});
    const share = jest.spyOn(Share, 'share').mockResolvedValue({ action: 'dismissedAction' } as never);
    serveChat({}, [turn()]);
    await open('/chat?id=c1');
    await press('Copy this answer');
    expect(copy).toHaveBeenCalledWith('Two of them.');
    await press('Share this answer');
    expect(share).toHaveBeenCalledWith({ message: 'Two of them.' });
  });

  test('a change that was approved here says when', async () => {
    const now = { changes: [change('a')] };
    serveChat({ 'GET /api/changes': () => ({ body: now }), 'POST /api/ads/approve': () => { now.changes = [change('a', undefined, { status: 'done' })]; return { body: now }; } }, [turn({ shown: [{ type: 'changes', changes: [change('a')] }] as never })]);
    await open('/chat?id=c1');
    await press('Approve: pause the ad a');
    const card = within(within(screen.getByTestId('turns')).getByTestId('change'));
    expect(card.getByText(/^Done at \d+:\d\d\sAM$/)).toBeOnTheScreen();
    expect(card.queryByRole('button')).toBeNull();
  });
});
