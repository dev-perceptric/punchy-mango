import { addNetworkStateListener } from 'expo-network';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { AppState } from 'react-native';

import { api } from './api';
import { readMakeOn, saveMakeOn } from './phone';
import { VERSION } from './server';
import type { About } from './types';

// What the server offers right now. It's about the server and not about anyone, so it stays when someone signs out.
let now = { make: false, buy: false };
// What the last answer said about Create, which can be newer than what shows.
let offersMake = false;
const readers = new Set<() => void>();
function write(next: Partial<typeof now>) {
  now = { ...now, ...next };
  readers.forEach((reader) => reader());
}
const subscribe = (reader: () => void) => { readers.add(reader); return () => { readers.delete(reader); }; };

// The iPhone's tab bar builds every tab again when one appears or goes, and whatever a screen was doing is lost.
// So once the tabs are there, that waits until nobody is looking and no screen is in the middle of something.
let isAway = false;
const tabs = new Set<object>();
const busy = new Set<object>();
function settle() {
  if (now.make !== offersMake && (!tabs.size || (isAway && !busy.size))) write({ make: offersMake });
}
AppState.addEventListener('change', (state) => {
  if (state === 'inactive') return;
  isAway = state === 'background';
  settle();
});
const useIn = (group: Set<object>, isIn: boolean) => useEffect(() => {
  if (!isIn) return;
  const me = {};
  group.add(me);
  return () => { group.delete(me); settle(); };
}, [group, isIn]);

/** Whether the Create tab is there. Only for the tab bar itself. */
export function useCreateTab() {
  useIn(tabs, true);
  return useSyncExternalStore(subscribe, () => now.make);
}
/** The same for other screens, such as the field's “+”. */
export const useHasCreate = () => useSyncExternalStore(subscribe, () => now.make);
/** Keeps the tabs as they are for as long as a screen has something that would be lost. */
export const useKeepTabs = (isBusy: boolean) => useIn(busy, isBusy);
/** Whether plans and credit can be bought in the app. An older server doesn't say, which is a no. */
export const useCanBuy = () => useSyncExternalStore(subscribe, () => now.buy);

/**
 * Whether the server has stopped working with this version, and whether the app knows which tabs there were last time.
 * It asks at every start and return and when the signal is back, and no answer never blocks the app.
 */
export function useAbout() {
  const [tooOld, setTooOld] = useState(false);
  const [isRead, setRead] = useState(false);
  useEffect(() => {
    let isHere = true;
    let isAnswered = false;
    const look = () => api.get<About>('/api/app/about').then(({ oldest, make, buy }) => {
      if (!isHere) return;
      isAnswered = true;
      setTooOld(isOlder(VERSION, oldest));
      write({ buy: buy === true });
      offersMake = make === true;
      saveMakeOn(offersMake);
      settle();
    }, () => {});
    readMakeOn().then((wasOn) => {
      if (!isHere) return;
      if (!isAnswered) write({ make: (offersMake = wasOn) });
      setRead(true);
    });
    look();
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') look(); });
    const signal = addNetworkStateListener(({ isConnected }) => { if (isConnected) look(); });
    return () => { isHere = false; back.remove(); signal.remove(); };
  }, []);
  return { tooOld, isRead };
}

export function isOlder(mine: string | undefined, oldest: string | undefined) {
  const [a, b] = [partsOf(mine), partsOf(oldest)];
  if (!a || !b) return false;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const [x, y] = [a[i] ?? 0, b[i] ?? 0];
    if (x !== y) return x < y;
  }
  return false;
}

const partsOf = (version: string | undefined) => (version && /^\d+(\.\d+)*$/.test(version) ? version.split('.').map(Number) : null);
