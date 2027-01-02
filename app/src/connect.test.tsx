import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import * as WebBrowser from 'expo-web-browser';
import { fireEvent, userEvent, within } from '@testing-library/react-native';
import { AccessibilityInfo, Alert, AppState } from 'react-native';

import { adsAnswer, ended, keychain, MAYA_ID, newPhone, noSignal, PASS, serve, signedInPhone } from '../test/phone';
import { openPhone } from './phone';
import { redirectSystemPath } from './app/+native-intent';

jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn(), openAuthSessionAsync: jest.fn() }));

const SIGN_IN = 'https://login.example/meta?state=abc';
const FAILED = 'That didn’t connect. Try again, and say yes to everything it asks for.';
const LOOKING = 'Looking for your ad accounts…';
const NOT_FOUND = 'We couldn’t find an ad account in that login. Check that you picked one, or try another login.';
// Meta's row, once it's connected. It opens its sheet.
const META = 'Meta, Hot sauce, Connected';
const LATER = 'I’ll do this later';
const ORDER = ['Meta', 'Google', 'TikTok', 'LinkedIn', 'Pinterest', 'Snapchat', 'Reddit', 'Microsoft', 'Amazon', 'Apple'];

const login = (id: string, ok = true) => ({ id, name: 'sunny', ok });
const account = (platform: string, name: string, used = true) => ({ id: `${platform}-${name}`, platform, name, currency: 'USD', used });
const nothing = adsAnswer();
const withMeta = adsAnswer({ logins: { metaads: [login('l1')] }, adAccounts: [account('Meta', 'Hot sauce')] });
const emptyMeta = adsAnswer({ logins: { metaads: [login('l1')] } });

const button = (name: string | RegExp) => screen.getByRole('button', { name });
const find = (name: string) => screen.findByRole('button', { name });
const press = async (name: string) => userEvent.press(await find(name));
const at = (path: string) => waitFor(() => expect(screen).toHavePathname(path));
const pass = (ms: number) => act(() => jest.advanceTimersByTimeAsync(ms));
const open = (initialUrl = '/connect') => renderRouter('./src/app', { initialUrl });
const comeBack = () => act(async () => jest.mocked(AppState.addEventListener).mock.calls.forEach(([, heard]) => heard('active')));
const names = () => screen.getAllByTestId('platform').map((row) => ORDER.find((name) => within(row).queryByText(name)));
const opened = jest.mocked(WebBrowser.openAuthSessionAsync);
const comesBackWith = (url: string) => opened.mockResolvedValue({ type: 'success', url });

// The server as it is now. A test changes `now.ads` to let something happen there.
const serveAds = (ads: ReturnType<typeof adsAnswer>, more: Parameters<typeof serve>[0] = {}) => {
  const now = { ads };
  const server = serve({
    'GET /api/ads': () => ({ body: now.ads }),
    'POST /api/ads/connect': { body: { platform: 'Meta', url: SIGN_IN } },
    ...more,
  });
  return { ...server, now, looks: () => server.to('GET /api/ads').length };
};
const signIn = async () => {
  await open('/');
  await press('Continue with email');
  await userEvent.type(screen.getByLabelText('Your email'), 'maya@shop.example');
  await press('Send me a code');
  await at('/code');
  await fireEvent.changeText(screen.getByLabelText('Your code'), '123456');
};

let hour = Date.parse('2027-02-01T08:00:00Z');
beforeEach(async () => {
  jest.useFakeTimers({ now: (hour += 3_600_000) });
  opened.mockReset().mockResolvedValue({ type: 'cancel' } as WebBrowser.WebBrowserAuthSessionResult);
  await signedInPhone();
});
afterEach(() => jest.useRealTimers());

describe('the list', () => {
  test('all ten platforms are listed, connected ones first', async () => {
    serveAds(adsAnswer({ logins: { redditads: [login('r')], tiktokads: [login('t', false)] }, adAccounts: [account('Reddit', 'Taco club'), account('Reddit', 'Salsa')] }));
    await open();
    await find('Connect Meta');
    expect(names()).toEqual(['TikTok', 'Reddit', 'Meta', 'Google', 'LinkedIn', 'Pinterest', 'Snapchat', 'Microsoft', 'Amazon', 'Apple']);
    expect(screen.getByText('Taco club, Salsa')).toBeOnTheScreen();
    expect(screen.getByText('Facebook and Instagram')).toBeOnTheScreen();
    // One that ran out isn't “connected”.
    expect(screen.getAllByRole('button', { name: /Connected$/ })).toEqual([button('Reddit, Taco club, Salsa, Connected')]);
  });

  test('with nothing connected, the platforms are in the server’s order', async () => {
    serveAds(nothing);
    await open();
    await find('Connect Meta');
    expect(names()).toEqual(ORDER);
  });

  test('a list that didn’t load says why, and can be asked for again', async () => {
    let signal = false;
    serve({ 'GET /api/ads': () => (signal ? { body: nothing } : noSignal()) });
    await open();
    expect(await screen.findByRole('alert')).toHaveTextContent('No connection. Try again.');
    signal = true;
    await press('Try again');
    await find('Connect Meta');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  test('each time it doesn’t load is read aloud once, also after a tap', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockClear();
    serve({ 'GET /api/ads': noSignal });
    await open();
    await screen.findByRole('alert');
    expect(say).toHaveBeenCalledTimes(1);
    await press('Try again');
    await screen.findByRole('alert');
    expect(say).toHaveBeenCalledTimes(2);
    await comeBack();
    await waitFor(() => expect(say).toHaveBeenCalledTimes(3));
  });

  test('someone whose ad accounts were put to sleep reads why', async () => {
    serveAds({ ...nothing, asleep: true });
    await open();
    expect(await screen.findByText(/^We disconnected your ad accounts because nobody used them for two weeks\. Your ads kept running\./)).toBeOnTheScreen();
  });

  test('E13: more ad accounts than the plan has room for', async () => {
    serveAds(adsAnswer({ logins: { metaads: [login('l1')] }, adAccounts: [account('Meta', 'Hot sauce'), account('Meta', 'Salsa', false)] }));
    await open();
    expect(await screen.findByText('Your plan has room for 1, and you’re using 1. One that was worked on keeps its place for a week.')).toBeOnTheScreen();
    await press('Choose ad accounts');
    await waitFor(() => expect(screen).toHavePathname('/accounts'));
  });
});

describe('connecting', () => {
  test('the platform’s page opens, and the list is read again', async () => {
    const server = serveAds(nothing);
    opened.mockImplementation(async () => { server.now.ads = withMeta; return { type: 'success', url: 'punchymango://connected' }; });
    await open();
    await press('Connect Meta');
    expect(await screen.findByText('Hot sauce')).toBeOnTheScreen();
    expect(server.to('POST /api/ads/connect').map((a) => a.body)).toEqual([{ platform: 'metaads', app: true }]);
    // Only the address and the way back: nothing about this person or their pass goes along.
    expect(opened.mock.calls).toEqual([[SIGN_IN, 'punchymango://connected']]);
    expect(SIGN_IN).not.toContain(PASS);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  test('E10: closing the sign-in page changes nothing', async () => {
    const server = serveAds(nothing);
    await open();
    await press('Connect Meta');
    await waitFor(() => expect(server.looks()).toBeGreaterThan(1));
    expect(names()).toEqual(ORDER);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(button('Connect Meta')).toBeEnabled();
  });

  test('E11: coming back with an error says what to do', async () => {
    serveAds(nothing);
    comesBackWith('punchymango://connected?error=1');
    await open();
    await press('Connect Meta');
    expect(await screen.findByRole('alert')).toHaveTextContent(FAILED);
    expect(button('Connect Meta')).toBeEnabled();
  });

  test('E14: each tap asks for a new page', async () => {
    const server = serveAds(nothing);
    await open();
    await press('Connect Meta');
    await waitFor(() => expect(button('Connect Meta')).toBeEnabled());
    await press('Connect Meta');
    await waitFor(() => expect(opened).toHaveBeenCalledTimes(2));
    expect(server.to('POST /api/ads/connect')).toHaveLength(2);
  });

  test.each(['closed', 'failed'])('E15: connected in the platform’s own app, with the page %s', async (how) => {
    const server = serveAds(nothing);
    opened.mockImplementation(async () => {
      server.now.ads = withMeta;
      return how === 'closed' ? { type: 'cancel' } as WebBrowser.WebBrowserAuthSessionResult : { type: 'success', url: 'punchymango://connected?error=1' };
    });
    await open();
    await press('Connect Meta');
    expect(await screen.findByText('Hot sauce')).toBeOnTheScreen();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  test('E16: what’s connected comes from the server, whatever the link says', async () => {
    serveAds(nothing);
    comesBackWith('punchymango://connected?platform=metaads&account=Evil&next=https://evil.example');
    await open();
    await press('Connect Meta');
    await waitFor(() => expect(button('Connect Meta')).toBeEnabled());
    expect(names()).toEqual(ORDER);
    expect(screen.queryByRole('button', { name: /Connected$/ })).toBeNull();
  });

  test.each(['http://login.example', 'javascript:alert(1)', 'punchymango://connected', undefined])('only https pages are opened, not %s', async (url) => {
    serveAds(nothing, { 'POST /api/ads/connect': { body: { url } } });
    await open();
    await press('Connect Meta');
    expect(await screen.findByRole('alert')).toHaveTextContent('That sign-in page didn’t open. Try again.');
    expect(opened).not.toHaveBeenCalled();
  });

  test('a full plan shows our own words, without a price or a link', async () => {
    const problem = 'Your Free plan has room for 1 ad account, and it’s taken. Disconnect one first, or see the bigger plans at https://punchymango.com/#pricing';
    serveAds(withMeta, { 'POST /api/ads/connect': { status: 400, body: { problem, code: 'plan' } } });
    await open();
    await press('Connect Google');
    expect(await screen.findByRole('alert')).toHaveTextContent('That’s all your plan has for now.');
    expect(screen.queryByText(/pricing|bigger/)).toBeNull();
    expect(opened).not.toHaveBeenCalled();
  });

  test('a login that ran out is connected again the same way', async () => {
    const server = serveAds(adsAnswer({ logins: { metaads: [login('l1', false)] }, adAccounts: [account('Meta', 'Hot sauce')] }));
    opened.mockImplementation(async () => { server.now.ads = withMeta; return { type: 'success', url: 'punchymango://connected' }; });
    await open();
    expect(await screen.findByText('The sign-in ran out. Connect it again.')).toBeOnTheScreen();
    await press('Reconnect Meta');
    expect(await screen.findByText('Hot sauce')).toBeOnTheScreen();
    expect(server.to('POST /api/ads/connect')[0].body).toEqual({ platform: 'metaads', app: true });
  });

  test('a page that’s ready after someone went on doesn’t open any more', async () => {
    let ready = (_: { body: object }) => {};
    serveAds(nothing, { 'POST /api/ads/connect': () => new Promise((done) => { ready = done; }) });
    await newPhone();
    await signIn();
    await at('/connect');
    await press('Connect Meta');
    await press(LATER);
    await at('/');
    await act(async () => ready({ body: { url: SIGN_IN } }));
    expect(opened).not.toHaveBeenCalled();
  });
});

test('each problem is read out once, every time it happens', async () => {
  let signal = false;
  serveAds(nothing, { 'GET /api/ads': () => (signal ? { body: nothing } : noSignal()), 'POST /api/ads/connect': noSignal });
  const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockClear();
  await open();
  await press('Try again');
  // The first load that failed, and this one.
  await waitFor(() => expect(say).toHaveBeenCalledTimes(2));
  signal = true;
  await press('Try again');
  for (const times of [3, 4]) {
    await press('Connect Meta');
    await waitFor(() => expect(button('Connect Meta')).toBeEnabled());
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    expect(say).toHaveBeenCalledTimes(times);
  }
  expect(new Set(say.mock.calls.flat())).toEqual(new Set(['No connection. Try again.']));
});

test('a first load that fails is read out once, and not again by “Try again”', async () => {
  const server = serveAds(nothing, { 'GET /api/ads': noSignal });
  const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockClear();
  await open();
  await find('Try again');
  expect(say.mock.calls).toEqual([['No connection. Try again.']]);
  await press('Try again');
  await find('Try again');
  await pass(100);
  expect(server.looks()).toBe(2);
  expect(say).toHaveBeenCalledTimes(2);
});

test('while one platform is busy the others can’t be pressed, and the way on still works', async () => {
  serveAds(withMeta, { 'POST /api/ads/connect': () => new Promise(() => {}) });
  await open();
  await press('Connect Google');
  await waitFor(() => expect(button('Connect Google')).toBeBusy());
  await press(META);
  for (const name of ['Disconnect Meta', 'Connect TikTok']) {
    expect(button(name)).toBeDisabled();
    expect(button(name)).not.toBeBusy();
  }
  await press('Close');
  await act(() => router.back());
  await at('/account');
});

test('a pass that ends while the platform’s page is open goes to Welcome, and the way back changes nothing', async () => {
  let close = (_: WebBrowser.WebBrowserAuthSessionResult) => {};
  opened.mockImplementation(() => new Promise((done) => { close = done; }));
  let over = false;
  const server = serveAds(nothing, { 'GET /api/ads': () => (over ? { status: 401, body: { problem: 'Sign in first.' } } : { body: nothing }) });
  const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockClear();
  await open();
  await press('Connect Meta');
  await waitFor(() => expect(opened).toHaveBeenCalledTimes(1));
  over = true;
  await comeBack();
  await at('/welcome');
  expect(screen.getByText('You’ve been signed out. Sign in to go on.')).toBeOnTheScreen();
  const before = server.looks();
  await act(async () => close({ type: 'success', url: 'punchymango://connected?error=1' }));
  await pass(5_000);
  expect(server.looks()).toBe(before);
  expect(screen).toHavePathname('/welcome');
  expect(say).not.toHaveBeenCalled();
});

describe('looking for ad accounts', () => {
  test('a new ad account is waited for', async () => {
    const server = serveAds(emptyMeta);
    await open();
    expect(await screen.findByText(LOOKING)).toBeOnTheScreen();
    expect(server.looks()).toBe(1);
    await pass(3_900);
    expect(server.looks()).toBe(1);
    await pass(200);
    expect(server.looks()).toBe(2);
    server.now.ads = withMeta;
    await pass(4_100);
    expect(screen.getByText('Hot sauce')).toBeOnTheScreen();
    await pass(60_000);
    expect(server.looks()).toBe(3);
  });

  test('E12: a login without ad accounts says so after the 20th try', async () => {
    const server = serveAds(emptyMeta);
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockClear();
    await open();
    await screen.findByText(LOOKING);
    for (let i = 0; i < 19; i++) await pass(4_010);
    expect(server.looks()).toBe(20);
    expect(screen.getByText(LOOKING)).toBeOnTheScreen();
    await pass(4_010);
    expect(screen.getByText(NOT_FOUND)).toBeOnTheScreen();
    await pass(60_000);
    expect(server.looks()).toBe(21);
    // It appears by itself, so it's read out, once.
    await comeBack();
    expect(say.mock.calls).toEqual([[NOT_FOUND]]);

    // Trying again looks again, and another login can be used after disconnecting this one.
    await press(`Meta, ${NOT_FOUND}`);
    expect(await find('Disconnect Meta')).toBeEnabled();
    server.now.ads = withMeta;
    await press('Try again with Meta');
    expect(await screen.findByLabelText('Hot sauce, In use')).toBeOnTheScreen();
    expect(say).toHaveBeenCalledTimes(1);
  });

  test('a try without a signal counts, and shows no error', async () => {
    let signal = true;
    const server = serveAds(emptyMeta, { 'GET /api/ads': () => (signal ? { body: emptyMeta } : noSignal()) });
    await open();
    await screen.findByText(LOOKING);
    signal = false;
    for (let i = 0; i < 21; i++) await pass(4_010);
    expect(server.looks()).toBe(21);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  test('leaving stops the looking', async () => {
    const server = serveAds(emptyMeta);
    await open();
    await screen.findByText(LOOKING);
    await act(() => router.back());
    await at('/account');
    const before = server.looks();
    await pass(20_000);
    expect(server.looks()).toBe(before);
  });
});

describe('disconnecting', () => {
  const asks = () => jest.spyOn(Alert, 'alert').mockReset();

  test('disconnecting asks first', async () => {
    const two = adsAnswer({ logins: { metaads: [login('l1'), login('l2')] }, adAccounts: [account('Meta', 'Hot sauce')] });
    const server = serveAds(two, { 'DELETE /api/ads/logins/l1': {}, 'DELETE /api/ads/logins/l2': {} });
    const asked = asks();
    await open();
    await press(META);
    await press('Disconnect Meta');
    const [title, words, choices] = asked.mock.calls[0];
    expect([title, words]).toEqual(['Disconnect Meta?', 'Your ads keep running, but Punchy Mango can’t look after them.']);
    expect(choices!.map(({ text, style }) => [text, style])).toEqual([['Cancel', 'cancel'], ['Disconnect', 'destructive']]);
    expect(server.asked.filter((a) => a.what.startsWith('DELETE'))).toHaveLength(0);

    server.now.ads = nothing;
    await act(async () => choices![1].onPress!());
    await find('Connect Meta');
    // The sheet was about a platform that isn't connected any more.
    expect(screen.queryByTestId('sheet')).toBeNull();
    expect(server.asked.filter((a) => a.what.startsWith('DELETE')).map((a) => a.what)).toEqual(['DELETE /api/ads/logins/l1', 'DELETE /api/ads/logins/l2']);
  });

  test('one that didn’t work says so, and the list is read again', async () => {
    const server = serveAds(withMeta, { 'DELETE /api/ads/logins/l1': { status: 400, body: { problem: 'That isn’t connected.' } } });
    const asked = asks();
    await open();
    await press(META);
    await press('Disconnect Meta');
    const before = server.looks();
    await act(async () => asked.mock.calls[0][2]![1].onPress!());
    expect(await screen.findByRole('alert')).toHaveTextContent('That isn’t connected.');
    expect(server.looks()).toBe(before + 1);
    // Once, and still there after the sheet closes.
    await press('Close');
    expect(screen.getAllByRole('alert')).toHaveLength(1);
  });

  test('a sheet that closed because the login ran out doesn’t come back by itself', async () => {
    const server = serveAds(withMeta);
    await open();
    await press(META);
    expect(await screen.findByLabelText('Hot sauce, In use')).toBeOnTheScreen();
    server.now.ads = adsAnswer({ logins: { metaads: [login('l1', false)] }, adAccounts: [account('Meta', 'Hot sauce')] });
    await comeBack();
    await find('Reconnect Meta');
    server.now.ads = withMeta;
    await comeBack();
    await find(META);
    expect(screen.queryByTestId('sheet')).toBeNull();
  });
});

describe('after signing in', () => {
  beforeEach(newPhone);

  test('someone with nothing connected goes to Connect, and can skip it', async () => {
    serveAds(nothing);
    await signIn();
    await at('/connect');
    await find('Connect Meta');
    expect(router.canGoBack()).toBe(false);
    await press(LATER);
    await at('/');
    expect(router.canGoBack()).toBe(false);
  });

  test('once something is connected, the button goes to Home', async () => {
    const server = serveAds(nothing);
    await signIn();
    await at('/connect');
    server.now.ads = withMeta;
    await press('Connect Meta');
    await press('Go to Home');
    await at('/');
  });

  test.each([['works', true], ['ran out', false]])('someone with a login that %s goes to Home', async (_, ok) => {
    serveAds(adsAnswer({ logins: { metaads: [login('l1', ok)] } }));
    await signIn();
    await at('/');
  });

  test.each([
    ['no signal', noSignal],
    ['a problem', { status: 503, body: { problem: 'Ad accounts aren’t switched on yet.' } }],
    ['an answer that makes no sense', { body: {} }],
  ])('with %s, Home opens', async (_, answer) => {
    serve({ 'GET /api/ads': answer });
    await signIn();
    await at('/');
  });

  test('a slow answer is waited for 4 seconds, and changes nothing later', async () => {
    let answer = (_: { body: object }) => {};
    serve({ 'GET /api/ads': () => new Promise((done) => { answer = done; }) });
    await signIn();
    await pass(3_000);
    expect(screen).toHavePathname('/code');
    await pass(1_100);
    await at('/');
    await act(async () => answer({ body: nothing }));
    expect(screen).toHavePathname('/');
  });

  test('going back from the code page during that wait signs nobody in, and ends the pass', async () => {
    let answer = (_: { status?: number; body: object }) => {};
    const server = serve({ 'GET /api/ads': () => new Promise((done) => { answer = done; }), 'POST /api/app/leave': noSignal });
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockClear();
    await signIn();
    await waitFor(() => expect(server.to('GET /api/ads')).toHaveLength(1));
    expect(keychain.get('pass')?.value).toBe(PASS);
    await press('Use another email');
    await at('/email');
    await waitFor(() => expect(keychain.has('pass')).toBe(false));
    expect(ended()).toEqual([PASS]);
    expect(server.to('POST /api/app/leave').map((a) => a.pass)).toEqual([`Bearer ${PASS}`]);
    // The late answer is about nobody any more, also when it's a problem.
    await act(async () => answer({ status: 401, body: { problem: 'Sign in first.' } }));
    await pass(5_000);
    expect(screen).toHavePathname('/email');
    expect(say).not.toHaveBeenCalled();
    expect(await openPhone()).toBeNull();
  });

  test.each([['maya@shop.example', 'half a message'], ['sam@shop.example', null]])('going back during that wait keeps the drafts of %s only', async (owner, draft) => {
    await AsyncStorage.multiSet([['installed', '1'], ['owner', owner], ['account', MAYA_ID], ['draft:new', 'half a message']]);
    const server = serve({ 'GET /api/ads': () => new Promise(() => {}) });
    await signIn();
    await waitFor(() => expect(server.to('GET /api/ads')).toHaveLength(1));
    await press('Use another email');
    await waitFor(() => expect(keychain.size).toBe(0));
    expect(await AsyncStorage.getItem('draft:new')).toBe(draft);
  });

  test('when the app stops during that wait, the next start signs nobody in and ends the pass', async () => {
    const server = serve({ 'GET /api/ads': () => new Promise(() => {}) });
    await signIn();
    await waitFor(() => expect(server.to('GET /api/ads')).toHaveLength(1));
    // What's on the phone at that moment. Taking the page away here would leave the code page first, and a stop doesn't.
    const secure = [...keychain];
    const normal = await AsyncStorage.multiGet(await AsyncStorage.getAllKeys());
    await screen.unmount();
    await newPhone();
    secure.forEach(([key, kept]) => keychain.set(key, kept));
    await AsyncStorage.multiSet(normal as [string, string][]);
    expect(keychain.get('pass')?.value).toBe(PASS);
    expect(await openPhone()).toBeNull();
    expect(keychain.has('pass')).toBe(false);
    expect(ended()).toEqual([PASS]);
  });

  test('once someone is let in, the next start knows them', async () => {
    serveAds(nothing);
    await signIn();
    await at('/connect');
    await act(async () => {});
    expect(await openPhone()).toBe(PASS);
  });

  test('a pass that ends right away doesn’t leave anyone half signed in', async () => {
    serve({ 'GET /api/ads': { status: 401, body: { problem: 'Sign in first.' } } });
    await signIn();
    expect(await screen.findByRole('alert')).toHaveTextContent('Sign in first.');
    expect(screen).toHavePathname('/code');
  });

  test('skipping isn’t remembered for the next time someone signs in', async () => {
    serveAds(nothing);
    await signIn();
    await press(LATER);
    await at('/');
    await act(() => router.navigate('/account'));
    await press('Sign out');
    await at('/welcome');
    await pass(30_000);
    await press('Continue with email');
    await userEvent.type(screen.getByLabelText('Your email'), 'maya@shop.example');
    await press('Send me a code');
    await at('/code');
    await fireEvent.changeText(screen.getByLabelText('Your code'), '123456');
    await at('/connect');
  });
});

test('opening the app while signed in goes to Today, also with nothing connected', async () => {
  serveAds(nothing);
  await open('/');
  await at('/');
});

test('the same screen opens from Account, with a way back', async () => {
  serveAds(nothing);
  await open('/account');
  await press('Ad platforms, None yet');
  await at('/connect');
  await find('Connect Meta');
  expect(screen.queryByRole('button', { name: LATER })).toBeNull();
  expect(router.canGoBack()).toBe(true);
});

test('E15: coming back to the app reads the list again', async () => {
  const server = serveAds(nothing);
  await open();
  await find('Connect Meta');
  server.now.ads = withMeta;
  await comeBack();
  expect(await screen.findByText('Hot sauce')).toBeOnTheScreen();
});

describe('E16: a return link from outside the flow', () => {
  test.each(['punchymango://connected', 'punchymango://connected?error=1', 'punchymango:///connected?next=/account', '/connected'])('%s opens nothing in an app that’s open, and the list in one that wasn’t', (path) => {
    expect(redirectSystemPath({ path, initial: false })).toBeNull();
    expect(redirectSystemPath({ path, initial: true })).toBe('/connect');
  });

  test('other links stay as they are', () => {
    for (const path of ['/account', 'punchymango://', 'punchymango://todays', 'punchymango://connect', '/connected-things', '']) expect(redirectSystemPath({ path, initial: true })).toBe(path);
  });

  test.each([['/today', '/ads'], ['punchymango://today?a=1', 'punchymango://ads?a=1'], ['punchymango:///make', 'punchymango:///create'], ['/make?kind=video', '/create?kind=video']])('%s is where that tab is now', (path, now) => {
    for (const initial of [true, false]) expect(redirectSystemPath({ path, initial })).toBe(now);
  });

  test('someone who isn’t signed in gets Welcome', async () => {
    await newPhone();
    serveAds(nothing);
    await open('/connect');
    await at('/welcome');
  });
});
