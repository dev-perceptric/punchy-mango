import { act, renderRouter, screen, waitFor, within } from 'expo-router/testing-library';
import { router } from 'expo-router';
import { userEvent } from '@testing-library/react-native';

import { adsAnswer, change, serve, signedInPhone, todayAnswer } from '../test/phone';

beforeEach(async () => { await signedInPhone(); });
afterEach(() => jest.useRealTimers());
const at = (path: string) => waitFor(() => expect(screen).toHavePathname(path));
const open = (initialUrl = '/') => renderRouter('./src/app', { initialUrl });
const press = async (name: string | RegExp) => userEvent.press(await screen.findByRole('button', { name }));

test('the app opens on Home', async () => {
  serve();
  await open();
  await at('/');
  expect(await screen.findByRole('heading', { name: /^Good (morning|afternoon|evening)$/ })).toBeOnTheScreen();
});

test('Account is a sheet from the circle with the first letter of their email, and its pages stay inside it', async () => {
  serve();
  await open();
  expect((await screen.findAllByText('M')).length).toBeGreaterThan(0);
  await userEvent.press((await screen.findAllByRole('button', { name: 'Account' }))[0]!);
  await at('/account');
  expect(screen).toHaveSegments(['(account)', 'account']);
  await press('Help');
  await at('/help');
  expect(screen).toHaveSegments(['(account)', 'help']);
  await act(() => router.back());
  await at('/account');
  await press('Close');
  await at('/');
  expect(router.canGoBack()).toBe(false);
});

test('the same page opens by itself from somewhere else', async () => {
  serve({ 'GET /api/ads': { body: adsAnswer() } });
  await open();
  // Ads, which is there as well, has one too.
  await userEvent.press((await screen.findAllByRole('button', { name: 'Connect' }))[0]!);
  await at('/connect');
  expect(screen).toHaveSegments(['(page)', 'connect']);
  await act(() => router.back());
  await at('/');
});

test.each([['/chat', 'New chat'], ['/account', 'Account'], ['/limit', 'Daily limit'], ['/privacy', 'Privacy and AI'], ['/ads', 'Ads']])('a link to %s has Home below it', async (path, title) => {
  serve();
  await open(path);
  expect(await screen.findByRole('heading', { name: title })).toBeOnTheScreen();
  await act(() => router.dismissTo('/'));
  await at('/');
});

test('the Ads tab shows how many changes need a yes, and nothing without any', async () => {
  const now = { changes: [change('a'), change('b'), change('c', undefined, { status: 'done' })] };
  serve({ 'GET /api/changes': () => ({ body: { changes: now.changes } }), 'GET /api/today': { body: todayAnswer({ waiting: 2 }) }, 'POST /api/ads/drop': ({ ids }) => { now.changes = now.changes.map((one) => (ids.includes(one.id) ? { ...one, status: 'dropped' } : one)); return { body: { changes: now.changes } }; } });
  await open('/ads');
  const badges = () => {
    type Node = { props: Record<string, unknown>; children: (Node | string)[] | null };
    const all = (node: Node | string): unknown[] => (typeof node === 'string' ? [] : [node.props.badgeValue, ...(node.children ?? []).flatMap(all)]);
    return [screen.toJSON()].flat().flatMap((node) => all(node as unknown as Node)).filter((one) => one !== undefined && one !== null && one !== '');
  };
  await waitFor(() => expect(badges()).toEqual(['2']));
  const ads = within(screen.getByTestId('screen'));
  await userEvent.press(ads.getByRole('button', { name: 'No: pause the ad a' }));
  await waitFor(() => expect(badges()).toEqual(['1']));
  await userEvent.press(ads.getByRole('button', { name: 'No: pause the ad b' }));
  await waitFor(() => expect(badges()).toEqual([]));
});
