import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { AppState } from 'react-native';

/** The time, each minute anew, so “2 minutes ago” stays true. */
export function useNow() {
  const [now, setNow] = useState(Date.now);
  useFocusEffect(useCallback(() => {
    const tick = () => setNow(Date.now());
    tick();
    const ticking = setInterval(tick, 60_000);
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') tick(); });
    return () => { clearInterval(ticking); back.remove(); };
  }, []));
  return now;
}
