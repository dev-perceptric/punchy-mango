import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { AppState } from 'react-native';

type Query = { refetch: (how: { cancelRefetch: boolean }) => unknown };

/** Reads these again each time someone comes to the screen, from another one or from another app. */
export function useReadAgain(...queries: Query[]) {
  const latest = useRef(queries);
  useEffect(() => { latest.current = queries; });
  useFocusEffect(useCallback(() => {
    // One that's on its way already is fine.
    const readAll = () => latest.current.forEach(({ refetch }) => refetch({ cancelRefetch: false }));
    readAll();
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') readAll(); });
    return () => back.remove();
  }, []));
}
