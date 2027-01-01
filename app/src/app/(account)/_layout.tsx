import { Stack, useNavigation } from 'expo-router';
import { useCallback, useMemo } from 'react';

import { OnSheet, useColors } from '@/theme';
import { useBackHeader } from '@/useBackHeader';
import { useLessMotion } from '@/useLessMotion';
import { InAccount } from '@/useOpen';

// A link to one of its pages has Account below it.
export const unstable_settings = { anchor: 'account' };

/** Account is the iPhone's own sheet, with its pages pushed inside it. Everywhere else the same pages open by themselves (`useOpen`). */
export default function AccountSheet() {
  const sheet = useNavigation();
  const hold = useCallback((isHeld: boolean) => sheet.setOptions({ gestureEnabled: !isHeld }), [sheet]);
  return <InAccount value={useMemo(() => ({ hold }), [hold])}><OnSheet value><Pages /></OnSheet></InAccount>;
}

function Pages() {
  const { paper } = useColors();
  const withBack = useBackHeader();
  const hasLessMotion = useLessMotion();
  return (
    <Stack screenOptions={{ ...withBack, contentStyle: { backgroundColor: paper } }}>
      <Stack.Screen name="account" options={{ headerShown: false }} />
      {/* It has its own way to close it. */}
      <Stack.Screen name="plans" options={{ headerShown: false, animation: hasLessMotion ? 'fade' : 'slide_from_bottom' }} />
    </Stack>
  );
}
