import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { act, renderRouter, screen } from 'expo-router/testing-library';
import { AccessibilityInfo, ActionSheetIOS, Alert, AppState } from 'react-native';

import { MAYA_ID, noSignal, serve, signedInPhone, tapAtOnce, type Answer } from '../test/phone';
import { setPass } from './api';
import './fresh';
import './make';
import type { Creation, MakeCard, Turn } from './types';

// A picture that the chat suggested: one tap on its card makes it, once, for the price on the button.
const WORDS = 'A red bottle of mango hot sauce on a wooden table, hard summer light, with two tacos behind it and a hand reaching in from the left. '.repeat(4).trim();
const ID = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const SEED = { id: 'seed', kind: 'picture', name: 'Seed', maker: 'Sunny Labs', also: [], about: 'Good at food.', needs: ['prompt'], pictures: 2, shapes: ['1:1', '4:5'], sizes: ['1K', '2K'], size: '1K', cents: 5 };
const card = (key = 'card-1', more: Partial<MakeCard> = {}): MakeCard => ({ type: 'make', key, model: 'seed', ask: { prompt: WORDS, shape: '4:5', size: '1K' }, cents: 8, ...more });
const turn = (shown: Turn['shown'], more: Partial<Turn> = {}): Turn => ({ id: 't1', asked: 'I need a picture', shown, status: 'done', problem: null, at: Date.now(), ...more });
const TAP_IT = { type: 'text' as const, text: 'Tap the card.' };
const ABOUT = { oldest: '1.0.0', chat: true, ads: true, make: true, buy: true };

/** The server with one chat and the studio. Like the real one, a key makes one thing, and the chat shows each card as it is now. */
const serveAll = (cards: MakeCard[] = [card()], more: Record<string, Answer> = {}, first: { cents?: number; agreed?: boolean; buy?: boolean; creations?: Creation[] } = {}) => {
  const now = { cards, creations: first.creations ?? [] as Creation[], cents: first.cents ?? 500, agreed: first.agreed ?? true, price: 8, models: [SEED], deleted: [] as string[], more: [] as Turn[] };
  const shownNow = (one: MakeCard) => ({ ...one, made: now.creations.find(({ key }) => key === one.key) ?? null, ...(now.deleted.includes(one.key) && { isGone: true }), cents: now.models.length ? now.price : null, problem: now.models.length ? null : 'That model isn’t here any more. Ask for the picture again.' });
  const start = (body: { model: string; key: string; cents: number }): { status?: number; body: object } => {
    const had = now.creations.find(({ key }) => key === body.key);
    if (had) return { body: { creation: had, cents: now.cents, again: true } };
    if (now.deleted.includes(body.key)) return { status: 410, body: { problem: 'That one was made, and then deleted.', code: 'gone' } };
    if (!now.agreed) return { status: 403, body: { problem: 'Say yes to using AI first.', code: 'agree' } };
    if (body.cents !== now.price) return { status: 409, body: { problem: 'The price has changed. Have a look at the new one first.', code: 'price' } };
    const made: Creation = { id: ID(now.creations.length + 1), key: body.key, kind: 'picture', model: 'seed', status: 'working', cents: now.price, refunded: false, problem: null, file: null, mime: null, at: Date.now() };
    now.creations = [made, ...now.creations];
    now.cents -= now.price;
    return { body: { creation: made, cents: now.cents } };
  };
  const server = serve({
    'GET /api/app/about': { body: { ...ABOUT, buy: first.buy ?? true } },
    'GET /api/chats': () => ({ body: { agreed: true, chats: [{ id: 'c1', title: 'A picture', at: Date.now() }], messages: 150, messagesUsed: 1, extra: 10 } }),
    'GET /api/chats/c1': () => ({ body: { id: 'c1', title: 'A picture', turns: [turn([...now.cards.map(shownNow), TAP_IT]), ...now.more] } }),
    'GET /api/studio': () => ({ body: { models: now.models } }),
    'GET /api/creations': () => ({ body: { agreed: now.agreed, cents: now.cents, creations: now.creations } }),
    'POST /api/price': () => (now.models.length ? { body: { cents: now.price } } : { status: 400, body: { problem: 'Pick a model first.' } }),
    'POST /api/make': start,
    'POST /api/make/agree': () => { now.agreed = true; return { body: {} }; },
    ...more,
  });
  const set = (key: string, to: Partial<Creation>) => { now.creations = now.creations.map((one) => (one.key === key ? { ...one, ...to } : one)); };
  return { ...server, now, set, start, made: () => server.to('POST /api/make').map(({ body }) => body) };
};
const DONE = { status: 'done' as const, file: `/files/${'1'.repeat(36)}.png`, mime: 'image/png' };

const always = [...jest.mocked(AppState.addEventListener).mock.calls];
const settle = async () => { for (let i = 0; i < 60; i++) await jest.advanceTimersByTimeAsync(4); };
const pass = (ms: number) => act(async () => { for (let left = ms; left > 240; left -= 1000) await jest.advanceTimersByTimeAsync(Math.min(1000, left)); await settle(); });
const becomes = (state: 'active' | 'background') => act(async () => { [...always, ...jest.mocked(AppState.addEventListener).mock.calls].forEach(([, heard]) => heard(state)); await settle(); });
const button = (name: string | RegExp) => screen.getByRole('button', { name });
const noButton = (name: string | RegExp) => expect(screen.queryByRole('button', { name })).toBeNull();
const press = async (name: string | RegExp) => { await fireEvent.press(button(name)); await pass(0); };
const sees = (words: string | RegExp) => screen.queryByText(words) !== null;
const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
const openMakes = async () => (await AsyncStorage.getAllKeys()).filter((key) => key.startsWith('open make'));
const inCard = (n = 0) => within(screen.getAllByTestId('picture card')[n]!);
/** The app with that chat open, as it was left. */
const open = async (url = '/chat') => {
  await AsyncStorage.multiSet([['make is on', '1'], ['draft:open chat', JSON.stringify({ owner: 'maya@shop.example', text: 'c1' })]]);
  await renderRouter('./src/app', { initialUrl: url });
  await pass(300);
};
const MAKE = /^Create for \$0\.08/;

let minute = new Date(2027, 3, 1, 8, 0).getTime();
beforeEach(async () => {
  jest.useFakeTimers({ now: (minute += 60_000), doNotFake: ['queueMicrotask'] });
  jest.mocked(AppState.addEventListener).mockClear();
  say.mockClear();
  await signedInPhone();
});
afterEach(async () => { await becomes('active'); jest.useRealTimers(); });

describe('before the tap', () => {
  test('every word shows, with the model, the shape, the quality and the price of now', async () => {
    const server = serveAll();
    server.now.price = 12;
    await open();
    expect(screen.getByText(WORDS).props.numberOfLines).toBeUndefined();
    expect(sees('Seed, 4:5, 1K')).toBe(true);
    expect(button(/^Create for \$0\.12/)).toBeEnabled();
    expect(server.to('POST /api/price').at(-1)!.body).toEqual({ model: 'seed', prompt: WORDS, shape: '4:5', size: '1K', pictures: [] });
    expect(server.made()).toEqual([]);
  });

  test('back from another app, the price is asked for again', async () => {
    const server = serveAll();
    await open();
    await becomes('background');
    server.now.price = 9;
    await becomes('active');
    await pass(300);
    expect(button(/^Create for \$0\.09/)).toBeEnabled();
  });

  test('a model that’s gone says so and can’t be tapped', async () => {
    const server = serveAll();
    server.now.models = [];
    await open();
    expect(sees('That model isn’t here any more. Ask for the picture again.')).toBe(true);
    noButton(/^Create for/);
  });

  test.each([[true], [false]])('without enough credit it says what’s missing (buying is on: %s)', async (buy) => {
    const server = serveAll(undefined, {}, { cents: 3, buy });
    await open();
    expect(sees('You have $0.03 left, and this costs $0.08.')).toBe(true);
    expect(button(MAKE)).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'Get credit' }) !== null).toBe(buy);
    expect(server.made()).toEqual([]);
  });

  test('the yes for making is its own, and nothing goes before it', async () => {
    const server = serveAll(undefined, {}, { agreed: false });
    await open();
    await press(MAKE);
    expect(sees(/to a company called fal/)).toBe(true);
    expect(server.made()).toEqual([]);
    await press('Not now');
    expect(server.made()).toEqual([]);
    await press(MAKE);
    await press('I agree');
    expect(server.made()).toHaveLength(1);
  });
});

describe('one tap, one picture', () => {
  test('two taps at once are one, with the card’s own key, and it turns into the picture', async () => {
    const server = serveAll();
    await open();
    await tapAtOnce(button(MAKE), button(MAKE));
    await pass(0);
    expect(server.made()).toEqual([{ model: 'seed', prompt: WORDS, shape: '4:5', size: '1K', pictures: [], key: 'card-1', cents: 8 }]);
    expect(screen).toHavePathname('/chat');
    expect(sees('It’s being made. Won’t be long.')).toBe(true);
    noButton(/^Create for/);
    server.set('card-1', DONE);
    await pass(4000);
    expect(say).toHaveBeenCalledWith('Your picture is ready.');
    expect(screen.getByTestId('made picture')).toBeOnTheScreen();
    noButton(/^Create for/);
    await press(/^Open the picture/);
    expect(screen).toHavePathname(`/made/${ID(1)}`);
  });

  test('a lost answer is looked up, and it’s never sent again by itself', async () => {
    const server = serveAll(undefined, { 'POST /api/make': (body) => { server.start(body); return noSignal(); } });
    await open();
    await press(MAKE);
    await pass(5000);
    expect(sees('It’s being made. Won’t be long.')).toBe(true);
    expect(server.made()).toHaveLength(1);
  });

  test('when it isn’t sure it says so, and another tap has the same key', async () => {
    const server = serveAll(undefined, { 'POST /api/make': (body) => (server.made().length === 1 ? noSignal() : server.start(body)) });
    await open();
    await press(MAKE);
    expect(button(/^Looking for it/)).toBeDisabled();
    await pass(30_000);
    expect(sees(/^We don’t know if this one was started/)).toBe(true);
    await press(MAKE);
    expect(server.made().map(({ key }) => key)).toEqual(['card-1', 'card-1']);
    expect(server.now.creations).toHaveLength(1);
    expect(sees(/^We don’t know/)).toBe(false);
  });

  test('closing the app before the answer: the chat shows what came of it', async () => {
    const server = serveAll(undefined, { 'POST /api/make': (body) => { server.start(body); return new Promise(() => {}); } });
    await open();
    await press(MAKE);
    await screen.unmount();
    await act(async () => setPass(null));
    await signedInPhone();
    server.set('card-1', DONE);
    await open();
    expect(screen.getByTestId('made picture')).toBeOnTheScreen();
    noButton(/^Create for/);
    expect(server.made()).toHaveLength(1);
  });

  test('made on another phone meanwhile: a tap here shows that one, and pays nothing', async () => {
    const server = serveAll();
    await open();
    server.start({ model: 'seed', key: 'card-1', cents: 8 });
    await press(MAKE);
    expect(sees('It’s being made. Won’t be long.')).toBe(true);
    expect(server.now.creations).toHaveLength(1);
    expect(server.now.cents).toBe(492);
  });

  test('another price charges nothing and waits for a new tap', async () => {
    const server = serveAll();
    await open();
    server.now.price = 9;
    await press(MAKE);
    await pass(300);
    expect(sees('The price has changed. Have a look at the new one first.')).toBe(true);
    expect(server.now.creations).toEqual([]);
    await press(/^Create for \$0\.09/);
    expect(server.made().map(({ key, cents }) => [key, cents])).toEqual([['card-1', 8], ['card-1', 9]]);
    expect(server.now.creations).toHaveLength(1);
  });
});

describe('afterwards', () => {
  test('one that didn’t work says why, that the credit is back, and can be asked for again', async () => {
    const server = serveAll();
    await open();
    await press(MAKE);
    server.set('card-1', { status: 'failed', refunded: true, problem: 'The model turned this one down. Try saying it another way.' });
    await pass(4000);
    expect(inCard().queryByText('The model turned this one down. Try saying it another way. Your $0.08 is back.')).not.toBeNull();
    noButton(/^Create for/);
    await press('Ask for another one');
    expect(screen.getByLabelText('Your message').props.value).toMatch(/^That picture didn’t work/);
    expect(server.to('POST /api/chat')).toEqual([]);
  });

  test('one that was deleted says so, and isn’t made again', async () => {
    const server = serveAll();
    server.now.deleted = ['card-1'];
    await open();
    expect(sees('You created this one, and then it was deleted.')).toBe(true);
    noButton(/^Create for/);
    expect(server.made()).toEqual([]);
  });

  test('deleted on another phone while this card was open', async () => {
    const server = serveAll();
    await open();
    server.now.deleted = ['card-1'];
    await press(MAKE);
    expect(sees('You created this one, and then it was deleted.')).toBe(true);
    noButton(/^Create for/);
  });

  test('deleted on its own page, they’re back in the chat, and the card says so', async () => {
    const ask = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const server = serveAll(undefined, { [`DELETE /api/creations/${ID(1)}`]: () => { server.now.deleted = ['card-1']; server.now.creations = []; return { body: {} }; } });
    await open();
    await press(MAKE);
    server.set('card-1', DONE);
    await pass(4000);
    await press(/^Open the picture/);
    const menu = jest.spyOn(ActionSheetIOS, 'showActionSheetWithOptions').mockReset();
    await press('More');
    const [{ options }, pick] = menu.mock.lastCall!;
    await act(async () => pick(options.indexOf('Delete')));
    await act(async () => { ask.mock.calls.at(-1)![2]!.find(({ style }) => style === 'destructive')!.onPress!(); });
    await pass(1000);
    expect(screen).toHavePathname('/chat');
    expect(sees('You created this one, and then it was deleted.')).toBe(true);
    expect(screen.queryByTestId('made picture')).toBeNull();
    noButton(/^Create for/);
    ask.mockRestore();
  });

  test('from a chat that’s full, the message goes along to a new one, with the picture’s code', async () => {
    const server = serveAll(undefined, { 'POST /api/chat': { status: 400, body: { problem: 'This chat is getting long. Start a new one to keep going.', code: 'long' } } });
    server.start({ model: 'seed', key: 'card-1', cents: 8 });
    server.set('card-1', DONE);
    await open();
    await press('Use it in an ad');
    await press('Send');
    await pass(300);
    await fireEvent.press(screen.getAllByRole('button', { name: 'New chat' }).at(-1)!);
    await pass(300);
    expect(screen.queryByTestId('picture card')).toBeNull();
    expect(screen.getByLabelText('Your message').props.value).toMatch(/^Use this picture \(00000000\) in a new ad: “A red bottle/);
  });

  test('“Use it in an ad” only fills in a message', async () => {
    const server = serveAll();
    server.start({ model: 'seed', key: 'card-1', cents: 8 });
    server.set('card-1', DONE);
    await open();
    await press('Use it in an ad');
    expect(screen.getByLabelText('Your message').props.value).toMatch(/^Use this picture \(00000000\) in a new ad: “A red bottle/);
    expect(server.to('POST /api/chat')).toEqual([]);
    expect(screen).toHavePathname('/chat');
  });
});

describe('each card by itself', () => {
  test('a no from the server shows on its own card only, and not in Make', async () => {
    const problem = 'You have 6 going already. Let one finish first.';
    serveAll([card('card-1'), card('card-2')], { 'POST /api/make': { status: 400, body: { problem, code: 'too_many' } } });
    await open();
    await fireEvent.press(inCard().getByRole('button', { name: MAKE }));
    await pass(0);
    expect(inCard().queryByText(problem)).not.toBeNull();
    expect(inCard(1).queryByText(problem)).toBeNull();
    expect(inCard(1).getByRole('button', { name: MAKE })).toBeEnabled();
    await act(async () => { router.navigate('/create'); });
    await pass(300);
    expect(screen.getByLabelText('What should it show?')).toBeOnTheScreen();
    // Only the card still has it.
    expect(screen.queryAllByText(problem, { includeHiddenElements: true })).toHaveLength(1);
  });

  test('what Make still waits for keeps its key, and doesn’t stop the card', async () => {
    const kept = JSON.stringify({ key: 'form-key', isWaiting: true });
    await AsyncStorage.setItem(`open make:${MAYA_ID}`, kept);
    const [name] = await openMakes();
    const server = serveAll();
    await open('/create');
    await pass(20_000);
    expect(sees(/^We don’t know if this one was started/)).toBe(true);
    await act(async () => { router.navigate('/chat'); });
    await pass(300);
    await press(MAKE);
    expect(server.made().map(({ key }) => key)).toEqual(['card-1']);
    expect(await AsyncStorage.getItem(name!)).toBe(kept);
  });

  test('the words on a card stay in the chat: the phone keeps none', async () => {
    serveAll();
    await open();
    await press(MAKE);
    await pass(300);
    expect(JSON.stringify(await AsyncStorage.multiGet(await AsyncStorage.getAllKeys()))).not.toMatch(/red bottle/);
    expect(await openMakes()).toEqual([]);
  });
});

describe('while the answer comes in', () => {
  const live = () => {
    let line: ReadableStreamDefaultController<Uint8Array>;
    const parts = new ReadableStream<Uint8Array>({ start(opened) { line = opened; } });
    return { parts, say: (...events: object[]) => act(async () => { events.forEach((event) => line.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(event)}\n\n`))); await settle(); }) };
  };
  const send = async () => { await fireEvent.changeText(screen.getByLabelText('Your message'), 'One more'); await press('Send'); };
  const NEW = { type: 'start', chat: 'c1', turn: 't2' };

  test('a card comes with its button, and is read out', async () => {
    const line = live();
    const server = serveAll([], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await send();
    await line.say(NEW, { type: 'tool', name: 'suggest_picture' });
    expect(sees('Getting a picture ready')).toBe(true);
    await line.say(card('card-9'));
    await pass(300);
    expect(button(MAKE)).toBeEnabled();
    server.now.more = [turn([card('card-9', { made: null, problem: null }), TAP_IT], { id: 't2', asked: 'One more' })];
    await line.say({ type: 'text', text: 'Tap the card.' }, { type: 'done' });
    expect(say).toHaveBeenCalledWith('Tap the card.\nA picture to make is below.');
    await pass(300);
    await press(MAKE);
    expect(server.made()).toMatchObject([{ key: 'card-9' }]);
  });

  test('a card stays when the answer breaks off, and one that isn’t whole never shows', async () => {
    const line = live();
    const server = serveAll([], { 'POST /api/chat': { parts: line.parts } });
    await open();
    await send();
    await line.say(NEW, { type: 'make', key: 'x' }, { type: 'make', key: 'y', model: 'seed', ask: {}, cents: 8 }, { type: 'make', key: 'z', model: 'seed', ask: { prompt: 'x' }, cents: '8' }, card('card-9'));
    server.now.more = [turn([card('card-9')], { id: 't2', asked: 'One more', status: 'failed', problem: 'That didn’t work, and the message wasn’t counted.' })];
    await line.say({ type: 'problem', problem: 'That didn’t work, and the message wasn’t counted.' });
    expect(screen.getAllByTestId('picture card')).toHaveLength(1);
  });
});
