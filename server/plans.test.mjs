import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { addMonths, EXTRA_MESSAGE, monthOf, PLANS } from './plans.mjs';
import { openStore } from './store.mjs';

const DAY = 24 * 60 * 60_000; const LIMITS = { mostWorking: 9, dailyUsd: 1000 };
const place = () => join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db');
const setUp = (t) => { const at = { now: Date.UTC(2027, 0, 31, 9) }; const store = openStore(place(), { now: () => at.now }); t.after(() => store.close()); const { id, key } = store.addAccount('Maya'); return { at, store, id, key, buy: (cents) => store.start({ account: id, kind: 'picture', model: 'm', cents, usd: 0.01 }, LIMITS) }; };
const pots = (s) => { const p = s.store.planOf(s.id); return [p.monthlyLeft, p.own]; };

test('months are counted from the day a plan began, even the 31st', () => {
  const from = Date.UTC(2027, 0, 31); assert.equal(addMonths(from, 1), Date.UTC(2027, 1, 28)); assert.equal(addMonths(from, 2), Date.UTC(2027, 2, 31));
  assert.deepEqual(monthOf(from, Date.UTC(2027, 1, 27)), { n: 0, next: Date.UTC(2027, 1, 28) }); assert.equal(monthOf(from, Date.UTC(2027, 1, 28)).n, 1); assert.equal(monthOf(from, Date.UTC(2028, 0, 31)).n, 12);
});

test('the plan’s credit goes first and runs out each month, bought credit stays', (t) => {
  const s = setUp(t); s.store.topUp(s.id, 'pay', 1000); s.store.setPlan(s.id, 'plus', { months: 3 }); assert.deepEqual(pots(s), [500, 1000]);
  s.buy(200); assert.deepEqual(pots(s), [300, 1000]); s.buy(400); assert.deepEqual(pots(s), [0, 900]);
  s.at.now += 29 * DAY; assert.deepEqual(pots(s), [500, 900]); s.buy(100); s.at.now += 31 * DAY; assert.deepEqual(pots(s), [500, 900]);
  assert.deepEqual(pots(s), [500, 900]); assert.equal(s.store.accountFor(s.key).cents, 1400);
});

test('a failed one gives each part back to where it came from, once', (t) => {
  const s = setUp(t); s.store.topUp(s.id, 'pay', 1000); s.store.setPlan(s.id, 'plus');
  const { id } = s.buy(700); assert.deepEqual(pots(s), [0, 800]); s.store.fail(id, 'no'); s.store.fail(id, 'no'); assert.deepEqual(pots(s), [500, 1000]);
  assert.equal(s.buy(1501).why, 'not_enough'); assert.deepEqual(pots(s), [500, 1000]);
});

test('one that fails after its month or its plan is over brings back only bought credit', (t) => {
  for (const [later, left] of [[(s) => { s.at.now += 29 * DAY; }, [500, 1000]], [(s) => { s.store.endBilling(s.id, 'sub_1'); }, [0, 1000]]]) {
    const s = setUp(t); s.store.topUp(s.id, 'pay', 1000); s.store.setPlan(s.id, 'plus', { months: 3 }); const both = s.buy(700); const plan = s.buy(0).id; assert.deepEqual(pots(s), [0, 800]);
    if (left[0] === 0) s.store.setBilling(s.id, { sub: 'sub_1', plan: 'plus', extra: 0, yearly: false, leaving: false, from: s.at.now, paidUntil: s.at.now + 20 * DAY, until: s.at.now + 23 * DAY, later: null });
    later(s); s.store.fail(both.id, 'No.'); s.store.fail(both.id, 'No.'); s.store.fail(plan, 'No.'); assert.deepEqual(pots(s), left); const row = s.store.get(s.id, both.id); assert.equal(row.refunded, 0); assert.match(row.problem, /^No\. .*plan has ended.*, and the credit you bought is back\.$/); assert.equal(s.store.get(s.id, plan).refunded, 1);
  }
});

test('a plan that runs out goes back to Free, and the same plan again adds time', (t) => {
  const s = setUp(t); s.store.topUp(s.id, 'pay', 300); s.store.setPlan(s.id, 'agency', { extra: 2 }); assert.equal(s.store.planOf(s.id).adAccounts, 27);
  s.store.setPlan(s.id, 'agency'); assert.deepEqual(pots(s), [4000, 300]); assert.equal(s.store.planOf(s.id).adAccounts, 27); s.at.now += 45 * DAY; assert.equal(s.store.planOf(s.id).id, 'agency');
  s.at.now += 30 * DAY; const p = s.store.planOf(s.id); assert.equal(p.id, 'free'); assert.equal(p.adAccounts, 1); assert.deepEqual(pots(s), [0, 300]); assert.equal(p.tasksUsed, 0);
});

test('changing plans swaps this month’s credit instead of adding it up', (t) => {
  const s = setUp(t); s.store.setPlan(s.id, 'plus'); s.store.setPlan(s.id, 'pro'); s.store.setPlan(s.id, 'plus'); s.store.setPlan(s.id, 'pro'); assert.deepEqual(pots(s), [2000, 0]);
});

test('tasks on Free start again each month', (t) => {
  const s = setUp(t); for (let i = 0; i < 15; i += 1) assert.equal(s.store.takeTask(s.id), true); assert.equal(s.store.takeTask(s.id), false); s.at.now += 32 * DAY; assert.equal(s.store.takeTask(s.id), true);
});

test('a file from before the plans still opens, with its credit', (t) => {
  const path = place(); const old = new DatabaseSync(path);
  old.exec(`create table accounts (id text primary key, name text not null, key_hash text not null unique, cents integer not null default 0 check (cents >= 0), created_at integer not null); insert into accounts values ('a', 'Sunny', 'h', 250, 1);`); old.close();
  const store = openStore(path); t.after(() => store.close()); assert.equal(store.balance('a'), 250); assert.equal(store.planOf('a').id, 'free'); assert.equal(store.start({ account: 'a', kind: 'picture', model: 'm', cents: 50, usd: 0.01 }, LIMITS).cents, 200);
});

test('the homepage shows the same plans', () => {
  const page = readFileSync(join(import.meta.dirname, '..', 'index.html'), 'utf8'); const shown = JSON.parse(/<script type="application\/json" id="plans">(.*?)<\/script>/.exec(page)[1]);
  assert.deepEqual(shown, PLANS);
});

const CAP = { dailyUsd: 50 }; const MINUTE = 60_000;
const chatting = (t) => {
  const s = setUp(t); let n = 0;
  const ask = (more = {}, cap = CAP) => s.store.startTurn({ account: s.id, key: `k${n += 1}`, chat: null, model: 'm', asked: 'How are my ads?', pay: false, ...more }, cap);
  const done = (turn, more = {}) => s.store.finishTurn(turn.id, { messages: [{ role: 'user', content: turn.id }], shown: [{ text: 'Fine.' }], usd: 0.02, size: 100, ...more });
  const say = (more) => { const turn = ask(more); assert.equal(turn.ok, true, turn.why); done(turn); return turn; };
  const use = (count) => { for (let i = 0; i < count; i += 1) say(); };
  const used = () => s.store.planOf(s.id).messagesUsed;
  return { ...s, ask, done, say, use, used, turnOf: (turn) => s.store.chat(s.id, turn.chat).turns.find((one) => one.id === turn.id) };
};

test('each plan has its messages and they start again each month', (t) => {
  assert.deepEqual(Object.values(PLANS).map((p) => p.messages), [30, 150, 500, 1000]); assert.equal(EXTRA_MESSAGE, 10);
  const s = chatting(t); s.use(30); assert.equal(s.store.planOf(s.id).messages, 30); assert.equal(s.used(), 30);
  assert.deepEqual(s.ask(), { ok: false, why: 'limit' }); s.at.now += 32 * DAY; assert.equal(s.used(), 0); assert.equal(s.ask().ok, true);
});

test('a paid plan can go on for credit', (t) => {
  const s = chatting(t); s.use(30); assert.equal(s.ask({ pay: true }).why, 'limit');
  s.store.topUp(s.id, 'pay', 20); s.store.setPlan(s.id, 'plus'); assert.equal(s.used(), 0); s.use(149); s.say({ pay: true });
  assert.deepEqual(pots(s), [500, 20]); assert.equal(s.used(), 150); assert.equal(s.ask().why, 'limit');
  s.say({ pay: true }); assert.deepEqual(pots(s), [490, 20]); assert.equal(s.used(), 150);
});

test('a paid message needs the whole price, and takes the plan’s credit first', (t) => {
  const s = chatting(t); s.store.setPlan(s.id, 'plus'); s.use(150); s.buy(496); s.store.topUp(s.id, 'pay', 20); assert.deepEqual(pots(s), [4, 20]);
  const turn = s.ask({ pay: true }); assert.deepEqual(pots(s), [0, 14]); s.store.failTurn(turn.id, 'no'); assert.deepEqual(pots(s), [4, 20]);
  s.buy(14); assert.deepEqual(pots(s), [0, 10]); s.say({ pay: true }); assert.deepEqual(pots(s), [0, 0]); assert.equal(s.ask({ pay: true }).why, 'not_enough');
  s.store.topUp(s.id, 'more', 9); assert.equal(s.ask({ pay: true }).why, 'not_enough'); assert.deepEqual(pots(s), [0, 9]);
});

test('R8: a failed message gives back what it took, once', (t) => {
  const s = chatting(t); s.store.setPlan(s.id, 'plus', { months: 3 }); s.say();
  const counted = s.ask(); assert.equal(s.used(), 2); s.store.failTurn(counted.id, 'no'); s.store.failTurn(counted.id, 'no'); assert.equal(s.used(), 1);
  assert.deepEqual([s.turnOf(counted).status, s.turnOf(counted).problem], ['failed', 'no']);
  s.use(149); const paid = s.ask({ pay: true }); assert.deepEqual(pots(s), [490, 0]); s.store.failTurn(paid.id, 'no'); s.store.failTurn(paid.id, 'no'); assert.deepEqual(pots(s), [500, 0]); assert.equal(s.used(), 150);
});

test('R8: after the month changed, only bought credit goes back', (t) => {
  const s = chatting(t); s.store.setPlan(s.id, 'plus', { months: 3 }); s.use(149); const counted = s.ask(); s.buy(496); s.store.topUp(s.id, 'pay', 20);
  const paid = s.ask({ pay: true }); assert.deepEqual(pots(s), [0, 14]); s.at.now += 32 * DAY;
  s.store.failTurn(counted.id, 'no'); assert.equal(s.used(), 0); s.say(); s.store.failTurn(paid.id, 'no'); assert.deepEqual(pots(s), [500, 20]); assert.equal(s.used(), 1);
});

test('R8: a plan change starts a new month too, and the next message uses the new limit', (t) => {
  const s = chatting(t); s.store.setPlan(s.id, 'plus'); s.say(); const turn = s.ask(); s.store.setPlan(s.id, 'free'); assert.equal(s.used(), 0);
  s.done(turn); assert.equal(s.turnOf(turn).status, 'done'); s.use(30); assert.equal(s.ask().why, 'limit');
  s.store.setPlan(s.id, 'plus'); const old = s.ask(); s.store.setPlan(s.id, 'pro'); s.say(); s.store.failTurn(old.id, 'no'); assert.equal(s.used(), 1);
});

test('two messages on two phones at the last one: one is counted, one needs credit', (t) => {
  const s = chatting(t); s.store.setPlan(s.id, 'plus'); s.use(149); assert.equal(s.ask().ok, true); assert.equal(s.ask().why, 'limit'); assert.equal(s.used(), 150);
});

test('E39: a restart fails open turns and gives them back', (t) => {
  const s = chatting(t); const turn = s.ask(); s.at.now += MINUTE; s.store.endTurns(); assert.equal(s.turnOf(turn).status, 'working'); assert.equal(s.used(), 1);
  s.at.now += 5 * MINUTE; s.store.endTurns(); assert.equal(s.turnOf(turn).status, 'failed'); assert.ok(s.turnOf(turn).problem); assert.equal(s.used(), 0);
  assert.equal(s.ask({ chat: turn.chat }).ok, true);
});

test('E39: a chat with a stale turn isn’t stuck before the next sweep', (t) => {
  const s = chatting(t); const turn = s.ask(); s.at.now += 6 * MINUTE; assert.equal(s.ask({ chat: turn.chat }).ok, true); assert.equal(s.turnOf(turn).status, 'failed'); assert.equal(s.used(), 1);
});

test('E39: a late answer after a turn was failed changes nothing but its cost', (t) => {
  const s = chatting(t); const turn = s.ask(); s.at.now += 6 * MINUTE; s.store.endTurns(); s.done(turn, { usd: 3 });
  assert.deepEqual([s.turnOf(turn).status, s.turnOf(turn).shown], ['failed', null]); assert.deepEqual(s.store.history(turn.chat), []); assert.equal(s.used(), 0);
  assert.equal(s.ask({}, { dailyUsd: 3 }).why, 'daily'); s.store.failTurn(turn.id, 'later', 4); assert.equal(s.ask({}, { dailyUsd: 4 }).why, 'daily'); assert.notEqual(s.turnOf(turn).problem, 'later');
});

test('one turn at a time in a chat', (t) => {
  const s = chatting(t); const turn = s.ask(); assert.deepEqual(s.ask({ chat: turn.chat }), { ok: false, why: 'busy' }); assert.equal(s.used(), 1); assert.equal(s.ask().ok, true);
});

test('E38: the same key twice counts once', (t) => {
  const s = chatting(t);
  const ends = { working: () => {}, done: (turn) => s.done(turn), failed: (turn) => s.store.failTurn(turn.id, 'no') };
  for (const [status, end] of Object.entries(ends)) {
    const turn = s.ask({ key: status }); end(turn); const before = s.used(); const chats = s.store.chats(s.id).length;
    for (const chat of [null, turn.chat]) assert.deepEqual(s.ask({ key: status, chat }), { ok: false, why: 'again', chat: turn.chat, id: turn.id });
    assert.equal(s.used(), before); assert.equal(s.store.chats(s.id).length, chats);
  }
  assert.equal(s.ask({ account: s.store.addAccount('Sam').id, key: 'done' }).ok, true);
});

test('E54: the daily cap counts failed turns too', (t) => {
  const s = chatting(t); const first = s.ask(); s.done(first, { usd: 1 }); const second = s.ask(); s.store.failTurn(second.id, 'no', 0.5);
  assert.equal(s.ask({}, { dailyUsd: 1.6 }).ok, true); assert.deepEqual(s.ask({}, { dailyUsd: 1.5 }), { ok: false, why: 'daily' }); s.at.now += DAY + 1; assert.equal(s.ask({}, { dailyUsd: 1.5 }).ok, true);
});

test('R6: people only reach their own chats', (t) => {
  const s = chatting(t); const turn = s.say(); const sam = s.store.addAccount('Sam').id;
  assert.equal(s.store.chat(sam, turn.chat), null); assert.equal(s.store.removeChat(sam, turn.chat), false); assert.deepEqual(s.store.chats(sam), []);
  assert.deepEqual(s.ask({ account: sam, chat: turn.chat }), { ok: false, why: 'missing' }); assert.equal(s.store.planOf(sam).messagesUsed, 0); assert.equal(s.store.chat(s.id, turn.chat).turns.length, 1);
});

test('a chat keeps its name, model, words and size', (t) => {
  const s = chatting(t); const first = s.ask({ asked: `${'a'.repeat(59)}🥭 and more` }); s.done(first, { size: 5 }); s.at.now += MINUTE;
  const second = s.ask({ chat: first.chat, model: 'other', asked: 'And now?' }); assert.deepEqual([second.chat, second.model], [first.chat, 'm']); s.done(second, { size: 9 });
  const failed = s.ask({ chat: first.chat }); s.store.failTurn(failed.id, 'no');
  const chat = s.store.chat(s.id, first.chat); assert.deepEqual([chat.title, chat.model, chat.size], [`${'a'.repeat(59)}🥭`, 'm', 9]);
  assert.deepEqual(chat.turns[1], { id: second.id, asked: 'And now?', shown: [{ text: 'Fine.' }], status: 'done', problem: null, at: s.at.now });
  assert.deepEqual(s.store.history(first.chat).map((m) => m.content), [first.id, second.id]);
  s.at.now += MINUTE; const newer = s.say(); assert.deepEqual(s.store.chats(s.id).map((c) => c.id), [newer.chat, first.chat]); assert.equal(s.store.chats(s.id)[0].at, s.at.now);
});

test('agreeing to AI is remembered until it’s taken back', (t) => {
  const s = setUp(t); const sam = s.store.addAccount('Sam').id; assert.equal(s.store.agreedAi(s.id), false); s.store.agreeAi(s.id);
  assert.equal(s.store.agreedAi(s.id), true); assert.equal(s.store.agreedAi(sam), false); s.store.disagreeAi(s.id); assert.equal(s.store.agreedAi(s.id), false);
});

test('old chats go after 30 days, and removing a chat keeps its cost', (t) => {
  const path = place(); const at = { now: Date.UTC(2027, 0, 1) }; const store = openStore(path, { now: () => at.now }); t.after(() => store.close()); const { id } = store.addAccount('Maya');
  const say = (key) => { const turn = store.startTurn({ account: id, key, chat: null, model: 'm', asked: `secret ${key}`, pay: false }, CAP); store.finishTurn(turn.id, { messages: ['secret'], shown: ['secret'], usd: 1, size: 1 }); return turn; };
  const words = () => { const db = new DatabaseSync(path); const left = [...db.prepare('select asked, messages, shown from turns').all(), ...db.prepare('select title from chats').all()].flatMap(Object.values).filter(Boolean); db.close(); return left; };
  say('old'); at.now += 31 * DAY; const fresh = say('new'); store.tidyChats(); assert.deepEqual(store.chats(id).map((c) => c.id), [fresh.chat]); assert.equal(words().length, 4);
  assert.equal(store.removeChat(id, fresh.chat), true); assert.equal(store.removeChat(id, fresh.chat), false); assert.deepEqual(words(), []); assert.equal(store.chat(id, fresh.chat), null); assert.deepEqual(store.chats(id), []);
  assert.equal(store.startTurn({ account: id, key: 'x', chat: fresh.chat, model: 'm', asked: 'hi', pay: false }, CAP).why, 'missing');
  assert.equal(store.startTurn({ account: id, key: 'y', chat: null, model: 'm', asked: 'hi', pay: false }, { dailyUsd: 1 }).why, 'daily');
});

test('a chat removed while answering keeps no words, and the message stays counted', (t) => {
  const s = chatting(t); const turn = s.ask(); assert.equal(s.store.removeChat(s.id, turn.chat), true); s.done(turn, { usd: 2 });
  assert.deepEqual(s.store.history(turn.chat), []); assert.equal(s.used(), 1); assert.equal(s.ask({}, { dailyUsd: 2 }).why, 'daily');
});

test('R8: a cost or size that isn’t a number never strands a turn', (t) => {
  const s = chatting(t);
  for (const odd of [NaN, Infinity, undefined, null, '3']) {
    const turn = s.ask(); s.done(turn, { usd: odd, size: odd }); assert.equal(s.turnOf(turn).status, 'done');
    const lost = s.ask(); const before = s.used(); s.store.failTurn(lost.id, 'no', odd); assert.equal(s.turnOf(lost).status, 'failed'); assert.equal(s.used(), before - 1);
  }
  assert.equal(s.ask({}, { dailyUsd: 0.0001 }).ok, true);
});

test('a chat removed while answering keeps no problem text either, and the message comes back', (t) => {
  const path = place(); const store = openStore(path); t.after(() => store.close()); const { id } = store.addAccount('Maya');
  const turn = store.startTurn({ account: id, key: 'a', chat: null, model: 'm', asked: 'hi', pay: false }, CAP); store.removeChat(id, turn.chat); store.failTurn(turn.id, 'no', 0, [{ type: 'changes', changes: ['ch1'] }]);
  const db = new DatabaseSync(path); const row = db.prepare('select status, problem, shown from turns').get(); db.close(); assert.deepEqual({ ...row }, { status: 'failed', problem: null, shown: null }); assert.equal(store.planOf(id).messagesUsed, 0);
});

test('a failed turn can keep its cards', (t) => {
  const s = chatting(t); const turn = s.ask(); const shown = [{ type: 'changes', changes: ['ch1'] }]; s.store.failTurn(turn.id, 'no', 0, shown); assert.deepEqual(s.turnOf(turn).shown, shown);
});

test('finishing a turn tells whether it was saved', (t) => {
  const s = chatting(t); const turn = s.ask(); assert.equal(s.done(turn), true); assert.equal(s.done(turn), false); const lost = s.ask(); s.store.failTurn(lost.id, 'no'); assert.equal(s.done(lost), false); assert.equal(s.turnOf(lost).status, 'failed');
  const gone = s.ask(); s.store.removeChat(s.id, gone.chat); assert.equal(s.done(gone), true);
});

test('cards that come late are added to a turn that already failed, once', (t) => {
  const s = chatting(t); const card = (id) => ({ type: 'changes', changes: [id] }); const turn = s.ask(); s.store.failTurn(turn.id, 'no'); const used = s.used();
  s.store.failTurn(turn.id, 'later', 0, [card('ch1')]); s.store.failTurn(turn.id, 'later', 0, [card('ch1'), card('ch2')]); s.store.failTurn(turn.id, 'later');
  assert.deepEqual([s.turnOf(turn).shown, s.turnOf(turn).problem, s.used()], [[card('ch1'), card('ch2')], 'no', used]);
  const done = s.say(); s.store.failTurn(done.id, 'no', 0, [card('ch3')]); assert.deepEqual([s.turnOf(done).status, s.turnOf(done).shown], ['done', [{ text: 'Fine.' }]]);
});

test('late cards aren’t kept in a removed chat', (t) => {
  const path = place(); const store = openStore(path); t.after(() => store.close()); const { id } = store.addAccount('Maya');
  const turn = store.startTurn({ account: id, key: 'a', chat: null, model: 'm', asked: 'hi', pay: false }, CAP); store.failTurn(turn.id, 'no'); store.removeChat(id, turn.chat); store.failTurn(turn.id, 'no', 0, [{ type: 'changes', changes: ['ch1'] }]);
  const db = new DatabaseSync(path); const row = db.prepare('select problem, shown from turns').get(); db.close(); assert.deepEqual({ ...row }, { problem: null, shown: null });
});

test('the daily cap and the list of chats each have an index', (t) => {
  const path = place(); openStore(path).close(); const db = new DatabaseSync(path); t.after(() => db.close());
  const columns = (table) => db.prepare(`pragma index_list(${table})`).all().map(({ name }) => db.prepare(`pragma index_info(${name})`).all().map((c) => c.name).join());
  assert.ok(columns('turns').includes('at')); assert.ok(columns('chats').includes('account,touched_at'));
});

test('a file with plans but from before the chat takes a message', (t) => {
  const path = place(); const old = new DatabaseSync(path);
  old.exec(`create table accounts (id text primary key, name text not null, key_hash text not null unique, cents integer not null default 0 check (cents >= 0), created_at integer not null,
    plan text not null default 'free', plan_from integer, plan_until integer, extra integer not null default 0, plan_cents integer not null default 0 check (plan_cents >= 0), month integer not null default -1, tasks integer not null default 0, seen_at integer,
    email text, month_credit integer not null default 0, paid_until integer, customer text, sub text, checkout text, yearly integer not null default 0, leaving integer not null default 0, later text);
    create table changes (id text primary key, account text not null references accounts, ad_account text not null, text text not null, plan text not null, status text not null default 'waiting', problem text, at integer not null);
    insert into accounts (id, name, key_hash, cents, created_at, plan, plan_from, plan_until, paid_until, month, tasks) values ('a', 'Sunny', 'h', 250, 1, 'plus', ${Date.UTC(2027, 0, 1)}, ${Date.UTC(2027, 1, 1)}, ${Date.UTC(2027, 1, 1)}, 0, 3);`); old.close();
  const store = openStore(path, { now: () => Date.UTC(2027, 0, 10) }); t.after(() => store.close());
  const turn = store.startTurn({ account: 'a', key: 'k', chat: null, model: 'm', asked: 'hi', pay: false }, CAP); assert.equal(turn.ok, true); store.finishTurn(turn.id, { messages: [], shown: [], usd: 0.1, size: 1 });
  const plan = store.planOf('a'); assert.deepEqual([plan.id, plan.messagesUsed, plan.tasksUsed, plan.own], ['plus', 1, 3, 250]);
});

test('E54: a daily cap that isn’t a number means $50, never no cap', (t) => {
  const s = chatting(t); const most = s.ask(); s.done(most, { usd: 49 });
  for (const dailyUsd of [NaN, undefined, null, Infinity, '9']) assert.equal(s.ask({}, { dailyUsd }).ok, true);
  const last = s.ask(); s.done(last, { usd: 1 }); for (const dailyUsd of [NaN, undefined, null, Infinity, '90']) assert.equal(s.ask({}, { dailyUsd }).why, 'daily');
  assert.equal(s.ask({}, { dailyUsd: 0 }).why, 'daily');
});

test('a chat that got too long takes no more, but the same message twice still finds its answer', (t) => {
  const s = chatting(t); const cap = { ...CAP, mostSize: 100 }; const turn = s.ask({ key: 'big' }, cap); s.done(turn, { size: 100 });
  const next = s.ask({ chat: turn.chat }, cap); assert.equal(next.ok, true); s.done(next, { size: 101 }); assert.deepEqual(s.ask({ chat: turn.chat }, cap), { ok: false, why: 'long' });
  assert.equal(s.ask({ key: 'big', chat: turn.chat }, cap).why, 'again'); assert.equal(s.used(), 2); assert.equal(s.ask({}, cap).ok, true);
});

test('what the server asks all the time goes through an index, also in an older database', (t) => {
  const path = place(); openStore(path).close(); const old = new DatabaseSync(path); for (const name of ['creations_working', 'creations_by_time', 'changes_sending', 'turns_working']) old.exec(`drop index ${name}`); old.close(); openStore(path).close(); const db = new DatabaseSync(path); t.after(() => db.close());
  for (const [sql, index] of [[`select * from creations where status = 'working'`, 'creations_working'], [`select count(*) from creations where account = 'x' and status = 'working'`, 'creations_working'], [`select sum(usd) from creations where status <> 'failed' and created_at > 1`, 'creations_by_time'], [`update changes set open = 1 where status = 'sending' and coalesce(sent_at, at) < 1`, 'changes_sending'], [`select id from turns where status = 'working' and at < 1`, 'turns_working'], [`select count(*) from turns where account = 'x' and status = 'working'`, 'turns_working']]) assert.match(db.prepare(`explain query plan ${sql}`).all().map((x) => x.detail).join(), new RegExp(index), sql);
});
