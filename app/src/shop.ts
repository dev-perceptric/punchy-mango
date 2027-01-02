import { useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { addNetworkStateListener } from 'expo-network';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useSyncExternalStore, type RefObject } from 'react';
import { AccessibilityInfo, AppState, type ScrollViewInstance } from 'react-native';

import { useCanBuy } from './about';
import { accountQuery } from './account';
import { adsQuery } from './ads';
import { api, BROKE, hasPass, inTime, onPersonSwitch, Problem, samePerson } from './api';
import { chatsQuery } from './chat';
import { creationsQuery } from './make';
import { comingIn, comingWords, PACKS, PLAN_PRODUCTS, planIn, type Coming } from './plans';
import { credit } from './say';
import * as store from './store';
import type { Bought, Product } from './store';
import type { Account, PurchaseTaken } from './types';

// Buying through Apple. One rule keeps money safe: a purchase is only finished at Apple once our server has it. Until then Apple gives it
// to the app again at every start. Who it's for is in what Apple signed, so it doesn't matter who is signed in when it's sent.

export const UNSENT = 'You’ve paid Apple, but it isn’t in your account yet. It’s safe, and we’ll keep trying.';
export const WAITING = 'Waiting for approval. Once it’s approved, you’ll get it here.';
export const UNREAD = 'We couldn’t read your plan from Apple, so you can’t change it here yet.';
export const notFound = (plan = '') => `We can’t find your ${plan} plan on this iPhone. It may be with another Apple Account, or a payment didn’t go through. You can check it at Apple.`.replace('  ', ' ');
const STARTS_LATER = 'That went through. Your new plan shows here as soon as it starts, and you keep what you have until then.';
const UP_TO_DATE = 'Your purchases are up to date.';
const NOTHING = 'There’s nothing to restore. Credit you bought stays in the account you bought it with.';
const FAILED = 'Apple couldn’t finish that. Try again in a moment.';
const AGAIN_NOW = 'You can buy it again now.';
const TURNED_OFF = 'Buying is turned off on this iPhone. You can change that in Settings, under Screen Time.';
// After these waits, something that's paid and not sent yet is tried again by itself. Then only at the next return, signal or start.
const AGAIN_MS = [30_000, 120_000, 600_000];
// Apple may never answer.
const APPLE_MS = 15_000;
// Apple's list can go without a plan for a moment after our server took it. After this the list is right.
const LATE_MS = 60_000;
const RESTORE = 'restore';
const AGAIN = 'again';

type About = 'plan' | 'credit';
type Words = { about: About; text: string; isBad: boolean };
type Now = {
  products: Product[] | null;
  /** Apple didn't say what's for sale. */
  hasNoPrices: boolean;
  /** The product that's being bought, or what else is going on. */
  going: string | null;
  /** The product someone else has to approve. */
  waiting: string | null;
  /** Paid, and our server couldn't take it yet. */
  unsent: Bought[];
  /** Our server couldn't take one more than once. */
  isStuck: boolean;
  /** The plans that run at Apple now, or null while that isn't known. */
  owned: Bought[] | null;
  /** Apple couldn't be asked for them the last time. */
  hasNoOwned: boolean;
  /** What the last purchase said about a plan that starts later. The account may not say it. */
  coming: Coming | null;
  words: Words | null;
};
/** What's about one person. */
const nobody = { going: null, waiting: null, unsent: [], isStuck: false, owned: null, hasNoOwned: false, coming: null, words: null };
let now: Now = { products: null, hasNoPrices: false, ...nobody };
const readers = new Set<() => void>();
function write(next: Partial<Now>) {
  now = { ...now, ...next };
  readers.forEach((reader) => reader());
}
const subscribe = (reader: () => void) => { readers.add(reader); return () => { readers.delete(reader); }; };

const aboutOf = (product: string): About => (planIn(product) ? 'plan' : 'credit');
/** An iPhone doesn't read out words that appear by themselves. */
const read = (words: string) => AccessibilityInfo.announceForAccessibility(words);
function tell(about: About, text: string, isBad = false) {
  write({ words: { about, text, isBad } });
  read(text);
}

type Outcome =
  | { is: 'taken'; plan: string; coming: Coming | null }
  /** Another account bought it. The server has given it to that one. */
  | { is: 'elsewhere'; words: string }
  /** The account that bought it was deleted, so nobody can get it any more. */
  | { is: 'gone'; words: string }
  /** Sending it again changes nothing. It isn't finished, because nobody got it. */
  | { is: 'refused'; words: string }
  /** `isAnswered` is false when nothing came back, such as without a signal. */
  | { is: 'later'; words: string; isAnswered: boolean };

// The server's codes that end it. One that's gone has to be finished: until then Apple gives the same credit again instead of selling more.
const ENDS = { other: 'elsewhere', gone: 'gone', bad: 'refused', test: 'refused', unknown: 'refused' } as const;
function outcomeOf(problem: unknown): Outcome {
  const { code = '', message, status } = problem instanceof Problem ? problem : new Problem(BROKE, 0);
  if (Object.hasOwn(ENDS, code)) return { is: ENDS[code as keyof typeof ENDS], words: message };
  return { is: 'later', words: message, isAnswered: status !== 0 };
}

type Sending = { work: Promise<Outcome>; isOver: boolean; isTaken: boolean; finishing: Promise<void> | null };
// What was sent for this person since the start, by the number of the payment. Only what has to be sent again leaves it.
let sends = new Map<string, Sending>();
// How often our server couldn't take each one. Several can ask for the same send, so it isn't counted where they wait for it.
let misses = new Map<string, number>();
let answers: QueryClient | null = null;
// Whether someone is signed in and can buy here.
let isOn = false;

/** Sends it once, however many ask: Apple's answer, Apple's message and the list of unfinished ones can all bring the same one. */
function send(bought: Bought, isAsked: boolean): Sending {
  const known = sends.get(bought.id);
  if (known && !(isAsked && known.isOver)) return known;
  const mine = sends;
  const isSame = samePerson();
  const one: Sending = {
    isOver: false,
    isTaken: false,
    finishing: null,
    work: api.post<PurchaseTaken>('/api/apple/purchase', { transaction: bought.signed }).then((said): Outcome => ({ is: 'taken', plan: said.plan, coming: comingIn(said) }), outcomeOf).then((outcome) => {
      one.isOver = true;
      one.isTaken = outcome.is === 'taken';
      if (outcome.is === 'later' && mine.get(bought.id) === one) {
        mine.delete(bought.id);
        if (outcome.isAnswered) misses.set(bought.id, (misses.get(bought.id) ?? 0) + 1);
      }
      if (outcome.is === 'taken' && isSame()) {
        const plan = planIn(bought.product);
        if (plan) write({ coming: outcome.coming });
        // One that's over, or that waits, isn't a plan they have.
        if (plan?.id === outcome.plan && (bought.until === null || bought.until > Date.now())) keepLate(bought);
        refresh();
      }
      return outcome;
    }),
  };
  sends.set(bought.id, one);
  return one;
}

/** Sends a purchase, and finishes it when the server has it. Null when someone else is here by then. `isPaidNow` is false for one that only comes back. */
async function handle(bought: Bought, { isAsked = false, isPaidNow = true } = {}): Promise<Outcome | null> {
  if (!hasPass()) return null;
  const isSame = samePerson();
  const one = send(bought, isAsked);
  const outcome = await one.work;
  // Also when they've signed out since: the server has it. When this goes wrong, the next look does it.
  if (['taken', 'elsewhere', 'gone'].includes(outcome.is)) await (one.finishing ??= store.finish(bought, aboutOf(bought.product) === 'plan').then(() => {}, () => { one.finishing = null; }));
  if (!isSame()) return null;
  const others = now.unsent.filter(({ id }) => id !== bought.id);
  if (outcome.is === 'later' && isPaidNow) {
    write({ unsent: [...others, bought], isStuck: now.isStuck || misses.get(bought.id)! > 1 });
    tryLater();
  } else if (others.length !== now.unsent.length) write({ unsent: others, isStuck: now.isStuck && others.length > 0 });
  return outcome;
}

/** Everything a purchase can change. */
function refresh() {
  for (const { queryKey } of [accountQuery, adsQuery, chatsQuery, creationsQuery]) answers?.invalidateQueries({ queryKey });
  readOwned();
}
// A plan our server just took, until Apple's list has it too. Without this it would look like one from another phone.
let late: Bought | null = null;
let lateTimer: ReturnType<typeof setTimeout> | undefined;
function endLate() {
  clearTimeout(lateTimer);
  late = null;
}
const withLate = (owned: Bought[]) => (late && !owned.some(({ id }) => id === late!.id) ? [late, ...owned] : owned);
function keepLate(bought: Bought) {
  endLate();
  late = bought;
  write({ owned: withLate(now.owned ?? []) });
  lateTimer = setTimeout(() => { endLate(); readOwned(); }, LATE_MS);
}

const askOwned = () => inTime(store.readOwned(), APPLE_MS);
let reads = 0;
let newest = 0;
/** The plans that run at Apple, or null when Apple didn't say. */
async function readOwned() {
  const isSame = samePerson();
  const mine = ++reads;
  const found = await askOwned().catch(() => null);
  if (!isSame()) return null;
  // Once Apple has had it, one that's missing after that is really gone.
  if (found?.some(({ id }) => id === late?.id)) endLate();
  const owned = found && withLate(found);
  // An older look can answer after a newer one.
  if (mine > newest) {
    newest = mine;
    write(owned ? { owned, hasNoOwned: false } : { hasNoOwned: true });
  }
  return owned;
}

let timer: ReturnType<typeof setTimeout> | undefined;
let tries = 0;
function tryLater() {
  if (timer !== undefined || tries >= AGAIN_MS.length) return;
  timer = setTimeout(() => { timer = undefined; sendUnfinished(); }, AGAIN_MS[tries++]);
}
function stopTrying() {
  clearTimeout(timer);
  timer = undefined;
}

const readUnfinished = async () => {
  const found = await store.readUnfinished().catch(() => []);
  return [...new Map([...now.unsent, ...found].map((one) => [one.id, one])).values()];
};
async function sendUnfinished() {
  if (!isOn || !hasPass()) return [];
  const isSame = samePerson();
  const found = await readUnfinished();
  if (!isSame()) return [];
  return Promise.all(found.map(async (bought) => ({ bought, outcome: await handle(bought) })));
}

/** At the start, after signing in, at every return and when the signal is back. */
async function look() {
  await store.open(heard).catch(() => {});
  if (!isOn) return;
  stopTrying();
  tries = 0;
  readOwned();
  await sendUnfinished();
}

/** Apple tells about a payment: a purchase, a renewal, or one that was approved. */
async function heard(bought: Bought) {
  // Without this it stays unfinished, and `look` finds it once someone is here.
  if (!isOn || !hasPass()) return;
  const isSame = samePerson();
  const outcome = await handle(bought);
  if (!isSame() || !outcome || now.waiting !== bought.product) return;
  write({ waiting: null });
  explain(bought, outcome);
}

const isMine = ({ account }: Bought, id: string | undefined) => account === null || account === id?.toLowerCase();
/** The plan that waits for its start, until they have it. */
const comingFor = (account: Account | undefined) => {
  const coming = comingIn(account?.plan?.waiting) ?? now.coming;
  return coming && coming.plan.id !== account?.plan?.id ? coming : null;
};
export function useComing(account: Account | undefined) {
  useSyncExternalStore(subscribe, () => now.coming);
  return comingFor(account);
}
/**
 * Where their plan from Apple is. Only `here` and `none` can buy one: on another Apple Account it would be a second plan next to the
 * first, which they'd both pay for.
 */
function planAt(account: Account | undefined, { owned, hasNoOwned }: Pick<Now, 'owned' | 'hasNoOwned'> = now) {
  if (account?.biller !== 'apple') return 'none';
  if (!owned) return hasNoOwned ? 'unread' : 'asking';
  // One that was bought in the App Store itself has no number in it.
  const isHere = owned.some((one) => { const plan = planIn(one.product); return plan && (one.account ? isMine(one, account.id) : plan.id === account.plan?.id); });
  return isHere ? 'here' : 'elsewhere';
}
/** Whether Apple goes on charging them for a plan, as far as we know. It can be one that didn't arrive yet, or a second one. */
export function usePaysApple(account: Account | undefined) {
  const { unsent, owned } = useSyncExternalStore(subscribe, () => now);
  const isTheirs = (one: Bought) => one.account !== null && Boolean(planIn(one.product)) && isMine(one, account?.id);
  return account?.biller === 'apple' || (account?.biller === 'stripe' && Boolean(account.twice)) || comingFor(account) !== null || unsent.some(isTheirs) || (owned ?? []).some((one) => isTheirs(one) && one.renews !== false);
}
const myAccount = () => answers?.getQueryData(accountQuery.queryKey);
const myId = () => myAccount()?.id;

/** Says what came of something they asked for. `asked` is the product they picked. */
function explain(bought: Bought, outcome: Outcome, asked = bought.product, wasThere = false) {
  const about = aboutOf(asked);
  if (outcome.is === 'later' && isMine(bought, myId())) return read(UNSENT);
  if (outcome.is !== 'taken') return tell(about, outcome.is === 'gone' && about === 'credit' ? `${outcome.words} ${AGAIN_NOW}` : outcome.words, true);
  const plan = planIn(asked);
  // The plans screen shows this for as long as it's true, so it's only read out here.
  if (plan && outcome.coming) return read(comingWords(outcome.coming));
  // For a smaller plan, Apple answers with the one that still runs.
  if (plan) return tell(about, outcome.plan === plan.id && bought.product === asked ? `You’re on ${plan.name} now.` : STARTS_LATER);
  const pack = PACKS.find(({ id }) => id === bought.product);
  tell(about, pack ? `${credit(pack.cents * bought.quantity)} of credit is ${wasThere ? 'already ' : ''}in your account.` : UP_TO_DATE);
}

/** One thing at a time, and the second of two taps does nothing. */
async function run(what: string, about: About, work: (isSame: () => boolean) => Promise<void>) {
  if (!isOn || now.going !== null) return;
  const isSame = samePerson();
  write({ going: what, words: null });
  try {
    await store.open(heard);
    await work(isSame);
  } catch (error) {
    // Closing Apple's sheet is never a problem.
    if (!isSame() || store.isCancelled(error) || store.isOpenAlready(error)) return;
    if (store.isWaiting(error)) {
      write({ waiting: what });
      read(WAITING);
    } else tell(about, store.isTurnedOff(error) ? TURNED_OFF : FAILED, true);
  } finally {
    if (isSame()) write({ going: null });
  }
}

const buy = (product: string) => run(product, aboutOf(product), async (isSame) => {
  const account = myId();
  const isPlan = aboutOf(product) === 'plan';
  // Without the number nobody could tell whose it is. And nobody pays again while something paid is still on its way.
  if (!account || now.unsent.some((one) => isMine(one, account))) return;
  if (isPlan) {
    const { biller } = myAccount()!;
    if (biller === 'stripe' || comingFor(myAccount())?.plan === planIn(product)) return;
    // They can have changed the Apple Account on this phone since it was read.
    if (biller === 'apple') {
      const owned = await readOwned();
      if (!isSame()) return;
      if (!owned) return now.owned ? tell('plan', UNREAD, true) : read(UNREAD);
      // The screen says this by itself.
      if (planAt(myAccount(), { owned, hasNoOwned: false }) === 'elsewhere') return read(notFound(myAccount()?.plan?.name));
    }
  }
  if (now.waiting === product) write({ waiting: null });
  const before = new Set([...sends].filter(([, one]) => one.isTaken).map(([id]) => id));
  const bought = await store.buy(product, isPlan, account);
  // Someone else is here now. It stays at Apple, and goes to the account it was bought with.
  if (!isSame()) return;
  const outcome = await handle(bought);
  if (outcome) explain(bought, outcome, product, before.has(bought.id));
});

const sendAgain = (about: About) => run(AGAIN, about, async (isSame) => {
  const mine = new Set(now.unsent.filter((one) => isMine(one, myId())).map(({ id }) => id));
  const all = await sendUnfinished();
  if (!isSame()) return;
  const { bought, outcome } = all.find((one) => mine.has(one.bought.id) && one.outcome) ?? {};
  if (bought && outcome) explain(bought, outcome);
});

const restore = (about: About) => run(RESTORE, about, async (isSame) => {
  await store.sync();
  const unfinished = await readUnfinished();
  const owned = await askOwned();
  if (!isSame()) return;
  const isNew = new Set(unfinished.map(({ id }) => id));
  const all = [...new Map([...owned, ...unfinished].map((one) => [one.id, one])).values()];
  if (!all.length) return tell(about, NOTHING);
  const outcomes = await Promise.all(all.map((bought) => handle(bought, { isAsked: true, isPaidNow: isNew.has(bought.id) })));
  if (!isSame()) return;
  const wrong = outcomes.find((outcome) => outcome && outcome.is !== 'taken');
  if (wrong && wrong.is !== 'taken') return tell(about, wrong.words, true);
  const plans = all.map(({ product }) => planIn(product));
  const on = plans.find((plan, i) => { const outcome = outcomes[i]; return plan && outcome?.is === 'taken' && outcome.plan === plan.id; });
  const coming = outcomes.find((outcome) => outcome?.is === 'taken' && outcome.coming);
  if (coming?.is === 'taken' && coming.coming) return read(comingWords(coming.coming));
  tell(about, on ? `You’re on ${on.name} now.` : UP_TO_DATE);
});

let loading: Promise<void> | null = null;
/** Reads the prices. They're Apple's, so they're the same for everyone on this phone. */
function load() {
  loading ??= (async () => {
    write({ hasNoPrices: false });
    try {
      await store.open(heard);
      const products = await store.readProducts([...PLAN_PRODUCTS, ...PACKS.map(({ id }) => id)]);
      if (!products.length) throw new Error('Nothing is for sale');
      write({ products });
    } catch {
      // Prices from a moment ago are still right, and Apple's sheet shows the price again.
      write({ hasNoPrices: !now.products });
    } finally { loading = null; }
  })();
  return loading;
}

onPersonSwitch(() => {
  sends = new Map();
  misses = new Map();
  endLate();
  stopTrying();
  tries = 0;
  write(nobody);
});

/** Sends what's paid for as long as the app runs, whatever page is open. */
export function useShopAtWork(canWork: boolean) {
  const client = useQueryClient();
  const isNeeded = useCanBuy() && canWork;
  useEffect(() => {
    if (!isNeeded) return;
    answers = client;
    isOn = true;
    look();
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') look(); });
    const signal = addNetworkStateListener(({ isConnected }) => { if (isConnected) look(); });
    return () => {
      isOn = false;
      stopTrying();
      back.remove();
      signal.remove();
    };
  }, [isNeeded, client]);
}

// Nobody says when a parent said no, so the line about waiting goes too. An approval still comes through.
const leave = () => { if (now.words || now.waiting) write({ words: null, waiting: null }); };

/** What a screen needs to sell plans or credit. `page` is what it scrolls in. */
export function useShop(about: About, page: RefObject<ScrollViewInstance | null>) {
  const canBuy = useCanBuy();
  const { data } = useQuery(accountQuery);
  const { products, hasNoPrices, going, waiting, unsent, isStuck, owned, hasNoOwned, words, coming } = useSyncExternalStore(subscribe, () => now);
  // What was said is about what they did on this page, so it's gone when they leave.
  useFocusEffect(useCallback(() => {
    if (canBuy) load();
    return leave;
  }, [canBuy]));
  const isWaiting = waiting !== null && aboutOf(waiting) === about;
  const byId = new Map(products?.map((one) => [one.id, one]));
  const mine = unsent.filter((one) => isMine(one, data?.id));
  const isUnsent = mine.length > 0;
  // What came of a tap shows at the top, and the button can be far below it.
  const shown = words?.about === about ? words : null;
  const isNotFound = about === 'plan' && planAt(data, { owned, hasNoOwned }) === 'elsewhere';
  const hasNews = shown !== null || isWaiting || isUnsent || coming !== null || isNotFound;
  useEffect(() => { if (hasNews) page.current?.scrollTo?.({ y: 0 }); }, [hasNews, shown, page]);
  return {
    state: !canBuy ? 'off' as const : going !== null ? 'busy' as const : waiting !== null ? 'waiting' as const : 'ready' as const,
    /** By product, with Apple's own price. */
    plans: byId,
    credit: PACKS.flatMap((pack) => { const product = byId.get(pack.id); return product ? [{ ...pack, price: product.price }] : []; }),
    isLoading: !products && !hasNoPrices,
    hasNoPrices,
    /** Which product is being bought. */
    going,
    isRestoring: going === RESTORE,
    isSendingAgain: going === AGAIN,
    isWaiting,
    isUnsent,
    /** For an email to us, once our server couldn't take it more than once. */
    stuck: isStuck && isUnsent && data ? { email: data.email, ids: mine.map(({ id }) => id) } : null,
    planAt: planAt(data, { owned, hasNoOwned }),
    readPlan: () => { readOwned(); },
    canPay: canBuy && Boolean(data?.id) && !isUnsent && going === null,
    /** Their plan at Apple, when this phone's App Store account has it. */
    owned: owned?.find((one) => one.account !== null && isMine(one, data?.id) && planIn(one.product)?.id === data?.plan?.id) ?? null,
    words: shown,
    buy,
    restore: () => restore(about),
    sendAgain: () => sendAgain(about),
    load,
  };
}
