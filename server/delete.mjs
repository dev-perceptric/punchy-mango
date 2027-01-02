// Deletes the account of someone who asked for it by email. Run: npm run delete-account -- maya@shop.example
// It only locks the account, as the button in the app does. The running server then does the same job for both, in goodbye.mjs.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { addressOf } from './mail.mjs';
import { PLANS } from './plans.mjs';
import { openStore } from './store.mjs';

const WAIT_MS = 2 * 60_000; const POLL_MS = 1000; const WAKE_MS = 20_000;
const many = (n, what) => `${n} ${what}${n === 1 ? '' : 's'}`;

const meaning = (store, id) => {
  const all = store.changes(id, 0, 1000); const count = (status) => all.filter((change) => change.status === status).length;
  const waiting = count('waiting'); const sending = count('sending'); const cents = store.balance(id); const { stripe } = store.billingOf(id);
  const fromApple = store.billsOf(id).filter((bill) => bill.biller === 'apple');
  return [
    ...(store.isSuspended(id) ? ['It’s suspended now. Once it’s deleted that’s over too, and the same address can start a new account.'] : []),
    'They’re signed out everywhere. Their email address, chats, files, settings and connections are removed.',
    ...(stripe ? [`Their ${PLANS[stripe.plan].name} plan from our website ends at once, without a refund. If they’re owed one, do that at Stripe first.`] : []),
    ...fromApple.map((bill) => (bill.leaving ? `Their ${PLANS[bill.plan].name} plan from Apple is cancelled already, so Apple won’t renew it.` : `Apple keeps charging them for the ${PLANS[bill.plan].name} plan until they cancel it there. Tell them, as we can’t do it.`)),
    ...(cents ? [`They lose $${(cents / 100).toFixed(2)} of credit.`] : []),
    ...(waiting ? [`${many(waiting, 'change')} that still ${waiting === 1 ? 'waits' : 'wait'} for a yes ${waiting === 1 ? 'is' : 'are'} never sent.`] : []),
    ...(sending ? [`${many(sending, 'change')} being sent now can still go through.`] : []),
    'Ads that run now keep running on their platforms.',
    'It can’t be undone.',
  ];
};

// Answers 0 when the account is gone, 1 when nothing was deleted and 2 when it's still under way. `wake` asks the server to go on.
export const deleteFor = async ({ store, email: given, ask, say, wake, waitMs = WAIT_MS, pollMs = POLL_MS, wakeMs = WAKE_MS }) => {
  const email = addressOf(given); const found = email && store.accountWith(email);
  if (!found) { say('No account has that email address.'); return 1; }
  const { id } = found; const isGoing = () => store.deleting().some((job) => job.id === id);
  if (found.isDeleting) say(`The account of ${email} is already being deleted.`);
  else {
    say(`This deletes the account of ${email} (${id}):`);
    for (const line of meaning(store, id)) say(`- ${line}`);
    say('Only go on if they said yes in a reply from that address, after you wrote to it.');
    if (addressOf(await ask('Type the email address again to delete it: ')) !== email) { say('That’s another address. Nothing was deleted.'); return 1; }
    store.startDeleting(id);
  }
  const until = Date.now() + waitMs; let woken = -Infinity;
  while (isGoing() && Date.now() < until) {
    if (Date.now() >= woken + wakeMs) { woken = Date.now(); await wake().catch(() => {}); }
    await new Promise((done) => { setTimeout(done, pollMs); });
  }
  if (isGoing()) { say('The account is locked, and deleting it is still under way. The server goes on with it at its next start and each time /api/wake is opened. Run this again to see if it’s done, and look in the server’s log if it takes long.'); return 2; }
  say('Done. The account is deleted. Write back to tell them.'); return 0;
};

// Asks something in the terminal.
export const ask = async (question) => {
  const lines = createInterface({ input: process.stdin, output: process.stdout });
  // Without this, an input that ends would never answer.
  const ended = new Promise((done) => { lines.once('close', () => done('')); });
  try { return await Promise.race([lines.question(question), ended]); } finally { lines.close(); }
};

if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  const { DATA_DIR, PORT = '8787', HOST = '127.0.0.1' } = process.env; const file = join(DATA_DIR ?? join(import.meta.dirname, '..', 'data'), 'punchy.db');
  const fail = (words) => { console.error(words); process.exit(1); };
  if (process.argv.length !== 3) fail('Use: npm run delete-account -- maya@shop.example');
  if (!existsSync(file)) fail(`There’s no database at ${file}. Set DATA_DIR to the folder the server uses.`);
  const store = openStore(file);
  const host = HOST === '0.0.0.0' || HOST === '::' ? '127.0.0.1' : HOST;
  const wake = () => fetch(`http://${host}:${PORT}/api/wake`, { signal: AbortSignal.timeout(10_000) });
  process.exitCode = await deleteFor({ store, email: process.argv[2], ask, say: console.log, wake });
  store.close();
}
