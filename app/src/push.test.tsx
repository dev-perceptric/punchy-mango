import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { router } from 'expo-router';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import * as WebBrowser from 'expo-web-browser';
import { Alert, AppState, Linking } from 'react-native';

import { adsAnswer, change, keychain, newPhone, notifications, noSignal, PASS, serve, signal, signedInPhone, type Answer } from '../test/phone';
import { api } from './api';

jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(async () => {}), notificationAsync: jest.fn(async () => {}), ImpactFeedbackStyle: { Light: 'light' }, NotificationFeedbackType: { Error: 'error' } }));
jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn(async () => ({ type: 'opened' })), openAuthSessionAsync: jest.fn() }));
const mockProject: { id: string | undefined } = { id: 'project-1' };
jest.mock('./server', () => Object.defineProperty({ ...jest.requireActual('./server') }, 'PROJECT_ID', { get: () => mockProject.id }));

const ASK = 'Want to hear about your ads?';
const OURS = 'ExponentPushToken[maya-phone]';
const { phone } = notifications;
const button = (name: string | RegExp) => screen.getByRole('button', { name });
const press = async (name: string | RegExp) => userEvent.press(await screen.findByRole('button', { name }));
// Home shows some of the same, so the last one counts: the page on top of it.
const text = async (words: string | RegExp) => (await screen.findAllByText(words)).at(-1)!;
const at = (path: string) => waitFor(() => expect(screen).toHavePathname(path));
const pass = (ms: number) => act(() => jest.advanceTimersByTimeAsync(ms));
const open = (initialUrl = '/ads') => renderRouter('./src/app', { initialUrl });
const always = [...jest.mocked(AppState.addEventListener).mock.calls];
const becomes = (state: 'active' | 'background') => act(async () => [...always, ...jest.mocked(AppState.addEventListener).mock.calls].forEach(([, heard]) => heard(state)));
const kept = (name: string) => AsyncStorage.getItem(name);
const meta = (adAccounts: ReturnType<typeof adsAnswer>['adAccounts'] = []) => adsAnswer({ logins: { metaads: [{ id: 'l1', name: 'sunny', ok: true }] }, adAccounts });
const withMeta = meta([{ id: 'a1', platform: 'Meta', name: 'Hot sauce', used: true }]);
const signIn = async (email = 'maya@shop.example') => {
  await at('/welcome');
  await press('Continue with email');
  await userEvent.type(screen.getByLabelText('Your email'), email);
  await press('Send me a code');
  await at('/code');
  await fireEvent.changeText(screen.getByLabelText('Your code'), '123456');
};
const added = (server: ReturnType<typeof serve>) => server.to('POST /api/devices').map((a) => [a.pass, a.body.token]);
const serveOne = (more: Record<string, Answer> = {}) => {
  const now = { changes: [change('Old banner')] };
  return serve({
    'GET /api/changes': () => ({ body: { changes: now.changes } }),
    'POST /api/ads/approve': ({ ids }) => { now.changes = now.changes.map((one) => (ids.includes(one.id) ? { ...one, status: 'done' } : one)); return { body: { changes: now.changes } }; },
    ...more,
  });
};

let hour = Date.parse('2027-04-01T08:00:00Z');
beforeEach(async () => {
  jest.useFakeTimers({ now: (hour += 3_600_000) });
  mockProject.id = 'project-1';
  jest.mocked(AppState.addEventListener).mockClear();
  await signedInPhone();
});
afterEach(() => jest.useRealTimers());

describe('this phone’s address', () => {
  test('it goes to the server with the pass and the time zone, once for each start', async () => {
    phone.permission = 'granted';
    const server = serve();
    await open();
    await waitFor(() => expect(server.to('POST /api/devices')).toEqual([{ what: 'POST /api/devices', body: { token: OURS, zone: expect.stringMatching(/\w/) }, pass: `Bearer ${PASS}` }]));
    expect(notifications.getExpoPushTokenAsync).toHaveBeenCalledWith({ projectId: 'project-1', devicePushToken: { type: 'ios', data: `apple-${OURS}` } });
    await becomes('background');
    await becomes('active');
    await pass(0);
    expect(server.to('POST /api/devices')).toHaveLength(1);
    // Apple told the app about the address it had just asked for. That's nothing new.
    expect(notifications.getExpoPushTokenAsync).toHaveBeenCalledTimes(1);
  });

  test('another address at Apple with the same one at Expo isn’t sent again', async () => {
    phone.permission = 'granted';
    const server = serve();
    await open();
    await waitFor(() => expect(added(server)).toHaveLength(1));
    await act(async () => notifications.moved('ExponentPushToken[new]'));
    await waitFor(() => expect(added(server)).toHaveLength(2));
    notifications.getExpoPushTokenAsync.mockResolvedValueOnce({ type: 'expo', data: 'ExponentPushToken[new]' });
    await act(async () => notifications.moved('ExponentPushToken[newer]'));
    await pass(1000);
    expect(notifications.getExpoPushTokenAsync).toHaveBeenCalledTimes(3);
    expect(added(server)).toHaveLength(2);
  });

  test('it goes again after every sign-in, with the new pass', async () => {
    phone.permission = 'granted';
    const server = serve();
    await open('/account');
    await waitFor(() => expect(added(server)).toHaveLength(1));
    const next = serve({ 'POST /api/app/enter': { body: { pass: 'pms_sam' } } });
    await press('Sign out');
    await signIn('sam@shop.example');
    await waitFor(() => expect(added(next)).toEqual([['Bearer pms_sam', OURS]]));
  });

  test('without a yes nothing is asked of Expo, and nothing is sent', async () => {
    const server = serve();
    await open();
    await text('$1,132');
    await pass(1000);
    expect(notifications.getExpoPushTokenAsync).not.toHaveBeenCalled();
    expect(notifications.requestPermissionsAsync).not.toHaveBeenCalled();
    expect(server.to('POST /api/devices')).toEqual([]);
  });

  test('a new address goes to the server, and the old one is taken off', async () => {
    phone.permission = 'granted';
    const server = serve();
    await open();
    await waitFor(() => expect(added(server)).toHaveLength(1));
    await act(async () => notifications.moved('ExponentPushToken[new]'));
    await waitFor(() => expect(server.to('DELETE /api/devices').map((a) => a.body)).toEqual([{ token: OURS }]));
    expect(added(server).map(([, token]) => token)).toEqual([OURS, 'ExponentPushToken[new]']);
    expect(notifications.getExpoPushTokenAsync).toHaveBeenLastCalledWith({ projectId: 'project-1', devicePushToken: { type: 'ios', data: 'apple-ExponentPushToken[new]' } });
  });

  test.each([['the signal returns', () => act(async () => signal(true))], ['the app comes back', async () => { await becomes('background'); await becomes('active'); }]])('what didn’t arrive goes again when %s', async (_, happens) => {
    phone.permission = 'granted';
    const lost = serve({ 'POST /api/devices': noSignal });
    await open();
    await waitFor(() => expect(added(lost)).not.toEqual([]));
    const server = serve();
    await happens();
    await waitFor(() => expect(added(server)).toHaveLength(1));
  });

  test('when Apple answers too late, the address still goes to the server', async () => {
    Object.assign(phone, { permission: 'granted', isSlow: true });
    const server = serve();
    await open();
    await waitFor(() => expect(notifications.askApple).toHaveBeenCalled());
    await pass(31_000);
    expect(added(server)).toEqual([]);
    await act(async () => notifications.answers());
    await waitFor(() => expect(added(server)).toEqual([[`Bearer ${PASS}`, OURS]]));
  });

  test('an address the server didn’t get goes again when Apple reports it', async () => {
    phone.permission = 'granted';
    const lost = serve({ 'POST /api/devices': noSignal });
    await open();
    await waitFor(() => expect(added(lost)).not.toEqual([]));
    await pass(1000);
    const server = serve();
    await act(async () => notifications.moved(OURS));
    await waitFor(() => expect(added(server)).toEqual([[`Bearer ${PASS}`, OURS]]));
  });

  test('a new address that Expo couldn’t be asked about is tried again', async () => {
    phone.permission = 'granted';
    const server = serve();
    await open();
    await waitFor(() => expect(added(server)).toHaveLength(1));
    notifications.getExpoPushTokenAsync.mockRejectedValueOnce(new Error('No signal'));
    await act(async () => notifications.moved('ExponentPushToken[new]'));
    await pass(0);
    expect(added(server)).toHaveLength(1);
    await becomes('background');
    await becomes('active');
    await waitFor(() => expect(added(server).map(([, token]) => token)).toEqual([OURS, 'ExponentPushToken[new]']));
  });

  test('someone who signed out while Expo was answering isn’t added', async () => {
    phone.permission = 'granted';
    let answer!: (said: { type: string; data: string }) => void;
    notifications.getExpoPushTokenAsync.mockImplementationOnce(() => new Promise((done) => { answer = done; }));
    const server = serve();
    await open('/account');
    await waitFor(() => expect(answer).toBeDefined());
    await press('Sign out');
    await at('/welcome');
    await act(async () => answer({ type: 'expo', data: OURS }));
    expect(added(server)).toEqual([]);
    expect(await kept('device')).toBeNull();
    await pass(0);
    expect(phone).toMatchObject({ registered: false, auto: false });
  });
});

describe('signing out', () => {
  test('signing out takes this phone off the list', async () => {
    phone.permission = 'granted';
    const wasThere: boolean[] = [];
    const server = serve({ 'POST /api/app/leave': () => { wasThere.push(keychain.has('pass')); return { body: {} }; } });
    await open('/account');
    await waitFor(() => expect(added(server)).toHaveLength(1));
    await press('Sign out');
    await at('/welcome');
    await waitFor(() => expect(server.to('POST /api/app/leave')).toEqual([{ what: 'POST /api/app/leave', body: { device: OURS }, pass: `Bearer ${PASS}` }]));
    // The server is asked before the phone lets go of the pass.
    expect(wasThere).toEqual([true]);
    expect(await AsyncStorage.getAllKeys()).toEqual(['installed']);
    // What was already on the lock screen is theirs, so it goes too.
    expect(notifications.dismissAllNotificationsAsync).toHaveBeenCalled();
  });

  test('it works without a signal', async () => {
    phone.permission = 'granted';
    const server = serve({ 'POST /api/app/leave': noSignal });
    await open('/account');
    await waitFor(() => expect(added(server)).toHaveLength(1));
    await press('Sign out');
    await at('/welcome');
    // The server still has this phone on its list, so the phone itself has to stop listening, also after the next start.
    await waitFor(() => expect(phone).toMatchObject({ registered: false, auto: false }));
  });

  test('a pass that ends stops the notifications on this phone too', async () => {
    phone.permission = 'granted';
    const server = serve({ 'GET /api/gone': { status: 401 } });
    await open();
    await waitFor(() => expect(added(server)).toHaveLength(1));
    expect(phone).toMatchObject({ registered: true, auto: true });
    await act(async () => { await api.get('/api/gone').catch(() => {}); });
    await at('/welcome');
    await waitFor(() => expect(phone).toMatchObject({ registered: false, auto: false }));
  });

  test('stopping them for the last person never undoes the next one’s', async () => {
    phone.permission = 'granted';
    const first = serve();
    await open('/account');
    await waitFor(() => expect(added(first)).toHaveLength(1));
    let stop!: () => void;
    notifications.unregisterForNotificationsAsync.mockImplementationOnce(() => new Promise((done) => { stop = () => { phone.registered = false; done(); }; }));
    const server = serve({ 'POST /api/app/leave': noSignal, 'POST /api/app/enter': { body: { pass: 'pms_sam' } } });
    await press('Sign out');
    await signIn('sam@shop.example');
    await at('/');
    await act(async () => stop());
    await waitFor(() => expect(added(server)).toEqual([['Bearer pms_sam', OURS]]));
    expect(phone).toMatchObject({ registered: true, auto: true });
  });

  const stopped = { registered: false, auto: false };
  test('without an answer from Apple it stops at once, and again when the answer comes late', async () => {
    Object.assign(phone, { permission: 'granted', isSlow: true, auto: true });
    serve({ 'POST /api/app/leave': noSignal });
    await open('/account');
    await waitFor(() => expect(notifications.askApple).toHaveBeenCalled());
    await press('Sign out');
    await at('/welcome');
    expect(notifications.unregisterForNotificationsAsync).toHaveBeenCalled();
    expect(phone).toMatchObject(stopped);
    await pass(120_000);
    await act(async () => notifications.answers());
    await pass(0);
    expect(phone).toMatchObject(stopped);
  });

  test('the next person doesn’t wait for the last one’s answer from Apple', async () => {
    Object.assign(phone, { permission: 'granted', isSlow: true });
    serve({ 'POST /api/app/leave': noSignal });
    await open('/account');
    await waitFor(() => expect(notifications.askApple).toHaveBeenCalledTimes(1));
    await press('Sign out');
    await at('/welcome');
    // The signal is back, but what was asked before is never answered.
    phone.isSlow = false;
    const server = serve({ 'POST /api/app/enter': { body: { pass: 'pms_sam' } } });
    await signIn('sam@shop.example');
    await at('/');
    await waitFor(() => expect(added(server)).toEqual([['Bearer pms_sam', OURS]]));
    await pass(0);
    expect(phone).toMatchObject({ registered: true, auto: true });
  });

  test('when the iPhone’s own part doesn’t answer as expected, the package is asked', async () => {
    await newPhone();
    phone.permission = 'granted';
    const server = serve();
    await open('/');
    await at('/welcome');
    notifications.askApple.mockRejectedValueOnce(new Error('Changed'));
    await signIn();
    await at('/');
    await waitFor(() => expect(added(server)).toEqual([[`Bearer ${PASS}`, OURS]]));
    expect(screen.queryByText(/couldn’t turn on/)).toBeNull();
  });

  test('a failed question to Apple isn’t asked again for someone who signed out', async () => {
    await newPhone();
    phone.permission = 'granted';
    serve({ 'GET /api/gone': { status: 401 } });
    await open('/');
    await at('/welcome');
    let fail!: (error: Error) => void;
    notifications.askApple.mockImplementationOnce(() => new Promise((_, no) => { fail = no; }));
    await signIn();
    await waitFor(() => expect(fail).toBeDefined());
    await act(async () => { await api.get('/api/gone').catch(() => {}); });
    await at('/welcome');
    await act(async () => fail(new Error('Changed')));
    await pass(0);
    expect(notifications.getDevicePushTokenAsync).not.toHaveBeenCalled();
  });

  test('turning them on does nothing more for someone whose pass ended meanwhile', async () => {
    await AsyncStorage.setItem('alerts off', '1');
    phone.permission = 'granted';
    const server = serve({ 'GET /api/gone': { status: 401 } });
    await open('/notifications');
    const remove = jest.mocked(AsyncStorage.removeItem);
    const real = remove.getMockImplementation()!;
    let go: (() => void) | undefined;
    remove.mockImplementation((name, ...rest) => (name === 'alerts off' ? new Promise<void>((done) => { go = done; }) : real(name, ...rest)));
    await press('Turn on notifications');
    await waitFor(() => expect(go).toBeDefined());
    await act(async () => { await api.get('/api/gone').catch(() => {}); });
    await at('/welcome');
    remove.mockImplementation(real);
    await act(async () => go!());
    await pass(0);
    expect(notifications.askApple).not.toHaveBeenCalled();
    expect(added(server)).toEqual([]);
  });

  test('a start with nobody signed in stops them too, also when the package asked Apple itself', async () => {
    await newPhone();
    notifications.unregisterForNotificationsAsync.mockClear();
    Object.assign(phone, { permission: 'granted', isSlow: true, registered: true, auto: true });
    serve();
    await open('/');
    await at('/welcome');
    await waitFor(() => expect(phone).toMatchObject(stopped));
    await act(async () => notifications.answers());
    await pass(0);
    expect(phone).toMatchObject(stopped);
  });

  test('what still shows is cleared when someone signs in, and not when the app just starts', async () => {
    serve();
    await open();
    await text('$1,132');
    expect(notifications.dismissAllNotificationsAsync).not.toHaveBeenCalled();
    expect(notifications.unregisterForNotificationsAsync).not.toHaveBeenCalled();
    await screen.unmount();
    await newPhone();
    await open('/');
    await signIn();
    await at('/');
    expect(notifications.dismissAllNotificationsAsync).toHaveBeenCalledTimes(1);
  });

  test('E67: a pass that’s ended later doesn’t name the phone, which may be someone else’s by then', async () => {
    phone.permission = 'granted';
    serve({ 'POST /api/app/leave': noSignal });
    await open('/account');
    await press('Sign out');
    const server = serve({ 'POST /api/app/enter': { body: { pass: 'pms_sam' } } });
    await signIn('sam@shop.example');
    await waitFor(() => expect(added(server)).toEqual([['Bearer pms_sam', OURS]]));
    expect(server.to('POST /api/app/leave').map((a) => [a.pass, a.body])).toEqual([[`Bearer ${PASS}`, {}]]);
  });
});

describe('asking', () => {
  const connects = async () => {
    const now = { ads: meta() };
    const server = serve({ 'GET /api/ads': () => ({ body: now.ads }) });
    await open('/connect');
    await text('Looking for your ad accounts…');
    now.ads = withMeta;
    await pass(4000);
    return { server, now };
  };

  test('alerts are asked for after the first ad account connects', async () => {
    const { server } = await connects();
    expect(await text(ASK)).toBeOnTheScreen();
    // Our own screen comes first.
    expect(notifications.requestPermissionsAsync).not.toHaveBeenCalled();
    await press('Turn on notifications');
    await waitFor(() => expect(added(server)).toEqual([[`Bearer ${PASS}`, OURS]]));
    expect(notifications.requestPermissionsAsync).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(ASK)).toBeNull();
  });

  const showsUp = async () => fireEvent(await text(ASK), 'show');

  test('our question is only used up once it really shows', async () => {
    serveOne();
    await open();
    await press('Approve: pause the ad Old banner');
    await text(ASK);
    // The iPhone refused our sheet, for example because another one was still there.
    expect(await kept('alerts asked')).toBeNull();
    await pass(6000);
    expect(screen.queryByText(ASK)).toBeNull();
    expect(await kept('alerts asked')).toBeNull();
    // So it comes again once they're back in the app.
    await becomes('background');
    await becomes('active');
    await showsUp();
    await pass(6000);
    expect(screen.getByText(ASK)).toBeOnTheScreen();
    expect(await kept('alerts asked')).toBe('1');
  });

  test('it waits until the platform’s own page is gone', async () => {
    let close!: (how: WebBrowser.WebBrowserAuthSessionResult) => void;
    jest.mocked(WebBrowser.openAuthSessionAsync).mockImplementationOnce(() => new Promise((done) => { close = done; }));
    const now = { ads: meta() };
    now.ads = adsAnswer();
    serve({ 'GET /api/ads': () => ({ body: now.ads }), 'POST /api/ads/connect': { body: { url: 'https://login.example/' } } });
    await open('/connect');
    await press('Connect Meta');
    now.ads = withMeta;
    await becomes('background');
    await becomes('active');
    await screen.findByText('Hot sauce');
    await pass(3000);
    expect(screen.queryByText(ASK)).toBeNull();
    await act(async () => close({ type: 'success', url: 'punchymango://connected' }));
    await pass(500);
    expect(screen.queryByText(ASK)).toBeNull();
    await pass(1000);
    expect(screen.getByText(ASK)).toBeOnTheScreen();
  });

  test('they’re asked for once, whatever the answer was', async () => {
    const { now } = await connects();
    await press('Not now');
    expect(notifications.requestPermissionsAsync).not.toHaveBeenCalled();
    await screen.unmount();
    now.ads = meta();
    await open('/connect');
    await text('Looking for your ad accounts…');
    now.ads = withMeta;
    await pass(4000);
    await screen.findByText('Hot sauce');
    await pass(1000);
    expect(screen.queryByText(ASK)).toBeNull();
  });

  test('they’re never asked for when the app first opens, or when ads were connected before', async () => {
    await newPhone();
    serve();
    await open('/');
    await at('/welcome');
    await signIn();
    await at('/');
    await pass(5000);
    expect(screen.queryByText(ASK)).toBeNull();
    expect(notifications.requestPermissionsAsync).not.toHaveBeenCalled();
  });

  test('after the first approval, when they weren’t asked for before', async () => {
    serveOne();
    await open();
    await press('Approve: pause the ad Old banner');
    expect(await text(/^Done/)).toBeOnTheScreen();
    expect(await text(ASK)).toBeOnTheScreen();
    // The card is still there behind it.
    expect(screen.getByText(/^Done/, { includeHiddenElements: true })).toBeOnTheScreen();
  });

  test('“Approve all” goes on to the end first', async () => {
    const answers: ((said: object) => void)[] = [];
    const all = ['a', 'b'].map((id) => change(id));
    const server = serveOne({ 'GET /api/changes': { body: { changes: all } }, 'POST /api/ads/approve': () => new Promise((done) => { answers.push(done); }) });
    const asked = jest.spyOn(Alert, 'alert').mockReset();
    await open();
    await press('Approve all 2');
    await act(async () => { asked.mock.lastCall![2]![1].onPress!(); });
    await act(async () => answers[0]({ body: { changes: [{ ...all[0], status: 'done' }] } }));
    await pass(100);
    expect(screen.queryByText(ASK)).toBeNull();
    await act(async () => answers[1]({ body: { changes: [{ ...all[1], status: 'done' }] } }));
    expect(await text(ASK)).toBeOnTheScreen();
    expect(server.to('POST /api/ads/approve')).toHaveLength(2);
  });

  test('not after a No, and not when the iPhone was asked before', async () => {
    serveOne({ 'POST /api/ads/drop': { body: { changes: [change('Old banner', undefined, { status: 'dropped' })] } } });
    await open();
    await press('No: pause the ad Old banner');
    await text('You said no');
    await screen.unmount();
    phone.permission = 'denied';
    const next = change('New banner');
    serveOne({ 'GET /api/changes': { body: { changes: [next] } }, 'POST /api/ads/approve': { body: { changes: [{ ...next, status: 'done' }] } } });
    await open();
    await press('Approve: pause the ad New banner');
    await text(/^Done/);
    await pass(1000);
    expect(screen.queryByText(ASK)).toBeNull();
  });

  test('it goes away when the pass ends', async () => {
    await connects();
    await text(ASK);
    serve({ 'GET /api/gone': { status: 401 } });
    await act(async () => { await api.get('/api/gone').catch(() => {}); });
    await at('/welcome');
    expect(screen.queryByText(ASK)).toBeNull();
  });
});

describe('the Notifications page', () => {
  const settings = jest.spyOn(Linking, 'openSettings');
  beforeEach(() => settings.mockReset().mockResolvedValue());

  test('a no is respected', async () => {
    phone.says = 'denied';
    const server = serve();
    await open('/notifications');
    await press('Turn on notifications');
    expect(await text('You can turn them on in your iPhone’s Settings.')).toBeOnTheScreen();
    await press('Open Settings');
    expect(settings).toHaveBeenCalledTimes(1);
    expect(server.to('POST /api/devices')).toEqual([]);
    await act(() => router.navigate('/account'));
    expect(await screen.findByRole('button', { name: 'Notifications, Off' })).toBeOnTheScreen();
  });

  test('turning them on in Settings is noticed, and so is turning them off', async () => {
    phone.permission = 'denied';
    const server = serve();
    await open('/account');
    await screen.findByRole('button', { name: 'Notifications, Off' });
    await becomes('background');
    phone.permission = 'granted';
    await becomes('active');
    expect(await screen.findByRole('button', { name: 'Notifications, On' })).toBeOnTheScreen();
    await waitFor(() => expect(added(server)).toHaveLength(1));
    await becomes('background');
    phone.permission = 'denied';
    await becomes('active');
    expect(await screen.findByRole('button', { name: 'Notifications, Off' })).toBeOnTheScreen();
    await waitFor(() => expect(server.to('DELETE /api/devices').map((a) => a.body)).toEqual([{ token: OURS }]));
  });

  test('turning them off here takes the phone off the list, and it stays off', async () => {
    phone.permission = 'granted';
    const server = serve();
    await open('/notifications');
    await waitFor(() => expect(added(server)).toHaveLength(1));
    await press('Turn off notifications');
    await waitFor(() => expect(server.to('DELETE /api/devices').map((a) => a.body)).toEqual([{ token: OURS }]));
    expect(button('Turn on notifications')).toBeOnTheScreen();
    // Not by coming back, and not by signing in again.
    await becomes('background');
    await becomes('active');
    await act(() => router.navigate('/account'));
    await press('Sign out');
    await signIn();
    await at('/');
    await pass(1000);
    expect(added(server)).toHaveLength(1);
    await act(() => router.push('/notifications'));
    await press('Turn on notifications');
    await waitFor(() => expect(added(server)).toHaveLength(2));
  });

  test('when that doesn’t reach the server they’re still on, and it says so', async () => {
    phone.permission = 'granted';
    const server = serve({ 'DELETE /api/devices': noSignal });
    await open('/notifications');
    await waitFor(() => expect(added(server)).toHaveLength(1));
    await press('Turn off notifications');
    expect(await text('No connection. Try again.')).toBeOnTheScreen();
    expect(button('Turn off notifications')).toBeOnTheScreen();
  });

  test('when the phone couldn’t be added it says so, with a way to try again', async () => {
    const lost = serve({ 'POST /api/devices': noSignal });
    await open('/notifications');
    await press('Turn on notifications');
    expect(await text('No connection. Try again.')).toBeOnTheScreen();
    expect(added(lost)).not.toEqual([]);
    const server = serve();
    await press('Try again');
    await waitFor(() => expect(added(server)).toHaveLength(1));
    expect(await screen.findByRole('button', { name: 'Turn off notifications' })).toBeOnTheScreen();
    expect(screen.queryByText('No connection. Try again.')).toBeNull();
  });

  test('without Expo’s number for this app, the app works and says they can’t be turned on yet', async () => {
    mockProject.id = undefined;
    phone.permission = 'granted';
    const server = serveOne();
    await open();
    await press('Approve: pause the ad Old banner');
    await text(/^Done/);
    await pass(1000);
    expect(screen.queryByText(ASK)).toBeNull();
    await act(() => router.push('/notifications'));
    expect(await text('Notifications can’t be turned on yet.')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: /notifications/ })).toBeNull();
    expect(notifications.getExpoPushTokenAsync).not.toHaveBeenCalled();
    expect(server.to('POST /api/devices')).toEqual([]);
  });
});

describe('tapping an alert', () => {
  const EVIL = { open: 'https://evil.example', url: 'punchymango://limit', href: '/limit' };

  test('tapping an alert opens Ads', async () => {
    const server = serve();
    await open('/account');
    await screen.findByRole('button', { name: /^Sign out/ });
    await act(async () => notifications.tap());
    await at('/ads');
    expect(await text('$1,132')).toBeOnTheScreen();
    expect(server.to('GET /api/today').length).toBeGreaterThan(0);
  });

  test('also from a page under Account, which closes', async () => {
    serve();
    await open('/account');
    await press('Help');
    await at('/help');
    await act(async () => notifications.tap());
    await at('/ads');
    expect(router.canDismiss()).toBe(false);
  });

  test('a sheet that’s open on Home doesn’t stay on top of Ads', async () => {
    serve();
    await open('/');
    await press('Your chats');
    expect(await screen.findByTestId('sheet')).toBeOnTheScreen();
    await act(async () => notifications.tap());
    await at('/ads');
    expect(screen.queryByTestId('sheet')).toBeNull();
  });

  test('with Ads already open, it’s read again (E68)', async () => {
    const alerts = [{ adAccount: 'a1', name: 'Hot sauce', key: 'a', title: 'Ad turned down', text: '', at: Date.now() }];
    serve({ 'GET /api/today': { body: { days: 7, totals: [], missing: [], waiting: 0, alerts, checkedAt: Date.now(), watchedAt: Date.now() } } });
    await open();
    await text('Ad turned down');
    serve();
    await act(async () => notifications.tap());
    expect(await text(/^No problems found\./)).toBeOnTheScreen();
  });

  test('also when the app was closed', async () => {
    notifications.openedBy();
    serve();
    await open('/');
    await at('/ads');
    // Used up, so the next start is an ordinary one.
    expect(phone.opened).toBeNull();
  });

  test('after signing in, if that’s needed', async () => {
    await newPhone();
    notifications.openedBy();
    const server = serve();
    await open('/');
    await at('/welcome');
    expect(server.asked.filter((a) => a.pass)).toEqual([]);
    await signIn();
    await at('/ads');
  });

  test('E67: for someone who used this phone before, it shows sign-in and nothing else', async () => {
    serve({ 'POST /api/app/leave': noSignal });
    await open('/account');
    await press('Sign out');
    await at('/welcome');
    const server = serve({ 'POST /api/app/leave': noSignal });
    await act(async () => notifications.tap());
    await pass(1000);
    expect(screen).toHavePathname('/welcome');
    expect(server.asked.filter(({ what }) => what !== 'POST /api/app/leave' && what !== 'GET /api/app/about')).toEqual([]);
  });

  test('what’s in it is never opened', async () => {
    const opens = jest.spyOn(Linking, 'openURL').mockResolvedValue();
    serve();
    await open('/account');
    await act(async () => notifications.tap(EVIL));
    await at('/ads');
    expect(opens).not.toHaveBeenCalled();
  });

  test('one that comes in while the app is open only shows to the person it’s for', async () => {
    phone.permission = 'granted';
    const server = serve();
    await open('/account');
    await waitFor(() => expect(added(server)).toHaveLength(1));
    await pass(0);
    expect(await phone.handler!.handleNotification()).toMatchObject({ shouldShowBanner: true, shouldShowList: true });
    await press('Sign out');
    await at('/welcome');
    expect(await phone.handler!.handleNotification()).toMatchObject({ shouldShowBanner: false, shouldShowList: false });
  });

  test('they keep showing while an address changes, also when that fails, until they’re turned off', async () => {
    phone.permission = 'granted';
    const server = serve();
    await open('/notifications');
    await waitFor(() => expect(added(server)).toHaveLength(1));
    await pass(0);
    const shows = async () => (await phone.handler!.handleNotification()).shouldShowBanner;
    let fail!: (error: Error) => void;
    notifications.getExpoPushTokenAsync.mockImplementationOnce(() => new Promise((_, no) => { fail = no; }));
    await act(async () => notifications.moved('ExponentPushToken[new]'));
    await waitFor(() => expect(fail).toBeDefined());
    expect(await shows()).toBe(true);
    await act(async () => fail(new Error('No signal')));
    await pass(0);
    expect(await shows()).toBe(true);
    await press('Turn off notifications');
    await screen.findByRole('button', { name: 'Turn on notifications' });
    expect(await shows()).toBe(false);
  });
});
