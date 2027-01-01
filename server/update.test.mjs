// A database from before the daily limit counted every ad set. It has to open after the update, still work if the website goes back
// to the version before, and have what the app's version expects.
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { openStore } from './store.mjs';

const MINUTE = 60_000; const HOUR = 60 * MINUTE;
const BEFORE = ['id', 'account', 'ad_account', 'text', 'plan', 'status', 'problem', 'at'];
const columns = (db) => db.prepare('pragma table_info(changes)').all().map((c) => ({ ...c }));
// The queries the version before used on this table.
const OLD = {
  add: 'insert into changes (id, account, ad_account, text, plan, at) values (?, ?, ?, ?, ?, ?)',
  list: 'select * from changes where account = ? order by at desc, rowid desc limit ?',
  take: `update changes set status = 'sending' where id = ? and account = ? and status = 'waiting'`,
  end: `update changes set status = ?, problem = ?, at = case ? when 'waiting' then at else ? end where id = ?`,
  since: `select plan from changes where account = ? and ad_account = ? and status in ('done', 'sending', 'unknown') and at > ? order by at, rowid`,
};
const older = (t) => {
  const file = join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db'); const at = { now: Date.now() }; const first = openStore(file); const me = first.addAccount('Maya').id; first.close();
  const db = new DatabaseSync(file); t.after(() => db.close());
  db.exec(`drop table changes; create table changes (
    id text primary key, account text not null references accounts, ad_account text not null, text text not null, plan text not null, status text not null default 'waiting', problem text, at integer not null);
    create index changes_by_account on changes (account, at desc);`);
  const put = (id, status, problem, minutes, plan = { costs: true, on: {}, budget: { 'c:1': 9 } }) => { db.prepare(OLD.add).run(id, me, 'home1', `Meta: ${id}`, JSON.stringify(plan), at.now - minutes * MINUTE); db.prepare('update changes set status = ?, problem = ? where id = ?').run(status, problem, id); };
  put('waits', 'waiting', null, 60); put('worked', 'done', null, 30); put('failed', 'failed', 'No.', 20); put('unsure', 'unknown', 'Lost.', 10); put('stuck', 'sending', null, 24 * 60);
  return { file, db, me, at, open: () => { const store = openStore(file, { now: () => at.now }); return store; } };
};

test('a database from before the update opens, keeps every change and gets the new columns', (t) => {
  const old = older(t); assert.deepEqual(columns(old.db).map((c) => c.name), BEFORE); const before = old.db.prepare('select * from changes order by id').all().map((r) => ({ ...r }));
  const store = old.open(); t.after(() => store.close());
  assert.deepEqual(old.db.prepare(`select ${BEFORE.join(', ')} from changes order by id`).all().map((r) => ({ ...r })), before);
  // The same names and kinds as in the app's version, which only adds what's missing.
  assert.deepEqual(columns(old.db).slice(BEFORE.length).map(({ name, type, notnull, dflt_value: first }) => [name, type, notnull, first]), [['sent_at', 'INTEGER', 0, null], ['open', 'INTEGER', 1, '0']]);
  // What was sent before the update counts, also what was lost, and nothing says when it was sent.
  assert.deepEqual(store.sentSince(old.me, 'home1', old.at.now - 3 * HOUR).map(({ sure, open, from }) => [sure, open, from]), [[false, true, null], [true, false, null], [false, false, null]]);
  store.endSending(); assert.equal(store.change(old.me, 'stuck').status, 'unknown');
  assert.equal(store.takeChange(old.me, 'waits'), true); store.endChange('waits', 'done'); assert.equal(store.change(old.me, 'waits').sent_at, old.at.now);
});

test('the version before still works on the database after the update, and the update can come again', (t) => {
  const old = older(t); let store = old.open(); store.takeChange(old.me, 'waits'); store.endChange('waits', 'unknown', 'Lost.', true); store.addChange({ id: 'new', account: old.me, adAccount: 'home1', text: 'Meta: new', plan: { costs: true, on: {}, budget: { 'c:1': 12 }, ids: { 'c:1': 'k1' }, live: { 'c:1': 5 }, liveAt: old.at.now } }); store.close();
  const { db, me, at } = old; db.prepare(OLD.add).run('later', me, 'home1', 'Meta: later', '{"on":{}}', at.now);
  assert.equal(db.prepare(OLD.list).all(me, 50).length, 7); assert.equal(db.prepare(OLD.take).run('new', me).changes, 1); db.prepare(OLD.end).run('done', null, 'done', at.now, 'new');
  assert.equal(db.prepare(OLD.since).all(me, 'home1', at.now - 15 * MINUTE).length, 3);
  store = old.open(); t.after(() => store.close()); assert.equal(columns(db).length, BEFORE.length + 2); assert.equal(store.change(me, 'later').status, 'waiting'); assert.ok(store.sentSince(me, 'home1', at.now - HOUR).some((c) => c.sure && c.plan.budget?.['c:1'] === 12));
});
