import { router } from 'expo-router';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import { AccessibilityInfo } from 'react-native';

import { serve, signedInPhone } from '../test/phone';

const isReduced = jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled');
const listens = jest.spyOn(AccessibilityInfo, 'addEventListener');
const comesIn = () => screen.root!.queryAll((one) => Boolean(one.props.stackAnimation)).at(-1)?.props.stackAnimation;

beforeEach(async () => { await signedInPhone(); serve(); });

test.each([[false, 'slide_from_bottom'], [true, 'fade']])('with Reduce Motion %s, Plans comes in with %s', async (isOn, how) => {
  isReduced.mockResolvedValue(isOn);
  await renderRouter('./src/app', { initialUrl: '/account' });
  await act(async () => router.push('/plans'));
  await waitFor(() => expect(comesIn()).toBe(how));
  // It can be switched while the app is open.
  await act(async () => listens.mock.calls.filter(([what]) => what === 'reduceMotionChanged').forEach(([, heard]) => (heard as (on: boolean) => void)(!isOn)));
  expect(comesIn()).toBe(isOn ? 'slide_from_bottom' : 'fade');
});
