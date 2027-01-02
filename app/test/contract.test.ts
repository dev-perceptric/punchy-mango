import { randomUUID } from 'node:crypto';
import { fork, type ChildProcess } from 'node:child_process';
import { request } from 'node:http';
import { join } from 'node:path';

import { agreeText } from '../src/agreeText';
import type { api as Api, endPass as EndPass, onPassEnded as OnPassEnded, setPass as SetPass, takePass as TakePass } from '../src/api';
import type * as ChangeWords from '../src/changeWords';
import type { About, Account, Ads, Change, Changes, Chat, ChatEvent, Chats, CodeSent, ConnectPage, Creation, Creations, Entered, Made, MakeCard, NewLimit, Price, PurchaseTaken, Sent, Studio, TodayAnswer } from '../src/types';

// The real api.ts against the real server. Each task adds the routes its screens use.
let server: ChildProcess;
let home: string;
let api: typeof Api;
let setPass: typeof SetPass;
let onPassEnded: typeof OnPassEnded;
let endPass: typeof EndPass;
let takePass: typeof TakePass;
let words: typeof ChangeWords;
const mails: { to: string; text: string }[] = [];

// The app's own fetch is part of the iPhone, so Node asks instead.
const ask = (url: string, { method, headers, body }: RequestInit) => new Promise<Response>((done, fail) => {
  // Node leaves the length out for a DELETE, and an iPhone doesn't.
  const length = body ? { 'Content-Length': String(Buffer.byteLength(String(body))) } : {};
  const asked = request(url, { method, headers: { ...(headers as Record<string, string>), ...length } }, async (answer) => {
    const kind = answer.headers['content-type'] ?? '';
    if (kind.startsWith('text/event-stream')) {
      const body = new ReadableStream<Uint8Array>({ start(line) { answer.on('data', (part) => line.enqueue(new Uint8Array(part))).on('end', () => line.close()); } });
      return done({ ok: true, status: 200, headers: new Headers({ 'Content-Type': kind }), body } as unknown as Response);
    }
    let text = '';
    for await (const part of answer.setEncoding('utf8')) text += part;
    done(new Response(text, { status: answer.statusCode }));
  });
  asked.on('error', fail);
  asked.end(body);
});

beforeAll(async () => {
  globalThis.fetch = ask as typeof fetch;
  // Nothing of this computer's settings goes along, so a key that happens to be set is never used.
  server = fork(join(__dirname, 'server.mjs'), { env: { PATH: process.env.PATH, NODE_ENV: 'test' }, execArgv: ['--no-warnings'] });
  const url = await new Promise<string>((found, fail) => {
    server.on('message', (said: { url?: string; held?: true; to: string; text: string }) => { if (said.url) found(said.url); else if (!said.held) mails.push(said); });
    server.on('exit', (status) => fail(new Error(`The server stopped with ${status}`)));
  });
  home = url;
  jest.doMock('../src/server', () => ({ SERVER: url }));
  ({ api, endPass, setPass, takePass, onPassEnded } = require('../src/api'));
  words = require('../src/changeWords');
});
// The server removes its folder when the test lets go of it.
afterAll(() => new Promise((done) => { server.on('exit', done); server.disconnect(); }));

// The email comes another way than the server's answer, so it can be a moment later. Each one is read once.
const codeFor = async (email: string): Promise<string> => {
  const mail = mails.find(({ to }) => to === email);
  if (mail) {
    mails.splice(mails.indexOf(mail), 1);
    return /\d{6}/.exec(mail.text)![0];
  }
  await new Promise((done) => setTimeout(done, 5));
  return codeFor(email);
};
const enter = async (email: string) => {
  await api.post('/api/code', { email });
  return api.post<Entered>('/api/app/enter', { email, code: await codeFor(email) });
};

/** For what no route does. The answer comes after it's done. */
const tell = (what: object) => new Promise<{ devices?: string[][] }>((done) => { server.once('message', done); server.send(what); });

test('the server says which versions still work', async () => {
  const { oldest, make, buy } = await api.get<About>('/api/app/about');
  expect(oldest).toMatch(/^\d+\.\d+\.\d+$/);
  expect(make).toBe(true);
  expect(buy).toBe(true);
});

test('signing in, seeing the account and signing out', async () => {
  const email = 'maya@shop.example';
  expect(await api.post<CodeSent>('/api/code', { email: ' Maya@Shop.example ' })).toEqual({ email });
  const { pass } = await api.post<Entered>('/api/app/enter', { email, code: await codeFor(email) });
  expect(pass).toMatch(/^pms_/);
  setPass(pass);
  expect((await api.get<Account>('/api/account')).email).toBe(email);
  expect(await api.post('/api/app/leave')).toEqual({});

  const ended = jest.fn();
  onPassEnded(ended);
  const asked = await Promise.allSettled([1, 2, 3].map(() => api.get('/api/account')));
  expect(asked.map((one) => one.status === 'rejected' && one.reason.status)).toEqual([401, 401, 401]);
  expect(ended).toHaveBeenCalledTimes(1);
});

test('the words for what goes wrong come from the server', async () => {
  await expect(api.post('/api/code', { email: 'maya' })).rejects.toMatchObject({ status: 400, message: 'That doesn’t look like an email address.' });
  const email = 'sam@shop.example';
  await api.post('/api/code', { email });
  await expect(api.post('/api/code', { email })).rejects.toMatchObject({ status: 429, code: 'slow' });
  const wrong = (await codeFor(email)) === '000000' ? '000001' : '000000';
  await expect(api.post('/api/app/enter', { email, code: wrong })).rejects.toMatchObject({ status: 400, message: 'That code isn’t right, or it’s too old. Ask for a new one if it keeps happening.' });
});

test('each person has their own account', async () => {
  const first = await enter('kim@shop.example');
  const second = await enter('lee@shop.example');
  setPass(first.pass);
  expect((await api.get<Account>('/api/account')).email).toBe('kim@shop.example');
  setPass(second.pass);
  expect((await api.get<Account>('/api/account')).email).toBe('lee@shop.example');
});

test('connecting an ad platform, seeing it and disconnecting it', async () => {
  const { pass } = await enter('ana@shop.example');
  setPass(pass);
  const before = await api.get<Ads>('/api/ads');
  expect(before.platforms).toHaveLength(10);
  expect(before.platforms[0]).toEqual({ id: 'metaads', name: 'Meta', also: 'Facebook and Instagram', logins: [] });
  expect(before).toMatchObject({ adAccounts: [], asleep: false, plan: { adAccounts: 1 } });

  const { url } = await api.post<ConnectPage>('/api/ads/connect', { platform: 'metaads', app: true });
  expect(url).toMatch(/^https:/);
  expect(new URL(new URL(url).searchParams.get('back')!).pathname).toBe('/app/connected');

  const { platforms, adAccounts } = await api.get<Ads>('/api/ads');
  const [login] = platforms[0].logins;
  expect(login).toEqual({ id: expect.any(String), name: 'sunny', ok: true });
  expect(adAccounts).toEqual([expect.objectContaining({ platform: platforms[0].name, name: 'Hot sauce', used: true })]);

  await expect(api.post('/api/ads/connect', { platform: 'googleads', app: true })).rejects.toMatchObject({ status: 400, code: 'plan', message: 'That’s all your plan has for now.' });

  // Someone else can't disconnect it.
  setPass((await enter('ben@shop.example')).pass);
  await expect(api.remove(`/api/ads/logins/${login.id}`)).rejects.toMatchObject({ status: 400 });

  setPass(pass);
  expect(await api.remove(`/api/ads/logins/${login.id}`)).toEqual({});
  expect((await api.get<Ads>('/api/ads')).platforms[0].logins).toEqual([]);
});

test('the plan, the connected AI apps, which ad accounts are in use and the daily limit', async () => {
  const { pass } = await enter('ola@shop.example');
  setPass(pass);
  await api.post('/api/ads/connect', { platform: 'metaads', app: true });
  await tell({ pass, app: 'Claude' });
  const { plan, connections } = await api.get<Account>('/api/account');
  expect(plan).toMatchObject({ id: 'free', name: 'Free', messages: 30, messagesUsed: 0, monthly: expect.any(Number), monthlyLeft: expect.any(Number), own: expect.any(Number), next: expect.any(Number) });
  expect(plan!.next).toBeGreaterThan(Date.now());
  expect(connections).toEqual([{ id: expect.any(String), name: 'Claude' }]);
  expect(await api.post('/api/account/unlink', { id: connections![0].id })).toEqual({});
  expect((await api.get<Account>('/api/account')).connections).toEqual([]);

  const { adAccounts: [one], dailyLimit } = await api.get<Ads>('/api/ads');
  expect(dailyLimit).toBe(50);
  expect(one).toEqual(expect.objectContaining({ name: 'Hot sauce', currency: 'USD', used: true }));
  expect(await api.post('/api/ads/use', { id: one.id, used: false })).toEqual({});
  expect((await api.get<Ads>('/api/ads')).adAccounts[0].used).toBe(false);
  expect(await api.post('/api/ads/use', { id: one.id, used: true })).toEqual({});

  expect(await api.post<NewLimit>('/api/ads/limit', { amount: 33.339 })).toEqual({ dailyLimit: 33.34 });
  expect((await api.get<Ads>('/api/ads')).dailyLimit).toBe(33.34);
  for (const amount of [-1, 100_001]) await expect(api.post('/api/ads/limit', { amount })).rejects.toMatchObject({ status: 400, message: 'Pick a limit from 0 to 100,000.' });
});

test('a phone is on the list from signing in until signing out', async () => {
  const { pass } = await enter('ivy@shop.example');
  setPass(pass);
  const token = 'ExponentPushToken[ivy-phone]';
  const devices = async () => (await tell({ pass, isOnList: true })).devices;
  expect(await api.post('/api/devices', { token, zone: 'Europe/Brussels' })).toEqual({});
  expect(await devices()).toEqual([[token, 'Europe/Brussels']]);
  expect(await api.remove('/api/devices', { token })).toEqual({});
  expect(await devices()).toEqual([]);
  await api.post('/api/devices', { token, zone: 'Europe/Brussels' });
  expect(await endPass(takePass()!, token)).toBe(true);
  expect(await devices()).toEqual([]);
});

describe('deleting the account', () => {
  const email = 'eva@shop.example';
  const mine = async () => {
    const entered = await enter(email);
    setPass(entered.pass);
    await api.post('/api/ads/connect', { platform: 'metaads', app: true });
    await api.get<Ads>('/api/ads');
    await api.post('/api/devices', { token: 'ExponentPushToken[eva-phone]', zone: 'Europe/Brussels' });
    await api.post('/api/chat/agree');
    return entered;
  };
  const askCode = async () => {
    expect(await api.post('/api/account/delete/code')).toEqual({});
    return codeFor(email);
  };
  // Each deletion has its own, as in the app.
  const newId = () => `${randomUUID()}-${randomUUID()}`;
  const otherThan = (code: string) => (code === '000000' ? '000001' : '000000');

  test('a whole one: a fresh code, a wrong one, and then nothing works or is left', async () => {
    const { pass, id: number } = await mine();
    const id = newId();
    expect((await api.get<Account>('/api/account')).biller).toBeNull();
    expect((await tell({ pass, isOnList: true })).devices).toHaveLength(1);
    const code = await askCode();
    await expect(api.post('/api/account/delete/code')).rejects.toMatchObject({ status: 429, code: 'slow' });
    await expect(api.post('/api/account/delete', { code: otherThan(code), id })).rejects.toMatchObject({ status: 400, message: 'That code isn’t right, or it’s too old. Ask for a new one if it keeps happening.' });
    expect((await api.get<Account>('/api/account')).email).toBe(email);

    expect(await api.howDeletionWent(id)).toEqual({ state: 'unknown' });
    expect(await api.post('/api/account/delete', { code, id })).toEqual({ done: true });
    expect(await api.howDeletionWent(id)).toEqual({ state: 'done' });
    expect((await tell({ pass, isOnList: true })).devices).toEqual([]);
    const ended = jest.fn();
    onPassEnded(ended);
    await expect(api.get('/api/account')).rejects.toMatchObject({ status: 401 });
    expect(ended).toHaveBeenCalledTimes(1);
    onPassEnded(null);

    // The same address starts again with nothing.
    await tell({ wait: 30_000 });
    const next = await enter(email);
    expect(next.id).toEqual(expect.any(String));
    expect(next.id).not.toBe(number);
    setPass(next.pass);
    expect((await api.get<Ads>('/api/ads')).platforms[0].logins).toEqual([]);
    expect(await api.get<Chats>('/api/chats')).toMatchObject({ agreed: false, chats: [] });
  });

  test('while a platform can’t be reached it’s under way, and signing in says so', async () => {
    await tell({ wait: 30_000 });
    await mine();
    const code = await askCode();
    await tell({ down: true });
    const id = newId();
    expect(await api.post('/api/account/delete', { code, id })).toEqual({ done: false });
    expect(await api.howDeletionWent(id)).toEqual({ state: 'going' });
    await expect(api.get('/api/account')).rejects.toMatchObject({ status: 401 });
    await tell({ wait: 30_000, down: false });
    await expect(enter(email)).rejects.toMatchObject({ status: 409, code: 'deleting', message: 'This account is being deleted. When that’s done, you can start a new one with the same email.' });
  });
});

test('today, and what waits for a yes', async () => {
  const { pass } = await enter('tia@shop.example');
  setPass(pass);
  const empty = await api.get<TodayAnswer>('/api/today');
  // A newer server also says whether it could check everything.
  expect(empty.unchecked ?? false).toBe(false);
  expect({ ...empty, unchecked: false }).toEqual({ days: 7, totals: [], missing: [], waiting: 0, alerts: [], checkedAt: expect.any(Number), watchedAt: null, unchecked: false });
  expect(await api.get<Changes>('/api/changes')).toEqual({ changes: [] });

  await api.post('/api/ads/connect', { platform: 'metaads', app: true });
  await api.get<Ads>('/api/ads');
  const hold = (asked: object[]) => tell({ pass, asked });
  await hold([{ action: 'pause', type: 'ad', id: 'ad1' }]);
  await hold([{ action: 'budget', type: 'campaign', id: 'c1', daily_budget: 30 }]);
  await hold([{ action: 'pause', type: 'campaign', id: 'c1' }]);

  expect(await api.get<TodayAnswer>('/api/today')).toMatchObject({ totals: [{ currency: 'USD', spend: 1132, results: 61 }], missing: [], waiting: 3, alerts: [] });
  const { changes } = await api.get<Changes>('/api/changes');
  const [pauseAll, raise, pause] = changes;
  // A newer server also says whether it can cost money.
  const { costs, ...rest } = pause;
  expect(costs ?? false).toBe(false);
  expect(rest).toEqual({ id: expect.any(String), text: 'Meta: Pause the ad “Old banner”', status: 'waiting', problem: null, at: expect.any(Number) } satisfies Change);
  // These words are all the app has to tell which ones can spend.
  expect(raise.text).toBe('Meta: Change the daily budget of “Taste test” from $20.00 to $30.00');
  expect(changes.map(({ text }) => words.canSpend({ text }))).toEqual([false, true, false]);

  const answer = async (how: 'approve' | 'drop', { id }: Change) => (await api.post<Changes>(`/api/ads/${how}`, { ids: [id] })).changes;
  // Someone else can't answer it, and it still waits.
  setPass((await enter('uma@shop.example')).pass);
  expect(await answer('approve', pause)).toMatchObject([{ id: pause.id, status: 'failed' }]);
  setPass(pass);
  expect(await answer('approve', pause)).toEqual([{ ...pause, status: 'done', at: expect.any(Number) }]);
  // Once more changes nothing.
  expect(await answer('approve', pause)).toMatchObject([{ id: pause.id, status: 'done' }]);
  expect(await answer('drop', pauseAll)).toMatchObject([{ id: pauseAll.id, status: 'dropped' }]);

  await api.post('/api/ads/limit', { amount: 10 });
  const [past] = await answer('approve', raise);
  expect(past.status).toBe('waiting');
  expect(words.problemOf(past)).toEqual({ words: expect.stringMatching(/^That could spend .* and your limit is \$10\.00\.$/), fix: 'limit' });

  const { platforms } = await api.get<Ads>('/api/ads');
  await api.remove(`/api/ads/logins/${platforms[0].logins[0].id}`);
  expect(words.problemOf((await answer('approve', raise))[0])).toMatchObject({ fix: 'connect' });
});

test('chat: saying yes first, an answer in parts, a card, and the same message again', async () => {
  const { pass } = await enter('zoe@shop.example');
  setPass(pass);
  await api.post('/api/ads/connect', { platform: 'metaads', app: true });
  await api.get<Ads>('/api/ads');
  const ask = async (more: object) => {
    const answer = await api.stream<Sent>('/api/chat', { key: 'k1', chat: null, text: 'How are my ads?', pay: false, ...more }, new AbortController().signal);
    if ('said' in answer) return answer;
    const events: ChatEvent[] = [];
    for await (const event of answer.events) events.push(event);
    return { events };
  };

  expect(await api.get<Chats>('/api/chats')).toMatchObject({ agreed: false, chats: [] });
  await expect(ask({})).rejects.toMatchObject({ status: 403, code: 'agree' });
  await api.post('/api/chat/agree');
  expect((await api.get<Chats>('/api/chats')).agreed).toBe(true);

  const { events } = (await ask({})) as { events: ChatEvent[] };
  const { chat, turn } = events[0];
  expect(events[0]).toEqual({ type: 'start', chat: expect.any(String), turn: expect.any(String) });
  expect(events.filter(({ type }) => type === 'text').map(({ text }) => text).join('')).toBe('It’s **done** 🌮.');
  expect(events.at(-1)).toMatchObject({ type: 'done' });
  // The same key is the same message: it says where the answer is, and isn't counted again.
  expect(await ask({})).toEqual({ said: { chat, turn } });

  const more = (await ask({ key: 'k2', chat, text: 'Pause the old one' })) as { events: ChatEvent[] };
  expect(more.events).toContainEqual({ type: 'tool', name: 'suggest_changes' });
  const cards = more.events.find(({ type }) => type === 'changes')!.changes!;
  expect(cards).toEqual([expect.objectContaining({ id: expect.any(String), text: 'Meta: Pause the ad “Old banner”', status: 'waiting' })]);
  // A card gets its buttons from this list.
  expect((await api.get<Changes>('/api/changes')).changes).toMatchObject([{ id: cards[0].id, status: 'waiting' }]);

  const broken = (await ask({ key: 'k3', chat, text: 'Break it' })) as { events: ChatEvent[] };
  expect(broken.events.at(-1)).toMatchObject({ type: 'problem', problem: expect.any(String) });

  const { title, turns } = await api.get<Chat>(`/api/chats/${chat}`);
  expect(title).toBe('How are my ads?');
  expect(turns.map(({ asked, status }) => [asked, status])).toEqual([['How are my ads?', 'done'], ['Pause the old one', 'done'], ['Break it', 'failed']]);
  expect(turns[0]).toEqual({ id: turn, asked: 'How are my ads?', shown: [{ type: 'text', text: 'It’s **done** 🌮.' }], status: 'done', problem: null, at: expect.any(Number) });
  expect(turns[1].shown).toContainEqual({ type: 'changes', changes: [expect.objectContaining({ id: cards[0].id })] });

  // Someone else can't see it.
  setPass((await enter('yan@shop.example')).pass);
  await expect(api.get(`/api/chats/${chat}`)).rejects.toMatchObject({ status: 404, code: 'missing' });
  setPass(pass);
  expect((await api.get<Chats>('/api/chats')).chats).toEqual([{ id: chat, title, at: expect.any(Number) }]);
  await api.remove(`/api/chats/${chat}`);
  await expect(ask({ key: 'k4', chat })).rejects.toMatchObject({ status: 404, code: 'missing', message: 'That chat isn’t here any more.' });

  // Taking back the yes: the server asks for it again, and the chats stay until they're deleted one by one.
  expect(await api.remove('/api/chat/agree')).toEqual({});
  expect((await api.get<Chats>('/api/chats')).agreed).toBe(false);
  await expect(ask({ key: 'k5' })).rejects.toMatchObject({ status: 403, code: 'agree' });
  await api.post('/api/chat/agree');

  // Two counted so far. The one that broke didn’t.
  for (let i = 0; i < 28; i++) await ask({ key: `many${i}` });
  await expect(ask({ key: 'last' })).rejects.toMatchObject({ status: 402, code: 'limit', message: expect.stringMatching(/^You’ve used your 30 messages\. You get new ones on \w+ \d+\.$/) });
});

test('chat: a message that costs credit takes it once, also when it’s sent twice', async () => {
  const { pass } = await enter('max@shop.example');
  setPass(pass);
  await new Promise((done) => { server.once('message', done); server.send({ pass, plan: 'plus' }); });
  await api.post('/api/chat/agree');
  const ask = async (key: string, pay = false) => {
    const answer = await api.stream<Sent>('/api/chat', { key, chat: null, text: 'How are my ads?', pay }, new AbortController().signal);
    if ('said' in answer) return answer.said;
    let start: ChatEvent | undefined;
    for await (const event of answer.events) start ??= event;
    return { chat: start!.chat, turn: start!.turn };
  };
  const credit = async () => {
    const { plan } = await api.get<{ plan: { id: string; monthlyLeft: number; own: number } }>('/api/account');
    expect(plan.id).toBe('plus');
    return plan.monthlyLeft + plan.own;
  };
  const before = await credit();
  for (let i = 0; i < 150; i++) await ask(`plan${i}`);
  expect(await credit()).toBe(before);
  await expect(ask('paid')).rejects.toMatchObject({ status: 402, code: 'limit', message: 'You’ve used your 150 messages. Go on for $0.10 each from your AI credit?' });
  expect(await credit()).toBe(before);
  // The app keeps the key of the message that was refused.
  const sent = await ask('paid', true);
  expect(await credit()).toBe(before - 10);
  expect(await ask('paid', true)).toEqual(sent);
  expect(await credit()).toBe(before - 10);
});

test('a picture from the chat: a card, one tap, and the chat shows what came of it', async () => {
  const { pass } = await enter('ivy@shop.example');
  setPass(pass);
  await tell({ pass, plan: 'plus' });
  await api.post('/api/ads/connect', { platform: 'metaads', app: true });
  await api.get<Ads>('/api/ads');
  await api.post('/api/chat/agree');
  const answer = await api.stream<Sent>('/api/chat', { key: 'p1', chat: null, text: 'Picture please', pay: false }, new AbortController().signal);
  const events: ChatEvent[] = [];
  if ('events' in answer) for await (const event of answer.events) events.push(event);
  const card = events.find(({ type }) => type === 'make') as MakeCard;
  expect(card).toEqual({ type: 'make', key: expect.stringMatching(/^[\w-]{1,100}$/), model: expect.any(String), ask: { prompt: 'A red bottle', shape: expect.any(String), size: expect.any(String) }, cents: expect.any(Number) });
  const inChat = async () => (await api.get<Chat>(`/api/chats/${events[0]!.chat}`)).turns[0]!.shown!.find((part) => part.type === 'make') as MakeCard;
  expect(await inChat()).toEqual({ ...card, made: null, problem: null });

  // What the card sends. The chat's yes isn't the one for making.
  const tap = { model: card.model, ...card.ask, pictures: [], key: card.key, cents: card.cents };
  expect((await api.post<Price>('/api/price', { model: card.model, ...card.ask, pictures: [] })).cents).toBe(card.cents);
  await expect(api.post('/api/make', tap)).rejects.toMatchObject({ status: 403, code: 'agree' });
  await api.post('/api/make/agree');
  const before = (await api.get<Creations>('/api/creations')).cents;
  const [one, two] = await Promise.all([api.post<Made>('/api/make', tap), api.post<Made>('/api/make', tap)]);
  expect(one.creation.id).toBe(two.creation.id);
  expect((await api.get<Creations>('/api/creations')).cents).toBe(before - card.cents!);
  expect((await inChat()).made).toMatchObject({ id: one.creation.id, key: card.key });
  while ((await inChat()).made!.status === 'working') await new Promise((done) => setTimeout(done, 5));
  expect((await inChat()).made).toMatchObject({ status: 'done', mime: 'image/png' });
  await api.remove(`/api/creations/${one.creation.id}`);
  expect(await inChat()).toMatchObject({ made: null, isGone: true });
});

test('making: the models, a price, one thing made, a refusal, and deleting', async () => {
  const { pass } = await enter('mia@shop.example');
  setPass(pass);
  await tell({ pass, plan: 'plus' });
  const { models } = await api.get<Studio>('/api/studio');
  // The app knows every kind by name.
  expect([...new Set(models.map(({ kind }) => kind))]).toEqual(['picture', 'video', 'talking', 'voice', 'music', 'sound', 'fix']);
  for (const one of models) expect(one).toMatchObject({ id: expect.any(String), name: expect.any(String), maker: expect.any(String), about: expect.any(String), needs: expect.any(Array), pictures: expect.any(Number), cents: expect.any(Number) });
  expect(models.flatMap(({ needs }) => needs).filter((need) => !['prompt', 'text', 'picture'].includes(need))).toEqual([]);

  // The yes is asked once, for all kinds. So the sheet names every company besides the maker of the model itself.
  const hidden = models.filter(({ also }) => also.length);
  expect(hidden.length).toBeGreaterThan(0);
  // A card in the chat asks for the same yes, and its words aren't typed by the person.
  expect(agreeText({ name: 'Any', maker: 'Anyone' })).toContain('your words, or the words on the card, and the photos you add');
  // The privacy page names the same two.
  expect(agreeText({ name: 'Any', maker: 'Anyone' })).toContain('Some of these companies, such as ElevenLabs and HeyGen, may use what they get to improve their AI.');
  for (const { maker, also } of hidden) for (const name of [maker, ...also]) expect(agreeText({ name: 'Any', maker: 'Anyone' })).toContain(name);

  const model = models.find(({ kind, pictures }) => kind === 'picture' && pictures)!;
  const ask = { model: model.id, prompt: 'A bottle', pictures: [] as string[], shape: model.shapes![0], size: model.size };
  const { cents } = await api.post<Price>('/api/price', ask);
  expect(cents).toBeGreaterThan(0);
  // The picture itself doesn't have to go along for a price.
  expect((await api.post<Price>('/api/price', { ...ask, pictures: ['https://x/'] })).cents).toBeGreaterThan(0);
  await expect(api.post('/api/price', { ...ask, prompt: 'x'.repeat(5001) })).rejects.toMatchObject({ status: 400, message: 'That’s too long. Keep it under 5,000 characters.' });

  const before = await api.get<Creations>('/api/creations');
  expect(before.creations).toEqual([]);
  // Nothing goes to another company before a yes, which is another one than the chat's.
  expect(before.agreed).toBe(false);
  await expect(api.post('/api/make', ask)).rejects.toMatchObject({ status: 403, code: 'agree' });
  await api.post('/api/make/agree');
  expect((await api.get<Creations>('/api/creations')).agreed).toBe(true);
  const key = 'tap-1';
  await expect(api.post('/api/make', { ...ask, key, cents: cents + 1 })).rejects.toMatchObject({ status: 409, code: 'price' });
  const made = await api.post<Made>('/api/make', { ...ask, key, cents });
  expect(made.again).toBeUndefined();
  expect(made).toMatchObject({ cents: before.cents - cents, creation: { kind: 'picture', model: model.id, key, status: 'working', cents, refunded: false } });
  const over = async (id: string): Promise<Creation> => {
    const one = (await api.get<Creations>('/api/creations')).creations.find((each) => each.id === id)!;
    if (one.status !== 'working') return one;
    await new Promise((done) => setTimeout(done, 5));
    return over(id);
  };
  const { id } = made.creation;
  expect(await over(id)).toMatchObject({ status: 'done', mime: 'image/png', file: expect.stringMatching(/^\/files\/[0-9a-f]{36}\.png$/) });
  const { file } = await over(id);
  expect((await fetch(home + file, {})).status).toBe(200);
  // One they made goes along by its id.
  const second = await api.post<Made>('/api/make', { ...ask, pictures: [id] });
  await over(second.creation.id);
  // The same key is the same one, whatever else is asked. Nothing is made or paid.
  expect(await api.post<Made>('/api/make', { ...ask, prompt: 'Something else', key })).toMatchObject({ again: true, creation: { id, key } });
  expect((await api.get<Creations>('/api/creations')).creations.map((one) => one.id)).toEqual([second.creation.id, id]);

  const { creation: bad } = await api.post<Made>('/api/make', { ...ask, prompt: 'Refuse this' });
  expect(await over(bad.id)).toMatchObject({ status: 'failed', refunded: true, problem: 'The model turned this one down. Try saying it another way.' });

  // What our rules don't allow never starts, and the app shows the server's sentence.
  await expect(api.post('/api/make', { ...ask, prompt: 'A naked woman on a bed' })).rejects.toMatchObject({ status: 422, code: 'rules', message: 'We can’t make this one. Our rules don’t allow sexual content. Change the words and try again. If we got this wrong, write to support@punchymango.com.' });

  expect(await api.remove(`/api/creations/${id}`)).toEqual({});
  await expect(api.remove(`/api/creations/${id}`)).rejects.toMatchObject({ status: 404 });
  await expect(api.post('/api/make', { ...ask, key })).rejects.toMatchObject({ status: 410, code: 'gone' });
  await api.remove('/api/make/agree');
  await expect(api.post('/api/make', ask)).rejects.toMatchObject({ code: 'agree' });
  expect((await api.get<Creations>('/api/creations')).creations.map((one) => one.id)).not.toContain(id);

  // Without credit nothing is made.
  setPass((await enter('moe@shop.example')).pass);
  const { cents: left } = await api.get<Creations>('/api/creations');
  await api.post('/api/make/agree');
  const dear = models.find(({ kind }) => kind === 'video')!;
  expect(left).toBeLessThan(dear.cents);
  await expect(api.post('/api/make', { model: dear.id, prompt: 'It pours', pictures: [], shape: dear.shapes![0], size: dear.size, seconds: dear.second })).rejects.toMatchObject({ status: 402, code: 'not_enough', message: 'You need more credit for this.' });
});

test('a purchase through Apple goes to the account whose number is in it, and the app can tell every refusal apart', async () => {
  let n = 0;
  const signed = (productId: string, appAccountToken: string, more: object = {}) => {
    const id = `tx${++n}`;
    const isPlan = !productId.includes('.credit.');
    const body = { signedDate: Date.now(), transactionId: id, originalTransactionId: id, bundleId: 'com.punchymango.app', environment: 'Production', productId, appAccountToken, purchaseDate: Date.now(), originalPurchaseDate: Date.now(), inAppOwnershipType: 'PURCHASED', transactionReason: 'PURCHASE', quantity: 1, type: isPlan ? 'Auto-Renewable Subscription' : 'Consumable', ...(isPlan && { expiresDate: Date.now() + 30 * 86_400_000 }), ...more };
    return { transaction: `signed|${JSON.stringify(body)}` };
  };
  const take = (body: object) => api.post<PurchaseTaken>('/api/apple/purchase', body);
  const ten = 'com.punchymango.credit.10';

  const pia = await enter('pia@shop.example');
  const sol = await enter('sol@shop.example');
  setPass(pia.pass);
  expect(await api.get<Account>('/api/account')).toMatchObject({ id: pia.id, biller: null, twice: null });
  const credit = signed(ten, pia.id!);
  expect(await take(credit)).toEqual({ plan: 'free', cents: 1000 });
  // The same one again gives nothing more.
  expect(await take(credit)).toEqual({ plan: 'free', cents: 1000 });
  // An iPhone writes the number in capitals.
  expect(await take(signed('com.punchymango.pro.month', pia.id!.toUpperCase()))).toMatchObject({ plan: 'pro' });
  expect((await api.get<Account>('/api/account')).biller).toBe('apple');

  // Sent by someone else, it still goes to the one who bought it. shop.ts finishes it because of this code.
  const mine = async () => (await api.get<Account>('/api/account')).plan!.own;
  const before = await mine();
  const elsewhere = signed(ten, pia.id!);
  setPass(sol.pass);
  await expect(take(elsewhere)).rejects.toMatchObject({ status: 409, code: 'other', message: expect.stringMatching(/^This purchase belongs to another/) });
  expect(await mine()).toBe(0);
  setPass(pia.pass);
  expect(await mine()).toBe(before! + 1000);

  // An account we don't know may still turn up, and one that was deleted never comes back.
  await expect(take(signed(ten, randomUUID()))).rejects.toMatchObject({ status: 409, code: 'unknown' });
  const una = await enter('una@shop.example');
  await tell({ pass: una.pass, isGone: true });
  await expect(take(signed(ten, una.id!))).rejects.toMatchObject({ status: 409, code: 'gone' });
  await expect(take({ transaction: 'nonsense' })).rejects.toMatchObject({ status: 400, code: 'bad' });
  await expect(take(signed(ten, pia.id!, { environment: 'Sandbox' }))).rejects.toMatchObject({ status: 403, code: 'test' });
  await expect(take(signed(ten, pia.id!, { isDown: true }))).rejects.toMatchObject({ status: 503, code: 'apple' });
});

test('the way back from a platform says only that it’s back, or that it failed', async () => {
  const back = (query: string) => new Promise((done) => { request(`${home}/app/connected${query}`, (answer) => { answer.resume(); done([answer.statusCode, answer.headers.location]); }).end(); });
  expect(await back('?platform=meta&token=abc')).toEqual([302, 'punchymango://connected']);
  expect(await back('?error=access_denied')).toEqual([302, 'punchymango://connected?error=1']);
});

test('a suspended account: the pass says why it ended, and a right code does too', async () => {
  const email = 'tess@shop.example';
  const { pass } = await enter(email);
  setPass(pass);
  const over = jest.fn();
  onPassEnded(over);
  await tell({ pass, isSuspended: true });
  const why = { code: 'suspended', message: 'This account is suspended. Write to support@punchymango.com.' };
  // A 401, so an app from before this signs out too.
  await expect(api.get('/api/account')).rejects.toMatchObject({ status: 401, ...why });
  expect(over.mock.calls).toEqual([['suspended']]);
  await expect(api.get('/api/account')).rejects.toMatchObject({ status: 401, code: undefined });
  await tell({ wait: 30_000 });
  await expect(enter(email)).rejects.toMatchObject({ status: 403, ...why });
  onPassEnded(null);
});
