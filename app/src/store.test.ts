import { paid } from '../__mocks__/expo-iap';
import type * as Store from './store';

// store.ts with the real expo-iap, which only gets a made-up iPhone under it. So this also says whether the stand-in in __mocks__,
// which the screen tests use, behaves like the package.
type Heard = (payload: unknown) => void;
const iPhone = {
  ERROR_CODES: {},
  heard: {} as Record<string, Heard | undefined>,
  addListener: jest.fn((name: string, listener: Heard) => { iPhone.heard[name] = listener; return { remove: () => { iPhone.heard[name] = undefined; } }; }),
  initConnection: jest.fn(async () => true),
  fetchProducts: jest.fn(async (_: object): Promise<unknown[]> => []),
  requestPurchase: jest.fn(async (_: object): Promise<unknown> => null),
  finishTransaction: jest.fn(async (_: object, _isConsumable: boolean) => true),
  getPendingTransactionsIOS: jest.fn(async (): Promise<unknown> => []),
  getAvailableItems: jest.fn(async (..._: unknown[]): Promise<unknown> => []),
  syncIOS: jest.fn(async () => true),
  deepLinkToSubscriptionsIOS: jest.fn(async () => true),
  claimFirstPurchaseNotice: jest.fn(async () => false),
};
// What the iPhone's side throws: Expo only carries a code and a message, and the package puts the rest in the message.
const nativeError = (code: string) => Object.assign(new Error(`It failed OPENIAP_ERROR_JSON:${JSON.stringify({ code, message: 'It failed', platform: 'ios' })} (at Module.swift:1)`), { code: 'ERR' });

let store: typeof Store;
beforeEach(() => {
  jest.resetModules();
  jest.clearAllMocks();
  iPhone.heard = {};
  (globalThis as unknown as { expo: { modules: Record<string, unknown> } }).expo.modules.ExpoIap = iPhone;
  jest.doMock('expo-iap', () => jest.requireActual('expo-iap'));
  store = jest.requireActual('./store');
});

const TEN = 'com.punchymango.credit.10';
const PRO = 'com.punchymango.pro.month';

test('it listens before it connects, once, and tries again after a failure', async () => {
  const listener = jest.fn();
  iPhone.initConnection.mockImplementationOnce(async () => { throw nativeError('init-connection'); });
  await expect(store.open(listener)).rejects.toThrow();
  iPhone.initConnection.mockImplementationOnce(async () => { expect(iPhone.heard['purchase-updated']).toBeDefined(); return true; });
  await store.open(listener);
  await store.open(listener);
  expect(iPhone.initConnection).toHaveBeenCalledTimes(2);
  iPhone.heard['purchase-updated']!(paid(TEN, 'MAYA-1'));
  expect(listener.mock.calls).toEqual([[expect.objectContaining({ product: TEN, account: 'maya-1', quantity: 1 })]]);
});

test('products come with Apple’s price and period, and what Apple doesn’t have is left out', async () => {
  const product = (id: string, more: object) => ({ id, platform: 'ios', displayPrice: '€9.99', ...more });
  iPhone.fetchProducts.mockResolvedValueOnce([
    product(PRO, { type: 'subs', subscriptionPeriodNumberIOS: '1', subscriptionPeriodUnitIOS: 'month' }), product('half', { type: 'subs', subscriptionPeriodNumberIOS: '6', subscriptionPeriodUnitIOS: 'month' }), product(TEN, { type: 'in-app' }),
  ]);
  expect(await store.readProducts([PRO, 'half', TEN, 'unknown'])).toEqual([{ id: PRO, price: '€9.99', every: 'a month' }, { id: 'half', price: '€9.99', every: 'every 6 months' }, { id: TEN, price: '€9.99', every: null }]);
});

test('a purchase carries the account, comes back signed and isn’t finished by that', async () => {
  const bought = paid(TEN, 'maya-1');
  iPhone.requestPurchase.mockResolvedValueOnce(bought);
  const got = await store.buy(TEN, false, 'maya-1');
  expect(got).toMatchObject({ id: bought.id, signed: bought.purchaseToken, account: 'maya-1' });
  expect(iPhone.requestPurchase.mock.calls).toEqual([[{ type: 'in-app', request: { apple: expect.objectContaining({ sku: TEN, appAccountToken: 'maya-1' }) } }]]);
  expect(JSON.stringify(iPhone.requestPurchase.mock.calls)).not.toMatch(/Automatically/);
  expect(iPhone.finishTransaction).not.toHaveBeenCalled();
  await store.finish(got, false);
  expect(iPhone.finishTransaction.mock.calls).toEqual([[bought, true]]);
});

test.each([['user-cancelled', 'isCancelled'], ['deferred-payment', 'isWaiting'], ['purchase-in-progress', 'isOpenAlready'], ['iap-not-available', 'isTurnedOff'], ['network-error', null]] as const)('%s from the iPhone is known as %s', async (code, known) => {
  iPhone.requestPurchase.mockRejectedValueOnce(nativeError(code));
  const error = await store.buy(PRO, true, 'maya-1').catch((wrong: unknown) => wrong);
  const names = ['isCancelled', 'isWaiting', 'isOpenAlready', 'isTurnedOff'] as const;
  expect(names.filter((name) => store[name](error))).toEqual(known ? [known] : []);
});

test('unfinished and running ones are read, the sign-in at Apple can be cancelled, and Apple’s page opens', async () => {
  const renewal = paid(PRO, 'maya-1', { expirationDateIOS: 5, renewalInfoIOS: { willAutoRenew: true, pendingUpgradeProductId: TEN } });
  iPhone.getPendingTransactionsIOS.mockResolvedValueOnce([renewal]);
  expect(await store.readUnfinished()).toEqual([expect.objectContaining({ id: renewal.id, until: 5, renews: true, next: TEN })]);
  iPhone.getAvailableItems.mockResolvedValueOnce([renewal]);
  expect(await store.readOwned()).toEqual([expect.objectContaining({ id: renewal.id })]);
  // Only the plans that run now, and nothing of it goes to the listeners.
  expect(iPhone.getAvailableItems.mock.calls).toEqual([[false, true]]);
  iPhone.syncIOS.mockRejectedValueOnce(nativeError('user-cancelled'));
  expect(store.isCancelled(await store.sync().catch((wrong: unknown) => wrong))).toBe(true);
  await store.manage();
  expect(iPhone.deepLinkToSubscriptionsIOS).toHaveBeenCalledTimes(1);
});

test('the stand-in gives a purchase to the listener and to the one who asked, like the package', async () => {
  const fake = jest.requireActual<typeof import('../__mocks__/expo-iap')>('../__mocks__/expo-iap');
  const heard = jest.fn();
  fake.purchaseUpdatedListener(heard);
  await fake.initConnection();
  const got = await fake.requestPurchase({ request: { apple: { sku: TEN, appAccountToken: 'maya-1' } }, type: 'in-app' });
  expect(heard).toHaveBeenCalledWith(got);
  expect(fake.apple.unfinished).toEqual([got]);
});
