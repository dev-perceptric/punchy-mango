// Accounts, credit and creations, in one SQLite file. One credit is one US cent.
// Credit only ever changes together with a line in `entries`. The words behind a creation are never stored.
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const TABLES = `
create table if not exists accounts (id text primary key, name text not null, key_hash text not null unique, cents integer not null default 0 check (cents >= 0), created_at integer not null);
create table if not exists entries (account text not null references accounts, kind text not null, ref text not null, cents integer not null, at integer not null, primary key (kind, ref));
create table if not exists creations (
  id text primary key, account text not null references accounts, kind text not null, model text not null, status text not null default 'working', cents integer not null, usd real not null,
  refunded integer not null default 0, job text, file text, mime text, problem text, created_at integer not null);
create index if not exists creations_by_account on creations (account, created_at desc);`;

const hash = (key) => createHash('sha256').update(key).digest('hex');
const DAY_MS = 24 * 60 * 60_000;

export const openStore = (path) => {
  const db = new DatabaseSync(path);
  db.exec('pragma journal_mode = wal; pragma foreign_keys = on;');
  db.exec(TABLES);
  const one = (sql, ...values) => db.prepare(sql).get(...values);
  const run = (sql, ...values) => db.prepare(sql).run(...values).changes;
  const together = (work) => { db.exec('begin immediate'); try { const out = work(); db.exec('commit'); return out; } catch (error) { db.exec('rollback'); throw error; } };
  // Adds the line and moves the balance. The same line twice moves nothing.
  const move = (account, kind, ref, cents) => {
    if (run('insert or ignore into entries values (?, ?, ?, ?, ?)', account, kind, ref, cents, Date.now()) === 0) return false;
    run('update accounts set cents = cents + ? where id = ?', cents, account);
    return true;
  };
  return {
    addAccount(name, cents = 0) {
      const id = randomUUID(); const key = `pm_${randomBytes(24).toString('hex')}`;
      together(() => { run('insert into accounts values (?, ?, ?, 0, ?)', id, name, hash(key), Date.now()); if (cents > 0) move(id, 'topup', randomUUID(), cents); });
      return { id, key };
    },
    accountFor: (key) => (typeof key === 'string' && key.startsWith('pm_') ? one('select id, name, cents from accounts where key_hash = ?', hash(key)) ?? null : null),
    accountNamed: (name) => one('select id, name, cents from accounts where name = ?', name) ?? null,
    balance: (account) => one('select cents from accounts where id = ?', account)?.cents ?? 0,
    // `ref` is the payment it came from, so the same payment can't add credit twice.
    topUp: (account, ref, cents) => together(() => move(account, 'topup', ref, cents)),
    // Takes the credit and adds the creation together, or does neither.
    start: ({ account, kind, model, cents, usd }, { mostWorking, dailyUsd }) => together(() => {
      const held = one('select cents from accounts where id = ?', account).cents;
      if (one(`select count(*) as n from creations where account = ? and status = 'working'`, account).n >= mostWorking) return { ok: false, why: 'too_many', cents: held };
      if (one(`select coalesce(sum(usd), 0) as spent from creations where status <> 'failed' and created_at > ?`, Date.now() - DAY_MS).spent + usd > dailyUsd) return { ok: false, why: 'daily', cents: held };
      if (held < cents) return { ok: false, why: 'not_enough', cents: held };
      const id = randomUUID();
      run('insert into creations (id, account, kind, model, cents, usd, created_at) values (?, ?, ?, ?, ?, ?, ?)', id, account, kind, model, cents, usd, Date.now());
      move(account, 'spend', id, -cents);
      return { ok: true, id, cents: held - cents };
    }),
    setJob: (id, job) => run('update creations set job = ? where id = ?', job, id),
    finish: (id, file, mime) => run(`update creations set status = 'done', job = null, file = ?, mime = ? where id = ? and status = 'working'`, file, mime, id),
    // Marks it failed and gives the credit back, once.
    fail: (id, problem) => together(() => {
      const row = one(`select account, cents from creations where id = ? and status = 'working'`, id);
      if (!row) return;
      run(`update creations set status = 'failed', job = null, refunded = 1, problem = ? where id = ?`, problem, id);
      move(row.account, 'refund', id, row.cents);
    }),
    get: (account, id) => one(`select * from creations where id = ? and account = ? and status <> 'removed'`, id, account) ?? null,
    list: (account, limit = 60) => db.prepare(`select * from creations where account = ? and status <> 'removed' order by created_at desc, rowid desc limit ?`).all(account, limit),
    working: () => db.prepare(`select * from creations where status = 'working'`).all(),
    remove(account, id) {
      const row = one(`select file from creations where id = ? and account = ? and status in ('done', 'failed')`, id, account);
      if (!row) return null;
      // The line stays, so what it cost still counts towards the daily limit.
      run(`update creations set status = 'removed', usd = case status when 'failed' then 0 else usd end, file = null where id = ?`, id);
      return row;
    },
    close: () => db.close(),
  };
};
