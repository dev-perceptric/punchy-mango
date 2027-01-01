import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

import { useAbout } from '@/about';
import { SessionProvider, useSession } from '@/session';
import { useColors } from '@/theme';
import { useShopAtWork } from '@/shop';
import { AskAlerts } from '@/ui/AskAlerts';
import { useBackHeader } from '@/useBackHeader';
import { useLessMotion } from '@/useLessMotion';
import { useAlertsAtWork } from '@/useAlertsAtWork';

// Whatever opens first, such as a link, has the tabs below it.
export const unstable_settings = { anchor: '(tabs)' };
SplashScreen.preventAutoHideAsync();

export default function Layout() {
  // What the server said is tried once. Each screen says what went wrong and offers to try again.
  const [answers] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));
  return (
    <QueryClientProvider client={answers}>
      <SessionProvider>
        <Pages />
      </SessionProvider>
    </QueryClientProvider>
  );
}

const PAGES = ['accounts', 'apps', 'changed', 'connect', 'credit', 'delete', 'help', 'limit', 'notifications', 'privacy'];

// Which pages exist follows from who's here, so nobody can go back, or follow a link, to a page that isn't for them.
function Pages() {
  const { paper } = useColors();
  const withBack = useBackHeader();
  const { state, connectFirst } = useSession();
  const { tooOld, isRead } = useAbout();
  const hasLessMotion = useLessMotion();
  const ready = state !== 'loading' && isRead;

  useAlertsAtWork(ready && !tooOld);
  useShopAtWork(state === 'in' && !tooOld);

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;
  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: paper } }}>
        <Stack.Protected guard={tooOld} redirectTo="(tabs)">
          <Stack.Screen name="update" />
        </Stack.Protected>
        <Stack.Protected guard={!tooOld} redirectTo="update">
          <Stack.Protected guard={state === 'out'} redirectTo={connectFirst ? '(page)/connect' : '(tabs)'}>
            <Stack.Screen name="welcome" />
            <Stack.Screen name="email" options={withBack} />
            <Stack.Screen name="code" options={withBack} />
          </Stack.Protected>
          <Stack.Protected guard={state === 'in'} redirectTo="welcome">
            <Stack.Screen name="(tabs)" />
            {/* The whole screen, without the tabs. */}
            <Stack.Screen name="chat" />
            <Stack.Screen name="(account)" options={{ presentation: 'modal' }} />
            {/* The pages of Account by themselves, for when they open from somewhere else. */}
            {PAGES.map((name) => <Stack.Screen key={name} name={`(page)/${name}`} options={withBack} />)}
            {/* It comes from below and has its own way to close it. It isn't a sheet, because an iPhone refuses one while another closes. */}
            <Stack.Screen name="(page)/plans" options={{ animation: hasLessMotion ? 'fade' : 'slide_from_bottom' }} />
            <Stack.Screen name="made/[id]" options={withBack} />
          </Stack.Protected>
        </Stack.Protected>
      </Stack>
      {state === 'in' && !tooOld && <AskAlerts />}
    </>
  );
}
