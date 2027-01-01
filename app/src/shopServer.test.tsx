import { fork, type ChildProcess } from 'node:child_process';
import { request } from 'node:http';
import { join } from 'node:path';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { userEvent } from '@testing-library/react-native';
import type * as Iap from 'expo-iap';
import { renderRouter, screen, waitFor } from 'expo-router/testing-library';

import { apple, newApple, paid } from '../__mocks__/expo-iap';
import { keychain, newPhone } from '../test/phone';
import { api, setPass } from './api';
import { day } from './say';
import type { Account, Entered } from './types';

// The whole app with our real server behind it. Only Apple is made up, on both sides. The other cases are in shop.test.tsx.
jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(async () => {}), notificationAsync: jest.fn(async () => {}), ImpactFeedbackStyle: { Light: 'light' }, NotificationFeedbackType: { Error: 'error' } }));
jest.setTimeout(40_000);

const TEN = 'com.punchymango.credit.10';
const PLUS = 'com.punchymango.plus.month';
const BUY_TEN = /^Buy \$10\.00 of credit/;
const GET_PLUS = /^Get Plus for/;
const DAY = 86_400_000;

let server: ChildProcess;
let home = '';
const mails: { to: string; text: string }[] = [];
beforeAll(async () => {
  // Nothing of this computer's settings goes along, so a key that happens to be set is never used.
  server = fork(join(__dirname, '../test/server.mjs'), { env: { PATH: process.env.PATH, NODE_ENV: 'test' }, execArgv: ['--no-warnings'] });
  home = await new Promise<string>((found) => {
    server.on('message', (said: { url?: string; held?: true; to: string; text: string }) => { if (said.url) found(said.url); else if (!said.held) mails.push(said); });
  });
  globalThis.fetch = ((url: string, { method, headers, body }: RequestInit = {}) => new Promise<Response>((done, fail) => {
    const length = body ? { 'Content-Length': String(Buffer.byteLength(String(body))) } : {};
    const asked = request(home + new URL(url).pathname, { method, headers: { ...(headers as Record<string, string>), ...length } }, async (answer) => {
      let text = '';
      for await (const part of answer.setEncoding('utf8')) text += part;
      done(new Response(text, { status: answer.statusCode }));
    });
    asked.on('error', fail);
    asked.end(body);
  })) as typeof fetch;
});
// The server removes its folder when the test lets go of it.
afterAll(() => new Promise((done) => { server.on('exit', done); server.disconnect(); }));

let n = 0;
/** Something Apple signed, in the way test/server.mjs reads it. */
const signed = (productId: string, appAccountToken: string, more: object = {}) => {
  const id = `9${Date.now()}${++n}`;
  const isPlan = !productId.includes('.credit.');
  const body = {
    signedDate: Date.now(), transactionId: id, originalTransactionId: id, bundleId: 'com.punchymango.app', environment: 'Production', productId, appAccountToken, purchaseDate: Date.now(),
    inAppOwnershipType: 'PURCHASED', transactionReason: 'PURCHASE', quantity: 1, type: isPlan ? 'Auto-Renewable Subscription' : 'Consumable', ...(isPlan && { expiresDate: Date.now() + 30 * DAY }), ...more,
  };
  return paid(productId, appAccountToken, { id, transactionId: id, purchaseToken: `signed|${JSON.stringify(body)}` });
};
beforeEach(() => {
  newApple();
  apple.sheet = async (product, token) => apple.unfinished.find(({ productId }) => productId === product && product === TEN) ?? signed(product, token!);
});
afterEach(() => setPass(null));

const enter = async (name: string) => {
  const email = `${name}@shop.example`;
  await api.post('/api/code', { email });
  // The email comes another way than the server's answer, so it can be a moment later. The app's clock may stand still by now, so no timer here.
  while (!mails.some(({ to }) => to === email)) await new Promise((done) => { server.once('message', done); });
  const { id, pass } = await api.post<Entered>('/api/app/enter', { email, code: /\d{6}/.exec(mails.find(({ to }) => to === email)!.text)![0] });
  return { id: id!, pass, email };
};
type Person = Awaited<ReturnType<typeof enter>>;
/** Asks the server without the app, which may be open for someone else. */
const ask = async ({ pass }: Person, method: string, path: string, body?: object) => {
  const answer = await fetch(`http://app${path}`, { method, headers: { Authorization: `Bearer ${pass}`, ...(body && { 'Content-Type': 'application/json' }) }, body: body && JSON.stringify(body) });
  expect(answer.status).toBe(200);
  return answer.json();
};
const accountOf = (who: Person): Promise<Account> => ask(who, 'GET', '/api/account');
const send = (who: Person, { purchaseToken }: Iap.PurchaseIOS) => ask(who, 'POST', '/api/apple/purchase', { transaction: purchaseToken });
const leave = ({ pass }: Person) => new Promise((done) => { server.once('message', done); server.send({ pass, isGone: true }); });
const open = async ({ id, pass, email }: Person, initialUrl: string) => {
  await newPhone();
  await AsyncStorage.multiSet([['installed', '1'], ['owner', email], ['account', id]]);
  keychain.set('pass', { value: pass, options: undefined });
  return renderRouter('./src/app', { initialUrl });
};
const long = { timeout: 8000 };
const text = (words: string | RegExp) => screen.findByText(words, {}, long);
const press = async (name: string | RegExp) => {
  await waitFor(() => expect(screen.getByRole('button', { name })).toBeEnabled(), long);
  await userEvent.press(screen.getByRole('button', { name }));
};
const pickPlus = async () => userEvent.press(await screen.findByRole('radio', { name: /^Plus, / }, long));

test('credit and a plan are bought, and finished once the server has them', async () => {
  const ann = await enter('ann');
  await open(ann, '/credit');
  await press(BUY_TEN);
  await text('$10.00 of credit is in your account.');
  await waitFor(() => expect(apple.finished).toHaveLength(1));
  await screen.unmount();
  await open(ann, '/plans');
  await pickPlus();
  await press(GET_PLUS);
  await text('You’re on Plus now.');
  await waitFor(() => expect(apple.finished).toHaveLength(2));
  expect(await accountOf(ann)).toMatchObject({ biller: 'apple', plan: { id: 'plus', own: 1000 } });
});

test('credit of an account that was deleted doesn’t keep the next one from buying that pack', async () => {
  const old = await enter('old');
  const ben = await enter('ben');
  const left = signed(TEN, old.id);
  await leave(old);
  await open(ben, '/credit');
  await waitFor(() => expect(screen.getByRole('button', { name: BUY_TEN })).toBeEnabled(), long);
  apple.unfinished = [left];
  await press(BUY_TEN);
  await text(/account that was deleted.* You can buy it again now\.$/);
  expect(apple.finished).toEqual([left.id]);
  await press(BUY_TEN);
  await text('$10.00 of credit is in your account.');
  expect((await accountOf(ben)).plan!.own).toBe(1000);
});

test('a plan bought with another Apple Account can’t be bought a second time', async () => {
  const cat = await enter('cat');
  await send(cat, signed(PLUS, cat.id));
  await open(cat, '/plans');
  await text(/^We can’t find your Plus plan on this iPhone/);
  expect(screen.queryByRole('button', { name: /^(Change to|Get)/ })).toBeNull();
});

test('credit of an account nobody knows says where to write, and stays at Apple', async () => {
  const fay = await enter('fay');
  await open(fay, '/credit');
  await waitFor(() => expect(screen.getByRole('button', { name: BUY_TEN })).toBeEnabled(), long);
  apple.unfinished = [signed(TEN, '11111111-1111-4111-8111-111111111111')];
  await press(BUY_TEN);
  await text('We can’t find the account this was bought with, so nothing changed here. Write to support@punchymango.com.');
  expect(apple.finished).toEqual([]);
});

test('a plan that waits for another account’s paid time says when it starts, now and after a new start', async () => {
  const dan = await enter('dan');
  const eve = await enter('eve');
  const starts = Date.now() + DAY / 2;
  const first = signed(PLUS, dan.id, { purchaseDate: starts - 30 * DAY, expiresDate: starts });
  await send(dan, first);
  // Apple charges for the next month up to a day early. By then it's for the other account on this Apple Account.
  const renewal = signed(PLUS, eve.id, { originalTransactionId: first.id, transactionReason: 'RENEWAL', purchaseDate: starts, expiresDate: starts + 30 * DAY });
  apple.sheet = async () => renewal;
  await open(eve, '/plans');
  await pickPlus();
  await press(GET_PLUS);
  const words = `Your Plus plan starts on ${day(starts)}.`;
  await text(words);
  await waitFor(() => expect(apple.finished).toEqual([renewal.id]));
  await waitFor(() => expect(screen.queryByRole('button', { name: GET_PLUS })).toBeNull());
  expect((await accountOf(eve)).plan).toMatchObject({ id: 'free', waiting: { next: 'plus', starts } });
  await screen.unmount();
  // Someone else was here since, so the app has forgotten the purchase and this comes from the account.
  setPass(null);
  await open(eve, '/account');
  await text(words);
  expect((await accountOf(dan)).plan!.id).toBe('plus');
});
