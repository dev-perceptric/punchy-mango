import { deepLinkToSubscriptionsIOS, ErrorCode, fetchProducts, finishTransaction, getAvailablePurchases, getPendingTransactionsIOS, initConnection, purchaseUpdatedListener, requestPurchase, syncIOS, type Purchase, type PurchaseIOS } from 'expo-iap';

// The only file that talks to Apple's shop. What happens with a purchase is in shop.ts.

export type Product = { id: string; /** As Apple writes it, in the person's own currency. */ price: string; /** “a month”, or null for what's paid once. */ every: string | null };
export type Bought = {
  /** The number of this payment. Each renewal has its own. */
  id: string;
  product: string;
  /** What Apple signed, for our server. */
  signed: string;
  /** The number of the Punchy Mango account it was bought with. */
  account: string | null;
  quantity: number;
  /** When the paid time ends, for a plan. */
  until: number | null;
  /** Null when Apple doesn't say. */
  renews: boolean | null;
  /** The product it changes to at the next renewal. */
  next: string | null;
  raw: Purchase;
};

const boughtIn = (purchase: Purchase): Bought => {
  const { appAccountToken, expirationDateIOS, renewalInfoIOS } = purchase as PurchaseIOS;
  return {
    id: purchase.id, product: purchase.productId, signed: purchase.purchaseToken ?? '', account: appAccountToken?.toLowerCase() ?? null, quantity: purchase.quantity,
    until: expirationDateIOS ?? null, renews: renewalInfoIOS?.willAutoRenew ?? null, next: renewalInfoIOS?.pendingUpgradeProductId ?? null, raw: purchase,
  };
};

const every = (count: string | null | undefined, unit: string | null | undefined) => {
  if (!unit || unit === 'empty') return null;
  return Number(count ?? 1) === 1 ? `a ${unit}` : `every ${count} ${unit}s`;
};

let opening: Promise<unknown> | null = null;
/** Connects, and calls the listener with everything that's paid from then on. Only the first listener counts. It can be called again after it failed. */
export function open(listener: (bought: Bought) => void) {
  opening ??= (async () => {
    // Apple tells about a purchase as soon as there's a connection, so the listener comes first.
    const heard = purchaseUpdatedListener((purchase) => listener(boughtIn(purchase)));
    try {
      if (!(await initConnection())) throw new Error('No connection to the App Store');
    } catch (error) {
      heard.remove();
      opening = null;
      throw error;
    }
  })();
  return opening;
}

/** What's for sale. Anything Apple doesn't have is left out. */
export async function readProducts(ids: string[]): Promise<Product[]> {
  const found = (await fetchProducts({ skus: ids, type: 'all' })) ?? [];
  return found.map((one) => ({
    id: one.id,
    price: one.displayPrice,
    every: one.platform === 'ios' && one.type === 'subs' ? every(one.subscriptionPeriodNumberIOS, one.subscriptionPeriodUnitIOS) : null,
  }));
}

const codeOf = (error: unknown) => (error as { code?: unknown } | null)?.code;
export const isCancelled = (error: unknown) => codeOf(error) === ErrorCode.UserCancelled;
/** Apple's sheet is open already, which isn't a failure. */
export const isOpenAlready = (error: unknown) => codeOf(error) === ErrorCode.PurchaseInProgress;
/** Someone else, such as a parent, has to say yes first. */
export const isWaiting = (error: unknown) => codeOf(error) === ErrorCode.DeferredPayment;
export const isTurnedOff = (error: unknown) => codeOf(error) === ErrorCode.IapNotAvailable;

/** Opens Apple's sheet. `account` goes into what Apple signs. Nothing is finished by this. */
export async function buy(product: string, isPlan: boolean, account: string): Promise<Bought> {
  const got = await requestPurchase({ request: { apple: { sku: product, appAccountToken: account } }, type: isPlan ? 'subs' : 'in-app' });
  const one = Array.isArray(got) ? got[0] : got;
  if (!one) throw new Error('Apple gave no purchase');
  return boughtIn(one);
}

/** What's paid and not finished. */
export const readUnfinished = async () => (await getPendingTransactionsIOS()).map(boughtIn);
/** The plans that run now, for whoever is signed in to the App Store. */
export const readOwned = async () => (await getAvailablePurchases()).map(boughtIn);
/** Reads everything from Apple again. It can ask for their Apple password, so only after a tap. */
export const sync = async () => { await syncIOS(); };
/** Tells Apple that it arrived. After this Apple never gives it again, so only once our server has it. */
export const finish = ({ raw }: Bought, isPlan: boolean) => finishTransaction({ purchase: raw, isConsumable: !isPlan });
/** Apple's own page for changing or cancelling a plan. */
export const manage = () => deepLinkToSubscriptionsIOS();
