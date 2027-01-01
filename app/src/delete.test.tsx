import AsyncStorage from '@react-native-async-storage/async-storage';
import type { QueryClient } from '@tanstack/react-query';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { openBrowserAsync } from 'expo-web-browser';
import { act, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import { AccessibilityInfo, Alert, AppState, Linking } from 'react-native';

import { apple, newApple, paid } from '../__mocks__/expo-iap';
import { adsAnswer, change, ended, keychain, MAYA_ID, noSignal, notifications, PASS, serve, signal, signedInPhone, type Answer } from '../test/phone';
import { api } from './api';
import type { useSession } from './session';
import { palettes } from './theme';

jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn(async () => ({ type: 'opened' })), openAuthSessionAsync: jest.fn() }));
jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(async () => {}), notificationAsync: jest.fn(async () => {}), ImpactFeedbackStyle: { Light: 'light' }, NotificationFeedbackType: { Error: 'error' } }));

// Lets a test use the session and the saved answers of the running app.
const mockSeen = {} as { session: ReturnType<typeof useSession>; answers: QueryClient };
jest.mock('./session', () => {
  const real = jest.requireActual('./session');
  return { ...real, useSession: () => (mockSeen.session = real.useSession()) };
});
jest.mock('@tanstack/react-query', () => {
  const real = jest.requireActual('@tanstack/react-query');
  return { ...real, useQueryClient: () => (mockSeen.answers = real.useQueryClient()) };
});

const EMAIL = 'maya@shop.example';
const CODE = 'POST /api/account/delete/code';
const DELETE = 'POST /api/account/delete';
const HOW = 'POST /api/account/deletion';
const DONE = 'Your account is deleted.';
const GOING = 'We’re deleting your account, and there’s nothing else you have to do.';
const SIGNED_OUT = 'You’ve been signed out. Sign in to go on.';
const WRONG = 'That code isn’t right, or it’s too old. Ask for a new one if it keeps happening.';
const NOT_KNOWN = 'No answer came back, so we don’t know yet if your account is deleted.';
const OVER = { status: 401, body: { problem: 'Sign in first.' } };

const button = (name: string | RegExp) => screen.getByRole('button', { name });
const press = async (name: string | RegExp) => userEvent.press(await screen.findByRole('button', { name }));
const text = (words: string | RegExp) => screen.findByText(words);
const at = (path: string) => waitFor(() => expect(screen).toHavePathname(path));
const open = (initialUrl = '/delete') => renderRouter('./src/app', { initialUrl });
const comeBack = () => act(async () => jest.mocked(AppState.addEventListener).mock.calls.forEach(([, heard]) => heard('active')));
// What's written to the phone comes a moment after what shows.
const settled = () => act(() => jest.advanceTimersByTimeAsync(100));
const field = () => screen.getByLabelText('Your code');
const opens = jest.spyOn(Linking, 'openURL');
// The router says this each time someone signs in again while the app runs, on any page.
const report = console.error;
jest.spyOn(console, 'error').mockImplementation((...words) => { if (!String(words[0]).includes('\'PRELOAD\'')) report(...words); });
const alerts = jest.spyOn(Alert, 'alert');
const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');

const serveMaya = (account: object = {}, more: Record<string, Answer> = {}) => serve({
  'GET /api/account': { body: { email: EMAIL, plan: { id: 'free', name: 'Free', monthly: 0, monthlyLeft: 0, own: 0 }, biller: null, connections: [], ...account } },
  [CODE]: { body: {} },
  [DELETE]: { body: { done: true } },
  [HOW]: { body: { state: 'unknown' } },
  ...more,
});
// Requests that wait until the test answers them. An Error is a lost answer.
const held = () => {
  type Said = { status?: number; body?: unknown };
  const waiting: ((said: Said | Error) => void)[] = [];
  const ask = () => new Promise<Said>((done, fail) => { waiting.push((said) => (said instanceof Error ? fail(said) : done(said))); });
  return { ask, waiting, answer: (said: Said | Error) => act(async () => waiting.splice(0).forEach((done) => done(said))) };
};
// It's off until the account is known.
const askForCode = async () => {
  await waitFor(() => expect(button('Email me a code')).toBeEnabled());
  await press('Email me a code');
};
const toCode = async () => {
  await open('/account');
  await press('Delete account');
  await askForCode();
  await screen.findByLabelText('Your code');
};
const sendIt = async (code = '123456') => {
  await fireEvent.changeText(field(), code);
  await press('Delete my account');
};

let hour = Date.parse('2027-06-01T08:00:00Z');
beforeEach(async () => {
  jest.useFakeTimers({ now: (hour += 3_600_000) });
  jest.mocked(AppState.addEventListener).mockClear();
  opens.mockReset().mockResolvedValue();
  say.mockClear();
  alerts.mockReset();
  await signedInPhone();
});
afterEach(() => jest.useRealTimers());

describe('before anything is sent', () => {
  test('says what goes and what stays', async () => {
    const server = serveMaya();
    await open();
    await text(EMAIL);
    for (const words of ['Your chats, the files you made and your settings', 'The connections to your ad platforms and AI apps', /^Records of what you paid/, /^Ads that run now keep running, and keep costing you money on their platforms/]) expect(screen.getByText(words)).toBeOnTheScreen();
    for (const words of [/refund/, /Apple/, /credit/, /wait for your yes/, /being sent/]) expect(screen.queryByText(words)).toBeNull();
    expect(screen.queryByRole('button', { name: 'Delete my account' })).toBeNull();
    expect(server.to(CODE)).toEqual([]);
  });

  test('pausing the ads first goes to chat with the words filled in, and sends nothing', async () => {
    const server = serveMaya();
    await open();
    await press('Pause them in chat');
    await at('/chat');
    await waitFor(() => expect(screen.getByDisplayValue('Pause all my ads that run now.')).toBeOnTheScreen());
    expect(screen.queryByText(/^Records of what you paid/)).toBeNull();
    expect(server.asked.filter(({ what }) => what === 'POST /api/chat' || what === CODE)).toEqual([]);
  });

  test('without a connected platform there’s nothing to pause from here', async () => {
    serveMaya({}, { 'GET /api/ads': { body: adsAnswer() } });
    await open();
    await text(EMAIL);
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Pause them in chat' })).toBeNull());
    expect(screen.getByText(/^Ads that run now keep running/)).toBeOnTheScreen();
  });

  test('while the platforms aren’t known, pausing is offered too', async () => {
    serveMaya({}, { 'GET /api/ads': noSignal });
    await open();
    await text(EMAIL);
    await settled();
    expect(button('Pause them in chat')).toBeOnTheScreen();
  });

  test('credit that’s left is named, with the amount', async () => {
    serveMaya({ plan: { id: 'plus', name: 'Plus', monthlyLeft: 320, own: 100 } });
    await open();
    expect(await text('The $4.20 of AI credit you have left')).toBeOnTheScreen();
  });

  test('a Stripe plan ends at once without a refund', async () => {
    serveMaya({ biller: 'stripe' });
    await open();
    expect(await text('Your plan ends right away, without a refund.')).toBeOnTheScreen();
    expect(screen.queryByText(/Apple/)).toBeNull();
  });

  test('an Apple plan shows the warning, opens Apple’s page, and deleting is still possible', async () => {
    serveMaya({ biller: 'apple' });
    await open();
    expect(await text(/^Apple keeps charging you for your plan until you cancel it there/)).toBeOnTheScreen();
    expect(screen.queryByText(/refund/)).toBeNull();
    await press('Cancel it at Apple');
    expect(opens).toHaveBeenLastCalledWith('https://apps.apple.com/account/subscriptions');
    opens.mockRejectedValue(new Error('no'));
    await press('Cancel it at Apple');
    expect(await text(/^Your iPhone couldn’t open that page\. Go to Settings/)).toBeOnTheScreen();
    await askForCode();
    expect(await screen.findByLabelText('Your code')).toBeOnTheScreen();
  });

  describe('Apple’s warning', () => {
    const CHARGES = /^Apple keeps charging you for your (other )?plan until you cancel it there/;
    const unsent: Record<string, Answer> = { 'GET /api/app/about': { body: { oldest: '1.0.0', make: false, buy: true } }, 'POST /api/apple/purchase': { status: 503, body: { problem: 'x', code: 'apple' } } };
    beforeEach(newApple);

    test('also shows for a plan that’s paid and didn’t arrive yet', async () => {
      serveMaya({ id: MAYA_ID }, unsent);
      apple.unfinished = [paid('com.punchymango.plus.month', MAYA_ID)];
      await open();
      expect(await text(CHARGES)).toBeOnTheScreen();
      expect(button('Cancel it at Apple')).toBeOnTheScreen();
    });

    test('doesn’t show for credit, or for someone else’s plan', async () => {
      serveMaya({ id: MAYA_ID }, unsent);
      apple.unfinished = [paid('com.punchymango.credit.10', MAYA_ID), paid('com.punchymango.plus.month', 'sam-1')];
      await open();
      await settled();
      expect(screen.queryByText(CHARGES)).toBeNull();
    });

    test.each([
      ['beside one from the website', { biller: 'stripe', plan: { id: 'pro', name: 'Pro' }, twice: 'You’re paying for two plans.' }],
      ['that waits for its start', { plan: { id: 'free', name: 'Free', waiting: { next: 'plus', starts: Date.now() + 86_400_000 } } }],
    ])('shows for a plan at Apple %s', async (_, account) => {
      serveMaya(account);
      await open();
      expect(await text(CHARGES)).toBeOnTheScreen();
    });
  });

  test('a few small records stay, and the Privacy Policy lists them', async () => {
    const opensPage = jest.mocked(openBrowserAsync);
    serveMaya();
    await open();
    expect(await text('A few small records')).toBeOnTheScreen();
    await userEvent.press(screen.getByRole('link', { name: 'Privacy Policy' }));
    expect(opensPage.mock.calls.at(-1)![0]).toBe('https://punchymango.com/privacy?app');
  });

  test('changes that wait or are being sent are mentioned', async () => {
    serveMaya({}, { 'GET /api/changes': { body: { changes: [change('a'), change('b'), change('c', undefined, { status: 'sending' }), change('d', undefined, { status: 'done' })] } } });
    await open();
    expect(await text('2 changes that wait for your yes')).toBeOnTheScreen();
    expect(screen.getByText('1 change that’s being sent now')).toBeOnTheScreen();
  });

  test('without the account it says why, and no code can be asked for', async () => {
    const server = serveMaya({}, { 'GET /api/account': noSignal });
    await open();
    expect(await text('No connection. Try again.')).toBeOnTheScreen();
    expect(button('Email me a code')).toBeDisabled();
    expect(server.to(CODE)).toEqual([]);
  });
});

describe('the code', () => {
  test('asks for a fresh code, and a wrong one shows the server’s words', async () => {
    const server = serveMaya({}, { [DELETE]: { status: 400, body: { problem: WRONG, code: 'bad' } } });
    await toCode();
    expect(server.to(CODE)).toHaveLength(1);
    expect(screen.getByText(EMAIL)).toBeOnTheScreen();
    await sendIt();
    expect(await screen.findByRole('alert')).toHaveTextContent(WRONG);
    expect(server.to(DELETE).map(({ body }) => body)).toEqual([{ code: '123456', id: expect.stringMatching(/^[0-9a-f-]{73}$/) }]);
    expect(field().props.value).toBe('');
    expect(screen).toHavePathname('/delete');
    expect(mockSeen.session.state).toBe('in');
    // A pass that ends later is an ordinary one.
    expect(await AsyncStorage.getItem('deleting')).toBeNull();
  });

  test('a full code sends nothing by itself, and a short one isn’t sent', async () => {
    const server = serveMaya();
    await toCode();
    await sendIt('123');
    expect(await screen.findByRole('alert')).toHaveTextContent('Type all 6 numbers.');
    await fireEvent.changeText(field(), 'Your code is 123-4 56');
    expect(field().props.value).toBe('123456');
    expect(server.to(DELETE)).toEqual([]);
  });

  test('the red button is only there with the code', async () => {
    serveMaya();
    await toCode();
    expect(button('Delete my account')).toHaveStyle({ backgroundColor: palettes.light.bad });
  });

  test('another one can be asked for after 25 seconds, also by leaving and coming back', async () => {
    const server = serveMaya();
    await open('/account');
    await press('Delete account');
    await askForCode();
    expect(await screen.findByRole('button', { name: /^Send a new one in 2\d$/ })).toBeDisabled();
    await fireEvent.changeText(field(), '123');
    await act(() => router.back());
    await at('/account');
    await press('Delete account');
    await askForCode();
    expect((await screen.findByLabelText('Your code')).props.value).toBe('');
    expect(server.to(CODE)).toHaveLength(1);
    await act(() => jest.advanceTimersByTimeAsync(25_000));
    await press('Send a new one');
    await waitFor(() => expect(server.to(CODE)).toHaveLength(2));
    await act(() => router.back());
    expect(server.to(DELETE)).toEqual([]);
    expect((await AsyncStorage.getAllKeys()).filter((key) => key.startsWith('d'))).toEqual([]);
  });

  test('when one was just sent without the app knowing, it can be typed', async () => {
    const words = 'We just sent one. Give it a moment, then check your spam folder too.';
    serveMaya({}, { [CODE]: { status: 429, body: { problem: words, code: 'slow' } } });
    await toCode();
    expect(screen.getByRole('alert')).toHaveTextContent(words);
  });

  test('after too many codes in an hour it stays where it is, because none was sent', async () => {
    const words = 'That’s a lot of codes. Try again in an hour.';
    serveMaya({}, { [CODE]: { status: 429, body: { problem: words, code: 'often' } } });
    await open();
    await askForCode();
    expect(await text(words)).toBeOnTheScreen();
    expect(screen.queryByLabelText('Your code')).toBeNull();
    expect(button('Email me a code')).toBeEnabled();
  });

  test.each(['closed', 'blocked'])('when no email can be sent (%s) it says so, with our address', async (code) => {
    const words = 'We can’t email you a code. Write to support@punchymango.com and we’ll delete your account.';
    serveMaya({}, { [CODE]: { status: 503, body: { problem: words, code } } });
    await open();
    await askForCode();
    expect(await text(words)).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Email me a code' })).toBeNull();
    await press('Email us');
    expect(opens.mock.lastCall![0]).toMatch(/^mailto:support@punchymango\.com\?subject=Delete%20my%20account&body=.*maya%40shop\.example/);
  });
});

describe('the end', () => {
  const nothingLeft = async () => {
    await settled();
    expect(await AsyncStorage.getAllKeys()).toEqual(['installed']);
    await waitFor(() => expect(keychain.size).toBe(0));
    expect(mockSeen.answers.getQueryCache().getAll()).toEqual([]);
  };

  test.each([[true, DONE], [false, GOING]])('done and under way both end on Welcome: done is %s', async (done, words) => {
    const server = serveMaya({}, { [DELETE]: { body: { done } } });
    await toCode();
    await AsyncStorage.multiSet([['draft:new', 'half a mess'], ['draft:c1', 'more'], ['device', 'ExponentPushToken[x]'], ['answers', 'numbers']]);
    const off = jest.mocked(notifications.unregisterForNotificationsAsync).mockClear();
    await sendIt();
    await at('/welcome');
    expect(await text(words)).toBeOnTheScreen();
    expect(say).toHaveBeenCalledWith(words);
    expect(screen.queryByText(SIGNED_OUT)).toBeNull();
    expect(router.canGoBack()).toBe(false);
    await nothingLeft();
    await waitFor(() => expect(off).toHaveBeenCalled());
    // The server already ended the pass.
    expect(ended()).toEqual([]);
    expect(server.to('POST /api/app/leave')).toEqual([]);
    expect(server.to(DELETE)).toHaveLength(1);
  });

  test('the next person sees nothing of it', async () => {
    serveMaya({}, { 'POST /api/app/enter': { body: { pass: 'pms_sam' } } });
    await toCode();
    await sendIt();
    await at('/welcome');
    await act(() => mockSeen.session.enter('sam@shop.example', '123456'));
    await at('/');
    await act(() => mockSeen.session.leave());
    await at('/welcome');
    expect(screen.queryByText(DONE)).toBeNull();
  });

  test('a second person isn’t held up by the code the first one asked for', async () => {
    const server = serveMaya({}, { 'POST /api/app/enter': { body: { pass: 'pms_sam' } } });
    await toCode();
    await act(() => mockSeen.session.leave());
    await at('/welcome');
    await act(() => mockSeen.session.enter('sam@shop.example', '123456'));
    await at('/');
    await act(() => router.push('/delete'));
    await askForCode();
    await waitFor(() => expect(server.to(CODE)).toHaveLength(2));
  });

  // The server ends every pass at once, and answers up to 20 seconds later.
  test('another request that hears the pass is over doesn’t take the words away', async () => {
    const deletion = held();
    serveMaya({}, { [DELETE]: deletion.ask, 'GET /api/other': OVER });
    await toCode();
    await sendIt();
    await act(async () => { await api.get('/api/other').catch(() => {}); });
    expect(screen).toHavePathname('/delete');
    await deletion.answer({ body: { done: false } });
    await at('/welcome');
    expect(await text(GOING)).toBeOnTheScreen();
    await nothingLeft();
  });

  // What the iPhone is told about the page on top.
  const wayBack = () => {
    type Node = { type: string; props: Record<string, unknown>; children: (Node | string)[] | null };
    const all = (node: Node | string): Node[] => (typeof node === 'string' ? [] : [node, ...(node.children ?? []).flatMap(all)]);
    const nodes = [screen.toJSON()].flat().flatMap((node) => all(node as unknown as Node));
    const has = (type: RegExp, prop: string, value: boolean) => nodes.filter(({ type: one, props }) => type.test(one) && props[prop] === value).length;
    // Account is a sheet with its pages inside it. Swiping down closes the sheet, so that counts as well.
    return { swipe: has(/^RNS(Modal)?Screen$/, 'gestureEnabled', false) === 0, sheet: has(/^RNS(Modal)?Screen$/, 'gestureEnabled', false) < 2, arrow: has(/HeaderConfig$/, 'hideBackButton', true) === 0 };
  };

  test('while it’s being sent there’s no way back, and it says what’s going on', async () => {
    const deletion = held();
    serveMaya({}, { [DELETE]: deletion.ask, 'GET /api/account': { body: { email: EMAIL } } });
    await toCode();
    expect(wayBack()).toEqual({ swipe: true, sheet: true, arrow: true });
    await sendIt();
    expect(await text('We’re deleting your account. This can take a moment.')).toBeOnTheScreen();
    expect(wayBack()).toEqual({ swipe: false, sheet: false, arrow: false });
    await deletion.answer({ status: 400, body: { problem: WRONG } });
    expect(await screen.findByRole('alert')).toHaveTextContent(WRONG);
    expect(wayBack()).toEqual({ swipe: true, sheet: true, arrow: true });
    expect(alerts).not.toHaveBeenCalled();
  });

  test('someone who left anyway hears once that the code was wrong', async () => {
    const deletion = held();
    serveMaya({}, { [DELETE]: deletion.ask });
    await toCode();
    await sendIt();
    await act(() => router.dismissTo('/'));
    await deletion.answer({ status: 400, body: { problem: WRONG } });
    expect(alerts.mock.calls).toEqual([['Your account is still here', WRONG]]);
    expect(await AsyncStorage.getItem('deleting')).toBeNull();
  });

  test('it also ends well after leaving the screen', async () => {
    const deletion = held();
    serveMaya({}, { [DELETE]: deletion.ask });
    await open('/account');
    await press('Delete account');
    await askForCode();
    await screen.findByLabelText('Your code');
    await sendIt();
    await act(() => router.back());
    await at('/account');
    await deletion.answer({ body: { done: true } });
    await at('/welcome');
    expect(await text(DONE)).toBeOnTheScreen();
  });

  test('an answer after signing out says nothing to whoever is next', async () => {
    const deletion = held();
    serveMaya({}, { [DELETE]: deletion.ask, 'POST /api/app/enter': { body: { pass: 'pms_sam' } } });
    await toCode();
    await sendIt();
    await act(() => mockSeen.session.leave());
    await act(() => mockSeen.session.enter('sam@shop.example', '123456'));
    await deletion.answer({ body: { done: true } });
    expect(mockSeen.session.state).toBe('in');
    expect(keychain.get('pass')?.value).toBe('pms_sam');
  });

  test('a pass that had already ended is an ordinary sign-out', async () => {
    serveMaya({}, { [DELETE]: OVER });
    await toCode();
    await AsyncStorage.setItem('draft:new', 'half a mess');
    await sendIt();
    await at('/welcome');
    expect(await text(SIGNED_OUT)).toBeOnTheScreen();
    await waitFor(() => expect(keychain.size).toBe(0));
    expect(await AsyncStorage.getItem('draft:new')).toBe('half a mess');
    expect(await AsyncStorage.getItem('deleting')).toBeNull();
  });
});

describe('a lost answer is checked', () => {
  const HERE = { body: { email: EMAIL, biller: null } };
  // Counts from the moment the deletion is sent, because the page reads the account too.
  const lost = (account: Answer, how: Answer = { body: { state: 'going' } }, deletions: Answer[] = []) => {
    const now: { sent: boolean; account: Answer; how: Answer; enter?: Answer } = { sent: false, account, how };
    const answer = (one: Answer, body: unknown) => (typeof one === 'function' ? one(body) : one);
    const server = serveMaya({}, {
      'GET /api/account': (body) => answer(now.sent ? now.account : HERE, body),
      'GET /api/other': OVER,
      'POST /api/app/enter': (body) => (now.enter ? answer(now.enter, body) : (body as { code: string }).code === '000000' ? { status: 400, body: { problem: WRONG } } : { body: { id: 'maya-2', pass: PASS, seconds: 31536000 } }),
      [DELETE]: (body) => { now.sent = true; return answer(deletions.shift() ?? noSignal, body); },
      [HOW]: (body) => answer(now.how, body),
    });
    return { ...server, now };
  };
  const unsure = async (...given: Parameters<typeof lost>) => {
    const server = lost(...given);
    await toCode();
    await AsyncStorage.setItem('draft:new', 'half a mess');
    await sendIt();
    return server;
  };

  test.each([['done', DONE], ['going', GOING]])('the pass is over, and the server says %s', async (state, words) => {
    const server = await unsure(OVER, { body: { state } });
    await at('/welcome');
    expect(await text(words)).toBeOnTheScreen();
    await settled();
    expect(await AsyncStorage.getAllKeys()).toEqual(['installed']);
    expect(server.to(DELETE)).toHaveLength(1);
    // Asked about the same deletion, and without a pass.
    expect(server.to(HOW).map(({ body, pass }) => [body, pass])).toEqual([[{ id: server.to(DELETE)[0].body.id }, undefined]]);
  });

  test('the pass is over for another reason: an ordinary sign-out that keeps the drafts', async () => {
    await unsure(OVER, { body: { state: 'unknown' } });
    await at('/welcome');
    expect(await text(SIGNED_OUT)).toBeOnTheScreen();
    await settled();
    expect(await AsyncStorage.getItem('draft:new')).toBe('half a mess');
    expect(await AsyncStorage.getItem('deleting')).toBeNull();
  });

  test.each([['no signal', noSignal], ['an older server', OVER], ['an odd answer', { body: { state: 'maybe' } }]] as [string, Answer][])('the pass is over and nobody can say why (%s): it says it doesn’t know, until it does', async (_, how) => {
    const server = await unsure(OVER, how);
    await at('/welcome');
    expect(await text(NOT_KNOWN)).toBeOnTheScreen();
    expect(screen.queryByText(SIGNED_OUT)).toBeNull();
    await settled();
    expect(await AsyncStorage.getItem('draft:new')).toBe('half a mess');
    await press('Check again');
    expect(await text(NOT_KNOWN)).toBeOnTheScreen();
    // It's asked again at the next start too.
    await screen.unmount();
    await open('/');
    await at('/welcome');
    expect(await text(NOT_KNOWN)).toBeOnTheScreen();
    server.now.how = { body: { state: 'done' } };
    await press('Check again');
    expect(await text(DONE)).toBeOnTheScreen();
    await settled();
    expect(await AsyncStorage.getAllKeys()).toEqual(['installed']);
  });

  test('starting without any signal after that says it doesn’t know either', async () => {
    const server = await unsure(OVER, noSignal);
    await at('/welcome');
    await settled();
    await screen.unmount();
    server.now.account = noSignal;
    await open('/');
    await at('/welcome');
    expect(await text(NOT_KNOWN)).toBeOnTheScreen();
    server.now.how = { body: { state: 'going' } };
    await comeBack();
    expect(await text(GOING)).toBeOnTheScreen();
  });

  test('a sign-in that goes wrong leaves the question open', async () => {
    const server = await unsure(OVER, noSignal);
    await at('/welcome');
    await text(NOT_KNOWN);
    await act(() => mockSeen.session.enter(EMAIL, '000000').catch(() => {}));
    expect(mockSeen.session.state).toBe('out');
    server.now.how = { body: { state: 'done' } };
    await press('Check again');
    expect(await text(DONE)).toBeOnTheScreen();
  });

  test('signing in works while it isn’t known, and ends the question', async () => {
    const server = await unsure(OVER, noSignal);
    await at('/welcome');
    await text(NOT_KNOWN);
    server.now.account = HERE;
    await act(() => mockSeen.session.enter(EMAIL, '123456'));
    await at('/');
    await settled();
    expect(await AsyncStorage.getItem('deleting')).toBeNull();
    // It's another account with the same email, so what was half typed in the old one is gone.
    expect(await AsyncStorage.getItem('draft:new')).toBeNull();
    const asked = server.to(HOW).length;
    await comeBack();
    expect(server.to(HOW)).toHaveLength(asked);
    expect(mockSeen.session.state).toBe('in');
  });

  test('the pass still works: the account is still there, and only a tap asks again', async () => {
    const server = await unsure(HERE);
    expect(await screen.findByRole('alert')).toHaveTextContent('That didn’t go through, and your account is still here. Try again.');
    expect(screen.queryByText('No connection. Try again.')).toBeNull();
    expect(field().props.value).toBe('123456');
    await comeBack();
    await act(() => jest.advanceTimersByTimeAsync(60_000));
    expect(server.to(DELETE)).toHaveLength(1);
    await press('Delete my account');
    await waitFor(() => expect(server.to(DELETE)).toHaveLength(2));
    // The first can still arrive, so the answer has to be about both.
    const [first, second] = server.to(DELETE).map(({ body }) => body.id);
    expect(second).toBe(first);
  });

  test('trouble at the server is checked too', async () => {
    const server = serveMaya({}, { [DELETE]: { status: 502, body: { problem: 'Something broke on our side. Try again.' } } });
    await toCode();
    const before = server.to('GET /api/account').length;
    await sendIt();
    expect(await screen.findByRole('alert')).toHaveTextContent(/your account is still here/);
    expect(server.to('GET /api/account').length).toBe(before + 1);
  });

  test('without any answer it says it doesn’t know, and offers to check, not to delete again', async () => {
    const server = await unsure(noSignal);
    expect(await screen.findByRole('alert')).toHaveTextContent(NOT_KNOWN);
    expect(screen.queryByRole('button', { name: 'Delete my account' })).toBeNull();
    await press('Check again');
    expect(await screen.findByRole('alert')).toHaveTextContent(NOT_KNOWN);
    server.now.account = HERE;
    await press('Check again');
    expect(await screen.findByRole('alert')).toHaveTextContent(/your account is still here/);
    expect(button('Delete my account')).toBeOnTheScreen();
    expect(server.to(DELETE)).toHaveLength(1);
  });

  test('coming back to the app finds the account still there: the page says so by itself', async () => {
    const server = await unsure(noSignal);
    await screen.findByRole('button', { name: 'Check again' });
    server.now.account = HERE;
    await comeBack();
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(/your account is still here/));
    expect(button('Delete my account')).toBeOnTheScreen();
    expect(alerts).not.toHaveBeenCalled();
  });

  test('the same after leaving the page: it’s said once', async () => {
    const server = await unsure(noSignal);
    await screen.findByRole('button', { name: 'Check again' });
    await act(() => router.back());
    await at('/account');
    server.now.account = HERE;
    await comeBack();
    await settled();
    expect(alerts.mock.calls).toEqual([['Your account is still here', 'Deleting it didn’t go through. You can try again in Account.']]);
    await comeBack();
    expect(alerts).toHaveBeenCalledTimes(1);
  });

  // The request was only slow: it arrives after the app said that the account is still here.
  const late = async (server: Awaited<ReturnType<typeof unsure>>) => {
    server.now.account = OVER;
    await act(async () => { await api.get('/api/other').catch(() => {}); });
    await at('/welcome');
    expect(await text(GOING)).toBeOnTheScreen();
    expect(screen.queryByText(SIGNED_OUT)).toBeNull();
    await settled();
    expect(await AsyncStorage.getAllKeys()).toEqual(['installed']);
  };

  test('a deletion that arrives after “still here” is still told as one', async () => {
    const server = await unsure(HERE);
    expect(await screen.findByRole('alert')).toHaveTextContent(/your account is still here/);
    await late(server);
  });

  test('the same after starting again, and “still here” isn’t said twice', async () => {
    const server = await unsure(HERE);
    expect(await screen.findByRole('alert')).toHaveTextContent(/your account is still here/);
    await settled();
    await screen.unmount();
    await open('/');
    await at('/');
    await comeBack();
    await settled();
    expect(alerts).not.toHaveBeenCalled();
    await late(server);
  });

  test('a wrong code after that changes nothing about the first try', async () => {
    const server = await unsure(HERE, undefined, [noSignal, { status: 400, body: { problem: WRONG } }]);
    expect(await screen.findByRole('alert')).toHaveTextContent(/your account is still here/);
    await sendIt('654321');
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(WRONG));
    await late(server);
  });

  test('signing out by choice ends the question', async () => {
    await unsure(HERE);
    expect(await screen.findByRole('alert')).toHaveTextContent(/your account is still here/);
    await act(() => mockSeen.session.leave());
    await settled();
    expect(await AsyncStorage.getItem('deleting')).toBeNull();
  });

  test('the app and the signal coming back at once say it once', async () => {
    const server = await unsure(noSignal);
    await screen.findByRole('button', { name: 'Check again' });
    await act(() => router.back());
    await at('/account');
    server.now.account = HERE;
    await act(async () => {
      jest.mocked(AppState.addEventListener).mock.calls.forEach(([, heard]) => heard('active'));
      signal(true);
    });
    await settled();
    expect(alerts).toHaveBeenCalledTimes(1);
  });

  test('a tap on “Check again” while the app is already checking says it once', async () => {
    const server = await unsure(noSignal);
    await screen.findByRole('button', { name: 'Check again' });
    const check = held();
    server.now.account = check.ask;
    await comeBack();
    const asked = server.to('GET /api/account').length;
    say.mockClear();
    await press('Check again');
    await check.answer(HERE);
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(/your account is still here/));
    expect(server.to('GET /api/account')).toHaveLength(asked);
    expect(say.mock.calls.filter(([words]) => /still here/.test(words))).toHaveLength(1);
    expect(alerts).not.toHaveBeenCalled();
  });

  test('leaving the page during “Check again” still says how it ended', async () => {
    const server = await unsure(noSignal);
    const check = held();
    server.now.account = check.ask;
    await press('Check again');
    await act(() => router.back());
    await at('/account');
    await check.answer(HERE);
    await settled();
    expect(alerts).toHaveBeenCalledTimes(1);
  });

  // A check from before the deletion was sent, whose answer comes `when`.
  test.each(['while it’s being sent', 'after its answer got lost'])('an older check says nothing about a newer deletion: %s', async (when) => {
    const deletion = held();
    const server = await unsure(noSignal, undefined, [noSignal, deletion.ask]);
    await screen.findByRole('button', { name: 'Check again' });
    await act(() => router.back());
    await at('/account');
    await press('Delete account');
    await askForCode();
    await screen.findByLabelText('Your code');
    // Everything that reads the account now waits.
    const old = held();
    server.now.account = old.ask;
    await comeBack();
    expect(old.waiting.length).toBeGreaterThan(0);
    await sendIt();
    if (when.startsWith('while')) await old.answer(HERE);
    server.now.account = noSignal;
    await deletion.answer(new TypeError('Network request failed'));
    await screen.findByRole('button', { name: 'Check again' });
    await old.answer(HERE);
    await settled();
    expect(screen.getByRole('alert')).toHaveTextContent(NOT_KNOWN);
    expect(button('Check again')).toBeOnTheScreen();
    expect(alerts).not.toHaveBeenCalled();
    // Still an open question at the next start.
    expect(await AsyncStorage.getItem('deleting')).toBe(server.to(DELETE)[0].body.id);
  });

  test('“Check again” asks anew, and doesn’t wait for a check from before the deletion was sent', async () => {
    const server = await unsure(noSignal);
    await screen.findByRole('button', { name: 'Check again' });
    await act(() => router.back());
    await at('/account');
    await press('Delete account');
    await askForCode();
    await screen.findByLabelText('Your code');
    const old = held();
    server.now.account = old.ask;
    await comeBack();
    server.now.account = noSignal;
    await sendIt();
    await screen.findByRole('button', { name: 'Check again' });
    server.now.account = HERE;
    await press('Check again');
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(/your account is still here/));
    expect(old.waiting.length).toBeGreaterThan(0);
  });

  test('hearing that it’s done doesn’t cancel a sign-in that’s going on', async () => {
    const server = await unsure(OVER, noSignal);
    await at('/welcome');
    await text(NOT_KNOWN);
    const entering = held();
    server.now.enter = entering.ask;
    let isIn: Promise<void>;
    await act(async () => { isIn = mockSeen.session.enter(EMAIL, '123456'); });
    server.now.how = { body: { state: 'done' } };
    await comeBack();
    await settled();
    server.now.account = HERE;
    await entering.answer({ body: { id: 'maya-2', pass: 'pms_new' } });
    await act(() => isIn);
    expect(mockSeen.session.state).toBe('in');
    expect(keychain.get('pass')?.value).toBe('pms_new');
    await settled();
    expect(await AsyncStorage.getItem('draft:new')).toBeNull();
    expect(server.to('POST /api/app/leave')).toEqual([]);
  });

  test('once the server let someone in the question is over, also when the phone couldn’t keep them signed in', async () => {
    const server = await unsure(OVER, noSignal);
    await at('/welcome');
    await settled();
    jest.mocked(SecureStore.setItemAsync).mockRejectedValueOnce(new Error('full'));
    await act(() => mockSeen.session.enter(EMAIL, '123456').catch(() => {}));
    expect(mockSeen.session.state).toBe('out');
    expect(screen.queryByText(NOT_KNOWN)).toBeNull();
    expect(screen.queryByRole('button', { name: 'Check again' })).toBeNull();
    const asked = server.to(HOW).length;
    await comeBack();
    expect(server.to(HOW)).toHaveLength(asked);
  });

  test('“Check again” on Welcome is heard each time, also when nothing changed', async () => {
    const server = await unsure(OVER, noSignal);
    await at('/welcome');
    await text(NOT_KNOWN);
    const heard = (words: string) => say.mock.calls.filter(([said]) => said === words).length;
    say.mockClear();
    await press('Check again');
    expect(heard(NOT_KNOWN)).toBe(1);
    await press('Check again');
    expect(heard(NOT_KNOWN)).toBe(2);
    server.now.how = { body: { state: 'done' } };
    await press('Check again');
    await text(DONE);
    expect([heard(NOT_KNOWN), heard(DONE)]).toEqual([2, 1]);
  });

  test('a second try while the first is still open is about the same deletion', async () => {
    const server = await unsure(noSignal);
    await screen.findByRole('button', { name: 'Check again' });
    await act(() => router.back());
    await at('/account');
    await press('Delete account');
    await askForCode();
    await screen.findByLabelText('Your code');
    await sendIt();
    await settled();
    const [first, second] = server.to(DELETE).map(({ body }) => body.id);
    expect(second).toBe(first);
  });

  test('any request that hears the pass is over settles it', async () => {
    const server = await unsure(noSignal);
    await screen.findByRole('button', { name: 'Check again' });
    const asked = server.to('GET /api/account').length;
    await act(async () => { await api.get('/api/other').catch(() => {}); });
    await at('/welcome');
    expect(await text(GOING)).toBeOnTheScreen();
    expect(screen.queryByText(SIGNED_OUT)).toBeNull();
    expect(server.to('GET /api/account')).toHaveLength(asked);
  });

  // The app is closed before the answer.
  const closedTooSoon = async () => {
    const server = serveMaya({}, { [DELETE]: held().ask });
    await toCode();
    await AsyncStorage.setItem('draft:new', 'half a mess');
    await sendIt();
    await settled();
    const { id } = server.to(DELETE)[0].body;
    expect(await AsyncStorage.getItem('deleting')).toBe(id);
    await screen.unmount();
    return id;
  };
  const allOver = { 'GET /api/account': OVER, 'GET /api/today': OVER, 'GET /api/ads': OVER, 'GET /api/changes': OVER, 'GET /api/chats': OVER };

  test('closing the app before the answer: the next start finds out', async () => {
    const id = await closedTooSoon();
    const server = serveMaya({}, { ...allOver, [HOW]: { body: { state: 'done' } } });
    await open('/');
    await at('/welcome');
    expect(await text(DONE)).toBeOnTheScreen();
    await settled();
    expect(await AsyncStorage.getAllKeys()).toEqual(['installed']);
    expect(server.to(DELETE)).toEqual([]);
    expect(server.to(HOW).map(({ body }) => body)).toEqual([{ id }]);
  });

  // Such as deleting in airplane mode, and “Sign out everywhere” on the website days later.
  test('a deletion that never arrived and a pass that ended since is an ordinary sign-out', async () => {
    await closedTooSoon();
    serveMaya({}, allOver);
    await open('/');
    await at('/welcome');
    expect(await text(SIGNED_OUT)).toBeOnTheScreen();
    await settled();
    expect(screen.queryByText(GOING)).toBeNull();
    expect(await AsyncStorage.getItem('draft:new')).toBe('half a mess');
    expect(await AsyncStorage.getItem('deleting')).toBeNull();
  });

  test('the next start finds the account still there, and says so once', async () => {
    await closedTooSoon();
    serveMaya({}, { 'GET /api/gone': OVER });
    await open('/');
    await at('/');
    await settled();
    expect(alerts.mock.calls).toEqual([['Your account is still here', 'Deleting it didn’t go through. You can try again in Account.']]);
    await screen.unmount();
    await open('/');
    await at('/');
    await settled();
    expect(alerts).toHaveBeenCalledTimes(1);
    await act(async () => { await api.get('/api/gone').catch(() => {}); });
    await at('/welcome');
    expect(await text(SIGNED_OUT)).toBeOnTheScreen();
  });
});

test('the pass is never in normal storage', async () => {
  serveMaya({}, { [DELETE]: held().ask });
  await toCode();
  await sendIt();
  await settled();
  expect(await AsyncStorage.getItem('deleting')).not.toBeNull();
  expect(JSON.stringify(await AsyncStorage.multiGet(await AsyncStorage.getAllKeys()))).not.toContain(PASS);
});
