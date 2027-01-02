import AsyncStorage from '@react-native-async-storage/async-storage';
import type { QueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import * as SecureStore from 'expo-secure-store';
import * as WebBrowser from 'expo-web-browser';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { AccessibilityInfo, AppState, Linking } from 'react-native';

import { ended, keychain, newPhone, noSignal, PASS, serve, signal, signedInPhone } from '../test/phone';
import { api } from './api';
import { openPhone } from './phone';
import type { useSession } from './session';

jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn(async () => ({ type: 'cancel' })) }));

// Lets a test use the session and the saved answers of the running app.
const mockSeen = {} as { session: ReturnType<typeof useSession>; answers: QueryClient };
jest.mock('./session', () => {
  const real = jest.requireActual('./session');
  return { ...real, useSession: () => (mockSeen.session = real.useSession()) };
});
jest.mock('@tanstack/react-query', () => {
  const real = jest.requireActual('@tanstack/react-query');
  return { ...real, useQueryClient: () => (mockSeen.answers = real.useQueryClient()) };
});
const session = () => mockSeen.session;

const EMAIL = 'maya@shop.example';
const button = (name: string | RegExp) => screen.getByRole('button', { name });
const open = (initialUrl = '/') => renderRouter('./src/app', { initialUrl });
const at = (path: string) => waitFor(() => expect(screen).toHavePathname(path));
const toCode = async (email = EMAIL) => {
  await open();
  await at('/welcome');
  await userEvent.press(button('Continue with email'));
  await userEvent.type(screen.getByLabelText('Your email'), email);
  await userEvent.press(button('Send me a code'));
  await at('/code');
};
const typeCode = (code: string) => fireEvent.changeText(screen.getByLabelText('Your code'), code);

// Each test uses a later hour, so a code sent in one is never "just sent" in the next.
let hour = Date.parse('2027-01-01T08:00:00Z');
beforeEach(async () => {
  jest.useFakeTimers({ now: (hour += 3_600_000) });
  await newPhone();
});
afterEach(() => jest.useRealTimers());

test('a code signs you in and the pass is kept safe', async () => {
  const server = serve();
  await toCode();
  expect(screen.getByText(EMAIL)).toBeOnTheScreen();
  await typeCode('123456');
  await at('/');
  expect(server.to('POST /api/app/enter').map((a) => a.body)).toEqual([{ email: EMAIL, code: '123456' }]);
  expect([...keychain.values()]).toEqual([{ value: PASS, options: { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY } }]);
  await api.get('/api/account');
  expect(server.to('GET /api/account').at(-1)!.pass).toBe(`Bearer ${PASS}`);
  const normal = await AsyncStorage.multiGet(await AsyncStorage.getAllKeys());
  expect(JSON.stringify(normal)).not.toContain('pms_');
  expect(router.canGoBack()).toBe(false);
});

test('a wrong code shows the server’s words and keeps the email', async () => {
  const words = 'That code isn’t right, or it’s too old. Ask for a new one if it keeps happening.';
  serve({ 'POST /api/app/enter': { status: 400, body: { problem: words, code: 'bad' } } });
  await toCode();
  await typeCode('123456');
  expect(await screen.findByRole('alert')).toHaveTextContent(words);
  expect(screen.getByLabelText('Your code').props.value).toBe('');
  expect(screen.getByText(EMAIL)).toBeOnTheScreen();
  expect(screen).toHavePathname('/code');
});

test('E1: a code pasted with spaces, a dash or words keeps only its numbers, and is sent once', async () => {
  const server = serve({ 'POST /api/app/enter': () => new Promise(() => {}) });
  await toCode();
  await typeCode('12');
  expect(server.to('POST /api/app/enter')).toHaveLength(0);
  await typeCode('Your code is 123-4 56');
  await userEvent.press(button('Sign in'));
  expect(server.to('POST /api/app/enter').map((a) => a.body.code)).toEqual(['123456']);
});

test('a code that’s too short isn’t sent, because every try counts', async () => {
  const server = serve();
  await toCode();
  await typeCode('123');
  await userEvent.press(button('Sign in'));
  expect(screen.getByRole('alert')).toHaveTextContent('Type all 6 numbers.');
  expect(server.to('POST /api/app/enter')).toHaveLength(0);
});

test('a code that couldn’t be sent stays, to try again', async () => {
  serve({ 'POST /api/app/enter': noSignal });
  await toCode();
  await typeCode('123456');
  expect(await screen.findByRole('alert')).toHaveTextContent('No connection. Try again.');
  expect(screen.getByLabelText('Your code').props.value).toBe('123456');
});

test('the code field takes the code from Mail', async () => {
  serve();
  await toCode();
  const field = screen.getByLabelText('Your code');
  expect(field.props.textContentType).toBe('oneTimeCode');
  expect(field.props.keyboardType).toBe('number-pad');
  expect(field.props.maxLength).toBeUndefined();
});

test('a new code can be asked for after 25 seconds', async () => {
  const server = serve();
  await toCode();
  expect(button(/^Send a new one in 2\d$/)).toBeDisabled();
  await act(() => jest.advanceTimersByTimeAsync(25_000));
  await userEvent.press(button('Send a new one'));
  expect(server.to('POST /api/code').map((a) => a.body)).toEqual([{ email: EMAIL }, { email: EMAIL }]);
  expect(button(/^Send a new one in 2\d$/)).toBeDisabled();
});

test('E3: “Use another email” keeps what was typed', async () => {
  const server = serve();
  await toCode('maya@shopp.example');
  await userEvent.press(button('Use another email'));
  await at('/email');
  const field = screen.getByLabelText('Your email');
  expect(field.props.value).toBe('maya@shopp.example');
  // The same address again within 25 seconds goes back to its code, because the server wouldn't send a second one yet.
  await userEvent.press(button('Send me a code'));
  await at('/code');
  expect(server.to('POST /api/code')).toHaveLength(1);
});

test('the server’s words about an email are shown, and nothing moves', async () => {
  const words = 'That doesn’t look like an email address.';
  serve({ 'POST /api/code': { status: 400, body: { problem: words, code: 'bad' } } });
  await open('/email');
  await userEvent.type(screen.getByLabelText('Your email'), 'maya');
  await userEvent.press(button('Send me a code'));
  expect(await screen.findByRole('alert')).toHaveTextContent(words);
  expect(screen).toHavePathname('/email');
});

test('a code page without an address goes back to the email', async () => {
  serve();
  await open('/code');
  await at('/email');
});

test('E4: a pass that ended signs you out once', async () => {
  await signedInPhone();
  const server = serve({ 'GET /api/three': { status: 401, body: { problem: 'Sign in first.' } } });
  await open();
  await at('/');
  await AsyncStorage.multiSet([['draft:new', 'half a mess'], ['answers', 'numbers']]);
  await act(() => Promise.allSettled([1, 2, 3].map(() => api.get('/api/three'))));
  await at('/welcome');
  expect(screen.getAllByText('You’ve been signed out. Sign in to go on.')).toHaveLength(1);
  expect(router.canGoBack()).toBe(false);
  expect(SecureStore.deleteItemAsync).toHaveBeenCalledTimes(1);
  expect(keychain.size).toBe(0);
  expect(server.to('POST /api/app/leave')).toHaveLength(0);
  // The half-typed message waits for the same person. What the server said doesn't.
  expect(await AsyncStorage.getItem('draft:new')).toBe('half a mess');
  expect(await AsyncStorage.getItem('answers')).toBeNull();
});

const SUSPENDED = 'This account is suspended. Write to support@punchymango.com.';
test('a suspended account is told at once why it’s signed out, with a way to write to us', async () => {
  const opens = jest.spyOn(Linking, 'openURL').mockResolvedValue();
  const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockClear();
  await signedInPhone();
  const server = serve({ 'GET /api/three': { status: 401, body: { problem: SUSPENDED, code: 'suspended' } } });
  await open();
  await at('/');
  await AsyncStorage.multiSet([['draft:new', 'half a mess'], ['answers', 'numbers']]);
  await act(() => Promise.allSettled([1, 2, 3].map(() => api.get('/api/three'))));
  await at('/welcome');
  const words = 'Your account is suspended, so you’re signed out. Write to us, and we’ll look into it with you.';
  expect(screen.getByText(words)).toBeOnTheScreen();
  expect(screen.queryByText(/^You’ve been signed out/)).toBeNull();
  expect(say.mock.calls).toEqual([[words]]);
  await userEvent.press(button('Email us'));
  expect(decodeURIComponent(opens.mock.lastCall![0])).toContain('mailto:support@punchymango.com?subject=My account is suspended');
  // The same goes from the phone as with any pass that ended.
  expect(keychain.size).toBe(0);
  expect(await AsyncStorage.getItem('draft:new')).toBe('half a mess');
  expect(await AsyncStorage.getItem('answers')).toBeNull();
  expect(server.to('POST /api/app/leave')).toHaveLength(0);
  // Signing in with another account isn't in the way.
  expect(button('Continue with email')).toBeEnabled();
});

test('a right code for a suspended account gives a way to write to us', async () => {
  const opens = jest.spyOn(Linking, 'openURL').mockResolvedValue();
  serve({ 'POST /api/app/enter': { status: 403, body: { problem: SUSPENDED, code: 'suspended' } } });
  await toCode();
  expect(screen.queryByRole('button', { name: 'Email us' })).toBeNull();
  await typeCode('123456');
  expect(await screen.findByRole('alert')).toHaveTextContent(SUSPENDED);
  // Another code can't help.
  expect(screen.queryByRole('button', { name: 'Sign in' })).toBeNull();
  await userEvent.press(button('Email us'));
  expect(decodeURIComponent(opens.mock.lastCall![0])).toMatch(/subject=My account is suspended&body=.*maya@shop\.example/);
  await userEvent.press(button('Use another email'));
  await at('/email');
});

test('a late 401 for an old pass doesn’t sign out the next person', async () => {
  await signedInPhone();
  let late = (_: { status: number }) => {};
  serve({ 'GET /api/slow': () => new Promise((done) => { late = done; }), 'POST /api/app/enter': { body: { pass: 'pms_next', seconds: 1 } } });
  await open();
  await at('/');
  const slow = api.get('/api/slow').catch(() => {});
  await act(() => session().leave());
  await act(() => session().enter('sam@shop.example', '123456'));
  await act(async () => { late({ status: 401 }); await slow; });
  expect(session().state).toBe('in');
  expect(keychain.get('pass')?.value).toBe('pms_next');
});

test('no signal says so, and doesn’t sign anyone out', async () => {
  await signedInPhone();
  serve({ 'GET /api/app/about': noSignal, 'GET /api/account': noSignal });
  await open();
  await at('/');
  await act(async () => { await expect(api.get('/api/account')).rejects.toMatchObject({ message: 'No connection. Try again.', status: 0 }); });
  expect(screen).toHavePathname('/');
  expect(keychain.get('pass')?.value).toBe(PASS);
});

test('E5: a new install starts signed out', async () => {
  keychain.set('pass', { value: 'pms_old', options: undefined });
  const server = serve();
  await open();
  await at('/welcome');
  expect(keychain.size).toBe(0);
  expect(screen.queryByText(/signed out/)).toBeNull();
  expect(server.asked.some((a) => a.pass)).toBe(false);
});

test('a pass that can’t be read right now isn’t thrown away', async () => {
  await signedInPhone();
  serve();
  jest.mocked(SecureStore.getItemAsync).mockRejectedValueOnce(new Error('locked'));
  await open();
  await at('/welcome');
  expect(keychain.get('pass')?.value).toBe(PASS);
});

test('started in the background, it waits for the phone to be unlocked before it reads the pass', async () => {
  await signedInPhone();
  serve();
  const before = AppState.currentState;
  const listen = jest.mocked(AppState.addEventListener).mockClear();
  AppState.currentState = 'background';
  try {
    jest.mocked(SecureStore.getItemAsync).mockClear();
    await open();
    expect(SecureStore.getItemAsync).not.toHaveBeenCalled();
    await act(async () => listen.mock.calls.forEach(([, heard]) => heard('active')));
    await at('/');
  } finally {
    AppState.currentState = before;
  }
});

test('E7: the next person sees nothing of the last one', async () => {
  await signedInPhone();
  const server = serve();
  await open();
  await at('/');
  await AsyncStorage.multiSet([['answers', 'maya’s numbers'], ['draft:new', 'maya’s message'], ['chats', 'maya’s chats']]);
  mockSeen.answers.setQueryData(['today'], 'maya’s numbers');
  await act(() => session().leave());
  await at('/welcome');
  expect(mockSeen.answers.getQueryCache().getAll()).toEqual([]);
  expect(await AsyncStorage.getAllKeys()).toEqual(['installed']);
  expect(keychain.size).toBe(0);
  expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual([`Bearer ${PASS}`]);
  expect(screen.queryByText('You’ve been signed out. Sign in to go on.')).toBeNull();
});

describe('a new account with the same email gets nothing of the old one', () => {
  // The last open chat and the keys of messages that were tried are kept in the same way.
  const OLD = { 'draft:new': 'old words', 'draft:c1': '{"text":"old","key":"k1"}', 'draft:open chat': 'c1' };
  const left = async () => (await AsyncStorage.getAllKeys()).filter((key) => key.startsWith('draft:'));
  const enterWith = async (id?: string) => {
    serve({ 'GET /api/gone': { status: 401 }, 'POST /api/app/enter': { body: { ...(id && { id }), pass: 'pms_new' } } });
    await open();
    await at('/');
    await AsyncStorage.multiSet(Object.entries(OLD));
    await act(() => api.get('/api/gone').catch(() => {}));
    await at('/welcome');
    // Not in `waitFor`: with an async check it can go on while React is still busy, and then nothing shows in the tests after it.
    await act(() => jest.advanceTimersByTimeAsync(100));
    expect(await AsyncStorage.getItem('installed')).toBe('1');
    expect(await left()).toHaveLength(3);
    await act(() => session().enter(EMAIL, '123456'));
  };

  test('on a second phone, where the pass just ended', async () => {
    await signedInPhone();
    await enterWith('maya-2');
    expect(await left()).toEqual([]);
    expect(await AsyncStorage.getItem('account')).toBe('maya-2');
  });

  test('the same account gets all of it back', async () => {
    await signedInPhone();
    await enterWith('maya-1');
    expect(await left()).toHaveLength(3);
  });

  test('a phone that doesn’t know the number drops them, and knows it from then on', async () => {
    await signedInPhone();
    await AsyncStorage.removeItem('account');
    await enterWith('maya-1');
    expect(await left()).toEqual([]);
    expect(await AsyncStorage.getItem('account')).toBe('maya-1');
  });

  test('without a number from the server they go too', async () => {
    await signedInPhone();
    await enterWith();
    expect(await left()).toEqual([]);
    expect(await AsyncStorage.getItem('account')).toBeNull();
  });
});

test('E7: after a pass ended, only the same person gets their draft back', async () => {
  for (const [next, draft] of [[EMAIL, 'maya’s message'], ['sam@shop.example', null]]) {
    await signedInPhone();
    serve({ 'GET /api/gone': { status: 401 } });
    await open();
    await at('/');
    await AsyncStorage.setItem('draft:new', 'maya’s message');
    await act(async () => { await api.get('/api/gone').catch(() => {}); });
    await act(() => session().enter(next!, '123456'));
    expect(await AsyncStorage.getItem('draft:new')).toBe(draft);
    await screen.unmount();
  }
});

const comeBackNow = () => jest.mocked(AppState.addEventListener).mock.calls.forEach(([, heard]) => heard('active'));
const comeBack = () => act(async () => comeBackNow());
// A phone where someone signed out without a signal.
const signedOutOffline = async () => {
  await signedInPhone();
  const server = serve({ 'POST /api/app/leave': noSignal });
  await open('/account');
  await userEvent.press(await screen.findByRole('button', { name: 'Sign out' }));
  await at('/welcome');
  return server;
};

test('E6: signing out without a signal forgets everything but the pass it still has to end', async () => {
  await signedOutOffline();
  expect([...keychain]).toEqual([['ended', { value: JSON.stringify([PASS]), options: { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY } }]]);
  expect(await AsyncStorage.getAllKeys()).toEqual(['installed']);
});

test('E6: the next start ends the pass, and signs nobody in', async () => {
  await signedOutOffline();
  await screen.unmount();
  const server = serve();
  await open();
  await at('/welcome');
  await waitFor(() => expect(keychain.size).toBe(0));
  expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual([`Bearer ${PASS}`]);
  // It went on nothing else.
  expect(server.asked.filter((a) => a.pass).map((a) => a.what)).toEqual(['POST /api/app/leave']);
});

test.each([
  ['the signal returns', () => act(async () => signal(true))],
  ['the app comes back', comeBack],
])('E6: the pass is ended when %s', async (_, happens) => {
  await signedOutOffline();
  const server = serve();
  await act(async () => signal(false));
  expect(server.to('POST /api/app/leave')).toHaveLength(0);
  await happens();
  await waitFor(() => expect(keychain.size).toBe(0));
  expect(server.to('POST /api/app/leave')[0].pass).toBe(`Bearer ${PASS}`);
});

test.each([
  ['a 401', { status: 401, body: { problem: 'Sign in first.' } }, 0],
  ['trouble at the server', { status: 500, body: { problem: 'Something broke on our side. Try again.' } }, 1],
  ['too many requests', { status: 429 }, 1],
])('E6: after %s it knows whether to ask again', async (_, answer, left) => {
  await signedOutOffline();
  const server = serve({ 'POST /api/app/leave': answer });
  await comeBack();
  await waitFor(() => expect(server.to('POST /api/app/leave').length).toBeGreaterThan(0));
  await waitFor(() => expect(ended()).toHaveLength(left));
});

test('E6: a hotel’s sign-in page doesn’t count as an answer', async () => {
  await signedOutOffline();
  globalThis.fetch = jest.fn(async () => new Response('<html>Welcome to our hotel</html>')) as typeof fetch;
  await comeBack();
  expect(globalThis.fetch).toHaveBeenCalled();
  expect(ended()).toEqual([PASS]);
});

test('E6: ending an old pass doesn’t disturb the next person', async () => {
  await signedOutOffline();
  let answer = (_: { status: number }) => {};
  const server = serve({ 'POST /api/app/enter': { body: { pass: 'pms_next' } }, 'POST /api/app/leave': () => new Promise((done) => { answer = done; }) });
  await comeBack();
  await act(() => session().enter('sam@shop.example', '123456'));
  await api.get('/api/account');
  expect(server.to('GET /api/account').at(-1)!.pass).toBe('Bearer pms_next');
  expect(ended()).toEqual([PASS]);
  await act(async () => answer({ status: 401 }));
  await waitFor(() => expect(ended()).toEqual([]));
  expect(session().state).toBe('in');
  expect(keychain.get('pass')?.value).toBe('pms_next');
});

test('E6: the newest 5 passes wait', async () => {
  await newPhone();
  await open();
  await at('/welcome');
  for (const n of [1, 2, 3, 4, 5, 6]) {
    serve({ 'POST /api/app/enter': { body: { pass: `pms_${n}` } }, 'POST /api/app/leave': noSignal });
    await act(() => session().enter(EMAIL, '123456'));
    await act(() => session().leave());
  }
  expect(ended()).toEqual(['pms_2', 'pms_3', 'pms_4', 'pms_5', 'pms_6']);
  const server = serve();
  await act(async () => signal(true));
  await waitFor(() => expect(ended()).toEqual([]));
  expect(server.to('POST /api/app/leave')).toHaveLength(5);
});

test('E6: a new install clears the passes that were waiting, without sending them', async () => {
  keychain.set('ended', { value: JSON.stringify(['pms_old']), options: undefined });
  const server = serve();
  await open();
  await at('/welcome');
  expect(keychain.size).toBe(0);
  expect(server.asked.some((a) => a.pass)).toBe(false);
});

test('a phone that stopped halfway through signing out finishes it at the next start', async () => {
  await signedInPhone();
  await AsyncStorage.setItem('installed', 'forgetting');
  const server = serve();
  await open();
  await at('/welcome');
  await waitFor(() => expect(keychain.size).toBe(0));
  expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual([`Bearer ${PASS}`]);
});

test('a pass the phone couldn’t remove is removed at the next start', async () => {
  await signedInPhone();
  serve();
  await open();
  await at('/');
  jest.mocked(SecureStore.deleteItemAsync).mockRejectedValueOnce(new Error('no'));
  await act(() => session().leave());
  expect(keychain.size).toBe(1);
  await screen.unmount();
  await open();
  await at('/welcome');
  await waitFor(() => expect(keychain.size).toBe(0));
});

test('a pass the phone can’t keep is ended, and nobody is half signed in', async () => {
  const server = serve();
  await toCode();
  jest.mocked(SecureStore.setItemAsync).mockRejectedValueOnce(new Error(`no room for ${PASS}`));
  await typeCode('123456');
  const said = await screen.findByRole('alert');
  expect(said).toHaveTextContent('Your iPhone couldn’t keep you signed in. Ask for a new code and try again.');
  expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual([`Bearer ${PASS}`]);
  expect(screen).toHavePathname('/code');
});

test('E9: an old app says to update', async () => {
  await signedInPhone();
  serve({ 'GET /api/app/about': { body: { oldest: '1.10.0' } } });
  await open();
  await at('/update');
  expect(screen.getByRole('heading', { name: 'Please update' })).toBeOnTheScreen();
  expect(router.canGoBack()).toBe(false);
});

test('a link can’t open the tabs for someone who isn’t signed in', async () => {
  serve();
  await open('/account');
  await at('/welcome');
});

test('Terms and Privacy open in a browser inside the app', async () => {
  serve();
  await open();
  await at('/welcome');
  await userEvent.press(screen.getByRole('link', { name: 'Terms' }));
  await userEvent.press(screen.getByRole('link', { name: 'Privacy Policy' }));
  expect(jest.mocked(WebBrowser.openBrowserAsync).mock.calls).toEqual([['https://punchymango.com/terms?app'], ['https://punchymango.com/privacy?app']]);
});

// Every sign-in waits until the test answers it.
const slowSignIns = () => {
  const answer: Record<string, (pass: string) => Promise<void>> = {};
  const server = serve({
    'POST /api/app/enter': ({ email }) => new Promise((done) => {
      answer[email] = (pass) => act(async () => { done({ body: { pass } }); });
    }),
  });
  return { answer, server };
};
const SAM = 'sam@shop.example';

test('a sign-in answer that comes after someone else signed in changes nothing for them', async () => {
  const { answer, server } = slowSignIns();
  await open();
  await at('/welcome');
  const late = session().enter(EMAIL, '111111');
  const next = session().enter(SAM, '222222');
  await answer[SAM]('pms_sam');
  await next;
  await AsyncStorage.setItem('draft:new', 'sam’s message');
  await answer[EMAIL]('pms_maya');
  await late;
  await waitFor(() => expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual(['Bearer pms_maya']));
  await waitFor(() => expect(ended()).toEqual([]));
  expect(session().state).toBe('in');
  expect(keychain.get('pass')?.value).toBe('pms_sam');
  expect(await AsyncStorage.getItem('owner')).toBe(SAM);
  expect(await AsyncStorage.getItem('draft:new')).toBe('sam’s message');
  await api.get('/api/account');
  expect(server.to('GET /api/account').at(-1)!.pass).toBe('Bearer pms_sam');
});

test('a sign-in answer that comes after signing out signs nobody in', async () => {
  const { answer, server } = slowSignIns();
  await open();
  await at('/welcome');
  const late = session().enter(EMAIL, '111111');
  const next = session().enter(SAM, '222222');
  await answer[SAM]('pms_sam');
  await next;
  await act(() => session().leave());
  await answer[EMAIL]('pms_maya');
  await late;
  await waitFor(() => expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual(['Bearer pms_sam', 'Bearer pms_maya']));
  await waitFor(() => expect(keychain.size).toBe(0));
  expect(session().state).toBe('out');
  expect(await AsyncStorage.getAllKeys()).toEqual(['installed']);
});

test('leaving the code page stops a sign-in that’s still going', async () => {
  const { answer, server } = slowSignIns();
  await toCode();
  await typeCode('123456');
  await act(() => router.back());
  await at('/email');
  await answer[EMAIL]('pms_maya');
  await waitFor(() => expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual(['Bearer pms_maya']));
  await waitFor(() => expect(keychain.size).toBe(0));
  expect(screen).toHavePathname('/email');
});

test('signing out while the phone is still saving the pass leaves nothing behind', async () => {
  const server = serve();
  await open();
  await at('/welcome');
  let saved = () => {};
  jest.mocked(SecureStore.setItemAsync).mockImplementationOnce((key, value, options) => new Promise((done) => {
    saved = () => { keychain.set(key, { value, options }); done(); };
  }));
  const entering = session().enter(EMAIL, '123456');
  await waitFor(() => expect(SecureStore.setItemAsync).toHaveBeenLastCalledWith('pass', PASS, expect.anything()));
  const leaving = session().leave();
  await act(async () => { saved(); await Promise.all([entering, leaving]); });
  await waitFor(() => expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual([`Bearer ${PASS}`]));
  await waitFor(() => expect(keychain.size).toBe(0));
  expect(session().state).toBe('out');
  expect(await AsyncStorage.getAllKeys()).toEqual(['installed']);
});

test('a pass that couldn’t be read at the start is read when the app comes back', async () => {
  await signedInPhone();
  serve();
  jest.mocked(SecureStore.getItemAsync).mockRejectedValueOnce(new Error('locked'));
  await open();
  await at('/welcome');
  await comeBack();
  await at('/');
});

test('a pass that couldn’t be read is ended when someone signs in first', async () => {
  await signedInPhone();
  const server = serve({ 'POST /api/app/enter': { body: { pass: 'pms_new' } } });
  jest.mocked(SecureStore.getItemAsync).mockRejectedValueOnce(new Error('locked'));
  await open();
  await at('/welcome');
  await act(() => session().enter(EMAIL, '123456'));
  await waitFor(() => expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual([`Bearer ${PASS}`]));
  await comeBack();
  expect(keychain.get('pass')?.value).toBe('pms_new');
  expect(session().state).toBe('in');
});

test('nobody signs in while the last person’s things can’t be cleared', async () => {
  await newPhone();
  await AsyncStorage.multiSet([['installed', '1'], ['owner', SAM], ['draft:new', 'sam’s message']]);
  const server = serve();
  await toCode();
  const remove = jest.mocked(AsyncStorage.multiRemove);
  const works = remove.getMockImplementation()!;
  remove.mockRejectedValue(new Error('disk'));
  try {
    await typeCode('123456');
    expect(await screen.findByRole('alert')).toHaveTextContent('Your iPhone couldn’t keep you signed in. Ask for a new code and try again.');
  } finally {
    remove.mockImplementation(works);
  }
  await waitFor(() => expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual([`Bearer ${PASS}`]));
  await waitFor(() => expect(keychain.size).toBe(0));
  expect(session().state).toBe('out');
  // The next try clears them first.
  await act(() => session().enter(EMAIL, '123456'));
  expect(session().state).toBe('in');
  expect(await AsyncStorage.getItem('draft:new')).toBeNull();
});

test.each([
  ['a pass that ended keeps the draft', async () => { await api.get('/api/gone').catch(() => {}); }, 'half a mess'],
  ['signing out removes it', () => session().leave(), null],
])('stopped halfway through forgetting: %s', async (_, happens, draft) => {
  await signedInPhone();
  serve({ 'GET /api/gone': { status: 401 } });
  await open();
  await at('/');
  await AsyncStorage.setItem('draft:new', 'half a mess');
  // The phone can't finish, which looks the same as the app being stopped.
  jest.mocked(AsyncStorage.multiRemove).mockRejectedValueOnce(new Error('stopped'));
  await act(async () => { await happens(); });
  await at('/welcome');
  expect(await AsyncStorage.getItem('draft:new')).toBe('half a mess');
  await screen.unmount();
  await open();
  await at('/welcome');
  expect(await AsyncStorage.getItem('draft:new')).toBe(draft);
});

test('the same problem twice is read out twice', async () => {
  serve({ 'POST /api/app/enter': noSignal });
  await toCode();
  const read = jest.mocked(AccessibilityInfo.announceForAccessibility).mockClear();
  await userEvent.press(button('Sign in'));
  await userEvent.press(button('Sign in'));
  expect(read.mock.calls).toEqual([['Type all 6 numbers.'], ['Type all 6 numbers.']]);
  await typeCode('123456');
  await userEvent.press(button('Sign in'));
  expect(read.mock.calls.slice(2)).toEqual([['No connection. Try again.'], ['No connection. Try again.']]);
});

test.each([EMAIL, SAM])('the pass from last time wins from a sign-in that’s still going, for %s', async (email) => {
  await signedInPhone();
  await AsyncStorage.setItem('draft:new', 'maya’s message');
  const { answer, server } = slowSignIns();
  jest.mocked(SecureStore.getItemAsync).mockRejectedValueOnce(new Error('locked'));
  await toCode(email);
  await typeCode('123456');
  // The app comes back at the moment the answer arrives.
  await act(async () => { comeBackNow(); await answer[email]('pms_new'); });
  await at('/');
  await waitFor(() => expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual(['Bearer pms_new']));
  await waitFor(() => expect(ended()).toEqual([]));
  expect(session().state).toBe('in');
  expect(keychain.get('pass')?.value).toBe(PASS);
  expect(await AsyncStorage.getItem('owner')).toBe(EMAIL);
  expect(await AsyncStorage.getItem('draft:new')).toBe('maya’s message');
});

// What's on the phone after each thing that's written to it, as if the app stopped right there.
type Stop = { secure: [string, { value: string; options: unknown }][]; normal: [string, string][] };
async function watchWrites(work: () => Promise<void>, onWrite: (count: number) => void) {
  const stops: Stop[] = [];
  const normal = new Map(await AsyncStorage.multiGet(await AsyncStorage.getAllKeys()) as [string, string][]);
  const wrote = () => {
    stops.push({ secure: [...keychain], normal: [...normal] });
    onWrite(stops.length);
  };
  const watched: [jest.Mock, (...given: any[]) => void][] = [
    [jest.mocked(SecureStore.setItemAsync), () => {}],
    [jest.mocked(SecureStore.deleteItemAsync), () => {}],
    [jest.mocked(AsyncStorage.multiSet), (pairs: [string, string][]) => pairs.forEach(([key, value]) => normal.set(key, value))],
    [jest.mocked(AsyncStorage.multiRemove), (keys: string[]) => keys.forEach((key) => normal.delete(key))],
  ];
  const before = watched.map(([write]) => write.getMockImplementation()!);
  watched.forEach(([write, note], i) => write.mockImplementation(async (...given) => {
    const said = await before[i](...given);
    note(...given);
    wrote();
    return said;
  }));
  try {
    await work();
  } finally {
    watched.forEach(([write], i) => write.mockImplementation(before[i]));
  }
  return stops;
}

test.each([EMAIL, SAM])('wherever signing in as %s stops, nobody is signed in by a sign-in they left', async (email) => {
  let writes = 1;
  const ends = new Set<string>();
  // Leaves the code page after each write in turn, and the last time not at all.
  for (let leftAt = 1; leftAt <= writes + 1; leftAt++) {
    await newPhone();
    await AsyncStorage.multiSet([['installed', '1'], ['owner', EMAIL], ['draft:new', 'maya’s message']]);
    serve({ 'POST /api/app/enter': { body: { pass: 'pms_new' } }, 'POST /api/app/leave': noSignal });
    await open();
    await at('/welcome');
    const stops = await watchWrites(
      () => act(() => session().enter(email, '123456')),
      (count) => { if (count === leftAt && session().state === 'out') session().stopEntering(); },
    );
    writes = Math.max(writes, stops.length);
    const end = session().state;
    ends.add(end);
    await act(() => jest.advanceTimersByTimeAsync(1000));
    await screen.unmount();

    for (const { secure, normal } of stops) {
      await newPhone();
      secure.forEach(([key, kept]) => keychain.set(key, kept));
      await AsyncStorage.multiSet(normal);
      const signedIn = await openPhone();
      if (signedIn) {
        expect([end, signedIn, await AsyncStorage.getItem('owner')]).toEqual(['in', 'pms_new', email]);
      } else {
        expect(keychain.has('pass')).toBe(false);
        expect(ended()).toEqual(secure.length ? ['pms_new'] : []);
      }
    }
  }
  expect([...ends].sort()).toEqual(['in', 'out']);
});

test('a new person’s drafts stay when the phone couldn’t note down that they’re in', async () => {
  await AsyncStorage.multiSet([['installed', '1'], ['owner', SAM], ['draft:new', 'sam’s message']]);
  serve({ 'POST /api/app/leave': noSignal });
  await open();
  await at('/welcome');
  const set = jest.mocked(AsyncStorage.setItem);
  const works = set.getMockImplementation()!;
  set.mockImplementation(async (key, value) => {
    if (key === 'installed' && value === '1') throw new Error('disk');
    return works(key, value);
  });
  try {
    await act(() => session().enter(EMAIL, '123456'));
  } finally {
    set.mockImplementation(works);
  }
  expect(session().state).toBe('in');
  expect(await AsyncStorage.getItem('draft:new')).toBeNull();
  await AsyncStorage.setItem('draft:new', 'maya’s message');
  expect(await openPhone()).toBeNull();
  expect(ended()).toEqual([PASS]);
  expect(await AsyncStorage.getItem('draft:new')).toBe('maya’s message');
});

test('a problem isn’t read out after its page is gone', async () => {
  let fail = () => {};
  serve({ 'POST /api/app/enter': () => new Promise((_, no) => { fail = () => no(new TypeError('Network request failed')); }) });
  await toCode();
  await typeCode('123456');
  await act(() => router.back());
  await at('/email');
  const read = jest.mocked(AccessibilityInfo.announceForAccessibility).mockClear();
  await act(async () => fail());
  expect(read).not.toHaveBeenCalled();
});
