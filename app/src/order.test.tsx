import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { act, renderRouter, screen } from 'expo-router/testing-library';
import { AppState, View } from 'react-native';

import { change, newPhone, noSignal, serve, tapAtOnce } from '../test/phone';
import { setPass } from './api';
import { useAnswer, useChanges } from './changes';
import type { Change } from './types';
import { Button } from './ui/Button';
import { ChangeCard } from './ui/ChangeCard';

jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(async () => {}), notificationAsync: jest.fn(async () => {}), ImpactFeedbackStyle: { Light: 'light' }, NotificationFeedbackType: { Error: 'error' } }));

// What can happen around an approval, in any order. The rules below hold after every step.
const RUNS = 60;
const STEPS = 40;
const WHY = 'This changed on the ad platform since it was suggested. Look again, then approve it.';
const always = [...jest.mocked(AppState.addEventListener).mock.calls];

/** The same numbers for the same seed, so a run that fails can be run again. */
const dice = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Reads the list the way every screen with cards does. */
function Cards() {
  const { list: { refetch }, changes, ready } = useChanges();
  const { approve } = useAnswer();
  useEffect(() => {
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') refetch({ cancelRefetch: false }); });
    return () => back.remove();
  }, [refetch]);
  return (
    <View>
      {ready.length > 1 && <Button title="Approve all" onPress={() => { approve(ready.map(({ id }) => id)); }} />}
      {changes.map((one) => <ChangeCard key={one.id} change={one} />)}
    </View>
  );
}
let signOut = () => {};
function Someone() {
  const [n, setN] = useState(0);
  const [client, setClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));
  useEffect(() => { signOut = () => { setPass(`pms_${n + 1}`); setClient(new QueryClient({ defaultOptions: { queries: { retry: false } } })); setN(n + 1); }; }, [n]);
  return <QueryClientProvider key={n} client={client}><Cards /></QueryClientProvider>;
}

beforeEach(async () => { jest.useFakeTimers(); jest.mocked(AppState.addEventListener).mockClear(); await newPhone(); });
// The next run starts in the app again.
afterEach(() => { always.forEach(([, heard]) => heard('active')); jest.useRealTimers(); });

test.each(Array.from({ length: RUNS }, (_, i) => i + 1))('run %d', async (seed) => {
  const roll = dice(seed);
  const pick = <T,>(from: T[]) => from[Math.floor(roll() * from.length)]!;
  let time = 0;
  let person = 0;
  // The last time someone left, came back or signed out.
  let since = 0;
  let isAway = false;
  let names = 0;
  let server: Change[] = [];
  const more = () => { while (server.filter(({ status }) => status === 'waiting').length < 2) server.unshift(change(`n${++names}`)); };
  more();
  type How = 'approve' | 'drop';
  type Open = { at: number; left: number; counted: number; how?: How; person: number; ids: string[]; give: (said: object) => void; lose: () => void };
  const lists: Open[] = [];
  const posts: Open[] = [];
  // The newest list that counts, with what waited in it, and whether one that would count got lost.
  let seen: { at: number; waiting: string[] } | null = null;
  let isLost = false;
  let taps: { id: string; at: number; how: How }[] = [];
  const log: string[] = [];
  const hold = (into: Open[], left: number, how?: How) => (body: { ids?: string[] } | undefined) => new Promise<{ body: object }>((done, fail) => {
    const ids = body?.ids ?? [];
    if (ids.length) {
      // One tap sends one change once, and never after leaving.
      const tap = taps.findIndex((one) => one.id === ids[0] && one.how === how && one.at > since);
      if (ids.length !== 1 || tap < 0) log.push(`BAD: sent ${ids} without a tap`);
      else taps.splice(tap, 1);
    }
    into.push({ at: ++time, left, counted: Date.now(), how, person, ids, give: (said) => done({ body: said }), lose: () => { try { noSignal(); } catch (e) { fail(e); } } });
  });
  serve({ 'GET /api/changes': hold(lists, 30_000), 'POST /api/ads/approve': hold(posts, 60_000, 'approve'), 'POST /api/ads/drop': hold(posts, 60_000, 'drop') });
  setPass('pms_0');
  await renderRouter({ index: Someone });

  const becomes = (state: 'active' | 'background') => act(async () => [...always, ...jest.mocked(AppState.addEventListener).mock.calls].forEach(([, heard]) => heard(state)));
  const take = (from: Open[]) => from.splice(Math.floor(roll() * from.length), 1)[0]!;
  const set = (id: string, to: Partial<Change>) => { server = server.map((one) => (one.id === id ? { ...one, ...to } : one)); more(); };
  const moved = () => { since = ++time; seen = null; isLost = false; };
  const idOf = ({ props }: ReturnType<typeof screen.getByRole>) => /n\d+$/.exec(props.accessibilityLabel ?? props['aria-label'])![0];
  const listLost = (one: Open) => { if (one.person === person && one.at > since) isLost = true; };
  const postLost = (one: Open) => {
    if (one.person !== person) return;
    if (roll() < 0.5) set(one.ids[0]!, { status: one.how === 'drop' ? 'dropped' : 'done' });
    // Whatever was still in the line has to be tapped again.
    if (one.how === 'approve') taps = taps.filter(({ how }) => how !== 'approve');
  };
  // The app gives up on a request by itself, but time in the background doesn't count.
  const count = () => [...lists, ...posts].forEach((one) => {
    if (!isAway) one.left -= Date.now() - one.counted;
    one.counted = Date.now();
  });
  const giveUp = (from: Open[], lost: (one: Open) => void) => {
    for (const one of from.filter(({ left }) => left <= 0)) { from.splice(from.indexOf(one), 1); lost(one); }
  };
  const passes = async (ms: number) => {
    await act(() => jest.advanceTimersByTimeAsync(ms));
    count();
    giveUp(lists, listLost);
    giveUp(posts, postLost);
  };
  const steps: Record<string, () => Promise<void>> = {
    list: async () => {
      if (!lists.length) return;
      const one = take(lists);
      const counts = one.person === person && one.at > since;
      const changes = one.person === person ? server : [change('someone else’s')];
      if (counts && (!seen || one.at > seen.at)) seen = { at: one.at, waiting: changes.filter(({ status }) => status === 'waiting').map(({ id }) => id) };
      await act(async () => one.give({ changes }));
    },
    'lost list': async () => {
      if (!lists.length) return;
      const one = take(lists);
      listLost(one);
      await act(async () => one.lose());
    },
    answer: async () => {
      if (!posts.length) return;
      const one = take(posts);
      const id = one.ids[0]!;
      if (one.person === person) set(id, pick<Partial<Change>>(one.how === 'drop' ? [{ status: 'dropped' }, {}] : [{ status: 'done' }, { status: 'failed' }, { problem: WHY }, {}]));
      await act(async () => one.give({ changes: one.person === person ? server.filter((c) => c.id === id) : [change(id, undefined, { status: 'done' })] }));
    },
    'lost answer': async () => {
      if (!posts.length) return;
      const one = take(posts);
      postLost(one);
      await act(async () => one.lose());
    },
    approve: async () => {
      const buttons = screen.queryAllByRole('button', { name: /^(Approve|Try again): / });
      if (!buttons.length || isAway) return;
      const yes = pick(buttons);
      taps.push({ id: idOf(yes), at: ++time, how: 'approve' });
      await tapAtOnce(yes, yes);
    },
    'approve all': async () => {
      const all = screen.queryByRole('button', { name: 'Approve all' });
      if (!all || isAway) return;
      // One that needs another look is never part of it.
      for (const one of screen.getAllByRole('button', { name: /^Approve: / })) taps.push({ id: idOf(one), at: ++time, how: 'approve' });
      await tapAtOnce(all, all);
    },
    no: async () => {
      const buttons = screen.queryAllByRole('button', { name: /^No: / });
      if (!buttons.length || isAway) return;
      const no = pick(buttons);
      taps.push({ id: idOf(no), at: ++time, how: 'drop' });
      await tapAtOnce(no, no);
    },
    background: async () => { if (isAway) return; count(); isAway = true; moved(); await becomes('background'); },
    active: async () => { if (!isAway) return; count(); isAway = false; [...lists, ...posts].forEach((one) => { one.left = Math.max(one.left, 5_000); }); moved(); await becomes('active'); },
    wait: () => passes(3_100),
    'long wait': () => passes(31_000),
    'sign out': async () => {
      if (roll() > 0.3) return;
      person++;
      server = [];
      more();
      moved();
      await act(async () => signOut());
    },
  };
  const often = ['list', 'list', 'list', 'lost list', 'answer', 'answer', 'lost answer', 'approve', 'approve', 'approve all', 'no', 'background', 'active', 'active', 'wait', 'long wait', 'sign out'];

  for (let n = 0; n < STEPS; n++) {
    const step = pick(often);
    log.push(step);
    await steps[step]!();
    const cards = screen.queryAllByTestId('change');
    const answerable = screen.queryAllByRole('button', { name: /^(Approve|Try again): / }).map(idOf);
    const busy = screen.queryAllByText(/^(Waiting its turn|Being sent|Saying no…|No answer came back, so we’re checking if .*)$/).length;
    const over = screen.queryAllByText(/^(Done( at .*)?|You said no|Didn’t work|Not sure it worked)$/).length;
    // Nothing can be approved without a list asked for since the last return.
    if (!seen && answerable.length) log.push('BAD: a button without a list');
    // With such a list, every card that waits has its buttons.
    if (seen && answerable.length + busy + over !== cards.length) log.push('BAD: no buttons after a list');
    if (seen && !(seen as { waiting: string[] }).waiting.every((id) => screen.queryByText(`Pause the ad “${id}”`))) log.push('BAD: a card is missing');
    // Until then, one is on its way. What was asked for too early counts as well, because it has to be asked for again when it comes in.
    if (!isAway && !seen && !isLost && !lists.some((one) => one.person === person)) log.push('BAD: nobody asks for the list');
    if (log.some((line) => line.startsWith('BAD'))) throw new Error(`Run ${seed}: ${log.join(', ')}`);
  }
});
