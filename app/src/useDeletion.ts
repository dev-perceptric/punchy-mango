import { uuid } from 'expo';
import { useMemo, useRef } from 'react';
import { Alert } from 'react-native';

import { api, BROKE, hasPass, Problem, samePerson } from './api';
import { forgetDeletion, noteDeletion, readDeletion } from './phone';

/** What became of an account: it's gone, or the server is still at it and finishes it by itself. */
export type Deleted = 'done' | 'going';
const STILL_HERE = 'That didn’t go through, and your account is still here. Try again.';
export const NOT_KNOWN = 'No answer came back, so we don’t know yet if your account is deleted.';
/** The code of a problem that says we don't know. Only checking again helps then. */
export const UNSURE = 'unsure';

// For someone who isn't on the page any more.
const ALERT_TITLE = 'Your account is still here';
const ALERT_TEXT = 'Deleting it didn’t go through. You can try again in Account.';

/** One change to what's on the phone at a time. */
type InTurn = <T>(work: () => Promise<T>) => Promise<T>;
type Check = { sent: object; isTapped: boolean; work: Promise<void> };
type Ends = {
  onDeleted: (how: Deleted) => void;
  /** The pass is over for another reason. */
  onEnded: () => void;
  /** The pass is over, and the server can't say why right now. */
  onUnsure: () => void;
};

/**
 * Deleting the account of whoever is signed in. The server ends every pass the moment it begins, and a pass can end for other
 * reasons too. So each deletion has a random id, kept on the phone until it's known what came of it, and with that id the server
 * says how it went, also without a pass. Nothing is ever guessed, and a deletion is never sent again by itself.
 */
export function useDeletion(inTurn: InTurn, { onDeleted, onEnded, onUnsure }: Ends) {
  const asking = useRef<Promise<void> | null>(null);
  const hearing = useRef<Promise<void> | null>(null);
  const checking = useRef<Check | null>(null);
  // Another one each time a deletion is sent.
  const attempt = useRef({});
  // The id of a deletion that was sent, or nearly. A slow one can still arrive after the account was found to be there, so it
  // stays until they sign out.
  const open = useRef<string | null>(null);
  // They already know that the account is still there.
  const isSaid = useRef(false);
  // Another one each time someone goes, so what comes too late changes nothing for the next person.
  const visit = useRef({});
  // The page with the code, while it's there.
  const page = useRef<((words: string) => void) | null>(null);

  return useMemo(() => {
    const reset = () => {
      visit.current = {};
      asking.current = null;
      hearing.current = null;
      checking.current = null;
      open.current = null;
      isSaid.current = false;
    };
    const note = (said: boolean) => {
      const mine = visit.current;
      const id = open.current;
      isSaid.current = said;
      return inTurn(async () => { if (id && mine === visit.current) await noteDeletion(id, said); }).catch(() => {});
    };

    /** The pass is over. Only the server knows whether that's because of the deletion. */
    const hearWhy = () => {
      if (hearing.current) return hearing.current;
      const mine = visit.current;
      const work = (async () => {
        const state = open.current && await api.howDeletionWent(open.current).then((said) => said.state, () => null);
        if (mine !== visit.current) return;
        if (state === 'done' || state === 'going') {
          reset();
          onDeleted(state);
        } else if (state === 'unknown') {
          reset();
          onEnded();
          await forgetDeletion();
        } else onUnsure();
      })().finally(() => { if (hearing.current === work) hearing.current = null; });
      hearing.current = work;
      return work;
    };

    /** Asks whether the account is still there. Throws what to say, unless the pass is over. */
    const look = async () => {
      const mine = visit.current;
      const sent = attempt.current;
      if (!hasPass()) {
        await hearWhy();
        if (mine === visit.current) throw new Problem(NOT_KNOWN, 0, UNSURE);
        return;
      }
      const wrong = await api.get('/api/account').then(() => null, (problem: Problem) => problem);
      // An answer from before a newer try says nothing about that one.
      if (mine !== visit.current || sent !== attempt.current) return;
      if (wrong?.status === 401) return hearWhy();
      if (wrong) throw new Problem(NOT_KNOWN, 0, UNSURE);
      await note(true);
      if (mine === visit.current && sent === attempt.current) throw new Problem(STILL_HERE, 0);
    };
    /** One check at a time for each try. `isTapped` when a page waits for it and shows what comes of it. */
    const check = (isTapped: boolean) => {
      const now = checking.current;
      if (now?.sent === attempt.current) {
        now.isTapped ||= isTapped;
        return now.work;
      }
      const mine: Check = { sent: attempt.current, isTapped, work: look().finally(() => { if (checking.current === mine) checking.current = null; }) };
      checking.current = mine;
      // Whoever started it hears this once, however many others joined.
      mine.work.catch((wrong: Problem) => {
        if (wrong.code === UNSURE) return;
        if (!page.current) Alert.alert(ALERT_TITLE, ALERT_TEXT);
        else if (!mine.isTapped) page.current(wrong.message);
      });
      return mine.work;
    };

    const ask = async (code: string) => {
      const mine = visit.current;
      const isSame = samePerson();
      // One that may still arrive keeps its id, so the answer is about both.
      const before = open.current;
      const id = before ?? `${uuid.v4()}-${uuid.v4()}`;
      open.current = id;
      // For when the app is closed before the answer.
      await note(false);
      if (mine !== visit.current) return;
      try {
        const { done } = await api.post<{ done: boolean }>('/api/account/delete', { code, id });
        if (typeof done !== 'boolean') throw new Problem(BROKE, 200);
        if (mine !== visit.current) return;
        reset();
        onDeleted(done ? 'done' : 'going');
      } catch (wrong) {
        if (mine !== visit.current) return;
        const { status } = wrong as Problem;
        if (status === 401 || !isSame()) return hearWhy();
        if (status < 400 || status >= 500) return look();
        // Turned down, so this one can't arrive any more. One from before still can.
        if (before) await note(true);
        else {
          open.current = null;
          await forgetDeletion();
        }
        throw wrong;
      }
    };

    return {
      /** Throws what to say, unless the account is gone. */
      deleteAccount: (code: string) => {
        if (asking.current) return asking.current;
        attempt.current = {};
        const work: Promise<void> = ask(code)
          .catch((wrong: Problem) => {
            // They left the page, for example by tapping a notification.
            if (!page.current && wrong.code !== UNSURE) Alert.alert(ALERT_TITLE, wrong.status ? wrong.message : ALERT_TEXT);
            throw wrong;
          })
          .finally(() => { if (asking.current === work) asking.current = null; });
        asking.current = work;
        return work;
      },
      findOut: () => check(true),
      /** Called at the start, before the pass from last time is used. */
      resume: async () => {
        const kept = await readDeletion();
        open.current = kept?.id ?? null;
        isSaid.current = kept?.isSaid ?? false;
      },
      /** For when nobody asks: at the start, and when the person or the signal comes back. */
      findOutIfOpen: () => {
        // Once they know it's still there, a request that hears the pass is over tells enough.
        if (!open.current || asking.current || (isSaid.current && hasPass())) return;
        check(false).catch(() => {});
      },
      /** Called when a request hears that the pass is over. True when that may be because of the deletion, and is looked into here. */
      heardEnd: () => {
        // The answer to the deletion itself comes first.
        if (asking.current) return true;
        if (!open.current) return false;
        hearWhy();
        return true;
      },
      /** The page hears by itself that the account is still there. Answers how to stop. */
      watchDeletion: (listener: (words: string) => void) => {
        page.current = listener;
        return () => { page.current = null; };
      },
      reset,
    };
  }, [inTurn, onDeleted, onEnded, onUnsure]);
}
