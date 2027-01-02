import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createBilling } from './billing.mjs';
import { addMonths } from './plans.mjs';
import { openStore } from './store.mjs';
import { createStripe, formOf, readEvent } from './stripe.mjs';

const DAY = 24 * 60 * 60_000;
// When Stripe's own description of its API is at hand, every request is checked against it too.
const SPEC = process.env.STRIPE_SPEC && existsSync(process.env.STRIPE_SPEC) ? JSON.parse(readFileSync(process.env.STRIPE_SPEC, 'utf8')).paths : null;
const fits = (schema, value, at) => {
  if (!schema) throw new Error(`Stripe has no ${at}`);
  if (schema.anyOf) { const said = schema.anyOf.map((s) => { try { fits(s, value, at); return null; } catch (error) { return error; } }); if (said.every(Boolean)) throw said[0]; return; }
  if (schema.type === 'object') { if (typeof value !== 'object') throw new Error(`${at} isn’t a group`); for (const k of schema.required ?? []) if (!(k in value)) throw new Error(`${at} needs ${k}`); for (const [k, v] of Object.entries(value)) fits(schema.properties?.[k] ?? (schema.additionalProperties || undefined), v, `${at}.${k}`); return; }
  if (schema.type === 'array') { for (const v of Object.values(value)) fits(schema.items, v, `${at}[]`); return; }
  if (typeof value === 'object') throw new Error(`${at} isn’t a group`);
  if (schema.enum && !schema.enum.includes(value)) throw new Error(`${at} can’t be ${value}`);
  if (schema.type === 'integer' && !/^-?\d+$/.test(value)) throw new Error(`${at} isn’t a whole number`);
};
const known = (method, path, values) => {
  if (!SPEC) return;
  const route = Object.keys(SPEC).find((p) => SPEC[p][method.toLowerCase()] && new RegExp(`^${p.replace(/\{[^}]+\}/g, '[^/]+')}$`).test(`/v1${path}`)); if (!route) throw new Error(`Stripe has no ${method} ${path}`);
  const about = SPEC[route][method.toLowerCase()];
  if (method === 'POST') fits(Object.values(about.requestBody.content)[0].schema, values, path);
  else for (const [k, v] of Object.entries(values)) fits(about.parameters.find((p) => p.name === k)?.schema, v, `${path}?${k}`);
};
const unform = (text) => { const out = {}; for (const [k, v] of new URLSearchParams(text)) { const keys = k.replace(/\]/g, '').split('['); let at = out; keys.forEach((key, i) => { if (i === keys.length - 1) at[key] = v; else at = at[key] ??= {}; }); } return out; };

// A stand-in for Stripe that keeps customers, prices, subscriptions and payments.
const setUp = (t) => {
  const at = { now: Date.UTC(2027, 0, 5, 12) }; const secs = () => Math.floor(at.now / 1000); let n = 0; const state = { declines: false }; const asked = [];
  const db = { products: {}, prices: {}, customers: {}, sessions: {}, subs: {}, charges: {}, portals: {}, hooks: {}, bills: {} };
  const id = (kind) => `${kind}_${++n}`; const answer = (body, status = 200) => new Response(JSON.stringify(body), { status }); const lost = () => answer({ error: { type: 'invalid_request_error', code: 'resource_missing', message: 'No such thing' } }, 404);
  const ends = (sub) => { const { recurring } = db.prices[sub.items.data[0].price.id]; let k = 1; while (addMonths(sub.billing_cycle_anchor * 1000, k * (recurring.interval === 'year' ? 12 : 1)) <= at.now) k += 1; return addMonths(sub.billing_cycle_anchor * 1000, k * (recurring.interval === 'year' ? 12 : 1)) / 1000; };
  const item = (price, quantity) => ({ id: id('si'), price: db.prices[price], quantity });
  const fetchImpl = async (address, init) => {
    const url = new URL(address); const path = url.pathname.slice(3); const [, kind, one, act] = path.split('/'); const { method } = init; const v = method === 'POST' ? unform(init.body) : unform(url.search.slice(1));
    asked.push({ method, path, v, headers: init.headers }); known(method, path, v);
    const row = { products: db.products, prices: db.prices, customers: db.customers, subscriptions: db.subs, charges: db.charges, webhook_endpoints: db.hooks }[kind];
    if (path === '/prices' && method === 'GET') return answer({ data: Object.values(db.prices).filter((p) => Object.values(v.lookup_keys).includes(p.lookup_key)) });
    if (path === '/prices') { const p = { id: id('price'), ...v, unit_amount: Number(v.unit_amount) }; db.prices[p.id] = p; return answer(p); }
    if (path === '/products') { db.products[v.id] = v; return answer(v); }
    if (path === '/customers') { const c = { id: id('cus'), ...v }; db.customers[c.id] = c; return answer(c); }
    if (path === '/webhook_endpoints') { const h = { id: id('we'), secret: 'whsec_test', ...v }; db.hooks[h.id] = h; return answer(h); }
    if (path === '/billing_portal/configurations') { const c = { id: id('bpc') }; db.portals[c.id] = c; return answer(c); }
    if (kind === 'billing_portal' && one === 'configurations') return db.portals[act] ? answer(db.portals[act]) : lost();
    if (path === '/billing_portal/sessions') return answer({ url: `https://billing.stripe.example/${v.customer}` });
    if (path === '/checkout/sessions' && method === 'GET') return answer({ data: Object.values(db.sessions).filter((x) => v.payment_intent && x.payment_intent === v.payment_intent) });
    if (path === '/invoice_payments') return state.shut ? answer({ error: { type: 'invalid_request_error' } }, 403) : answer({ data: v.payment.payment_intent in db.bills ? [{ invoice: { parent: { subscription_details: { subscription: db.bills[v.payment.payment_intent] } } } }] : [] });
    if (path === '/checkout/sessions') { const s = { id: id('cs'), object: 'checkout.session', status: 'open', payment_status: 'unpaid', currency: 'usd', url: 'https://checkout.stripe.example', ...v }; db.sessions[s.id] = s; return answer(s); }
    if (kind === 'checkout') { const s = db.sessions[path.split('/')[3]]; if (!s) return lost(); if (path.endsWith('/expire')) s.status = 'expired'; return answer(s); }
    if (path === '/invoices/create_preview') return answer({ amount_due: 5300 });
    if (kind === 'subscriptions' && method === 'POST') {
      const s = db.subs[one]; if (v.proration_behavior === 'always_invoice' && state.declines) return answer({ error: { type: 'card_error', code: 'card_declined', message: 'Your card was declined.' } }, 402);
      const before = s.items.data[0].price.recurring?.interval;
      s.items.data = Object.values(v.items).filter((i) => i.deleted !== 'true').map((i) => ({ id: i.id ?? id('si'), price: db.prices[i.price], quantity: Number(i.quantity) }));
      if (s.items.data[0].price.recurring.interval !== before) s.billing_cycle_anchor = secs();
      if (v.cancel_at_period_end) s.cancel_at_period_end = v.cancel_at_period_end === 'true';
      for (const i of s.items.data) i.current_period_end = ends(s); return answer(s);
    }
    if (kind === 'subscriptions' && method === 'DELETE') { db.subs[one].status = 'canceled'; return answer(db.subs[one]); }
    return row?.[one] ? answer(row[one]) : lost();
  };
  // A mistake in here would look like Stripe being down, so it's said out loud.
  const told = async (...args) => { try { return await fetchImpl(...args); } catch (error) { t.diagnostic(`stand-in: ${error.message}`); throw error; } };
  const store = openStore(join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db'), { now: () => at.now }); t.after(() => store.close());
  const make = () => createBilling({ store, stripe: createStripe('rk_secret', told), publicUrl: 'https://p.example', now: () => at.now }); const billing = make();
  const maya = store.addAccount('maya@shop.example').id; const last = () => db.sessions[store.billingOf(maya).checkout];
  const tell = (type, object) => { const raw = Buffer.from(JSON.stringify({ type, data: { object } })); return billing.hear(raw, `t=${secs()},v1=${createHmac('sha256', 'whsec_test').update(`${secs()}.${raw}`).digest('hex')}`); };
  // What happens when someone types their card on Stripe's page.
  const pay = async (s = last()) => {
    s.status = 'complete'; s.payment_status = 'paid'; s.payment_intent = id('pi'); const lines = Object.values(s.line_items);
    if (s.mode === 'subscription') { const sub = { id: id('sub'), customer: s.customer, status: 'active', billing_cycle_anchor: secs(), cancel_at_period_end: false, cancel_at: null, latest_invoice: { status: 'paid' }, items: { data: lines.map((l) => item(l.price, Number(l.quantity))) } }; for (const i of sub.items.data) i.current_period_end = ends(sub); db.subs[sub.id] = sub; s.subscription = sub.id; s.payment_intent = null; } else { s.amount_subtotal = Number(lines[0].price_data.unit_amount); db.charges[`ch_${s.payment_intent}`] = { id: `ch_${s.payment_intent}`, customer: s.customer, payment_intent: s.payment_intent, amount: s.amount_subtotal, amount_refunded: 0 }; }
    await tell('checkout.session.completed', s); return s;
  };
  // A new month at Stripe: the bill is open first, then paid or not.
  const renew = async (paid) => { const s = db.subs[store.billingOf(maya).sub]; for (const i of s.items.data) i.current_period_end = ends(s); s.latest_invoice = { status: 'open' }; await tell('customer.subscription.updated', s); if (paid) { s.latest_invoice = { status: 'paid' }; await tell('invoice.paid', { parent: { subscription_details: { subscription: s.id } } }); } else { s.status = 'past_due'; await tell('invoice.payment_failed', { parent: { subscription_details: { subscription: s.id } } }); } return s; };
  return { at, state, asked, db, store, billing, make, maya, last, tell, pay, renew, sub: () => db.subs[store.billingOf(maya).sub], plan: () => store.planOf(maya), buy: async (plan, more = {}) => { await billing.start(maya, { plan, ...more }); return pay(); } };
};

test('Stripe is set up once, with every price from the plans', async (t) => {
  const s = setUp(t); await s.billing.ready(); assert.equal(Object.keys(s.db.prices).length, 12); assert.equal(Object.keys(s.db.products).length, 6); assert.equal(Object.keys(s.db.hooks).length, 1);
  assert.deepEqual(Object.values(s.db.prices).filter((p) => p.product === 'punchy_mango_pro').map((p) => p.unit_amount), [9900, 98400]);
  await s.make().ready(); assert.equal(Object.keys(s.db.prices).length, 12); assert.equal(Object.keys(s.db.hooks).length, 1); assert.equal(s.asked[0].headers['Stripe-Version'], '2026-12-16.endive');
});

test('buying a plan gives it once it’s paid, with this month’s credit, however often Stripe says so', async (t) => {
  const s = setUp(t); await s.billing.start(s.maya, { plan: 'pro', extra: 2 }); assert.equal(s.plan().id, 'free');
  const paid = await s.pay(); assert.equal(s.plan().id, 'pro'); assert.equal(s.plan().adAccounts, 12); assert.equal(s.plan().monthlyLeft, 2000);
  await s.tell('checkout.session.completed', paid); await s.billing.check(s.maya, paid.id); await s.tell('customer.subscription.created', s.sub()); assert.equal(s.plan().monthlyLeft, 2000);
  await assert.rejects(s.billing.start(s.maya, { plan: 'plus' }), { code: 'has_plan' });
  assert.ok(!s.asked.some((r) => JSON.stringify(r.v).includes('payment_method_types')));
});

test('a new month brings credit only when it’s paid, and a card that keeps failing ends the plan after three days', async (t) => {
  const s = setUp(t); await s.buy('plus'); s.store.start({ account: s.maya, kind: 'picture', model: 'm', cents: 500, usd: 1 }, { mostWorking: 9, dailyUsd: 99 }); assert.equal(s.plan().monthlyLeft, 0);
  s.at.now += 31 * DAY; assert.equal(s.plan().id, 'plus'); assert.equal(s.plan().monthlyLeft, 0); await s.renew(true); assert.equal(s.plan().monthlyLeft, 500);
  s.at.now += 28 * DAY; const sub = await s.renew(false); assert.equal(s.plan().id, 'plus'); assert.equal(s.plan().monthlyLeft, 0);
  await assert.rejects(s.billing.change(s.maya, { plan: 'agency' }), { code: 'card' });
  s.at.now += 3 * DAY; assert.equal(s.plan().id, 'free'); assert.equal(s.billing.show(s.maya).late, true); await assert.rejects(s.billing.start(s.maya, { plan: 'plus' }), { code: 'has_plan' });
  sub.status = 'active'; sub.latest_invoice = { status: 'paid' }; await s.tell('invoice.paid', { parent: { subscription_details: { subscription: sub.id } } }); assert.equal(s.plan().id, 'plus'); assert.equal(s.plan().monthlyLeft, 500);
});

test('a bigger plan starts now for the price shown, and brings only the difference in credit', async (t) => {
  const s = setUp(t); await s.buy('plus'); s.at.now += 5 * DAY;
  const look = await s.billing.change(s.maya, { plan: 'pro' }); assert.equal(look.how, 'now'); assert.equal(look.cents, 5300); assert.equal(s.plan().id, 'plus');
  await assert.rejects(s.billing.change(s.maya, { plan: 'pro', at: look.at - 3600 }), /too old/);
  s.state.declines = true; await assert.rejects(s.billing.change(s.maya, { plan: 'pro', at: look.at }), { code: 'card' }); assert.equal(s.plan().id, 'plus'); s.state.declines = false;
  await s.billing.change(s.maya, { plan: 'pro', at: look.at }); assert.equal(s.plan().id, 'pro'); assert.equal(s.plan().monthlyLeft, 2000);
  const sent = s.asked.filter((r) => r.path === `/subscriptions/${s.sub().id}` && r.method === 'POST').at(-1); assert.equal(sent.v.proration_date, String(look.at)); assert.ok(sent.headers['Idempotency-Key']);
});

test('a smaller plan waits until the paid time is over, and can be taken back', async (t) => {
  const s = setUp(t); await s.buy('pro'); const look = await s.billing.change(s.maya, { plan: 'plus' }); assert.equal(look.how, 'later'); assert.equal(look.cents, 0);
  await s.billing.change(s.maya, { plan: 'plus', at: look.at }); assert.equal(s.plan().id, 'pro'); assert.equal(s.billing.show(s.maya).later.plan, 'plus'); await s.tell('customer.subscription.updated', s.sub()); assert.equal(s.plan().id, 'pro');
  await assert.rejects(s.billing.change(s.maya, { plan: 'agency' }), /start later/);
  const keep = await s.billing.change(s.maya, { plan: 'pro' }); assert.equal(keep.how, 'keep'); await s.billing.change(s.maya, { plan: 'pro', at: keep.at }); assert.equal(s.billing.show(s.maya).later, null); assert.equal(s.sub().items.data[0].price.product, 'punchy_mango_pro');
  const again = await s.billing.change(s.maya, { plan: 'plus' }); await s.billing.change(s.maya, { plan: 'plus', at: again.at }); s.at.now += 31 * DAY; await s.renew(true);
  assert.equal(s.plan().id, 'plus'); assert.equal(s.plan().monthlyLeft, 500); assert.equal(s.billing.show(s.maya).later, null); assert.equal(s.plan().monthly, 500);
});

test('going up and down can’t collect credit twice in a month', async (t) => {
  const s = setUp(t); await s.buy('plus'); const to = async (plan) => { const { at } = await s.billing.change(s.maya, { plan }); await s.billing.change(s.maya, { plan, at }); };
  await to('pro'); s.store.start({ account: s.maya, kind: 'picture', model: 'm', cents: 2000, usd: 1 }, { mostWorking: 9, dailyUsd: 99 }); await to('plus'); await to('pro'); assert.equal(s.plan().monthlyLeft, 0);
});

test('a year brings credit every month, and can’t go back to monthly early', async (t) => {
  const s = setUp(t); await s.buy('plus'); const { at } = await s.billing.change(s.maya, { plan: 'plus', yearly: true }); await s.billing.change(s.maya, { plan: 'plus', yearly: true, at }); assert.equal(s.billing.show(s.maya).yearly, true); assert.equal(s.plan().monthlyLeft, 500);
  await assert.rejects(s.billing.change(s.maya, { plan: 'plus' }), /paid for the year/);
  for (let m = 0; m < 6; m += 1) { s.at.now += 31 * DAY; assert.equal(s.plan().monthlyLeft, 500); }
  assert.equal(s.plan().id, 'plus');
});

test('extra ad accounts: more now, fewer later', async (t) => {
  const s = setUp(t); await s.buy('plus'); const to = async (extra) => { const { at, how } = await s.billing.change(s.maya, { plan: 'plus', extra }); await s.billing.change(s.maya, { plan: 'plus', extra, at }); return how; };
  assert.equal(await to(3), 'now'); assert.equal(s.plan().adAccounts, 6); assert.equal(await to(0), 'later'); assert.equal(s.plan().adAccounts, 6); s.at.now += 31 * DAY; await s.renew(true); assert.equal(s.plan().adAccounts, 3);
  await assert.rejects(s.billing.change(s.maya, { plan: 'plus', extra: -1 }), { code: 'bad' }); await assert.rejects(s.billing.change(s.maya, { plan: 'free' }), { code: 'bad' });
});

test('a cancelled plan runs to the end of what’s paid', async (t) => {
  const s = setUp(t); await s.buy('plus'); const sub = s.sub(); sub.cancel_at_period_end = true; await s.tell('customer.subscription.updated', sub); assert.equal(s.billing.show(s.maya).leaving, true); assert.equal(s.plan().id, 'plus');
  s.at.now += 31 * DAY; assert.equal(s.plan().id, 'free'); sub.status = 'canceled'; await s.tell('customer.subscription.deleted', sub); assert.equal(s.billing.show(s.maya).paying, false); await s.buy('pro'); assert.equal(s.plan().id, 'pro');
});

test('bought credit comes once, stays, and goes again when the payment is given back', async (t) => {
  const s = setUp(t); for (const wrong of [5, 9.5, 501, '20']) await assert.rejects(s.billing.credit(s.maya, wrong), { code: 'bad' });
  await s.billing.credit(s.maya, 20); assert.equal(s.plan().own, 0); const paid = await s.pay(); await s.tell('checkout.session.async_payment_succeeded', paid); await s.billing.check(s.maya, paid.id); assert.equal(s.plan().own, 2000);
  const charge = s.db.charges[`ch_${paid.payment_intent}`]; charge.amount_refunded = 500; await s.tell('charge.refunded', charge); await s.tell('charge.refunded', charge); assert.equal(s.plan().own, 1500);
  s.store.start({ account: s.maya, kind: 'picture', model: 'm', cents: 1000, usd: 1 }, { mostWorking: 9, dailyUsd: 99 }); await s.tell('charge.dispute.created', { charge: charge.id }); assert.equal(s.plan().own, 0);
});

test('a disputed plan stops at once, and only when the payment was for it', async (t) => {
  const s = setUp(t); await s.buy('pro'); const sub = s.sub(); const charge = (pi, more = {}) => { s.db.charges[`ch_${pi}`] = { id: `ch_${pi}`, customer: sub.customer, payment_intent: pi, amount: 9900, amount_refunded: 0, ...more }; return { charge: `ch_${pi}` }; };
  s.db.subs.sub_old = { ...sub, id: 'sub_old' }; s.db.bills = { pi_x: sub.id, pi_old: 'sub_old' };
  for (const pi of ['pi_old', 'pi_none', null]) { assert.equal(await s.tell('charge.dispute.created', charge(pi)), true); assert.equal(s.plan().id, 'pro', String(pi)); } assert.equal(s.db.subs.sub_old.status, 'canceled'); assert.equal(sub.status, 'active');
  charge('pi_x', { amount_refunded: 9900 }); await s.tell('charge.refunded', { id: 'ch_pi_x' }); assert.equal(s.plan().id, 'pro');
  await s.tell('charge.dispute.created', charge('pi_x')); assert.equal(s.plan().id, 'free'); assert.equal(s.plan().monthlyLeft, 0); assert.equal(sub.status, 'canceled');
});

test('a key that can’t look up bills still stops a disputed plan', async (t) => {
  const s = setUp(t); t.mock.method(console, 'error', () => {}); await s.buy('pro'); s.state.shut = true; s.db.charges.ch_x = { id: 'ch_x', customer: s.sub().customer, payment_intent: 'pi_x', amount: 9900, amount_refunded: 0 };
  await s.tell('charge.dispute.created', { charge: 'ch_x' }); assert.equal(s.plan().id, 'free'); assert.match(console.error.mock.calls[0].arguments[0], /bills/);
});

test('credit that was given back or disputed stays away when the message that it was paid comes later', async (t) => {
  for (const [type, part, left] of [['charge.refunded', 2000, 0], ['charge.refunded', 500, 1500], ['charge.dispute.created', 0, 0]]) {
    const s = setUp(t); await s.buy('pro'); await s.billing.credit(s.maya, 20); const { tell } = s; const page = s.last(); page.status = 'complete'; page.payment_status = 'paid'; page.payment_intent = 'pi_late'; page.amount_subtotal = 2000;
    const charge = s.db.charges.ch_late = { id: 'ch_late', customer: page.customer, payment_intent: 'pi_late', amount: 2000, amount_refunded: part }; const about = type === 'charge.refunded' ? charge : { charge: 'ch_late' };
    for (const again of [1, 2]) { await tell(type, about); assert.equal(s.plan().own, left, `${type} ${again}`); await tell('checkout.session.completed', page); assert.equal(s.plan().own, left, `${type} ${again}`); }
    assert.equal(s.plan().id, 'pro'); assert.equal(s.sub().status, 'active');
  }
});

test('two clicks can’t open two payments, and other people’s payments do nothing here', async (t) => {
  const s = setUp(t); await Promise.all([s.billing.start(s.maya, { plan: 'plus' }), s.billing.start(s.maya, { plan: 'plus' })]); assert.equal(Object.values(s.db.sessions).filter((x) => x.status === 'open').length, 1); assert.equal(Object.keys(s.db.customers).length, 1);
  await s.tell('checkout.session.completed', { id: 'cs_other', customer: 'cus_other' }); await s.tell('charge.refunded', { id: 'nope' }).catch(() => {}); assert.equal(s.plan().id, 'free');
  const sam = s.store.addAccount('sam@shop.example').id; const paid = await s.pay(); await s.billing.check(sam, paid.id); assert.equal(s.store.planOf(sam).id, 'free'); assert.equal(s.plan().id, 'plus');
});

test('a message that never came is caught up with later, not on every start', async (t) => {
  const s = setUp(t); await s.buy('plus'); await s.billing.refresh(); s.at.now += 31 * DAY; for (const i of s.sub().items.data) i.current_period_end = Math.floor(s.at.now / 1000) + 30 * 86400;
  await s.billing.refresh(); assert.equal(s.plan().monthlyLeft, 500); const before = s.asked.length; await s.billing.refresh(); assert.equal(s.asked.length, before);
});

test('moving from a test key to a real one starts clean', async (t) => {
  const s = setUp(t); await s.buy('plus'); for (const kind of Object.values(s.db)) for (const key of Object.keys(kind)) delete kind[key];
  const real = s.make(); await real.start(s.maya, { plan: 'pro' }); await s.pay(); assert.equal(s.plan().id, 'pro'); assert.equal(Object.keys(s.db.hooks).length, 1);
});

test('only Stripe’s own fresh messages count', async (t) => {
  const s = setUp(t); await s.billing.ready(); const raw = Buffer.from('{"type":"invoice.paid","data":{"object":{}}}'); const now = () => s.at.now; const sign = (secret, time) => `t=${time},v1=${createHmac('sha256', secret).update(`${time}.${raw}`).digest('hex')}`; const at = Math.floor(s.at.now / 1000);
  assert.ok(readEvent(raw, sign('whsec_test', at), 'whsec_test', now)); for (const bad of [sign('other', at), sign('whsec_test', at - 900), '', undefined, `t=${at},v1=zz`]) assert.equal(await s.billing.hear(raw, bad), false);
  assert.equal(readEvent(raw, sign('', at), null, now), null); assert.equal(formOf({ a: { b: [1, { c: true }] }, d: undefined }).toString(), 'a%5Bb%5D%5B0%5D=1&a%5Bb%5D%5B1%5D%5Bc%5D=true');
});

test('our log has what Stripe needs to find a fault, and none of its words', async (t) => {
  const logged = []; t.mock.method(console, 'error', (...line) => logged.push(line.join(' ')));
  const answer = () => new Response(JSON.stringify({ error: { type: 'invalid_request_error', code: 'email_invalid', message: 'Invalid email address: maya@shop.example' } }), { status: 400, headers: { 'request-id': 'req_123' } });
  const store = openStore(':memory:'); t.after(() => store.close()); const id = store.signIn('maya@shop.example', 'web', Date.now() + 1000);
  await assert.rejects(createBilling({ store, stripe: createStripe('rk_secret', async () => answer()), publicUrl: 'https://p.example' }).manage(id), (error) => error.code === 'stripe');
  assert.deepEqual(logged, ['Stripe refused: 400 invalid_request_error email_invalid req_123']);
});

test('a suspended account’s renewals, refunds and endings at Stripe still count', async (t) => {
  const s = setUp(t); await s.buy('plus'); await s.billing.credit(s.maya, 10); const bought = await s.pay(); s.store.suspend(s.maya); await assert.rejects(s.billing.manage(s.maya), { code: 'suspended' });
  s.at.now += 31 * DAY; await s.renew(true); assert.equal(s.plan().id, 'plus'); assert.equal(s.plan().monthlyLeft, 500);
  const had = s.store.balance(s.maya); const charge = s.db.charges[`ch_${bought.payment_intent}`]; charge.amount_refunded = charge.amount; await s.tell('charge.refunded', charge); assert.equal(s.store.balance(s.maya), had - 1000);
  const sub = s.sub(); sub.status = 'canceled'; await s.tell('customer.subscription.deleted', sub); assert.equal(s.plan().id, 'free'); assert.equal(s.store.isSuspended(s.maya), true);
});
