import { NativeTabs } from 'expo-router/native-tabs';

import { useCreateTab } from '@/about';
import { useWaiting } from '@/changes';
import { count } from '@/say';
import { useColors } from '@/theme';

// Without this the first tab by name opens after signing in, which is Ads.
export const unstable_settings = { anchor: 'index' };

// From iOS 26 the iPhone draws the bar's background itself. The font is its own too.
export default function Tabs() {
  const { ink, mute, paper, line } = useColors();
  const hasCreate = useCreateTab();
  const waiting = useWaiting();
  return (
    <NativeTabs backgroundColor={paper} shadowColor={line} iconColor={{ default: mute, selected: ink }} labelStyle={{ default: { color: mute }, selected: { color: ink } }}>
      <NativeTabs.Trigger name="index" disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="ads" disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Label>Ads</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'chart.bar', selected: 'chart.bar.fill' }} />
        {waiting ? <NativeTabs.Trigger.Badge>{count(waiting)}</NativeTabs.Trigger.Badge> : null}
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="create" hidden={!hasCreate} disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Label>Create</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'photo.on.rectangle', selected: 'photo.fill.on.rectangle.fill' }} />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
