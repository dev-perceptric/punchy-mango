// Accounts, credit and creations, in one SQLite file. One credit is one US cent.
// There are two pots: `cents` was bought or given and stays, `plan_cents` comes with the plan and runs out each month.
// Credit only ever changes together with a line in `entries`. The words behind a creation are never stored.
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { addMonths, monthOf, PLANS, WELCOME } from './plans.mjs';

const TABLES = `
create table if not exists accounts (id text primary key, name text not null, key_hash text not null unique, cents integer not null default 0 check (cents >= 0), created_at integer not null);
create table if not exists entries (account text not null references accounts, kind text not null, ref text not null, cents integer not null, at integer not null, primary key (kind, ref));
create table if not exists creations (
  id text primary key, account text not null references accounts, kind text not null, model text not null, status text not null default 'working', cents integer not null, usd real not null,
  refunded integer not null default 0, job text, file text, mime text, problem text, created_at integer not null);
create index if not exists creations_by_account on creations (account, created_at desc);
create table if not exists ads (account text primary key references accounts, profile text not null unique, daily_limit real not null);
create table if not exists changes (
  id text primary key, account text not null references accounts, ad_account text not null, text text not null, plan text not null, status text not null default 'waiting', problem text, at integer not null);
create index if not exists changes_by_account on changes (account, at desc);
create table if not exists picks (account text not null references accounts, ad_account text not null, used integer not null default 1, worked_at integer, at integer not null, primary key (account, ad_account));`;
// Added after the first version, so an older file gets them too.
const LATER = {
  accounts: { plan: `text not null default 'free'`, plan_from: 'integer', plan_until: 'integer', extra: 'integer not null default 0', plan_cents: 'integer not null default 0 check (plan_cents >= 0)', month: 'integer not null default -1', tasks: 'integer not null default 0', seen_at: 'integer' },
  creations: { plan_cents: 'integer not null default 0' },
  ads: { asleep: 'integer not null default 0' },
};

const hash = (key) => createHash('sha256').update(key).digest('hex');
const DAY_MS = 24 * 60 * 60_000;
const HOUR_MS = 60 * 60_000;

export const openStore = (path, { now = Date.now } = {}) => {
  const db = new DatabaseSync(path);
  db.exec('pragma busy_timeout = 3000; pragma journal_mode = wal; pragma foreign_keys = on;');
  db.exec(TABLES);
  for (const [table, columns] of Object.entries(LATER)) {
    const known = db.prepare(`pragma table_info(${table})`).all().map((c) => c.name);
    for (const [name, type] of Object.entries(columns)) if (!known.includes(name)) db.exec(`alter table ${table} add column ${name} ${type}`);
  }
  const one = (sql, ...values) => db.prepare(sql).get(...values);
  const run = (sql, ...values) => db.prepare(sql).run(...values).changes;
  const together = (work) => { db.exec('begin immediate'); try { const out = work(); db.exec('commit'); return out; } catch (error) { db.exec('rollback'); throw error; } };
  // Adds the line and moves the balance. The same line twice moves nothing.
  const move = (account, kind, ref, cents, pot = 'cents') => {
    if (run('insert or ignore into entries values (?, ?, ?, ?, ?)', account, kind, ref, cents, now()) === 0) return false;
    run(`update accounts set ${pot} = ${pot} + ? where id = ?`, cents, account);
    return true;
  };
  // Brings an account up to date: a plan that ran out goes back to Free, and a new month brings new credit and tasks.
  // What's left of last month's credit goes. Call it inside `together`.
  const upToDate = (id) => {
    let a = one('select * from accounts where id = ?', id);
    if (!a) return null;
    if (a.plan !== 'free' && a.plan_until !== null && a.plan_until <= now()) {
      move(id, 'ended', `${id}:${a.plan_from}:${a.month}`, -a.plan_cents, 'plan_cents');
      run(`update accounts set plan = 'free', plan_from = plan_until, plan_until = null, extra = 0, month = -1 where id = ?`, id);
      a = one('select * from accounts where id = ?', id);
    }
    const from = a.plan_from ?? a.created_at; const { n, next } = monthOf(from, now());
    if (n !== a.month) {
      if (a.plan_cents > 0) move(id, 'ended', `${id}:${from}:${a.month}`, -a.plan_cents, 'plan_cents');
      if (PLANS[a.plan].credit > 0) move(id, 'plan', `${id}:${from}:${n}`, PLANS[a.plan].credit, 'plan_cents');
      run('update accounts set month = ?, tasks = 0 where id = ?', n, id);
      a = one('select * from accounts where id = ?', id);
    }
    return { ...a, next };
  };
  const current = (id) => together(() => upToDate(id));
  return {
    addAccount(name, cents = 0) {
      const id = randomUUID(); const key = `pm_${randomBytes(24).toString('hex')}`;
      together(() => { run('insert into accounts (id, name, key_hash, created_at, seen_at) values (?, ?, ?, ?, ?)', id, name, hash(key), now(), now()); if (cents > 0) move(id, 'topup', randomUUID(), cents); });
      return { id, key };
    },
    // Whose key it is. This is also how we know someone is still around.
    accountFor(key) {
      const found = typeof key === 'string' && key.startsWith('pm_') ? one('select id, seen_at from accounts where key_hash = ?', hash(key)) : null;
      if (!found) return null;
      if (now() - (found.seen_at ?? 0) > HOUR_MS) run('update accounts set seen_at = ? where id = ?', now(), found.id);
      const a = current(found.id);
      return { id: a.id, name: a.name, cents: a.cents + a.plan_cents };
    },
    accountNamed: (name) => one('select id, name, cents from accounts where name = ?', name) ?? null,
    balance: (account) => { const a = current(account); return a ? a.cents + a.plan_cents : 0; },
    // The plan someone is on, what it gives them and what's left of it this month.
    planOf(account) {
      const a = current(account); const plan = PLANS[a.plan];
      return { id: a.plan, name: plan.name, adAccounts: plan.adAccounts + a.extra, tasks: plan.tasks, tasksUsed: a.tasks, monthly: plan.credit, monthlyLeft: a.plan_cents, own: a.cents, next: a.next, until: a.plan_until };
    },
    // Puts someone on a plan for some months. The same plan again adds to the time it has left, and a new one starts today.
    setPlan: (account, plan, { months = 1, extra } = {}) => together(() => {
      const a = upToDate(account);
      if (!PLANS[plan]) throw new Error('No such plan');
      if (plan === a.plan && plan !== 'free') { run('update accounts set plan_until = ?, extra = ? where id = ?', addMonths(a.plan_until, months), extra ?? a.extra, account); return; }
      if (a.plan_cents > 0) move(account, 'ended', `${account}:${a.plan_from ?? a.created_at}:${a.month}`, -a.plan_cents, 'plan_cents');
      const from = Math.max(now(), (a.plan_from ?? 0) + 1);
      run('update accounts set plan = ?, plan_from = ?, plan_until = ?, extra = ?, month = -1 where id = ?', plan, from, plan === 'free' ? null : addMonths(from, months), plan === 'free' ? 0 : extra ?? 0, account);
      upToDate(account);
    }),
    // Counts one task. Answers false when this month's are used up.
    takeTask: (account) => together(() => { const a = upToDate(account); const most = PLANS[a.plan].tasks; if (most !== null && a.tasks >= most) return false; run('update accounts set tasks = tasks + 1 where id = ?', account); return true; }),
    giveTask: (account) => run('update accounts set tasks = max(0, tasks - 1) where id = ?', account),
    // The first ad account brings a little credit: once for each person, and once for each ad account.
    welcome: (account, adAccount) => together(() => upToDate(account).plan === 'free' && !one(`select 1 from entries where account = ? and kind = 'welcome'`, account) && move(account, 'welcome', adAccount, WELCOME)),
    // `ref` is the payment it came from, so the same payment can't add credit twice.
    topUp: (account, ref, cents) => together(() => move(account, 'topup', ref, cents)),
    // Takes the credit and adds the creation together, or does neither.
    start: ({ account, kind, model, cents, usd }, { mostWorking, dailyUsd }) => together(() => {
      const pots = upToDate(account); const held = pots.cents + pots.plan_cents;
      if (one(`select count(*) as n from creations where account = ? and status = 'working'`, account).n >= mostWorking) return { ok: false, why: 'too_many', cents: held };
      if (one(`select coalesce(sum(usd), 0) as spent from creations where status <> 'failed' and created_at > ?`, now() - DAY_MS).spent + usd > dailyUsd) return { ok: false, why: 'daily', cents: held };
      if (held < cents) return { ok: false, why: 'not_enough', cents: held };
      const id = randomUUID();
      // The plan's credit goes first, because it runs out.
      const fromPlan = Math.min(cents, pots.plan_cents);
      run('insert into creations (id, account, kind, model, cents, plan_cents, usd, created_at) values (?, ?, ?, ?, ?, ?, ?, ?)', id, account, kind, model, cents, fromPlan, usd, now());
      if (fromPlan > 0) move(account, 'plan_spend', id, -fromPlan, 'plan_cents');
      if (cents > fromPlan) move(account, 'spend', id, fromPlan - cents);
      return { ok: true, id, cents: held - cents };
    }),
    setJob: (id, job) => run('update creations set job = ? where id = ?', job, id),
    finish: (id, file, mime) => run(`update creations set status = 'done', job = null, file = ?, mime = ? where id = ? and status = 'working'`, file, mime, id),
    // Marks it failed and gives the credit back, once.
    fail: (id, problem) => together(() => {
      const row = one(`select account, cents, plan_cents from creations where id = ? and status = 'working'`, id);
      if (!row) return;
      run(`update creations set status = 'failed', job = null, refunded = 1, problem = ? where id = ?`, problem, id);
      if (row.plan_cents > 0) move(row.account, 'plan_refund', id, row.plan_cents, 'plan_cents');
      if (row.cents > row.plan_cents) move(row.account, 'refund', id, row.cents - row.plan_cents);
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
    // Where an account's ad platforms are connected, and the most it may spend in a day.
    adsOf: (account) => one('select profile, daily_limit as dailyLimit, asleep from ads where account = ?', account) ?? null,
    startAds: (account, profile, dailyLimit) => { run('insert or ignore into ads (account, profile, daily_limit) values (?, ?, ?)', account, profile, dailyLimit); },
    // 1 when we disconnected its logins because nobody was around, 2 when there was nothing left to disconnect.
    setAsleep: (account, asleep) => run('update ads set asleep = ? where account = ?', asleep, account),
    awake: () => db.prepare('select a.id, max(coalesce(a.seen_at, 0), a.created_at) as seen, ads.profile from ads join accounts a on a.id = ads.account where ads.asleep = 0').all(),
    // Which ad accounts have a place in the plan. One switched off keeps its line, so it isn't picked again by itself.
    picks: (account) => db.prepare('select ad_account as id, used, worked_at as workedAt from picks where account = ? order by at, rowid').all(account),
    pick: (account, adAccount, used) => run('insert into picks (account, ad_account, used, at) values (?, ?, ?, ?) on conflict do update set used = excluded.used, at = excluded.at, worked_at = null', account, adAccount, used ? 1 : 0, now()),
    workedOn: (account, adAccount) => run('update picks set worked_at = ? where account = ? and ad_account = ? and used = 1 and worked_at is null', now(), account, adAccount),
    setDailyLimit: (account, dailyLimit) => run('update ads set daily_limit = ? where account = ?', dailyLimit, account),
    addChange: ({ id, account, adAccount, text, plan }) => run('insert into changes (id, account, ad_account, text, plan, at) values (?, ?, ?, ?, ?, ?)', id, account, adAccount, text, JSON.stringify(plan), Date.now()),
    change: (account, id) => one('select * from changes where id = ? and account = ?', id, account) ?? null,
    changes: (account, limit = 50) => db.prepare('select * from changes where account = ? order by at desc, rowid desc limit ?').all(account, limit),
    // Takes a waiting change for sending. Only one caller gets it.
    takeChange: (account, id) => run(`update changes set status = 'sending' where id = ? and account = ? and status = 'waiting'`, id, account) === 1,
    endChange: (id, status, problem = null) => run('update changes set status = ?, problem = ?, at = case ? when \'waiting\' then at else ? end where id = ?', status, problem, status, Date.now(), id),
    doneSince: (account, adAccount, since) => db.prepare(`select plan from changes where account = ? and ad_account = ? and status in ('done', 'sending', 'unknown') and at > ? order by at, rowid`).all(account, adAccount, since).map((row) => JSON.parse(row.plan)),
    close: () => db.close(),
  };
};
