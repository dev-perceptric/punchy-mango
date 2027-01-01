import { useQueryClient } from '@tanstack/react-query';
import { addNetworkStateListener } from 'expo-network';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';

import { adsQuery } from './ads';
import { onTap, unregister } from './notifications';
import { askIfDue, checkAlerts, onNewAddress, openFrom, startAlerts, tapDone, useAlerts } from './push';
import { useSession } from './session';

/** Keeps notifications going for as long as the app runs, and opens Ads when one is tapped. `canOpen` is false while there are no pages yet. */
export function useAlertsAtWork(canOpen: boolean) {
  const router = useRouter();
  const client = useQueryClient();
  const { state, connectFirst, skipConnect } = useSession();
  const { isTapped } = useAlerts();
  const isIn = state === 'in';
  const hasWaited = useRef(false);

  useEffect(() => {
    if (!isIn) return;
    startAlerts();
    // It may have been changed in the iPhone's Settings, or something didn't arrive before.
    const back = AppState.addEventListener('change', (next) => { if (next === 'active') { checkAlerts(); askIfDue(); } });
    const signal = addNetworkStateListener(({ isConnected }) => { if (isConnected) checkAlerts(); });
    const moved = onNewAddress((native) => { checkAlerts(native); });
    return () => { back.remove(); signal.remove(); moved.remove(); };
  }, [isIn]);

  // The app may have been closed before the last person's notifications were stopped.
  useEffect(() => { if (state === 'out') unregister(); }, [state]);

  useEffect(() => {
    const taps = onTap(openFrom);
    return () => taps.remove();
  }, []);

  useEffect(() => {
    if (!isTapped || !canOpen) return;
    // It waits until someone is signed in.
    if (!isIn) { hasWaited.current = true; return; }
    tapDone();
    // Whoever just signed in and has nothing connected starts with that.
    if (hasWaited.current && connectFirst) { hasWaited.current = false; return; }
    hasWaited.current = false;
    skipConnect();
    router.dismissTo('/ads');
    // Ads may be on the screen already, with what was known before.
    for (const queryKey of [['today'], ['changes'], adsQuery.queryKey]) client.invalidateQueries({ queryKey }, { cancelRefetch: false });
  }, [isTapped, canOpen, isIn, connectFirst, skipConnect, router, client]);
}
