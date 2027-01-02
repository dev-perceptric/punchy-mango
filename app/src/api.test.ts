import { AppState } from 'react-native';

import { serve, noSignal } from '../test/phone';
import { api, Problem } from './api';

const problemOf = (path = '/api/x') => api.get(path).then(() => { throw new Error('It worked'); }, (problem) => problem as Problem);
const says = (status: number, body: unknown) => serve({ 'GET /api/x': { status, body } });

test('a price link never shows', async () => {
  says(400, { problem: 'You’ve used all 15 tasks on the Free plan this month. Paid plans have no task limit: https://punchymango.com/#pricing', code: 'plan' });
  expect(await problemOf()).toMatchObject({ message: 'That’s all your plan has for now.', code: 'plan', status: 400 });
});

test.each(['Look at https://punchymango.com/ads.', 'See www.shop.example', 'Go to punchymango.com.', 'Go to shop.example/sale', 'The page shop.example.com is broken.', 'Look at my-shop.co.uk', 'Write to help@shop.example or see shop.app'])('words with a web address never show: %s', async (problem) => {
  says(400, { problem });
  expect((await problemOf()).message).toBe('Something broke. Try again.');
});

test.each([
  'That’s a lot of codes. Try again in an hour.',
  'Emails to that address came back before, so we can’t send one. Use another address, or write to support@punchymango.com.',
  'It costs $1.50. Say yes first.',
  'That would be $4.50/day, over your limit of $4.00.',
  'Ask first.last.com+ads@my-shop.co.uk.',
  'Commas, company names, e.g. Coca Cola, and 3.5 stars are fine.Really.',
])('the server’s other words show as they are: %s', async (problem) => {
  says(429, { problem, code: 'slow' });
  expect(await problemOf()).toMatchObject({ message: problem, code: 'slow', status: 429 });
});

test('an answer that isn’t ours, such as a hotel’s sign-in page, is a problem', async () => {
  serve();
  globalThis.fetch = jest.fn(async () => new Response('<html>Welcome to our hotel</html>')) as typeof fetch;
  expect(await problemOf()).toMatchObject({ message: 'Something broke. Try again.', status: 200 });
});

test('no signal is a problem with its own words', async () => {
  serve({ 'GET /api/x': noSignal });
  expect(await problemOf()).toMatchObject({ message: 'No connection. Try again.', code: 'offline', status: 0 });
});

const always = [...jest.mocked(AppState.addEventListener).mock.calls];
const becomes = (state: 'active' | 'background') => always.forEach(([, heard]) => heard(state));

describe('a request that hangs', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());
  const hang = () => {
    const signals: AbortSignal[] = [];
    globalThis.fetch = jest.fn((_: string, { signal }: RequestInit) => { signals.push(signal!); return new Promise(() => {}); }) as unknown as typeof fetch;
    return signals;
  };

  test.each([['reading', () => api.get('/api/x'), 30_000], ['changing something', () => api.post('/api/x'), 60_000]] as const)('%s is given up on, as an answer that got lost', async (_, ask, ms) => {
    const signals = hang();
    const ended = jest.fn();
    ask().catch(ended);
    await jest.advanceTimersByTimeAsync(ms - 1);
    expect(ended).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(1);
    expect(ended).toHaveBeenCalledWith(expect.objectContaining({ status: 0, code: 'offline' }));
    expect(signals.map(({ aborted }) => aborted)).toEqual([true]);
    expect(jest.getTimerCount()).toBe(0);
  });

  test('photos get longer, as a slow line needs it', async () => {
    const lost = jest.fn();
    globalThis.fetch = jest.fn(() => new Promise(() => {})) as never;
    api.post('/api/make', { pictures: ['x'.repeat(6e6)] }).catch(lost);
    await jest.advanceTimersByTimeAsync(150_000);
    expect(lost).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(20_000);
    expect(lost).toHaveBeenCalled();
  });

  test('a chat message only has to begin in time: the answer takes as long as it takes', async () => {
    const signals = hang();
    const ended = jest.fn();
    api.stream('/api/chat', {}, new AbortController().signal).catch(ended);
    await jest.advanceTimersByTimeAsync(60_000);
    expect(ended).toHaveBeenCalledWith(expect.objectContaining({ status: 0, code: 'offline' }));
    expect(signals[0].aborted).toBe(true);
    serve({ 'POST /api/chat': { parts: new ReadableStream() } });
    expect(await api.stream('/api/chat', {}, new AbortController().signal)).toHaveProperty('events');
    expect(jest.getTimerCount()).toBe(0);
  });

  test('time in the background doesn’t count, and an answer that waited gets a moment', async () => {
    hang();
    const ended = jest.fn();
    api.get('/api/x').catch(ended);
    await jest.advanceTimersByTimeAsync(29_999);
    becomes('background');
    await jest.advanceTimersByTimeAsync(600_000);
    expect(ended).not.toHaveBeenCalled();
    becomes('active');
    await jest.advanceTimersByTimeAsync(4_999);
    expect(ended).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(1);
    expect(ended).toHaveBeenCalledWith(expect.objectContaining({ status: 0, code: 'offline' }));
    expect(jest.getTimerCount()).toBe(0);
  });

  test('a chat request gets the full wait again after time in the background', async () => {
    hang();
    const ended = jest.fn();
    api.stream('/api/chat', {}, new AbortController().signal).catch(ended);
    await jest.advanceTimersByTimeAsync(59_999);
    becomes('background');
    await jest.advanceTimersByTimeAsync(600_000);
    becomes('active');
    await jest.advanceTimersByTimeAsync(59_999);
    expect(ended).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(1);
    expect(ended).toHaveBeenCalledWith(expect.objectContaining({ status: 0, code: 'offline' }));
    expect(jest.getTimerCount()).toBe(0);
  });

  test('a chat answer that isn’t a stream has to be whole in time', async () => {
    globalThis.fetch = jest.fn(async () => ({ ok: true, status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), text: () => new Promise(() => {}) })) as unknown as typeof fetch;
    const ended = jest.fn();
    api.stream('/api/chat', {}, new AbortController().signal).catch(ended);
    await jest.advanceTimersByTimeAsync(60_000);
    expect(ended).toHaveBeenCalledWith(expect.objectContaining({ status: 0, code: 'offline' }));
  });

  test('leaving a chat still stops its answer', async () => {
    const signals = hang();
    const leave = new AbortController();
    api.stream('/api/chat', {}, leave.signal).catch(() => {});
    leave.abort();
    expect(signals[0].aborted).toBe(true);
    await jest.advanceTimersByTimeAsync(60_000);
  });
});

test('each way of asking sends what it should', async () => {
  const server = serve({ 'GET /api/x': { body: { a: 1, later: true } }, 'POST /api/x': {}, 'DELETE /api/x': {} });
  expect(await api.get('/api/x')).toEqual({ a: 1, later: true });
  await api.post('/api/x', { b: 2 });
  await api.remove('/api/x', { c: 3 });
  expect(server.asked).toEqual([
    { what: 'GET /api/x', body: undefined, pass: undefined },
    { what: 'POST /api/x', body: { b: 2 }, pass: undefined },
    { what: 'DELETE /api/x', body: { c: 3 }, pass: undefined },
  ]);
});
