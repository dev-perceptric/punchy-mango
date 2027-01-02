// Deleting an account for good. First it's locked: nobody can sign in to it and nothing new begins. Then whatever is outside goes: the
// plan at Stripe, the ad logins at Zernio and the made files. Only when all of that worked are its rows cleared, in one step. Until then
// the lock in the database is the saved job, and `round` goes on with it, also after a restart. The empty profile at Zernio goes a few
// hours later, which is a saved job of its own.
const MINUTE_MS = 60_000; const HOUR_MS = 60 * MINUTE_MS; const DAY_MS = 24 * HOUR_MS;
// How long changes that are being sent are waited for.
const MOST_WAIT_MS = 5 * MINUTE_MS;
// How long the person waits for an answer before hearing that it's under way.
const ANSWER_MS = 20_000;
// What the app calls one deletion, such as two UUIDs. It's long and random, so nobody can guess one.
const isId = (value) => typeof value === 'string' && /^[\w-]{32,100}$/.test(value);
// Anyone can open /api/wake, so a round doesn't follow another one right away.
const PAUSE_MS = MINUTE_MS;
// A sign-in page of an ad platform works for 3 hours. One that was open when the account was deleted can still make a login.
const PAGES_CLOSED_MS = 4 * HOUR_MS;

export const createGoodbye = ({ store, entry, ads = null, studio, billing = null, now = Date.now, pollMs = 1000, answerMs = ANSWER_MS }) => {
  const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });
  const off = (what) => { throw Object.assign(new Error(`${what} is off`), { code: 'switched_off' }); };
  // Each can be done again, and what's already gone counts as done. With a part switched off we can't tell, so the job stays.
  const STEPS = {
    // Also without a customer yet, as a payment page can be on its way. `stop` waits for that.
    'its plan': async (account) => { const { customer, sub } = store.billingOf(account); if (billing || customer || sub) await (billing ?? off('Stripe')).stop(account); },
    'its ad logins': async (account) => { if (store.adsOf(account)) await (ads ?? off('Zernio')).disconnectAll(account); },
    'its files': (account) => studio.removeAll(account),
  };
  // Never the message of an error, as it can name what it's about. After a day someone has to look at it, so it says which account: its
  // number, never the email.
  const stuck = (id, since) => { const days = Math.floor((now() - since) / DAY_MS); return days < 1 ? 'an account' : `account ${id}, for ${days} day${days === 1 ? '' : 's'} now`; };
  const failed = (what, error, whose = 'an account') => console.error(`Deleting ${whose}: ${what} didn’t work yet:`, error.code ?? error.name);
  const finish = async ({ id, since }) => {
    try {
      while (store.isSending(id) && now() < since + MOST_WAIT_MS) await wait(pollMs);
      let all = true;
      // One that's down doesn't hold up the others.
      for (const [what, end] of Object.entries(STEPS)) try { await end(id); } catch (error) { all = false; failed(what, error, stuck(id, since)); }
      if (all) store.clearAccount(id);
      return all;
    } catch (error) { failed('the last step', error, stuck(id, since)); return false; }
  };
  // One at a time for each account, whoever asks.
  const running = new Map();
  const run = (job) => { if (!running.has(job.id)) running.set(job.id, finish(job).finally(() => running.delete(job.id))); return running.get(job.id); };

  const sweep = async () => {
    for (const { account, at } of ads ? store.sweeps() : []) {
      if (now() < at + PAGES_CLOSED_MS) continue;
      try { await ads.removeProfile(account); store.endSweep(account); } catch (error) { failed('its profile at Zernio', error, stuck(account, at)); }
    }
  };
  let going = null; let last = -Infinity;
  const go = async () => {
    try { store.tidyDeleted(); await Promise.all(store.deleting().map(run)); await sweep(); } catch (error) { failed('a round', error); }
  };
  return {
    // Emails the code that's needed to delete this account. `from` is the address of whoever asks.
    sendCode: (account, from = '') => entry.sendDeleteCode(account, from),
    // Locks the account and begins. `done` is false when it's still under way after a while.
    // With an `id`, whoever knows it can ask `howIs` later.
    async start(account, code, id) {
      entry.checkDeleteCode(account, code);
      store.startDeleting(account, isId(id) ? id : null);
      const job = store.deleting().find((d) => d.id === account); let timer;
      const later = new Promise((answer) => { timer = setTimeout(answer, answerMs, false); });
      try { return { done: job ? await Promise.race([run(job), later]) : true }; } finally { clearTimeout(timer); }
    },
    // `done`, `going` or `unknown`, for anyone with the id of a deletion.
    howIs: (id) => (isId(id) ? store.deletionState(id) : 'unknown'),
    // Goes on with every deletion that isn't done. It never fails for whoever calls it, and two at once share one.
    round() {
      if (!going && now() >= last + PAUSE_MS) { last = now(); going = go().finally(() => { going = null; }); }
      return going ?? Promise.resolve();
    },
  };
};
