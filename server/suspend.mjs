// Suspends the account of someone who breaks the rules, or takes that back. Run: npm run suspend -- maya@shop.example [--undo]
// It only writes to the database. The running server looks there each time, so it needs no restart.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { createBilling } from './billing.mjs';
import { ask } from './delete.mjs';
import { addressOf } from './mail.mjs';
import { PLANS } from './plans.mjs';
import { openStore } from './store.mjs';
import { createStripe } from './stripe.mjs';

// The server gives up on a change after 5 minutes, and looks for those each minute.
const WAIT_MS = 6.5 * 60_000; const POLL_MS = 1000;
const many = (n, what) => `${n} ${what}${n === 1 ? '' : 's'}`;
const dayOf = (at) => new Date(at).toISOString().slice(0, 10);

// The server can be writing just then. Each try waits 3 seconds for it by itself.
const isBusy = (error) => error.code === 'ERR_SQLITE_ERROR' && [5, 6].includes(error.errcode & 0xff);
export const trying = (work, times = 3) => { for (let n = 1; ; n += 1) try { return work(); } catch (error) { if (!isBusy(error) || n >= times) throw error; } };
const BUSY = 'The database is busy. Nothing changed, run it again.';

// What they go on paying. Nothing here stops that.
const bills = (store, id) => {
  const { customer } = store.billingOf(id);
  return store.billsOf(id).filter((bill) => bill.biller).map(({ biller, plan, leaving }) => {
    const { name } = PLANS[plan]; const at = biller === 'apple' ? 'Apple' : 'Stripe';
    if (leaving) return `Their ${name} plan at ${at} is cancelled already, so it won’t renew.`;
    return biller === 'apple' ? `Apple keeps charging them for the ${name} plan, and only they can stop that. Tell them how: on their iPhone in Settings, their name, Subscriptions.` : `Stripe keeps charging them for the ${name} plan. Cancel it there if they shouldn’t pay while they’re suspended${customer ? ` (customer ${customer})` : ''}.`;
  });
};

// Answers 0 when it's done, 1 when nothing changed and 2 when a change or a payment page may still be open. `closePages` asks Stripe to close those.
const run = async ({ store, email: given, undo = false, ask: asks, say, closePages, waitMs = WAIT_MS, pollMs = POLL_MS }) => {
  const email = addressOf(given); const found = email && store.accountWith(email);
  if (!found) { say('No account has that email address.'); return 1; }
  const { id, suspendedAt } = found;
  if (found.isDeleting) { say('That account is being deleted, so nobody can use it any more. Nothing changed.'); return 1; }
  const isSure = async (what) => { if (addressOf(await asks(`Type the email address again to ${what}: `)) === email) return true; say('That’s another address. Nothing changed.'); return false; };
  say(`Account ${id}, on the ${store.planOf(id).name} plan${suspendedAt ? `, suspended since ${dayOf(suspendedAt)}` : ''}.`);
  if (undo) {
    if (!suspendedAt) { say('It isn’t suspended. Nothing changed.'); return 1; }
    say('This lets them in again. Their credit, chats, files, ad logins and settings are still there.');
    if (!await isSure('let them in again')) return 1;
    trying(() => store.unsuspend(id));
    say('Done. They have to sign in again on the website and in the iPhone app, and connect their AI apps again. An access key works again by itself. Nobody is told, so write to them.'); return 0;
  }
  if (!suspendedAt) {
    say('This suspends it:');
    for (const line of ['They’re signed out everywhere, and their AI apps and access key stop working. Signing in says that the account is suspended.', 'Changes that wait for a yes can’t be sent, their ads aren’t checked, and their phones get no alerts.', 'Ads that run now keep running on their platforms, and keep spending. We don’t touch them.', 'Nothing is deleted. Links to files they made keep working.', ...bills(store, id)]) say(`- ${line}`);
    if (!await isSure('suspend it')) return 1;
    trying(() => store.suspend(id));
  }
  // Someone could still pay on a page that was open before.
  let pagesOpen = false;
  if (store.billingOf(id).customer) try { if (!closePages) throw new Error('no key'); await closePages(id); } catch { pagesOpen = true; say(`${closePages ? 'Stripe didn’t answer' : 'STRIPE_SECRET_KEY isn’t set here'}, so a payment page they had open may still work, for a day at most. Run this again${closePages ? ' in a minute' : ' with the key'} to close it.`); }
  // From here no change can begin. One that began just before gets its time, so after "Done" nothing is sent any more.
  const until = Date.now() + waitMs; if (store.isSending(id)) say('A change is being sent right now. Waiting for that.');
  while (store.isSending(id) && Date.now() < until) await new Promise((done) => { setTimeout(done, pollMs); });
  if (store.isSending(id)) { const n = store.changes(id, 0, 1000).filter((change) => change.status === 'sending').length; say(`The account is suspended, but ${many(n, 'change')} was still being sent. Is the server running? Look on the ad platform to see if it went through, or run this again.`); return 2; }
  say(`${pagesOpen ? '' : 'Done. '}The account is suspended. Nobody is told, so write to them.`);
  if (!suspendedAt) say('If they ask to delete their account, use npm run delete-account. To let them in again, add --undo.');
  else for (const line of bills(store, id)) say(line);
  return pagesOpen ? 2 : 0;
};
export const suspendFor = async (all) => {
  try { return await run(all); } catch (error) {
    if (!isBusy(error)) throw error;
    const isOn = !all.undo && all.store.accountWith(addressOf(all.email))?.suspendedAt; all.say(isOn ? 'The account is suspended, but the database is busy. Run this again to see the rest.' : BUSY); return isOn ? 2 : 1;
  }
};

if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  const fail = (words) => { console.error(words); process.exit(1); };
  let given; try { given = parseArgs({ allowPositionals: true, options: { undo: { type: 'boolean', default: false } } }); } catch { /* Said below. */ }
  if (given?.positionals.length !== 1) fail('Use: npm run suspend -- maya@shop.example [--undo]');
  const file = join(process.env.DATA_DIR ?? join(import.meta.dirname, '..', 'data'), 'punchy.db');
  if (!existsSync(file)) fail(`There’s no database at ${file}. Set DATA_DIR to the folder the server uses.`);
  let store; try { store = trying(() => openStore(file)); } catch (error) { if (!isBusy(error)) throw error; fail(BUSY); }
  const { STRIPE_SECRET_KEY } = process.env; const billing = STRIPE_SECRET_KEY && createBilling({ store, stripe: createStripe(STRIPE_SECRET_KEY) });
  process.exitCode = await suspendFor({ store, email: given.positionals[0], undo: given.values.undo, ask, say: console.log, closePages: billing && billing.closePages });
  store.close();
}
