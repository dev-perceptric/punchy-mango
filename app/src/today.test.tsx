import AsyncStorage from '@react-native-async-storage/async-storage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, userEvent, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import * as Haptics from 'expo-haptics';
import { AccessibilityInfo, Alert, AppState, StyleSheet, useWindowDimensions, View } from 'react-native';

import { adsAnswer, change, noSignal, serve, signal, signedInPhone, todayAnswer, type Answer, tapAtOnce } from '../test/phone';
import { setPass } from './api';
import { useChanges } from './changes';
import type { Ads, Change, TodayAnswer } from './types';
import { ChangeCard } from './ui/ChangeCard';

jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(async () => {}), notificationAsync: jest.fn(async () => {}), ImpactFeedbackStyle: { Light: 'light' }, NotificationFeedbackType: { Error: 'error' } }));
jest.mock('react-native/Libraries/Utilities/useWindowDimensions');

const LATE = 'The ad platform didn’t answer. Try again in a minute.';
const OFFLINE = 'No connection. Try again.';
const HOUR = 3_600_000;
const metaLogin = { id: 'l1', name: 'sunny', ok: true };
const hotSauce = { id: 'a1', platform: 'Meta', name: 'Hot sauce', used: true };
const withMeta = adsAnswer({ logins: { metaads: [metaLogin] }, adAccounts: [hotSauce] });

// Home is there too, and shows some of the same.
const ads = () => { const [page] = screen.queryAllByTestId('screen'); return page ? within(page) : screen; };
const button = (name: string | RegExp) => ads().getByRole('button', { name });
const noButton = (name: string | RegExp) => expect(ads().queryByRole('button', { name })).toBeNull();
const text = (words: string | RegExp) => waitFor(() => ads().getByText(words));
const onAds = async (words: string) => { await screen.findAllByTestId('screen'); return ads().findByText(words); };
const pass = (ms: number) => act(() => jest.advanceTimersByTimeAsync(ms));
const open = () => renderRouter('./src/app', { initialUrl: '/ads' });
const cards = () => ads().getAllByTestId('change');
const at = (path: string) => waitFor(() => expect(screen).toHavePathname(path));
const sizes = (fontScale: number) => jest.mocked(useWindowDimensions).mockReturnValue({ width: 375, height: 667, scale: 2, fontScale });
// What listens from the start of the app, before a test clears the list.
const always = [...jest.mocked(AppState.addEventListener).mock.calls];
const becomes = (state: 'active' | 'background') => act(async () => [...always, ...jest.mocked(AppState.addEventListener).mock.calls].forEach(([, heard]) => heard(state)));
const asks = () => jest.spyOn(Alert, 'alert').mockReset();
const sayYes = (asked: ReturnType<typeof asks>) => act(async () => { asked.mock.lastCall![2]![1].onPress!(); });
const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');

// The server as it is now. A test changes `now` to let something happen there.
const serveToday = (first: { today?: Partial<TodayAnswer>; changes?: Change[]; ads?: Ads } = {}, more: Record<string, Answer> = {}) => {
  const now = { today: todayAnswer(first.today), changes: first.changes ?? [], ads: first.ads ?? withMeta };
  const end = (status: Change['status']) => ({ ids }: { ids: string[] }) => {
    now.changes = now.changes.map((one) => (ids.includes(one.id) ? { ...one, status } : one));
    return { body: { changes: now.changes.filter((one) => ids.includes(one.id)) } };
  };
  const server = serve({
    'GET /api/today': () => ({ body: now.today }),
    'GET /api/changes': () => ({ body: { changes: now.changes } }),
    'GET /api/ads': () => ({ body: now.ads }),
    'POST /api/ads/approve': end('done'),
    'POST /api/ads/drop': end('dropped'),
    ...more,
  });
  const set = (id: string, to: Partial<Change>) => { now.changes = now.changes.map((one) => (one.id === id ? { ...one, ...to } : one)); };
  return { ...server, now, set, sent: () => server.to('POST /api/ads/approve').map((a) => a.body.ids), looks: () => server.to('GET /api/changes').length };
};
// An answer a test gives when it wants to.
const held = () => {
  const waiting: ((said: { status?: number; body?: unknown }) => void)[] = [];
  return { answer: () => new Promise<{ status?: number; body?: unknown }>((done) => { waiting.push(done); }), give: (body: unknown, status = 200) => act(async () => waiting.shift()!({ status, body })) };
};
const ended = (id: string, status: Change['status'], problem: string | null = null) => ({ changes: [change(id, undefined, { status, problem })] });

let minute = new Date(2027, 2, 1, 8, 0).getTime();
beforeEach(async () => {
  jest.useFakeTimers({ now: (minute += 60_000) });
  sizes(1);
  jest.mocked(AppState.addEventListener).mockClear();
  jest.mocked(Haptics.impactAsync).mockClear();
  say.mockClear();
  await signedInPhone();
});
afterEach(() => jest.useRealTimers());

describe('the numbers', () => {
  test('each currency has its own total', async () => {
    serveToday({ today: { totals: [{ currency: 'USD', spend: 1132, results: 61 }, { currency: 'EUR', spend: 7.5, results: 1 }] } });
    await open();
    expect(await text('$1,132')).toBeOnTheScreen();
    expect(ads().getByText('61 results')).toBeOnTheScreen();
    expect(ads().getByText('$18.56 each')).toBeOnTheScreen();
    expect(ads().getByText('1 result')).toBeOnTheScreen();
    expect(ads().getByText('€7.50 each')).toBeOnTheScreen();
    expect(ads().getByLabelText('Spent in 7 days: €7.50. 1 result, €7.50 each.')).toBeOnTheScreen();
    expect(ads().getAllByText('Spent in 7 days')).toHaveLength(2);
    expect(ads().getByLabelText('Spent in 7 days: $1,132. 61 results, $18.56 each.')).toBeOnTheScreen();
  });

  test.each([0, 0.01])('%d results is “No results yet”, never a division by zero', async (results) => {
    serveToday({ today: { totals: [{ currency: 'USD', spend: 12, results }] } });
    await open();
    expect(await text('No results yet')).toBeOnTheScreen();
    expect(ads().queryByText(/each|Infinity|NaN/)).toBeNull();
  });

  const spends = [20, 0, 40, 10, 80, 30, 5];
  const daily = spends.map((spend, i) => ({ date: `2027-02-${23 + i > 28 ? '28' : 23 + i}`, spend })).map((one, i) => (i === 6 ? { ...one, date: '2027-03-01' } : one));
  test('with what was spent each day there’s a line, which says that the last day isn’t over', async () => {
    serveToday({ today: { totals: [{ currency: 'USD', spend: 185, results: 5, daily }, { currency: 'EUR', spend: 7.5, results: 1 }] } });
    await open();
    await text('$185');
    // Only for the currency that has them.
    const days = ads().getByTestId('days', { includeHiddenElements: true });
    expect(ads().getByText('Feb 23')).toBeOnTheScreen();
    expect(ads().getByText('Mar 1 so far')).toBeOnTheScreen();
    expect(ads().getByLabelText('Spent in 7 days: $185. Most on February 27: $80. 5 results, $37 each.')).toBeOnTheScreen();
    await fireEvent(days.children[0] as Parameters<typeof fireEvent>[0], 'layout', { nativeEvent: { layout: { width: 300 } } });
    // From nothing at the bottom to the most at the top.
    expect(ads().getByTestId('days-line').props.d).toBe('M0 51.75L50 68.5L100 35L150 60.125L200 1.5L250 43.375L300 64.3125');
  });

  // The server's days are those of UTC, which can be a day ahead of the phone or behind it.
  const onPhone = async (day: Date, some = daily) => {
    jest.setSystemTime(day);
    serveToday({ today: { totals: [{ currency: 'USD', spend: 185, results: 5, daily: some }] } });
    await open();
    await text('$185');
  };
  test('in the evening in the US, tomorrow isn’t in the line yet, and today is the one that isn’t over', async () => {
    await onPhone(new Date(2027, 1, 28, 21, 0), daily.map((one, i) => (i === 6 ? { ...one, spend: 90 } : one)));
    expect(ads().getByText('Feb 28 so far')).toBeOnTheScreen();
    expect(ads().queryByText(/Mar 1/)).toBeNull();
    expect(ads().getByLabelText('Spent in 7 days: $185. Most on February 27: $80. 5 results, $37 each.')).toBeOnTheScreen();
    const days = ads().getByTestId('days', { includeHiddenElements: true });
    await fireEvent(days.children[0] as Parameters<typeof fireEvent>[0], 'layout', { nativeEvent: { layout: { width: 300 } } });
    expect(ads().getByTestId('days-line').props.d).toBe('M0 51.75L60 68.5L120 35L180 60.125L240 1.5L300 43.375');
  });

  test('on a phone that’s a day further, the last day is just its date', async () => {
    await onPhone(new Date(2027, 2, 2, 7, 0));
    expect(ads().getByText('Mar 1')).toBeOnTheScreen();
    expect(ads().queryByText(/so far/)).toBeNull();
  });

  test('there’s no line when nearly all of it is later than the phone’s date, or nothing was spent before', async () => {
    await onPhone(new Date(2027, 1, 23, 12, 0));
    expect(ads().queryByTestId('days')).toBeNull();
    expect(ads().getByLabelText('Spent in 7 days: $185. 5 results, $37 each.')).toBeOnTheScreen();
  });

  test('nor when all of it was spent on a day that isn’t here yet', async () => {
    await onPhone(new Date(2027, 1, 28, 21, 0), daily.map((one, i) => ({ ...one, spend: i === 6 ? 185 : 0 })));
    expect(ads().queryByTestId('days')).toBeNull();
    expect(ads().queryByLabelText(/Most on/)).toBeNull();
  });

  test.each([['none', undefined], ['not every day', daily.slice(1)]])('with %s there’s no line', async (_, some) => {
    serveToday({ today: { totals: [{ currency: 'USD', spend: 185, results: 5, daily: some }] } });
    await open();
    await text('$185');
    expect(ads().queryByTestId('days')).toBeNull();
  });

  test('several ad accounts say what a result is', async () => {
    serveToday({ ads: { ...withMeta, adAccounts: [hotSauce, { ...hotSauce, id: 'a2' }, { ...hotSauce, id: 'a3', used: false }] } });
    await open();
    expect(await text('From 2 ad accounts. A result is whatever each campaign counts, such as a sale or a sign-up.')).toBeOnTheScreen();
  });

  test('a missing platform is named under the numbers, and nothing is called fine', async () => {
    serveToday({ today: { missing: ['TikTok'] } });
    await open();
    expect(await text('TikTok didn’t answer, so it isn’t in these numbers.')).toBeOnTheScreen();
    expect(ads().getByText('$1,132')).toBeOnTheScreen();
    expect(ads().queryByText(/No problems found/)).toBeNull();
    expect(ads().getByText(/^Last checked for problems at/)).toBeOnTheScreen();
  });

  test('several missing ones, and one of two ad accounts on a platform', async () => {
    const server = serveToday({ today: { missing: ['TikTok', 'Google'], watchedAt: null } });
    await open();
    expect(await text('TikTok and Google didn’t answer, so they aren’t in these numbers.')).toBeOnTheScreen();
    expect(ads().queryByText(/first time/)).toBeNull();
    server.now.ads = { ...withMeta, adAccounts: [hotSauce, { ...hotSauce, id: 'a2' }] };
    server.now.today = todayAnswer({ missing: ['Meta'] });
    await becomes('active');
    expect(await text('Not every ad account on Meta answered, so these numbers aren’t complete.')).toBeOnTheScreen();
  });

  test('a missing platform whose sign-in ran out can be connected again', async () => {
    serveToday({ today: { missing: ['TikTok'] }, ads: adsAnswer({ logins: { metaads: [metaLogin], tiktokads: [{ ...metaLogin, id: 'l2', ok: false }] }, adAccounts: [hotSauce] }) });
    await open();
    await userEvent.press(await screen.findByRole('button', { name: 'Connect again' }));
    await at('/connect');
  });
});

describe('with no numbers', () => {
  test('with nothing connected there’s a way to Connect, and no claim', async () => {
    serveToday({ today: { totals: [], watchedAt: null }, ads: adsAnswer() });
    await open();
    expect(await text('Connect your ads to see how they’re doing.')).toBeOnTheScreen();
    expect(ads().queryByText(/No problems|first time|campaigns/)).toBeNull();
    await userEvent.press(button('Connect'));
    await at('/connect');
  });

  test('asleep: why it’s all gone', async () => {
    serveToday({ today: { totals: [] }, ads: { ...adsAnswer(), asleep: true } });
    await open();
    expect(await text('We disconnected your ad accounts because nobody used them for two weeks. Your ads kept running. Connect them again.')).toBeOnTheScreen();
    expect(button('Connect')).toBeOnTheScreen();
  });

  test('E25: no campaigns yet', async () => {
    const server = serveToday({ today: { totals: [] } });
    await open();
    expect(await text('No campaigns here yet.')).toBeOnTheScreen();
    await userEvent.press(button('Create one in chat'));
    await at('/chat');
    expect(ads().getByDisplayValue('Help me create my first campaign.')).toBeOnTheScreen();
    expect(server.to('POST /api/chat')).toHaveLength(0);
  });

  test('a login without an ad account in use isn’t “no campaigns”', async () => {
    serveToday({ today: { totals: [], watchedAt: null }, ads: adsAnswer({ logins: { metaads: [metaLogin] } }) });
    await open();
    expect(await text('No ad account is in use yet.')).toBeOnTheScreen();
    expect(ads().queryByText(/campaigns|first time/)).toBeNull();
  });

  test('E19: couldn’t load shows the words, and still what waits and the problems', async () => {
    const alert = { adAccount: 'a1', name: 'Hot sauce', key: 'a', title: 'Ad turned down', text: '', at: Date.now() };
    const server = serveToday({ today: { totals: [], missing: ['Meta'], checkedAt: null, problem: LATE, alerts: [alert], waiting: 1 }, changes: [change('Old banner')] });
    await open();
    expect(await text(LATE)).toBeOnTheScreen();
    expect(ads().getByText('We couldn’t read Meta.')).toBeOnTheScreen();
    expect(ads().getByText('Ad turned down')).toBeOnTheScreen();
    expect(button('Approve: pause the ad Old banner')).toBeOnTheScreen();
    expect(ads().queryByText(/\$/)).toBeNull();
    server.now.today = todayAnswer();
    await userEvent.press(button('Try again'));
    expect(await text('$1,132')).toBeOnTheScreen();
    expect(ads().queryByText(LATE)).toBeNull();
  });

  test('a login that ran out has a button to Connect', async () => {
    serveToday({ today: { totals: [], missing: ['Meta'], checkedAt: null, problem: 'That ad account isn’t letting us in. Connect it again.', code: 'reconnect' } });
    await open();
    expect(await text('That ad account isn’t letting us in. Connect it again.')).toBeOnTheScreen();
    await userEvent.press(button('Connect'));
    await at('/connect');
  });

  test('no signal at all says so once, and can be tried again', async () => {
    let on = false;
    serve({ 'GET /api/today': () => (on ? { body: todayAnswer() } : noSignal()), 'GET /api/changes': () => (on ? { body: { changes: [change('a')] } } : noSignal()) });
    await open();
    expect(await text(OFFLINE)).toBeOnTheScreen();
    on = true;
    await userEvent.press(button('Try again'));
    expect(await text('$1,132')).toBeOnTheScreen();
    expect(cards()).toHaveLength(1);
  });

  test('several things that go wrong in their own way are one problem, and what’s connected only counts when nothing else is wrong', async () => {
    const broken = { status: 500, body: { problem: 'Something broke on our side. Try again.' } };
    let all = true;
    serveToday({ today: { totals: [] } }, { 'GET /api/today': () => (all ? broken : { body: todayAnswer({ totals: [] }) }), 'GET /api/ads': { status: 400, body: { problem: LATE } } });
    await open();
    expect((await ads().findByRole('alert')).props.children).toBe('Something broke on our side. Try again.');
    all = false;
    await userEvent.press(button('Try again'));
    expect(await onAds(LATE)).toBeOnTheScreen();
    expect(ads().queryByText(/No campaigns/)).toBeNull();
  });

  test('when only what’s waiting couldn’t be read, it says how many there are', async () => {
    serveToday({ today: { waiting: 2 } }, { 'GET /api/changes': { status: 500, body: { problem: 'Something broke on our side. Try again.' } } });
    await open();
    expect(await text('2 changes are waiting for your yes, but we couldn’t show them.')).toBeOnTheScreen();
  });
});

describe('problems', () => {
  const alert = (more = {}) => ({ adAccount: 'a1', name: 'Hot sauce', key: 'a', title: 'Broken link', text: 'https://shop.example/tacos: not found. Used by Taco night.', at: Date.now(), ...more });

  test('all good says when it was last checked', async () => {
    serveToday({ today: { watchedAt: new Date(2027, 2, 1, 7, 12).getTime() } });
    await open();
    expect(await text('No problems found. Last checked at 7:12 AM.')).toBeOnTheScreen();
  });

  test.each([[null, 'We couldn’t check everything for problems yet.'], [new Date(2027, 2, 1, 7, 12).getTime(), 'We couldn’t check everything for problems. Last checked at 7:12 AM.']])('when not everything could be checked it says so, and never “no problems”', async (watchedAt, words) => {
    serveToday({ today: { watchedAt, unchecked: true } });
    await open();
    expect(await text(words)).toBeOnTheScreen();
    expect(ads().queryByText(/No problems found|for the first time/)).toBeNull();
  });

  test('a check that’s too long ago isn’t “no problems”', async () => {
    serveToday({ today: { watchedAt: new Date(2027, 1, 26, 8, 12).getTime() } });
    await open();
    expect(await text('Last checked for problems on February 26 at 8:12 AM.')).toBeOnTheScreen();
    expect(ads().queryByText(/No problems found/)).toBeNull();
  });

  test('never checked yet', async () => {
    serveToday({ today: { watchedAt: null } });
    await open();
    expect(await text('We’re checking your ads for the first time.')).toBeOnTheScreen();
  });

  test('fix it opens a chat: the message is filled in, but not sent', async () => {
    const server = serveToday({ today: { alerts: [alert(), alert({ adAccount: 'a2', name: 'Salsa' })] } });
    await open();
    expect(await screen.findAllByText('Broken link')).toHaveLength(2);
    expect(ads().queryByText(/No problems found/)).toBeNull();
    expect(ads().getByText(/^Tap one to fix it in chat\. The newest was found at /)).toBeOnTheScreen();
    await userEvent.press(button('Broken link, Hot sauce'));
    await at('/chat');
    expect(ads().getByDisplayValue('Help me fix this in Hot sauce: Broken link. https://shop.example/tacos: not found. Used by Taco night.')).toBeOnTheScreen();
    expect(server.to('POST /api/chat')).toHaveLength(0);
  });
});

describe('numbers from last time', () => {
  const stored = async () => { await open(); await text('$1,132'); await pass(10); await screen.unmount(); };
  const onPhone = async () => JSON.stringify(await AsyncStorage.multiGet(await AsyncStorage.getAllKeys()));

  test('they show while loading, marked as older, and nothing can be approved yet', async () => {
    serveToday({ changes: [change('a')] });
    await stored();
    jest.setSystemTime(Date.now() + 2 * HOUR);
    serve({ 'GET /api/today': () => new Promise(() => {}), 'GET /api/changes': () => new Promise(() => {}) });
    await signedInPass();
    await open();
    expect(await text('$1,132')).toBeOnTheScreen();
    expect(ads().getByText('Updated 2 hours ago')).toBeOnTheScreen();
    expect(ads().queryByText(/No problems found|Last checked/)).toBeNull();
    noButton(/Approve/);
    expect(await onPhone()).not.toContain('Pause the ad');
  });

  test('E19: they stay, with the reason, when the new ones couldn’t be read', async () => {
    serveToday();
    await stored();
    serveToday({ today: { totals: [], missing: ['Meta'], checkedAt: null, problem: LATE } });
    await open();
    expect(await text(LATE)).toBeOnTheScreen();
    expect(ads().getByText('$1,132')).toBeOnTheScreen();
    expect(ads().queryByText(/No problems found/)).toBeNull();
  });

  test('they’re gone after signing out, also when new ones were on their way', async () => {
    const late = held();
    serveToday();
    await stored();
    expect(await onPhone()).toContain('1132');
    serve({ 'GET /api/today': late.answer });
    await open();
    await text('$1,132');
    await act(() => router.navigate('/account'));
    await userEvent.press(button('Sign out'));
    await at('/welcome');
    await late.give(todayAnswer());
    await pass(100);
    expect(await onPhone()).not.toContain('1132');
  });

  test('they aren’t kept when someone signs out just as they come in', async () => {
    const cancel = QueryClient.prototype.cancelQueries;
    const kept = jest.spyOn(QueryClient.prototype, 'setQueryData');
    const during = jest.spyOn(QueryClient.prototype, 'cancelQueries').mockImplementation(async function (this: QueryClient, ...how) {
      await cancel.apply(this, how);
      setPass('pms_someone-else');
    });
    try {
      serveToday();
      await open();
      await waitFor(() => expect(during).toHaveBeenCalled());
      await pass(100);
      expect(kept.mock.calls.filter(([key]) => key[0] === 'numbers')).toEqual([]);
    } finally {
      during.mockRestore();
      kept.mockRestore();
    }
  });

  test('someone else never sees them', async () => {
    serveToday();
    await stored();
    await AsyncStorage.setItem('owner', 'sam@shop.example');
    serve({ 'GET /api/today': () => new Promise(() => {}) });
    await open();
    await pass(100);
    expect(ads().queryByText('$1,132')).toBeNull();
  });
});
// The next start of the app: nothing of the last one is left in memory.
const signedInPass = async () => setPass(null);

const CHECKING = 'No answer came back, so we’re checking if it was sent.';
describe('approving', () => {
  const approve = (name = 'Old banner') => screen.findByRole('button', { name: `Approve: pause the ad ${name}` });

  test('an approval that hangs counts as a lost answer, and is never sent again', async () => {
    const server = serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': () => new Promise(() => {}) });
    await open();
    await userEvent.press(await screen.findByRole('button', { name: 'Approve: pause the ad Old banner' }));
    await pass(59_000);
    expect(ads().getByText('Being sent')).toBeOnTheScreen();
    await pass(1_500);
    expect(ads().getByText(CHECKING)).toBeOnTheScreen();
    expect(ads().queryByText('Didn’t work')).toBeNull();
    await pass(30_000);
    expect(server.to('POST /api/ads/approve')).toHaveLength(1);
  });

  test('approve sends that change once, also with a double tap', async () => {
    const reply = held();
    const server = serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': reply.answer });
    await open();
    const yes = await approve();
    await tapAtOnce(yes, yes);
    expect(ads().getByText('Being sent')).toBeOnTheScreen();
    noButton(/Approve|No:/);
    await reply.give(ended('Old banner', 'done'));
    expect(await text(/^Done/)).toBeOnTheScreen();
    expect(server.sent()).toEqual([['Old banner']]);
    expect(Haptics.impactAsync).toHaveBeenCalledTimes(1);
  });

  test('a double tap with a lost answer is sent once too', async () => {
    const server = serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': noSignal });
    await open();
    const yes = await approve();
    await tapAtOnce(yes, yes);
    await pass(10_000);
    expect(ads().getByText(CHECKING)).toBeOnTheScreen();
    expect(server.sent()).toHaveLength(1);
  });

  test('two cards for one change send it once, and both show what happened', async () => {
    setPass('pms_a');
    const reply = held();
    const one = change('Old banner');
    const server = serveToday({ changes: [one] }, { 'POST /api/ads/approve': reply.answer });
    const onDone = jest.fn();
    const Cards = () => { useChanges(); return <View><ChangeCard change={one} onDone={onDone} /><ChangeCard change={one} /></View>; };
    await renderRouter({ index: () => <QueryClientProvider client={new QueryClient()}><Cards /></QueryClientProvider> });
    const both = await screen.findAllByRole('button', { name: /^Approve/ });
    await tapAtOnce(...both);
    expect(ads().getAllByText('Being sent')).toHaveLength(2);
    await reply.give(ended('Old banner', 'done'));
    expect(ads().getAllByText(/^Done/)).toHaveLength(2);
    expect(server.sent()).toHaveLength(1);
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(onDone).toHaveBeenCalledWith(expect.objectContaining({ id: 'Old banner', status: 'done' }));
  });

  test('no says no, once', async () => {
    const server = serveToday({ changes: [change('Old banner')] });
    await open();
    await userEvent.press(await screen.findByRole('button', { name: 'No: pause the ad Old banner' }));
    expect(await text('You said no')).toBeOnTheScreen();
    expect(server.to('POST /api/ads/drop').map((a) => a.body)).toEqual([{ ids: ['Old banner'] }]);
    expect(server.sent()).toEqual([]);
    expect(Haptics.impactAsync).not.toHaveBeenCalled();
    await becomes('active');
    expect(say.mock.calls).toEqual([['You said no: pause the ad Old banner']]);
  });

  test.each([['no signal', noSignal], ['a mistake at the server', { status: 500, body: { problem: 'Something broke on our side. Try again.' } }], ['an answer that makes no sense', { body: {} }]])(
    'E27: a lost answer is checked, not guessed, with %s', async (_, answer) => {
      const server = serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': answer });
      await open();
      await userEvent.press(await approve());
      expect(await text(CHECKING)).toBeOnTheScreen();
      noButton(/Approve|No:|Try again/);
      const before = server.looks();
      await pass(2_500);
      expect(server.looks()).toBe(before);
      await pass(600);
      expect(server.looks()).toBe(before + 1);
      // The server may still be busy with it, so this says nothing yet.
      expect(ads().getByText(CHECKING)).toBeOnTheScreen();
      server.set('Old banner', { status: 'sending' });
      await pass(3_000);
      expect(ads().getByText('Being sent')).toBeOnTheScreen();
      server.set('Old banner', { status: 'failed', problem: 'The card was declined.' });
      await pass(3_000);
      expect(ads().getByText('Didn’t work')).toBeOnTheScreen();
      expect(ads().getByText('The card was declined.')).toBeOnTheScreen();
      expect(say.mock.calls).toEqual([['Didn’t work: pause the ad Old banner. The card was declined.']]);
      const after = server.looks();
      await pass(30_000);
      expect(server.looks()).toBe(after);
      expect(server.sent()).toHaveLength(1);
    });

  test('without a signal it goes on looking, and looks at once when it’s back', async () => {
    let on = true;
    const server = serveToday({ changes: [change('Old banner')] }, { 'GET /api/changes': () => (on ? { body: { changes: server.now.changes } } : noSignal()), 'POST /api/ads/approve': () => { on = false; return noSignal(); } });
    await open();
    await userEvent.press(await approve());
    await pass(5 * 60_000);
    expect(ads().getByText(CHECKING)).toBeOnTheScreen();
    on = true;
    server.set('Old banner', { status: 'done' });
    await act(async () => signal(true));
    expect(await text(/^Done/)).toBeOnTheScreen();
    expect(server.sent()).toHaveLength(1);
    expect(Haptics.impactAsync).toHaveBeenCalledTimes(1);
  });

  test('one that still waits a minute after a lost answer can be tried again, by hand only', async () => {
    let lost = true;
    const server = serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': () => (lost ? noSignal() : { body: ended('Old banner', 'done') }) });
    await open();
    await userEvent.press(await approve());
    await pass(56_000);
    expect(ads().getByText(CHECKING)).toBeOnTheScreen();
    await pass(5_000);
    expect(ads().getByText('No answer came back, and it’s still waiting for your yes.')).toBeOnTheScreen();
    await pass(60_000);
    expect(server.sent()).toHaveLength(1);
    lost = false;
    await userEvent.press(button('Try again: pause the ad Old banner'));
    expect(await text(/^Done/)).toBeOnTheScreen();
    expect(server.sent()).toHaveLength(2);
  });

  const CHANGED = 'This changed on the ad platform since it was suggested. Look again, then approve it.';
  test('after a lost answer the server’s own reason shows at once, and stays', async () => {
    const server = serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': () => { server.set('Old banner', { problem: CHANGED }); return noSignal(); } });
    await open();
    await userEvent.press(await approve());
    await pass(3_100);
    expect(ads().getByText(CHANGED)).toBeOnTheScreen();
    expect(button('Try again: pause the ad Old banner')).toBeOnTheScreen();
    await pass(70_000);
    expect(ads().getByText(CHANGED)).toBeOnTheScreen();
    expect(say.mock.calls).toEqual([[CHANGED]]);
    expect(server.sent()).toHaveLength(1);
  });

  test('a no whose answer got lost says what we’re checking', async () => {
    serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/drop': noSignal });
    await open();
    await userEvent.press(await screen.findByRole('button', { name: /^No: / }));
    expect(await text('No answer came back, so we’re checking if your no came through.')).toBeOnTheScreen();
  });

  test('a reason from before a lost answer says nothing about it, but is never replaced', async () => {
    serveToday({ changes: [change('Old banner', undefined, { problem: CHANGED })] }, { 'POST /api/ads/approve': noSignal });
    await open();
    await userEvent.press(await screen.findByRole('button', { name: /^Try again/ }));
    await pass(10_000);
    expect(ads().getByText(CHECKING)).toBeOnTheScreen();
    await pass(51_000);
    expect(ads().getByText(CHANGED)).toBeOnTheScreen();
    expect(ads().queryByText(/No answer came back/)).toBeNull();
  });

  test('an older reason in the list isn’t the answer to a later try', async () => {
    const limit = 'That could spend $60.00 a day in Hot sauce, and your limit is $50.00.';
    const server = serveToday({ changes: [change('Old banner', undefined, { problem: CHANGED })] }, { 'POST /api/ads/approve': () => (server.sent().length > 1 ? noSignal() : { body: ended('Old banner', 'waiting', limit) }) });
    await open();
    await userEvent.press(await screen.findByRole('button', { name: /^Try again/ }));
    await text(limit);
    await userEvent.press(button(/^Try again/));
    await pass(10_000);
    expect(ads().getByText(CHECKING)).toBeOnTheScreen();
  });

  const late = { ids: ['a', 'b'] };
  const tapBoth = async (answer: Answer) => {
    const server = serveToday({ changes: late.ids.map((id) => change(id)) }, { 'POST /api/ads/approve': answer });
    await open();
    for (const id of late.ids) await userEvent.press(await approve(id));
    return server;
  };
  test('one that waits its turn isn’t sent after leaving the app', async () => {
    const reply = held();
    const server = await tapBoth(reply.answer);
    expect(ads().getByText('Waiting its turn')).toBeOnTheScreen();
    await becomes('background');
    expect(ads().queryByText('Waiting its turn')).toBeNull();
    await pass(60_000);
    await becomes('active');
    await reply.give(ended('a', 'done'));
    await pass(1_000);
    expect(server.sent()).toEqual([['a']]);
    expect(button('Approve: pause the ad b')).toBeOnTheScreen();
  });

  test('one that waits its turn isn’t sent after a lost answer', async () => {
    const reply = held();
    const server = await tapBoth(reply.answer);
    await reply.give({}, 500);
    await pass(1_000);
    expect(server.sent()).toEqual([['a']]);
    expect(button('Approve: pause the ad b')).toBeOnTheScreen();
    await userEvent.press(button('Approve: pause the ad b'));
    expect(server.sent()).toEqual([['a'], ['b']]);
  });

  test('one that waits its turn is still sent after going to another tab, but not after signing out', async () => {
    const reply = held();
    const server = await tapBoth(reply.answer);
    await act(() => router.navigate('/account'));
    await reply.give(ended('a', 'done'));
    expect(server.sent()).toEqual([['a'], ['b']]);
    await screen.unmount();
    await signedInPhone();
    const next = await tapBoth(reply.answer);
    await act(async () => setPass('pms_someone-else'));
    await reply.give(ended('b', 'done'));
    await reply.give(ended('a', 'done'));
    await pass(1_000);
    expect(next.sent()).toEqual([['a']]);
  });

  test.each<Change['status']>(['sending', 'waiting'])('a late answer “%s” doesn’t undo what’s over, and nothing is read out twice', async (status) => {
    const reply = held();
    const server = serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': reply.answer });
    await open();
    await userEvent.press(await approve());
    server.set('Old banner', { status: 'done' });
    await pass(3_100);
    expect(ads().getByText(/^Done/)).toBeOnTheScreen();
    await reply.give(ended('Old banner', status));
    expect(ads().getByText(/^Done/)).toBeOnTheScreen();
    await becomes('active');
    expect(say.mock.calls).toEqual([['Done: pause the ad Old banner']]);
    expect(Haptics.impactAsync).toHaveBeenCalledTimes(1);
  });

  test('one that’s over and turns out differently shows that, but isn’t read out twice', async () => {
    const server = serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': { body: ended('Old banner', 'unknown') } });
    await open();
    await userEvent.press(await approve());
    await text('Not sure it worked');
    server.set('Old banner', { status: 'failed' });
    await becomes('active');
    expect(await text('Didn’t work')).toBeOnTheScreen();
    expect(say.mock.calls).toEqual([['Not sure it worked: pause the ad Old banner. Check it on Meta.']]);
  });

  test('a card the server didn’t list, such as from a saved chat, can’t be answered', async () => {
    setPass('pms_a');
    const server = serveToday();
    const spending = change('a', 'Meta: Switch on the ad “Taco”');
    const Card = () => { useChanges(); return <ChangeCard change={spending} />; };
    await renderRouter({ index: () => <QueryClientProvider client={new QueryClient()}><Card /></QueryClientProvider> });
    await waitFor(() => expect(server.looks()).toBe(1));
    await pass(100);
    expect(ads().getByText('This can spend money.')).toBeOnTheScreen();
    noButton(/Approve|No:/);
  });

  test('numbers asked for before the app went away are asked for again', async () => {
    const old = held();
    let isFirst = true;
    const server = serveToday({}, { 'GET /api/today': () => { const was = isFirst; isFirst = false; return was ? old.answer() : { body: todayAnswer() }; } });
    await open();
    await becomes('background');
    await becomes('active');
    await old.give(todayAnswer({ totals: [{ currency: 'USD', spend: 7, results: 1 }] }));
    expect(await text('$1,132')).toBeOnTheScreen();
    expect(ads().queryByText('$7')).toBeNull();
    expect(server.to('GET /api/today')).toHaveLength(2);
  });

  test('after coming back nothing can be answered until the server listed it again, also not by a list from before', async () => {
    const list = held();
    let isSlow = false;
    const server = serveToday({ changes: [change('a')] }, { 'GET /api/changes': () => (isSlow ? list.answer() : { body: { changes: [change('a')] } }) });
    await open();
    await approve('a');
    isSlow = true;
    await becomes('active');
    await becomes('background');
    expect(ads().getByText('Pause the ad “a”')).toBeOnTheScreen();
    noButton(/Approve|No:/);
    await list.give({ changes: [change('a')] });
    noButton(/Approve|No:/);
    isSlow = false;
    await becomes('active');
    await userEvent.press(await approve('a'));
    expect(server.sent()).toEqual([['a']]);
  });

  test.each([['answers', 200], ['fails', 500]])('a list asked for before leaving that %s after coming back is asked for again', async (_, status) => {
    const list = held();
    const server = serveToday({}, { 'GET /api/changes': list.answer });
    await open();
    await text('$1,132');
    await becomes('background');
    await becomes('active');
    await list.give(status === 200 ? { changes: [change('a')] } : { problem: 'Something broke on our side. Try again.' }, status);
    noButton(/Approve|No:|Try again/);
    expect(server.looks()).toBe(2);
    await list.give({ changes: [change('a')] });
    await userEvent.press(await approve('a'));
    expect(server.sent()).toEqual([['a']]);
  });

  test('a list read while the app was away doesn’t count after coming back', async () => {
    const reply = held();
    const list = held();
    let isSlow = false;
    const server = serveToday({ changes: [change('a'), change('b')] }, { 'POST /api/ads/approve': reply.answer, 'GET /api/changes': () => (isSlow ? list.answer() : { body: { changes: server.now.changes } }) });
    await open();
    await userEvent.press(await approve('a'));
    await becomes('background');
    const before = server.looks();
    await pass(10_000);
    expect(server.looks()).toBeGreaterThan(before);
    isSlow = true;
    await becomes('active');
    noButton(/Approve: /);
    await list.give({ changes: server.now.changes });
    expect(await approve('b')).toBeOnTheScreen();
  });

  test('an answer that comes between asking for the list and getting it leaves the buttons', async () => {
    const reply = held();
    const list = held();
    let isSlow = false;
    const server = serveToday({ changes: [change('a')] }, { 'POST /api/ads/approve': reply.answer, 'GET /api/changes': () => (isSlow ? list.answer() : { body: { changes: server.now.changes } }) });
    await open();
    await userEvent.press(await approve('a'));
    isSlow = true;
    await becomes('background');
    await becomes('active');
    await reply.give(ended('a', 'waiting', CHANGED));
    await list.give({ changes: [change('a')] });
    expect(button('Try again: pause the ad a')).toBeOnTheScreen();
    expect(ads().getByText(CHANGED)).toBeOnTheScreen();
  });

  test('a reason only the app remembers isn’t shown as the answer to a lost second try', async () => {
    const limit = 'That could spend $60.00 a day in Hot sauce, and your limit is $50.00.';
    const server = serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': () => (server.sent().length > 1 ? noSignal() : { body: ended('Old banner', 'waiting', limit) }) });
    await open();
    await userEvent.press(await approve());
    await text(limit);
    say.mockClear();
    await userEvent.press(button(/^Try again/));
    await pass(61_000);
    expect(ads().getByText(/^No answer came back/)).toBeOnTheScreen();
    expect(ads().queryByText(limit)).toBeNull();
    expect(say.mock.calls).toEqual([['No answer came back, and it’s still waiting for your yes.']]);
  });

  test('the server’s own word on what can spend counts', async () => {
    serveToday({ changes: [change('a', undefined, { costs: true }), change('b', 'Meta: Switch on the ad “b”', { costs: false })] });
    await open();
    await approve('a');
    expect(within(cards()[0]).getByText('This can spend money.')).toBeOnTheScreen();
    expect(within(cards()[1]).queryByText('This can spend money.')).toBeNull();
  });

  test('a list from before the answer doesn’t undo it', async () => {
    const list = held();
    let slow = false;
    const server = serveToday({ changes: [change('Old banner')] }, { 'GET /api/changes': () => (slow ? list.answer() : { body: { changes: server.now.changes } }) });
    await open();
    await approve();
    slow = true;
    await becomes('active');
    await userEvent.press(await approve());
    expect(await text(/^Done/)).toBeOnTheScreen();
    await list.give({ changes: [change('Old banner')] });
    expect(ads().getByText(/^Done/)).toBeOnTheScreen();
    noButton(/Approve/);
  });

  test('one that’s being sent from somewhere else is followed every 3 seconds', async () => {
    const server = serveToday({ changes: [change('a', undefined, { status: 'sending' })] });
    await open();
    expect(await text('Being sent')).toBeOnTheScreen();
    server.set('a', { status: 'done' });
    await pass(3_100);
    expect(ads().getByText(/^Done/)).toBeOnTheScreen();
    expect(Haptics.impactAsync).not.toHaveBeenCalled();
  });

  test('one from somewhere else that turns out not to have worked is read out once', async () => {
    const server = serveToday({ changes: [change('a', undefined, { status: 'sending' })] });
    await open();
    await text('Being sent');
    server.set('a', { status: 'failed', problem: 'The card was declined.' });
    await pass(3_100);
    await becomes('active');
    expect(say.mock.calls).toEqual([['Didn’t work: pause the ad a. The card was declined.']]);
  });

  test.each<[Change['status'], string | RegExp, string | null, string]>([
    ['done', /^Done/, 'It was sent and is still being set up.', 'It was sent and is still being set up.'],
    ['failed', 'Didn’t work', 'The card was declined.', 'The card was declined.'],
    ['dropped', 'You said no', null, 'You said no'],
    ['unknown', 'Not sure it worked', null, 'Check it on Meta.'],
    ['sending', 'Being sent', null, 'Being sent'],
    ['old', 'Too old to send', null, 'Too old to send'],
  ])('each status has its words: %s (E29, E33)', async (status, words, problem, under) => {
    // It was already over at the server, for example on the website.
    const server = serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': { body: ended('Old banner', status, problem) } });
    await open();
    await userEvent.press(await approve());
    expect(await text(words)).toBeOnTheScreen();
    expect(ads().getByText(under)).toBeOnTheScreen();
    noButton(/^(Approve|No|Try again):/);
    expect(Boolean(ads().queryByRole('button', { name: /^Ask in chat/ }))).toBe(['failed', 'old'].includes(status));
    expect(server.sent()).toHaveLength(1);
  });

  test('one that didn’t work can be asked about in chat', async () => {
    serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': { body: ended('Old banner', 'failed', 'The card was declined.') } });
    await open();
    await userEvent.press(await approve());
    await userEvent.press(await screen.findByRole('button', { name: 'Ask in chat: pause the ad Old banner' }));
    await at('/chat');
    expect(ads().getByDisplayValue('This change didn’t work: Meta: Pause the ad “Old banner”. The card was declined. What can I do?')).toBeOnTheScreen();
  });

  test('E30, E35: one that changed on the platform says why, and stays waiting', async () => {
    const problem = 'This changed on the ad platform since it was suggested. Look again, then approve it.';
    const server = serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': () => { server.set('Old banner', { problem }); return { body: { changes: server.now.changes } }; } });
    await open();
    await userEvent.press(await approve());
    expect(await text(problem)).toBeOnTheScreen();
    expect(button('Try again: pause the ad Old banner')).toBeOnTheScreen();
    expect(button('No: pause the ad Old banner')).toBeOnTheScreen();
    expect(say.mock.calls).toEqual([[problem]]);
  });

  test('E31: past the daily limit there’s a way to it, and the reason stays after a new look', async () => {
    const problem = 'That could spend $60.00 a day in Hot sauce, and your limit is $50.00. You can change the limit at https://punchymango.com/ads.';
    serveToday({ changes: [change('Old banner')] }, { 'POST /api/ads/approve': { body: ended('Old banner', 'waiting', problem) } });
    await open();
    await userEvent.press(await approve());
    const words = 'That could spend $60.00 a day in Hot sauce, and your limit is $50.00.';
    expect(await text(words)).toBeOnTheScreen();
    expect(ads().queryByText(/https/)).toBeNull();
    await becomes('active');
    expect(ads().getByText(words)).toBeOnTheScreen();
    await userEvent.press(button('Change the daily limit'));
    await at('/limit');
    await act(() => router.back());
    await at('/ads');
  });

  test('E17: with the last login gone the card stays, and says to connect again', async () => {
    serveToday({ today: { totals: [] }, ads: adsAnswer(), changes: [change('Old banner')] }, { 'POST /api/ads/approve': { body: ended('Old banner', 'waiting', 'No connected ad account has that id. List the ad accounts first.') } });
    await open();
    await userEvent.press(await approve());
    expect(await text('That ad account isn’t connected any more. Connect it again.')).toBeOnTheScreen();
    expect(ads().getAllByRole('button', { name: 'Connect' })).toHaveLength(2);
  });

  test('E35: two taps are sent in the order they were tapped, one after the other', async () => {
    const reply = held();
    const server = serveToday({ changes: [change('a'), change('b')] }, { 'POST /api/ads/approve': reply.answer });
    await open();
    await userEvent.press(await approve('b'));
    await userEvent.press(await approve('a'));
    expect(server.sent()).toEqual([['b']]);
    expect(ads().getByText('Waiting its turn')).toBeOnTheScreen();
    await reply.give(ended('b', 'done'));
    expect(server.sent()).toEqual([['b'], ['a']]);
  });

  test('a change that can spend says so', async () => {
    serveToday({ changes: [change('a', 'Meta: Switch on the campaign “Taco night”'), change('b')] });
    await open();
    await approve('b');
    expect(ads().getAllByText('This can spend money.')).toHaveLength(1);
    expect(within(cards()[0]).getByText('This can spend money.')).toBeOnTheScreen();
  });

  test('E34: a long change can be read in full', async () => {
    const long = `Make the campaign “Mango”, paused. ${'word '.repeat(600)}the end`;
    serveToday({ changes: [change('a', `Meta: ${long}`), change('b')] });
    await open();
    const words = await text(long);
    expect(words.props.numberOfLines).toBe(6);
    expect(ads().getByText('Pause the ad “b”').props.numberOfLines).toBeUndefined();
    await userEvent.press(button(/^Show all/));
    expect(ads().getByText(long).props.numberOfLines).toBeUndefined();
  });

  test('VoiceOver reads a card as one thing, then its buttons', async () => {
    serveToday({ changes: [change('a', 'Meta: Switch on the ad “Taco”')] });
    await open();
    expect(await screen.findByLabelText('Meta. Switch on the ad “Taco”. This can spend money.')).toBeOnTheScreen();
    expect(ads().getByTestId('logo-metaads', { includeHiddenElements: true })).toBeOnTheScreen();
  });

  test('what happened is read out once', async () => {
    serveToday({ changes: [change('Old banner')] });
    await open();
    await userEvent.press(await approve());
    await text(/^Done/);
    await becomes('active');
    expect(say.mock.calls).toEqual([['Done: pause the ad Old banner']]);
  });

  test('at the largest text sizes the two buttons stack', async () => {
    serveToday({ changes: [change('a')] });
    const direction = () => StyleSheet.flatten(ads().getByTestId('choices').props.style).flexDirection;
    await open();
    await approve('a');
    expect(direction()).toBe('row');
    await screen.unmount();
    sizes(3.1);
    await open();
    await approve('a');
    expect(direction()).toBe('column');
  });
});

describe('approve all', () => {
  const three = () => [change('a'), change('b'), change('c')];
  const all = async (n = 3) => userEvent.press(await screen.findByRole('button', { name: `Approve all ${n}` }));

  test('approving several asks once more, then sends one request for each, in order', async () => {
    const reply = held();
    const asked = asks();
    const server = serveToday({ changes: three() }, { 'POST /api/ads/approve': reply.answer });
    await open();
    await all();
    expect(asked.mock.lastCall![0]).toBe('Approve 3 changes?');
    expect(server.sent()).toEqual([]);
    await sayYes(asked);
    for (const id of ['a', 'b', 'c']) {
      expect(server.sent().at(-1)).toEqual([id]);
      await reply.give(ended(id, 'done'));
    }
    expect(server.sent()).toHaveLength(3);
    expect(ads().getAllByText(/^Done/)).toHaveLength(3);
  });

  test('one that came in after the question isn’t sent, and ones that need another look don’t count', async () => {
    const asked = asks();
    const server = serveToday({ changes: [...three(), change('d', undefined, { problem: 'Look again, then approve it.' })] });
    await open();
    await all();
    server.now.changes = [change('new'), ...server.now.changes];
    await becomes('active');
    await sayYes(asked);
    await waitFor(() => expect(ads().getAllByText(/^Done/)).toHaveLength(3));
    expect(server.sent()).toEqual([['a'], ['b'], ['c']]);
  });

  test('it says when some can spend, and one change has no such button', async () => {
    const asked = asks();
    const server = serveToday({ changes: [change('a'), change('b', 'Meta: Switch on the ad “Taco”')] });
    await open();
    await all(2);
    expect(asked.mock.lastCall![1]).toBe('1 of them can spend money.');
    server.set('a', { status: 'done' });
    await becomes('active');
    await text(/^Done/);
    noButton(/Approve all/);
  });

  const NOT_ALL = 'Not all of them were sent. The rest still wait for your yes.';
  const leaving: [string, () => Promise<unknown>][] = [['going to another tab', () => act(() => router.navigate('/'))], ['leaving the app', () => becomes('background')]];
  test.each(leaving)('E32: %s stops those not sent yet', async (_, go) => {
    const reply = held();
    const asked = asks();
    const server = serveToday({ changes: three() }, { 'POST /api/ads/approve': reply.answer });
    await open();
    await all();
    await sayYes(asked);
    await go();
    await reply.give(ended('a', 'done'));
    await pass(1_000);
    expect(server.sent()).toEqual([['a']]);
    await act(() => router.navigate('/ads'));
    await becomes('active');
    expect(await text(NOT_ALL)).toBeOnTheScreen();
    expect(button('Approve: pause the ad b')).toBeOnTheScreen();
  });

  test('a lost answer stops the rest, and says so once', async () => {
    const asked = asks();
    const server = serveToday({ changes: three() }, { 'POST /api/ads/approve': noSignal });
    await open();
    await all();
    await sayYes(asked);
    expect(await text(NOT_ALL)).toBeOnTheScreen();
    expect(ads().getAllByText(CHECKING)).toHaveLength(1);
    await pass(10_000);
    expect(server.sent()).toEqual([['a']]);
    expect(say.mock.calls).toEqual([[NOT_ALL]]);
  });

  test('that goes away when nothing waits any more, and so does the heading', async () => {
    const asked = asks();
    const server = serveToday({ changes: three() }, { 'POST /api/ads/approve': noSignal });
    await open();
    await all();
    await sayYes(asked);
    await text(NOT_ALL);
    ['a', 'b', 'c'].forEach((id) => server.set(id, { status: 'done' }));
    await pass(3_100);
    expect(ads().getAllByText(/^Done/)).toHaveLength(3);
    expect(ads().queryByText(NOT_ALL)).toBeNull();
    expect(ads().queryByText('Needs your yes')).toBeNull();
    server.now.changes = [change('new'), ...server.now.changes];
    await becomes('active');
    expect(await text('Needs your yes')).toBeOnTheScreen();
    expect(ads().getByLabelText('Needs your yes, 1')).toBeOnTheScreen();
    expect(ads().queryByText(NOT_ALL)).toBeNull();
  });

  test('a yes to a question from before leaving the app, with no new list yet, sends nothing and says so', async () => {
    const asked = asks();
    let isSlow = false;
    const server = serveToday({ changes: three() }, { 'GET /api/changes': () => (isSlow ? new Promise(() => {}) : { body: { changes: three() } }) });
    await open();
    await all();
    isSlow = true;
    await becomes('background');
    await becomes('active');
    await sayYes(asked);
    expect(await text(NOT_ALL)).toBeOnTheScreen();
    expect(server.sent()).toEqual([]);
  });

  test('signing out stops it, and drops everything for the next person', async () => {
    const reply = held();
    const asked = asks();
    const server = serveToday({ changes: three() }, { 'POST /api/ads/approve': reply.answer });
    await open();
    await all();
    await sayYes(asked);
    await act(() => router.navigate('/account'));
    await userEvent.press(button('Sign out'));
    await at('/welcome');
    const looks = server.looks();
    await act(async () => setPass('pms_someone-else'));
    await reply.give(ended('a', 'done'));
    await pass(10_000);
    expect(server.sent()).toEqual([['a']]);
    expect(server.looks()).toBe(looks);
    expect(Haptics.impactAsync).not.toHaveBeenCalled();
    expect(say).not.toHaveBeenCalled();
  });

  test('someone else coming in stops it, also without leaving the screen', async () => {
    const reply = held();
    const asked = asks();
    const server = serveToday({ changes: three() }, { 'POST /api/ads/approve': reply.answer });
    await open();
    await all();
    await sayYes(asked);
    await act(async () => setPass('pms_someone-else'));
    expect(ads().queryByText('Being sent')).toBeNull();
    await reply.give(ended('a', 'done'));
    await pass(1_000);
    expect(server.sent()).toEqual([['a']]);
    expect(ads().queryByText(/^Done/)).toBeNull();
    expect(Haptics.impactAsync).not.toHaveBeenCalled();
  });

  test('a question that’s still open after signing out sends nothing', async () => {
    const asked = asks();
    const server = serveToday({ changes: three() });
    await open();
    await all();
    await act(async () => setPass('pms_someone-else'));
    await sayYes(asked);
    await pass(1_000);
    expect(server.sent()).toEqual([]);
  });
});

describe('a problem that appears by itself is read out once', () => {
  test('a first load that fails, and each “Try again” that fails', async () => {
    serveToday({}, { 'GET /api/today': noSignal, 'GET /api/changes': noSignal, 'GET /api/ads': noSignal });
    await open();
    await onAds(OFFLINE);
    await pass(1_000);
    expect(say.mock.calls).toEqual([[OFFLINE]]);
    await userEvent.press(ads().getByRole('button', { name: 'Try again' }));
    await pass(1_000);
    expect(say.mock.calls).toEqual([[OFFLINE], [OFFLINE]]);
    await becomes('active');
    expect(say).toHaveBeenCalledTimes(2);
  });

  test('numbers that couldn’t be read, also later', async () => {
    const server = serveToday();
    await open();
    await text('$1,132');
    expect(say).not.toHaveBeenCalled();
    server.now.today = todayAnswer({ totals: [], checkedAt: null, problem: LATE });
    await becomes('active');
    await text(LATE);
    await becomes('active');
    expect(say.mock.calls).toEqual([[LATE]]);
    server.now.today = todayAnswer();
    await becomes('active');
    server.now.today = todayAnswer({ totals: [], checkedAt: null, problem: LATE });
    await becomes('active');
    expect(say).toHaveBeenCalledTimes(2);
  });

  test('not when someone is on another tab, and not when the pass ended', async () => {
    const late = held();
    serveToday({}, { 'GET /api/today': late.answer });
    await open();
    await act(() => router.navigate('/account'));
    await late.give({ problem: 'Something broke on our side. Try again.' }, 500);
    await pass(100);
    expect(say).not.toHaveBeenCalled();
    const over = { status: 401, body: { problem: 'Sign in first.' } };
    serveToday({}, { 'GET /api/today': over, 'GET /api/changes': over, 'GET /api/ads': over });
    await act(() => router.navigate('/ads'));
    await at('/welcome');
    expect(say.mock.calls.flat()).not.toContain('Sign in first.');
  });
});

test('what’s connected is read once when the app comes back, also with Connect open', async () => {
  const server = serveToday();
  await open();
  await text('$1,132');
  await act(() => router.push('/connect'));
  await at('/connect');
  await pass(100);
  const before = server.to('GET /api/ads').length;
  await becomes('active');
  expect(server.to('GET /api/ads')).toHaveLength(before + 1);
});

test('what’s connected is asked for again when the first answer is from before leaving', async () => {
  const late = held();
  const server = serveToday({ today: { totals: [] } }, { 'GET /api/ads': late.answer });
  await open();
  await waitFor(() => expect(server.to('GET /api/ads')).toHaveLength(1));
  await becomes('background');
  await becomes('active');
  expect(server.to('GET /api/ads')).toHaveLength(1);
  await late.give(adsAnswer());
  expect(ads().queryByText(/^Connect your ads/)).toBeNull();
  await late.give(withMeta);
  expect(await text('No campaigns here yet.')).toBeOnTheScreen();
  expect(server.to('GET /api/ads')).toHaveLength(2);
});

test('everything is read again when the app comes back and when pulled down, which also clears what’s over', async () => {
  const server = serveToday({ changes: [change('a')] });
  await open();
  await userEvent.press(await screen.findByRole('button', { name: /^Approve/ }));
  await text(/^Done/);
  const count = () => ['GET /api/today', 'GET /api/changes', 'GET /api/ads'].map((what) => server.to(what).length);
  const before = count();
  await becomes('active');
  expect(count()).toEqual(before.map((n) => n + 1));
  expect(ads().getByText(/^Done/)).toBeOnTheScreen();
  const again = count();
  await act(async () => screen.getAllByTestId('screen').find(({ props }) => props.refreshControl)!.props.refreshControl.props.onRefresh());
  count().forEach((n, i) => expect(n).toBeGreaterThan(again[i]));
  expect(ads().queryByText(/^Done/)).toBeNull();
});
