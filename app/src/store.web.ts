// Only for looking at screens in a browser, which has no App Store. Files ending in .web.ts never go into an iPhone build.
// The one who looks puts the made-up shop in the tab first, so no price is written here.
import type { Bought, Product } from './store';

type Look = { products?: Product[]; owned?: Bought[]; unfinished?: Bought[]; says?: 'cancelled' | 'waiting' };
const look = (): Look => JSON.parse(window.sessionStorage.getItem('web-look-shop') ?? '{}');
const is = (what: string) => (error: unknown) => (error as Error | null)?.message === what;

export const open = async () => {};
export const readProducts = async (ids: string[]) => {
  const { products } = look();
  if (!products) throw new Error('No shop');
  return products.filter(({ id }) => ids.includes(id));
};
export const isCancelled = is('cancelled');
export const isOpenAlready = () => false;
export const isWaiting = is('waiting');
export const isTurnedOff = () => false;
export const buy = async (product: string, _isPlan: boolean, account: string): Promise<Bought> => {
  const { says } = look();
  if (says) throw new Error(says);
  return { id: product, product, signed: 'look', account, quantity: 1, until: null, renews: null, next: null, raw: {} as Bought['raw'] };
};
export const readUnfinished = async () => look().unfinished ?? [];
export const readOwned = async () => look().owned ?? [];
export const sync = async () => {};
export const finish = async () => {};
export const manage = async () => {};
