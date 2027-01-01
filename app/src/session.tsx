import { useQueryClient } from '@tanstack/react-query';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { addNetworkStateListener } from 'expo-network';
import { AppState } from 'react-native';

import { adsQuery } from './ads';
import { api, endPass, onPassEnded, Problem, setPass, takePass } from './api';
import { dropEnded, endUnused, endWaiting } from './ended';
import { clearShown } from './notifications';
import { forget, forgetAccount, forgetDeletion, openPhone, remember, signedIn } from './phone';
import { thisDevice } from './push';
import type { Ads, Entered } from './types';
import { useDeletion, type Deleted } from './useDeletion';

type Now = {
  state: 'loading' | 'out' | 'in';
  /** Signed out because the pass ended, not by choice. `suspended` when that's why. */
  ended: boolean | 'suspended';
  /** Signed out because their account was deleted here, or `unsure` when that isn't known yet. */
  deleted?: Deleted | 'unsure';
  /** Just signed in with no ad platform connected, so Connect comes before Home. */
  connectFirst: boolean;
};
type Session = Now & {
  /** Does nothing when the answer comes after a newer `enter`, a `leave` or `stopEntering`. */
  enter: (email: string, code: string) => Promise<void>;
  stopEntering: () => void;
  /** Signs out on this phone right away, also without a signal. It's done once the phone has forgotten everything. */
  leave: () => Promise<void>;
  /** Deletes the account with the code from the email, and signs out. Throws what to say when it's still there, or when that isn't known. */
  deleteAccount: (code: string) => Promise<void>;
  /** Asks what came of a deletion whose answer got lost. Throws in the same way. */
  findOut: () => Promise<void>;
  /** Calls the listener when the app finds out by itself that the account is still there. Answers how to stop. */
  watchDeletion: (listener: (words: string) => void) => () => void;
  /** On to Home, until the next time someone signs in. */
  skipConnect: () => void;
};

// How long signing in may wait to hear whether any ads are connected.
const ADS_MS = 4000;

/** What's connected, or null without an answer, or with a slow one: nobody is kept from the app by this. */
async function adsInTime() {
  let late: ReturnType<typeof setTimeout>;
  const slow = new Promise<null>((done) => { late = setTimeout(() => done(null), ADS_MS); });
  const asked = api.get<Ads>('/api/ads').catch((problem: Problem) => {
    // The pass is already over, so there's nobody to let in.
    if (problem.status === 401) throw problem;
    return null;
  });
  return Promise.race([asked, slow]).finally(() => clearTimeout(late));
}

const Context = createContext<Session | null>(null);

export function useSession() {
  const session = useContext(Context);
  if (!session) throw new Error('useSession needs a SessionProvider around it');
  return session;
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const answers = useQueryClient();
  const [now, setNow] = useState<Now>({ state: 'loading', ended: false, connectFirst: false });
  // What's kept on the phone changes one thing at a time, or forgetting one person could take the next one's pass too.
  const last = useRef<Promise<unknown>>(Promise.resolve());
  const inTurn = useCallback(<T,>(work: () => Promise<T>) => {
    const done = last.current.then(work);
    last.current = done.catch(() => {});
    return done;
  }, []);
  // The newest sign-in has this number. An answer for an older one comes too late.
  const newest = useRef(0);
  // Whether it's known who is signed in, so the pass from last time isn't needed any more.
  const opened = useRef(false);

  // The pass is already kept and in use, but nobody is let in yet.
  const almostIn = useRef(false);

  const endWith = useCallback((why: Pick<Now, 'ended' | 'deleted'>) => {
    almostIn.current = false;
    answers.clear();
    setNow({ state: 'out', connectFirst: false, ...why });
    inTurn(() => forget({ keepDrafts: true }));
  }, [answers, inTurn]);

  // What the server said about why the pass ended, as a deletion can still be looked into first.
  const why = useRef<string>(undefined);
  const passEnded = useCallback(() => endWith({ ended: why.current === 'suspended' ? 'suspended' : true }), [endWith]);
  const maybeGone = useCallback(() => endWith({ ended: false, deleted: 'unsure' }), [endWith]);
  const accountGone = useCallback((deleted: Deleted) => {
    // The server already ended the pass. Without one nobody was signed in, and a sign-in that's going on is for a new account.
    if (takePass()) newest.current++;
    answers.clear();
    setNow({ state: 'out', ended: false, deleted, connectFirst: false });
    inTurn(() => forgetAccount());
  }, [answers, inTurn]);
  const ends = useMemo(() => ({ onDeleted: accountGone, onEnded: passEnded, onUnsure: maybeGone }), [accountGone, passEnded, maybeGone]);
  const deletion = useDeletion(inTurn, ends);

  const signOut = useCallback((keepDrafts: boolean) => {
    deletion.reset();
    newest.current++;
    almostIn.current = false;
    opened.current = true;
    const device = thisDevice();
    const pass = takePass();
    answers.clear();
    setNow({ state: 'out', ended: false, connectFirst: false });
    // The server is asked at once. Without an answer, the pass waits on the phone until `endWaiting` gets one.
    const ending = pass ? endPass(pass, device) : null;
    const forgotten = inTurn(() => forget({ keepDrafts, pass }));
    if (pass) forgotten.then(() => ending).then((ended) => { if (ended) dropEnded(pass); });
    return forgotten.then(() => {});
  }, [answers, inTurn, deletion]);
  const leave = useCallback(() => signOut(false), [signOut]);

  const stopEntering = useCallback(() => {
    newest.current++;
    // Going back isn't signing out by choice, so this person's drafts stay.
    if (almostIn.current) signOut(true);
  }, [signOut]);

  const enter = useCallback(async (email: string, code: string) => {
    stopEntering();
    const mine = newest.current;
    const tooLate = () => mine !== newest.current;
    const { id, pass } = await api.post<Entered>('/api/app/enter', { email, code });
    if (!tooLate()) {
      // The server let them in, so what came of an older deletion changes nothing any more.
      deletion.reset();
      setNow((was) => ({ ...was, deleted: undefined }));
    }
    const isKept = await inTurn(async () => {
      if (tooLate()) {
        endUnused(pass);
        return false;
      }
      // Again, as the phone can have been read for the first time just before this.
      deletion.reset();
      // Whoever was still signed in makes room. `remember` has their pass ended.
      const replaced = takePass() !== null;
      const kept = await remember(email, pass, id).then(() => true, () => false);
      if (kept && !tooLate()) {
        opened.current = true;
        await forgetDeletion();
        setPass(pass);
        // What still shows on the phone can be about whoever used it before.
        clearShown().catch(() => {});
        almostIn.current = true;
        answers.clear();
        endWaiting();
        return true;
      }
      await forget({ keepDrafts: true, pass });
      endUnused(pass);
      if (replaced) {
        answers.clear();
        setNow({ state: 'out', ended: false, connectFirst: false });
      }
      if (!tooLate()) throw new Problem('Your iPhone couldn’t keep you signed in. Ask for a new code and try again.', 0, 'storage');
      return false;
    });
    // Not in turn, so signing out never has to wait for this.
    if (!isKept || tooLate()) return;
    const ads = await adsInTime().catch((problem) => {
      if (tooLate()) return null;
      throw problem;
    });
    // `signOut` has already cleaned up.
    if (tooLate()) return;
    almostIn.current = false;
    if (ads) answers.setQueryData(adsQuery.queryKey, ads);
    setNow({ state: 'in', ended: false, connectFirst: ads?.platforms?.every(({ logins }) => !logins.length) ?? false });
    // Last, so a sign-in someone left never counts at the next start. If this goes wrong, they sign in again then.
    await inTurn(() => signedIn().catch(() => {}));
  }, [answers, inTurn, stopEntering, deletion]);

  const skipConnect = useCallback(() => setNow((was) => ({ ...was, connectFirst: false })), []);

  useEffect(() => {
    onPassEnded((code) => { why.current = code; if (!deletion.heardEnd()) passEnded(); });
    return () => onPassEnded(null);
  }, [deletion, passEnded]);

  useEffect(() => {
    let here = true;
    const start = () => inTurn(async () => {
      if (!here || opened.current) return;
      const pass = await openPhone().then((found) => { opened.current = true; return found; }, () => null);
      // Also without a pass: it can have ended before the server could say why.
      if (opened.current) await deletion.resume();
      if (!here) return;
      if (pass) {
        // They're signed in already, so a sign-in that's still going comes too late.
        stopEntering();
        setPass(pass);
        setNow({ state: 'in', ended: false, connectFirst: false });
      } else setNow((was) => (was.state === 'loading' ? { state: 'out', ended: false, connectFirst: false } : was));
      deletion.findOutIfOpen();
    });
    // An iPhone can start the app in the background while it's locked, and then the pass can't be read yet.
    // When reading goes wrong the pass stays where it is, and it's tried again each time the app comes back.
    if (AppState.currentState !== 'background') start();
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') start(); });
    return () => { here = false; back.remove(); };
  }, [inTurn, stopEntering, deletion]);

  const started = now.state !== 'loading';
  useEffect(() => {
    if (!started) return;
    const settle = () => { endWaiting(); deletion.findOutIfOpen(); };
    endWaiting();
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') settle(); });
    const signal = addNetworkStateListener(({ isConnected }) => { if (isConnected) settle(); });
    return () => { back.remove(); signal.remove(); };
  }, [started, deletion]);

  const session = useMemo(() => ({ ...now, enter, stopEntering, leave, skipConnect, deleteAccount: deletion.deleteAccount, findOut: deletion.findOut, watchDeletion: deletion.watchDeletion }), [now, enter, stopEntering, leave, skipConnect, deletion]);
  return <Context.Provider value={session}>{children}</Context.Provider>;
}
