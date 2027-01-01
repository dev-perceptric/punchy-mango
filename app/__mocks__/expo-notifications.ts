// A made-up iPhone, so tests never ask Apple or Expo for anything. `phone` is for tests to look in and change.
type Tap = { actionIdentifier: string; notification: { date: number; request: { identifier: string; content: { title: string; body: string; data: unknown } } } };
type Permission = 'granted' | 'denied' | 'undetermined';
const fresh = () => ({
  permission: 'undetermined' as Permission,
  /** What someone taps when the iPhone asks. */
  says: 'granted' as Permission,
  address: 'ExponentPushToken[maya-phone]',
  /** The tap that opened the app. */
  opened: null as Tap | null,
  /** Whether Apple delivers to this phone, and whether the package registers it again by itself at the next start. */
  registered: false,
  auto: false,
  /** Without a signal, Apple answers only once a test says so, with `answers`. */
  isSlow: false,
  handler: null as { handleNotification: () => Promise<Record<string, boolean>> } | null,
});
export const phone = fresh();
const taps = new Set<(tap: Tap) => void>();
const moves = new Set<(native: unknown) => void>();
const listenIn = <T>(to: Set<T>) => (listener: T) => { to.add(listener); return { remove: () => { to.delete(listener); } }; };

export const DEFAULT_ACTION_IDENTIFIER = 'expo.modules.notifications.actions.DEFAULT';
const now = () => ({ status: phone.permission, granted: phone.permission === 'granted', canAskAgain: phone.permission === 'undetermined', expires: 'never' });
export const getPermissionsAsync = jest.fn(async () => now());
export const requestPermissionsAsync = jest.fn(async () => { if (phone.permission === 'undetermined') phone.permission = phone.says; return now(); });
type Native = { type: string; data: string };
let waiting: { done: (data: string) => void; fail: (error: Error) => void } | null = null;
/** Apple answers. Like the real one, this also tells whoever listens for a new address, each time. */
export const answers = () => {
  const data = `apple-${phone.address}`;
  phone.registered = true;
  waiting?.done(data);
  waiting = null;
  moves.forEach((heard) => heard({ type: 'ios', data }));
};
/** The iPhone's own part. A newer question takes the place of one that still waits. */
export const askApple = jest.fn(() => new Promise<string>((done, fail) => {
  waiting?.fail(new Error('E_PROMISE_REPLACED'));
  waiting = { done, fail };
  if (!phone.isSlow) answers();
}));
(globalThis as any).expo.modules.ExpoPushTokenManager = { getDevicePushTokenAsync: askApple };
// The package has everyone wait for the same answer, and doesn't ask the iPhone again meanwhile.
let shared: Promise<string> | null = null;
export const getDevicePushTokenAsync = jest.fn(async (): Promise<Native> => {
  shared ??= askApple().finally(() => { shared = null; });
  return { type: 'ios', data: await shared };
});
export const getExpoPushTokenAsync = jest.fn(async (_options: { projectId?: string; devicePushToken?: Native }) => {
  if (!_options.devicePushToken) await getDevicePushTokenAsync();
  phone.auto = true;
  return { type: 'expo', data: phone.address };
});
export const unregisterForNotificationsAsync = jest.fn(async () => { phone.registered = false; });
export const setAutoServerRegistrationEnabledAsync = jest.fn(async (isOn: boolean) => { phone.auto = isOn; });
export const dismissAllNotificationsAsync = jest.fn(async () => {});
export const setNotificationHandler = jest.fn((handler: typeof phone.handler) => { phone.handler = handler; });
export const getLastNotificationResponse = jest.fn(() => phone.opened);
export const clearLastNotificationResponse = jest.fn(() => { phone.opened = null; });
export const addNotificationResponseReceivedListener = listenIn(taps);
export const addPushTokenListener = listenIn(moves);

const tapOn = (data: unknown, id: string): Tap => ({ actionIdentifier: DEFAULT_ACTION_IDENTIFIER, notification: { date: 1, request: { identifier: id, content: { title: 'Hot sauce', body: 'Ad turned down', data } } } });
/** Someone taps a notification while the app runs. */
export const tap = (data: unknown = { open: 'today' }, id = `n${Math.random()}`) => { phone.opened = tapOn(data, id); taps.forEach((heard) => heard(phone.opened!)); };
/** The app was closed, and a tap on a notification opens it. */
export const openedBy = (data: unknown = { open: 'today' }) => { phone.opened = tapOn(data, `n${Math.random()}`); };
/** Apple gives the phone another address. */
export const moved = (address: string) => { phone.address = address; moves.forEach((heard) => heard({ type: 'ios', data: `apple-${address}` })); };
export const newIPhone = () => { waiting?.fail(new Error('Another phone')); waiting = null; Object.assign(phone, { ...fresh(), handler: phone.handler }); [askApple, getPermissionsAsync, requestPermissionsAsync, getDevicePushTokenAsync, getExpoPushTokenAsync, unregisterForNotificationsAsync, setAutoServerRegistrationEnabledAsync, dismissAllNotificationsAsync].forEach((one) => one.mockClear()); };
