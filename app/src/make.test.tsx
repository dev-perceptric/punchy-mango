import AsyncStorage from '@react-native-async-storage/async-storage';
import { userEvent, within } from '@testing-library/react-native';
import { Image } from 'expo-image';
import * as Picker from 'expo-image-picker';
import * as Library from 'expo-media-library';
import { router } from 'expo-router';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import { useSyncExternalStore } from 'react';
import { AccessibilityInfo, ActionSheetIOS, Alert, AppState, Linking, Share, useWindowDimensions } from 'react-native';

import * as Folder from '../__mocks__/expo-file-system';
import { photos } from '../__mocks__/expo-media-library';
import { players } from '../__mocks__/expo-video';
import { closeSheet, keychain, MAYA_ID, noSignal, PASS, serve, signedInPhone, tapAtOnce, type Answer } from '../test/phone';
import './about';
import { fileSource, setPass } from './api';
import './make';
import { forget, forgetAccount, readPayer, remember, saveOpenMake, signedIn } from './phone';
import type { Creation, StudioModel } from './types';

jest.mock('react-native/Libraries/Utilities/useWindowDimensions');

const model = (id: string, kind: string, name: string, more: Partial<StudioModel> = {}): StudioModel => ({ id, kind, name, maker: 'Sunny Labs', also: [], about: 'Good at food.', needs: ['prompt'], pictures: 0, cents: 5, ...more });
const MODELS = [
  model('seed', 'picture', 'Seed', { pictures: 2, shapes: ['1:1', '9:16'], sizes: ['1K', '2K'], size: '1K' }),
  model('ideo', 'picture', 'Ideo', { cents: 9 }),
  model('pix', 'video', 'Pix', { pictures: 1, seconds: [3, 15], second: 5, cents: 30 }),
  model('avatar', 'talking', 'Avatar', { needs: ['text', 'picture'], pictures: 1, voices: ['Rachel', 'Sarah'], voice: 'Rachel', cents: 40 }),
  model('eleven', 'voice', 'Eleven', { needs: ['text'], voices: ['Rachel', 'Sarah'], voice: 'Rachel' }),
  model('lyria', 'music', 'Lyria'), model('sfx', 'sound', 'Sfx'),
  model('cut-out', 'fix', 'Cut-out', { needs: ['picture'], pictures: 1 }),
];
const ID = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const FILE = (n: number, kind = 'png') => `/files/${String(n).padStart(36, '0')}.${kind}`;
const creation = (n: number, more: Partial<Creation> = {}): Creation => ({ id: ID(n), key: null, kind: 'picture', model: 'seed', status: 'done', cents: 5, refunded: false, problem: null, file: FILE(n), mime: 'image/png', at: n, ...more });
const working = (n: number, more: Partial<Creation> = {}) => creation(n, { status: 'working', file: null, mime: null, at: Date.now(), ...more });

const ABOUT = { oldest: '1.0.0', chat: true, ads: true, make: true, buy: true };
const always = [...jest.mocked(AppState.addEventListener).mock.calls];
const becomes = (state: 'active' | 'background') => act(async () => [...always, ...jest.mocked(AppState.addEventListener).mock.calls].forEach(([, heard]) => heard(state)));
const pass = (ms: number) => act(() => jest.advanceTimersByTimeAsync(ms));
// Each step lets the screen change, which one long one doesn't.
const wait = async (seconds: number) => { for (let i = 0; i < seconds; i++) await pass(1000); };
const button = (name: string | RegExp) => screen.getByRole('button', { name });
const noButton = (name: string | RegExp) => expect(screen.queryByRole('button', { name })).toBeNull();
const text = (words: string | RegExp) => screen.findByText(words);
const at = (path: string) => waitFor(() => expect(screen).toHavePathname(path));
const press = (name: string | RegExp) => userEvent.press(button(name));
/** What to create, which opens its choices first. */
const kind = async (name: string) => {
  await press(/^What to create, /);
  await userEvent.press(within(screen.getByTestId('sheet')).getByRole('button', { name: new RegExp(`^${name}, `) }));
};
const hasKind = (name: string) => expect(button(`What to create, ${name}`)).toBeOnTheScreen();
const menus = jest.spyOn(ActionSheetIOS, 'showActionSheetWithOptions');
/** Something in the iPhone's own menu behind More. */
const more = async (title: string) => {
  await press('More');
  const [{ options }, pick] = menus.mock.lastCall!;
  expect(options).toContain(title);
  await act(async () => pick(options.indexOf(title)));
};
const field = (name = 'What should it show?') => screen.getByLabelText(name);
const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
const asks = () => jest.spyOn(Alert, 'alert').mockReset();
const answerWith = (asked: ReturnType<typeof asks>, title: string) => act(async () => { asked.mock.lastCall![2]!.find((one) => one.text === title)!.onPress?.(); });

/** The studio as it is now on the server. Like the real one, the same key never makes two, and one that was deleted keeps its key. */
const studio = (first: { creations?: Creation[]; cents?: number; about?: object; agreed?: boolean } = {}, more: Record<string, Answer> = {}) => {
  const now = { creations: first.creations ?? [], cents: first.cents ?? 500, about: { ...ABOUT, ...first.about }, price: 5, agreed: first.agreed ?? true, deleted: [] as string[] };
  const start = (body: { model: string; key?: string; cents?: number }): { status?: number; body: object } => {
    const had = now.creations.find(({ key }) => key && key === body.key);
    if (had) return { body: { creation: had, cents: now.cents, again: true } };
    if (now.deleted.includes(body.key!)) return { status: 410, body: { problem: 'That one was made, and then deleted.', code: 'gone' } };
    if (!now.agreed) return { status: 403, body: { problem: 'Say yes to using AI first.', code: 'agree' } };
    if (body.cents !== undefined && body.cents !== now.price) return { status: 409, body: { problem: 'The price has changed. Have a look at the new one first.', code: 'price' } };
    const { kind, id } = MODELS.find((one) => one.id === body.model)!;
    const made = working(100 + now.creations.length, { key: body.key ?? null, kind, model: id, cents: now.price });
    now.creations = [made, ...now.creations];
    now.cents -= now.price;
    return { body: { creation: made, cents: now.cents } };
  };
  const server = serve({
    'GET /api/app/about': () => ({ body: now.about }),
    'GET /api/studio': () => ({ body: { name: 'Maya', cents: now.cents, models: MODELS, creations: now.creations } }),
    'GET /api/creations': () => ({ body: { agreed: now.agreed, cents: now.cents, creations: now.creations } }),
    'POST /api/price': () => ({ body: { cents: now.price } }),
    'POST /api/make': start,
    'POST /api/make/agree': () => { now.agreed = true; return { body: {} }; },
    'DELETE /api/make/agree': () => { now.agreed = false; return { body: {} }; },
    ...more,
  });
  const set = (n: number, to: Partial<Creation>) => { now.creations = now.creations.map((one) => (one.id === ID(n) ? { ...one, ...to } : one)); };
  return { ...server, now, set, start, made: () => server.to('POST /api/make'), looks: () => server.to('GET /api/creations').length };
};
const held = () => {
  const waiting: ((said: { status?: number; body?: unknown }) => void)[] = [];
  return { answer: () => new Promise<{ status?: number; body?: unknown }>((done) => { waiting.push(done); }), give: (body: unknown, n = 0, status = 200) => act(async () => waiting.splice(n, 1)[0]!({ status, body })) };
};
// The tab shows from the first moment when it did last time.
const open = async (initialUrl = '/create') => { await AsyncStorage.setItem('make is on', '1'); const view = await renderRouter('./src/app', { initialUrl }); await pass(0); return view; };
const ready = async (words = 'A red bottle') => { await open(); await userEvent.type(field(), words); await pass(200); };

const keys = (server: { made: () => { body: { key: string } }[] }) => server.made().map(({ body }) => body.key);
const openMakes = async () => AsyncStorage.multiGet((await AsyncStorage.getAllKeys()).filter((key) => key.startsWith('open make')));
/** Another start of the app, with what the phone kept. */
const restart = async (kept: Awaited<ReturnType<typeof openMakes>>) => {
  await screen.unmount();
  await act(async () => setPass(null));
  await signedInPhone();
  await AsyncStorage.multiSet(kept.map(([name, value]) => [name, value!]));
};

/** Jest's own phone has the largest text, where the field scrolls along and has rows in place of chips. */
const textSize = (fontScale: number) => jest.mocked(useWindowDimensions).mockReturnValue({ width: 375, height: 667, scale: 2, fontScale });

/** What someone picks from their photos next. */
const pickOne = () => jest.mocked(Picker.launchImageLibraryAsync).mockResolvedValueOnce({ canceled: false, assets: [{ uri: 'file:///cache/ImagePicker/a.heic', width: 1, height: 1 }] });

let minute = new Date(2027, 2, 1, 8, 0).getTime();
beforeEach(async () => {
  jest.useFakeTimers({ now: (minute += 60_000) });
  jest.mocked(AppState.addEventListener).mockClear();
  jest.mocked(Picker.launchImageLibraryAsync).mockClear();
  [Library.getPermissionsAsync, Library.requestPermissionsAsync, Library.Asset.create, Image.clearDiskCache].forEach((one) => jest.mocked(one as jest.Mock).mockClear());
  Object.assign(photos, { now: { granted: false, canAskAgain: true }, answer: { granted: true, canAskAgain: false } });
  Folder.files.clear();
  Folder.downloads.length = players.length = 0;
  say.mockClear();
  menus.mockReset();
  textSize(1);
  await signedInPhone();
});
afterEach(async () => { await becomes('active'); jest.useRealTimers(); });

describe('the same kinds and models as Studio', () => {
  test('in the server’s order', async () => {
    studio();
    await open();
    await press('What to create, Picture');
    const names = () => within(screen.getByTestId('sheet')).getAllByRole('button').map(({ props }) => props.accessibilityLabel as string);
    expect(names().slice(1).map((name) => name.split(',')[0])).toEqual(['Picture', 'Video', 'Talking ad', 'Voice', 'Music', 'Sound', 'Fix']);
    expect(button(/^Picture, /)).toBeSelected();
    await press('Close');
    await press('Model, Seed');
    expect(button(/^Seed, /)).toBeSelected();
    expect(names().filter((name) => name.includes('from'))).toEqual(['Seed, Sunny Labs. Good at food., from $0.05', 'Ideo, Sunny Labs. Good at food., from $0.09']);
  });

  test('each kind asks its own question, and only for what its model takes', async () => {
    studio();
    await open();
    expect(button('Add a photo')).toBeOnTheScreen();
    await press('Model, Seed');
    await press(/^Ideo/);
    noButton('Add a photo');
    noButton(/^Shape/);
    await kind('Video');
    expect(field('What happens?')).toBeOnTheScreen();
    expect(button('Length, 5 seconds')).toBeOnTheScreen();
    await kind('Talking ad');
    expect(field('What do they say?')).toBeOnTheScreen();
    expect(field('How do they move? (optional)')).toBeOnTheScreen();
    expect(button('Voice, Rachel')).toBeOnTheScreen();
    await kind('Fix');
    expect(screen.queryByLabelText('What should it show?')).toBeNull();
    expect(button('Add a picture first')).toBeDisabled();
    // The model someone picked is still there.
    await kind('Picture');
    expect(button('Model, Ideo')).toBeOnTheScreen();
  });

  test('a studio that can’t be read says so, and can be tried again', async () => {
    studio({}, { 'GET /api/studio': noSignal });
    await open();
    expect(await text('No connection. Try again.')).toBeOnTheScreen();
    expect(button('Try again')).toBeOnTheScreen();
  });
});

describe('the button always has the price', () => {
  test('from the server, for exactly what’s on the screen', async () => {
    const server = studio();
    await ready();
    expect(button('Create for $0.05')).toBeEnabled();
    expect(server.to('POST /api/price').at(-1)!.body).toEqual({ model: 'seed', prompt: 'A red bottle', pictures: [], shape: '1:1', size: '1K' });
    server.now.price = 12;
    await press('Quality, 1K');
    await press('2K');
    noButton(/^Create for/);
    await pass(200);
    expect(button('Create for $0.12')).toBeEnabled();
    expect(server.to('POST /api/price').at(-1)!.body).toMatchObject({ size: '2K' });
  });

  test('an older answer never takes the place of a newer one', async () => {
    const price = held();
    studio({}, { 'POST /api/price': price.answer });
    await ready();
    await press('Quality, 1K');
    await press('2K');
    await pass(200);
    await price.give({ cents: 12 }, 1);
    expect(button('Create for $0.12')).toBeEnabled();
    await price.give({ cents: 5 });
    expect(button('Create for $0.12')).toBeEnabled();
  });

  test.each([['no answer', noSignal, 'No connection. Try again.'], ['the server’s own words', { status: 400, body: { problem: 'That’s too long. Keep it under 5,000 characters.' } }, 'That’s too long. Keep it under 5,000 characters.'], ['nonsense', { body: { cents: null } }, 'Something broke. Try again.']] as [string, Answer, string][])('%s means no making', async (_, answer, words) => {
    const server = studio({}, { 'POST /api/price': answer });
    await ready();
    expect(await text(words)).toBeOnTheScreen();
    noButton(/^Create for/);
    expect(server.made()).toEqual([]);
  });

  test('back from another app, the price is asked for again first', async () => {
    const server = studio();
    await ready();
    await becomes('background');
    server.now.price = 7;
    await becomes('active');
    noButton('Create for $0.05');
    await pass(200);
    expect(button('Create for $0.07')).toBeEnabled();
  });
});

describe('one tap makes one thing', () => {
  test('two taps at once are one, and it opens', async () => {
    const server = studio();
    await ready();
    await tapAtOnce(button('Create for $0.05'), button('Create for $0.05'));
    await pass(0);
    expect(server.made().map(({ body }) => body)).toEqual([{ model: 'seed', prompt: 'A red bottle', pictures: [], shape: '1:1', size: '1K', cents: 5, key: expect.stringMatching(/^[\w-]{12,100}$/) }]);
    await at(`/made/${ID(100)}`);
    expect(await text('Won’t be long')).toBeOnTheScreen();
  });

  test('a lost answer is looked up, and it’s never sent again by itself', async () => {
    const server = studio({}, { 'POST /api/make': (body) => { server.start(body); return noSignal(); } });
    await ready();
    await press('Create for $0.05');
    await pass(4000);
    await at(`/made/${ID(100)}`);
    expect(server.made()).toHaveLength(1);
  });

  test('when it isn’t sure it says so, and after starting over the same key goes along', async () => {
    const lost = { on: true };
    const server = studio({ creations: [creation(1)] }, { 'POST /api/make': (body) => (lost.on ? noSignal() : server.start(body)) });
    await ready();
    await press('Create for $0.05');
    expect(button('Looking for it…')).toBeDisabled();
    await pass(30_000);
    expect(await text(/^We don’t know if this one was started/)).toBeOnTheScreen();
    expect(say).toHaveBeenCalledWith(expect.stringMatching(/^We don’t know/));
    noButton(/^Create for/);
    const looks = server.looks();
    await press('Look again');
    await pass(0);
    expect(server.looks()).toBe(looks + 1);
    const asked = asks();
    await press('Start over');
    expect(asked.mock.lastCall![1]).not.toMatch(/pay for both/);
    expect(asked.mock.lastCall![1]).toMatch(/won’t pay twice/);
    await answerWith(asked, 'Start over');
    await pass(200);
    expect(server.made()).toHaveLength(1);
    // Other words, and another model, still with the same key.
    lost.on = false;
    await userEvent.type(field(), ' and a taco');
    await press('Model, Seed');
    await press(/^Ideo/);
    await pass(200);
    await press('Create for $0.05');
    await at(`/made/${ID(101)}`);
    expect(new Set(keys(server))).toHaveProperty('size', 1);
    // The next one is another one.
    await act(async () => { router.navigate('/create'); });
    await pass(300);
    await press('Create for $0.05');
    await pass(0);
    expect(new Set(keys(server))).toHaveProperty('size', 2);
    expect(server.now.creations).toHaveLength(3);
  });

  test('the first one arrives after all: it opens, without the new words, and the next tap is a new one', async () => {
    const server = studio({}, { 'POST /api/make': (body) => (server.made().length === 1 ? noSignal() : server.start(body)) });
    await ready();
    await press('Create for $0.05');
    await wait(20);
    const asked = asks();
    await press('Start over');
    await answerWith(asked, 'Start over');
    await userEvent.type(field(), ' and a taco');
    await pass(200);
    // It gets there just before the second tap, and no list has it yet.
    server.start(server.made()[0]!.body);
    await press('Create for $0.05');
    await at(`/made/${ID(100)}`);
    expect(await text(/^The first one was started after all/)).toBeOnTheScreen();
    expect(say).toHaveBeenCalledWith(expect.stringMatching(/^The first one was started after all/));
    expect(screen.queryByText('A red bottle and a taco')).toBeNull();
    expect(server.now).toMatchObject({ cents: 495, creations: [{ id: ID(100) }] });
    await act(async () => { router.back(); });
    await pass(300);
    expect(screen.queryByText(/^The first one/)).toBeNull();
    await press('Create for $0.05');
    await at(`/made/${ID(101)}`);
    expect(await text('A red bottle and a taco')).toBeOnTheScreen();
  });

  test('one that turns up later ends the doubt and says so, and another one like it doesn’t', async () => {
    const server = studio({ creations: [creation(1)] }, { 'POST /api/make': noSignal });
    await ready();
    await press('Create for $0.05');
    server.now.creations = [working(99), ...server.now.creations];
    await wait(20);
    expect(button('Look again')).toBeOnTheScreen();
    server.start(server.made()[0]!.body);
    await becomes('background');
    await becomes('active');
    await pass(300);
    noButton('Look again');
    expect(await text('It was started.')).toBeOnTheScreen();
    expect(say).toHaveBeenCalledWith('It was started.');
    expect(server.made()).toHaveLength(1);
    await press('Open it');
    await at(`/made/${ID(102)}`);
    await act(async () => { router.back(); });
    await pass(300);
    expect(screen.queryByText('It was started.')).toBeNull();
  });

  test('it also says so after starting over', async () => {
    const server = studio({}, { 'POST /api/make': noSignal });
    await ready();
    await press('Create for $0.05');
    await wait(20);
    const asked = asks();
    await press('Start over');
    await answerWith(asked, 'Start over');
    server.start(server.made()[0]!.body);
    await becomes('background');
    await becomes('active');
    await pass(300);
    expect(await text('It was started.')).toBeOnTheScreen();
  });

  test('closing the app before the answer: the next start looks for it and says so', async () => {
    const server = studio({}, { 'POST /api/make': () => new Promise(() => {}) });
    await ready();
    await press('Create for $0.05');
    await pass(0);
    const kept = await openMakes();
    expect(JSON.stringify(kept)).toContain(keys(server)[0]);
    expect(JSON.stringify(kept)).not.toMatch(/bottle/);
    await restart(kept);
    server.start(server.made()[0]!.body);
    await open();
    await wait(4);
    expect(await text('It was started.')).toBeOnTheScreen();
    expect(button('Open it')).toBeOnTheScreen();
    expect(server.made()).toHaveLength(1);
    expect(await openMakes()).toEqual([]);
  });

  test('closing the app after starting over: the next tap still has the same key', async () => {
    const server = studio({}, { 'POST /api/make': noSignal });
    await ready();
    await press('Create for $0.05');
    await wait(20);
    const asked = asks();
    await press('Start over');
    await answerWith(asked, 'Start over');
    await pass(0);
    await restart(await openMakes());
    await ready();
    await press('Create for $0.05');
    await pass(0);
    expect(keys(server)).toEqual([expect.any(String), expect.any(String)]);
    expect(new Set(keys(server))).toHaveProperty('size', 1);
  });

  test('signing out and in keeps the key for the same person, and someone else gets their own', async () => {
    const server = studio({}, { 'POST /api/make': noSignal });
    await ready();
    await press('Create for $0.05');
    await wait(20);
    const leave = async () => {
      await act(async () => { router.navigate('/account'); });
      await userEvent.press(await screen.findByRole('button', { name: 'Sign out' }));
      await at('/welcome');
      await pass(0);
    };
    await leave();
    expect((await AsyncStorage.getAllKeys()).filter((key) => key.startsWith('draft:'))).toEqual([]);
    const [kept] = await openMakes();
    expect(kept![1]).toContain(keys(server)[0]);
    for (const [email, account, isSame] of [['sam@shop.example', 'sam-1', false], ['maya@shop.example', MAYA_ID, true]] as const) {
      await screen.unmount();
      await AsyncStorage.multiSet([['installed', '1'], ['owner', email], ['account', account]]);
      keychain.set('pass', { value: `pms_${email}`, options: undefined });
      await ready();
      const looking = screen.queryByRole('button', { name: 'Looking for it…' });
      expect(looking !== null).toBe(isSame);
      if (looking) {
        await wait(20);
        const asked = asks();
        await press('Start over');
        await answerWith(asked, 'Start over');
        await pass(200);
      }
      await press('Create for $0.05');
      await pass(0);
      expect(keys(server).at(-1) === keys(server)[0]).toBe(isSame);
      if (!isSame) await leave();
    }
  });

  test('the open key stays under the number of the account, so no email stays on the phone', async () => {
    await AsyncStorage.setItem('account', 'number-1');
    await saveOpenMake((await readPayer())!, { key: 'k', isWaiting: true });
    await forget();
    const all = await AsyncStorage.multiGet(await AsyncStorage.getAllKeys());
    expect(all.filter(([name]) => name.startsWith('open make'))).toHaveLength(1);
    expect(JSON.stringify(all)).not.toMatch(/@/);
  });

  test('the key goes with a deleted account', async () => {
    await saveOpenMake('maya@shop.example', { key: 'k', isWaiting: true });
    await forget();
    expect(await openMakes()).toHaveLength(1);
    await AsyncStorage.setItem('owner', 'maya@shop.example');
    await forgetAccount();
    expect(await openMakes()).toEqual([]);
  });

  // Such as on a second phone, which never heard that the account was deleted. The same email only gets another number after that.
  test('the key of a deleted account goes when a new one with the same email signs in', async () => {
    const enter = async (email: string, account: string) => { await remember(email, PASS, account); await signedIn(); };
    await enter('maya@shop.example', 'maya-1');
    await saveOpenMake('maya-1', { key: 'k', isWaiting: true });
    // Someone else, and the same account again, take nothing away.
    await forget({ keepDrafts: true });
    await enter('sam@shop.example', 'sam-1');
    await enter('maya@shop.example', 'maya-1');
    await enter('maya@shop.example', 'maya-1');
    expect(await openMakes()).toHaveLength(1);
    await forget({ keepDrafts: true });
    await enter('maya@shop.example', 'maya-2');
    expect(await openMakes()).toEqual([]);
  });

  // The server ends the pass the moment a deletion begins, so what was still on its way hears that after the account is gone.
  test('a no that comes after the account was deleted brings nothing back', async () => {
    const make = held();
    studio({}, {
      'GET /api/account': { body: { id: MAYA_ID, email: 'maya@shop.example', plan: { id: 'free', name: 'Free' }, connections: [] } },
      'POST /api/make': make.answer, 'POST /api/account/delete/code': { body: {} }, 'POST /api/account/delete': { body: { done: true } },
    });
    await ready();
    await press('Create for $0.05');
    await pass(0);
    expect(await openMakes()).toHaveLength(1);
    await act(async () => { router.navigate('/delete'); });
    await pass(200);
    await press('Email me a code');
    await userEvent.type(await screen.findByLabelText('Your code'), '123456');
    await press('Delete my account');
    await at('/welcome');
    await pass(200);
    expect(await openMakes()).toEqual([]);
    await make.give({ problem: 'Sign in first.' }, 0, 401);
    await pass(200);
    expect(await openMakes()).toEqual([]);
  });

  test('without a place to keep the key nothing is sent', async () => {
    const server = studio();
    await ready();
    const write = jest.mocked(AsyncStorage.setItem);
    const was = write.getMockImplementation();
    write.mockImplementation(async (name, value) => { if (!name.startsWith('open make')) await was!(name, value); });
    await press('Create for $0.05');
    expect(await text(/^Your iPhone couldn’t save this, so nothing was sent/)).toBeOnTheScreen();
    write.mockImplementation(was);
    expect(server.made()).toEqual([]);
    await pass(200);
    expect(button('Create for $0.05')).toBeEnabled();
  });

  test('another price charges nothing, and waits for a new tap', async () => {
    const server = studio();
    await ready();
    server.now.price = 9;
    await press('Create for $0.05');
    await pass(300);
    expect(await text('The price has changed. Have a look at the new one first.')).toBeOnTheScreen();
    expect(server.now.creations).toEqual([]);
    expect(server.made()).toHaveLength(1);
    await press('Create for $0.09');
    await at(`/made/${ID(100)}`);
    expect(new Set(keys(server))).toHaveProperty('size', 1);
  });

  test('one that was deleted since isn’t made again by itself', async () => {
    const server = studio({}, { 'POST /api/make': (body) => (server.made().length === 1 ? noSignal() : server.start(body)) });
    await ready();
    await press('Create for $0.05');
    await wait(20);
    const asked = asks();
    await press('Start over');
    await answerWith(asked, 'Start over');
    server.now.deleted = keys(server);
    await press('Create for $0.05');
    expect(await text(/and then deleted/)).toBeOnTheScreen();
    await press('Create for $0.05');
    await at(`/made/${ID(100)}`);
    expect(new Set(keys(server))).toHaveProperty('size', 2);
  });

  test('an answer that comes after they left that form pulls nobody off their screen', async () => {
    const make = held();
    const server = studio({}, { 'POST /api/make': make.answer });
    await ready();
    await press('Create for $0.05');
    await kind('Video');
    await act(async () => { router.navigate('/chat'); });
    await pass(0);
    await make.give(server.start(server.made()[0]!.body).body);
    await pass(300);
    expect(screen).toHavePathname('/chat');
    await act(async () => { router.navigate('/create'); });
    await pass(300);
    expect(await text('It was started.')).toBeOnTheScreen();
  });

  test.each([['too_many', 400, 'You have 6 going already. Let one finish first.'], ['off', 400, 'The studio isn’t switched on yet.']])('a no from the server is a no: %s', async (code, status, problem) => {
    const server = studio({}, { 'POST /api/make': { status, body: { problem, code } } });
    await ready();
    await press('Create for $0.05');
    expect(await text(problem)).toBeOnTheScreen();
    await pass(200);
    expect(button('Create for $0.05')).toBeEnabled();
    expect(server.made()).toHaveLength(1);
  });
});

describe('what you type stays on the phone', () => {
  test('for each kind, also after the app was closed', async () => {
    studio();
    await ready();
    await kind('Video');
    await userEvent.type(field('What happens?'), 'It pours');
    await screen.unmount();
    await open();
    expect(field('What happens?')).toHaveDisplayValue('It pours');
    await kind('Picture');
    await pass(0);
    expect(field()).toHaveDisplayValue('A red bottle');
  });

  test('not for someone else, and not after signing out', async () => {
    studio();
    await ready();
    Folder.files.set('file:///cache/made/one.png', 'x');
    Folder.files.set('file:///cache/ImagePicker/one.png', 'x');
    await act(async () => { router.navigate('/account'); });
    await userEvent.press(await screen.findByRole('button', { name: 'Sign out' }));
    await at('/welcome');
    await pass(0);
    expect((await AsyncStorage.getAllKeys()).filter((key) => key.startsWith('draft:'))).toEqual([]);
    expect([...Folder.files.keys()]).toEqual([]);
    expect(Image.clearDiskCache).toHaveBeenCalled();
  });
});

describe('pictures to start from', () => {
  test('are picked without asking to see all photos, and go along with the ask', async () => {
    const server = studio();
    await ready();
    pickOne();
    await press('Add a photo');
    await pass(200);
    expect(Library.requestPermissionsAsync).not.toHaveBeenCalled();
    expect(button('Add another')).toBeOnTheScreen();
    // The price doesn't need the picture itself.
    expect(server.to('POST /api/price').at(-1)!.body.pictures).toEqual(['https://x/']);
    await press('Create for $0.05');
    await pass(0);
    expect(server.made()[0]!.body.pictures).toEqual(['data:image/jpeg;base64,AAAA']);
  });

  test('can be taken out again', async () => {
    studio();
    await ready();
    pickOne();
    await press('Add a photo');
    await press('Take out photo 1');
    expect(button('Add a photo')).toBeOnTheScreen();
  });

  test.each([[1, 2], [2, 1]])('they and the choices stay when the text goes from %d to %d times its size', async (from, to) => {
    // As Control Center does it, with the screen open.
    let now = from;
    const readers = new Set<() => void>();
    jest.mocked(useWindowDimensions).mockImplementation(() => ({ width: 375, height: 667, scale: 2, fontScale: useSyncExternalStore((reader) => { readers.add(reader); return () => { readers.delete(reader); }; }, () => now) }));
    const server = studio();
    await ready();
    pickOne();
    await press('Add a photo');
    await pass(200);
    await press(/^Shape, /);
    await press(/^9:16/);
    let choose = (_: unknown) => {};
    jest.mocked(Picker.launchImageLibraryAsync).mockReturnValueOnce(new Promise((done) => { choose = done as never; }));
    await press('Add another');
    await act(async () => { now = to; readers.forEach((reader) => reader()); });
    await pass(200);
    // One that was being picked comes along too.
    await act(async () => choose({ canceled: false, assets: [{ uri: 'file:///cache/ImagePicker/b.png', width: 1, height: 1, mimeType: 'image/png' }] }));
    await pass(200);
    expect(button('Take out photo 2')).toBeOnTheScreen();
    expect(button(/^Shape, 9:16/)).toBeOnTheScreen();
    await press(/^Create for/);
    await pass(0);
    expect(server.made()[0]!.body).toMatchObject({ shape: '9:16', pictures: ['data:image/jpeg;base64,AAAA', 'data:image/png;base64,AAAA'] });
  });

  test('one that’s taken out while another is picked stays out', async () => {
    const server = studio();
    await ready();
    pickOne();
    await press('Add a photo');
    let choose = (_: unknown) => {};
    jest.mocked(Picker.launchImageLibraryAsync).mockReturnValueOnce(new Promise((done) => { choose = done as never; }));
    await press('Add another');
    await press('Take out photo 1');
    await act(async () => choose({ canceled: false, assets: [{ uri: 'file:///cache/ImagePicker/b.png', width: 1, height: 1, mimeType: 'image/png' }] }));
    await pass(200);
    await press('Create for $0.05');
    await pass(0);
    expect(server.made()[0]!.body.pictures).toEqual(['data:image/png;base64,AAAA']);
  });

  test('leave no copy on the phone once they’re ready', async () => {
    studio();
    await ready();
    Folder.files.set('file:///cache/ImagePicker/a.heic', 'x');
    Folder.files.set('file:///cache/ImageManipulator/one.jpeg', 'x');
    pickOne();
    await press('Add a photo');
    await pass(200);
    expect(button('Take out photo 1')).toBeOnTheScreen();
    expect([...Folder.files.keys()]).toEqual([]);
  });

  test('can be something they made', async () => {
    const server = studio({ creations: [creation(1)] });
    await open(`/made/${ID(1)}`);
    await press('Create a video from it');
    await at('/create');
    await pass(0);
    hasKind('Video');
    await userEvent.type(field('What happens?'), 'It pours');
    await pass(200);
    await press('Create for $0.05');
    await pass(0);
    expect(server.made()[0]!.body).toMatchObject({ model: 'pix', pictures: [ID(1)] });
  });
});

describe('you can leave while it’s being made', () => {
  test('it’s looked up now and then, not in the background, and at once at the return', async () => {
    const server = studio({ creations: [working(1, { kind: 'video', model: 'pix' })] });
    await open();
    expect(await text('Takes a minute or two')).toBeOnTheScreen();
    let looks = server.looks();
    await wait(60);
    expect(server.looks() - looks).toBeGreaterThanOrEqual(5);
    expect(server.looks() - looks).toBeLessThanOrEqual(7);
    await becomes('background');
    looks = server.looks();
    await wait(100);
    expect(server.looks()).toBe(looks);
    server.set(1, { status: 'done', file: FILE(1, 'mp4'), mime: 'video/mp4' });
    await becomes('active');
    await pass(0);
    expect(screen.queryByText('Takes a minute or two')).toBeNull();
    looks = server.looks();
    await wait(60);
    expect(server.looks()).toBe(looks);
  });

  test('a failed one says why, and that the credit came back only when the server says so', async () => {
    studio({ creations: [creation(1, { status: 'failed', problem: 'The model said no to this one.', refunded: true, file: null }), creation(2, { status: 'failed', file: null })] });
    await open(`/made/${ID(1)}`);
    expect(await text('The model said no to this one. Your $0.05 is back.')).toBeOnTheScreen();
    await act(async () => { router.navigate(`/made/${ID(2)}`); });
    expect(await text('That didn’t work.')).toBeOnTheScreen();
  });

  test('a refused one goes back to Make with its words, kind, model and settings', async () => {
    const server = studio({ creations: [creation(9)] });
    await open();
    await kind('Video');
    await userEvent.type(field('What happens?'), 'It pours');
    await press('Length, 5 seconds');
    await press(/^9 seconds/);
    await pass(200);
    await press('Create for $0.05');
    await pass(0);
    const { id } = server.now.creations[0]!;
    server.now.creations = server.now.creations.map((one) => (one.id === id ? { ...one, status: 'failed', problem: 'The model turned this one down. Try saying it another way.', refunded: true } : one));
    await wait(11);
    // Something else is there by now.
    await act(async () => { router.dismissTo('/create'); });
    await press('Length, 9 seconds');
    await press(/^4 seconds/);
    await userEvent.clear(field('What happens?'));
    await kind('Picture');
    await act(async () => { router.navigate(`/made/${id}`); });
    await press('Change it and try again');
    await at('/create');
    await pass(200);
    hasKind('Video');
    expect(field('What happens?').props.value).toBe('It pours');
    expect(button('Length, 9 seconds')).toBeOnTheScreen();
    expect(button('Model, Pix')).toBeOnTheScreen();
    // Nothing is made before another tap.
    expect(server.made()).toHaveLength(1);
  });

  test('it asks before it replaces other words, and “Keep mine” changes nothing', async () => {
    const asked = asks();
    await AsyncStorage.multiSet([['draft:make:said', JSON.stringify({ owner: 'maya@shop.example', text: JSON.stringify({ [ID(1)]: 'A red bottle' }) })], ['draft:make:picture', JSON.stringify({ owner: 'maya@shop.example', text: 'A new idea' })]]);
    studio({ creations: [creation(1, { status: 'failed', file: null, model: 'ideo' })] });
    for (const [answer, words, name] of [['Keep mine', 'A new idea', 'Model, Seed'], ['Replace', 'A red bottle', 'Model, Ideo']] as const) {
      await open(`/made/${ID(1)}`);
      await press('Change it and try again');
      await at('/create');
      await pass(0);
      expect(field().props.value).toBe('A new idea');
      await answerWith(asked, answer);
      await pass(200);
      expect(field().props.value).toBe(words);
      expect(button(name)).toBeOnTheScreen();
      await screen.unmount();
    }
    expect(asked).toHaveBeenCalledTimes(2);
  });

  test('one without all its words on this phone, or whose model is gone, has nothing to put back', async () => {
    await AsyncStorage.setItem('draft:make:said', JSON.stringify({ owner: 'maya@shop.example', text: JSON.stringify({ [ID(2)]: 'A red bottle', [ID(3)]: 'a'.repeat(300) }) }));
    studio({ creations: [creation(1, { status: 'failed', file: null }), creation(2, { status: 'failed', file: null, model: 'gone' }), creation(3, { status: 'failed', file: null })] });
    for (const n of [1, 2, 3]) {
      await open(`/made/${ID(n)}`);
      expect(await screen.findByRole('button', { name: 'Delete' })).toBeOnTheScreen();
      await pass(0);
      noButton('Change it and try again');
      await screen.unmount();
    }
  });

  test('the phone’s own clock decides how often it looks, whatever the server’s says', async () => {
    const server = studio({ creations: [working(1, { at: Date.now() - 60 * 60_000 })] });
    await open();
    const looks = server.looks();
    await wait(10);
    expect(server.looks() - looks).toBeGreaterThanOrEqual(3);
  });

  test('VoiceOver hears that it’s ready, and that it went wrong', async () => {
    const server = studio({ creations: [working(1), working(2)] });
    await open(`/made/${ID(1)}`);
    expect(say).not.toHaveBeenCalled();
    server.set(1, { status: 'done', file: FILE(1), mime: 'image/png' });
    await wait(4);
    expect(say).toHaveBeenCalledWith('It’s ready.');
    await act(async () => { router.navigate(`/made/${ID(2)}`); });
    server.set(2, { status: 'failed', problem: 'The model said no to this one.', refunded: true });
    await wait(4);
    expect(say).toHaveBeenCalledWith('The model said no to this one. Your $0.05 is back.');
  });

  test('a picture that’s gone says so, in the list and on its own page', async () => {
    studio({ creations: [creation(1)] });
    await open();
    const tile = await screen.findByRole('button', { name: /^Picture, / });
    await act(async () => tile.queryAll((one) => Boolean(one.props.source))[0]!.props.onError());
    await userEvent.press(screen.getByRole('button', { name: /^Picture, .*can’t show this picture/ }));
    await at(`/made/${ID(1)}`);
    await act(async () => screen.getByLabelText('Made with Seed').props.onError());
    expect(await text(/^We can’t show this picture\. It may be gone/)).toBeOnTheScreen();
    await press('Try again');
    expect(screen.getByLabelText('Made with Seed')).toBeOnTheScreen();
  });

  test('a tile never cuts off that the credit is back', async () => {
    studio({ creations: [creation(1, { status: 'failed', problem: 'The model turned this one down. Try saying it another way.', refunded: true, file: null })] });
    await open();
    expect((await text(/Your \$0\.05 is back\.$/)).props.numberOfLines).toBeUndefined();
  });

  test('one that isn’t there any more says so', async () => {
    studio();
    await open(`/made/${ID(9)}`);
    expect(await text('That one isn’t here any more.')).toBeOnTheScreen();
  });
});

describe('the yes before anything goes to another company', () => {
  test('is asked at the first Make, says what goes where, and then makes it', async () => {
    const server = studio({ agreed: false });
    await ready();
    await press('Create for $0.05');
    expect(server.made()).toEqual([]);
    const sheet = within(screen.getByTestId('sheet'));
    expect(sheet.getByText('Before you start')).toBeOnTheScreen();
    for (const words of [/your words/, /photos you add/, /people/, /fal/, /Sunny Labs/]) expect(sheet.getByText(words)).toBeOnTheScreen();
    expect(sheet.getByText('Privacy Policy')).toBeOnTheScreen();
    await press('Not now');
    expect(screen.queryByTestId('sheet')).toBeNull();
    expect(server.to('POST /api/make/agree')).toEqual([]);
    expect(field()).toHaveDisplayValue('A red bottle');
    await press('Create for $0.05');
    await press('I agree');
    await at(`/made/${ID(100)}`);
    expect(server.to('POST /api/make/agree')).toHaveLength(1);
    expect(server.made()).toHaveLength(1);
    await act(async () => { router.back(); });
    await pass(300);
    await press('Create for $0.05');
    expect(screen.queryByTestId('sheet')).toBeNull();
  });

  test('without an answer nothing is sent', async () => {
    const server = studio({ agreed: false }, { 'POST /api/make/agree': noSignal });
    await ready();
    await press('Create for $0.05');
    await press('I agree');
    expect(await text('No connection. Try again.')).toBeOnTheScreen();
    expect(server.made()).toEqual([]);
  });

  test('closing the sheet while the yes is on its way makes nothing, also not for a later tap', async () => {
    const yes = held();
    const server = studio({ agreed: false }, { 'POST /api/make/agree': yes.answer });
    const swipe = () => act(async () => closeSheet());
    await ready();
    await press('Create for $0.05');
    await press('I agree');
    await swipe();
    expect(screen.queryByTestId('sheet')).toBeNull();
    // Another tap has its own sheet, and the first yes isn't for it.
    await press('Create for $0.05');
    server.now.agreed = true;
    await yes.give({});
    await pass(300);
    expect(server.made()).toEqual([]);
    expect(screen.getByTestId('sheet')).toBeOnTheScreen();
    await press('Not now');
    // The yes itself stays.
    await press('Create for $0.05');
    await at(`/made/${ID(100)}`);
    expect(server.made()).toHaveLength(1);
  });

  test('also when they picked another kind before the server asked for it', async () => {
    const make = held();
    let isFirst = true;
    const server = studio({}, { 'POST /api/make': (body) => { if (!isFirst) return server.start(body); isFirst = false; return make.answer(); } });
    await ready();
    await press('Create for $0.05');
    await kind('Video');
    await make.give({ problem: 'Say yes to using AI first.', code: 'agree' }, 0, 403);
    // It names the model that was tapped, not the one on the screen.
    expect(within(screen.getByTestId('sheet')).getByText(/Sunny Labs for Seed\./)).toBeOnTheScreen();
    await press('I agree');
    await at(`/made/${ID(100)}`);
    expect(server.made().at(-1)!.body).toMatchObject({ model: 'seed', prompt: 'A red bottle' });
  });

  test('also when it was taken back elsewhere', async () => {
    const server = studio();
    await ready();
    server.now.agreed = false;
    await press('Create for $0.05');
    await pass(0);
    expect(screen.getByText('Before you start')).toBeOnTheScreen();
    await press('I agree');
    await at(`/made/${ID(100)}`);
    expect(new Set(keys(server))).toHaveProperty('size', 1);
  });

  test('can be taken back on Account, apart from the chat’s', async () => {
    const server = studio();
    await open('/account');
    await press('Privacy and AI');
    const asked = asks();
    await userEvent.press(await screen.findByRole('button', { name: 'Stop AI in Create' }));
    expect(server.to('DELETE /api/make/agree')).toEqual([]);
    expect(asked.mock.lastCall![1]).toMatch(/being made now is still finished/);
    await answerWith(asked, 'Stop');
    expect(await text(/^AI in Create is off/)).toBeOnTheScreen();
    noButton('Stop AI in Create');
    expect(button('Stop AI chat')).toBeOnTheScreen();
    expect(server.to('DELETE /api/chat/agree')).toEqual([]);
  });
});

describe('the field at the bottom', () => {
  test('shows the exact price, also before anything is typed', async () => {
    const server = studio();
    await open();
    await pass(200);
    const shown = (name: string) => within(button(name)).queryAllByText(/./).map(({ props }) => props.children);
    expect(shown('Say what you want first')).toEqual(['$0.05']);
    expect(button('Say what you want first')).toBeDisabled();
    server.now.price = 12;
    await userEvent.type(field(), 'A red bottle');
    expect(shown('Checking the price…')).toEqual([]);
    await pass(200);
    expect(shown('Create for $0.12')).toEqual(['$0.12']);
    expect(button('Create for $0.12')).toBeEnabled();
    expect(await text('You have $5.00 in credit.')).toBeOnTheScreen();
    // What's read out costs more with every word. This is for a person's photo and one letter.
    await kind('Talking ad');
    await pass(200);
    expect(shown('Add a picture first')).toEqual(['from $0.12']);
    expect(server.to('POST /api/price').at(-1)!.body).toMatchObject({ model: 'avatar', text: 'x', pictures: ['https://x/'] });
    expect(server.made()).toEqual([]);
  });

  test('has a button for a picture that has to be there, and a plus for one that can', async () => {
    studio();
    await open();
    expect(within(button('Add a photo')).queryByText('Add a photo')).toBeNull();
    await kind('Talking ad');
    expect(within(button('Add a photo of the person')).getByText('Add a photo of the person')).toBeOnTheScreen();
  });

  test('takes the largest text too, with every setting below each other and the whole button', async () => {
    textSize(3);
    studio();
    await ready();
    expect(screen.getByText('Create for $0.05')).toBeOnTheScreen();
    for (const name of ['What to create, Picture', 'Shape, 1:1', 'Model, Seed', 'Quality, 1K']) expect(button(name)).toBeOnTheScreen();
    pickOne();
    await press('Add a photo');
    expect(button('Take out photo 1')).toBeOnTheScreen();
    await pass(200);
    await press('Create for $0.05');
    await at(`/made/${ID(100)}`);
  });
});

describe('what they’ve created', () => {
  const tiles = () => screen.queryAllByRole('button', { name: /^(Picture|Video|Talking ad|Voice|Fix), / }).map(({ props }) => props.accessibilityLabel.split(',')[0]);
  const show = (name: string) => userEvent.press(screen.getByRole('radio', { name }));
  const ALL = [creation(1), creation(2, { kind: 'video', model: 'pix', mime: 'video/mp4' }), working(3, { kind: 'talking', model: 'avatar' }), creation(4, { kind: 'fix', model: 'cut-out' })];

  test('can be all of it, or only the pictures, the videos or the sound', async () => {
    studio({ creations: ALL });
    await open();
    expect(screen.getByRole('radio', { name: 'All' })).toBeChecked();
    expect(tiles()).toEqual(['Picture', 'Video', 'Talking ad', 'Fix']);
    await show('Pictures');
    expect(tiles()).toEqual(['Picture', 'Fix']);
    await show('Videos');
    expect(tiles()).toEqual(['Video', 'Talking ad']);
    await show('Sound');
    expect(tiles()).toEqual([]);
    expect(screen.getByText('No sound yet.')).toBeOnTheScreen();
  });

  test('a new one is never hidden behind that choice', async () => {
    studio({ creations: ALL });
    await ready();
    await show('Videos');
    await press('Create for $0.05');
    await at(`/made/${ID(104)}`);
    await act(async () => { router.back(); });
    expect(screen.getByRole('radio', { name: 'All' })).toBeChecked();
  });

  test('without anything there are examples, which fill the field and create nothing', async () => {
    const server = studio();
    await open();
    expect(screen.queryByRole('radio', { name: 'All' })).toBeNull();
    await press(/^Video: The camera pushes in/);
    await pass(200);
    hasKind('Video');
    expect(field('What happens?')).toHaveDisplayValue(/^The camera pushes in/);
    expect(button('Create for $0.05')).toBeEnabled();
    expect(server.made()).toEqual([]);
  });

  test('an example asks before it replaces their own words', async () => {
    studio();
    await ready();
    const asked = asks();
    await press(/^Picture: /);
    await pass(0);
    expect(asked.mock.lastCall![0]).toBe('Replace your words?');
    await answerWith(asked, 'Keep mine');
    expect(field()).toHaveDisplayValue('A red bottle');
    await press(/^Picture: /);
    await pass(0);
    await answerWith(asked, 'Replace');
    await pass(0);
    expect(field()).toHaveDisplayValue(/^A bottle of mango hot sauce/);
  });

  test('without a connection it says so once, and Try again reads all of it', async () => {
    const line = { on: false };
    const server = studio({ creations: ALL }, { 'GET /api/studio': () => (line.on ? { body: { models: MODELS } } : noSignal()), 'GET /api/creations': () => (line.on ? { body: { agreed: true, cents: 500, creations: server.now.creations } } : noSignal()) });
    await open();
    expect(screen.getAllByText('No connection. Try again.')).toHaveLength(1);
    line.on = true;
    await press('Try again');
    await pass(0);
    expect(tiles()).toHaveLength(4);
    expect(field()).toBeOnTheScreen();
  });
});

describe('too little credit', () => {
  test('is said before anything is typed', async () => {
    studio({ cents: 2 });
    await open();
    await pass(200);
    expect(await text('You have $0.02 left, and this costs $0.05.')).toBeOnTheScreen();
    await kind('Voice');
    await pass(200);
    expect(await text('You have $0.02 left, and this costs at least $0.05.')).toBeOnTheScreen();
  });

  test('leads to the credit screen', async () => {
    const server = studio({ cents: 2 });
    await ready();
    expect(await text('You have $0.02 left, and this costs $0.05.')).toBeOnTheScreen();
    expect(button('Create for $0.05')).toBeDisabled();
    await press('See your credit');
    await at('/credit');
    expect(server.made()).toEqual([]);
  });

  test.each([false, undefined])('is a plain line with buy: %s', async (buy) => {
    studio({ cents: 2, about: { buy } });
    await ready();
    expect(await text('You have $0.02 left, and this costs $0.05.')).toBeOnTheScreen();
    noButton('See your credit');
  });

  test('also when only the server knows', async () => {
    studio({}, { 'POST /api/make': { status: 402, body: { problem: 'You need more credit for this.', code: 'not_enough' } } });
    await ready();
    await press('Create for $0.05');
    expect(await text('You need more credit for this.')).toBeOnTheScreen();
    expect(button('See your credit')).toBeOnTheScreen();
  });
});

describe('reporting what was made', () => {
  const REPORT = 'Report this';
  const opens = jest.spyOn(Linking, 'openURL');
  beforeEach(() => { opens.mockReset().mockResolvedValue(true as never); });

  test('opens an email with its id, and nothing else about it', async () => {
    studio({ creations: [creation(1)] });
    await open(`/made/${ID(1)}`);
    await more(REPORT);
    const url = decodeURIComponent(opens.mock.lastCall![0]);
    expect(url).toMatch(/^mailto:support@punchymango\.com\?subject=Report something made with AI&body=What’s wrong with it\?\r\n/);
    expect(url).toContain(`Made with AI: ${ID(1)}`);
    expect(url).not.toMatch(/files|seed/i);
    expect(screen.getByText('support@punchymango.com')).toBeOnTheScreen();
    expect(screen.getByText(`Made with AI: ${ID(1)}`)).toBeOnTheScreen();
    expect(screen.queryByText(/couldn’t open/)).toBeNull();
  });

  test('without an email app the address and the id show', async () => {
    opens.mockRejectedValue(new Error('no mail'));
    studio({ creations: [creation(1)] });
    await open(`/made/${ID(1)}`);
    await more(REPORT);
    expect(screen.getByText('support@punchymango.com')).toBeOnTheScreen();
    expect(screen.getByText(`Made with AI: ${ID(1)}`)).toBeOnTheScreen();
  });

  test('isn’t there before something is made', async () => {
    studio({ creations: [working(1)] });
    await open(`/made/${ID(1)}`);
    noButton('More');
    noButton(REPORT);
  });
});

describe('save and share', () => {
  test('ask for the photo permission only then, and only to add', async () => {
    studio({ creations: [creation(1)] });
    await open(`/made/${ID(1)}`);
    expect(Library.getPermissionsAsync).not.toHaveBeenCalled();
    await press('Save to Photos');
    expect(await text('It’s in your Photos.')).toBeOnTheScreen();
    expect(jest.mocked(Library.requestPermissionsAsync).mock.calls).toEqual([[true]]);
    expect(Folder.downloads).toEqual([{ url: expect.stringMatching(new RegExp(`${FILE(1)}$`)), headers: { Authorization: `Bearer ${PASS}` } }]);
    expect(Library.Asset.create).toHaveBeenCalledTimes(1);
    // Photos has its own copy.
    expect([...Folder.files.keys()]).toEqual([]);
  });

  test('a refusal offers Settings', async () => {
    photos.answer = { granted: false, canAskAgain: false };
    const settings = jest.spyOn(Linking, 'openSettings').mockResolvedValue();
    studio({ creations: [creation(1)] });
    await open(`/made/${ID(1)}`);
    await press('Save to Photos');
    await userEvent.press(await screen.findByRole('button', { name: 'Open Settings' }));
    expect(settings).toHaveBeenCalled();
    expect(Library.Asset.create).not.toHaveBeenCalled();
  });

  test('a sound is only shared, as a file', async () => {
    const share = jest.spyOn(Share, 'share').mockResolvedValue({ action: 'sharedAction', activityType: undefined });
    studio({ creations: [creation(1, { kind: 'voice', model: 'eleven', file: FILE(1, 'mp3'), mime: 'audio/mpeg' })] });
    await open(`/made/${ID(1)}`);
    noButton('Save to Photos');
    await press('Share');
    await pass(0);
    expect(share).toHaveBeenCalledWith({ url: expect.stringMatching(/^file:.*\.mp3$/) });
  });

  test('while a file is on its way its own button says so, and Delete works', async () => {
    studio({ creations: [creation(1)] });
    await open(`/made/${ID(1)}`);
    let arrive = () => {};
    Folder.line.work = () => new Promise((done) => { arrive = done; });
    await press('Share');
    expect(button('Share').props.accessibilityState).toMatchObject({ busy: true });
    expect(button('Save to Photos').props.accessibilityState).toMatchObject({ busy: false, disabled: true });
    expect(button('More')).toBeEnabled();
    await act(async () => { arrive(); });
    Folder.line.work = async () => {};
  });

  test('a file that can’t be kept says that space can be short', async () => {
    studio({ creations: [creation(1)] });
    await open(`/made/${ID(1)}`);
    Folder.line.work = async () => { throw new Error('No space'); };
    await press('Share');
    Folder.line.work = async () => {};
    expect(await text(/short on space/)).toBeOnTheScreen();
  });

  test('someone else’s file doesn’t stay when they sign out meanwhile', async () => {
    studio({ creations: [creation(1)] });
    await open(`/made/${ID(1)}`);
    let arrive = () => {};
    Folder.line.work = () => new Promise((done) => { arrive = done; });
    await press('Share');
    await act(async () => setPass(null));
    await act(async () => { arrive(); });
    Folder.line.work = async () => {};
    expect([...Folder.files.keys()]).toEqual([]);
  });
});

describe('files play from the server', () => {
  test('with the pass in a header, never in the address', async () => {
    studio({ creations: [creation(1, { kind: 'video', model: 'pix', file: FILE(1, 'mp4'), mime: 'video/mp4' })] });
    await open(`/made/${ID(1)}`);
    expect(screen.getByTestId('video')).toBeOnTheScreen();
    expect(players[0]!.source).toEqual({ uri: expect.stringMatching(new RegExp(`^https://[^?]+${FILE(1, 'mp4')}$`)), headers: { Authorization: `Bearer ${PASS}` } });
  });

  test('without a pass there’s nothing to play from', async () => {
    await act(async () => setPass(null));
    expect(fileSource(FILE(1))).toBeNull();
  });

  test('the pass never goes to another place', () => {
    setPass(PASS);
    for (const odd of ['https://evil.example/a.png', '//evil.example/a.png', '/files/../x.png', '.evil.example/files/a.png', null]) expect(fileSource(odd)).toBeNull();
  });
});

describe('deleting asks first', () => {
  test('and then it’s gone', async () => {
    const server = studio({ creations: [creation(1)] }, { [`DELETE /api/creations/${ID(1)}`]: () => { server.now.creations = []; return { body: {} }; } });
    await open();
    await userEvent.press(await screen.findByRole('button', { name: /^Picture, / }));
    await at(`/made/${ID(1)}`);
    const asked = asks();
    await more('Delete');
    expect(menus.mock.lastCall![0]).toMatchObject({ options: ['Report this', 'Delete', 'Cancel'], destructiveButtonIndex: [1] });
    expect(asked.mock.lastCall![0]).toBe('Delete it for good?');
    expect(server.to(`DELETE /api/creations/${ID(1)}`)).toEqual([]);
    await answerWith(asked, 'Delete');
    await at('/create');
    expect(server.to(`DELETE /api/creations/${ID(1)}`)).toHaveLength(1);
    expect(screen.queryByRole('button', { name: /^Picture, / })).toBeNull();
  });
});

describe('the tab', () => {
  const tab = () => screen.queryByRole('button', { name: 'What to create, Picture', includeHiddenElements: true });
  test('isn’t there with make: false', async () => {
    studio({ about: { make: false } });
    await renderRouter('./src/app', { initialUrl: '/create' });
    await pass(0);
    expect(tab()).toBeNull();
    expect(screen).toHavePathname('/');
  });

  test('appears and goes while the app is away, and what’s typed in Chat stays', async () => {
    const server = studio({ about: { make: false } });
    await renderRouter('./src/app', { initialUrl: '/chat' });
    await pass(0);
    await userEvent.type(screen.getByLabelText('Your message'), 'Which ads');
    server.now.about.make = true;
    await becomes('background');
    await becomes('active');
    await pass(0);
    // Nothing moves under someone's hands.
    expect(tab()).toBeNull();
    await becomes('background');
    await pass(50);
    expect(tab()).toBeOnTheScreen();
    expect(screen).toHavePathname('/chat');
    expect(screen.getByLabelText('Your message')).toHaveDisplayValue('Which ads');
  });

  test('waits while Chat has something that would be lost', async () => {
    const server = studio({ about: { make: false } }, { 'POST /api/chat': noSignal });
    await renderRouter('./src/app', { initialUrl: '/chat' });
    await pass(0);
    await userEvent.type(screen.getByLabelText('Your message'), 'Which ads');
    await press('Send');
    await pass(0);
    server.now.about.make = true;
    await becomes('background');
    await becomes('active');
    await becomes('background');
    await pass(50);
    expect(tab()).toBeNull();
  });
});
