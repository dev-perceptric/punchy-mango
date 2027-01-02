import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Network from 'expo-network';
import * as Notifications from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import { act, screen } from 'expo-router/testing-library';

import { setPass } from '../src/api';
import type { Ads, Change, TodayAnswer } from '../src/types';

// A made-up phone and server for the screen tests. The real server is in contract.test.ts.
export const PASS = 'pms_test-pass';
export const keychain = (SecureStore as unknown as { kept: Map<string, { value: string; options: unknown }> }).kept;

// The passes that still have to be ended on the server.
export const ended = (): string[] => JSON.parse(keychain.get('ended')?.value ?? '[]');
export const signal = (Network as unknown as { signal: (on: boolean) => void }).signal;

/** The iPhone's notifications, made up in __mocks__. */
export const notifications = Notifications as unknown as typeof import('../__mocks__/expo-notifications');

const PLATFORMS = [
  ['metaads', 'Meta', 'Facebook and Instagram'], ['googleads', 'Google', 'Search, YouTube and more'], ['tiktokads', 'TikTok'], ['linkedinads', 'LinkedIn'], ['pinterestads', 'Pinterest'],
  ['snapchatads', 'Snapchat'], ['redditads', 'Reddit'], ['microsoftads', 'Microsoft', 'Bing search'], ['amazonads', 'Amazon'], ['appleads', 'Apple', 'App Store'],
];
/** What `/api/ads` answers on the Free plan, with these logins for each platform's id. */
export const adsAnswer = ({ logins = {}, adAccounts = [] }: { logins?: Record<string, Ads['platforms'][0]['logins']>; adAccounts?: Ads['adAccounts'] } = {}): Ads => ({
  platforms: PLATFORMS.map(([id, name, also = null]) => ({ id: id!, name: name!, also, logins: logins[id!] ?? [] })),
  adAccounts,
  plan: { adAccounts: 1 },
  asleep: false,
});

/** What `/api/today` answers for someone with one ad account that was read and checked just now. */
export const todayAnswer = (more: Partial<TodayAnswer> = {}): TodayAnswer => ({
  days: 7, totals: [{ currency: 'USD', spend: 1132, results: 61 }], missing: [], waiting: 0, alerts: [], checkedAt: Date.now(), watchedAt: Date.now(), ...more,
});
export const change = (id: string, text = `Meta: Pause the ad “${id}”`, more: Partial<Change> = {}): Change => ({ id, text, status: 'waiting', problem: null, at: Date.now(), ...more });

/** `parts` is a chat answer that comes in parts. */
type Said = { status?: number; body?: unknown; parts?: ReadableStream<Uint8Array> };
export type Answer = Said | ((body: any) => Said | Promise<Said>);
/** The number of the account that `signedInPhone` was signed in to, and that the made-up server signs in to. */
export const MAYA_ID = 'maya-1';
const usual: Record<string, Answer> = {
  'GET /api/app/about': { body: { oldest: '1.0.0', chat: true, ads: true, make: false } },
  'GET /api/account': { body: { email: 'maya@shop.example', plan: { id: 'free', name: 'Free' }, connections: [] } },
  // Something is connected, so signing in goes to Today.
  'GET /api/ads': { body: adsAnswer({ logins: { metaads: [{ id: 'l1', name: 'sunny', ok: true }] }, adAccounts: [{ id: 'a1', platform: 'Meta', name: 'Hot sauce', used: true }] }) },
  'GET /api/today': () => ({ body: todayAnswer() }),
  'GET /api/changes': { body: { changes: [] } },
  'GET /api/chats': { body: { agreed: true, chats: [], messages: 30, messagesUsed: 0, extra: 10 } },
  'GET /api/creations': { body: { agreed: false, cents: 0, creations: [] } },
  'POST /api/code': ({ email }) => ({ body: { email: email.trim().toLowerCase() } }),
  'POST /api/app/enter': { body: { id: MAYA_ID, pass: PASS, seconds: 31536000 } },
  'POST /api/app/leave': { body: {} },
  'POST /api/devices': { body: {} },
  'DELETE /api/devices': { body: {} },
};
export const noSignal = () => { throw new TypeError('Network request failed'); };

export function serve(more: Record<string, Answer> = {}) {
  const answers = { ...usual, ...more };
  const asked: { what: string; body: any; pass: string | undefined }[] = [];
  globalThis.fetch = jest.fn(async (url: string, init: RequestInit = {}) => {
    const what = `${init.method ?? 'GET'} ${new URL(url).pathname}`;
    const body = init.body ? JSON.parse(String(init.body)) : undefined;
    asked.push({ what, body, pass: (init.headers as Record<string, string>)?.Authorization });
    const answer = answers[what];
    if (!answer) throw new Error(`The test server doesn’t know ${what}`);
    const said = typeof answer === 'function' ? await answer(body) : answer;
    if (said.parts) return { ok: true, status: 200, headers: new Headers({ 'Content-Type': 'text/event-stream; charset=utf-8' }), body: said.parts };
    return new Response(JSON.stringify(said.body ?? {}), { status: said.status ?? 200 });
  }) as unknown as typeof fetch;
  return { asked, to: (what: string) => asked.filter((a) => a.what === what) };
}

export async function newPhone() {
  setPass(null);
  keychain.clear();
  jest.mocked(SecureStore.deleteItemAsync).mockClear();
  await AsyncStorage.clear();
  notifications.newIPhone();
}
// A phone that was signed in before the app started.
export async function signedInPhone() {
  await newPhone();
  await AsyncStorage.multiSet([['installed', '1'], ['owner', 'maya@shop.example'], ['account', MAYA_ID]]);
  keychain.set('pass', { value: PASS, options: undefined });
}

/** As swiping it down does. */
export function closeSheet() {
  let one = screen.getByTestId('sheet');
  while (!one.props.onRequestClose) one = one.parent!;
  one.props.onRequestClose();
}

type Shown = ReturnType<typeof screen.getByRole>;
/** Taps that all come before the screen can change, such as an impatient second one. `fireEvent` waits for the screen each time. */
export const tapAtOnce = (...buttons: Shown[]) => act(async () => buttons.forEach(({ props }) => props.onClick({ nativeEvent: {}, stopPropagation: () => {} })));
