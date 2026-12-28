import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { addMonths, monthOf, PLANS } from './plans.mjs';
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
