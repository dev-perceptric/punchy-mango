// Plans and credit bought in the iPhone app, through Apple.
// Nothing counts because the phone says so. What comes in, from the phone or from Apple, has to be signed by Apple for our app. It only
// tells us where to look: what someone has is always read back from Apple, so a message that comes twice, late or in the wrong order
// can't give anyone too much. Who it's for is in the signed part too, as the app puts the account's number in every purchase.
import { createHash, createPrivateKey } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { addressOf } from './mail.mjs';
import { paidTo, PLANS } from './plans.mjs';

const BUNDLE = 'com.punchymango.app';
const CERTS = join(import.meta.dirname, 'apple-certs');
const HOUR_MS = 60 * 60_000; const DAY_MS = 24 * HOUR_MS;
// How long a plan goes on after its paid time while Apple tries the card again. The same as with Stripe.
const GRACE_MS = 3 * DAY_MS;
// Plans are looked at again after this long. The server does that every hour, so a message that never came is caught within 6 hours.
const LOOK_MS = 5 * HOUR_MS;
// Apple tries a card for 60 days. After that a plan only comes back when someone buys it again.
const TRIES_MS = 61 * DAY_MS;
// The real shop, and the one for tests, where everything is free. TestFlight and Apple's reviewer use that one.
const SHOPS = ['Production', 'Sandbox'];
// Apple keeps its messages for 180 days, and those of the test shop for 30. The first look goes back a month.
const KEPT_MS = { Production: 179 * DAY_MS, Sandbox: 29 * DAY_MS }; const FIRST_MS = 29 * DAY_MS;
// Each look for missed messages begins a little before the last one, so nothing falls in between.
const OVERLAP_MS = HOUR_MS;
// A missed message that can't be read is tried again for this long. After that the next look can begin later, without it.
const UNREAD_MS = 7 * DAY_MS;
// Apple counts as down after this many messages in a row without an answer.
const MOST_SILENT = 3;
// Apple's own number for a message. It's read before the signature is checked, as that can be what fails, so it's only used to know the
// message again. Without one it's a hash.
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const numberOf = (text) => {
  try { const { notificationUUID } = JSON.parse(Buffer.from(text.split('.')[1], 'base64url')); if (UUID.test(notificationUUID)) return notificationUUID; } catch { /* It isn't one of Apple's. */ }
  return createHash('sha256').update(String(text)).digest('hex').slice(0, 16);
};
const unreadOf = (shop) => `apple_unread:${shop}`;
const heardUntil = (shop) => `apple_heard:${shop}`;
// What Apple calls the state of a plan, and how its library says why something isn't right.
const ENDED = 2; const REVOKED = 5; const RENEWS = 1;
const ASK_LATER = 2; const OTHER_SHOP = [3, 4];

// Everything that's for sale in the app. Apple has the prices.
export const PRODUCTS = Object.assign(Object.create(null),
  ...Object.keys(PLANS).filter((plan) => PLANS[plan].month > 0).map((plan) => ({ [`com.punchymango.${plan}.month`]: { plan, yearly: false }, [`com.punchymango.${plan}.year`]: { plan, yearly: true } })),
  ...[10, 25, 50].map((dollars) => ({ [`com.punchymango.credit.${dollars}`]: { cents: dollars * 100 } })));

const no = (problem, code, status) => Object.assign(new Error(problem), { problem, code, status });
const bad = () => no('That purchase didn’t come through right. Try again.', 'bad', 400);
// `answer` is the number Apple answered with, if it did, and `why` is for our log. It never has anything about a person.
const down = (why, answer = null) => Object.assign(no('We can’t reach Apple right now. Your purchase is safe. Try again in a minute.', 'apple', 503), { answer, why });
const notYours = () => no('This purchase belongs to another Punchy Mango account, so nothing changed here. Sign in with the email you used when you bought it.', 'other', 409);

// Signing in with the old email can't work when that account was deleted. After `gone` the phone finishes the purchase and never sends it
// again, so it's only said when nobody can get it any more.
const ofDeleted = (plan) => no(plan ? 'This plan was bought with an account that was deleted, so nothing changed here. Cancel the plan in your iPhone’s settings, under Subscriptions. Once it has ended, you can buy it again.' : 'This credit was bought with an account that was deleted, so nothing changed here.', 'gone', 409);
const ofLeaving = () => no('This was bought with an account that’s being deleted right now, so nothing changed here. Try again in a few minutes.', 'deleting', 409);
const ofUnknown = () => no('We can’t find the account this was bought with, so nothing changed here. Write to support@punchymango.com.', 'unknown', 409);

// The people whose test purchases count, from settings with commas, semicolons, spaces or new lines in between.
export const testersIn = (...lists) => [...new Set(lists.flatMap((list) => (list ?? '').split(/[\s,;]+/)).map(addressOf).filter(Boolean))];

// What to tell someone who pays for more than one plan, or null. `bills` is what the store's `billsOf` gives.
export const twiceWords = ([counts, ...others]) => {
  const extra = others.find((bill) => !bill.leaving); if (!extra) return null;
  const where = extra.biller === 'apple' ? 'in your iPhone’s settings, under Subscriptions' : 'under “Card and bills” at punchymango.com/account';
  return `You’re paying for two plans. ${PLANS[counts.plan].name} is the one that counts now. To stop paying twice, cancel ${PLANS[extra.plan].name} ${where}.`;
};

// Apple's own library, one client and one verifier for each shop. Null when a setting is missing or wrong. The library is only loaded
// when everything is there.
export const openApple = async ({ issuerId, keyId, privateKey, appId, roots = null, online = true }) => {
  const missing = Object.entries({ APPLE_ISSUER_ID: issuerId, APPLE_KEY_ID: keyId, APPLE_PRIVATE_KEY: privateKey, APPLE_APP_ID: appId }).filter(([, value]) => !value).map(([name]) => name);
  if (missing.length) { console.log(`Buying in the iPhone app is off. Set ${missing.join(', ')} to switch it on.`); return null; }
  // Many hosts keep a setting on one line, with \n where a new line was.
  const key = privateKey.replaceAll('\\n', '\n'); const app = Number(appId);
  try { createPrivateKey(key); } catch { console.log('Buying in the iPhone app is off. APPLE_PRIVATE_KEY isn’t a key. It’s the whole text of the .p8 file.'); return null; }
  if (!Number.isSafeInteger(app)) { console.log('Buying in the iPhone app is off. APPLE_APP_ID has to be the app’s number at Apple.'); return null; }
  const { AppStoreServerAPIClient, SignedDataVerifier } = await import('@apple/app-store-server-library');
  const certs = roots ?? readdirSync(CERTS).map((name) => readFileSync(join(CERTS, name)));
  const forShops = (make) => Object.fromEntries(SHOPS.map((shop) => [shop, make(shop)]));
  return { api: forShops((shop) => new AppStoreServerAPIClient(key, keyId, issuerId, BUNDLE, shop)), verifier: forShops((shop) => new SignedDataVerifier(certs, online, shop, BUNDLE, app)) };
};

// `api` and `verifier` have one of Apple's clients and verifiers for each shop.
export const createApple = ({ store, api, verifier, testers = [], now = Date.now }) => {
  const testing = new Set(testers.map(addressOf).filter(Boolean));
  // What a signed text says and which shop signed it, or null when it isn't signed by Apple for our app.
  const check = async (how, text, shops = SHOPS) => {
    if (typeof text !== 'string' || !text) return null;
    for (const shop of shops) try { return { shop, said: await verifier[shop][how](text) }; } catch (error) {
      if (typeof error.status !== 'number') throw error;
      if (error.status === ASK_LATER) throw down('a signature couldn’t be checked');
      if (!OTHER_SHOP.includes(error.status)) return null;
    }
    return null;
  };
  // Only what the account itself bought counts, so nothing that's shared in a family.
  const productOf = (bought) => (['PURCHASED', undefined].includes(bought.inAppOwnershipType) ? PRODUCTS[bought.productId] ?? null : null);
  const idOf = (bought) => (PRODUCTS[bought.productId].plan ? bought.originalTransactionId : bought.transactionId);

  const ask = async (work) => { try { return await work(); } catch (error) { throw down([error.httpStatusCode ?? error.name, error.apiError].filter(Boolean).join(' '), error.httpStatusCode); } };
  // Says in the log why Apple couldn't be asked.
  const logged = async (work) => { try { return await work(); } catch (error) { if (error.why) console.error('Apple didn’t answer right:', error.why); throw error; } };
  const readBack = async (how, text, shop) => { const found = await check(how, text, [shop]); if (!(found?.said.signedDate > 0)) throw down('the answer wasn’t signed right'); return found.said; };
  const readCredit = async (shop, id) => {
    const bought = await readBack('verifyAndDecodeTransaction', (await ask(() => api[shop].getTransactionInfo(id))).signedTransactionInfo, shop);
    const product = productOf(bought); if (!product?.cents || bought.transactionId !== id) throw bad();
    const cents = product.cents * (bought.quantity ?? 1);
    const part = bought.revocationType === 'REFUND_PRORATED' ? Math.min(1, (bought.revocationPercentage ?? 100_000) / 100_000) : 1;
    return { bought, save: (owner) => store.setAppleCredit(owner, { id, shop, signed: bought.signedDate, cents, back: bought.revocationDate ? Math.round(cents * part) : 0 }) };
  };
  // Whether the plan before this one was refunded, and not taken back. It's only asked when that plan's account is gone, as we don't keep
  // that then. Apple counts a plan that grew into this one as upgraded.
  const wasRefunded = async (shop, id, from) => {
    let answer;
    try { answer = await ask(() => api[shop].getTransactionHistory(id, null, { endDate: from, productTypes: ['AUTO_RENEWABLE'], sort: 'DESCENDING' }, 'v2')); } catch (error) {
      // Apple does know the purchase itself. So a 404 here isn't passed on, as a missed message with one is dropped for good.
      throw error.answer === 404 ? down(error.why) : error;
    }
    const { signedTransactions } = answer; if (!Array.isArray(signedTransactions)) throw down('the history isn’t in the answer');
    const before = (await Promise.all(signedTransactions.map((text) => readBack('verifyAndDecodeTransaction', text, shop)))).filter((x) => x.originalTransactionId === id && x.purchaseDate < from).sort((x, y) => y.purchaseDate - x.purchaseDate)[0];
    return Boolean(before?.revocationDate) && !before.isUpgraded;
  };
  const readPlan = async (shop, id) => {
    const answer = await ask(() => api[shop].getAllSubscriptionStatuses(id));
    const last = (answer.data ?? []).flatMap((group) => group.lastTransactions ?? []).find((x) => x.originalTransactionId === id); if (!last) throw down('the plan isn’t in the answer');
    const bought = await readBack('verifyAndDecodeTransaction', last.signedTransactionInfo, shop); const next = await readBack('verifyAndDecodeRenewalInfo', last.signedRenewalInfo, shop);
    const product = productOf(bought); if (!product?.plan || bought.originalTransactionId !== id) throw bad();
    const { purchaseDate: from, expiresDate: ends } = bought; if (!(ends > from)) throw down('the plan has no time');
    const over = last.status === REVOKED || Boolean(bought.revocationDate); const renews = next.autoRenewStatus === RENEWS && last.status !== ENDED; const later = PRODUCTS[next.autoRenewProductId];
    // For a free trial, or any other time that cost nothing, there's no credit.
    const free = bought.offerDiscountType === 'FREE_TRIAL' || (Boolean(bought.offerType) && bought.price === 0);
    const afterRefund = bought.transactionReason !== 'RENEWAL' && store.gaveBefore(id) && await wasRefunded(shop, id, from);
    const plan = {
      id, period: bought.transactionId, shop, signed: Math.max(bought.signedDate, next.signedDate), over, renewal: bought.transactionReason === 'RENEWAL', plan: product.plan, yearly: product.yearly, free, afterRefund, leaving: !renews, from, ends,
      paidUntil: paidTo(from, ends), until: over ? Math.min(now(), ends) : renews ? ends + GRACE_MS : ends, later: renews && later?.plan && later !== product ? { plan: later.plan, extra: 0, yearly: later.yearly, at: ends } : null,
    };
    return { bought, save: (owner) => store.setApple(owner, plan) };
  };

  // Whose it is: the account Apple signed it for. Without one it's whoever has it already, and then whoever sends it first.
  const ownerOf = (bought, sender) => { const signedFor = bought.appAccountToken?.toLowerCase() ?? null; const known = store.appleOwner(idOf(bought)); return PRODUCTS[bought.productId].plan ? signedFor ?? known ?? sender : known ?? signedFor ?? sender; };
  // Nothing is given to an account that's gone or being deleted, and a test purchase only counts for a tester.
  const mayHave = (owner, shop, sender, plan = true) => {
    const buyer = owner && store.buyer(owner);
    if (!buyer) throw owner && owner === sender ? no('This account is being deleted.', 'deleting', 409) : store.isGone(owner) ? ofDeleted(plan) : store.isDeleting(owner) ? ofLeaving() : ofUnknown();
    if (shop !== 'Production' && !testing.has(addressOf(buyer.email))) throw no('This is a test purchase, so it doesn’t add anything here.', 'test', 403);
  };
  // Reads a purchase back from Apple and makes our side match. `sender` is who sent it from a phone, if anyone did.
  const settle = async (shop, given, sender = null) => {
    const plan = Boolean(PRODUCTS[given.productId].plan); mayHave(ownerOf(given, sender), shop, sender, plan);
    const { bought, save } = await (plan ? readPlan : readCredit)(shop, idOf(given));
    // A plan can have a new owner by now, and an account can be gone.
    const owner = ownerOf(bought, sender); mayHave(owner, shop, sender, plan); save(owner);
    if (sender && owner !== sender) throw notYours();
  };

  // A message from Apple. False when it isn't really from Apple. It only throws when Apple has to send it again.
  const hear = async (signedPayload) => {
    const message = await check('verifyAndDecodeNotification', signedPayload); if (!message) return false;
    const text = message.said.data?.signedTransactionInfo; if (!text) return true;
    const found = await check('verifyAndDecodeTransaction', text, [message.shop]); if (!found) return false;
    if (!productOf(found.said)) return true;
    try { await settle(found.shop, found.said); } catch (error) { if (!error.problem || error.status === 503) throw error; }
    return true;
  };
  // Reads the messages one shop couldn't deliver, a page at a time. One that can't be read doesn't hold up the others. It's remembered by
  // its number, and until it's read or a week old, each look starts at the same place. The same goes after a stop. It throws when Apple is down.
  const hearMissed = async (shop) => {
    const until = now(); const saved = Number(store.setting(heardUntil(shop))); const since = saved ? Math.max(saved - OVERLAP_MS, until - KEPT_MS[shop]) : until - FIRST_MS;
    const request = { startDate: since, endDate: until, onlyFailures: true }; let token = null; let all = true; let silent = 0;
    const before = JSON.parse(store.setting(unreadOf(shop)) ?? '{}'); const unread = {};
    const keep = (list) => store.setSetting(unreadOf(shop), JSON.stringify(list));
    do {
      const page = await logged(() => ask(() => api[shop].getNotificationHistory(token, request)));
      for (const { signedPayload } of page.notificationHistory ?? []) try { await hear(signedPayload); silent = 0; } catch (error) {
        // Apple doesn't know that purchase any more, and won't next time.
        if (error.answer === 404) continue;
        // These are about us and not about the message.
        if ([401, 403, 429].includes(error.answer)) { console.error('Apple didn’t answer right:', error.why); keep({ ...before, ...unread }); throw error; }
        const key = numberOf(signedPayload); const known = before[key]; unread[key] = known ?? until;
        if (until - unread[key] < UNREAD_MS) all = false;
        // One that failed before says nothing new about Apple, so the look always gets past it.
        if (known) continue;
        console.error('Couldn’t read one missed message from Apple. It’s tried again for a week:', error.why ?? error.code ?? error.name);
        if (!error.problem) continue;
        silent = error.answer === null ? silent + 1 : 0;
        if (error.answer >= 500 || silent >= MOST_SILENT) { keep({ ...before, ...unread }); throw error; }
      }
      token = page.hasMore ? page.paginationToken ?? null : null;
    } while (token);
    // Only the ones that are still there.
    keep(unread); if (all) store.setSetting(heardUntil(shop), String(until));
  };
  const look = async () => {
    for (const shop of SHOPS) try { await hearMissed(shop); } catch (error) {
      if (!error.problem) console.error('Couldn’t read the missed messages from Apple:', error.code ?? error.name);
      // One shop can say no, for example before the app is out. When Apple is down, the other one isn't asked either.
      if (!(error.answer >= 400 && error.answer < 500 && error.answer !== 429)) break;
    }
    for (const { id, shop, account } of store.appleToLook(now() - LOOK_MS, now() - TRIES_MS)) {
      try { mayHave(account, shop); const { bought, save } = await logged(() => readPlan(shop, id)); const owner = ownerOf(bought, account); mayHave(owner, shop); save(owner); } catch (error) { if (!error.problem) console.error('Couldn’t look at one plan from Apple again:', error.code ?? error.name); }
    }
  };
  let looking = null;

  return {
    products: PRODUCTS,
    // A purchase from the phone. The same one can be sent again, also to restore it. While the plan waits for the paid time of another
    // account on the same Apple ID, `next` is that plan and `starts` the end of that time.
    take: (account, transaction) => logged(async () => {
      const found = await check('verifyAndDecodeTransaction', transaction); if (!found || !productOf(found.said)) throw bad();
      await settle(found.shop, found.said, account);
      const { id: plan, waiting } = store.planOf(account); return { plan, cents: store.balance(account), ...waiting };
    }),
    hear: (signedPayload) => logged(() => hear(signedPayload)),
    // Hears what was missed, and looks at every plan again. A second one while it's still going is the same one.
    refresh: () => { looking ??= look().finally(() => { looking = null; }); return looking; },
  };
};
