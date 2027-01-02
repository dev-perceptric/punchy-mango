// A made-up App Store, so tests never ask Apple for anything. What it exports has the package's own types, so tsc notices when they change.
import type * as Real from 'expo-iap';

// The codes are the package's own.
export const { ErrorCode } = jest.requireActual<typeof Real>('expo-iap/build/types');

type PurchaseIOS = Real.PurchaseIOS;
const PRICES: Record<string, string> = {
  'com.punchymango.plus.month': '€31.99', 'com.punchymango.plus.year': '€319.99', 'com.punchymango.pro.month': '€104.99', 'com.punchymango.pro.year': '€1,049.99',
  'com.punchymango.agency.month': '€209.99', 'com.punchymango.agency.year': '€2,099.99', 'com.punchymango.credit.10': '€11.99', 'com.punchymango.credit.25': '€29.99', 'com.punchymango.credit.50': '€59.99',
};
const isPlan = (id: string) => !id.includes('.credit.');
const productOf = (id: string) => ({
  id, title: id, description: '', displayName: id, displayNameIOS: id, currency: 'EUR', displayPrice: PRICES[id], platform: 'ios', type: isPlan(id) ? 'subs' : 'in-app', typeIOS: isPlan(id) ? 'auto-renewable-subscription' : 'consumable',
  isFamilyShareableIOS: false, jsonRepresentationIOS: '{}',
  ...(isPlan(id) && { subscriptionPeriodNumberIOS: '1', subscriptionPeriodUnitIOS: id.endsWith('.year') ? 'year' : 'month' }),
}) as unknown as Real.Product & Real.ProductSubscription;

let n = 0;
/** Something paid for at Apple. */
export const paid = (productId: string, appAccountToken: string | null, more: Partial<PurchaseIOS> = {}): PurchaseIOS => {
  const id = String(2000 + ++n);
  return {
    id, transactionId: id, productId, appAccountToken, purchaseToken: `signed.${id}`, purchaseState: 'purchased', store: 'apple', storeId: 'apple', quantity: 1,
    isAutoRenewing: isPlan(productId), transactionDate: Date.now(), ...more,
  };
};
/** The error the package throws, with its code. */
export const refusal = (code: Real.ErrorCode) => Object.assign(new Error(code), { code });

type Sheet = (product: string, token: string | null) => Promise<PurchaseIOS>;
const fresh = () => ({
  /** What Apple has for sale, or null when it can't be reached. */
  sells: Object.keys(PRICES) as string[] | null,
  /** Paid for, and not finished yet. */
  unfinished: [] as PurchaseIOS[],
  /** The plans that run now. */
  owned: [] as PurchaseIOS[],
  /** The ids of what was finished. */
  finished: [] as string[],
  /** What someone does in Apple's sheet. It answers what was bought, or throws. Like StoreKit, it gives credit that isn't finished yet again instead of selling more. */
  sheet: (async (product, token) => apple.unfinished.find((one) => one.productId === product && !isPlan(product)) ?? paid(product, token)) as Sheet,
  syncs: async () => true,
});
/** For tests to look in and change. */
export const apple = fresh();
// The app connects once for as long as it runs, so this stays for a new Apple.
const listeners = new Set<(purchase: Real.Purchase) => void>();
let isOpen = false;
export const newApple = () => {
  Object.assign(apple, fresh());
  [initConnection, fetchProducts, requestPurchase, finishTransaction, getPendingTransactionsIOS, getAvailablePurchases, syncIOS, deepLinkToSubscriptionsIOS].forEach((one) => one.mockClear());
};
/** Apple tells the app about a purchase, such as a renewal. */
export const arrives = (purchase: PurchaseIOS) => {
  if (!apple.unfinished.some(({ id }) => id === purchase.id)) apple.unfinished.push(purchase);
  if (isPlan(purchase.productId)) apple.owned = [purchase];
  // Nothing is heard before the app has connected.
  if (isOpen) [...listeners].forEach((heard) => heard(purchase));
};

export const initConnection = jest.fn<ReturnType<typeof Real.initConnection>, Parameters<typeof Real.initConnection>>(async () => { isOpen = true; return true; });
export const purchaseUpdatedListener = ((listener) => { listeners.add(listener); return { remove: () => { listeners.delete(listener); } }; }) as typeof Real.purchaseUpdatedListener;
export const fetchProducts = jest.fn<ReturnType<typeof Real.fetchProducts>, Parameters<typeof Real.fetchProducts>>(async ({ skus, type }) => {
  if (!apple.sells) throw refusal(ErrorCode.NetworkError);
  return skus.filter((id) => apple.sells!.includes(id) && (type === 'all' || isPlan(id) === (type === 'subs'))).map(productOf);
});
export const requestPurchase = jest.fn<ReturnType<typeof Real.requestPurchase>, Parameters<typeof Real.requestPurchase>>(async ({ request }) => {
  const { sku, appAccountToken = null } = request.apple!;
  const bought = await apple.sheet(sku, appAccountToken);
  // The package tells its listeners too.
  arrives(bought);
  return bought;
});
export const finishTransaction = jest.fn<ReturnType<typeof Real.finishTransaction>, Parameters<typeof Real.finishTransaction>>(async ({ purchase }) => {
  apple.finished.push(purchase.id);
  apple.unfinished = apple.unfinished.filter(({ id }) => id !== purchase.id);
});
export const getPendingTransactionsIOS = jest.fn<ReturnType<typeof Real.getPendingTransactionsIOS>, []>(async () => [...apple.unfinished]);
export const getAvailablePurchases = jest.fn<ReturnType<typeof Real.getAvailablePurchases>, Parameters<typeof Real.getAvailablePurchases>>(async () => [...apple.owned]);
export const syncIOS = jest.fn<ReturnType<typeof Real.syncIOS>, []>(async () => apple.syncs());
export const deepLinkToSubscriptionsIOS = jest.fn<ReturnType<typeof Real.deepLinkToSubscriptionsIOS>, []>(async () => {});
