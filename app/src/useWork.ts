import { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

import { BROKE, Problem } from './api';

/** Does one thing at a time for a screen. A second tap while it's busy does nothing, and what goes wrong ends up in `problem`, with the server's `code` for it. */
export function useWork() {
  const going = useRef(false);
  const here = useRef(true);
  useEffect(() => {
    here.current = true;
    return () => { here.current = false; };
  }, []);
  const [busy, setBusy] = useState(false);
  const [problem, showProblem] = useState('');
  const [code, setCode] = useState<string>();
  // An iPhone doesn't read out new words by itself. Said here each time, so the same problem twice is heard twice, but not once the screen is gone.
  const setProblem = useCallback((words: string) => {
    showProblem(words);
    setCode(undefined);
    if (words && here.current) AccessibilityInfo.announceForAccessibility(words);
  }, []);
  const run = useCallback(async (work: () => Promise<void>) => {
    if (going.current) return;
    going.current = true;
    setBusy(true);
    setProblem('');
    try {
      await work();
    } catch (error) {
      setProblem(error instanceof Problem ? error.message : BROKE);
      setCode(error instanceof Problem ? error.code : undefined);
    } finally {
      going.current = false;
      setBusy(false);
    }
  }, [setProblem]);
  return { busy, problem, code, run, setProblem };
}
