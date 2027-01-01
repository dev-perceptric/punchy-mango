// Paying for plans and credit. Cards are only ever typed on Stripe's own pages.
// What someone pays for is always read back from Stripe, never taken from a page or from what a message says, so a message
// that comes twice, late or in the wrong order can't give anyone too much.
import { PLANS } from './plans.mjs';
import { SUSPENDED } from './store.mjs';
import { readEvent, StripeError, VERSION } from './stripe.mjs';

const DAY_MS = 24 * 60 * 60_000;
// How long a plan goes on after its paid time, while Stripe tries the card again.
const GRACE_MS = 3 * DAY_MS;
// A new bill is paid about an hour after the month starts, so it isn't late before this.
const LATE_MS = DAY_MS / 2;
const LOOK_MS = DAY_MS / 4;
const QUOTE_MS = 15 * 60_000;
export const LEAST_CREDIT = 10; const MOST_CREDIT = 500; const MOST_EXTRA = 100;
const PAID = Object.keys(PLANS).filter((p) => PLANS[p].month > 0);
const HEARS = ['checkout.session.completed', 'checkout.session.async_payment_succeeded', 'customer.subscription.created', 'customer.subscription.updated', 'customer.subscription.deleted', 'invoice.paid', 'invoice.payment_failed', 'charge.refunded', 'charge.dispute.created'];
const UNPAID = 'Your last bill isn’t paid yet. Update your card under “Card and bills” first.';
const AT_APPLE = 'You pay for your plan through Apple. To change or cancel it, open your iPhone’s settings and go to Subscriptions.';
const TAG = 'punchy_mango_qhwkzrtv';

const no = (problem, code = 'bad', status = 400) => Object.assign(new Error(problem), { problem, code, status });
const part = encodeURIComponent;
const idOf = (thing) => (typeof thing === 'string' ? thing : thing?.id ?? null);
const productOf = (plan, extra) => `punchy_mango_${plan}${extra ? '_extra' : ''}`;
const centsOf = (plan, extra, yearly) => 100 * (extra ? PLANS[plan].extra * (yearly ? 12 : 1) : yearly ? PLANS[plan].year * 12 : PLANS[plan].month);
// The amount is in the key, so a new price in plans.mjs makes a new one at Stripe and people who already pay keep theirs.
const keyOf = (plan, extra, yearly) => `${productOf(plan, extra)}_${yearly ? 'year' : 'month'}_${centsOf(plan, extra, yearly)}`;

export const createBilling = ({ store, stripe, publicUrl, now = Date.now }) => {
  // Makes our products, prices, the page for bills and the address Stripe sends messages to, the first time they're needed.
  const madeUp = async () => {
    const wanted = PAID.flatMap((plan) => [false, true].flatMap((extra) => [false, true].map((yearly) => ({ plan, extra, yearly, key: keyOf(plan, extra, yearly) }))));
    const prices = new Map();
    for (let i = 0; i < wanted.length; i += 10) for (const p of (await stripe.get('/prices', { lookup_keys: wanted.slice(i, i + 10).map((w) => w.key), active: true, limit: 100 })).data) prices.set(p.lookup_key, p.id);
    for (const w of wanted.filter((x) => !prices.has(x.key))) {
      const id = productOf(w.plan, w.extra);
      await stripe.get(`/products/${id}`).catch(async (error) => {
        if (error.status !== 404) throw error;
        await stripe.post('/products', { id, name: w.extra ? `Extra ad account for ${PLANS[w.plan].name}` : `Punchy Mango ${PLANS[w.plan].name}`, tax_code: 'txcd_10103001', ...(w.extra ? { unit_label: 'ad account' } : {}) });
      });
      prices.set(w.key, (await stripe.post('/prices', { product: id, currency: 'usd', unit_amount: centsOf(w.plan, w.extra, w.yearly), recurring: { interval: w.yearly ? 'year' : 'month' }, lookup_key: w.key })).id);
    }
    const kept = async (name, path, make) => { const id = store.setting(name); if (id && await stripe.get(`${path}/${id}`).catch((error) => { if (error.status === 404) return null; throw error; })) return; await make(); };
    await kept('stripe.portal', '/billing_portal/configurations', async () => {
      const made = await stripe.post('/billing_portal/configurations', { business_profile: { headline: 'Punchy Mango', privacy_policy_url: `${publicUrl}/privacy`, terms_of_service_url: `${publicUrl}/terms` }, default_return_url: `${publicUrl}/account`, features: { invoice_history: { enabled: true }, payment_method_update: { enabled: true }, customer_update: { enabled: true, allowed_updates: ['address', 'name', 'tax_id'] }, subscription_cancel: { enabled: true, mode: 'at_period_end' } } });
      store.setSetting('stripe.portal', made.id);
    });
    if (publicUrl.startsWith('https://')) await kept('stripe.hook', '/webhook_endpoints', async () => {
      const made = await stripe.post('/webhook_endpoints', { url: `${publicUrl}/stripe`, enabled_events: HEARS, api_version: VERSION, description: 'Punchy Mango plans and credit' });
      store.setSetting('stripe.secret', made.secret); store.setSetting('stripe.hook', made.id);
    });
    return prices;
  };
  let ready = null;
  const prices = () => { ready ??= madeUp().catch((error) => { ready = null; throw error; }); return ready; };
  const ask = async (work) => {
    try { return await work(); } catch (error) {
      if (!(error instanceof StripeError)) throw error;
      if (error.type === 'card_error' || error.status === 402) throw no('The card was turned down, so nothing changed. Try another card under “Card and bills”.', 'card', 402);
      // Stripe's own words can name a customer or an address, so they aren't logged. They're at Stripe, under the number of the request.
      console.error('Stripe refused:', error.status, error.type ?? '-', error.code ?? '-', error.request ?? '-');
      throw no('Stripe didn’t go along with that, so nothing changed. Try again in a minute.', 'stripe', 502);
    }
  };

  // One thing at a time for each person, so two clicks can't open two payments.
  const lines = new Map();
  const inTurn = (account, work) => { const mine = (lines.get(account) ?? Promise.resolve()).then(() => ask(work)); const line = mine.catch(() => {}).then(() => { if (lines.get(account) === line) lines.delete(account); }); lines.set(account, line); return mine; };
  // The same for what a person asks for, which ends when their account is being deleted or is suspended. What Stripe and Apple tell us goes on. A request can wait in line for longer than that.
  const locked = (account) => (store.isDeleting(account) ? no('This account is being deleted.', 'deleting', 409) : store.isSuspended(account) ? no(SUSPENDED, 'suspended', 403) : null);
  const forPerson = (account, work) => inTurn(account, async () => { const why = locked(account); if (why) throw why; return work(); });
  const customerOf = async (account) => {
    const { customer, email } = store.billingOf(account);
    if (customer) { const held = await stripe.get(`/customers/${customer}`).catch((error) => { if (error.status === 404) return null; throw error; }); if (held && !held.deleted) return customer; }
    const made = await stripe.post('/customers', { email: email ?? undefined, description: 'Punchy Mango' }, `customer-${account}-${customer ?? 'first'}`);
    store.setCustomer(account, made.id); return made.id;
  };
  // What a subscription is for, or null when it isn't one of ours.
  const readSub = (sub) => {
    const items = sub.items.data; const at = (item) => idOf(item.price.product);
    const base = items.find((i) => PAID.some((p) => at(i) === productOf(p, false))); if (!base) return null;
    const plan = PAID.find((p) => at(base) === productOf(p, false)); const more = items.find((i) => at(i) === productOf(plan, true));
    return { plan, base, more, others: items.filter((i) => i !== base && i !== more), extra: more?.quantity ?? 0, yearly: base.price.recurring.interval === 'year', ends: base.current_period_end * 1000, from: sub.billing_cycle_anchor * 1000 };
  };
  const getSub = (id) => stripe.get(`/subscriptions/${part(id)}`, { expand: ['latest_invoice'] });
  // What we know about someone's plan at Stripe, also while a bigger one from Apple counts.
  const ourSide = (account) => { const b = store.billingOf(account); return b.biller === 'apple' ? { ...b, plan: 'free', extra: 0, yearly: false, leaving: false, paidUntil: null, later: null, ...b.stripe } : b; };
  const notAtApple = (account) => { if (store.billingOf(account).biller === 'apple') throw no(AT_APPLE, 'apple_plan'); };
  // Makes our side match a subscription at Stripe.
  const sync = async (id) => {
    const sub = await getSub(id); const account = store.accountOfCustomer(idOf(sub.customer)); const has = readSub(sub);
    if (!account || !has || sub.status.startsWith('incomplete')) return;
    const b = ourSide(account);
    if (['canceled', 'unpaid'].includes(sub.status)) { store.endBilling(account, sub.id); return; }
    // The bill for a new month is open for about an hour, and longer when the card is turned down. Only paid time counts.
    const paidUntil = sub.latest_invoice?.status === 'paid' ? has.ends : b.sub === sub.id ? b.paidUntil : null;
    if (!paidUntil) return;
    // A smaller plan is already set at Stripe, but what's paid for stays until its time is over.
    const waits = b.sub === sub.id && b.later && paidUntil <= b.later.at;
    const leaving = sub.cancel_at_period_end || sub.cancel_at !== null;
    store.setBilling(account, { sub: sub.id, plan: waits ? b.plan : has.plan, extra: waits ? b.extra : has.extra, yearly: has.yearly, leaving, from: has.from, paidUntil, until: leaving ? paidUntil : paidUntil + GRACE_MS, later: waits ? b.later : null });
  };
  // Adds bought credit, once for each payment.
  const addCredit = (account, session) => { if (session.mode === 'payment' && session.payment_intent && session.currency === 'usd') store.topUp(account, idOf(session.payment_intent), session.amount_subtotal); };
  const isPaid = (account, session) => session.client_reference_id === account && session.payment_status !== 'unpaid' && session.status === 'complete';
  const settle = async (id) => {
    const session = await stripe.get(`/checkout/sessions/${part(id)}`); const account = store.accountOfCustomer(idOf(session.customer));
    if (!account || !isPaid(account, session)) return account;
    if (session.mode === 'subscription' && session.subscription) await sync(idOf(session.subscription));
    addCredit(account, session);
    return account;
  };
  // The plan a payment was for, or null. Until the key may read that, it's the plan they have now.
  const subOfPayment = async (account, payment) => {
    try { const [bill] = (await stripe.get('/invoice_payments', { payment: { type: 'payment_intent', payment_intent: payment }, limit: 1, expand: ['data.invoice'] })).data; return idOf(bill?.invoice?.parent?.subscription_details?.subscription); } catch (error) {
      if (error.status !== 403) throw error;
      console.error('The Stripe key can’t read which bills a payment was for. Give it read access to Invoices.'); return store.billingOf(account).sub;
    }
  };

  const wantedOf = ({ plan, yearly, extra = 0 }) => {
    if (!PAID.includes(plan)) throw no('Pick Plus, Pro or Agency.');
    if (!Number.isInteger(extra) || extra < 0 || extra > MOST_EXTRA) throw no(`Pick 0 to ${MOST_EXTRA} extra ad accounts.`);
    return { plan, yearly: yearly === true, extra };
  };
  const checkout = async (account, values) => {
    const customer = await customerOf(account); const { checkout: last } = store.billingOf(account);
    // A page left open in another tab could be paid as well, so it's closed first.
    if (last) {
      const old = await stripe.get(`/checkout/sessions/${last}`).catch(() => null);
      if (old?.status === 'open') await stripe.post(`/checkout/sessions/${last}/expire`).catch(() => {});
      if (old?.status === 'complete') await settle(last);
    }
    // A plan from another Stripe account, such as a test one, isn't there any more and doesn't count.
    const { sub } = store.billingOf(account);
    if (sub) await getSub(sub).catch((error) => { if (error.status !== 404) throw error; store.endBilling(account, sub); });
    if (values.mode === 'subscription' && store.billingOf(account).sub) throw no('You already have a plan. Change it on your account page.', 'has_plan');
    const session = await stripe.post('/checkout/sessions', { customer, client_reference_id: account, success_url: `${publicUrl}/account?paid={CHECKOUT_SESSION_ID}`, cancel_url: `${publicUrl}/account`, integration_identifier: TAG, customer_update: { name: 'auto', address: 'auto' }, ...values });
    store.setCheckout(account, session.id);
    // `npm run suspend` is another program. It may have looked for open pages just before this one was made, so this one is closed here.
    // The same when the account is being deleted by now.
    const why = locked(account); if (why) { await stripe.post(`/checkout/sessions/${part(session.id)}/expire`).catch(() => {}); throw why; }
    return { url: session.url };
  };
  // Closes every payment page that's still open. Stripe only closes an open one. When it says no, the page has to be over, because someone
  // could still pay on it.
  const gone = (error) => { if (error.status !== 404 && error.code !== 'resource_missing') throw error; };
  const pagesOf = async (customer, status) => (customer ? (await stripe.get('/checkout/sessions', { customer, limit: 100, status }).catch(gone))?.data ?? [] : []);
  const closePages = async (customer) => {
    for (const { id } of await pagesOf(customer, 'open')) await stripe.post(`/checkout/sessions/${part(id)}/expire`).catch(async (error) => {
      if (error.status !== 400) return gone(error);
      const page = await stripe.get(`/checkout/sessions/${part(id)}`).catch(gone); if (page && !['complete', 'expired'].includes(page.status)) throw error;
    });
  };
  // What a change means: `now` costs money today, `later` starts after the paid time, `keep` takes a later one back.
  const sort = (b, w) => {
    const rank = (p) => PAID.indexOf(p); const same = w.plan === b.plan && w.extra === b.extra && w.yearly === b.yearly;
    if (same) return b.later || b.leaving ? 'keep' : 'none';
    if (b.yearly && !w.yearly) throw no('You’ve paid for the year. To go monthly, cancel your plan and pick a monthly one when the year is over.');
    const smaller = rank(w.plan) < rank(b.plan) || (w.plan === b.plan && w.extra < b.extra);
    if (smaller && w.yearly !== b.yearly) throw no('Go yearly on the plan you have first. You can pick a smaller one after that.');
    if (!smaller && b.later) throw no(`${PLANS[b.later.plan].name} is set to start later. Keep your ${PLANS[b.plan].name} plan first, then change it.`);
    return smaller ? 'later' : 'now';
  };
  const itemsFor = (has, w, known) => {
    const price = known.get(keyOf(w.plan, false, w.yearly)); const more = known.get(keyOf(w.plan, true, w.yearly));
    // Someone who stays on their plan keeps the price they started with.
    const stays = w.plan === has.plan && w.yearly === has.yearly;
    return [{ id: has.base.id, price: stays ? has.base.price.id : price, quantity: 1 }, ...(has.more ? [w.extra ? { id: has.more.id, price: stays ? has.more.price.id : more, quantity: w.extra } : { id: has.more.id, deleted: true }] : w.extra ? [{ price: more, quantity: w.extra }] : [])];
  };

  return {
    ready: prices,
    show(account) { const b = ourSide(account); return { paying: Boolean(b.sub), yearly: b.yearly, extra: b.extra, leaving: b.leaving, late: Boolean(b.sub) && (b.paidUntil ?? 0) < now() - LATE_MS, paidUntil: b.paidUntil, later: b.later }; },
    start: (account, asked) => forPerson(account, async () => {
      const w = wantedOf(asked); notAtApple(account); const known = await prices();
      return checkout(account, { mode: 'subscription', line_items: [{ price: known.get(keyOf(w.plan, false, w.yearly)), quantity: 1 }, ...(w.extra ? [{ price: known.get(keyOf(w.plan, true, w.yearly)), quantity: w.extra }] : [])] });
    }),
    credit: (account, dollars) => forPerson(account, async () => {
      if (!Number.isInteger(dollars) || dollars < LEAST_CREDIT || dollars > MOST_CREDIT) throw no(`Pick a whole amount from $${LEAST_CREDIT} to $${MOST_CREDIT}.`);
      await prices();
      return checkout(account, { mode: 'payment', line_items: [{ quantity: 1, price_data: { currency: 'usd', unit_amount: dollars * 100, product_data: { name: 'Punchy Mango AI credit', tax_code: 'txcd_10103001' } } }], invoice_creation: { enabled: true } });
    }),
    manage: (account) => forPerson(account, async () => { await prices(); const customer = await customerOf(account); return { url: (await stripe.post('/billing_portal/sessions', { customer, configuration: store.setting('stripe.portal'), return_url: `${publicUrl}/account` })).url }; }),
    // Called when someone comes back from paying, in case Stripe's message is slower than they are.
    check: (account, session) => ask(async () => { if (typeof session !== 'string' || !/^cs_\w+$/.test(session)) throw no('That isn’t a payment.'); await settle(session); }),
    // First called without `at`: says what the change costs. Called again with the `at` it gave: does it, for that same price.
    change: (account, asked) => forPerson(account, async () => {
      const w = wantedOf(asked); notAtApple(account); const known = await prices(); const b = store.billingOf(account);
      if (!b.sub) throw no('You don’t have a paid plan yet.');
      if (b.plan === 'free') throw no(UNPAID, 'card', 402);
      const how = sort(b, w); const plan = PLANS[w.plan].name;
      if (how === 'none') throw no('That’s what you have now.');
      const sub = await getSub(b.sub); const has = readSub(sub);
      if (!has || sub.status !== 'active' || sub.latest_invoice?.status !== 'paid') throw no(UNPAID, 'card', 402);
      const items = itemsFor(has, w, known); const stay = { cancel_at_period_end: false };
      if (asked.at === undefined) {
        const at = Math.floor(now() / 1000);
        if (how !== 'now') return { how, plan, at, cents: 0, when: b.paidUntil };
        const bill = await stripe.post('/invoices/create_preview', { customer: idOf(sub.customer), subscription: sub.id, subscription_details: { items, proration_behavior: 'always_invoice', proration_date: at, ...stay } });
        return { how, plan, at, cents: bill.amount_due, when: null };
      }
      const age = now() - Number(asked.at) * 1000;
      if (!Number.isInteger(asked.at) || age < -1000 || age > QUOTE_MS) throw no('That price is too old. Look at it again.');
      const once = `change-${sub.id}-${asked.at}-${w.plan}-${w.extra}-${w.yearly}`;
      if (how === 'now') await stripe.post(`/subscriptions/${sub.id}`, { items, proration_behavior: 'always_invoice', proration_date: asked.at, payment_behavior: 'error_if_incomplete', ...stay }, once);
      else {
        // Noted here first, so a message from Stripe in between can't take away what's already paid for.
        store.setLater(account, how === 'later' ? { plan: w.plan, extra: w.extra, at: b.paidUntil } : b.later);
        try { await stripe.post(`/subscriptions/${sub.id}`, { items, proration_behavior: 'none', ...stay }, once); } catch (error) { store.setLater(account, b.later); throw error; }
        if (how === 'keep') store.setLater(account, null);
      }
      await sync(sub.id);
      return { how, plan, done: true };
    }),
    // For an account that was just suspended. Plans go on.
    closePages: (account) => inTurn(account, () => closePages(store.billingOf(account).customer)),
    // For an account that's being deleted: closes a payment page that's still open, then ends every plan at once, without a refund.
    // Stripe is asked what there is, as its message about a new plan may not be here yet. What's already gone there counts as ended.
    stop: (account) => inTurn(account, async () => {
      const { customer, sub } = store.billingOf(account); await closePages(customer);
      // Credit that was just paid still gets its line, as the message about it can come too late. The last 100 are more than enough for that.
      for (const page of await pagesOf(customer, 'complete')) if (isPaid(account, page)) addCredit(account, page);
      for (const id of new Set([...(customer ? (await stripe.get('/subscriptions', { customer, limit: 100 }).catch(gone))?.data ?? [] : []).map((s) => s.id), ...(sub ? [sub] : [])])) await stripe.remove(`/subscriptions/${part(id)}`).catch(gone);
    }),
    // Answers false when a message isn't really from Stripe.
    async hear(raw, signature) {
      const event = readEvent(raw, signature, store.setting('stripe.secret'), now);
      if (!event) return false;
      const thing = event.data?.object ?? {};
      if (event.type.startsWith('checkout.session.')) { if (store.accountOfCustomer(idOf(thing.customer))) await settle(thing.id); } else if (event.type.startsWith('customer.subscription.')) await sync(thing.id);
      else if (event.type.startsWith('invoice.')) { const id = idOf(thing.parent?.subscription_details?.subscription); if (id) await sync(id); } else if (event.type.startsWith('charge.')) {
        const charge = await stripe.get(`/charges/${part(event.type === 'charge.refunded' ? thing.id : idOf(thing.charge))}`); const account = store.accountOfCustomer(idOf(charge.customer));
        const disputed = event.type === 'charge.dispute.created'; const payment = idOf(charge.payment_intent);
        // Refunded or disputed credit goes away. A disputed plan stops. A refunded plan is up to whoever refunded it.
        const back = () => store.takeBack(account, payment, disputed ? charge.amount : charge.amount_refunded);
        if (!account || !payment || back()) return true;
        // The message that it was paid can come after this one. So credit we don't know yet is added first, as no payment adds it twice.
        const [page] = (await stripe.get('/checkout/sessions', { payment_intent: payment, limit: 1 })).data;
        if (page?.mode === 'payment') { await settle(page.id); back(); } else if (disputed) { const sub = await subOfPayment(account, payment); if (sub) { await stripe.remove(`/subscriptions/${part(sub)}`).catch((error) => { if (error.status !== 404) throw error; }); store.endBilling(account, sub); } }
      }
      return true;
    },
    // Looks at every running plan again, for messages that never came. The host stops a quiet server, so when it last
    // happened is kept, and it's asked for each time the server starts.
    async refresh() {
      if (now() - Number(store.setting('stripe.looked') ?? 0) < LOOK_MS) return;
      store.setSetting('stripe.looked', String(now()));
      for (const sub of store.running()) await sync(sub).catch((error) => console.error('Couldn’t look at one plan again:', error.code ?? error.name));
    },
  };
};
