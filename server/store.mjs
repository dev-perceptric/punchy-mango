// Accounts, credit and creations, in one SQLite file. One credit is one US cent.
// There are two pots: `cents` was bought or given and stays, `plan_cents` comes with the plan and runs out each month.
// Credit only ever changes together with a line in `entries`. The words behind a creation are never stored.
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { addressOf } from './mail.mjs';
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
create table if not exists picks (account text not null references accounts, ad_account text not null, used integer not null default 1, worked_at integer, at integer not null, primary key (account, ad_account));
create table if not exists codes (email text primary key, hash text not null, tries integer not null default 0, until integer not null);
create table if not exists sessions (hash text primary key, account text not null references accounts, until integer not null);
create table if not exists apps (id text primary key, name text not null, returns text not null, at integer not null);
create table if not exists passes (hash text primary key, kind text not null, account text not null references accounts, app text not null, app_name text not null, connection text not null, until integer not null, more text);
create index if not exists passes_by_account on passes (account);
create table if not exists settings (key text primary key, value text not null);`;
// Added after the first version, so an older file gets them too.
const LATER = {
  accounts: { plan: `text not null default 'free'`, plan_from: 'integer', plan_until: 'integer', extra: 'integer not null default 0', plan_cents: 'integer not null default 0 check (plan_cents >= 0)', month: 'integer not null default -1', tasks: 'integer not null default 0', seen_at: 'integer',
    email: 'text', month_credit: 'integer not null default 0', paid_until: 'integer', customer: 'text', sub: 'text', checkout: 'text', yearly: 'integer not null default 0', leaving: 'integer not null default 0', later: 'text' },
  creations: { plan_cents: 'integer not null default 0' },
  ads: { asleep: 'integer not null default 0' },
  changes: { sent_at: 'integer', open: 'integer not null default 0' },
};

const hash = (key) => createHash('sha256').update(key).digest('hex');
const DAY_MS = 24 * 60 * 60_000;
const HOUR_MS = 60 * 60_000;
// A change that's still being sent after this long was lost, for example to a restart.
const STUCK_MS = 5 * 60_000;

export const openStore = (path, { now = Date.now } = {}) => {
  const db = new DatabaseSync(path);
  db.exec('pragma busy_timeout = 3000; pragma journal_mode = wal; pragma foreign_keys = on;');
  db.exec(TABLES);
  for (const [table, columns] of Object.entries(LATER)) {
    const known = db.prepare(`pragma table_info(${table})`).all().map((c) => c.name);
    for (const [name, type] of Object.entries(columns)) if (!known.includes(name)) db.exec(`alter table ${table} add column ${name} ${type}`);
  }
  db.exec('create unique index if not exists accounts_by_email on accounts (email); create unique index if not exists accounts_by_customer on accounts (customer);');
  const one = (sql, ...values) => db.prepare(sql).get(...values);
  const run = (sql, ...values) => db.prepare(sql).run(...values).changes;
  const together = (work) => { db.exec('begin immediate'); try { const out = work(); db.exec('commit'); return out; } catch (error) { db.exec('rollback'); throw error; } };
  // Adds the line and moves the balance. The same line twice moves nothing.
  const move = (account, kind, ref, cents, pot = 'cents') => {
    if (run('insert or ignore into entries values (?, ?, ?, ?, ?)', account, kind, ref, cents, now()) === 0) return false;
    run(`update accounts set ${pot} = ${pot} + ? where id = ?`, cents, account);
    return true;
  };
  // What's left of a month's credit goes.
  const endCredit = (a) => { if (a.plan_cents > 0) move(a.id, 'ended', randomUUID(), -a.plan_cents, 'plan_cents'); };
  // Brings an account up to date: a plan that ran out goes back to Free, and a new month brings new credit and tasks.
  // A month's credit only comes once that month is paid for, and a bigger plan in the same month brings just the difference.
  // Call it inside `together`.
  const upToDate = (id) => {
    let a = one('select * from accounts where id = ?', id);
    if (!a) return null;
    if (a.plan !== 'free' && a.plan_until !== null && a.plan_until <= now()) {
      endCredit(a);
      run(`update accounts set plan = 'free', plan_from = plan_until, plan_until = null, paid_until = null, extra = 0, later = null, month = -1, month_credit = 0 where id = ?`, id);
      a = one('select * from accounts where id = ?', id);
    }
    const from = a.plan_from ?? a.created_at; const { n, next } = monthOf(from, now());
    if (n !== a.month) { endCredit(a); run('update accounts set month = ?, tasks = 0, month_credit = 0 where id = ?', n, id); a = one('select * from accounts where id = ?', id); }
    const { credit } = PLANS[a.plan];
    if (credit > a.month_credit && addMonths(from, n) < (a.paid_until ?? Infinity)) {
      move(id, 'plan', `${id}:${from}:${n}:${credit}`, credit - a.month_credit, 'plan_cents');
      run('update accounts set month_credit = ? where id = ?', credit, id);
      a = one('select * from accounts where id = ?', id);
    }
    return { ...a, next };
  };
  const current = (id) => together(() => upToDate(id));
  const here = (id) => {
    if (now() - (one('select seen_at from accounts where id = ?', id).seen_at ?? 0) > HOUR_MS) run('update accounts set seen_at = ? where id = ?', now(), id);
    const a = current(id);
    return { id: a.id, name: a.name, email: a.email, cents: a.cents + a.plan_cents };
  };
  return {
    addAccount(name, cents = 0) {
      const id = randomUUID(); const key = `pm_${randomBytes(24).toString('hex')}`;
      together(() => { run('insert into accounts (id, name, email, key_hash, created_at, seen_at) values (?, ?, ?, ?, ?, ?)', id, name, addressOf(name), hash(key), now(), now()); if (cents > 0) move(id, 'topup', randomUUID(), cents); });
      return { id, key };
    },
    // Whose key or pass it is. This is also how we know someone is still around.
    accountFor(key) {
      if (typeof key !== 'string') return null;
      const found = key.startsWith('pm_') ? one('select id from accounts where key_hash = ?', hash(key)) : key.startsWith('pma_') ? one(`select account as id from passes where hash = ? and kind = 'access' and until > ?`, hash(key), now()) : null;
      return found ? here(found.id) : null;
    },
    accountIn(session) {
      const found = typeof session === 'string' && session ? one('select account from sessions where hash = ? and until > ?', hash(session), now()) : null;
      return found ? here(found.account) : null;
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
      if (plan === a.plan && plan !== 'free') { const until = addMonths(a.plan_until, months); run('update accounts set plan_until = ?, paid_until = ?, extra = ? where id = ?', until, until, extra ?? a.extra, account); return; }
      endCredit(a);
      const from = Math.max(now(), (a.plan_from ?? 0) + 1); const until = plan === 'free' ? null : addMonths(from, months);
      run('update accounts set plan = ?, plan_from = ?, plan_until = ?, paid_until = ?, extra = ?, month = -1, month_credit = 0 where id = ?', plan, from, until, until, plan === 'free' ? 0 : extra ?? 0, account);
      upToDate(account);
    }),
    // What someone pays for, as Stripe says it is. `from` is the day its months are counted from, `paidUntil` the last day that's
    // paid for, `until` when it stops without more money, and `later` a smaller plan that starts after the paid time.
    setBilling: (account, { sub, plan, extra, yearly, leaving, from, paidUntil, until, later }) => together(() => {
      const a = upToDate(account);
      if (a.plan === 'free' || a.plan_from !== from) { endCredit(a); run('update accounts set month = -1, month_credit = 0 where id = ?', account); }
      run('update accounts set sub = ?, plan = ?, extra = ?, yearly = ?, leaving = ?, plan_from = ?, paid_until = ?, plan_until = ?, later = ? where id = ?', sub, plan, extra, yearly ? 1 : 0, leaving ? 1 : 0, from, paidUntil, until, later ? JSON.stringify(later) : null, account);
      upToDate(account);
    }),
    endBilling: (account, sub) => together(() => {
      if (one('select sub from accounts where id = ?', account)?.sub !== sub) return;
      run(`update accounts set sub = null, later = null, leaving = 0, plan_until = case plan when 'free' then null else ? end where id = ?`, now(), account); upToDate(account);
    }),
    billingOf(account) { const a = current(account); return { email: a.email, plan: a.plan, extra: a.extra, customer: a.customer, sub: a.sub, checkout: a.checkout, yearly: a.yearly === 1, leaving: a.leaving === 1, from: a.plan_from, paidUntil: a.paid_until, until: a.plan_until, later: a.later ? JSON.parse(a.later) : null }; },
    setCustomer: (account, customer) => run('update accounts set customer = ?, checkout = null where id = ?', customer, account),
    setCheckout: (account, checkout) => run('update accounts set checkout = ? where id = ?', checkout, account),
    setLater: (account, later) => run('update accounts set later = ? where id = ?', later ? JSON.stringify(later) : null, account),
    accountOfCustomer: (customer) => (typeof customer === 'string' ? one('select id from accounts where customer = ?', customer)?.id ?? null : null),
    running: () => db.prepare('select sub from accounts where sub is not null').all().map((a) => a.sub),
    // Takes back credit whose payment was refunded or disputed. `total` is everything taken back for that payment so far,
    // and it never takes more than is left.
    takeBack: (account, payment, total) => together(() => {
      if (!one(`select 1 from entries where kind = 'topup' and ref = ? and account = ?`, payment, account)) return false;
      const taken = -one(`select coalesce(sum(cents), 0) as n from entries where kind = 'taken' and substr(ref, 1, ?) = ?`, payment.length + 1, `${payment}:`).n;
      const cents = Math.min(total - taken, one('select cents from accounts where id = ?', account).cents);
      if (cents > 0) move(account, 'taken', `${payment}:${total}`, -cents);
      return true;
    }),
    setting: (key) => one('select value from settings where key = ?', key)?.value ?? null,
    setSetting: (key, value) => run('insert into settings values (?, ?) on conflict do update set value = excluded.value', key, value),

    // Signing in. Codes, sessions and passes are only kept as hashes.
    setCode: (email, code, until) => run('insert into codes (email, hash, until) values (?, ?, ?) on conflict do update set hash = excluded.hash, tries = 0, until = excluded.until', email, hash(`${email}:${code}`), until),
    // Each wrong try is counted, and a right one uses the code up.
    useCode: (email, code, most) => together(() => {
      if (run('update codes set tries = tries + 1 where email = ? and until > ? and tries < ?', email, now(), most) === 0) return false;
      return run('delete from codes where email = ? and hash = ?', email, hash(`${email}:${code}`)) === 1;
    }),
    signIn(email, session, until) {
      const id = one('select id from accounts where email = ?', email)?.id ?? this.addAccount(email).id;
      run('delete from sessions where until <= ?', now()); run('insert into sessions values (?, ?, ?)', hash(session), id, until);
      return id;
    },
    signOut: (session) => run('delete from sessions where hash = ?', hash(session)),
    addApp: ({ id, name, returns }) => run('insert into apps values (?, ?, ?, ?)', id, name, JSON.stringify(returns), now()),
    app(id) { const a = one('select id, name, returns from apps where id = ?', id); return a ? { ...a, returns: JSON.parse(a.returns) } : null; },
    addPass: ({ pass, kind, account, app, appName, connection, until, more = null }) => { run('delete from passes where until <= ?', now()); run('insert into passes values (?, ?, ?, ?, ?, ?, ?, ?)', hash(pass), kind, account, app, appName, connection, until, more && JSON.stringify(more)); },
    // Takes a pass out of use. A used refresh pass still works for `grace`, because apps sometimes ask twice at once.
    usePass: (pass, kind, grace = 0) => together(() => {
      const p = one('select account, app, app_name as appName, connection, more from passes where hash = ? and kind = ? and until > ?', hash(pass), kind, now());
      if (!p) return null;
      if (grace) run('update passes set until = min(until, ?) where hash = ?', now() + grace, hash(pass)); else run('delete from passes where hash = ?', hash(pass));
      return { ...p, more: p.more ? JSON.parse(p.more) : null };
    }),
    connections: (account) => db.prepare(`select connection as id, max(app_name) as name from passes where account = ? and kind = 'refresh' and until > ? group by connection order by name`).all(account, now()),
    endConnection: (account, connection) => run('delete from passes where account = ? and connection = ?', account, connection),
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
    addChange: ({ id, account, adAccount, text, plan }) => run('insert into changes (id, account, ad_account, text, plan, at) values (?, ?, ?, ?, ?, ?)', id, account, adAccount, text, JSON.stringify(plan), now()),
    change: (account, id) => one('select * from changes where id = ? and account = ?', id, account) ?? null,
    changes: (account, limit = 50) => db.prepare('select * from changes where account = ? order by at desc, rowid desc limit ?').all(account, limit),
    // Takes a waiting change for sending. Only one caller gets it. Each is sent later than the one before, even in the same millisecond.
    takeChange: (account, id) => run(`update changes set status = 'sending', sent_at = max(?, coalesce((select max(sent_at) from changes where account = ?), 0) + 1) where id = ? and account = ? and status = 'waiting'`, now(), account, id, account) === 1,
    // One still being sent after 5 minutes was lost. The real answer may still come and replace this.
    endSending: () => run(`update changes set status = 'unknown', problem = ?, at = ?, open = 1 where status = 'sending' and coalesce(sent_at, at) < ?`, 'We lost track of this one. Check it on the ad platform.', now(), now() - STUCK_MS),
    // New words and plan for a change that still waits.
    setWords: (id, { text, plan }, problem) => run(`update changes set text = ?, plan = ?, problem = ? where id = ? and status = 'waiting'`, text, JSON.stringify(plan), problem, id),
    // Back to waiting, with the words and the plan as they are after another look at the platform.
    movedOn: (id, { text, plan }, problem) => run(`update changes set status = 'waiting', problem = ?, text = ?, plan = ?, open = 0 where id = ?`, problem, text, JSON.stringify(plan), id),
    // `open` says it was still under way when we stopped following it, so it can land later.
    endChange: (id, status, problem = null, open = false) => run('update changes set status = ?, problem = ?, open = ?, at = case ? when \'waiting\' then at else ? end where id = ?', status, problem, open ? 1 : 0, status, now(), id),
    // What was sent to an ad account and ended after `since`, in the order it was sent, and whatever is still being sent. `from` is
    // when it was sent, `at` when it ended, and `sure` is false for one that was lost or isn't finished.
    sentSince: (account, adAccount, since) => db.prepare(`select plan, status, at, sent_at, open from changes where account = ? and ad_account = ? and (status = 'sending' or (status in ('done', 'unknown') and at > ?)) order by coalesce(sent_at, at), rowid`).all(account, adAccount, since).map((row) => ({ plan: JSON.parse(row.plan), sure: row.status === 'done' && !row.open, open: row.open === 1 || row.status === 'sending', at: row.at, from: row.sent_at })),
    close: () => db.close(),
  };
};
