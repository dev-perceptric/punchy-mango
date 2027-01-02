import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { fireEvent, userEvent, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import * as WebBrowser from 'expo-web-browser';
import { AccessibilityInfo, Alert, AppState, Linking } from 'react-native';

import { adsAnswer, change, noSignal, serve, signedInPhone, type Answer } from '../test/phone';
import { setPass } from './api';
import type { Ads } from './types';

jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(async () => {}), notificationAsync: jest.fn(async () => {}), ImpactFeedbackStyle: { Light: 'light' }, NotificationFeedbackType: { Error: 'error' } }));
jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn(async () => ({ type: 'opened' })), openAuthSessionAsync: jest.fn() }));

const button = (name: string | RegExp) => screen.getByRole('button', { name });
const find = (name: string | RegExp) => screen.findByRole('button', { name });
const press = async (name: string | RegExp) => userEvent.press(await find(name));
const text = (words: string | RegExp) => screen.findByText(words);
const at = (path: string) => waitFor(() => expect(screen).toHavePathname(path));
const pass = (ms: number) => act(() => jest.advanceTimersByTimeAsync(ms));
const open = (initialUrl = '/account') => renderRouter('./src/app', { initialUrl });
const comeBack = () => act(async () => jest.mocked(AppState.addEventListener).mock.calls.forEach(([, heard]) => heard('active')));
const asks = () => jest.spyOn(Alert, 'alert').mockReset();
const choose = (asked: ReturnType<typeof asks>, title: string) => act(async () => { asked.mock.lastCall![2]!.find((one) => one.text === title)!.onPress?.(); });
const opens = jest.spyOn(Linking, 'openURL');
const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');

const plus = { id: 'plus', name: 'Plus', adAccounts: 3, messages: 150, messagesUsed: 38, monthly: 500, monthlyLeft: 320, own: 100, next: new Date(2027, 1, 1, 12).getTime() };
const login = (id: string) => [{ id, name: 'sunny', ok: true }];
const three: Ads = {
  ...adsAnswer({
    logins: { metaads: login('l1'), googleads: login('l2'), tiktokads: login('l3') },
    adAccounts: [
      { id: 'a1', platform: 'Meta', name: 'Hot sauce', used: true, currency: 'USD' },
      { id: 'a2', platform: 'Google', name: 'Salsa', used: true, currency: 'USD' },
      { id: 'a3', platform: 'TikTok', name: 'Taco night', used: false, currency: 'USD' },
    ],
  }),
  plan: { adAccounts: 2 },
  dailyLimit: 50,
};
const serveMaya = (more: Record<string, Answer> = {}, ads: Ads = three, account: object = {}) => {
  const now = { ads, connections: [] as { id: string; name: string }[] };
  const server = serve({
    'GET /api/account': () => ({ body: { email: 'maya@sunnys.example', plan: plus, connections: now.connections, ...account } }),
    'GET /api/ads': () => ({ body: now.ads }),
    'POST /api/ads/limit': ({ amount }) => { now.ads = { ...now.ads, dailyLimit: amount }; return { body: { dailyLimit: amount } }; },
    'POST /api/ads/use': ({ id, used }) => { now.ads = { ...now.ads, adAccounts: now.ads.adAccounts.map((one) => (one.id === id ? { ...one, used } : one)) }; return { body: {} }; },
    'POST /api/account/unlink': ({ id }) => { now.connections = now.connections.filter((one) => one.id !== id); return { body: {} }; },
    ...more,
  });
  return { ...server, now };
};

let hour = Date.parse('2027-05-01T08:00:00Z');
beforeEach(async () => {
  jest.useFakeTimers({ now: (hour += 3_600_000) });
  jest.mocked(AppState.addEventListener).mockClear();
  jest.mocked(WebBrowser.openBrowserAsync).mockClear();
  opens.mockReset().mockResolvedValue();
  say.mockClear();
  await signedInPhone();
});
afterEach(() => jest.useRealTimers());

describe('Account', () => {
  test('it shows the plan, the messages that are left and where everything stands', async () => {
    // Three are connected, and the plan has room for ten.
    serveMaya({}, { ...three, plan: { adAccounts: 10 } });
    await open();
    expect(await text('Plus, 112 of 150 messages left this month')).toBeOnTheScreen();
    expect(screen.getByText('maya@sunnys.example')).toBeOnTheScreen();
    for (const name of ['Ad platforms, 3', 'Ad accounts in use, 2 of 10', 'Daily limit, $50.00', 'AI credit, $4.20', 'Notifications, Off', 'What it changed', 'Connected AI apps', 'Help', 'Privacy and AI', 'Delete account', 'Sign out']) expect(await find(name)).toBeOnTheScreen();
  });

  test('without an ad account there’s no limit to show, as it has no currency yet', async () => {
    serveMaya({}, { ...adsAnswer(), dailyLimit: 50 });
    await open();
    await find('Ad platforms, None yet');
    expect(button('Daily limit')).toBeOnTheScreen();
    expect(button('Ad accounts in use')).toBeOnTheScreen();
  });

  test('what does something right away has no arrow, because it opens nothing', async () => {
    serveMaya();
    await open();
    await text(/^Plus, /);
    // “Delete account” stands next to it and looks the same.
    expect(screen.getAllByTestId('row-arrow')).toHaveLength(screen.getAllByTestId('row-words').length - 2);
    for (const name of ['Sign out', 'Delete account']) expect(within(button(name)).queryByTestId('row-arrow')).toBeNull();
    await press('Privacy and AI');
    await find('Stop AI chat');
    expect(within(button('Stop AI chat')).queryByTestId('row-arrow')).toBeNull();
    for (const name of ['Terms', 'Privacy Policy']) expect(within(button(name)).getByTestId('row-arrow')).toBeOnTheScreen();
  });

  test('each row opens its page', async () => {
    serveMaya();
    await open();
    for (const [name, path] of [[/^Ad platforms/, '/connect'], [/^Ad accounts in use/, '/accounts'], [/^Daily limit/, '/limit'], [/^AI credit/, '/credit'], [/^Notifications/, '/notifications'], [/^What it changed/, '/changed'], [/^Connected AI apps/, '/apps'], ['Help', '/help'], ['Privacy and AI', '/privacy'], [/^Delete account/, '/delete']] as const) {
      await press(name);
      await at(path);
      await act(() => router.back());
      await at('/account');
    }
  });

  test('Terms and Privacy open inside the app', async () => {
    serveMaya();
    await open('/privacy');
    await press('Terms');
    await press('Privacy Policy');
    expect(jest.mocked(WebBrowser.openBrowserAsync).mock.calls).toEqual([['https://punchymango.com/terms?app'], ['https://punchymango.com/privacy?app']]);
  });

  test('it’s read again when someone comes back to it', async () => {
    const server = serveMaya();
    await open();
    await find('Daily limit, $50.00');
    server.now.ads = { ...three, dailyLimit: 80 };
    await comeBack();
    expect(await find('Daily limit, $80.00')).toBeOnTheScreen();
  });

  test('without a signal it says so once, and signing out still works', async () => {
    serve({ 'GET /api/account': noSignal, 'GET /api/ads': noSignal, 'GET /api/chats': noSignal, 'POST /api/app/leave': noSignal });
    await open();
    expect(await text('No connection. Try again.')).toBeOnTheScreen();
    expect(screen.getAllByText('No connection. Try again.')).toHaveLength(1);
    await press('Sign out');
    await at('/welcome');
  });

  test('a plan the app knows little about still shows', async () => {
    serveMaya({}, three, { plan: { id: 'new', name: 'Mega' } });
    await open();
    expect(await text('Mega')).toBeOnTheScreen();
    expect(screen.queryByText(/messages left/)).toBeNull();
    expect(button('AI credit')).toBeOnTheScreen();
  });
});

test('answers that make no sense don’t break the tab', async () => {
  serve({ 'GET /api/account': { body: {} }, 'GET /api/ads': { body: {} }, 'GET /api/chats': { body: {} } });
  await open();
  await pass(1000);
  expect(button('Sign out')).toBeOnTheScreen();
  for (const page of ['/accounts', '/limit', '/credit', '/apps'] as const) {
    await act(() => router.push(page));
    await pass(100);
    expect(screen).toHavePathname(page);
  }
});

describe('the daily limit', () => {
  const field = () => screen.findByLabelText('Daily limit');
  const type = async (amount: string) => { await fireEvent.changeText(await field(), amount); await press('Save'); };

  test('the daily limit is saved only from 0 to 100,000', async () => {
    const asked = asks();
    const server = serveMaya();
    await open('/limit');
    await waitFor(() => expect(screen.getByLabelText('Daily limit').props.value).toBe('50'));
    for (const wrong of ['-1', '100001', '100,000.01']) {
      await type(wrong);
      expect(await text('Pick a limit from 0 to 100,000.')).toBeOnTheScreen();
    }
    for (const wrong of ['', 'lots', '1.000']) {
      await type(wrong);
      expect(await text('Type an amount, such as 50 or 50.25.')).toBeOnTheScreen();
    }
    expect(server.to('POST /api/ads/limit')).toEqual([]);
    expect(asked).not.toHaveBeenCalled();
    await type('0');
    await type('100,000');
    await choose(asked, 'Yes, raise it');
    await waitFor(() => expect(server.to('POST /api/ads/limit').map((a) => a.body)).toEqual([{ amount: 0 }, { amount: 100_000 }]));
  });

  test('the field shows the value the server answers', async () => {
    const server = serveMaya({ 'POST /api/ads/limit': { body: { dailyLimit: 33.34 } } });
    await open('/limit');
    server.now.ads = { ...three, dailyLimit: 33.34 };
    await type('33.339');
    await type('33.3');
    await waitFor(() => expect(screen.getByLabelText('Daily limit').props.value).toBe('33.34'));
    expect(await text('Saved. It’s $33.34 a day in each ad account.')).toBeOnTheScreen();
    expect(say).toHaveBeenCalledWith('Saved. It’s $33.34 a day in each ad account.');
    await act(() => router.dismissTo('/account'));
    expect(await find('Daily limit, $33.34')).toBeOnTheScreen();
  });

  test('raising the limit asks once more', async () => {
    const asked = asks();
    const server = serveMaya();
    await open('/limit');
    await type('200');
    expect(asked.mock.lastCall![0]).toBe('Let Punchy Mango set up to $200.00 a day in each ad account?');
    await choose(asked, 'Cancel');
    expect(server.to('POST /api/ads/limit')).toEqual([]);
    expect((await field()).props.value).toBe('200');
    await press('Save');
    await choose(asked, 'Yes, raise it');
    await waitFor(() => expect(server.to('POST /api/ads/limit').map((a) => a.body)).toEqual([{ amount: 200 }]));
  });

  test('lowering it doesn’t', async () => {
    const asked = asks();
    const server = serveMaya();
    await open('/limit');
    await type('20');
    await waitFor(() => expect(server.to('POST /api/ads/limit').map((a) => a.body)).toEqual([{ amount: 20 }]));
    expect(asked).not.toHaveBeenCalled();
  });

  test('a raise is judged by the limit as it is now, not as the page read it', async () => {
    const asked = asks();
    const server = serveMaya({}, { ...three, dailyLimit: 200 });
    await open('/limit');
    await waitFor(() => expect(screen.getByLabelText('Daily limit').props.value).toBe('200'));
    // Lowered somewhere else.
    server.now.ads = { ...three, dailyLimit: 20 };
    await type('150');
    expect(asked.mock.lastCall![0]).toBe('Let Punchy Mango set up to $150.00 a day in each ad account?');
    expect(server.to('POST /api/ads/limit')).toEqual([]);
  });

  test('saving a field nobody touched is judged in the same way', async () => {
    const asked = asks();
    const server = serveMaya({}, { ...three, dailyLimit: 200 });
    await open('/limit');
    await waitFor(() => expect(screen.getByLabelText('Daily limit').props.value).toBe('200'));
    server.now.ads = { ...three, dailyLimit: 20 };
    await press('Save');
    expect(asked.mock.lastCall![0]).toBe('Let Punchy Mango set up to $200.00 a day in each ad account?');
    expect((await field()).props.value).toBe('200');
    expect(server.to('POST /api/ads/limit')).toEqual([]);
  });

  test('when the limit can’t be read, saving asks, also for a lower one', async () => {
    const asked = asks();
    let isLost = false;
    const server = serveMaya({ 'GET /api/ads': () => (isLost ? noSignal() : { body: three }) });
    await open('/limit');
    await text('It’s $50.00 a day in each ad account.');
    isLost = true;
    await type('20');
    expect(asked.mock.lastCall![0]).toBe('Let Punchy Mango set up to $20.00 a day in each ad account?');
    expect(server.to('POST /api/ads/limit')).toEqual([]);
  });

  test('saving waits 8 seconds at most for the limit as it is now', async () => {
    const asked = asks();
    let isSlow = false;
    const server = serveMaya({ 'GET /api/ads': () => (isSlow ? new Promise<never>(() => {}) : { body: three }) });
    await open('/limit');
    await text('It’s $50.00 a day in each ad account.');
    isSlow = true;
    await type('20');
    await pass(7_000);
    expect(asked).not.toHaveBeenCalled();
    await pass(1_500);
    expect(asked.mock.lastCall![0]).toBe('Let Punchy Mango set up to $20.00 a day in each ad account?');
    expect(server.to('POST /api/ads/limit')).toEqual([]);
  });

  test('after a lost answer the old limit isn’t shown until it’s read again', async () => {
    const asked = asks();
    let isLost = false;
    const server = serveMaya({
      'GET /api/ads': () => (isLost ? noSignal() : { body: server.now.ads }),
      // It arrived, but its answer didn't.
      'POST /api/ads/limit': ({ amount }) => { server.now.ads = { ...three, dailyLimit: amount }; isLost = true; return noSignal(); },
    });
    await open('/limit');
    await text('It’s $50.00 a day in each ad account.');
    await type('200');
    await choose(asked, 'Yes, raise it');
    expect(await text('We’re not sure what your limit is now.')).toBeOnTheScreen();
    expect(screen.queryByText(/\$50\.00/)).toBeNull();
    await act(() => router.push('/account'));
    expect(await find('Daily limit')).toBeOnTheScreen();
    await act(() => router.push('/limit'));
    isLost = false;
    await press('Try again');
    expect(await text('It’s $200.00 a day in each ad account.')).toBeOnTheScreen();
    expect(server.to('POST /api/ads/limit')).toHaveLength(1);
  });

  test('a raise that arrived without its answer is found by reading again', async () => {
    const asked = asks();
    const server = serveMaya({ 'POST /api/ads/limit': ({ amount }) => { server.now.ads = { ...three, dailyLimit: amount }; return noSignal(); } });
    await open('/limit');
    await type('200');
    await choose(asked, 'Yes, raise it');
    expect(await text('Saved. It’s $200.00 a day in each ad account.')).toBeOnTheScreen();
    expect(screen.queryByText('No connection. Try again.')).toBeNull();
  });

  test('an answer for someone who signed out changes nothing for the next one', async () => {
    let answer!: (said: object) => void;
    serveMaya({ 'POST /api/ads/limit': () => new Promise((done) => { answer = done; }) });
    await open('/limit');
    await type('20');
    await waitFor(() => expect(answer).toBeDefined());
    await act(async () => setPass('pms_sam'));
    await act(async () => answer({ body: { dailyLimit: 20 } }));
    await pass(100);
    expect(screen.queryByText(/Saved/)).toBeNull();
    expect(say).not.toHaveBeenCalledWith(expect.stringMatching(/^Saved/));
  });

  test('without a known currency there’s no sign', async () => {
    const asked = asks();
    serveMaya({ 'GET /api/ads': noSignal });
    await open('/limit');
    await text('No connection. Try again.');
    await type('5');
    expect(asked.mock.lastCall![0]).toBe('Let Punchy Mango set up to 5.00 a day in each ad account?');
  });

  test('with nothing connected it says which currency counts', async () => {
    const asked = asks();
    serveMaya({}, { ...adsAnswer(), dailyLimit: 50 });
    await open('/limit');
    expect(await text('It’s 50 a day in each ad account you connect, in that ad account’s own currency.')).toBeOnTheScreen();
    expect(screen.queryByText(/50\.00/)).toBeNull();
    await type('60.5');
    expect(asked.mock.lastCall![0]).toBe('Let Punchy Mango set up to 60.50 a day in each ad account you connect, in that ad account’s own currency?');
  });

  test('several currencies: the number is the same, and the page says so', async () => {
    const asked = asks();
    serveMaya({}, { ...three, adAccounts: three.adAccounts.map((one, i) => ({ ...one, currency: i ? 'EUR' : 'USD' })) });
    await open('/limit');
    expect(await text('It’s 50.00 a day in each ad account, in its own currency (USD and EUR).')).toBeOnTheScreen();
    await type('60');
    expect(asked.mock.lastCall![0]).toBe('Let Punchy Mango set up to 60.00 a day in each ad account, in its own currency?');
  });

  test('a limit nobody knows yet counts as lower, so saving always asks', async () => {
    const asked = asks();
    const server = serveMaya({ 'GET /api/ads': { status: 400, body: { problem: 'The ad platform didn’t answer. Try again in a minute.' } } });
    await open('/limit');
    expect(await text('The ad platform didn’t answer. Try again in a minute.')).toBeOnTheScreen();
    await type('5');
    await choose(asked, 'Yes, raise it');
    await waitFor(() => expect(server.to('POST /api/ads/limit').map((a) => a.body)).toEqual([{ amount: 5 }]));
  });

  test('when no answer comes, what was typed stays and nothing goes again by itself', async () => {
    const server = serveMaya({ 'POST /api/ads/limit': noSignal });
    await open('/limit');
    await type('20');
    expect(await text('No connection. Try again.')).toBeOnTheScreen();
    await pass(120_000);
    expect(server.to('POST /api/ads/limit')).toHaveLength(1);
    expect((await field()).props.value).toBe('20');
  });

  test('a yes to an open question does nothing once someone else is signed in', async () => {
    const asked = asks();
    const server = serveMaya();
    await open('/limit');
    await type('200');
    await act(async () => setPass('pms_sam'));
    await choose(asked, 'Yes, raise it');
    expect(server.to('POST /api/ads/limit')).toEqual([]);
  });
});

describe('ad accounts in use', () => {
  test('one can be used and not used any more, and the list is read again', async () => {
    const server = serveMaya();
    await open('/accounts');
    expect(await text('Your plan has room for 2, and you’re using 2. One that was worked on keeps its place for a week.')).toBeOnTheScreen();
    await press('Stop using Salsa');
    expect(await find('Use Salsa')).toBeOnTheScreen();
    await press('Use Taco night');
    expect(await find('Stop using Taco night')).toBeOnTheScreen();
    expect(server.to('POST /api/ads/use').map((a) => a.body)).toEqual([{ id: 'a2', used: false }, { id: 'a3', used: true }]);
  });

  test('a full plan has no price and no upgrade', async () => {
    serveMaya({ 'POST /api/ads/use': { status: 400, body: { problem: 'Your plan has room for 2 ad accounts. Stop using one first.', code: 'plan' } } });
    await open('/accounts');
    await press('Use Taco night');
    expect(await text('That’s all your plan has for now. Stop using another one first.')).toBeOnTheScreen();
  });

  test('one that was worked on this week keeps its place', async () => {
    serveMaya({ 'POST /api/ads/use': { status: 400, body: { problem: 'Salsa was worked on this week, so it keeps its place until May 4.', code: 'plan' } } });
    await open('/accounts');
    await press('Stop using Salsa');
    expect(await text('This one was worked on this week, so it keeps its place for now.')).toBeOnTheScreen();
  });

  test('with none there’s a way to connect', async () => {
    serveMaya({}, { ...adsAnswer(), dailyLimit: 50 });
    await open('/accounts');
    expect(await text('There are no ad accounts yet.')).toBeOnTheScreen();
    await press('Ad platforms');
    await at('/connect');
  });
});

describe('the other pages', () => {
  test('AI credit: what’s from the plan and what’s their own', async () => {
    serveMaya();
    await open('/credit');
    expect(await text('$4.20')).toBeOnTheScreen();
    expect(screen.getByLabelText('From your plan, New on February 1, $3.20')).toBeOnTheScreen();
    expect(screen.getByLabelText('Your own, Stays until you use it, $1.00')).toBeOnTheScreen();
  });

  test('what it changed: everything that’s over, and nothing that still waits', async () => {
    serveMaya({ 'GET /api/changes': { body: { changes: [
      change('Waiting one'),
      change('Done one', undefined, { status: 'done', at: new Date(2027, 3, 2, 8, 12).getTime() }),
      change('Lost one', undefined, { status: 'unknown', at: new Date(2027, 3, 1, 8, 12).getTime() }),
    ] } } });
    await open('/changed');
    expect(await text('Pause the ad “Done one”')).toBeOnTheScreen();
    expect(screen.getByText('On April 2 at 8:12 AM')).toBeOnTheScreen();
    expect(screen.getByText('Check it on Meta.')).toBeOnTheScreen();
    expect(screen.queryByText(/Waiting one/)).toBeNull();
    expect(screen.queryByRole('button', { name: /^Approve/ })).toBeNull();
  });

  test('what it changed: nothing yet', async () => {
    serveMaya();
    await open('/changed');
    expect(await text('Nothing yet. Changes show here once you’ve answered them.')).toBeOnTheScreen();
  });

  test('an AI app can be disconnected, after a question', async () => {
    const asked = asks();
    const server = serveMaya();
    server.now.connections = [{ id: 'c1', name: 'Claude' }, { id: 'c2', name: 'ChatGPT' }];
    await open('/apps');
    await press('Disconnect Claude');
    expect(server.to('POST /api/account/unlink')).toEqual([]);
    await choose(asked, 'Disconnect');
    await waitFor(() => expect(screen.queryByText('Claude')).toBeNull());
    expect(server.to('POST /api/account/unlink').map((a) => a.body)).toEqual([{ id: 'c1' }]);
    expect(screen.getByText('ChatGPT')).toBeOnTheScreen();
  });

  test('help is an email, and a phone without one shows the address', async () => {
    serveMaya();
    await open('/help');
    await press('Email us');
    expect(opens.mock.lastCall![0]).toMatch(/^mailto:support@punchymango\.com/);
    expect(screen.queryByText(/couldn’t open/)).toBeNull();
    opens.mockRejectedValue(new Error('no mail'));
    await press('Email us');
    expect(await text('Your iPhone couldn’t open an email app. Write to us at the address above.')).toBeOnTheScreen();
    expect(screen.getByText('support@punchymango.com')).toBeOnTheScreen();
  });
});

describe('Privacy and AI', () => {
  const NONE = { agreed: false, chats: [] };
  test('when it can’t be read it says so, and it can be tried again', async () => {
    let isLost = true;
    serveMaya({ 'GET /api/chats': () => (isLost ? noSignal() : { body: { agreed: true, chats: [] } }), 'GET /api/creations': () => (isLost ? noSignal() : { body: { ...NONE, cents: 0, creations: [] } }) });
    await open('/privacy');
    expect(await text('No connection. Try again.')).toBeOnTheScreen();
    isLost = false;
    await press('Try again');
    expect(await find('Stop AI chat')).toBeOnTheScreen();
    expect(screen.queryByText('No connection. Try again.')).toBeNull();
  });

  test('with nothing to take back, or chat switched off, there’s only what can be read', async () => {
    serveMaya({ 'GET /api/chats': { status: 503, body: { problem: 'Chat isn’t switched on yet.', code: 'off' } }, 'GET /api/creations': { body: { agreed: false, cents: 0, creations: [] } } });
    await open('/privacy');
    await pass(100);
    expect(screen.queryByRole('button', { name: /^(Stop|Delete)/ })).toBeNull();
    expect(screen.queryByText(/switched on/)).toBeNull();
    expect(button('Terms')).toBeOnTheScreen();
  });
});

describe('stopping AI chat', () => {
  const chats = [{ id: 'c1', title: 'Wasted spend', at: 1 }, { id: 'c2', title: 'Tacos', at: 2 }];
  const serveChats = (more: Record<string, Answer> = {}) => {
    const now = { agreed: true, chats };
    const gone = (id: string) => () => { now.chats = now.chats.filter((one) => one.id !== id); return { body: {} }; };
    const server = serveMaya({
      'GET /api/chats': () => ({ body: { agreed: now.agreed, chats: now.chats } }),
      'DELETE /api/chat/agree': () => { now.agreed = false; return { body: {} }; },
      'POST /api/chat/agree': () => { now.agreed = true; return { body: {} }; },
      'DELETE /api/chats/c1': gone('c1'), 'DELETE /api/chats/c2': gone('c2'), ...more,
    });
    return { ...server, chat: now };
  };

  test('stopping AI chat asks again at the next message and offers to delete all chats', async () => {
    const asked = asks();
    const server = serveChats();
    await open('/privacy');
    await press('Stop AI chat');
    expect(server.to('DELETE /api/chat/agree')).toEqual([]);
    await choose(asked, 'Stop');
    await waitFor(() => expect(asked.mock.lastCall![0]).toBe('Delete all your chats too?'));
    expect(server.to('DELETE /api/chat/agree')).toHaveLength(1);
    await choose(asked, 'Delete all');
    await waitFor(() => expect(server.chat.chats).toEqual([]));
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Stop AI chat' })).toBeNull());
    await act(() => router.navigate('/chat'));
    await fireEvent.changeText(await screen.findByLabelText('Your message'), 'How are my ads?');
    await press('Send');
    expect(await text('Before you start')).toBeOnTheScreen();
    expect(server.to('POST /api/chat')).toEqual([]);
  });

  test('keeping the chats keeps a way to delete them later', async () => {
    const asked = asks();
    const server = serveChats();
    await open('/privacy');
    await press('Stop AI chat');
    await choose(asked, 'Stop');
    await waitFor(() => expect(asked).toHaveBeenCalledTimes(2));
    await choose(asked, 'Keep them');
    expect(server.chat.chats).toEqual(chats);
    await press('Delete all chats');
    await choose(asked, 'Delete all');
    await waitFor(() => expect(server.chat.chats).toEqual([]));
  });

  test('they can still be deleted while chat is switched off', async () => {
    const asked = asks();
    let isOff = false;
    const left = new Set(['c1', 'c2']);
    const gone = (id: string) => () => { left.delete(id); return { body: {} }; };
    serveMaya({
      'GET /api/chats': () => (isOff ? { status: 503, body: { problem: 'Chat isn’t switched on yet.', code: 'off' } } : { body: { agreed: false, chats } }),
      'DELETE /api/chats/c1': gone('c1'), 'DELETE /api/chats/c2': gone('c2'),
    });
    await open('/privacy');
    await find('Delete all chats');
    isOff = true;
    await press('Delete all chats');
    await choose(asked, 'Delete all');
    expect(await text('Your chats are deleted.')).toBeOnTheScreen();
    expect(left.size).toBe(0);
    expect(screen.queryByRole('button', { name: 'Delete all chats' })).toBeNull();
  });

  test('when some can’t be deleted it says so, and the rest can be tried again', async () => {
    const asked = asks();
    serveChats({ 'DELETE /api/chats/c2': noSignal });
    await open('/privacy');
    await press('Stop AI chat');
    await choose(asked, 'Stop');
    await waitFor(() => expect(asked).toHaveBeenCalledTimes(2));
    await choose(asked, 'Delete all');
    expect(await text('Not all chats were deleted. Try again.')).toBeOnTheScreen();
    expect(await find('Delete all chats')).toBeOnTheScreen();
  });

  test('when stopping doesn’t reach the server it isn’t called stopped', async () => {
    const asked = asks();
    serveChats({ 'DELETE /api/chat/agree': noSignal });
    await open('/privacy');
    await press('Stop AI chat');
    await choose(asked, 'Stop');
    expect(await text('No connection. Try again.')).toBeOnTheScreen();
    expect(button('Stop AI chat')).toBeOnTheScreen();
    expect(asked).toHaveBeenCalledTimes(1);
  });
});

test('no prices anywhere, and no word about other plans while nothing can be bought', async () => {
  const files = globSync('**/*.{ts,tsx}', { cwd: __dirname }).filter((file) => !file.includes('.test.'));
  const code = files.map((file) => readFileSync(join(__dirname, file), 'utf8')).join('\n');
  // The one way there only shows while plans can be bought in the app. The other is the package's name for a field.
  const rest = code.replace("return useCanBuy() ? { title: 'See plans'", '').replace('pendingUpgradeProductId', '');
  expect(rest).not.toMatch(/upgrade|pricing|see (the )?(bigger )?plans/i);
  // What the plans cost, by the month and by the year.
  expect(code).not.toMatch(/\$(29|24|99|82|199|165|10|5)\b/);
  serveMaya();
  for (const page of ['/account', '/accounts', '/limit', '/credit', '/notifications', '/changed', '/apps', '/help', '/privacy', '/delete', '/connect', '/', '/ads', '/chat']) {
    await open(page);
    await pass(100);
    expect(screen.queryByText(/upgrade|pricing|a month\b|per month|see plans/i)).toBeNull();
    await screen.unmount();
  }
});
