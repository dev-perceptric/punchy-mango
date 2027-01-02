import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { generateKeyPairSync, randomUUID } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { createApp } from './app.mjs';
import { createApple, openApple, PRODUCTS, testersIn, twiceWords } from './apple.mjs';
import { createBilling } from './billing.mjs';
import { addMonths, PLANS } from './plans.mjs';
import { openStore } from './store.mjs';

const HOUR = 60 * 60_000; const DAY = 24 * HOUR;
const BUNDLE = 'com.punchymango.app';
const id = (plan, yearly = false) => `com.punchymango.${plan}.${yearly ? 'year' : 'month'}`;
const refuses = (code, status) => (error) => { assert.equal(error.code, code); assert.equal(error.status, status); assert.ok(error.problem); return true; };

// A stand-in for Apple's shop. What it signs reads `signed|head.{...}.name`, with the middle packed as Apple does, and its verifier and API have the shape of Apple's library.
const setUp = (t) => {
  const logged = []; t.mock.method(console, 'error', (...words) => { logged.push(words.join(' ')); });
  const at = { now: Date.UTC(2027, 0, 5, 12) }; const now = () => at.now; const path = join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db'); const store = openStore(path, { now }); const raw = new DatabaseSync(path); t.after(() => { raw.close(); store.close(); });
  const has = { down: false, checkDown: false, subs: {}, credits: {}, asked: [], hold: null, missed: { Production: [], Sandbox: [] }, pages: [], page: 20 }; let n = 1000;
  const sign = (body) => `signed|head.${Buffer.from(JSON.stringify({ signedDate: at.now, ...body })).toString('base64url')}.name`; const not = (status) => Object.assign(new Error('not verified'), { status });
  const check = (shop, where) => async (value) => { if (has.checkDown) throw not(2); if (typeof value !== 'string' || !value.startsWith('signed|')) throw not(1); const body = JSON.parse(Buffer.from(value.split('.')[1] ?? '', 'base64url')); const about = where(body); if (about.bundleId !== undefined && about.bundleId !== BUNDLE) throw not(3); if (about.environment !== shop) throw not(shop === 'Production' && body.data ? 3 : 4); return body; };
  const verifierFor = (shop) => ({ verifyAndDecodeTransaction: check(shop, (b) => b), verifyAndDecodeRenewalInfo: check(shop, (b) => b), verifyAndDecodeNotification: check(shop, (b) => b.data ?? b) });
  const open = (what) => { has.asked.push(what); if (has.down) throw Object.assign(new Error(), { httpStatusCode: 500 }); }; const lost = () => Object.assign(new Error(), { httpStatusCode: 404 });
  const statusOf = (s) => ({ bundleId: BUNDLE, data: [{ lastTransactions: [{ originalTransactionId: 'another', status: 2, signedTransactionInfo: 'x', signedRenewalInfo: 'x' }, { originalTransactionId: s.tx.originalTransactionId, status: s.status, signedTransactionInfo: sign(s.tx), signedRenewalInfo: sign(s.renewal) }] }] });
  const apiFor = (shop) => ({
    async getAllSubscriptionStatuses(any) { open(`${shop} plan ${any}`); const s = has.subs[any]; if (s?.tx.environment !== shop) throw lost(); const said = statusOf(s); await has.hold?.(any); return said; },
    // Everything Apple couldn't deliver, a page at a time.
    async getNotificationHistory(token, request) { has.pages.push({ shop, token, request: { ...request } }); if (has.down) throw Object.assign(new Error(), { httpStatusCode: 500 }); await has.hold?.('history'); assert.equal(request.onlyFailures, true); const all = has.missed[shop].filter((x) => x.at >= request.startDate && x.at <= request.endDate); const from = Number(token ?? 0); const upTo = from + has.page; return { notificationHistory: all.slice(from, upTo).map((x) => ({ signedPayload: x.signedPayload, sendAttempts: [] })), hasMore: all.length > upTo, paginationToken: all.length > upTo ? String(upTo) : undefined }; },
    async getTransactionHistory(any, revision, request, version) { open(`${shop} history ${any}`); assert.deepEqual([revision, version, request.productTypes, request.sort], [null, 'v2', ['AUTO_RENEWABLE'], 'DESCENDING']); const s = has.subs[any]; if (s?.tx.environment !== shop) throw lost(); return { hasMore: false, signedTransactions: [s.tx, ...(s.past ?? []).toReversed()].filter((x) => x.purchaseDate < request.endDate).map(sign) }; },
    async getTransactionInfo(any) { open(`${shop} credit ${any}`); const x = has.credits[any]; if (x?.environment !== shop) throw lost(); const said = { signedTransactionInfo: sign(x) }; await has.hold?.(any); return said; },
  });
  const both = (make) => ({ Production: make('Production'), Sandbox: make('Sandbox') });
  const api = both(apiFor); const make = (testers = ['Tess@shop.example', 'review@shop.example', undefined, '']) => createApple({ store, api, verifier: both(verifierFor), testers, now }); const apple = make();
  const person = (name) => store.signIn(`${name}@shop.example`, `pms_${name}`, at.now + 900 * DAY);
  const maya = person('maya'); const sam = person('sam');
  // What people do in Apple's shop. Nothing of it reaches us until `take` or `tell`.
  const buy = (owner, product, more = {}) => { n += 1; const tx = { transactionId: String(n), originalTransactionId: String(n), bundleId: BUNDLE, environment: 'Production', productId: product, appAccountToken: owner ?? undefined, purchaseDate: at.now, originalPurchaseDate: at.now, inAppOwnershipType: 'PURCHASED', transactionReason: 'PURCHASE', quantity: 1, type: 'Consumable', ...more }; has.credits[tx.transactionId] = tx; return tx; };
  const endOf = (from, product) => addMonths(from, product.endsWith('year') ? 12 : 1);
  const subscribe = (owner, product, more = {}) => { const tx = { ...buy(owner, product, more), type: 'Auto-Renewable Subscription', expiresDate: endOf(at.now, product) }; delete has.credits[tx.transactionId]; const s = { status: 1, tx, renewal: { originalTransactionId: tx.originalTransactionId, environment: tx.environment, productId: product, autoRenewProductId: product, autoRenewStatus: 1 } }; has.subs[tx.originalTransactionId] = s; return s; };
  // A new period in the same subscription: a renewal, or a bigger plan that starts at once.
  const next = (s, product, from, transactionReason, more = {}) => { n += 1; (s.past ??= []).push({ ...s.tx, ...(transactionReason === 'PURCHASE' && s.status === 1 && from < s.tx.expiresDate ? { isUpgraded: true } : {}) }); s.status = 1; s.tx = { ...s.tx, transactionId: String(n), productId: product, purchaseDate: from, expiresDate: endOf(from, product), transactionReason, ...more }; s.renewal = { ...s.renewal, productId: product, autoRenewProductId: product, isInBillingRetryPeriod: undefined }; return s; };
  const renew = (s) => next(s, s.renewal.autoRenewProductId, s.tx.expiresDate, 'RENEWAL'); const bigger = (s, product, more) => next(s, product, at.now, 'PURCHASE', more);
  const jws = (x) => sign(x.tx ?? x); const messageOf = (x, type = 'DID_RENEW') => sign({ notificationType: type, notificationUUID: randomUUID(), data: { bundleId: BUNDLE, environment: (x.tx ?? x).environment, signedTransactionInfo: jws(x), ...(x.renewal ? { signedRenewalInfo: sign(x.renewal) } : {}) } });
  const lines = () => raw.prepare('select account, kind, ref, cents from entries order by rowid').all().map((x) => ({ ...x }));
  return { at, api, store, raw, path, has, logged, apple, make, person, maya, sam, buy, subscribe, renew, bigger, jws, messageOf, sign, lines, take: (who, x) => apple.take(who, jws(x)), tell: (x, type) => apple.hear(messageOf(x, type)), plan: (who = maya) => store.planOf(who), miss: (x, type) => has.missed[(x.tx ?? x).environment].push({ at: at.now, signedPayload: messageOf(x, type) }), everything: () => JSON.stringify(['accounts', 'entries', 'apple'].map((table) => raw.prepare(`select * from ${table}`).all())),
    spend: (cents, who = maya) => assert.ok(store.start({ account: who, kind: 'picture', model: 'm', cents, usd: 0.01 }, { mostWorking: 99, dailyUsd: 99 }).ok),
    stripe: (who, plan, more = {}) => store.setBilling(who, { sub: `sub_${who}`, plan, extra: 0, yearly: false, leaving: false, from: at.now, paidUntil: addMonths(at.now, 1), until: addMonths(at.now, 1) + 3 * DAY, later: null, ...more }) };
};
const serve = async (t, s, more = {}) => {
  const app = createApp({ store: s.store, studio: { models: () => [], list: () => [] }, apple: s.apple, site: join(import.meta.dirname, '..'), folder: tmpdir(), publicUrl: 'https://p.example', ...more }); await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => { app.closeAllConnections(); app.close(); });
  return async (method, path, body, headers = {}) => { const r = await fetch(`http://127.0.0.1:${app.address().port}${path}`, { method, headers, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) }); return { status: r.status, body: await r.json() }; };
};

test('there are nine things to buy, and each plan is one of ours', () => {
  assert.deepEqual(Object.keys(PRODUCTS).sort(), ['com.punchymango.agency.month', 'com.punchymango.agency.year', 'com.punchymango.credit.10', 'com.punchymango.credit.25', 'com.punchymango.credit.50', 'com.punchymango.plus.month', 'com.punchymango.plus.year', 'com.punchymango.pro.month', 'com.punchymango.pro.year']);
  assert.deepEqual([10, 25, 50].map((x) => PRODUCTS[`com.punchymango.credit.${x}`].cents), [1000, 2500, 5000]);
});

test('buying a plan gives it with this month’s credit, and sending it again changes nothing', async (t) => {
  const s = setUp(t); const pro = s.subscribe(s.maya, id('pro')); assert.deepEqual(await s.take(s.maya, pro), { plan: 'pro', cents: 2000 }); const before = s.everything();
  assert.equal(s.store.billingOf(s.maya).biller, 'apple'); assert.equal(s.store.billingOf(s.maya).sub, null); assert.equal(s.plan().adAccounts, 10);
  // Restore is the same purchase sent once more.
  await s.take(s.maya, pro); await s.tell(pro, 'SUBSCRIBED'); assert.equal(s.everything(), before); assert.deepEqual(s.logged, []);
});

test('E71: the app closes before we hear, and the next start or Apple’s own message finishes it', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); s.at.now += HOUR; assert.equal(await s.tell(plus, 'SUBSCRIBED'), true); assert.equal(s.plan().id, 'plus'); await s.take(s.maya, plus); assert.equal(s.plan().monthlyLeft, 500);
  const credit = s.buy(s.sam, 'com.punchymango.credit.10'); s.at.now += DAY; assert.deepEqual(await s.take(s.sam, credit), { plan: 'free', cents: 1000 });
});

test('a renewal brings a new month, and a year brings credit every month', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); s.spend(400); s.at.now = plus.tx.expiresDate; s.renew(plus); await s.tell(plus); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['plus', 500]); await s.tell(plus); assert.equal(s.plan().monthlyLeft, 500);
  const year = s.subscribe(s.sam, id('pro', true)); await s.take(s.sam, year); let given = 0; for (let m = 1; m < 12; m += 1) { s.at.now = addMonths(year.tx.purchaseDate, m); s.spend(2000, s.sam); given += 1; } assert.equal(given, 11); assert.equal(s.store.billingOf(s.sam).yearly, true); s.at.now = year.tx.expiresDate + 1; assert.equal(s.store.balance(s.sam), 0);
});

test('an hour more from Apple than our month has doesn’t bring a second month of credit', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); plus.tx.expiresDate += HOUR; await s.take(s.maya, plus); s.spend(500); s.at.now = plus.tx.expiresDate - 1; assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['plus', 0]);
});

test('a renewal that Apple dates a minute early still brings the whole month', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); s.spend(500); s.at.now = plus.tx.expiresDate - 60_000; s.renew(plus); plus.tx.purchaseDate = s.at.now; await s.tell(plus); assert.equal(s.plan().monthlyLeft, 0); s.at.now += 60_000; assert.equal(s.plan().monthlyLeft, 500); s.at.now = plus.tx.expiresDate - 1; assert.equal(s.plan().monthlyLeft, 500);
});

test('a smaller plan waits for the renewal', async (t) => {
  const s = setUp(t); const pro = s.subscribe(s.maya, id('pro')); await s.take(s.maya, pro); s.at.now += DAY; pro.renewal.autoRenewProductId = id('plus'); await s.tell(pro, 'DID_CHANGE_RENEWAL_PREF'); assert.equal(s.plan().id, 'pro'); assert.deepEqual(s.store.billingOf(s.maya).later, { plan: 'plus', extra: 0, yearly: false, at: pro.tx.expiresDate });
  pro.renewal.autoRenewProductId = id('pro'); s.at.now += 1; await s.tell(pro, 'DID_CHANGE_RENEWAL_PREF'); assert.equal(s.store.billingOf(s.maya).later, null);
  pro.renewal.autoRenewProductId = id('plus'); s.at.now = pro.tx.expiresDate; s.renew(pro); await s.tell(pro); assert.deepEqual([s.plan().id, s.plan().monthlyLeft, s.store.billingOf(s.maya).later], ['plus', 500, null]);
});

test('a bigger plan starts at once, and brings its full credit without what the old plan had for the unused time', async (t) => {
  // January has 31 days. On day 27 about an eighth of Plus is unused, and Apple pays that back.
  for (const [days, used, credit, messages] of [[27, true, 1935, 481], [0, true, 1500, 350], [0, false, 2000, 500], [27, false, 2435, 631]]) {
    const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); if (used) { s.spend(500); s.raw.prepare('update accounts set messages = 150 where id = ?').run(s.maya); }
    s.at.now += days * DAY + 1; s.bigger(plus, id('pro')); await s.take(s.maya, plus); await s.tell(plus); const { id: now, monthlyLeft, messages: most, messagesUsed } = s.plan(); assert.deepEqual([now, monthlyLeft, most - messagesUsed, messagesUsed], ['pro', credit, messages, used ? 150 : 0], `${days} ${used}`);
    s.at.now = plus.tx.expiresDate; s.renew(plus); await s.tell(plus); assert.deepEqual([s.plan().monthlyLeft, s.plan().messages, s.plan().messagesUsed], [2000, 500, 0]);
  }
});

test('a message that failed after a bigger plan started is given back right', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); const turn = s.store.startTurn({ account: s.maya, key: 'k', chat: null, model: 'm', asked: 'x', pay: false }, { dailyUsd: 50 }); s.at.now += 1; s.bigger(plus, id('pro')); await s.take(s.maya, plus); const left = () => s.plan().messages - s.plan().messagesUsed; assert.equal(left(), 499); s.store.failTurn(turn.id, 'x'); assert.equal(left(), 500);
});

test('a bigger plan for a year, and one from a year, count only the month that runs', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus', true)); await s.take(s.maya, plus); s.at.now = addMonths(plus.tx.purchaseDate, 3); assert.equal(s.plan().monthlyLeft, 500); s.spend(500); s.bigger(plus, id('pro', true)); await s.take(s.maya, plus); assert.equal(s.plan().monthlyLeft, 1500); s.at.now = addMonths(s.at.now, 1); assert.equal(s.plan().monthlyLeft, 2000);
});

// Apple charges for a renewal up to a day early. Both ways it could date that.
for (const dated of ['the end of the old period', 'the moment it charged']) test(`an early renewal waits for the old period to end, dated at ${dated}`, async (t) => {
  const s = setUp(t); const pro = s.subscribe(s.maya, id('pro')); await s.take(s.maya, pro); pro.renewal.autoRenewProductId = id('plus'); s.at.now += DAY; await s.tell(pro, 'DID_CHANGE_RENEWAL_PREF'); s.spend(100); s.raw.prepare('update accounts set messages = 7 where id = ?').run(s.maya); const end = pro.tx.expiresDate; const now = () => [s.plan().id, s.plan().monthlyLeft, s.plan().messagesUsed];
  s.at.now = end - 20 * HOUR; s.renew(pro); if (dated !== 'the end of the old period') pro.tx.purchaseDate = s.at.now; await s.tell(pro); await s.take(s.maya, pro); assert.deepEqual(now(), ['pro', 1900, 7]); assert.equal(s.store.billingOf(s.maya).later.plan, 'plus');
  // The server starts again in between, and nobody tells us anything more.
  const again = openStore(s.path, { now: () => s.at.now }); s.at.now = end - 1; assert.equal(again.planOf(s.maya).id, 'pro'); s.at.now = end; const { id: plan, monthlyLeft, messagesUsed } = again.planOf(s.maya); assert.deepEqual([plan, monthlyLeft, messagesUsed, again.billingOf(s.maya).paidUntil], ['plus', 500, 0, pro.tx.expiresDate]); again.close(); s.spend(50);
  s.at.now += HOUR; await s.tell(pro); assert.deepEqual(now(), ['plus', 450, 0]); assert.equal(s.store.billingOf(s.maya).later, null); s.at.now = pro.tx.expiresDate + 3 * DAY; assert.equal(s.plan().id, 'free');
});

test('a refund of an early renewal leaves the old period alone, and taken back it comes after all', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); const end = plus.tx.expiresDate; s.at.now = end - 20 * HOUR; s.renew(plus); await s.tell(plus); s.at.now += HOUR; plus.status = 5; plus.tx.revocationDate = s.at.now; await s.tell(plus, 'REFUND'); assert.deepEqual([s.plan().id, s.plan().monthlyLeft, s.store.billingOf(s.maya).leaving], ['plus', 500, true]); s.at.now += HOUR;
  const free = openStore(s.path, { now: () => end }); assert.equal(free.planOf(s.maya).id, 'free'); free.close(); plus.status = 1; delete plus.tx.revocationDate; s.at.now = end + HOUR; await s.tell(plus, 'REFUND_REVERSED'); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['plus', 500]);
});

test('an early renewal that we only hear of later counts from the end of the old period', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); const end = plus.tx.expiresDate; s.renew(plus); plus.tx.purchaseDate = end - 20 * HOUR; s.at.now = end + HOUR; await s.tell(plus); assert.deepEqual([s.plan().monthlyLeft, s.store.billingOf(s.maya).from, s.store.billingOf(s.maya).paidUntil], [500, end, plus.tx.expiresDate]); s.spend(500); s.at.now = plus.tx.expiresDate - 1; assert.equal(s.plan().monthlyLeft, 0);
});

test('a bigger plan right after a late payment still counts what the smaller one gave', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); s.at.now = plus.tx.expiresDate + HOUR; assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['plus', 0]); s.renew(plus); await s.tell(plus); s.spend(500); s.at.now += 1; s.bigger(plus, id('pro')); await s.take(s.maya, plus); const { monthlyLeft } = s.plan(); assert.ok(monthlyLeft >= 1500 && monthlyLeft <= 1502, String(monthlyLeft));
});

test('a free trial of a bigger plan leaves no credit that Apple paid back', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); s.at.now += 1; s.bigger(plus, id('pro'), { offerDiscountType: 'FREE_TRIAL' }); await s.take(s.maya, plus); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['pro', 0]);
});

test('a bigger plan that’s refunded before we hear of it comes back whole', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); s.at.now += 1; s.bigger(plus, id('pro')); s.at.now += 1; plus.status = 5; plus.tx.revocationDate = s.at.now; await s.tell(plus, 'REFUND'); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['free', 0]); s.at.now += 1; plus.status = 1; delete plus.tx.revocationDate; await s.tell(plus, 'REFUND_REVERSED'); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['pro', 2000]);
});

test('a free trial gives the plan without credit, and the first paid month brings it', async (t) => {
  for (const offer of [{ offerDiscountType: 'FREE_TRIAL' }, { price: 0, offerType: 3 }]) { const s = setUp(t); const pro = s.subscribe(s.maya, id('pro'), offer); await s.take(s.maya, pro); await s.tell(pro); assert.deepEqual([s.plan().id, s.plan().monthlyLeft, s.plan().monthly], ['pro', 0, 0]); delete pro.tx.offerDiscountType; delete pro.tx.price; s.at.now = pro.tx.expiresDate; s.renew(pro); await s.tell(pro); assert.deepEqual([s.plan().monthlyLeft, s.plan().monthly], [2000, 2000]); }
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus'), { offerDiscountType: 'FREE_TRIAL' }); await s.take(s.maya, plus); s.at.now += 1; s.bigger(plus, id('pro'), { offerDiscountType: undefined }); await s.take(s.maya, plus); assert.equal(s.plan().monthlyLeft, 2000);
});

test('a failed card keeps the plan for 3 more days, without new credit, and paying later brings it back', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); const end = plus.tx.expiresDate; s.at.now = end; plus.status = 3; plus.renewal.isInBillingRetryPeriod = true; await s.tell(plus, 'DID_FAIL_TO_RENEW'); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['plus', 0]);
  s.at.now = end + 3 * DAY - 1; assert.equal(s.plan().id, 'plus'); s.at.now += 1; assert.equal(s.plan().id, 'free'); assert.equal(s.store.billingOf(s.maya).biller, null);
  s.at.now += DAY; s.renew(plus); plus.tx.purchaseDate = s.at.now; plus.tx.expiresDate = addMonths(s.at.now, 1); await s.tell(plus); assert.deepEqual([s.plan().id, s.plan().monthlyLeft, s.store.billingOf(s.maya).biller], ['plus', 500, 'apple']);
});

test('a cancelled plan runs to the end of what’s paid, and no longer', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); s.at.now += DAY; plus.renewal.autoRenewStatus = 0; await s.tell(plus, 'DID_CHANGE_RENEWAL_STATUS'); assert.equal(s.store.billingOf(s.maya).leaving, true);
  s.at.now = plus.tx.expiresDate - 1; assert.equal(s.plan().id, 'plus'); s.at.now += 1; assert.equal(s.plan().id, 'free'); plus.status = 2; await s.tell(plus, 'EXPIRED'); assert.equal(s.plan().id, 'free');
});

test('E73: a refund ends the plan, and a refund Apple takes back brings it back', async (t) => {
  const s = setUp(t); const pro = s.subscribe(s.maya, id('pro')); await s.take(s.maya, pro); s.at.now += DAY; pro.status = 5; pro.tx.revocationDate = s.at.now; await s.tell(pro, 'REFUND'); assert.deepEqual([s.plan().id, s.plan().monthlyLeft, s.store.billingOf(s.maya).biller], ['free', 0, null]);
  // The phone still has the old purchase.
  await s.take(s.maya, { ...pro.tx, revocationDate: undefined }); assert.equal(s.plan().id, 'free');
  s.at.now += DAY; pro.status = 1; delete pro.tx.revocationDate; await s.tell(pro, 'REFUND_REVERSED'); await s.tell(pro, 'REFUND_REVERSED'); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['pro', 2000]);
  // Only what the refund took comes back, each time it does.
  for (const left of [1700, 1000]) { s.spend(s.plan().monthlyLeft - left); s.raw.prepare('update accounts set messages = messages + 40 where id = ?').run(s.maya); const messages = s.plan().messages - s.plan().messagesUsed; s.at.now += HOUR; pro.status = 5; pro.tx.revocationDate = s.at.now; await s.tell(pro, 'REFUND'); await s.tell(pro, 'REFUND'); assert.equal(s.store.balance(s.maya), 0); s.at.now += HOUR; pro.status = 1; delete pro.tx.revocationDate; await s.tell(pro, 'REFUND_REVERSED'); await s.tell(pro, 'REFUND_REVERSED'); assert.deepEqual([s.plan().monthlyLeft, s.plan().messages - s.plan().messagesUsed], [left, messages]); }
  s.at.now = pro.tx.expiresDate; s.renew(pro); await s.tell(pro); assert.equal(s.plan().monthlyLeft, 2000);
});

test('a refund that finds nothing left doesn’t take credit that’s bought later', async (t) => {
  const s = setUp(t); const credit = s.buy(s.maya, 'com.punchymango.credit.10'); await s.take(s.maya, credit); s.spend(1000); s.at.now += 1; credit.revocationDate = s.at.now; await s.tell(credit, 'REFUND'); await s.take(s.maya, s.buy(s.maya, 'com.punchymango.credit.25')); s.at.now += 1; await s.tell(credit, 'REFUND'); assert.equal(s.plan().own, 2500);
  s.at.now += 1; delete credit.revocationDate; await s.tell(credit, 'REFUND_REVERSED'); assert.equal(s.plan().own, 2500); s.at.now += 1; credit.revocationDate = s.at.now; await s.tell(credit, 'REFUND'); await s.tell(credit, 'REFUND'); assert.equal(s.plan().own, 1500);
  // The same at Stripe, also when more of the payment goes back later.
  s.store.topUp(s.sam, 'pi_1', 1000); s.spend(1000, s.sam); assert.equal(s.store.takeBack(s.sam, 'pi_1', 400), true); s.store.topUp(s.sam, 'pi_2', 2000); s.store.takeBack(s.sam, 'pi_1', 400); assert.equal(s.plan(s.sam).own, 2000); s.store.takeBack(s.sam, 'pi_1', 1000); s.store.takeBack(s.sam, 'pi_1', 1000); s.store.takeBack(s.sam, 'pi_1', 400); assert.equal(s.plan(s.sam).own, 1400);
});

test('E73: a refund takes back what’s left of bought credit, never below 0, and once', async (t) => {
  const s = setUp(t); const credit = s.buy(s.maya, 'com.punchymango.credit.25'); await s.take(s.maya, credit); s.spend(1000); s.at.now += DAY; credit.revocationDate = s.at.now; await s.tell(credit, 'REFUND'); await s.tell(credit, 'REFUND'); assert.equal(s.plan().own, 0);
  const other = s.buy(s.maya, 'com.punchymango.credit.10'); await s.take(s.maya, other); s.at.now += 1; await s.tell(credit, 'REFUND'); await s.take(s.maya, credit); assert.equal(s.plan().own, 1000);
  // Apple takes the refund back, and then gives it after all.
  s.at.now += 1; delete credit.revocationDate; await s.tell(credit, 'REFUND_REVERSED'); await s.tell(credit, 'REFUND_REVERSED'); assert.equal(s.plan().own, 2500); s.at.now += 1; credit.revocationDate = s.at.now; await s.tell(credit, 'REFUND'); assert.equal(s.plan().own, 0); s.store.topUp(s.maya, 'pi_1', 700); await s.tell(credit, 'REFUND'); assert.equal(s.plan().own, 700);
});

test('a refund of a part takes back that part, and a refund we hear of first gives nothing', async (t) => {
  const s = setUp(t); const credit = s.buy(s.maya, 'com.punchymango.credit.50', { revocationDate: s.at.now, revocationType: 'REFUND_PRORATED', revocationPercentage: 40000 }); await s.tell(credit, 'REFUND'); assert.equal(s.plan().own, 3000);
  const gone = s.buy(s.sam, 'com.punchymango.credit.50', { revocationDate: s.at.now }); await s.tell(gone, 'REFUND'); await s.take(s.sam, { ...gone, revocationDate: undefined }); assert.equal(s.plan(s.sam).own, 0);
});

test('E74: a purchase that waits for a parent gives nothing until it’s approved', async (t) => {
  // Apple signs nothing before the yes, so there's only what the phone says.
  const s = setUp(t); for (const odd of [undefined, null, '', 7, {}, 'pending', JSON.stringify({ productId: id('pro') })]) await assert.rejects(s.apple.take(s.maya, odd), refuses('bad', 400)); assert.equal(s.plan().id, 'free'); assert.deepEqual(s.has.asked, []);
  await s.tell(s.buy(s.maya, 'com.punchymango.credit.10'), 'ONE_TIME_CHARGE'); assert.equal(s.plan().own, 1000);
});

test('the same transaction adds credit once, from the phone and from Apple’s message, in both orders and at once', async (t) => {
  const s = setUp(t); let own = 0;
  for (const ways of [['take', 'tell'], ['tell', 'take']]) { const credit = s.buy(s.maya, 'com.punchymango.credit.10'); for (const way of ways) await (way === 'take' ? s.take(s.maya, credit) : s.tell(credit)); own += 1000; assert.equal(s.plan().own, own, ways.join()); }
  const credit = s.buy(s.maya, 'com.punchymango.credit.50'); await Promise.all([s.take(s.maya, credit), s.tell(credit), s.take(s.maya, credit), s.tell(credit)]); assert.equal(s.plan().own, own + 5000); assert.equal(s.lines().filter((x) => x.ref === `apple:${credit.transactionId}`).length, 1);
  const three = s.buy(s.maya, 'com.punchymango.credit.10', { quantity: 3 }); await s.take(s.maya, three); assert.equal(s.plan().own, own + 8000);
});

test('a stop in the middle leaves neither the mark nor the credit', async (t) => {
  const s = setUp(t); const credit = s.buy(s.maya, 'com.punchymango.credit.10'); s.raw.exec(`create trigger stop before update of cents on accounts begin select raise(abort, 'stopped'); end`); await assert.rejects(s.take(s.maya, credit)); assert.deepEqual(s.lines(), []); assert.equal(s.raw.prepare('select count(*) as n from apple').get().n, 0);
  s.raw.exec('drop trigger stop'); await s.take(s.maya, credit); assert.equal(s.plan().own, 1000);
});

test('a purchase belongs to the account in appAccountToken, whoever sends it', async (t) => {
  const s = setUp(t); const credit = s.buy(s.maya.toUpperCase(), 'com.punchymango.credit.10'); await assert.rejects(s.take(s.sam, credit), (error) => { assert.doesNotMatch(error.problem, /maya|@/); return refuses('other', 409)(error); }); assert.deepEqual([s.plan().own, s.plan(s.sam).own], [1000, 0]);
  const pro = s.subscribe(s.maya, id('pro')); await assert.rejects(s.take(s.sam, pro), refuses('other', 409)); assert.deepEqual([s.plan().id, s.plan(s.sam).id], ['pro', 'free']);
  const before = s.everything(); await assert.rejects(s.take(s.sam, pro), refuses('other', 409)); await assert.rejects(s.take(s.sam, credit), refuses('other', 409)); assert.equal(s.everything(), before);
  // An account we don't know.
  await assert.rejects(s.take(s.sam, s.buy(randomUUID(), 'com.punchymango.credit.10')), (error) => { assert.match(error.problem, /Write to support@punchymango\.com/); return refuses('unknown', 409)(error); }); assert.equal(await s.tell(s.buy('not-a-number', 'com.punchymango.credit.10')), true); assert.equal(s.everything(), before);
});

test('without an account in it, a purchase goes to the one that sends it first', async (t) => {
  const s = setUp(t); const credit = s.buy(null, 'com.punchymango.credit.10'); const plus = s.subscribe(null, id('plus')); const before = s.everything(); for (const x of [credit, plus]) assert.equal(await s.tell(x), true); assert.equal(s.everything(), before);
  for (const x of [credit, plus]) { await s.take(s.sam, x); await assert.rejects(s.take(s.maya, x), refuses('other', 409)); } assert.deepEqual([s.plan(s.sam).own, s.plan(s.sam).id, s.plan().own, s.plan().id], [1000, 'plus', 0, 'free']);
  s.at.now = plus.tx.expiresDate; s.renew(plus); await s.tell(plus); assert.equal(s.plan(s.sam).monthlyLeft, 500);
});

test('two accounts on one Apple ID: a plan moves only when the other account really buys', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); await assert.rejects(s.take(s.sam, plus), refuses('other', 409)); const old = s.jws(plus);
  // Apple makes this one subscription, so the first plan is over.
  s.at.now += DAY; s.bigger(plus, id('pro'), { appAccountToken: s.sam }); await s.take(s.sam, plus); assert.deepEqual([s.plan(s.sam).id, s.plan().id, s.plan(s.sam).monthlyLeft, s.plan().monthlyLeft], ['pro', 'free', 2016, 0]);
  await assert.rejects(s.apple.take(s.maya, old), refuses('other', 409)); assert.equal(s.plan().id, 'free');
});

test('going from account to account on one Apple ID gives only what was paid for', async (t) => {
  const given = (s) => s.lines().filter((x) => x.kind === 'plan').reduce((sum, x) => sum + x.cents, 0);
  const s = setUp(t); const sub = s.subscribe(s.maya, id('plus')); await s.take(s.maya, sub); s.spend(500); s.at.now += 1; s.bigger(sub, id('pro'), { appAccountToken: s.sam }); await s.take(s.sam, sub); assert.equal(s.plan(s.sam).monthlyLeft, 1500); s.spend(1500, s.sam); s.at.now += 1; s.bigger(sub, id('agency'), { appAccountToken: s.maya }); await s.take(s.maya, sub); assert.deepEqual([s.plan().id, s.plan().monthlyLeft, given(s)], ['agency', 2000, 4000]);
  // What wasn't used goes along.
  const u = setUp(t); const same = u.subscribe(u.maya, id('plus')); await u.take(u.maya, same); u.at.now += 1; u.bigger(same, id('pro'), { appAccountToken: u.sam }); await u.take(u.sam, same); assert.deepEqual([u.plan(u.sam).monthlyLeft, u.plan(u.sam).messages - u.plan(u.sam).messagesUsed, u.store.balance(u.maya)], [2000, 500, 0]);
  // Deleting the first account in between doesn't change that.
  const d = setUp(t); const gone = d.subscribe(d.maya, id('plus')); await d.take(d.maya, gone); d.store.startDeleting(d.maya); d.store.clearAccount(d.maya); assert.equal(d.raw.prepare('select count(*) as n from apple').get().n, 0); d.at.now += 1; d.bigger(gone, id('pro'), { appAccountToken: d.sam }); await d.take(d.sam, gone); await d.take(d.sam, gone); assert.deepEqual([d.plan(d.sam).monthlyLeft, d.plan(d.sam).messages], [1500, 350]);
});

// A person with one Apple ID and three accounts does things in any order. `worth` is all the credit their money stands for in the month that
// runs, and `gone` what was used of it, so the rest has to be there, not more and not less.
test('whatever the order, credit and messages are what was paid for', async (t) => {
  let seed = 1; const random = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; }; const pick = (list) => list[Math.floor(random() * list.length)];
  for (let run = 0; run < 60; run += 1) {
    seed = run + 1; const s = setUp(t); let people = [s.maya, s.sam, s.person('kim')]; const did = []; const size = (p) => Object.keys(PLANS).indexOf(p); const planOf = (x) => x.split('.')[2]; let sub = null; let m = null; let old = []; let names = 0;
    const live = () => Boolean(m) && !m.refunded && s.at.now < m.ends; const owner = () => m.owner; const month = () => { let n = 0; while (addMonths(m.from, n + 1) <= s.at.now) n += 1; return n; };
    const roll = () => { if (!m) return; if (m.next && s.at.now >= m.ends) m = { ...m, ...m.next, next: null, month: 0, worth: PLANS[m.next.plan].credit, gone: 0, words: PLANS[m.next.plan].messages, said: 0 }; if (live() && month() !== m.month) { m.month = month(); Object.assign(m, { worth: PLANS[m.plan].credit, gone: 0, words: PLANS[m.plan].messages, said: 0 }); } };
    const tell = async () => { old.push(s.messageOf(sub)); for (let i = 0; i <= Math.floor(random() * 2); i += 1) { if (random() < 0.5) await s.tell(sub); else await s.take(sub.tx.appAccountToken, sub); } if (random() < 0.5) await s.apple.hear(pick(old)); };
    const check = () => { roll(); const left = people.reduce((sum, x) => sum + s.plan(x).monthlyLeft, 0); const wanted = live() ? m.worth - m.gone : 0; assert.ok(Math.abs(left - wanted) <= 4, `run ${run}: ${left} credits, not ${wanted} after ${did.join(', ')}`); if (!live()) { if (!m?.renews || s.at.now >= m.ends + 3 * DAY || m.refunded) assert.ok(people.every((x) => s.plan(x).id === 'free'), did.join()); return; } const p = s.plan(owner()); assert.equal(p.id, m.plan, did.join()); assert.ok(people.every((x) => x === owner() || s.plan(x).id === 'free')); assert.ok(Math.abs(p.messages - p.messagesUsed - (m.words - m.said)) <= 4, `run ${run}: ${p.messages - p.messagesUsed} messages, not ${m.words - m.said} after ${did.join(', ')}`); };
    const pass = async (ms) => {
      const until = s.at.now + ms;
      while (live() && m.renews && !m.next && m.ends - m.early <= until) { s.at.now = Math.max(s.at.now, m.ends - m.early); roll(); const ends = m.ends; const product = sub.renewal.autoRenewProductId; s.renew(sub); if (random() < 0.5) sub.tx.purchaseDate = s.at.now; m.next = { plan: planOf(product), product, from: ends, ends: sub.tx.expiresDate, early: Math.floor(random() * 24) * HOUR }; did.push(`renews as ${m.next.plan}`); await tell(); check(); s.at.now = Math.min(until, ends); check(); if (s.at.now < ends) break; }
      s.at.now = until; check();
    };
    for (let step = 0; step < 14; step += 1) {
      const what = pick(['buy', 'buy', 'wait', 'wait', 'smaller', 'cancel', 'refund', 'back', 'use', 'use', 'delete', 'again']); s.at.now += 1; roll();
      if (what === 'buy') {
        const who = pick(people); const bigger = Object.keys(PRODUCTS).filter((x) => PRODUCTS[x].plan && (!live() || size(planOf(x)) > size(m.plan))); if (!bigger.length) continue; const product = pick(bigger); const plan = planOf(product);
        const before = live() ? (() => { const begins = addMonths(m.from, m.month); const ends = Math.min(addMonths(m.from, m.month + 1), m.ends); return (ends - s.at.now) / (ends - begins); })() : 0; const keep = live() ? { worth: m.worth - before * PLANS[m.plan].credit, gone: m.gone, words: m.words - before * PLANS[m.plan].messages, said: m.said } : { worth: 0, gone: 0, words: 0, said: 0 };
        if (sub) { s.bigger(sub, product, { appAccountToken: who, revocationDate: undefined }); sub.renewal.autoRenewStatus = 1; } else sub = s.subscribe(who, product);
        m = { owner: who, plan, product, from: s.at.now, ends: sub.tx.expiresDate, renews: true, refunded: false, next: null, month: 0, early: Math.floor(random() * 24) * HOUR, worth: keep.worth + PLANS[plan].credit, gone: keep.gone, words: keep.words + PLANS[plan].messages, said: keep.said }; did.push(`${people.indexOf(who)} buys ${product}`); await tell();
      } else if (what === 'wait') { did.push('waits'); await pass(Math.floor(random() * 20 * DAY)); } else if (what === 'again') { if (old.length) { did.push('hears again'); await s.apple.hear(pick(old)); await s.apple.refresh(); } } else if (!m || m.next) continue;
      else if (what === 'smaller' && live() && m.renews) { const smaller = Object.keys(PRODUCTS).filter((x) => PRODUCTS[x].plan && size(planOf(x)) <= size(m.plan)); sub.renewal.autoRenewProductId = pick(smaller); did.push('smaller later'); await tell(); } else if (what === 'cancel' && live()) { m.renews = false; sub.renewal.autoRenewStatus = 0; did.push('cancels'); await tell(); }
      else if (what === 'refund' && live()) { m.refunded = true; sub.status = 5; sub.tx.revocationDate = s.at.now; did.push('refund'); await tell(); } else if (what === 'back' && m.refunded && s.at.now < m.ends && people.includes(owner())) { m.refunded = false; sub.status = 1; delete sub.tx.revocationDate; did.push('refund taken back'); const held = m.month; if (month() !== held) { m.month = -1; roll(); } await tell(); }
      else if (what === 'use' && live()) { const cents = Math.floor(random() * s.plan(owner()).monthlyLeft); if (cents) { s.spend(cents, owner()); m.gone += cents; } const p = s.plan(owner()); const words = Math.floor(random() * (p.messages - p.messagesUsed)); s.raw.prepare('update accounts set messages = messages + ? where id = ?').run(words, owner()); m.said += words; did.push(`uses ${cents}`); }
      else if (what === 'delete' && live()) { const who = owner(); did.push('deletes the account'); s.store.startDeleting(who); s.store.clearAccount(who); names += 1; people = people.map((x) => (x === who ? s.person(`new${names}`) : x));
        // The plan goes on at Apple, and the next one on the same Apple ID is bought from a new account.
        m.gone = m.worth; m.said = m.words; const who2 = pick(people); const bigger = Object.keys(PRODUCTS).filter((x) => PRODUCTS[x].plan && size(planOf(x)) > size(m.plan)); if (!bigger.length) break; const begins = addMonths(m.from, m.month); const ends = Math.min(addMonths(m.from, m.month + 1), m.ends); s.at.now += Math.floor(random() * 3 * DAY); const unused = Math.max(0, (ends - s.at.now) / (ends - begins)); const product = pick(bigger); s.bigger(sub, product, { appAccountToken: who2 }); sub.renewal.autoRenewStatus = 1; const plan = planOf(product); m = { owner: who2, plan, product, from: s.at.now, ends: sub.tx.expiresDate, renews: true, refunded: false, next: null, month: 0, early: 0, worth: PLANS[plan].credit - unused * PLANS[m.plan].credit, gone: 0, words: PLANS[plan].messages - unused * PLANS[m.plan].messages, said: 0 }; did.push(`${people.indexOf(who2)} buys ${product}`); await tell(); } else continue;
      check();
    }
  }
});

test('test purchases count only for testers', async (t) => {
  const s = setUp(t); const test = { environment: 'Sandbox' }; const before = s.everything();
  for (const x of [s.buy(s.maya, 'com.punchymango.credit.50', test), s.subscribe(s.maya, id('agency'), test), s.buy(null, 'com.punchymango.credit.50', test)]) { await assert.rejects(s.take(s.maya, x), refuses('test', 403)); assert.equal(await s.tell(x), true); } assert.equal(s.everything(), before); assert.deepEqual(s.has.asked, []);
  for (const name of ['tess', 'review']) { const who = s.person(name); await s.take(who, s.buy(who, 'com.punchymango.credit.10', test)); await s.take(who, s.subscribe(who, id('pro'), test)); assert.deepEqual([s.plan(who).own, s.plan(who).id], [1000, 'pro']); await assert.rejects(s.take(s.maya, s.buy(s.maya, 'com.punchymango.credit.10', test)), refuses('test', 403)); }
  assert.ok(s.has.asked.every((x) => x.startsWith('Sandbox'))); const real = s.buy(s.maya, 'com.punchymango.credit.10'); await s.take(s.maya, real); assert.match(s.has.asked.at(-1), /^Production/);
  // Without a list nobody is a tester, and that goes for an account without an email too.
  const bare = s.make([undefined, '']); const { id: hand } = s.store.addAccount('Pal'); await assert.rejects(bare.take(hand, s.jws(s.buy(hand, 'com.punchymango.credit.10', test))), refuses('test', 403));
});

test('what’s signed for another app, another shop or an unknown product changes nothing', async (t) => {
  const s = setUp(t); const before = s.everything();
  for (const more of [{ bundleId: 'com.other.app' }, { environment: 'Xcode' }, { environment: undefined }, { productId: 'com.punchymango.gold.month' }, { productId: 'constructor' }, { inAppOwnershipType: 'FAMILY_SHARED' }]) { const x = s.buy(s.maya, 'com.punchymango.credit.10', more); await assert.rejects(s.take(s.maya, x), refuses('bad', 400), JSON.stringify(more)); await s.tell(x); }
  assert.equal(s.everything(), before); assert.deepEqual(s.has.asked, []);
});

test('only what Apple says when asked counts, not what the phone’s copy says', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, { ...plus.tx, productId: id('agency'), expiresDate: s.at.now + 900 * DAY }); assert.equal(s.plan().id, 'plus');
  const never = s.buy(s.maya, 'com.punchymango.credit.50'); delete s.has.credits[never.transactionId]; await assert.rejects(s.take(s.maya, never), refuses('apple', 503)); assert.equal(s.plan().own, 0);
});

test('an older state never overwrites a newer one', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); let let1; const held = new Promise((done) => { let1 = done; });
  // Our first look is slow, and in the meantime the plan is refunded.
  s.at.now += 1; s.has.hold = () => held; const slow = s.take(s.maya, plus); await new Promise((done) => { setTimeout(done, 5); }); s.has.hold = null; s.at.now += 1; plus.status = 5; plus.tx.revocationDate = s.at.now; await s.tell(plus, 'REFUND'); assert.equal(s.plan().id, 'free'); let1(); await slow; assert.equal(s.plan().id, 'free');
  // The same for credit.
  const credit = s.buy(s.maya, 'com.punchymango.credit.10'); await s.take(s.maya, credit); let let2; const held2 = new Promise((done) => { let2 = done; }); s.at.now += 1; s.has.hold = () => held2; const slow2 = s.tell(credit); await new Promise((done) => { setTimeout(done, 5); }); s.has.hold = null; s.at.now += 1; credit.revocationDate = s.at.now; await s.tell(credit, 'REFUND'); let2(); await slow2; assert.equal(s.plan().own, 0);
});

test('of two states signed at the same moment, a refund wins and otherwise the first one stays', async (t) => {
  const s = setUp(t); const base = { id: '1', period: '1', shop: 'Production', signed: 5, over: false, renewal: false, free: false, ends: s.at.now + 30 * DAY, plan: 'plus', yearly: false, leaving: false, from: s.at.now, paidUntil: s.at.now + 30 * DAY, until: s.at.now + 33 * DAY, later: null };
  s.store.setApple(s.maya, base); s.store.setApple(s.maya, { ...base, plan: 'pro' }); assert.equal(s.plan().id, 'plus'); s.store.setApple(s.maya, { ...base, over: true, until: s.at.now }); assert.equal(s.plan().id, 'free'); s.store.setApple(s.maya, base); assert.equal(s.plan().id, 'free'); s.store.setApple(s.maya, { ...base, signed: 6 }); assert.equal(s.plan().id, 'plus');
});

test('one biller at a time: with an Apple plan the website’s plans say no in plain words, and credit still works', async (t) => {
  const s = setUp(t); await s.take(s.maya, s.subscribe(s.maya, id('plus'))); const asked = []; const billing = createBilling({ store: s.store, now: () => s.at.now, publicUrl: 'https://p.example', stripe: { get: async (...x) => { asked.push(x); throw new Error('asked'); }, post: async (...x) => { asked.push(x); throw new Error('asked'); } } });
  for (const work of [billing.start, billing.change]) await assert.rejects(work(s.maya, { plan: 'pro' }), (error) => { assert.match(error.problem, /Apple/); return refuses('apple_plan', 400)(error); });
  await billing.refresh(); assert.deepEqual(asked, [], 'Stripe was asked about an Apple plan'); assert.equal(billing.show(s.maya).paying, false); await assert.rejects(billing.credit(s.maya, 10), /asked/);
});

test('paid twice: the bigger plan counts, nothing is lost, and the person hears what to cancel', async (t) => {
  const s = setUp(t); s.stripe(s.maya, 'plus'); s.spend(100); assert.equal(twiceWords(s.store.billsOf(s.maya)), null); const pro = s.subscribe(s.maya, id('pro')); await s.take(s.maya, pro);
  assert.deepEqual([s.plan().id, s.plan().monthlyLeft, s.store.billingOf(s.maya).biller, s.store.running().length], ['pro', 2400, 'apple', 1]); assert.match(twiceWords(s.store.billsOf(s.maya)), /cancel Plus under “Card and bills” at punchymango\.com\/account\.$/);
  // Stripe's own message doesn't take over, and the refund of the bigger one leaves the other with what it had.
  s.stripe(s.maya, 'plus'); assert.equal(s.plan().id, 'pro'); assert.equal(s.plan().monthlyLeft, 2400); s.at.now += DAY; pro.status = 5; pro.tx.revocationDate = s.at.now; await s.tell(pro, 'REFUND'); assert.deepEqual([s.plan().id, s.plan().monthlyLeft, s.store.billingOf(s.maya).biller, s.store.billingOf(s.maya).sub], ['plus', 400, 'stripe', `sub_${s.maya}`]); assert.equal(twiceWords(s.store.billsOf(s.maya)), null);
});

test('paid twice the other way around: a bigger plan at Stripe counts, and Apple’s takes over when it ends', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); s.at.now += DAY; s.stripe(s.maya, 'pro'); assert.deepEqual([s.plan().id, s.plan().monthlyLeft, s.store.billingOf(s.maya).biller], ['pro', 2500, 'stripe']); assert.match(twiceWords(s.store.billsOf(s.maya)), /cancel Plus in your iPhone’s settings/);
  s.at.now += 1; await s.tell(plus); assert.equal(s.plan().id, 'pro'); s.store.endBilling(s.maya, `sub_${s.maya}`); assert.deepEqual([s.plan().id, s.plan().monthlyLeft, s.store.billingOf(s.maya).biller, s.store.billingOf(s.maya).sub], ['plus', 500, 'apple', null]);
  // Once the one that doesn't count is cancelled, there's nothing left to say.
  s.stripe(s.maya, 'pro'); plus.renewal.autoRenewStatus = 0; s.at.now += 1; await s.tell(plus); assert.equal(twiceWords(s.store.billsOf(s.maya)), null);
  // And without a word from anyone, the one that's still paid goes on when the other runs out.
  const sam = s.subscribe(s.sam, id('plus', true)); await s.take(s.sam, sam); s.stripe(s.sam, 'agency', { leaving: true, until: addMonths(s.at.now, 1) }); assert.equal(s.plan(s.sam).id, 'agency'); s.at.now = addMonths(s.at.now, 1); assert.deepEqual([s.plan(s.sam).id, s.store.billingOf(s.sam).biller], ['plus', 'apple']);
});

test('a refund of the smaller of two plans takes back only what that one gave', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); s.at.now += DAY; s.stripe(s.maya, 'pro'); s.spend(100); assert.equal(s.plan().monthlyLeft, 2400); s.at.now += DAY; plus.status = 5; plus.tx.revocationDate = s.at.now; await s.tell(plus, 'REFUND'); await s.tell(plus, 'REFUND'); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['pro', 1900]);
  s.at.now += 1; plus.status = 1; delete plus.tx.revocationDate; await s.tell(plus, 'REFUND_REVERSED'); await s.tell(plus, 'REFUND_REVERSED'); assert.equal(s.plan().monthlyLeft, 2400);
  // It grows past the one at Stripe, and is refunded after that.
  s.at.now += 1; s.bigger(plus, id('agency')); await s.take(s.maya, plus); const bought = s.plan().monthlyLeft; assert.ok(bought > 5900 && bought < 5980, String(bought)); s.at.now += 1; plus.status = 5; plus.tx.revocationDate = s.at.now; await s.tell(plus, 'REFUND'); const left = s.plan().monthlyLeft; assert.equal(s.plan().id, 'pro'); assert.equal(left, 1900);
});

test('a plan at Apple that grows or is refunded behind a bigger one at Stripe stays right', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); s.at.now += 1; s.stripe(s.maya, 'agency'); assert.equal(s.plan().monthlyLeft, 4500); s.at.now += 1; s.bigger(plus, id('pro')); await s.take(s.maya, plus); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['agency', 4500]); s.store.endBilling(s.maya, `sub_${s.maya}`); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['pro', 2000]);
  // Refunded, taken back and refunded again takes it each time.
  const refund = async (x, back) => { s.at.now += 1; x.status = back ? 1 : 5; if (back) delete x.tx.revocationDate; else x.tx.revocationDate = s.at.now; await s.tell(x, back ? 'REFUND_REVERSED' : 'REFUND'); return s.plan(s.sam).monthlyLeft; }; const other = s.subscribe(s.sam, id('plus')); await s.take(s.sam, other); s.stripe(s.sam, 'pro', { paidUntil: addMonths(s.at.now, 3), until: addMonths(s.at.now, 3) }); assert.deepEqual([await refund(other), await refund(other, true), await refund(other)], [2000, 2500, 2000]);
  // The same for someone who got it from another account on that Apple ID.
  const kim = s.person('kim'); const lee = s.person('lee'); const moved = s.subscribe(kim, id('plus')); await s.take(kim, moved); s.stripe(lee, 'agency'); s.at.now += 1; s.bigger(moved, id('pro'), { appAccountToken: lee }); await s.take(lee, moved); assert.deepEqual([s.plan(lee).id, s.plan(lee).monthlyLeft, s.plan(kim).id], ['agency', 4500, 'free']); await refund(moved); assert.equal(s.plan(lee).monthlyLeft, 4000);
  // A month later there's nothing of that month to give back.
  s.at.now = other.tx.expiresDate + HOUR; assert.equal(await refund(other, true), 2000);
});

const refund = async (s, x) => { s.at.now += 1; x.status = 5; x.tx.revocationDate = s.at.now; await s.tell(x, 'REFUND'); };
test('an Apple refund after Stripe’s new month takes nothing of what Stripe brought', async (t) => {
  for (const [small, big, top, extra, credit, messages] of [['pro', 'agency', 'agency', 1, 4000, 1000], ['plus', 'pro', 'pro', 1, 2000, 500]]) {
    const s = setUp(t); const sub = s.subscribe(s.maya, id(small)); await s.take(s.maya, sub); s.at.now += DAY; const from = s.at.now; const stripe = { from, extra, paidUntil: addMonths(from, 3), until: addMonths(from, 3) }; s.stripe(s.maya, top, stripe); s.at.now += 25 * DAY; s.bigger(sub, id(big)); await s.take(s.maya, sub); assert.equal(s.store.billingOf(s.maya).biller, 'stripe');
    s.at.now = addMonths(from, 1) + HOUR; assert.equal(s.plan().monthlyLeft, credit + PLANS[small].credit); await refund(s, sub); const { monthlyLeft, messages: most, messagesUsed } = s.plan(); assert.deepEqual([monthlyLeft, most - messagesUsed], [credit, messages]);
  }
});

test('Stripe’s new month leaves what Apple’s plan still has, and it’s there when Stripe’s plan ends', async (t) => {
  for (const card of [false, true]) for (const [small, big, used] of [['pro', 'agency', 0], ['plus', 'pro', 0], ['pro', 'agency', 4300]]) {
    const s = setUp(t); const sub = s.subscribe(s.maya, id(small)); await s.take(s.maya, sub); s.raw.prepare('update accounts set messages = 30 where id = ?').run(s.maya); s.at.now += DAY; const from = s.at.now; const month = addMonths(from, 1); const stripe = { from, extra: 1 }; s.stripe(s.maya, big, stripe); assert.equal(s.plan().messagesUsed, 0); s.at.now += 25 * DAY; const kept = PLANS[small].credit; s.bigger(sub, id(big)); await s.take(s.maya, sub);
    const begins = sub.tx.purchaseDate - 26 * DAY; const ends = addMonths(begins, 1); const unused = (ends - sub.tx.purchaseDate) / (ends - begins); const grown = PLANS[big].credit + PLANS[small].credit - Math.round(unused * PLANS[small].credit);
    s.at.now = month + HOUR; if (!card) s.stripe(s.maya, big, { ...stripe, paidUntil: addMonths(from, 2), until: addMonths(from, 2) + 3 * DAY }); const now = (card ? 0 : PLANS[big].credit) + kept; assert.deepEqual([s.plan().id, s.plan().monthlyLeft], [big, now]); if (used && !card) s.spend(used); s.raw.prepare('update accounts set messages = 400 where id = ?').run(s.maya);
    // Apple's own credit is used last, and the rest of its bigger plan comes now.
    if (card) s.at.now = month + 3 * DAY; else s.store.endBilling(s.maya, `sub_${s.maya}`); const had = used && !card ? Math.min(kept, now - used) : kept; assert.deepEqual([s.store.billingOf(s.maya).biller, s.plan().id, s.plan().monthlyLeft, s.plan().messagesUsed], ['apple', big, had + grown - kept, 30], `${card} ${small} ${used}`);
  }
});

test('with a plan at Stripe and one at Apple, in any order, nothing that’s paid and unspent is lost and nothing comes twice', async (t) => {
  let seed = 1; const random = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; }; const pick = (list) => list[Math.floor(random() * list.length)]; const names = ['plus', 'pro', 'agency']; const size = (x) => names.indexOf(x);
  for (let run = 0; run < 80; run += 1) {
    seed = run + 1; const s = setUp(t); const who = [s.maya, s.sam]; const did = []; const top = new Map(); const pots = { [s.maya]: null, [s.sam]: null }; let sub = null; let apple = null; const start = s.at.now; const dust = { [s.maya]: 0, [s.sam]: 0 };
    // Each plan has a pot for the month it gave something in. The one on top is spent first.
    const monthAt = (x) => { let n = 0; while (addMonths(x.from, n + 1) <= s.at.now) n += 1; return n; }; const plansOf = (x) => [pots[x], apple?.owner === x ? apple : null].filter(Boolean); const live = (x) => !x.over && s.at.now < x.until;
    const count = (x) => {
      const plans = plansOf(x).filter(live).sort((a, b) => size(b.plan) - size(a.plan) || b.extra - a.extra || Number(top.get(x) === b) - Number(top.get(x) === a) || b.until - a.until); const first = plans[0] ?? null; const was = top.get(x); const joins = was && was !== first && plans.includes(was); top.set(x, first); if (!first) return plans;
      const n = monthAt(first); if (first.month !== n && !joins) { dust[x] = 0; for (const y of plansOf(x)) if (y.month !== monthAt(y) || !live(y)) y.pot = 0; } if (first.month !== n) Object.assign(first, { month: n, pot: 0, given: 0, carried: 0, said: 0, words: PLANS[first.plan].messages }); const due = PLANS[first.plan].credit + first.carried; if (addMonths(first.from, n) < first.ends && due > first.given) { first.pot += due - first.given; first.given = due; } return plans;
    };
    // What was given in a month that's over may stay until the plan on top gets a new one, so there can be a little more.
    const check = () => { for (const x of who) { const plans = count(x); const p = s.plan(x); const text = `run ${run}, ${(s.at.now - start) / DAY}: ${did.join(', ')}`; assert.equal(p.id, plans[0]?.plan ?? 'free', text); const sure = plans.reduce((sum, y) => sum + (y.month === monthAt(y) ? y.pot : 0), 0); const most = plans.length ? plansOf(x).reduce((sum, y) => sum + y.pot, dust[x]) : 0; assert.ok(p.monthlyLeft >= sure - 4 && p.monthlyLeft <= most + 4, `${p.monthlyLeft} credits, not ${sure} to ${most}. ${text}`); if (plans[0]) assert.ok(Math.abs(p.messages - p.messagesUsed - (plans[0].words - plans[0].said)) <= 4, `${p.messages - p.messagesUsed} messages, not ${plans[0].words - plans[0].said}. ${text}`); } };
    const hear = async () => { for (let i = 0; i <= random() * 2; i += 1) await (random() < 0.5 ? s.tell(sub) : s.take(apple.owner, sub)); }; const bill = (x) => s.store.setBilling(x, { sub: `sub_${x}`, plan: pots[x].plan, extra: pots[x].extra, yearly: false, leaving: false, from: pots[x].from, paidUntil: pots[x].ends, until: pots[x].until, later: null }); const fresh = { month: -1, pot: 0, given: 0, carried: 0, said: 0, words: 0, over: false };
    // Time goes on in small steps, and both renew on their day, unless the card at Stripe fails.
    const pass = async (days) => { for (let d = 0; d < days; d += 1) { s.at.now += DAY; for (const x of who) { const p = pots[x]; if (p && live(p) && s.at.now >= p.ends && !p.fails) { count(x); p.ends = addMonths(p.ends, 1); p.until = p.ends + 3 * DAY; bill(x); } } if (apple && live(apple) && s.at.now >= apple.ends) { count(apple.owner); dust[apple.owner] += apple.pot; s.renew(sub); Object.assign(apple, fresh, { from: sub.tx.purchaseDate, ends: sub.tx.expiresDate, until: sub.tx.expiresDate + 3 * DAY }); did.push('renews'); await hear(); } check(); } };
    for (let step = 0; step < 16; step += 1) {
      const what = pick(['stripe', 'apple', 'apple', 'wait', 'wait', 'spend', 'spend', 'end', 'fail', 'refund', 'back']); const x = pick(who); s.at.now += 1; check();
      if (what === 'stripe' && !(pots[x] && live(pots[x]))) { const plan = pick(names); dust[x] += pots[x]?.pot ?? 0; pots[x] = { ...fresh, plan, extra: Math.floor(random() * 2), from: s.at.now, ends: addMonths(s.at.now, 1), until: addMonths(s.at.now, 1) + 3 * DAY }; bill(x); did.push(`${who.indexOf(x)} ${plan} at Stripe`); }
      else if (what === 'apple') {
        const going = apple && live(apple); const more = names.filter((y) => !going || size(y) > size(apple.plan)); if (!more.length) continue; const plan = pick(more); let keep = fresh; if (apple && !going) dust[apple.owner] += apple.pot;
        if (going) { count(apple.owner); const begins = addMonths(apple.from, apple.month); const ends = addMonths(apple.from, apple.month + 1); if (s.at.now < ends && apple.month >= 0) { const unused = (ends - s.at.now) / (ends - begins); keep = { ...fresh, month: 0, pot: apple.pot, given: apple.given, carried: apple.given - unused * (apple.given - apple.carried), said: apple.said, words: PLANS[plan].messages + apple.words - unused * PLANS[apple.plan].messages }; } }
        if (sub) s.bigger(sub, id(plan), { appAccountToken: x, revocationDate: undefined }); else sub = s.subscribe(x, id(plan)); apple = { ...keep, owner: x, plan, extra: 0, from: s.at.now, ends: sub.tx.expiresDate, until: sub.tx.expiresDate + 3 * DAY }; did.push(`${who.indexOf(x)} ${plan} at Apple`); await hear();
      } else if (what === 'wait') { did.push('waits'); await pass(1 + Math.floor(random() * 15)); }
      else if (what === 'spend') { const plans = count(x); const sure = plans.reduce((sum, y) => sum + (y.month === monthAt(y) ? y.pot : 0), 0); const cents = Math.floor(random() * Math.min(sure, s.plan(x).monthlyLeft)); if (cents) { s.spend(cents, x); let rest = cents; for (const y of plans) { const some = Math.min(rest, y.pot); y.pot -= some; rest -= some; } did.push(`${who.indexOf(x)} spends ${cents}`); } if (plans[0]) { const p = s.plan(x); const words = Math.floor(random() * (p.messages - p.messagesUsed)); s.raw.prepare('update accounts set messages = messages + ? where id = ?').run(words, x); plans[0].said += words; } }
      else if (what === 'end' && pots[x] && live(pots[x])) { pots[x].over = true; s.store.endBilling(x, `sub_${x}`); did.push(`${who.indexOf(x)} ends Stripe`); } else if (what === 'fail' && pots[x] && live(pots[x])) { pots[x].fails = true; did.push(`${who.indexOf(x)}’s card fails`); }
      else if (what === 'refund' && apple && live(apple)) { apple.over = true; apple.held = { pot: apple.pot }; apple.pot = 0; sub.status = 5; sub.tx.revocationDate = s.at.now; did.push('refund'); await hear(); }
      else if (what === 'back' && apple?.held && apple.over && s.at.now < apple.ends) { apple.over = false; apple.pot = apple.held.pot; apple.held = null; sub.status = 1; delete sub.tx.revocationDate; did.push('refund taken back'); await hear(); } else continue;
      check();
    }
  }
});

test('after Apple’s new month, the end of either plan leaves only what the other one brought', async (t) => {
  // Stripe's plan goes, behind Apple's.
  const made = async () => { const s = setUp(t); const from = s.at.now; s.stripe(s.maya, 'plus', { paidUntil: addMonths(from, 3), until: addMonths(from, 3) }); s.at.now += 20 * DAY; const pro = s.subscribe(s.maya, id('pro')); await s.take(s.maya, pro); assert.equal(s.plan().monthlyLeft, 2500); s.at.now = addMonths(from, 1) + HOUR; s.plan(); s.at.now = pro.tx.expiresDate; s.renew(pro); await s.tell(pro); assert.equal(s.plan().monthlyLeft, 2000); return { s, pro }; };
  const a = await made(); a.s.store.endBilling(a.s.maya, `sub_${a.s.maya}`); assert.deepEqual([a.s.plan().id, a.s.plan().monthlyLeft, a.s.plan().messages - a.s.plan().messagesUsed], ['pro', 2000, 500]);
  // Apple's goes, and Stripe's month, which Stripe's plan has given nothing in, brings its own.
  const b = await made(); await refund(b.s, b.pro); assert.deepEqual([b.s.plan().id, b.s.plan().monthlyLeft], ['plus', 500]);
  // But not twice in one month of Stripe, such as when a free trial at Apple ends in it.
  const s = setUp(t); s.stripe(s.maya, 'plus'); s.spend(400); s.at.now += DAY; const pro = s.subscribe(s.maya, id('pro'), { offerDiscountType: 'FREE_TRIAL' }); pro.tx.expiresDate = s.at.now + 3 * DAY; await s.take(s.maya, pro); s.at.now = pro.tx.expiresDate; s.renew(pro); delete pro.tx.offerDiscountType; await s.tell(pro); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['pro', 2100]); await refund(s, pro); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['plus', 100]);
});

test('a renewal for another account on the same Apple ID leaves the first one its paid time', async (t) => {
  const s = setUp(t); const pro = s.subscribe(s.maya, id('pro')); await s.take(s.maya, pro); const end = pro.tx.expiresDate; s.at.now = end - 20 * HOUR; pro.renewal.autoRenewProductId = id('plus'); s.renew(pro); pro.tx.appAccountToken = s.sam; await s.tell(pro); await s.take(s.sam, pro); await s.apple.refresh(); assert.deepEqual([s.plan().id, s.plan().monthlyLeft, s.plan(s.sam).id], ['pro', 2000, 'free']);
  s.at.now = end + HOUR; await s.apple.refresh(); assert.deepEqual([s.plan().id, s.plan().monthlyLeft, s.plan(s.sam).id, s.plan(s.sam).monthlyLeft, s.store.billingOf(s.sam).from], ['free', 0, 'plus', 500, end]);
});

test('what moved to another account with a plan from Apple isn’t taken from Stripe’s later', async (t) => {
  const s = setUp(t); const sub = s.subscribe(s.maya, id('plus')); await s.take(s.maya, sub); s.at.now += 1; s.stripe(s.maya, 'pro'); s.at.now += 1; s.bigger(sub, id('pro'), { appAccountToken: s.sam }); await s.take(s.sam, sub); assert.equal(s.plan().monthlyLeft, 2000); s.at.now += 1; s.bigger(sub, id('agency'), { appAccountToken: s.maya }); await s.take(s.maya, sub); assert.equal(s.plan().id, 'agency'); await refund(s, sub); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['pro', 2000]);
});

test('a refund never takes credit that belongs to the plan at Stripe', async (t) => {
  // Most of both was used before Apple's plan grew, so only what was left of Stripe's stays.
  const s = setUp(t); s.stripe(s.maya, 'plus'); s.at.now += 1; const sub = s.subscribe(s.maya, id('pro')); await s.take(s.maya, sub); s.spend(2200); s.at.now += 1; s.bigger(sub, id('agency')); await s.take(s.maya, sub); await refund(s, sub); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['plus', 300]);
  // A plan that was refunded behind Stripe's, and a new one after it.
  const o = setUp(t); const again = o.subscribe(o.maya, id('plus')); await o.take(o.maya, again); o.at.now += 1; o.stripe(o.maya, 'pro'); await refund(o, again); assert.equal(o.plan().monthlyLeft, 2000); o.at.now += 1; o.bigger(again, id('agency'), { revocationDate: undefined }); await o.take(o.maya, again); assert.equal(o.plan().monthlyLeft, 6000); await refund(o, again); assert.deepEqual([o.plan().id, o.plan().monthlyLeft], ['pro', 2000]);
});

test('a renewal that waits for another account goes to it when the first account is deleted', async (t) => {
  const s = setUp(t); const pro = s.subscribe(s.maya, id('pro')); await s.take(s.maya, pro); pro.renewal.autoRenewProductId = id('plus'); s.at.now = pro.tx.expiresDate - 20 * HOUR; s.renew(pro); pro.tx.appAccountToken = s.sam; const starts = s.raw.prepare('select ends from apple').get().ends;
  assert.deepEqual(await s.take(s.sam, pro), { plan: 'free', cents: 0, next: 'plus', starts }); const ask = await serve(t, s); const own = (await ask('GET', '/api/account', undefined, { Authorization: 'Bearer pms_sam' })).body; assert.deepEqual(own.plan.waiting, { next: 'plus', starts }); assert.equal(typeof own.plan.next, 'number'); assert.ok(!JSON.stringify(own).includes('maya') && !JSON.stringify(own).includes(s.maya)); assert.equal('waiting' in s.plan(), false); s.at.now += HOUR; s.has.down = true; s.store.startDeleting(s.maya); s.store.clearAccount(s.maya); assert.deepEqual([s.plan(s.sam).id, s.plan(s.sam).monthlyLeft, 'waiting' in s.plan(s.sam)], ['plus', 500, false]); s.at.now = pro.tx.expiresDate - 1; assert.equal(s.plan(s.sam).id, 'plus');
  // And when it's the other one that goes, nothing of it stays with the first.
  const o = setUp(t); const plan = o.subscribe(o.maya, id('pro')); await o.take(o.maya, plan); o.at.now = plan.tx.expiresDate - 20 * HOUR; o.renew(plan); plan.tx.appAccountToken = o.sam; await o.take(o.sam, plan); assert.ok(JSON.stringify(o.raw.prepare('select * from apple').all()).includes(o.sam)); o.store.startDeleting(o.sam); o.store.clearAccount(o.sam); assert.ok(!JSON.stringify(o.raw.prepare('select * from apple').all()).includes(o.sam)); assert.deepEqual([o.plan().id, o.plan().monthlyLeft], ['pro', 2000]);
});

test('a plan set aside goes on at Stripe with its own paid time', async (t) => {
  const s = setUp(t); s.store.setCustomer(s.maya, 'cus_1'); s.stripe(s.maya, 'plus'); const paid = s.store.billingOf(s.maya).paidUntil; await s.take(s.maya, s.subscribe(s.maya, id('pro', true))); const sub = { id: `sub_${s.maya}`, customer: 'cus_1', status: 'past_due', cancel_at_period_end: false, cancel_at: null, billing_cycle_anchor: s.at.now / 1000, latest_invoice: { status: 'open' }, items: { data: [{ id: 'si', quantity: 1, current_period_end: addMonths(s.at.now, 2) / 1000, price: { id: 'p', product: 'punchy_mango_plus', recurring: { interval: 'month' } } }] } };
  const billing = createBilling({ store: s.store, now: () => s.at.now, publicUrl: 'https://p.example', stripe: { get: async () => sub } }); await billing.refresh(); assert.equal(s.plan().id, 'pro'); assert.equal(billing.show(s.maya).paidUntil, paid); assert.equal(billing.show(s.maya).paying, true);
  sub.status = 'canceled'; s.at.now += 7 * HOUR; await billing.refresh(); assert.deepEqual([s.plan().id, s.store.billingOf(s.maya).sub, s.store.billsOf(s.maya).length], ['pro', null, 1]);
});

test('a missed message is caught at most 6 hours later, and a look that fails is tried again', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); s.has.asked.length = 0; await s.apple.refresh(); assert.deepEqual(s.has.asked, []); s.at.now = plus.tx.expiresDate; s.renew(plus); s.has.down = true; await s.apple.refresh(); assert.equal(s.plan().monthlyLeft, 0); assert.ok(s.logged.length); s.has.down = false; s.at.now += HOUR; await s.apple.refresh(); assert.equal(s.plan().monthlyLeft, 500);
  s.at.now += HOUR; plus.status = 5; plus.tx.revocationDate = s.at.now; for (let h = 0; h < 6; h += 1) { await s.apple.refresh(); s.at.now += HOUR; } assert.equal(s.plan().id, 'free');
  // One that ended long ago isn't asked about for ever.
  s.at.now += 70 * DAY; s.has.asked.length = 0; await s.apple.refresh(); assert.deepEqual(s.has.asked, []);
});

test('every message that never came is read later, page by page, for credit, refunds and plans', async (t) => {
  const s = setUp(t); await s.apple.refresh(); const gone = s.buy(s.maya, 'com.punchymango.credit.10'); await s.take(s.maya, gone); s.at.now += HOUR; gone.revocationDate = s.at.now; s.miss(gone, 'REFUND'); for (let i = 0; i < 44; i += 1) s.miss(s.buy(s.sam, 'com.punchymango.credit.10'), 'ONE_TIME_CHARGE'); s.miss(s.subscribe(s.sam, id('pro')), 'SUBSCRIBED'); s.has.missed.Production.push({ at: s.at.now, signedPayload: 'forged' });
  const test = s.buy(s.person('tess'), 'com.punchymango.credit.10', { environment: 'Sandbox' }); s.miss(test, 'ONE_TIME_CHARGE'); s.has.pages.length = 0; s.at.now += HOUR; await s.apple.refresh(); assert.deepEqual([s.plan().own, s.plan(s.sam).own, s.plan(s.sam).id, s.plan(test.appAccountToken).own], [0, 44_000, 'pro', 1000]);
  const real = s.has.pages.filter((x) => x.shop === 'Production'); assert.deepEqual(real.map((x) => x.token), [null, '20', '40']); for (const x of real) assert.deepEqual(x.request, real[0].request);
  // The next look begins a little before the last one.
  s.has.pages.length = 0; s.at.now += 2 * HOUR; await s.apple.refresh(); const { startDate, endDate } = s.has.pages[0].request; assert.ok(endDate === s.at.now && startDate < s.at.now - 2 * HOUR && startDate >= s.at.now - 4 * HOUR);
});

test('looking for missed messages stops when Apple is down, and goes on from there next time', async (t) => {
  const s = setUp(t); await s.apple.refresh(); s.at.now += HOUR; for (let i = 0; i < 3; i += 1) s.miss(s.buy(s.maya, 'com.punchymango.credit.10'), 'ONE_TIME_CHARGE'); const lost = s.buy(s.maya, 'com.punchymango.credit.10'); delete s.has.credits[lost.transactionId]; s.has.missed.Production.unshift({ at: s.at.now, signedPayload: s.messageOf(lost) });
  s.has.down = true; s.has.pages.length = 0; for (let i = 0; i < 30; i += 1) { s.at.now += DAY / 10; await s.apple.refresh(); } assert.equal(s.has.pages.length, 30, 'it went on while Apple was down'); assert.equal(s.plan().own, 0); s.has.down = false; await s.apple.refresh();
  // One that Apple doesn't know any more doesn't hold up the others.
  assert.equal(s.plan().own, 3000); const start = s.has.pages.at(-1).request.startDate; await s.apple.refresh(); assert.ok(s.has.pages.at(-1).request.startDate > start);
  // Down in the middle of a page: nothing is skipped.
  s.at.now += HOUR; for (let i = 0; i < 3; i += 1) s.miss(s.buy(s.sam, 'com.punchymango.credit.10'), 'ONE_TIME_CHARGE'); s.has.hold = async (what) => { if (what !== 'history') s.has.down = true; }; await s.apple.refresh(); assert.equal(s.plan(s.sam).own, 1000); s.has.hold = null; s.has.down = false; s.at.now += 5 * HOUR; await s.apple.refresh(); assert.equal(s.plan(s.sam).own, 3000);
});

test('one shop that says no doesn’t stop the other, and a mistake of ours is tried again', async (t) => {
  const s = setUp(t); const tess = s.person('tess'); s.miss(s.buy(tess, 'com.punchymango.credit.10', { environment: 'Sandbox' }), 'ONE_TIME_CHARGE'); s.has.hold = (what) => { if (what === 'history' && s.has.pages.at(-1).shop === 'Production') throw Object.assign(new Error(), { httpStatusCode: 401 }); }; await s.apple.refresh(); assert.equal(s.plan(tess).own, 1000); s.has.hold = null;
  s.miss(s.buy(s.maya, 'com.punchymango.credit.10'), 'ONE_TIME_CHARGE'); s.miss(s.buy(s.sam, 'com.punchymango.credit.10'), 'ONE_TIME_CHARGE'); s.raw.exec(`create trigger stop before update of cents on accounts when old.id = '${s.maya}' begin select raise(abort, 'stopped'); end`); s.at.now += 2 * HOUR; await s.apple.refresh(); assert.deepEqual([s.plan().own, s.plan(s.sam).own], [0, 1000]); s.raw.exec('drop trigger stop'); s.at.now += 9 * HOUR; await s.apple.refresh(); assert.deepEqual([s.plan().own, s.plan(s.sam).own], [1000, 1000]);
});

test('a missed message that can’t be read doesn’t hold up the others, and is logged once', async (t) => {
  const fail = (more) => () => { throw Object.assign(new Error('about maya@shop.example'), more); };
  for (const [name, more] of [['a 400', { httpStatusCode: 400 }], ['no number', {}], ['a 500', { httpStatusCode: 500 }], ['a plan that isn’t there', null]]) {
    const s = setUp(t); await s.apple.refresh(); const kept = s.buy(s.maya, 'com.punchymango.credit.10'); await s.take(s.maya, kept); s.at.now += HOUR; const odd = more ? s.buy(s.sam, 'com.punchymango.credit.25') : s.subscribe(s.sam, id('pro')); s.miss(odd, 'ONE_TIME_CHARGE'); const key = (odd.tx ?? odd).transactionId;
    if (more) s.has.hold = (what) => { if (what === key) fail(more)(); }; else { s.has.subs[key] = { ...odd, tx: { ...odd.tx, originalTransactionId: 'gone' } }; }
    kept.revocationDate = s.at.now; s.miss(kept, 'REFUND'); const tess = s.person('tess'); s.miss(s.buy(tess, 'com.punchymango.credit.10', { environment: 'Sandbox' }), 'ONE_TIME_CHARGE'); s.at.now += HOUR; await s.apple.refresh();
    // Right after a 500 Apple may be down, so then the others come one look later.
    if (name === 'a 500') { s.at.now += HOUR; await s.apple.refresh(); } assert.deepEqual([s.plan().own, s.plan(tess).own], [0, 1000], name);
    const start = () => s.has.pages.filter((x) => x.shop === 'Production').at(-1).request.startDate; const first = start(); for (let d = 0; d < 6; d += 1) { s.at.now += DAY; await s.apple.refresh(); } assert.equal(start(), first, name); for (let d = 0; d < 3; d += 1) { s.at.now += DAY; await s.apple.refresh(); } assert.ok(start() > first + 5 * DAY, name);
    assert.equal(s.logged.length, 1, `${name}: ${s.logged.join(' | ')}`); assert.doesNotMatch(s.logged[0], /@|maya|signed\|/); assert.ok(!s.logged[0].includes(key));
    s.has.pages.length = 0; assert.equal(s.store.setting('apple_unread:Production') ?? '{}', '{}', name);
  }
});

test('a message that can’t be read is known by Apple’s number for it, also when it’s signed again', async (t) => {
  const s = setUp(t); await s.apple.refresh(); s.at.now += HOUR; const odd = s.buy(s.sam, 'com.punchymango.credit.10'); s.miss(odd, 'ONE_TIME_CHARGE'); s.has.hold = (what) => { if (what !== 'history') throw Object.assign(new Error(), { httpStatusCode: 400 }); }; await s.apple.refresh(); const [message] = s.has.missed.Production; const body = JSON.parse(Buffer.from(message.signedPayload.split('.')[1], 'base64url')); s.at.now += HOUR; message.signedPayload = s.sign({ ...body, signedDate: s.at.now }); await s.apple.refresh(); assert.equal(s.logged.length, 1); assert.deepEqual(Object.keys(JSON.parse(s.store.setting('apple_unread:Production'))), [body.notificationUUID]);
  // Anything that isn't such a number is known by a hash.
  for (const notificationUUID of ['constructor', '__proto__', 7]) { const o = setUp(t); await o.apple.refresh(); o.at.now += HOUR; o.has.checkDown = true; o.has.missed.Production.push({ at: o.at.now, signedPayload: o.sign({ ...body, notificationUUID }) }); await o.apple.refresh(); assert.match(Object.keys(JSON.parse(o.store.setting('apple_unread:Production')))[0], /^[0-9a-f]{16}$/); assert.equal(o.logged.length, 1); }
});

test('several failures in a row stop the look, and it still gets past them', async (t) => {
  const s = setUp(t); await s.apple.refresh(); s.at.now += HOUR; const odd = Array.from({ length: 7 }, () => s.buy(s.sam, 'com.punchymango.credit.10')); for (const x of odd) s.miss(x, 'ONE_TIME_CHARGE'); s.miss(s.buy(s.maya, 'com.punchymango.credit.10'), 'ONE_TIME_CHARGE'); let broken = true; s.has.hold = (what) => { if (broken && odd.some((x) => x.transactionId === what)) throw new Error('no answer'); };
  s.has.asked.length = 0; await s.apple.refresh(); assert.equal(s.has.asked.length, 3); assert.equal(s.has.pages.at(-1).shop, 'Production'); for (let i = 0; i < 3; i += 1) await s.apple.refresh(); assert.equal(s.plan().own, 1000); assert.equal(s.plan(s.sam).own, 0);
  // They all come once Apple answers again.
  broken = false; s.at.now += 3 * DAY; await s.apple.refresh(); assert.equal(s.plan(s.sam).own, 7000);
  // One answer that Apple is down is enough.
  const d = setUp(t); await d.apple.refresh(); d.at.now += HOUR; for (const who of [d.maya, d.sam]) d.miss(d.buy(who, 'com.punchymango.credit.10'), 'ONE_TIME_CHARGE'); d.has.hold = (what) => { if (what !== 'history') throw Object.assign(new Error(), { httpStatusCode: 503 }); }; d.has.asked.length = 0; await d.apple.refresh(); assert.equal(d.has.asked.length, 1);
  // Too many questions, or a key that's wrong, says nothing about a message. So none of them is given up on.
  for (const httpStatusCode of [429, 401]) { const r = setUp(t); await r.apple.refresh(); r.at.now += HOUR; for (const who of [r.maya, r.sam]) r.miss(r.buy(who, 'com.punchymango.credit.10'), 'ONE_TIME_CHARGE'); r.has.hold = (what) => { if (what !== 'history') throw Object.assign(new Error(), { httpStatusCode }); }; r.has.asked.length = 0; for (let d = 1; d <= 9; d += 1) { r.at.now += DAY; await r.apple.refresh(); assert.equal(r.has.asked.length, d); } r.has.hold = null; await r.apple.refresh(); assert.deepEqual([r.plan().own, r.plan(r.sam).own], [1000, 1000]); }
});

test('two looks at once are one', async (t) => {
  const s = setUp(t); await s.take(s.maya, s.subscribe(s.maya, id('plus'))); s.at.now += 6 * HOUR; s.has.asked.length = 0; let go; const held = new Promise((done) => { go = done; }); s.has.hold = () => held; const both = [s.apple.refresh(), s.apple.refresh()]; go(); await Promise.all(both); assert.deepEqual([s.has.pages.length, s.has.asked.length], [2, 1]); s.at.now += 6 * HOUR; s.has.hold = null; await s.apple.refresh(); assert.deepEqual([s.has.pages.length, s.has.asked.length], [4, 2]);
});

test('a message that isn’t signed by Apple changes nothing and gets 401, and 503 when Apple’s side is down', async (t) => {
  const s = setUp(t); const ask = await serve(t, s); const credit = s.buy(s.maya, 'com.punchymango.credit.10'); const before = s.everything(); const signedPayload = s.messageOf(credit);
  for (const body of ['', 'x', '[]', '7', 'null', {}, { signedPayload: 7 }, { signedPayload: signedPayload.slice(7) }, { signedPayload: s.sign({ notificationType: 'REFUND', data: { bundleId: BUNDLE, environment: 'Production', signedTransactionInfo: 'forged' } }) }]) assert.equal((await ask('POST', '/apple', body)).status, 401, JSON.stringify(body));
  s.has.down = true; assert.equal((await ask('POST', '/apple', { signedPayload })).status, 503); s.has.down = false; s.has.checkDown = true; assert.equal((await ask('POST', '/apple', { signedPayload })).status, 503); s.has.checkDown = false; assert.equal(s.everything(), before);
  assert.equal((await ask('POST', '/apple', { signedPayload })).status, 200); assert.equal(s.plan().own, 1000); assert.equal((await ask('POST', '/apple', { signedPayload: s.sign({ notificationType: 'TEST', data: { bundleId: BUNDLE, environment: 'Sandbox' } }) })).status, 200);
  assert.ok(s.logged.every((line) => !/maya|signed\|/.test(line)));
});

test('the app buys with its pass, and an AI app can’t', async (t) => {
  const s = setUp(t); const ask = await serve(t, s); const phone = { Authorization: 'Bearer pms_maya' }; const transaction = s.jws(s.subscribe(s.maya, id('pro'))); s.store.addPass({ pass: 'pma_1', kind: 'access', account: s.maya, app: 'a', appName: 'ChatGPT', connection: 'c', until: s.at.now + DAY });
  for (const [headers, status] of [[{}, 401], [{ Authorization: 'Bearer pma_1' }, 403]]) assert.equal((await ask('POST', '/api/apple/purchase', { transaction }, headers)).status, status); assert.equal(s.plan().id, 'free');
  assert.deepEqual(await ask('POST', '/api/apple/purchase', { transaction }, phone), { status: 200, body: { plan: 'pro', cents: 2000 } }); assert.equal((await ask('GET', '/api/app/about')).body.buy, true); const { body } = await ask('GET', '/api/account', undefined, phone); assert.deepEqual([body.id, body.biller, body.twice], [s.maya, 'apple', null]);
  s.stripe(s.maya, 'plus'); assert.match((await ask('GET', '/api/account', undefined, phone)).body.twice, /two plans/); s.has.down = true; assert.deepEqual((await ask('POST', '/api/apple/purchase', { transaction }, phone)).body.code, 'apple');
});

test('without Apple’s settings nothing is for sale, and the routes say so', async (t) => {
  const s = setUp(t); const ask = await serve(t, s, { apple: null }); assert.equal((await ask('GET', '/api/app/about')).body.buy, false); const before = JSON.stringify([s.lines(), s.plan()]);
  for (const [path, headers] of [['/api/apple/purchase', { Authorization: 'Bearer pms_maya' }], ['/apple', {}]]) { const { status, body } = await ask('POST', path, { transaction: s.jws(s.buy(s.maya, 'com.punchymango.credit.10')) }, headers); assert.equal(status, 503); assert.match(body.problem, /isn’t open yet/); } assert.equal(JSON.stringify([s.lines(), s.plan()]), before);
});

const leave = (s, who) => { s.store.startDeleting(who); s.store.clearAccount(who); };
test('an account that’s being deleted or is gone gets nothing, and Apple hears that it’s fine', async (t) => {
  for (const end of ['startDeleting', 'gone']) {
    const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); const loose = s.subscribe(null, id('pro'), { purchaseDate: s.at.now }); await s.take(s.maya, plus); await s.take(s.maya, loose); const credit = s.buy(s.maya, 'com.punchymango.credit.10'); await s.take(s.maya, credit);
    if (end === 'gone') leave(s, s.maya); else s.store.startDeleting(s.maya); const before = s.everything(); s.has.asked.length = 0; s.at.now = plus.tx.expiresDate; for (const x of [plus, loose]) s.renew(x);
    // Also while Apple's own side is down, so it isn't sent again.
    s.has.down = true; for (const x of [plus, loose, credit, s.buy(s.maya, 'com.punchymango.credit.50')]) { assert.equal(await s.tell(x), true); credit.revocationDate = s.at.now; } s.has.down = false; await s.apple.refresh(); assert.equal(s.everything(), before); assert.deepEqual(s.has.asked, []);
    // And nobody else can use them.
    // “gone” lets the phone finish the purchase for good, so it's only said once nobody can get it any more.
    for (const x of [plus, loose, credit]) await assert.rejects(s.take(s.sam, x), (error) => { assert.match(error.problem, end !== 'gone' ? /being deleted right now/ : x.tx ? /Cancel the plan in your iPhone’s settings/ : /account that was deleted/); assert.doesNotMatch(error.problem, /Sign in with/); return refuses(end === 'gone' ? 'gone' : 'deleting', 409)(error); }); await assert.rejects(s.take(s.maya, plus), refuses('deleting', 409)); assert.equal(s.everything(), before); assert.deepEqual([s.plan(s.sam).id, s.plan(s.sam).own], ['free', 0]);
  }
});

test('“gone” is never said about a purchase that someone can still get', async (t) => {
  // The account goes while we're asking Apple, or only begins to go.
  for (const [end, code] of [[(s) => s.store.startDeleting(s.maya), 'deleting'], [(s) => leave(s, s.maya), 'gone']]) for (const make of [(s) => s.buy(s.maya, 'com.punchymango.credit.10'), (s) => s.subscribe(s.maya, id('plus'))]) {
    const s = setUp(t); const x = make(s); let go; const held = new Promise((done) => { go = done; }); s.has.hold = () => held; const taking = assert.rejects(s.take(s.sam, x), refuses(code, 409)); await new Promise((done) => { setTimeout(done, 5); }); end(s); const before = s.everything(); go(); await taking; assert.equal(s.everything(), before);
  }
  // Credit without an account in it goes to whoever sends it, also when the one who had another one is gone.
  const s = setUp(t); leave(s, s.maya); const loose = s.buy(null, 'com.punchymango.credit.10'); await s.take(s.sam, loose); assert.equal(s.plan(s.sam).own, 1000);
  // A plan someone bought again after that is theirs, whatever is said about the old one.
  const plus = s.subscribe(s.maya, id('plus')); await assert.rejects(s.take(s.sam, plus), refuses('gone', 409)); s.at.now += DAY; s.bigger(plus, id('pro'), { appAccountToken: s.sam }); await s.take(s.sam, plus); assert.equal(s.plan(s.sam).id, 'pro');
});

test('deleting starts while we’re asking Apple, and nothing is written', async (t) => {
  const s = setUp(t); const credit = s.buy(s.maya, 'com.punchymango.credit.10'); const plus = s.subscribe(s.maya, id('plus')); let go; const held = new Promise((done) => { go = done; }); s.has.hold = () => held; const both = [credit, plus].map((x) => s.tell(x)); await new Promise((done) => { setTimeout(done, 5); }); s.store.startDeleting(s.maya); const before = s.everything(); go(); assert.deepEqual(await Promise.all(both), [true, true]); assert.equal(s.everything(), before);
});

test('after a deletion only what the plan gave stays, without the account, and only until that month ends', async (t) => {
  const s = setUp(t); const kept = () => s.raw.prepare('select * from apple_month').all().map((x) => ({ ...x })); const pro = s.subscribe(s.maya, id('pro')); await s.take(s.maya, pro); const begins = s.at.now; s.at.now = pro.tx.expiresDate - 20 * DAY; leave(s, s.maya);
  assert.deepEqual(kept(), [{ id: pro.tx.originalTransactionId, begins, ends: pro.tx.expiresDate, credit: 2000, carried: 0, messages: 500, carried_messages: 0, until: s.at.now + 20 * DAY }]); s.at.now = pro.tx.expiresDate - 1; s.store.tidyDeleted(); assert.equal(kept().length, 1); s.at.now += 1; s.store.tidyDeleted(); assert.deepEqual(kept(), []);
  // The same after a refund, as Apple can take that back.
  const plus = s.subscribe(s.sam, id('plus')); await s.take(s.sam, plus); s.at.now += 1; plus.status = 5; plus.tx.revocationDate = s.at.now; await s.tell(plus, 'REFUND'); leave(s, s.sam); assert.deepEqual(Object.keys(kept()[0]), ['id', 'begins', 'ends', 'credit', 'carried', 'messages', 'carried_messages', 'until']); assert.doesNotMatch(JSON.stringify(kept()), /@|sam/); s.at.now = plus.tx.expiresDate; s.store.tidyDeleted(); assert.deepEqual(kept(), []);
});

test('what a plan gave goes 30 days after the deletion when the month is longer', async (t) => {
  const s = setUp(t); const pro = s.subscribe(s.maya, id('pro')); await s.take(s.maya, pro); leave(s, s.maya); const kept = () => s.raw.prepare('select count(*) as n from apple_month').get().n; s.at.now += 30 * DAY - 1; assert.ok(s.at.now < pro.tx.expiresDate); s.store.tidyDeleted(); assert.equal(kept(), 1); s.at.now += 1; s.store.tidyDeleted(); assert.equal(kept(), 0);
});

test('a refund around a deletion counts for the next plan only when Apple didn’t take it back', async (t) => {
  for (const [when, back, credit, messages] of [['before', true, 1500, 350], ['before', false, 2000, 500], ['after', false, 2000, 500], ['never', false, 1500, 350]]) {
    const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); const refund = async () => { s.at.now += 1; plus.status = 5; plus.tx.revocationDate = s.at.now; await s.tell(plus, 'REFUND'); }; if (when === 'before') await refund(); leave(s, s.maya); if (when === 'after') await refund(); s.at.now += 1; if (back) { plus.status = 1; delete plus.tx.revocationDate; await s.tell(plus, 'REFUND_REVERSED'); }
    const again = s.person('maya'); s.at.now += 1; s.bigger(plus, id('pro'), { appAccountToken: again, revocationDate: undefined }); await s.take(again, plus); await s.tell(plus); assert.deepEqual([s.plan(again).monthlyLeft, s.plan(again).messages - s.plan(again).messagesUsed], [credit, messages], `${when} ${back}`);
  }
});

test('a purchase isn’t lost when Apple’s history for it isn’t there', async (t) => {
  for (const [name, history] of [['a 404', async () => { throw Object.assign(new Error(), { httpStatusCode: 404 }); }], ['null', async () => ({ signedTransactions: null })], ['nothing', async () => ({})]]) {
    const s = setUp(t); await s.apple.refresh(); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); leave(s, s.maya); const again = s.person('maya'); s.at.now += HOUR; s.bigger(plus, id('pro'), { appAccountToken: again }); s.miss(plus, 'DID_CHANGE_RENEWAL_PREF');
    const real = s.api.Production.getTransactionHistory; s.api.Production.getTransactionHistory = history; await assert.rejects(s.take(again, plus), refuses('apple', 503), name); await s.apple.refresh(); assert.equal(s.plan(again).id, 'free');
    // Later than the overlap of two looks, so it only comes when the look still begins at the same place.
    s.api.Production.getTransactionHistory = real; s.at.now += 5 * HOUR; await s.apple.refresh(); assert.equal(s.plan(again).id, 'pro', name);
  }
});

test('after a deletion the same person starts fresh, and buys again on the same Apple ID', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); leave(s, s.maya); assert.equal(s.raw.prepare('select count(*) as n from apple').get().n, 0); assert.deepEqual(s.lines(), [{ account: s.maya, kind: 'apple', ref: `apple:${plus.tx.originalTransactionId}`, cents: 0 }]);
  const again = s.person('maya'); await assert.rejects(s.take(again, plus), refuses('gone', 409)); s.at.now = plus.tx.expiresDate + 5 * DAY; s.bigger(plus, id('plus'), { appAccountToken: again }); await s.take(again, plus); assert.deepEqual([s.plan(again).id, s.plan(again).monthlyLeft], ['plus', 500]);
});

test('the database opens after an update, and after going back to the version before', async (t) => {
  const old = mkdtempSync(join(tmpdir(), 'punchy-old-')); const repo = join(import.meta.dirname, '..'); let files = true;
  try { for (const name of ['store', 'plans', 'mail']) execFileSync('sh', ['-c', `git show e4c62b9:server/${name}.mjs > "${join(old, `${name}.mjs`)}"`], { cwd: repo, stdio: 'pipe' }); } catch { files = false; }
  if (!files) { t.diagnostic('NOT TESTED: opening the database after an update and a rollback. This copy of the code has no git history, so the version before isn’t here.'); return t.skip('NOT TESTED: no git history here, so the update and the rollback weren’t tried'); }
  const before = await import(join(old, 'store.mjs')); const at = { now: Date.UTC(2027, 0, 5) }; const now = () => at.now; const path = join(old, 'p.db'); const stripe = { sub: 'sub_1', plan: 'pro', extra: 0, yearly: false, leaving: false, from: at.now, paidUntil: at.now + 30 * DAY, until: at.now + 33 * DAY, later: null };
  let store = before.openStore(path, { now }); const maya = store.addAccount('maya@shop.example', 300).id; const sam = store.addAccount('sam@shop.example').id; const pal = store.addAccount('pal@shop.example').id; store.setBilling(maya, stripe); store.close();
  const plan = (id, plan, more = {}) => ({ id, period: id, shop: 'Production', signed: 1, over: false, renewal: false, free: false, ends: at.now + 30 * DAY, plan, yearly: false, leaving: false, from: at.now, paidUntil: at.now + 30 * DAY, until: at.now + 33 * DAY, later: null, ...more });
  store = openStore(path, { now }); assert.deepEqual([store.planOf(maya).id, store.balance(maya)], ['pro', 2300]); store.setApple(maya, plan('1', 'agency')); store.setApple(sam, plan('2', 'plus')); store.setApple(pal, plan('3', 'plus')); store.setAppleCredit(sam, { id: '9', shop: 'Production', signed: 1, cents: 1000, back: 0 }); store.close();
  // Back: plans and credit are still there, Stripe goes on, and an account can be deleted.
  store = before.openStore(path, { now }); assert.deepEqual([store.planOf(maya).id, store.planOf(sam).id, store.balance(sam), store.running()], ['agency', 'plus', 1500, ['sub_1']]); store.setBilling(maya, stripe); store.startDeleting(pal); store.clearAccount(pal); at.now += 40 * DAY; assert.equal(store.planOf(sam).id, 'free'); store.close();
  // And forward again.
  store = openStore(path, { now }); store.tidyDeleted(); assert.equal(store.billingOf(sam).biller, null); store.setApple(sam, plan('2', 'plus', { signed: 2, period: '2b', renewal: true })); assert.deepEqual([store.planOf(sam).id, store.balance(sam), store.appleToLook(now(), 0).length], ['plus', 1500, 2]); store.close();
});

// Apple's own library, with a made-up Apple at the root.
test('the real library takes only what’s signed under Apple’s root, for our app and the right shop', async (t) => {
  const { KJUR, KEYUTIL } = createRequire(import.meta.resolve('@apple/app-store-server-library'))('jsrsasign'); const pair = () => generateKeyPairSync('ec', { namedCurve: 'P-256', publicKeyEncoding: { type: 'spki', format: 'pem' }, privateKeyEncoding: { type: 'pkcs8', format: 'pem' } });
  const chain = (marked = true) => { const [root, middle, leaf] = [pair(), pair(), pair()]; const cert = (name, by, key, signer, ca, mark) => new KJUR.asn1.x509.Certificate({ version: 3, serial: { int: 7 }, issuer: { str: `/CN=${by}` }, subject: { str: `/CN=${name}` }, notbefore: '250101000000Z', notafter: '490101000000Z', sbjpubkey: KEYUTIL.getKey(key.publicKey), ext: [{ extname: 'basicConstraints', cA: ca }, ...(mark ? [{ extname: mark, extn: '0500' }] : [])], sigalg: 'SHA256withECDSA', cakey: KEYUTIL.getKey(signer.privateKey) }).getEncodedHex(); const certs = [cert('leaf', 'middle', leaf, middle, false, marked && '1.2.840.113635.100.6.11.1'), cert('middle', 'root', middle, root, true, marked && '1.2.840.113635.100.6.2.1'), cert('root', 'root', root, root, true)].map((hex) => Buffer.from(hex, 'hex')); return { root: certs[2], sign: (body) => KJUR.jws.JWS.sign('ES256', { alg: 'ES256', x5c: certs.map((c) => c.toString('base64')) }, JSON.stringify(body), leaf.privateKey) }; };
  const real = chain(); const other = chain(); const { privateKey } = pair(); const settings = { issuerId: 'i', keyId: 'k', privateKey: privateKey.replaceAll('\n', '\\n'), appId: '123', roots: [real.root], online: false }; const shop = await openApple(settings);
  const at = Date.now(); const store = openStore(join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db')); t.after(() => store.close()); const { id: maya } = store.addAccount('maya@shop.example'); t.mock.method(console, 'error', () => {});
  const tx = (more) => ({ transactionId: '1', originalTransactionId: '1', bundleId: BUNDLE, environment: 'Production', productId: 'com.punchymango.credit.10', appAccountToken: maya, purchaseDate: at, signedDate: at, inAppOwnershipType: 'PURCHASED', quantity: 1, ...more }); const answers = { Production: tx(), Sandbox: tx({ environment: 'Sandbox' }) };
  const api = Object.fromEntries(Object.entries(answers).map(([name, body]) => [name, { getTransactionInfo: async () => ({ signedTransactionInfo: real.sign(body) }) }])); const apple = createApple({ store, api, verifier: shop.verifier, testers: [] }); const note = (by, body, more = {}) => by.sign({ notificationType: 'ONE_TIME_CHARGE', signedDate: at, data: { bundleId: BUNDLE, environment: body.environment, signedTransactionInfo: by.sign(body), ...(body.environment === 'Production' ? { appAppleId: 123 } : {}), ...more } });
  for (const bad of [other.sign(tx()), chain(false).sign(tx()), real.sign(tx({ bundleId: 'com.other.app' })), real.sign(tx({ environment: 'Xcode' })), real.sign(tx({ environment: 'LocalTesting' })), real.sign(tx()).replace(/\.[^.]+\./, `.${Buffer.from(JSON.stringify(tx({ quantity: 9 }))).toString('base64url')}.`), 'a.b.c']) await assert.rejects(apple.take(maya, bad), refuses('bad', 400));
  for (const bad of [note(other, tx()), note(real, tx(), { appAppleId: 9 }), note(real, tx(), { bundleId: 'com.other.app' })]) assert.equal(await apple.hear(bad), false);
  await assert.rejects(apple.take(maya, real.sign(answers.Sandbox)), refuses('test', 403)); assert.equal(await apple.hear(note(real, answers.Sandbox)), true); assert.equal(store.balance(maya), 0);
  assert.equal(await apple.hear(note(real, tx())), true); assert.deepEqual(await apple.take(maya, real.sign(tx())), { plan: 'free', cents: 1000 }); assert.equal(typeof shop.api.Sandbox.getAllSubscriptionStatuses, 'function');
});

test('settings that are missing or wrong leave buying off and say which', async (t) => {
  const said = []; t.mock.method(console, 'log', (...words) => { said.push(words.join(' ')); }); const key = generateKeyPairSync('ec', { namedCurve: 'P-256' }).privateKey.export({ type: 'pkcs8', format: 'pem' });
  const full = { issuerId: 'i', keyId: 'k', privateKey: key, appId: '123' }; assert.ok(await openApple(full)); assert.equal(said.length, 0);
  for (const [name, word] of [['issuerId', 'APPLE_ISSUER_ID'], ['keyId', 'APPLE_KEY_ID'], ['privateKey', 'APPLE_PRIVATE_KEY'], ['appId', 'APPLE_APP_ID']]) { assert.equal(await openApple({ ...full, [name]: undefined }), null); assert.match(said.at(-1), new RegExp(word)); }
  for (const wrong of [{ privateKey: 'secret-thing' }, { appId: 'com.punchymango.app' }]) { assert.equal(await openApple({ ...full, ...wrong }), null); assert.match(said.at(-1), /APPLE_/); assert.doesNotMatch(said.at(-1), /secret-thing/); }
});

test('testers can be listed with commas, semicolons, spaces or new lines', () => {
  assert.deepEqual(testersIn('A@shop.example, b@shop.example;c@shop.example\nd@shop.example  e@shop.example,,nobody', undefined, ' review@shop.example '), ['a@shop.example', 'b@shop.example', 'c@shop.example', 'd@shop.example', 'e@shop.example', 'review@shop.example']); assert.deepEqual(testersIn(undefined, 'a@shop.example', 'A@shop.example'), ['a@shop.example']);
});

test('a suspended account’s renewals and refunds at Apple still count', async (t) => {
  const s = setUp(t); const plus = s.subscribe(s.maya, id('plus')); await s.take(s.maya, plus); s.store.suspend(s.maya);
  s.at.now = plus.tx.expiresDate; s.renew(plus); await s.tell(plus); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['plus', 500]);
  s.at.now += HOUR; plus.status = 5; plus.tx.revocationDate = s.at.now; await s.tell(plus, 'REFUND'); assert.deepEqual([s.plan().id, s.plan().monthlyLeft], ['free', 0]); assert.equal(s.store.isSuspended(s.maya), true);
});
