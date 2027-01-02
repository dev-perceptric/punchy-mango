// The check of everyone's ads every few hours, which tells phones about new problems. The host stops a quiet server, so when the
// last round began and whose turn it was are kept in the database, and a round that was cut off goes on later.
import { STALE_MS } from './ads.mjs';

const HOUR_MS = 60 * 60_000;
const HOURS = 6;
// The longest a round waits for one person.
const MOST_MS = 10 * 60_000;

// A title comes from the ad platform. One with a number, an amount or something quoted could hold money or an ad's text, so it stays out.
// A ' or ’ after a letter is an apostrophe, and anywhere else it opens a quote.
const PRIVATE = /[\p{Nd}\p{Sc}"“”„‘‚«»‹›「」『』]|(?<!\p{L})['’]/u;
const problemWords = (name, fresh) => {
  const [{ title }] = fresh; const only = PRIVATE.test(title) ? '1 new problem found. Tap to see it.' : title;
  return { title: name, body: fresh.length === 1 ? only : `${fresh.length} new problems found. Tap to see them.`, open: 'today' };
};
const codeOf = (error) => error.code ?? error.name;

// `hours` is the time between two rounds. With 0, waking up does nothing.
export const createWatch = ({ store, ads, push, hours = HOURS, mostMs = MOST_MS, now = Date.now }) => {
  const every = (Number.isFinite(hours) && hours >= 0 ? hours : HOURS) * HOUR_MS;
  const check = async (account, signal) => {
    const looked = await ads.look(account);
    // Given up on, put to sleep, suspended or deleted in the meantime.
    const held = store.adsOf(account); if (signal.aborted || !held || held.asleep || store.isLocked(account)) return;
    const off = new Set(store.picks(account).filter((p) => !p.used).map((p) => p.id)); const used = looked.filter(({ home }) => !off.has(home.id));
    // One that couldn't be looked at is still in use, so its problems stay.
    store.keepAlerts(account, used.map(({ home }) => home.id));
    const read = used.filter(({ problems }) => problems);
    // Only when all could be read, because Today then says when everything was last fine.
    if (used.length && read.length === used.length) store.watched(account);
    // When Zernio hasn't read the ads lately, a problem that isn't there may not be fixed. Unless nothing runs there.
    const isOld = ({ idle, syncedAt }) => !idle && !(Date.parse(syncedAt) > now() - STALE_MS);
    store.setUnchecked(account, used.some((l) => !l.problems || l.unchecked.length || l.partial || isOld(l)));
    for (const look of read) {
      if (signal.aborted || store.isLocked(account)) return;
      const { home, problems, unchecked, partial } = look; const name = home.name ?? 'This ad account';
      const fresh = store.setAlerts(account, home.id, name, problems, { unchecked, partial: partial || isOld(look) });
      // Not taken, or cut off before that: the next check tells it.
      if (fresh.length && await push.tell(account, problemWords(name, fresh))) store.toldAlerts(account, home.id, fresh.map((p) => p.key));
    }
  };
  // Someone who hangs is left behind, so the others still get their turn.
  const checkInTime = async (account) => {
    const stop = new AbortController(); let timer;
    const tooLong = new Promise((_, fail) => { timer = setTimeout(() => { stop.abort(); fail(Object.assign(new Error('Too long'), { code: 'too_long' })); }, mostMs); timer.unref(); });
    try { await Promise.race([check(account, stop.signal), tooLong]); } finally { clearTimeout(timer); }
  };
  let busy = false;
  // One person after the other, so it's easy on Zernio.
  const go = async (accounts, began) => {
    busy = true;
    try {
      for (const account of accounts) {
        // That their turn began is saved first. If the server stops during it, the others go first and then they get one more try.
        try { if (store.startWatch(account, began)) { try { await checkInTime(account); } catch (error) { store.setUnchecked(account, true); throw error; } finally { store.endWatch(account); } } } catch (error) { console.error('Couldn’t check one account:', codeOf(error)); }
      }
    } finally { busy = false; }
  };
  // A new round, with the ones checked longest ago first.
  const round = async () => {
    if (busy) return;
    const began = now(); store.setSetting('watch.looked', String(began));
    await go(store.toWatch(), began);
  };
  return {
    round,
    // Starts a round when it's time. Before that it only goes on with whoever had no whole turn since the last one began: when it
    // was cut off, or when they connected their ads later. It never fails for whoever calls it.
    async wake() {
      if (busy || !every) return;
      try {
        const began = Number(store.setting('watch.looked') ?? 0);
        await (now() - began >= every ? round() : go(store.toWatch(began), began));
      } catch (error) { console.error('Checking ads failed:', codeOf(error)); }
    },
  };
};
