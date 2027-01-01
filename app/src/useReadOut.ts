import { useIsFocused } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { AccessibilityInfo } from 'react-native';

/**
 * An iPhone doesn't read out words that appear by themselves. This does, once for each time they appear while the screen shows.
 * After a tap on “Try again” it's `endTap` that says what came of it, so the same problem is heard again.
 */
export function useReadOut(words: string, isLoading: boolean) {
  const isFocused = useIsFocused();
  const tapped = useRef(false);
  const here = useRef(isFocused);
  const last = useRef('');
  const readOut = useCallback((said: string) => {
    last.current = said;
    if (said && here.current) AccessibilityInfo.announceForAccessibility(said);
  }, []);
  useEffect(() => {
    here.current = isFocused;
    if (tapped.current || isLoading || !isFocused || words === last.current) return;
    readOut(words);
  }, [words, isLoading, isFocused, readOut]);
  return {
    /** False when an earlier tap is still going. */
    startTap: () => { const isFirst = !tapped.current; tapped.current = true; return isFirst; },
    endTap: (said: string) => { tapped.current = false; readOut(said); },
  };
}
