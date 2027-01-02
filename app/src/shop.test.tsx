import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

import { userEvent, within } from '@testing-library/react-native';
import * as Iap from 'expo-iap';
import { router } from 'expo-router';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import * as WebBrowser from 'expo-web-browser';
import { AccessibilityInfo, AppState, Linking } from 'react-native';

import { apple, arrives, newApple, paid, refusal } from '../__mocks__/expo-iap';
import { adsAnswer, MAYA_ID, newPhone, noSignal, serve, signal, signedInPhone, tapAtOnce, type Answer } from '../test/phone';
import './about';
import { setPass } from './api';
import { PACKS, PLAN_PRODUCTS, PLANS } from './plans';
import './shop';
import type { Account } from './types';

jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(async () => {}), notificationAsync: jest.fn(async () => {}), ImpactFeedbackStyle: { Light: 'light' }, NotificationFeedbackType: { Error: 'error' } }));
jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn(async () => ({ type: 'opened' })), openAuthSessionAsync: jest.fn() }));
// The ScrollView in Jest can't scroll, so a page that asks for it gets this.
// Like in the browser, only what it asks for when it first shows counts.
const mockScroll = jest.fn();
jest.mock('./ui/Screen', () => {
  const { createElement, useEffect, useRef } = jest.requireActual('react');
  const real = jest.requireActual('./ui/Screen');
  const Screen = ({ ref, ...rest }: { ref?: { current: unknown } }) => {
    const first = useRef(ref);
    useEffect(() => { if (first.current) first.current.current = { scrollTo: mockScroll }; }, []);
    return createElement(real.Screen, rest);
  };
  return { ...real, Screen };
});

const { ErrorCode } = Iap;
const PLUS = 'com.punchymango.plus.month';
const PRO = 'com.punchymango.pro.month';
const TEN = 'com.punchymango.credit.10';
const SOMEONE = 'sam-1';
const OTHER = 'This purchase belongs to another Punchy Mango account, so nothing changed here. Sign in with the email you used when you bought it.';
const DELETED = 'This credit was bought with an account that was deleted, so nothing changed here.';
const FIXED = 'That’s all your plan has for now.';
const UNSENT = 'You’ve paid Apple, but it isn’t in your account yet. It’s safe, and we’ll keep trying.';
const WAITING = 'Waiting for approval. Once it’s approved, you’ll get it here.';
const NOTHING = 'There’s nothing to restore. Credit you bought stays in the account you bought it with.';
const GOT_TEN = '$10.00 of credit is in your account.';
const BUY_TEN = 'Buy $10.00 of credit for €11.99';
const GET_PLUS = 'Get Plus for €31.99 a month';
const GET_PRO = 'Get Pro for €104.99 a month';
const TO_PLUS = 'Change to Plus for €31.99 a month';
const TO_PRO = 'Change to Pro for €104.99 a month';
const AGENCY = 'Change to Agency for €209.99 a month';

const always = [...jest.mocked(AppState.addEventListener).mock.calls];
const becomes = (state: 'active' | 'background') => act(async () => [...always, ...jest.mocked(AppState.addEventListener).mock.calls].forEach(([, heard]) => heard(state)));
const comeBack = async () => { await becomes('background'); await becomes('active'); };
const pass = (ms: number) => act(() => jest.advanceTimersByTimeAsync(ms));
const wait = async (seconds: number) => { for (let i = 0; i < seconds; i++) await pass(1000); };
const button = (name: string | RegExp) => screen.getByRole('button', { name });
const find = (name: string | RegExp) => screen.findByRole('button', { name });
const noButton = (name: string | RegExp) => expect(screen.queryByRole('button', { name })).toBeNull();
const press = async (name: string | RegExp) => userEvent.press(await find(name));
/** One of the plans. The button at the bottom is about the one that's picked. */
const plan = (name: string) => screen.findByRole('radio', { name: new RegExp(`^${name}, `) });
const pick = async (name: string) => userEvent.press(await plan(name));
const text = (words: string | RegExp) => screen.findByText(words);
const noText = (words: string | RegExp) => expect(screen.queryByText(words)).toBeNull();
const at = (path: string) => waitFor(() => expect(screen).toHavePathname(path));
const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');

const planOf = (id: string) => ({ id, name: PLANS.find((plan) => plan.id === id)?.name ?? 'Free', messages: 30, messagesUsed: 0, monthly: 0, monthlyLeft: 0, own: 0 });
/** Our server as it is now. Like the real one, it gives a purchase to the account whose number is in it. */
const shop = ({ buy = true, ...account }: Partial<Account> & { buy?: boolean } = {}, more: Record<string, Answer> = {}) => {
  const now = {
    account: { id: MAYA_ID, email: 'maya@shop.example', plan: planOf('free'), biller: null, twice: null, connections: [], ...account } as Account,
    /** What purchases are answered with, instead of being taken. */
    says: null as Answer | null,
  };
  const server = serve({
    'GET /api/app/about': { body: { oldest: '1.0.0', chat: true, ads: true, make: false, buy } },
    'GET /api/account': () => ({ body: now.account }),
    'POST /api/apple/purchase': (body) => {
      if (now.says) return typeof now.says === 'function' ? now.says(body) : now.says;
      const one = [...apple.unfinished, ...apple.owned].find(({ purchaseToken }) => purchaseToken === body.transaction);
      if (!one) return { status: 400, body: { problem: 'That purchase didn’t come through right. Try again.', code: 'bad' } };
      if (one.appAccountToken !== now.account.id) return { status: 409, body: { problem: OTHER, code: 'other' } };
      const pack = PACKS.find(({ id }) => id === one.productId);
      const plan = now.account.plan!;
      now.account = { ...now.account, ...(pack ? { plan: { ...plan, own: plan.own! + pack.cents } } : { plan: planOf(one.productId.split('.')[2]!), biller: 'apple' as const }) };
      return { body: { plan: now.account.plan!.id, cents: now.account.plan!.own } };
    },
    ...more,
  });
  return { ...server, now, sent: () => server.to('POST /api/apple/purchase').map(({ body }) => body.transaction as string) };
};
const open = async (initialUrl: string) => { await renderRouter('./src/app', { initialUrl }); await wait(1); };
const LATER: Answer = { status: 503, body: { problem: 'We can’t reach Apple right now. Your purchase is safe. Try again in a minute.', code: 'apple' } };

let hour = Date.parse('2027-06-01T08:00:00Z');
beforeEach(async () => {
  jest.useFakeTimers({ now: (hour += 3_600_000) });
  jest.mocked(AppState.addEventListener).mockClear();
  jest.mocked(WebBrowser.openBrowserAsync).mockClear();
  say.mockClear();
  newApple();
  await signedInPhone();
});
afterEach(() => { setPass(null); jest.useRealTimers(); });

test('the plans and what’s for sale are the server’s, and no price is written here', () => {
  const script = "Promise.all([import('./server/plans.mjs'), import('./server/apple.mjs')]).then(([{ PLANS }, { PRODUCTS }]) => console.log(JSON.stringify({ PLANS, PRODUCTS })))";
  const real = JSON.parse(execFileSync(process.execPath, ['--no-warnings', '-e', script], { cwd: join(__dirname, '../..'), encoding: 'utf8' }));
  const sold = Object.entries<Record<string, unknown>>(real.PLANS).filter(([, plan]) => plan.month !== 0);
  // Exactly these, so a price can't slip in. The screen says “Unlimited tasks”, which is what null means.
  expect(PLANS).toEqual(sold.map(([id, { name, adAccounts, credit, messages }]) => ({ id, name, adAccounts, credit, messages })));
  expect(sold.map(([, { tasks }]) => tasks)).toEqual([null, null, null]);
  expect([...PLAN_PRODUCTS, ...PACKS.map(({ id }) => id)].sort()).toEqual(Object.keys(real.PRODUCTS).sort());
  for (const { id, cents } of PACKS) expect(real.PRODUCTS[id]).toEqual({ cents });
});

// First, because the app keeps the prices it has read.
test('without prices from Apple there’s nothing to buy, and a way to try again', async () => {
  shop();
  apple.sells = null;
  await open('/plans');
  expect(await text('We couldn’t get the prices from Apple.')).toBeOnTheScreen();
  noButton(/^Get/);
  apple.sells = PLAN_PRODUCTS;
  await press('Try again');
  expect(await find('Get Pro for €104.99 a month')).toBeOnTheScreen();
});

describe('the plans screen', () => {
  test('shows Apple’s price and period, and what each plan includes', async () => {
    shop();
    await open('/plans');
    expect(await plan('Pro')).toBeChecked();
    for (const [name, price, credit, accounts, messages] of [['Plus', '€31.99', '$5', '3', '150'], ['Pro', '€104.99', '$20', '10', '500'], ['Agency', '€209.99', '$40', '25', '1,000']]) {
      expect(screen.getByRole('radio', { name: `${name}, ${accounts} accounts, ${messages} messages, ${price} a month` })).toBeOnTheScreen();
      await pick(name!);
      expect(within(await plan(name!)).getByText(price!)).toBeOnTheScreen();
      expect(screen.getByRole('heading', { name: `Do more with ${name}` })).toBeOnTheScreen();
      expect(button(`Get ${name} for ${price} a month`)).toBeEnabled();
      for (const line of [`${credit} of AI credit each month`, `${messages} chat messages each month`, 'Unlimited tasks', 'All ad platforms']) expect(screen.getByText(line)).toBeOnTheScreen();
    }
    expect(screen.getByText('Renews each month until you cancel at Apple')).toBeOnTheScreen();
    await pick('Pro');
    await userEvent.press(screen.getByRole('radio', { name: 'Yearly' }));
    expect(button('Get Pro for €1,049.99 a year')).toBeOnTheScreen();
    expect(screen.getByText('Renews each year until you cancel at Apple')).toBeOnTheScreen();
    noText('€104.99');
    expect(screen.getByText(/renews by itself until you cancel/)).toBeOnTheScreen();
  });

  test('a plan Apple doesn’t sell right now isn’t there, and can’t be bought', async () => {
    shop();
    apple.sells = PLAN_PRODUCTS.filter((id) => id !== PRO);
    await open('/plans');
    await waitFor(() => expect(screen.queryByRole('radio', { name: /^Pro, / })).toBeNull());
    expect(await plan('Plus')).toBeChecked();
    expect(button('Get Plus for €31.99 a month')).toBeEnabled();
  });

  test('someone with a plan sees that one first, and the title is never about more when it’s less', async () => {
    shop({ plan: planOf('pro'), biller: 'apple' });
    apple.owned = [paid(PRO, MAYA_ID)];
    await open('/plans');
    expect(await plan('Pro')).toBeChecked();
    expect(await text('This is your plan.')).toBeOnTheScreen();
    expect(screen.getByRole('heading', { name: 'You’re on Pro' })).toBeOnTheScreen();
    await pick('Agency');
    expect(screen.getByRole('heading', { name: 'Do more with Agency' })).toBeOnTheScreen();
    await pick('Plus');
    expect(screen.getByRole('heading', { name: 'Change to Plus' })).toBeOnTheScreen();
    expect(button('Change to Plus for €31.99 a month')).toBeEnabled();
    expect(Iap.requestPurchase).not.toHaveBeenCalled();
  });

  test('has Restore Purchases, Terms, Privacy, Refunds and Close', async () => {
    shop();
    await open('/account');
    await press(/^Plan,/);
    await at('/plans');
    expect(await find('Restore Purchases')).toBeOnTheScreen();
    for (const name of ['Terms', 'Privacy Policy', 'Refunds']) await userEvent.press(screen.getByRole('link', { name }));
    expect(jest.mocked(WebBrowser.openBrowserAsync).mock.calls.map(([url]) => url)).toEqual(['terms', 'privacy', 'refunds'].map((page) => `https://punchymango.com/${page}?app`));
    await press('Close');
    await at('/account');
  });

  test('Close works when a link opened it, and leads to Account', async () => {
    shop();
    await open('/plans');
    await press('Close');
    await at('/account');
  });

  test('buying sends Apple’s signed purchase with our number in it, and finishes it after that', async () => {
    const server = shop();
    await open('/plans');
    await press(GET_PRO);
    expect(await text('You’re on Pro now.')).toBeOnTheScreen();
    expect(jest.mocked(Iap.requestPurchase).mock.calls).toEqual([[{ request: { apple: { sku: PRO, appAccountToken: MAYA_ID } }, type: 'subs' }]]);
    expect(server.sent()).toHaveLength(1);
    expect(apple.finished).toHaveLength(1);
    expect(say).toHaveBeenCalledWith('You’re on Pro now.');
    // The plan they have has no button any more.
    await waitFor(() => noButton(/Pro for/));
    await pick('Agency');
    expect(button(AGENCY)).toBeOnTheScreen();
  });

  test('two taps at once buy once', async () => {
    const server = shop();
    await open('/plans');
    await find(GET_PRO);
    await tapAtOnce(button(GET_PRO), button(GET_PRO), button(GET_PRO));
    expect(await text('You’re on Pro now.')).toBeOnTheScreen();
    expect(Iap.requestPurchase).toHaveBeenCalledTimes(1);
    expect(server.sent()).toHaveLength(1);
  });

  test('cancelling Apple’s sheet shows no error', async () => {
    const server = shop();
    apple.sheet = async () => { throw refusal(ErrorCode.UserCancelled); };
    await open('/plans');
    await press(GET_PRO);
    await wait(1);
    expect(Iap.requestPurchase).toHaveBeenCalledTimes(1);
    expect(button(GET_PRO)).toBeEnabled();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(say).not.toHaveBeenCalled();
    expect(server.sent()).toEqual([]);
  });

  test.each([
    [ErrorCode.NetworkError, 'Apple couldn’t finish that. Try again in a moment.'],
    [ErrorCode.IapNotAvailable, 'Buying is turned off on this iPhone. You can change that in Settings, under Screen Time.'],
  ])('%s at Apple has its own words', async (code, words) => {
    shop();
    apple.sheet = async () => { throw refusal(code); };
    await open('/plans');
    await press(GET_PRO);
    expect(await screen.findByRole('alert')).toHaveTextContent(words);
    expect(button(GET_PRO)).toBeEnabled();
  });

  test('without our number for the account nothing can be bought', async () => {
    shop({ id: undefined });
    await open('/plans');
    expect(await find(GET_PRO)).toBeDisabled();
  });

  test('E72: a plan from the website shows where it’s managed in words, and credit can still be bought', async () => {
    const server = shop({ plan: planOf('pro'), biller: 'stripe' });
    await open('/plans');
    expect(await text('You got your Pro plan on our website. That’s also where you change or cancel it.')).toBeOnTheScreen();
    noButton(/^(Get|Change)/);
    noText(/€/);
    noText(/punchymango\.com/);
    expect(screen.queryByRole('link', { name: /website|punchymango/i })).toBeNull();
    await press('Buy AI credit');
    await at('/credit');
    await press(BUY_TEN);
    expect(await text(GOT_TEN)).toBeOnTheScreen();
    expect(server.sent()).toHaveLength(1);
  });

  test('a plan from Apple is changed and cancelled on Apple’s own page', async () => {
    const opens = jest.spyOn(Linking, 'openURL').mockResolvedValue();
    shop({ plan: planOf('pro'), biller: 'apple' });
    await open('/plans');
    await press('Change or cancel at Apple');
    expect(Iap.deepLinkToSubscriptionsIOS).toHaveBeenCalledTimes(1);
    expect(opens).not.toHaveBeenCalled();
    jest.mocked(Iap.deepLinkToSubscriptionsIOS).mockRejectedValueOnce(refusal(ErrorCode.ServiceError));
    await press('Change or cancel at Apple');
    await waitFor(() => expect(opens).toHaveBeenCalledWith('https://apps.apple.com/account/subscriptions'));
  });

  test('it says when a plan from Apple renews, changes or ends', async () => {
    shop({ plan: planOf('pro'), biller: 'apple' });
    const expirationDateIOS = new Date(2027, 6, 1, 12).getTime();
    const owns = (renewalInfoIOS: Iap.RenewalInfoIOS, who = MAYA_ID) => { apple.owned = [paid(PRO, who, { expirationDateIOS, renewalInfoIOS })]; };
    owns({ willAutoRenew: true });
    await open('/plans');
    expect(await text('Renews on July 1.')).toBeOnTheScreen();
    noButton(/^Change to/);
    // The other period of the same plan can be picked.
    await userEvent.press(screen.getByRole('radio', { name: 'Yearly' }));
    expect(button('Change to Pro for €1,049.99 a year')).toBeOnTheScreen();
    owns({ willAutoRenew: true, pendingUpgradeProductId: PLUS });
    await comeBack();
    expect(await text('Changes to Plus on July 1.')).toBeOnTheScreen();
    owns({ willAutoRenew: false });
    await comeBack();
    expect(await text('Cancelled. You keep it until July 1.')).toBeOnTheScreen();
    // Someone else's on the same Apple Account says nothing about this one.
    owns({ willAutoRenew: false }, SOMEONE);
    await comeBack();
    await waitFor(() => noText(/July 1/));
    await pick('Agency');
    noButton(/^Change to/);
  });

  test('paying twice is said, without a web address', async () => {
    shop({ plan: planOf('pro'), biller: 'apple', twice: 'You’re paying for two plans. Pro is the one that counts now. To stop paying twice, cancel Plus under “Card and bills” at punchymango.com/account.' });
    await open('/plans');
    expect(await text('You’re paying for two plans, and only Pro counts. To stop paying twice, cancel the one you got on our website.')).toBeOnTheScreen();
    noText(/punchymango\.com/);
  });

  test('paying twice at Apple has the server’s words', async () => {
    const words = 'You’re paying for two plans. Pro is the one that counts now. To stop paying twice, cancel Plus in your iPhone’s settings, under Subscriptions.';
    shop({ plan: planOf('pro'), biller: 'stripe', twice: words });
    await open('/plans');
    expect(await text(words)).toBeOnTheScreen();
  });

  test('a plan that starts later says so', async () => {
    const server = shop({ plan: planOf('pro'), biller: 'apple' });
    apple.owned = [paid(PRO, MAYA_ID)];
    // For a smaller plan, Apple answers with the one that still runs.
    apple.sheet = async (_, token) => paid(PRO, token);
    server.now.says = { body: { plan: 'pro', cents: 0 } };
    await open('/plans');
    await pick('Plus');
    await press(TO_PLUS);
    expect(await text('That went through. Your new plan shows here as soon as it starts, and you keep what you have until then.')).toBeOnTheScreen();
    expect(apple.finished).toHaveLength(1);
  });
});

// Apple would sell a second plan next to the first one, and its rules don't allow that (3.1.2(b)).
describe('a plan from Apple that isn’t this phone’s', () => {
  const ELSEWHERE = 'We can’t find your Plus plan on this iPhone. It may be with another Apple Account, or a payment didn’t go through. You can check it at Apple.';
  const UNREAD = 'We couldn’t read your plan from Apple, so you can’t change it here yet.';
  const withPlus = () => shop({ plan: planOf('plus'), biller: 'apple' });
  const reads = jest.mocked(Iap.getAvailablePurchases);
  afterEach(() => { reads.mockImplementation(async () => [...apple.owned]); });

  test.each([['nothing', null], ['someone else’s plan', SOMEONE]])('can’t be changed here, when Apple has %s', async (_, who) => {
    withPlus();
    if (who) apple.owned = [paid(PLUS, who)];
    await open('/plans');
    expect(await text(ELSEWHERE)).toBeOnTheScreen();
    expect(await text('€104.99')).toBeOnTheScreen();
    for (const name of ['Plus', 'Pro', 'Agency']) {
      await pick(name);
      noButton(/^(Change to|Get)/);
    }
    expect(button('Restore Purchases')).toBeEnabled();
    expect(button('Change or cancel at Apple')).toBeEnabled();
  });

  test('while Apple hasn’t answered yet, nothing can be changed and nothing is claimed', async () => {
    // So nothing is known from before.
    await act(async () => setPass(null));
    withPlus();
    let answer = (_: Iap.PurchaseIOS[]) => {};
    reads.mockImplementation(() => new Promise((done) => { answer = done; }));
    await open('/plans');
    await pick('Pro');
    noText(ELSEWHERE);
    expect(button(TO_PRO)).toBeDisabled();
    await act(async () => answer([paid(PLUS, MAYA_ID)]));
    await waitFor(() => expect(button(TO_PRO)).toBeEnabled());
  });

  test('when Apple can’t be read it says that, and can be tried again', async () => {
    withPlus();
    reads.mockImplementation(async () => { throw refusal(ErrorCode.NetworkError); });
    await open('/plans');
    expect(await text(UNREAD)).toBeOnTheScreen();
    noText(ELSEWHERE);
    await pick('Pro');
    noButton(/^Change to/);
    reads.mockImplementation(async () => [...apple.owned]);
    apple.owned = [paid(PLUS, MAYA_ID)];
    await press('Try again');
    await waitFor(() => expect(button(TO_PRO)).toBeEnabled());
  });

  test('Apple is asked again at the tap, so another Apple Account since then sells nothing', async () => {
    withPlus();
    apple.owned = [paid(PLUS, MAYA_ID)];
    await open('/plans');
    await pick('Pro');
    await find(TO_PRO);
    apple.owned = [];
    await press(TO_PRO);
    expect(await text(ELSEWHERE)).toBeOnTheScreen();
    expect(Iap.requestPurchase).not.toHaveBeenCalled();
    noButton(/^Change to/);
  });

  test('a plan bought a moment ago is never taken for that', async () => {
    shop();
    await open('/plans');
    await pick('Plus');
    await find(GET_PLUS);
    // Apple's list comes later than our server's answer.
    reads.mockImplementation(() => new Promise(() => {}));
    await press(GET_PLUS);
    expect(await text('You’re on Plus now.')).toBeOnTheScreen();
    await text('This is your plan.');
    noText(ELSEWHERE);
    await pick('Pro');
    expect(button(TO_PRO)).toBeEnabled();
  });

  test('a plan bought a moment ago, while Apple’s list still goes without it: nothing odd shows, and a later change does', async () => {
    shop();
    reads.mockImplementation(async () => []);
    await open('/plans');
    await pick('Plus');
    await press(GET_PLUS);
    expect(await text('You’re on Plus now.')).toBeOnTheScreen();
    await wait(5);
    noText(ELSEWHERE);
    await pick('Pro');
    expect(button(TO_PRO)).toBeEnabled();
    // Once Apple's list has had it, the list is right again.
    reads.mockImplementation(async () => [...apple.owned]);
    await comeBack();
    await wait(1);
    noText(ELSEWHERE);
    apple.owned = [];
    await comeBack();
    expect(await text(ELSEWHERE)).toBeOnTheScreen();
  });

  test('a plan that never gets into Apple’s list isn’t kept for long', async () => {
    shop();
    reads.mockImplementation(async () => []);
    await open('/plans');
    await pick('Plus');
    await press(GET_PLUS);
    await text('You’re on Plus now.');
    await wait(65);
    expect(await text(ELSEWHERE)).toBeOnTheScreen();
    noButton(/^Change to/);
  });

  test('when Apple never answers at the tap, it says so and everything works again', async () => {
    withPlus();
    apple.owned = [paid(PLUS, MAYA_ID)];
    await open('/plans');
    await pick('Pro');
    await find(TO_PRO);
    reads.mockImplementation(() => new Promise(() => {}));
    await press(TO_PRO);
    await wait(16);
    expect(await text(UNREAD)).toBeOnTheScreen();
    expect(Iap.requestPurchase).not.toHaveBeenCalled();
    expect(button(TO_PRO)).toBeEnabled();
    expect(button('Restore Purchases')).toBeEnabled();
  });

  test.each([['has the plan', true], ['doesn’t have it', false]])('another look that begins during the check doesn’t matter: the check’s own answer %s', async (_, isHere) => {
    withPlus();
    apple.owned = [paid(PLUS, MAYA_ID)];
    await open('/plans');
    await pick('Pro');
    await find(TO_PRO);
    let answer = (_: Iap.PurchaseIOS[]) => {};
    reads.mockImplementationOnce(() => new Promise((done) => { answer = done; })).mockImplementation(() => new Promise(() => {}));
    await press(TO_PRO);
    await comeBack();
    await act(async () => answer(isHere ? [...apple.owned] : []));
    if (isHere) return waitFor(() => expect(Iap.requestPurchase).toHaveBeenCalledTimes(1));
    expect(await text(ELSEWHERE)).toBeOnTheScreen();
    expect(say).toHaveBeenCalledWith(ELSEWHERE);
    expect(Iap.requestPurchase).not.toHaveBeenCalled();
  });
});

// A renewal that Apple charged early, for a plan that another Punchy Mango account still has until its paid time ends.
describe('a plan that waits for another account’s paid time', () => {
  const starts = new Date(2028, 2, 3, 12).getTime();
  const STARTS = 'Your Plus plan starts on March 3.';
  const waits = { next: 'plus', starts };

  test('says when it starts, and isn’t sold again meanwhile', async () => {
    const server = shop();
    server.now.says = { body: { plan: 'free', cents: 0, ...waits } };
    await open('/plans');
    await pick('Plus');
    await press(GET_PLUS);
    expect(await text(STARTS)).toBeOnTheScreen();
    expect(say).toHaveBeenCalledWith(STARTS);
    expect(apple.finished).toHaveLength(1);
    noText(/That went through/);
    await wait(1);
    noButton(/^Get Plus/);
    await userEvent.press(screen.getByRole('radio', { name: 'Yearly' }));
    noButton(/^Get Plus/);
    await pick('Pro');
    expect(button('Get Pro for €1,049.99 a year')).toBeEnabled();
    // Also on Account, where it would only say Free.
    await press('Close');
    await act(async () => router.push('/account'));
    expect(await text(STARTS)).toBeOnTheScreen();
  });

  test('without the two fields there’s no date, and every plan can be bought', async () => {
    const server = shop();
    server.now.says = { body: { plan: 'free', cents: 0 } };
    await open('/plans');
    await pick('Plus');
    await press(GET_PLUS);
    expect(await text(/^That went through/)).toBeOnTheScreen();
    expect(apple.finished).toHaveLength(1);
    noText(/starts on/);
    expect(button(GET_PLUS)).toBeEnabled();
  });

  test('the account can say it too, also after a new start', async () => {
    shop({ plan: { ...planOf('free'), waiting: waits } });
    await open('/plans');
    expect(await text(STARTS)).toBeOnTheScreen();
    await pick('Plus');
    noButton(/^Get/);
    expect(screen.getByText('This one is paid, and starts later.')).toBeOnTheScreen();
    await pick('Pro');
    expect(await find(GET_PRO)).toBeEnabled();
    await comeBack();
    expect(screen.getByText(STARTS)).toBeOnTheScreen();
  });

  test('has no old date when its time has come and the server hasn’t looked yet', async () => {
    shop({ plan: { ...planOf('free'), waiting: { next: 'plus', starts: Date.now() - 2 * 3_600_000 } } });
    await open('/plans');
    expect(await text('Your Plus plan starts soon.')).toBeOnTheScreen();
    noText(/starts on/);
    await pick('Plus');
    noButton(/^Get/);
  });

  test('is over once they have the plan', async () => {
    const server = shop();
    server.now.says = { body: { plan: 'free', cents: 0, ...waits } };
    await open('/plans');
    await pick('Plus');
    await press(GET_PLUS);
    await text(STARTS);
    server.now.account = { ...server.now.account, plan: planOf('plus'), biller: 'apple' };
    await comeBack();
    expect(await text('This is your plan.')).toBeOnTheScreen();
    await waitFor(() => noText(STARTS));
  });
});

describe('credit', () => {
  test('is bought for Apple’s price, and never runs out', async () => {
    const server = shop();
    await open('/credit');
    expect(await find(BUY_TEN)).toBeOnTheScreen();
    expect(button('Buy $50.00 of credit for €59.99')).toBeOnTheScreen();
    expect(screen.getByText(/never runs out/)).toBeOnTheScreen();
    await press(BUY_TEN);
    expect(await text(GOT_TEN)).toBeOnTheScreen();
    expect(jest.mocked(Iap.requestPurchase).mock.calls).toEqual([[{ request: { apple: { sku: TEN, appAccountToken: MAYA_ID } }, type: 'in-app' }]]);
    expect(jest.mocked(Iap.finishTransaction).mock.calls[0]![0].isConsumable).toBe(true);
    expect(await screen.findByLabelText('Your own, Stays until you use it, $10.00')).toBeOnTheScreen();
    await press(BUY_TEN);
    expect(await screen.findByLabelText('Your own, Stays until you use it, $20.00')).toBeOnTheScreen();
    expect(server.sent()).toHaveLength(2);
  });

  test('can’t be bought with buy: false', async () => {
    shop({ buy: false });
    await open('/credit');
    expect(await screen.findByLabelText('Your own, Stays until you use it, $0.00')).toBeOnTheScreen();
    noButton(/^Buy/);
    expect(Iap.fetchProducts).not.toHaveBeenCalled();
    expect(Iap.getPendingTransactionsIOS).not.toHaveBeenCalled();
  });
});

describe('E71: a purchase is finished only after our server took it', () => {
  test.each<[string, Answer]>([
    ['no signal', () => noSignal()],
    ['Apple down', LATER],
    ['a broken server', { status: 500, body: {} }],
    ['buying switched off', { status: 503, body: { problem: 'Buying in the app isn’t open yet.', code: 'off' } }],
    ['too many at once', { status: 429, body: {} }],
    ['an account being deleted', { status: 409, body: { problem: 'This account is being deleted.', code: 'deleting' } }],
  ])('%s keeps it, and it can be sent again', async (_, says) => {
    const server = shop();
    server.now.says = says;
    await open('/credit');
    await press(BUY_TEN);
    expect(await text(UNSENT)).toBeOnTheScreen();
    expect(apple.finished).toEqual([]);
    // Nobody pays twice because of this.
    expect(button(BUY_TEN)).toBeDisabled();
    server.now.says = null;
    await press('Try now');
    expect(await text(GOT_TEN)).toBeOnTheScreen();
    expect(apple.finished).toHaveLength(1);
    noText(UNSENT);
    expect(button(BUY_TEN)).toBeEnabled();
  });

  test('it’s sent again by itself: after a while, when the signal is back and at the return', async () => {
    const server = shop();
    server.now.says = () => noSignal();
    await open('/credit');
    await press(BUY_TEN);
    await text(UNSENT);
    expect(server.sent()).toHaveLength(1);
    await wait(31);
    expect(server.sent()).toHaveLength(2);
    await act(async () => signal(true));
    await wait(1);
    expect(server.sent()).toHaveLength(3);
    await comeBack();
    await wait(1);
    expect(server.sent()).toHaveLength(4);
    expect(new Set(server.sent()).size).toBe(1);
    server.now.says = null;
    await comeBack();
    await waitFor(() => expect(apple.finished).toHaveLength(1));
    noText(UNSENT);
  });

  test('with buying off since then it can’t be tried, so there’s no button for it', async () => {
    let buy = true;
    const server = shop({}, { 'GET /api/app/about': () => ({ body: { oldest: '1.0.0', make: false, buy } }) });
    server.now.says = LATER;
    await open('/credit');
    await press(BUY_TEN);
    await find('Try now');
    buy = false;
    await comeBack();
    await waitFor(() => noButton('Try now'));
    expect(screen.getByText(UNSENT)).toBeOnTheScreen();
  });

  test('a start without a signal, then the signal comes: it’s sent', async () => {
    // What the app knew before is from another test, so it's told first that nothing can be bought.
    let about: Answer = { body: { oldest: '1.0.0', make: false, buy: false } };
    const server = shop({}, { 'GET /api/app/about': () => (typeof about === 'function' ? about({}) : about) });
    await open('/ads');
    about = () => noSignal();
    apple.unfinished = [paid(TEN, MAYA_ID)];
    await comeBack();
    expect(server.sent()).toEqual([]);
    about = { body: { oldest: '1.0.0', make: false, buy: true } };
    await act(async () => signal(true));
    await waitFor(() => expect(apple.finished).toHaveLength(1));
    expect(server.sent()).toHaveLength(1);
  });

  test('when it keeps going wrong, they can write to us with what we need to find it', async () => {
    const opens = jest.spyOn(Linking, 'openURL').mockResolvedValue();
    const server = shop();
    server.now.says = LATER;
    await open('/credit');
    await press(BUY_TEN);
    await text(UNSENT);
    // The first time it's most likely over in a moment.
    noButton('Email us');
    await press('Try now');
    expect(screen.getByText(`Apple’s number for the purchase: ${apple.unfinished[0]!.id}`).props.selectable).toBe(true);
    await press('Email us');
    const url = decodeURIComponent(opens.mock.calls.at(-1)![0]);
    for (const part of ['mailto:support@punchymango.com', 'maya@shop.example', apple.unfinished[0]!.id]) expect(url).toContain(part);
    server.now.says = null;
    await press('Try now');
    await text(GOT_TEN);
    noButton('Email us');
  });

  test('tries without a signal don’t count for that', async () => {
    const server = shop();
    server.now.says = () => noSignal();
    await open('/credit');
    await press(BUY_TEN);
    for (let i = 0; i < 3; i++) await press('Try now');
    expect(server.sent()).toHaveLength(4);
    noButton('Email us');
    server.now.says = LATER;
    await press('Try now');
    noButton('Email us');
    await press('Try now');
    expect(await find('Email us')).toBeOnTheScreen();
  });

  test('it never goes on forever by itself', async () => {
    const server = shop();
    server.now.says = LATER;
    apple.unfinished = [paid(TEN, MAYA_ID)];
    await open('/ads');
    for (let i = 0; i < 60; i++) await pass(60_000);
    expect(server.sent()).toHaveLength(4);
    expect(apple.finished).toEqual([]);
  });

  test('one from before the app was closed goes out at the next start', async () => {
    const server = shop();
    const old = paid(TEN, MAYA_ID);
    apple.unfinished = [old];
    await open('/ads');
    await waitFor(() => expect(apple.finished).toEqual([old.id]));
    expect(server.sent()).toEqual([old.purchaseToken]);
  });

  test('a pass that ended keeps it, and signing in sends it', async () => {
    const server = shop({}, { 'POST /api/app/enter': { body: { id: MAYA_ID, pass: 'pms_new', seconds: 1 } } });
    server.now.says = { status: 401, body: { problem: 'Sign in first.' } };
    await open('/credit');
    await press(BUY_TEN);
    await at('/welcome');
    await comeBack();
    expect(server.sent()).toHaveLength(1);
    expect(apple.finished).toEqual([]);
    server.now.says = null;
    await press('Continue with email');
    await userEvent.type(screen.getByLabelText('Your email'), 'maya@shop.example');
    await press('Send me a code');
    await userEvent.type(await screen.findByLabelText('Your code'), '123456');
    await waitFor(() => expect(apple.finished).toHaveLength(1));
    expect(server.to('POST /api/apple/purchase').at(-1)!.pass).toBe('Bearer pms_new');
  });

  test('nothing goes out while nobody is signed in', async () => {
    const server = shop();
    await newPhone();
    apple.unfinished = [paid(TEN, MAYA_ID)];
    await open('/');
    await at('/welcome');
    await comeBack();
    await act(async () => arrives(paid(TEN, MAYA_ID)));
    expect(server.sent()).toEqual([]);
    expect(apple.finished).toEqual([]);
  });

  test('a finish that goes wrong is tried again, and nothing is sent twice', async () => {
    const server = shop();
    jest.mocked(Iap.finishTransaction).mockRejectedValueOnce(refusal(ErrorCode.ServiceError));
    await open('/credit');
    await press(BUY_TEN);
    expect(await text(GOT_TEN)).toBeOnTheScreen();
    expect(apple.finished).toEqual([]);
    await comeBack();
    await waitFor(() => expect(apple.finished).toHaveLength(1));
    expect(server.sent()).toHaveLength(1);
  });

  test('something that was there before is “already” there, and the next tap buys', async () => {
    const server = shop();
    jest.mocked(Iap.finishTransaction).mockRejectedValueOnce(refusal(ErrorCode.ServiceError));
    await open('/credit');
    await press(BUY_TEN);
    await text(GOT_TEN);
    await press(BUY_TEN);
    expect(await text('$10.00 of credit is already in your account.')).toBeOnTheScreen();
    expect(server.sent()).toHaveLength(1);
    await press(BUY_TEN);
    expect(await text(GOT_TEN)).toBeOnTheScreen();
    expect(server.now.account.plan!.own).toBe(2000);
  });

  test('what the server refuses for good isn’t finished, and isn’t sent over and over', async () => {
    const server = shop();
    const words = 'This is a test purchase, so it doesn’t add anything here.';
    server.now.says = { status: 403, body: { problem: words, code: 'test' } };
    await open('/credit');
    await press(BUY_TEN);
    expect(await screen.findByRole('alert')).toHaveTextContent(words);
    noText(UNSENT);
    for (let i = 0; i < 5; i++) await comeBack();
    await wait(60);
    expect(server.sent()).toHaveLength(1);
    expect(apple.finished).toEqual([]);
    expect(button(BUY_TEN)).toBeEnabled();
  });
});

describe('a purchase made by another account', () => {
  test('isn’t given to this one, and says which way to go', async () => {
    const server = shop();
    apple.sheet = async () => paid(PRO, SOMEONE);
    await open('/plans');
    await press(GET_PRO);
    expect(await screen.findByRole('alert')).toHaveTextContent(OTHER);
    expect(server.now.account.plan!.id).toBe('free');
    // The server saved it for whoever bought it, so it's done.
    expect(apple.finished).toHaveLength(1);
  });

  test('goes to its owner without a word when nobody asked', async () => {
    const server = shop();
    apple.unfinished = [paid(TEN, SOMEONE)];
    await open('/credit');
    await waitFor(() => expect(apple.finished).toHaveLength(1));
    expect(server.sent()).toHaveLength(1);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(say).not.toHaveBeenCalled();
  });

  test('that can’t be sent yet doesn’t keep this person from buying', async () => {
    const server = shop();
    server.now.says = LATER;
    apple.unfinished = [paid(TEN, SOMEONE)];
    await open('/credit');
    expect(await find(BUY_TEN)).toBeEnabled();
    expect(server.sent()).toHaveLength(1);
    noText(UNSENT);
  });

  // Apple gives unfinished credit again instead of selling more, so this would block that pack for good.
  const withDeleted = () => {
    const gone = paid(TEN, SOMEONE);
    const server = shop();
    server.now.says = ({ transaction }) => (transaction === gone.purchaseToken ? { status: 409, body: { problem: DELETED, code: 'gone' } } : { body: { plan: 'free', cents: 1000 } });
    return gone;
  };
  test('that was deleted is finished at the start, so the pack can be bought again', async () => {
    const gone = withDeleted();
    apple.unfinished = [gone];
    await open('/credit');
    await waitFor(() => expect(apple.finished).toEqual([gone.id]));
    expect(screen.queryByRole('alert')).toBeNull();
    await press(BUY_TEN);
    expect(await text(GOT_TEN)).toBeOnTheScreen();
    expect(apple.finished).toHaveLength(2);
  });

  test('that was deleted, and that Apple gives back at the tap: it says so, and the next tap buys', async () => {
    const gone = withDeleted();
    await open('/credit');
    apple.unfinished = [gone];
    await press(BUY_TEN);
    expect(await screen.findByRole('alert')).toHaveTextContent(`${DELETED} You can buy it again now.`);
    expect(apple.finished).toEqual([gone.id]);
    await press(BUY_TEN);
    expect(await text(GOT_TEN)).toBeOnTheScreen();
  });

  test('that was deleted: a plan is finished too', async () => {
    const server = shop();
    server.now.says = { status: 409, body: { problem: 'This plan was bought with an account that was deleted, so nothing changed here.', code: 'gone' } };
    apple.unfinished = [paid(PLUS, SOMEONE)];
    await open('/plans');
    await waitFor(() => expect(apple.finished).toHaveLength(1));
  });

  test('that we don’t know stays unfinished, and isn’t sent over and over', async () => {
    const server = shop();
    server.now.says = { status: 409, body: { problem: 'We can’t find the account this was bought with, so nothing changed here.', code: 'unknown' } };
    apple.unfinished = [paid(TEN, SOMEONE)];
    await open('/credit');
    for (let i = 0; i < 3; i++) await comeBack();
    expect(server.sent()).toHaveLength(1);
    expect(apple.finished).toEqual([]);
  });

  test('someone else signs in while it’s being sent: it’s finished, and they see nothing of it', async () => {
    let answer = (_: { body: object }) => {};
    const server = shop();
    server.now.says = () => new Promise((done) => { answer = done; });
    await open('/credit');
    await press(BUY_TEN);
    await waitFor(() => expect(server.sent()).toHaveLength(1));
    await act(async () => { setPass('pms_sam'); });
    await act(async () => answer({ body: { plan: 'free', cents: 1000 } }));
    await waitFor(() => expect(apple.finished).toHaveLength(1));
    noText(GOT_TEN);
  });

  test('someone signs out while Apple’s sheet is open: it stays for whoever opened it', async () => {
    let pay = () => {};
    const server = shop();
    apple.sheet = (product, token) => new Promise((done) => { pay = () => done(paid(product, token)); });
    await open('/credit');
    await press(BUY_TEN);
    await act(async () => { setPass(null); });
    await act(async () => pay());
    expect(server.sent()).toEqual([]);
    expect(apple.finished).toEqual([]);
    expect(apple.unfinished.map(({ appAccountToken }) => appAccountToken)).toEqual([MAYA_ID]);
  });
});

describe('E74: waiting for approval', () => {
  test('shows that line and gives nothing yet, and the approval gives it', async () => {
    const server = shop();
    apple.sheet = async () => { throw refusal(ErrorCode.DeferredPayment); };
    await open('/credit');
    await press(BUY_TEN);
    expect(await text(WAITING)).toBeOnTheScreen();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(server.sent()).toEqual([]);
    expect(say).toHaveBeenCalledWith(WAITING);
    await act(async () => arrives(paid(TEN, MAYA_ID)));
    expect(await text(GOT_TEN)).toBeOnTheScreen();
    noText(WAITING);
    expect(apple.finished).toHaveLength(1);
  });

  test('the line goes when they leave the page, as nobody says when a parent says no', async () => {
    shop();
    apple.sheet = async () => { throw refusal(ErrorCode.DeferredPayment); };
    await open('/account');
    await act(async () => router.push('/credit'));
    await press(BUY_TEN);
    await text(WAITING);
    await act(async () => router.back());
    await act(async () => router.push('/credit'));
    await find(BUY_TEN);
    noText(WAITING);
    // A yes that comes after that still counts.
    await act(async () => arrives(paid(TEN, MAYA_ID)));
    await waitFor(() => expect(apple.finished).toHaveLength(1));
  });

  test('an approval days later, after a new start, is given too', async () => {
    const server = shop();
    await open('/credit');
    await act(async () => arrives(paid(TEN, MAYA_ID)));
    await waitFor(() => expect(apple.finished).toHaveLength(1));
    expect(server.sent()).toHaveLength(1);
    expect(await screen.findByLabelText('Your own, Stays until you use it, $10.00')).toBeOnTheScreen();
  });
});

test('a renewal while the app is open is sent once, and the account is read again without a word', async () => {
  const server = shop({ plan: planOf('pro'), biller: 'apple' });
  apple.owned = [paid(PRO, MAYA_ID)];
  await open('/plans');
  await pick('Agency');
  await find(AGENCY);
  const before = server.to('GET /api/account').length;
  await act(async () => arrives(paid(PRO, MAYA_ID)));
  await waitFor(() => expect(apple.finished).toHaveLength(1));
  expect(server.sent()).toHaveLength(1);
  await waitFor(() => expect(server.to('GET /api/account').length).toBeGreaterThan(before));
  noText('You’re on Pro now.');
});

test('a refund shows at the next look', async () => {
  const server = shop({ plan: planOf('pro'), biller: 'apple' });
  apple.owned = [paid(PRO, MAYA_ID)];
  await open('/plans');
  await pick('Agency');
  await find(AGENCY);
  apple.owned = [];
  server.now.account = { ...server.now.account, plan: planOf('free'), biller: null };
  await comeBack();
  expect(await find('Get Agency for €209.99 a month')).toBeOnTheScreen();
  await pick('Pro');
  expect(button(GET_PRO)).toBeEnabled();
});

describe('restore', () => {
  test('with nothing to restore says so', async () => {
    const server = shop();
    await open('/plans');
    await press('Restore Purchases');
    expect(await text(NOTHING)).toBeOnTheScreen();
    expect(Iap.syncIOS).toHaveBeenCalledTimes(1);
    expect(server.sent()).toEqual([]);
  });

  test.each([['/plans', 'Restore Purchases'], ['/credit', BUY_TEN]])('what came of it on %s is at the top, so the page goes there', async (page, tap) => {
    shop();
    await open(page);
    await find(tap);
    mockScroll.mockClear();
    await press(tap);
    await waitFor(() => expect(mockScroll).toHaveBeenCalledWith({ y: 0 }));
  });

  test('brings a plan back, and asks the server each time', async () => {
    const server = shop();
    apple.owned = [paid(PRO, MAYA_ID)];
    await open('/plans');
    await press('Restore Purchases');
    expect(await text('You’re on Pro now.')).toBeOnTheScreen();
    expect(server.sent()).toEqual([apple.owned[0]!.purchaseToken]);
    await press('Restore Purchases');
    await waitFor(() => expect(server.sent()).toHaveLength(2));
  });

  test('of another account’s plan says which way to go', async () => {
    shop();
    apple.owned = [paid(PRO, SOMEONE)];
    await open('/plans');
    await press('Restore Purchases');
    expect(await screen.findByRole('alert')).toHaveTextContent(OTHER);
  });

  test('without a signal says so, and can be tried again', async () => {
    const server = shop();
    apple.owned = [paid(PRO, MAYA_ID)];
    server.now.says = () => noSignal();
    await open('/plans');
    await press('Restore Purchases');
    expect(await screen.findByRole('alert')).toHaveTextContent('No connection. Try again.');
    server.now.says = null;
    await press('Restore Purchases');
    expect(await text('You’re on Pro now.')).toBeOnTheScreen();
  });

  test('cancelling Apple’s sign-in shows no error', async () => {
    shop();
    apple.syncs = async () => { throw refusal(ErrorCode.UserCancelled); };
    await open('/plans');
    await press('Restore Purchases');
    await wait(1);
    expect(screen.queryByRole('alert')).toBeNull();
    noText(NOTHING);
    expect(button('Restore Purchases')).toBeEnabled();
  });
});

describe('code plan now leads to the plans screen', () => {
  const full: Record<string, Answer> = {
    'POST /api/ads/connect': { status: 400, body: { problem: 'See https://punchymango.com/#pricing', code: 'plan' } },
    'POST /api/ads/use': { status: 400, body: { problem: 'Full', code: 'plan' } },
    'GET /api/ads': { body: adsAnswer({ logins: { metaads: [{ id: 'l1', name: 'sunny', ok: true }] }, adAccounts: [{ id: 'a1', platform: 'Meta', name: 'Hot sauce', used: true }, { id: 'a2', platform: 'Meta', name: 'Salsa', used: false }] }) },
  };
  const LINES = [['/connect', 'Connect TikTok', FIXED], ['/accounts', 'Use Salsa', `${FIXED} Stop using another one first.`]] as const;
  test.each(LINES)('on %s', async (page, tap, words) => {
    shop({}, full);
    await open(page);
    await press(tap);
    expect(await text(words)).toBeOnTheScreen();
    await press('See plans');
    await at('/plans');
  });

  test.each(LINES)('with buy: false, %s has the old line and nothing else', async (page, tap, words) => {
    shop({ buy: false }, full);
    await open(page);
    await press(tap);
    expect(await text(words)).toBeOnTheScreen();
    noButton('See plans');
  });

  test('an ad account that keeps its place isn’t about a bigger plan', async () => {
    shop({}, full);
    await open('/accounts');
    await press('Stop using Hot sauce');
    expect(await text(/keeps its place for now/)).toBeOnTheScreen();
    noButton('See plans');
  });

  test('with buy: false nothing leads to the plans, and a link there sells nothing', async () => {
    shop({ buy: false });
    apple.unfinished = [paid(TEN, MAYA_ID)];
    await open('/account');
    await text('maya@shop.example');
    noButton(/^Plans/);
    await act(async () => router.push('/plans'));
    expect(await text(FIXED)).toBeOnTheScreen();
    noButton(/^(Get|Change|Restore|Buy)/);
    noText(/€/);
    expect(Iap.fetchProducts).not.toHaveBeenCalled();
    expect(Iap.getPendingTransactionsIOS).not.toHaveBeenCalled();
  });

  const chat = async (code: string, problem: string, buy = true) => {
    shop({ buy }, { 'POST /api/chat': { status: 402, body: { problem, code } } });
    await open('/chat');
    await userEvent.type(await screen.findByLabelText('Your message'), 'How are my ads?');
    await press('Send');
    await text(problem);
  };
  const OUT = 'You’ve used your 30 messages. You get new ones on July 20.';
  const SHORT = 'There isn’t enough AI credit left for another message. You get new messages on July 20.';
  test.each([['limit', OUT, 'See plans', '/plans'], ['not_enough', SHORT, 'Get credit', '/credit']])('the chat’s %s line leads to the right screen', async (code, problem, title, path) => {
    await chat(code, problem);
    await press(title);
    await at(path);
  });
  test.each([['limit', OUT], ['not_enough', SHORT]])('with buy: false the chat’s %s line only says so', async (code, problem) => {
    await chat(code, problem, false);
    expect(button('OK')).toBeOnTheScreen();
    noButton(/^(See plans|Get credit)$/);
  });
});
