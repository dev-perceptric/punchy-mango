import { Tabs } from 'expo-router/tabs';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';

import { useCreateTab } from '@/about';
import { useWaiting } from '@/changes';
import { count } from '@/say';
import { useColors } from '@/theme';

// Without this the first tab by name opens after signing in, which is Ads.
export const unstable_settings = { anchor: 'index' };

const icon = (web: 'home' | 'bar_chart' | 'image') =>
  function Icon({ color }: { color: SymbolViewProps['tintColor'] }) {
    return <SymbolView name={{ ios: 'circle', android: web, web }} size={25} tintColor={color} />;
  };

// Only for looking at screens in a browser, where there is no native tab bar. The iPhone uses `_layout.tsx`.
export default function WebTabs() {
  const { ink, mute, paper, line, bad, onBad } = useColors();
  const hasCreate = useCreateTab();
  const waiting = useWaiting();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: paper },
        tabBarActiveTintColor: ink,
        tabBarInactiveTintColor: mute,
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: { fontSize: 11 },
        tabBarIconStyle: { width: 56, height: 30 },
        tabBarBadgeStyle: { backgroundColor: bad, color: onBad },
        tabBarStyle: { backgroundColor: paper, borderTopColor: line, height: 84, paddingTop: 6 },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon('home') }} />
      <Tabs.Screen name="ads" options={{ title: 'Ads', tabBarIcon: icon('bar_chart'), ...(waiting && { tabBarBadge: count(waiting) }) }} />
      <Tabs.Screen name="create" options={{ title: 'Create', tabBarIcon: icon('image'), ...(!hasCreate && { href: null }) }} />
    </Tabs>
  );
}
