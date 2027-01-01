// What's for sale in the app, and what each plan gives. The prices are Apple's and never written here.
// shop.test.tsx checks the numbers against server/plans.mjs, and the ids against server/apple.mjs.

import { day } from './say';
import type { Waits } from './types';

export type PlanId = 'plus' | 'pro' | 'agency';
export type Plan = { id: PlanId; name: string; adAccounts: number; /** In cents, each month. */ credit: number; /** In the chat, each month. */ messages: number };

/** From small to big. All of them come without a limit on tasks. */
export const PLANS: Plan[] = [
  { id: 'plus', name: 'Plus', adAccounts: 3, credit: 500, messages: 150 },
  { id: 'pro', name: 'Pro', adAccounts: 10, credit: 2000, messages: 500 },
  { id: 'agency', name: 'Agency', adAccounts: 25, credit: 4000, messages: 1000 },
];
export type Every = 'month' | 'year';
export const productFor = (plan: PlanId, every: Every) => `com.punchymango.${plan}.${every}`;

/** A plan that's paid and starts later, out of what the server said, or null. */
export type Coming = { plan: Plan; starts: number };
export const comingIn = ({ next, starts }: Waits = {}): Coming | null => {
  const plan = PLANS.find(({ id }) => id === next);
  return plan && starts ? { plan, starts } : null;
};
// The server can need a few hours to hand it over once its time has come.
export const comingWords = ({ plan, starts }: Coming) => `Your ${plan.name} plan starts ${starts > Date.now() ? `on ${day(starts)}` : 'soon'}.`;

/** Credit to buy, with how much it is in cents. */
export const PACKS = [10, 25, 50].map((size) => ({ id: `com.punchymango.credit.${size}`, cents: size * 100 }));

export const PLAN_PRODUCTS = PLANS.flatMap(({ id }) => [productFor(id, 'month'), productFor(id, 'year')]);
/** Which plan a product is, or null for credit. */
export const planIn = (product: string) => PLANS.find(({ id }) => product.startsWith(`com.punchymango.${id}.`)) ?? null;
