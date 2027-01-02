// Accounts, credit and creations, in one SQLite file. One credit is one US cent.
// There are two pots: `cents` was bought or given and stays, `plan_cents` comes with the plan and runs out each month.
// Credit only ever changes together with a line in `entries`. The words behind a creation are never stored.
// Chats are the only words kept, until they're removed or 30 days old. What they cost stays.
// Deleting an account has two steps. From `deleting_at` nobody can sign in to it or start anything. At `deleted_at` its rows are gone,
// and the database itself takes no new ones, so work that was still going on can't bring anything back.
// Suspending one is a lock that can be taken off again. From `suspended_at` nobody gets in or starts anything, and nothing is removed but
// what lets someone in. Payments still count. All of it is read from the file each time, so `npm run suspend` works while the server runs.
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { addressOf } from './mail.mjs';
import { addMonths, EXTRA_MESSAGE, monthOf, paidTo, PLANS, WELCOME } from './plans.mjs';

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
create table if not exists stopped (hash text primary key, account text not null references accounts, until integer not null);
create table if not exists apps (id text primary key, name text not null, returns text not null, at integer not null);
create table if not exists passes (hash text primary key, kind text not null, account text not null references accounts, app text not null, app_name text not null, connection text not null, until integer not null, more text);
create index if not exists passes_by_account on passes (account);
create table if not exists settings (key text primary key, value text not null);
create table if not exists chats (id text primary key, account text not null references accounts, title text not null, model text not null, size integer not null default 0, touched_at integer not null, at integer not null);
create table if not exists turns (id text primary key, key text not null, chat text not null references chats, account text not null references accounts, status text not null default 'working', asked text not null, messages text, shown text, problem text, usd real not null default 0, month integer not null, cents integer not null default 0, plan_cents integer not null default 0, at integer not null, unique (account, key));
create index if not exists turns_by_chat on turns (chat, at);
create index if not exists turns_by_time on turns (at);
create index if not exists chats_by_account on chats (account, touched_at);
create table if not exists devices (token text primary key, account text not null references accounts, zone text, ticket text, ticket_at integer, at integer not null);
create index if not exists devices_by_account on devices (account);
create table if not exists alerts (account text not null references accounts, ad_account text not null, key text not null, name text not null, title text not null, text text not null, open integer not null default 1, told_at integer, at integer not null, primary key (account, ad_account, key));
create table if not exists welcomed (hash text primary key);
create table if not exists sweeps (account text primary key references accounts, at integer not null);
create table if not exists apple (
  id text primary key, account text not null references accounts, shop text not null, signed_at integer not null, looked_at integer not null, plan text, yearly integer not null default 0, leaving integer not null default 0,
  from_at integer, paid_until integer, until integer, later text);
create index if not exists apple_by_account on apple (account);
create table if not exists apple_month (id text primary key, begins integer not null, ends integer not null, credit integer not null, carried integer not null, messages integer not null, carried_messages integer not null);`;
// Added after the first version, so an older file gets them too.
const LATER = {
  accounts: { plan: `text not null default 'free'`, plan_from: 'integer', plan_until: 'integer', extra: 'integer not null default 0', plan_cents: 'integer not null default 0 check (plan_cents >= 0)', month: 'integer not null default -1', tasks: 'integer not null default 0', seen_at: 'integer',
    messages: 'integer not null default 0', period: 'integer not null default 0', ai_ok_at: 'integer', making_ok_at: 'integer',
    email: 'text', month_credit: 'integer not null default 0', paid_until: 'integer', customer: 'text', sub: 'text', checkout: 'text', yearly: 'integer not null default 0', leaving: 'integer not null default 0', later: 'text',
    biller: 'text', aside: 'text', deleting_at: 'integer', deleted_at: 'integer', deletion: 'text', suspended_at: 'integer' },
  // `period` is the month of the account it was paid in. One from before we kept that has none.
  creations: { plan_cents: 'integer not null default 0', key: 'text', period: 'integer' },
  ads: { asleep: 'integer not null default 0', watched_at: 'integer', watch_tried_at: 'integer', watch_done_at: 'integer', watch_tries: 'integer not null default 0', unchecked: 'integer not null default 0' },
  // What a chat answer counts for when it's lost. `usd` is what it can cost at most until its next step, and then what it did cost.
  turns: { lost_usd: 'real' },
  changes: { sent_at: 'integer', open: 'integer not null default 0' },
  devices: { session: 'text' },
  picks: { found_at: 'integer' },
  // `period` is Apple's number for the time that's paid for now, and `ends` its end. `next` is a renewal that's paid already and waits for
  // that end. `held` is what a refund took, in case Apple takes the refund back. `free` is a free trial.
  apple: { period: 'text', ends: 'integer', next: 'text', held: 'text', free: 'integer not null default 0' },
  // When a line of someone who's gone has to go.
  apple_month: { until: 'integer' },
};

const hash = (key) => createHash('sha256').update(key).digest('hex');
// Codes for deleting are kept next to the ones for signing in, under a name that can't be an email address, so neither works as the other.
const deleteCode = (account) => `delete:${account}`;
// All that's kept of an ad account that brought its welcome credit, once that person is gone.
const welcomeHash = (adAccount) => hash(`welcome:${adAccount}`);
const DAY_MS = 24 * 60 * 60_000;
const HOUR_MS = 60 * 60_000;
// A chat answer or a change still going after this long was lost, for example to a restart.
const STUCK_MS = 5 * 60_000;
const CHAT_KEPT_MS = 30 * DAY_MS;
// How long a problem that's gone is kept.
const ALERT_KEPT_MS = 30 * DAY_MS;
// The longest anything about what a deleted person's plan gave is kept.
const GONE_KEPT_MS = 30 * DAY_MS;
const MOST_DEVICES = 10;
// How often one round tries someone whose check was cut off.
const MOST_TRIES = 2;
// What all chats together may cost in a day when nobody set a number.
const CHAT_DAILY_USD = 50;
// The same for everything the studio makes.
const STUDIO_DAILY_USD = 50;
const LOG_WAIT_MS = 50;
// What the person of a suspended account reads, and only after a right code or with the iPhone's pass that the suspension ended.
export const SUSPENDED = 'This account is suspended. Write to support@punchymango.com.';
// What lets someone in. It ends as soon as deleting starts, and when an account is suspended.
const LETS_IN = ['sessions', 'passes', 'devices'];
// What goes with an account. Turns and chats go a day later, and accounts and entries keep a line without anything about the person.
const GOES = [...LETS_IN, 'stopped', 'alerts', 'picks', 'changes', 'creations', 'ads', 'apple'];
// Money someone paid, and what went back. These lines stay for bookkeeping, and the same payment can't add credit again. An `apple` line
// says whose a plan from Apple is. It goes on there after the account is gone, and nobody else may use it.
const PAYMENTS = `('topup', 'taken', 'apple')`;
// `apple_month` has what one subscription at Apple gave in the month that runs: its credit and messages, and how much of that came along from
// a smaller plan before. It has no account in it. It stays when an account goes, as the subscription goes on, but only until that month ends or for 30 days.
// How a purchase at Apple is called in `entries`.
const appleRef = (id) => `apple:${id}`;
const numberOr = (value, other) => (Number.isFinite(value) ? value : other);
// When something last happened to a change. `at` is when it was suggested or ended, and it can be sent long after it was suggested.
const TOUCHED = 'max(at, coalesce(sent_at, 0))';
// A removed chat keeps its line, because its turns still count towards the daily cap. Its title is blank, and only then.
const titleOf = (asked) => Array.from(asked.trim()).slice(0, 60).join('') || 'New chat';

export const openStore = (path, { now = Date.now } = {}) => {
  const db = new DatabaseSync(path);
  // With secure_delete, what's removed is overwritten, so it isn't left in the file.
  db.exec('pragma busy_timeout = 3000; pragma journal_mode = wal; pragma foreign_keys = on; pragma secure_delete = on;');
  db.exec(TABLES);
  for (const [table, columns] of Object.entries(LATER)) {
    const known = db.prepare(`pragma table_info(${table})`).all().map((c) => c.name);
    for (const [name, type] of Object.entries(columns)) if (!known.includes(name)) db.exec(`alter table ${table} add column ${name} ${type}`);
  }
  db.exec('create unique index if not exists accounts_by_email on accounts (email); create unique index if not exists accounts_by_customer on accounts (customer); create index if not exists accounts_by_deletion on accounts (deletion);');
  // An older version of the server doesn't clear who billed when an Apple plan runs out.
  db.exec(`update accounts set biller = null where biller = 'apple' and plan = 'free'`);
  // The same key from the same person is the same creation, also after it's removed.
  db.exec('create unique index if not exists creations_by_key on creations (account, key) where key is not null');
  // What's going on right now is a handful of lines in a big table, and it's asked for all the time.
  db.exec(`create index if not exists creations_working on creations (account) where status = 'working'; create index if not exists creations_by_time on creations (created_at);
    create index if not exists changes_sending on changes (account) where status = 'sending'; create index if not exists turns_working on turns (status, at, account) where status = 'working';`);
  // Plans from before we kept who bills are all Stripe's.
  db.exec(`update accounts set biller = 'stripe' where sub is not null and biller is null`);
  // Nothing is written for someone who's gone, whatever was still going on. That goes for every table with an account, also later ones.
  for (const { name } of db.prepare(`select m.name from sqlite_master m join pragma_table_info(m.name) c on c.name = 'account' where m.type = 'table'`).all()) {
    db.exec(`create trigger if not exists ${name}_not_for_deleted before insert on ${name} when (select ${LETS_IN.includes(name) ? 'deleting_at' : 'deleted_at'} from accounts where id = new.account) is not null begin select raise(ignore); end`);
  }
  for (const name of LETS_IN) db.exec(`create trigger if not exists ${name}_not_for_suspended before insert on ${name} when (select suspended_at from accounts where id = new.account) is not null begin select raise(ignore); end`);
  db.exec('create trigger if not exists accounts_stay_deleted before update on accounts when old.deleted_at is not null begin select raise(ignore); end');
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
  // Someone can pay at Stripe and at Apple at the same time. Then the bigger plan counts. Apple's plans are in `apple`. Stripe's is in the
  // account itself, and moves to `aside` while one from Apple counts. Everything a plan needs is in `{ biller, plan, extra, yearly,
  // leaving, from, paidUntil, until, later }`.
  const asideOf = (a) => (a.aside ? JSON.parse(a.aside) : {});
  const stripePlanOf = (a) => (a.biller === 'stripe' ? { plan: a.plan, extra: a.extra, yearly: a.yearly === 1, leaving: a.leaving === 1, from: a.plan_from, paidUntil: a.paid_until, until: a.plan_until, later: a.later ? JSON.parse(a.later) : null } : asideOf(a).stripe ?? null);
  const isOn = (a, plan) => a.biller === plan.biller && a.plan_from === plan.from;
  // Every plan that's paid for now, the one that counts first.
  const livePlans = (a, stripe = stripePlanOf(a)) => {
    const apple = db.prepare('select * from apple where account = ? and plan is not null').all(a.id).map((x) => ({ biller: 'apple', plan: x.plan, extra: 0, yearly: x.yearly === 1, leaving: x.leaving === 1, from: x.from_at, paidUntil: x.paid_until, until: x.until, later: x.later ? JSON.parse(x.later) : null }));
    const size = (p) => Object.keys(PLANS).indexOf(p.plan); const counts = (p) => Number(isOn(a, p));
    return [...(stripe ? [{ ...stripe, biller: 'stripe' }] : []), ...apple].filter((p) => p.plan !== 'free' && p.until > now()).sort((x, y) => size(y) - size(x) || y.extra - x.extra || counts(y) - counts(x) || y.until - x.until);
  };
  // Each plan brings its own credit and messages. `aside.left` is what the plan that doesn't count has of the month it gave them in:
  // `{ biller, from, month, cents, credit, messages }`, with `messages` the ones used. The plan that counts has the rest, and is used first.
  const runs = (left) => monthOf(left.from, now()).n === left.month;
  // What's left of the other plan's credit.
  const asideCents = (a) => Math.min(a.plan_cents, asideOf(a).left?.cents ?? 0);
  const setLeft = (a, left) => { const stripe = asideOf(a).stripe ?? null; run('update accounts set aside = ? where id = ?', stripe || left ? JSON.stringify({ stripe, left }) : null, a.id); };
  // Before the plan that counts gets credit: what was used of the other one's is gone for good.
  const trimLeft = (id) => { const a = one('select * from accounts where id = ?', id); const { left } = asideOf(a); if (left && left.cents > a.plan_cents) setLeft(a, { ...left, cents: a.plan_cents }); };
  const isLeft = (left, plan) => left?.biller === plan.biller && left.from === plan.from;
  // Puts an account on the first of its `live` plans. Call it inside `together`, with `upToDate` after it.
  const putOn = (a, live, stripe) => {
    const [plan] = live; let { left = null } = asideOf(a);
    if (a.plan === 'free' || !isOn(a, plan)) {
      const { n } = monthOf(plan.from, now()); const back = isLeft(left, plan) && left.month === n ? left : null;
      // What the plan from before has. Credit of a plan that's over by now isn't part of it, and goes with the next month.
      const own = a.plan_cents - (left && !back && runs(left) && live.some((p) => isLeft(left, p)) ? 0 : asideCents(a));
      if (a.plan !== 'free' && live.some((p) => isOn(a, p))) {
        // The plan from before is still paid for, so what it has stays, and is remembered for when it's the only one again.
        left = { biller: a.biller, from: a.plan_from, month: a.month, cents: own, credit: a.month_credit, messages: a.messages };
        // With nothing to go back to, a new month begins for this plan, without ending the credit there is.
        run('update accounts set month = ?, month_credit = ?, messages = ? where id = ?', n, back?.credit ?? 0, back?.messages ?? 0, a.id);
      } else if (back) { endCredit({ id: a.id, plan_cents: own }); run('update accounts set month = ?, month_credit = ?, messages = ? where id = ?', n, back.credit, back.messages ?? a.messages, a.id); left = null; } else run('update accounts set month = -1, month_credit = 0 where id = ?', a.id);
    }
    const kept = plan.biller === 'apple' ? stripe ?? null : null;
    run('update accounts set biller = ?, plan = ?, extra = ?, yearly = ?, leaving = ?, plan_from = ?, paid_until = ?, plan_until = ?, later = ?, aside = ? where id = ?', plan.biller, plan.plan, plan.extra, plan.yearly ? 1 : 0, plan.leaving ? 1 : 0, plan.from, plan.paidUntil, plan.until, plan.later ? JSON.stringify(plan.later) : null, kept || left ? JSON.stringify({ stripe: kept, left }) : null, a.id);
  };
  // After news from Apple: the right plan counts, or none.
  const pickPlan = (a) => {
    const live = livePlans(a);
    if (live[0]?.biller === 'apple' || (live.length && a.biller === 'apple')) putOn(a, live, stripePlanOf(a));
    else if (!live.length && a.biller === 'apple') run('update accounts set plan_until = ? where id = ?', now(), a.id);
  };
  const subOf = (id) => one('select * from apple where id = ?', id);
  const appleMonth = (id) => one('select * from apple_month where id = ?', id);
  const setAppleMonth = (id, m) => run('insert or replace into apple_month (id, begins, ends, credit, carried, messages, carried_messages) values (?, ?, ?, ?, ?, ?, ?)', id, m.begins, m.ends, m.credit, m.carried, m.messages, m.carried_messages);
  // Writes the time that's paid for at Apple, from `from` on.
  const setPeriod = (said, from) => run('update apple set period = ?, ends = ?, next = null, held = null, free = ?, plan = ?, yearly = ?, leaving = ?, from_at = ?, paid_until = ?, until = ?, later = ? where id = ?',
    said.period, said.ends, said.free ? 1 : 0, said.plan, said.yearly ? 1 : 0, said.leaving ? 1 : 0, from, from === said.from ? said.paidUntil : paidTo(from, said.ends), said.until, said.later ? JSON.stringify(said.later) : null, said.id);
  // Starts the renewals that waited for the time before them to end. Answers whether there were any.
  const startNext = (account) => {
    const due = db.prepare(`select ends, next from apple where account = ? and next is not null and ends <= ? and instr(next, '"to":') = 0`).all(account, now());
    for (const { ends, next } of due) setPeriod(JSON.parse(next), ends);
    return due.length > 0;
  };
  // Brings an account up to date: a plan that ran out goes back to Free, and a new month brings new credit and tasks.
  // A month's credit only comes once that month is paid for, and a bigger plan in the same month brings just the difference.
  // `most` is how many messages this month has, and `monthly` the credit a month of the plan brings. Call it inside `together`.
  const upToDate = (id) => {
    let a = one('select * from accounts where id = ?', id);
    if (!a) return null;
    if (startNext(id)) { pickPlan(a); a = one('select * from accounts where id = ?', id); }
    if (a.plan !== 'free' && a.plan_until !== null && a.plan_until <= now()) {
      const live = livePlans(a);
      if (live.length) putOn(a, live, stripePlanOf(a));
      else {
        endCredit(a);
        run(`update accounts set plan = 'free', plan_from = plan_until, plan_until = null, paid_until = null, extra = 0, later = null, aside = null, month = -1, month_credit = 0, biller = case when biller <> 'apple' then biller when sub is not null then 'stripe' end where id = ?`, id);
      }
      a = one('select * from accounts where id = ?', id);
    }
    const from = a.plan_from ?? a.created_at; const { n, next } = monthOf(from, now()); const begins = addMonths(from, n);
    if (n !== a.month) {
      // What the other plan has stays for as long as its own month runs and it's paid for.
      const { left = null } = asideOf(a); const keep = left && runs(left) && livePlans(a).some((p) => isLeft(left, p)) ? asideCents(a) : null;
      endCredit({ id, plan_cents: a.plan_cents - (keep ?? 0) }); if (left) setLeft(a, keep === null ? null : { ...left, cents: keep });
      run('update accounts set month = ?, period = period + 1, tasks = 0, messages = 0, month_credit = 0 where id = ?', n, id); a = one('select * from accounts where id = ?', id);
    }
    const plan = PLANS[a.plan]; const sub = a.biller === 'apple' ? one('select * from apple where account = ? and from_at = ? and plan = ?', id, from, a.plan) : null;
    const monthly = sub?.free ? 0 : plan.credit; let m = null;
    if (sub) { m = appleMonth(sub.id); if (m?.begins !== begins) { m = { begins, ends: Math.min(next, sub.ends ?? next), credit: 0, carried: 0, messages: plan.messages, carried_messages: 0 }; setAppleMonth(sub.id, m); } }
    // What Apple's plan gave counts for that plan, also when another account had it then.
    const due = monthly + (m?.carried ?? 0); const given = m ? m.credit : a.month_credit;
    if (due > given && begins < (a.paid_until ?? Infinity)) {
      trimLeft(id); move(id, 'plan', `${id}:${from}:${n}:${due}`, due - given, 'plan_cents');
      run('update accounts set month_credit = ? where id = ?', due, id); if (m) run('update apple_month set credit = ? where id = ?', due, sub.id);
      a = one('select * from accounts where id = ?', id);
    }
    return { ...a, next, monthly, most: m?.messages ?? plan.messages };
  };
  // Call this after `upToDate` and then the change, so the old plan is settled first.
  const choosePlan = (id) => { pickPlan(one('select * from accounts where id = ?', id)); upToDate(id); };
  // What's still there of the credit a plan at Apple gave this month. While a bigger plan at Stripe counts, that's in `left`.
  const shareOf = (a, sub) => {
    const { left = null } = asideOf(a); const m = appleMonth(sub.id); const plan = { biller: 'apple', from: sub.from_at }; if (!m) return 0;
    if (isOn(a, plan)) return Math.min(a.plan_cents - asideCents(a), m.credit);
    return isLeft(left, plan) && runs(left) && now() < m.ends ? asideCents(a) : 0;
  };
  // How many messages of that plan were used this month.
  const usedOf = (a, sub) => { const { left = null } = asideOf(a); const plan = { biller: 'apple', from: sub.from_at }; return isOn(a, plan) ? a.messages : isLeft(left, plan) && runs(left) ? left.messages ?? 0 : 0; };
  const takePlanCredit = (account, cents) => { if (cents > 0) move(account, 'ended', randomUUID(), -cents, 'plan_cents'); };
  // Gives an account plan credit that was given before: to another account, or before a refund that Apple took back.
  const handOver = (account, sub, cents, messages = null) => {
    const plan = { biller: 'apple', from: sub.from_at }; trimLeft(account); if (cents > 0) move(account, 'moved', randomUUID(), cents, 'plan_cents'); const a = one('select * from accounts where id = ?', account);
    if (isOn(a, plan)) { if (messages !== null) run('update accounts set messages = ? where id = ?', messages, account); return; }
    const m = appleMonth(sub.id); if (m && (cents > 0 || messages !== null)) setLeft(a, { ...plan, month: monthOf(sub.from_at, now()).n, cents, credit: m.credit, messages: messages ?? 0 });
  };
  // A bigger plan at Apple starts a new month at once. Apple takes the full price and pays back the unused time of the old plan, so it
  // brings its full credit without what the old plan had for that time, and what's left stays. That goes for messages too. `old` is the plan
  // before, or null when its account is gone. Then all of it counts as used. Answers the credit that goes along to another account.
  const growPlan = (account, said, old, m) => {
    const plan = PLANS[said.plan]; const unused = Math.min(1, (m.ends - said.from) / (m.ends - m.begins));
    const holder = old && isOpen(old.account) ? one('select * from accounts where id = ?', old.account) : null; const same = holder?.id === account; const on = Boolean(holder) && isOn(holder, { biller: 'apple', from: old.from_at });
    const carried = m.credit - Math.round(unused * (m.credit - m.carried)); const used = same ? 0 : holder ? usedOf(holder, old) : m.messages;
    const words = m.messages - Math.round(unused * (m.messages - m.carried_messages)) - used;
    // Only when the new plan gives less, such as a free trial.
    const over = Math.max(0, m.credit - carried - (said.free ? 0 : plan.credit)); const share = holder ? shareOf(holder, old) : 0;
    takePlanCredit(holder?.id, same ? Math.min(share, over) : share);
    setPeriod(said, said.from); setAppleMonth(said.id, { begins: said.from, ends: Math.min(addMonths(said.from, 1), said.ends), credit: m.credit - over, carried, messages: plan.messages + words, carried_messages: words });
    if (same && on) run('update accounts set plan_from = ?, month = 0 where id = ?', said.from, account);
    else if (same && isLeft(asideOf(holder).left, { biller: 'apple', from: old.from_at })) setLeft(holder, { ...asideOf(holder).left, from: said.from, month: 0, cents: share - Math.min(share, over) });
    else if (holder && !same && isLeft(asideOf(holder).left, { biller: 'apple', from: old.from_at })) setLeft(holder, null);
    return same ? 0 : Math.max(0, share - over);
  };
  // A refund ends the plan, and takes what's left of its credit. What it took is kept, so exactly that can come back.
  const endForRefund = (account, said) => {
    const sub = subOf(said.id); const a = one('select * from accounts where id = ?', account); const m = appleMonth(said.id); const others = livePlans(a).some((p) => p.biller !== 'apple' || p.from !== sub.from_at); const on = isOn(a, { biller: 'apple', from: sub.from_at });
    const cents = on && !others ? a.plan_cents : shareOf(a, sub); const messages = usedOf(a, sub);
    takePlanCredit(account, cents); if (!on && cents > 0) setLeft(a, { ...asideOf(a).left, cents: 0 });
    run('update apple set held = ?, next = null, leaving = ?, until = ?, later = null where id = ?', JSON.stringify({ begins: m?.begins ?? null, cents, messages }), said.leaving ? 1 : 0, said.until, said.id);
  };
  // Takes back credit. `total` is everything taken back for that payment so far, and it never takes more than is left. Each total gets a
  // line, with 0 when nothing was left, so hearing it again doesn't take credit that was bought later.
  const takeCredit = (account, payment, total) => {
    const lines = db.prepare(`select ref, cents from entries where kind = 'taken' and substr(ref, 1, ?) = ?`).all(payment.length + 1, `${payment}:`).map((x) => ({ cents: x.cents, parts: x.ref.slice(payment.length + 1).split(':') }));
    // Apple can take a refund back. After that the same amount can be refunded once more.
    const backs = lines.filter((x) => x.parts[0] === 'back').length; const open = lines.filter((x) => x.parts[0] !== 'back' && Number(x.parts[1] ?? 1) === backs + 1);
    const heard = Math.max(0, ...open.map((x) => Number(x.parts[0])));
    if (total === 0 && open.length) move(account, 'taken', `${payment}:back:${backs + 1}`, -open.reduce((sum, x) => sum + x.cents, 0));
    else if (total > heard) move(account, 'taken', `${payment}:${total}${backs ? `:${backs + 1}` : ''}`, -Math.min(total - heard, one('select cents from accounts where id = ?', account).cents));
  };
  // Notes what Apple said about a purchase. False when it said something newer before. Of two things it signed at the same moment, one that
  // takes the purchase back wins, and otherwise the first one stays. Call it inside `together`.
  const noteApple = (account, { id, shop, signed, over }) => {
    const old = one('select signed_at from apple where id = ?', id); run('update apple set looked_at = ? where id = ?', now(), id);
    if (old && (signed < old.signed_at || (signed === old.signed_at && !over))) return false;
    run('insert into apple (id, account, shop, signed_at, looked_at) values (?, ?, ?, ?, ?) on conflict do update set account = excluded.account, signed_at = excluded.signed_at', id, account, shop, signed, now());
    return true;
  };
  // The plan from Apple that waits for this account, while another one still has that subscription. It doesn't say whose that is.
  const waitingFor = (account) => { const row = one(`select ends, next from apple where next is not null and instr(next, ?) > 0`, `"to":"${account}"`); return row ? { next: JSON.parse(row.next).plan, starts: row.ends } : null; };
  const isOpen = (account) => Boolean(one('select 1 from accounts where id = ? and deleting_at is null', account));
  // See `setApple`. Call it inside `together`.
  const hearApple = (account, said) => {
    if (!isOpen(account)) return;
    const had = subOf(said.id)?.account; if (had && had !== account && isOpen(had)) upToDate(had);
    upToDate(account); const old = subOf(said.id); const m = appleMonth(said.id);
    // A renewal for someone else on the same Apple ID, up to a day early. The one who has it keeps the paid time. The next look
    // after that hands it over, and `next` has it for when that account is deleted first.
    if (old && old.account !== account && isOpen(old.account) && said.renewal && said.period !== old.period && !old.held && now() < old.ends) { run('update apple set next = ? where id = ?', said.over ? null : JSON.stringify({ ...said, to: account }), said.id); return; }
    if (!noteApple(account, said)) return choosePlan(account);
    run(`insert into entries values (?, 'apple', ?, 0, ?) on conflict do update set account = excluded.account`, account, appleRef(said.id), now());
    const same = old?.period === said.period; const mine = old?.account === account; let along = 0;
    if (mine && !same && said.renewal && !old.held && now() < old.ends) {
      // Apple charges up to a day early. What's paid for now goes on until it ends, with its credit and messages.
      const later = said.plan !== old.plan || said.yearly !== (old.yearly === 1) ? JSON.stringify({ plan: said.plan, extra: 0, yearly: said.yearly, at: old.ends }) : null;
      if (said.over) run('update apple set next = null, leaving = 1, until = ends, later = null where id = ?', said.id); else run('update apple set next = ?, leaving = 0, later = ? where id = ?', JSON.stringify(said), later, said.id);
      return choosePlan(account);
    }
    if (!same) {
      // One that's refunded already starts first too, so it can come back right.
      const begun = said.over ? { ...said, until: said.ends } : said;
      if (!said.renewal && m && !old?.held && !said.afterRefund && m.begins < m.ends && said.from < m.ends) along = growPlan(account, begun, old, m);
      else { setPeriod(begun, said.renewal && old && !old.held && said.from < old.ends ? old.ends : said.from); run('delete from apple_month where id = ?', said.id); }
      // Someone else had it, on the same Apple ID.
      if (old && !mine && isOpen(old.account)) choosePlan(old.account);
    } else if (!said.over) setPeriod(said, old.from_at);
    if (!same || !said.over) choosePlan(account);
    const sub = subOf(said.id); handOver(account, sub, along);
    if (said.over) { if (!sub.held) endForRefund(account, said); return choosePlan(account); }
    const held = same && old.held ? JSON.parse(old.held) : null; if (held === null || held.begins === null || held.begins !== appleMonth(said.id)?.begins || now() >= appleMonth(said.id).ends) return;
    handOver(account, sub, held.cents, held.messages);
  };
  const current = (id) => together(() => upToDate(id));
  // Everyone who comes in with a session, a pass or a key passes here, so this is where a suspended account stops.
  const here = (id) => {
    const { seen_at: seenAt, suspended_at: suspendedAt } = one('select seen_at, suspended_at from accounts where id = ?', id); if (suspendedAt) return null;
    if (now() - (seenAt ?? 0) > HOUR_MS) run('update accounts set seen_at = ? where id = ?', now(), id);
    const a = current(id);
    return { id: a.id, name: a.name, email: a.email, cents: a.cents + a.plan_cents };
  };
  // Marks a working turn failed and gives the message or credit back, once. After a new month began, the new count and the new
  // plan credit are left alone (`period` goes up with each new month). Bought credit always goes back. Call it inside `together`.
  const failWorking = (id, problem, shown = null) => {
    const turn = one(`select turns.account, turns.month, turns.cents, turns.plan_cents, chats.title from turns join chats on chats.id = turns.chat where turns.id = ? and turns.status = 'working'`, id);
    if (!turn) {
      // It may have failed before its last cards came. They're added, each once.
      const ended = shown && one(`select turns.shown from turns join chats on chats.id = turns.chat where turns.id = ? and turns.status = 'failed' and chats.title <> ''`, id);
      if (ended) { const had = JSON.parse(ended.shown ?? '[]'); const known = new Set(had.map((part) => JSON.stringify(part))); run('update turns set shown = ? where id = ?', JSON.stringify([...had, ...shown.filter((part) => !known.has(JSON.stringify(part)))]), id); }
      return;
    }
    // A removed chat keeps no words.
    const kept = turn.title !== '';
    run(`update turns set status = 'failed', problem = ?, shown = ? where id = ?`, kept ? problem : null, kept && shown ? JSON.stringify(shown) : null, id);
    const same = upToDate(turn.account).period === turn.month;
    if (same && turn.cents === 0) run('update accounts set messages = max(0, messages - 1) where id = ?', turn.account);
    if (same && turn.plan_cents > 0) move(turn.account, 'plan_chat_refund', id, turn.plan_cents, 'plan_cents');
    if (turn.cents > turn.plan_cents) move(turn.account, 'chat_refund', id, turn.cents - turn.plan_cents);
  };
  const failStuck = (before = now() - STUCK_MS, where = '', ...values) => {
    for (const { id } of db.prepare(`select id from turns where status = 'working' and at < ? ${where}`).all(before, ...values)) { run('update turns set usd = coalesce(lost_usd, usd) where id = ?', id); failWorking(id, 'That didn’t work, and the message wasn’t counted.'); }
  };
  // What an answer really cost takes the place of the guess, even when it comes in after its turn was given up on.
  const addCost = (id, usd) => run('update turns set usd = coalesce(?, usd) where id = ?', numberOr(usd, null), id);
  const liveChat = (account, id) => one(`select * from chats where id = ? and account = ? and title <> ''`, id, account) ?? null;
  const blank = (chat) => {
    run(`update turns set asked = '', messages = null, shown = null, problem = null where chat = ?`, chat);
    run(`update chats set title = '' where id = ?`, chat);
  };
  // What the chats of someone who's gone cost counts towards the daily cap for a day. Then those lines go too. Call it inside `together`.
  const tidyGone = () => {
    const gone = '(select id from accounts where deleted_at is not null)';
    run(`delete from turns where account in ${gone} and at <= ?`, now() - DAY_MS);
    run(`delete from chats where account in ${gone} and id not in (select chat from turns)`);
    // An older version of the server doesn't know these.
    run(`delete from apple where account in ${gone}`); run('delete from apple_month where coalesce(until, ends) <= ? and id not in (select id from apple)', now());
  };
  // Empties the file with the latest writes, which still has older versions of everything. Call it outside `together`.
  // It waits for whatever is reading the database, and the whole server with it, so that's kept short. The next round tries again.
  const clearLog = () => {
    const { timeout } = one('pragma busy_timeout');
    db.exec(`pragma busy_timeout = ${LOG_WAIT_MS}`);
    try { db.exec('pragma wal_checkpoint(truncate)'); } finally { db.exec(`pragma busy_timeout = ${timeout}`); }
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
    // Whether suspending the account is what ended this session. It lets nobody in, and only says why.
    isStopped: (session) => Boolean(one('select 1 from stopped join accounts on accounts.id = stopped.account where hash = ? and until > ? and suspended_at is not null', hash(session), now())),
    // `isDeleting` is true from the moment it's locked. Once it's gone, no account has that email.
    accountWith(email) { const a = one('select id, deleting_at, suspended_at from accounts where email = ?', email); return a ? { id: a.id, isDeleting: a.deleting_at !== null, suspendedAt: a.suspended_at } : null; },
    accountNamed: (name) => one('select id, name, cents from accounts where name = ?', name) ?? null,
    balance: (account) => { const a = current(account); return a ? a.cents + a.plan_cents : 0; },
    // The plan someone is on, what it gives them and what's left of it this month.
    planOf(account) {
      const a = current(account); const plan = PLANS[a.plan]; const waiting = waitingFor(account);
      return { id: a.plan, name: plan.name, adAccounts: plan.adAccounts + a.extra, tasks: plan.tasks, tasksUsed: a.tasks, messages: a.most, messagesUsed: a.messages, monthly: a.monthly, monthlyLeft: a.plan_cents, own: a.cents, next: a.next, until: a.plan_until, ...(waiting ? { waiting } : {}) };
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
    setBilling: (account, { sub, ...plan }) => together(() => {
      const a = upToDate(account); run('update accounts set sub = ? where id = ?', sub, account);
      // One that's over already is written too, as Stripe says so.
      const live = livePlans(a, plan); putOn(a, live.length ? live : [{ ...plan, biller: 'stripe' }], plan);
      upToDate(account);
    }),
    // The same for a plan from Apple, as Apple signed it. `period` is Apple's number for this paid time and `ends` its end, `over` is true
    // once it was refunded, `renewal` says that it was a renewal, and `free` that it's a free trial, which brings no credit.
    // `afterRefund` says that the plan before this one was refunded, when its account is gone.
    setApple: (account, said) => together(() => hearApple(account, said)),
    // Credit bought through Apple, and `back` of it that Apple gave back. The mark and the credit come in the same step.
    setAppleCredit: (account, { id, shop, signed, cents, back }) => together(() => {
      if (!isOpen(account) || !noteApple(account, { id, shop, signed, over: back > 0 })) return;
      const ref = appleRef(id);
      if (back < cents) move(account, 'topup', ref, cents);
      if (one(`select 1 from entries where kind = 'topup' and ref = ?`, ref)) takeCredit(account, ref, back);
    }),
    // Whose a purchase at Apple is, also after that account is gone.
    appleOwner: (id) => one(`select account from entries where kind in ('topup', 'apple') and ref = ?`, appleRef(id))?.account ?? null,
    // Whether a plan at Apple gave something this month to an account that's gone.
    gaveBefore: (id) => Boolean(one('select 1 from apple_month where id = ? and id not in (select id from apple)', id)),
    // The plans from Apple nobody looked at since `before`, and that weren't over yet at `ended`.
    appleToLook: (before, ended) => db.prepare('select id, shop, account from apple where plan is not null and looked_at <= ? and until > ? order by looked_at, rowid').all(before, ended),
    // Who can get something: an account that's there and isn't being deleted.
    buyer: (account) => (isOpen(account) ? one('select email from accounts where id = ?', account) : null),
    // Every plan someone pays for now, the one that counts first.
    billsOf: (account) => livePlans(current(account)),
    endBilling: (account, sub) => together(() => {
      if (one('select sub from accounts where id = ?', account)?.sub !== sub) return;
      if (one('select biller from accounts where id = ?', account).biller === 'apple') run(`update accounts set sub = null, aside = json_set(aside, '$.stripe', null) where id = ?`, account);
      else run(`update accounts set biller = null, sub = null, later = null, leaving = 0, plan_until = case plan when 'free' then null else ? end where id = ?`, now(), account);
      upToDate(account);
    }),
    // `stripe` is the plan at Stripe, also while a bigger one from Apple counts.
    billingOf(account) { const a = current(account); return { stripe: stripePlanOf(a), email: a.email, biller: a.biller, plan: a.plan, extra: a.extra, customer: a.customer, sub: a.sub, checkout: a.checkout, yearly: a.yearly === 1, leaving: a.leaving === 1, from: a.plan_from, paidUntil: a.paid_until, until: a.plan_until, later: a.later ? JSON.parse(a.later) : null }; },
    setCustomer: (account, customer) => run('update accounts set customer = ?, checkout = null where id = ?', customer, account),
    setCheckout: (account, checkout) => run('update accounts set checkout = ? where id = ?', checkout, account),
    setLater: (account, later) => run('update accounts set later = ? where id = ?', later ? JSON.stringify(later) : null, account),
    accountOfCustomer: (customer) => (typeof customer === 'string' ? one('select id from accounts where customer = ?', customer)?.id ?? null : null),
    running: () => db.prepare('select sub from accounts where sub is not null').all().map((a) => a.sub),
    // Takes back credit whose payment was refunded or disputed.
    takeBack: (account, payment, total) => together(() => {
      if (!one(`select 1 from entries where kind = 'topup' and ref = ? and account = ?`, payment, account)) return false;
      takeCredit(account, payment, total);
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
    // A code nobody used goes once it ran out, and the address it was for goes with it.
    tidyCodes: () => run('delete from codes where until <= ?', now()),
    // What's kept of a session that a suspension ended, once that session would have run out anyway.
    tidyStopped: () => run('delete from stopped where until <= ?', now()),
    // Answers null when that account is being deleted or is suspended.
    signIn(email, session, until) {
      const known = one('select id, deleting_at, suspended_at from accounts where email = ?', email); if (known?.deleting_at || known?.suspended_at) return null;
      const id = known?.id ?? this.addAccount(email).id;
      for (const table of ['sessions', 'stopped']) run(`delete from ${table} where until <= ?`, now());
      // It takes none when the account was locked just now.
      return run('insert into sessions values (?, ?, ?)', hash(session), id, until) ? id : null;
    },
    // The phone that used this pass is forgotten too.
    signOut: (session) => together(() => { run('delete from devices where session = ?', hash(session)); run('delete from stopped where hash = ?', hash(session)); return run('delete from sessions where hash = ?', hash(session)); }),
    // Ends every session and forgets every phone.
    signOutAll: (account) => together(() => { run('delete from devices where account = ?', account); return run('delete from sessions where account = ?', account); }),

    // Phones that get notifications. One belongs to whoever signed in on it last, and past the most someone can have, the oldest goes.
    // It's tied to the app's `pass`, and only hears something for as long as that works. Answers false when it doesn't work any more.
    addDevice: (account, token, zone, pass) => together(() => {
      const session = typeof pass === 'string' ? hash(pass) : null;
      if (!one('select 1 from sessions where hash = ? and account = ? and until > ?', session, account, now())) return false;
      // A phone that's added again is there, whatever the receipt of an older notification would say.
      run('insert into devices (token, account, zone, session, at) values (?, ?, ?, ?, ?) on conflict do update set account = excluded.account, zone = excluded.zone, session = excluded.session, ticket = null, ticket_at = null, at = excluded.at', token, account, zone, session, now());
      run('delete from devices where account = ? and token not in (select token from devices where account = ? order by token = ? desc, at desc, rowid desc limit ?)', account, account, token, MOST_DEVICES);
      return true;
    }),
    removeDevice: (account, token) => run('delete from devices where account = ? and token = ?', account, token),
    devices: (account) => db.prepare('select token, zone, at as addedAt from devices where account = ? and session in (select hash from sessions where until > ?) order by at, rowid').all(account, now()),
    // Forgets the phones whose pass ran out.
    tidyDevices: () => run('delete from devices where session is null or session not in (select hash from sessions where until > ?)', now()),
    // Forgets a phone that's gone. With `addedAt`, only when it wasn't added again or taken over since.
    dropDevice: (token, addedAt = null) => run('delete from devices where token = ? and (? is null or at = ?)', token, addedAt, addedAt),
    // A notification sent to a phone, by Expo's number for it, until we know what became of it. One that's still waiting for that
    // stays for a day, so a phone that's told often has its receipts read too. `addedAt` is as above.
    setTicket: (token, ticket, addedAt = null) => run('update devices set ticket = ?, ticket_at = ? where token = ? and (? is null or at = ?) and (ticket is null or ticket_at <= ?)', ticket, now(), token, addedAt, addedAt, now() - DAY_MS),
    endTicket: (ticket) => run('update devices set ticket = null, ticket_at = null where ticket = ?', ticket),
    tickets: () => db.prepare('select token, ticket, ticket_at as at, at as addedAt from devices where ticket is not null order by ticket_at, rowid').all(),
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
    // Ends every AI app, also one that was only just allowed and hasn't picked up its pass yet.
    endPasses: (account) => run('delete from passes where account = ?', account),
    // Counts one task. Answers false when this month's are used up.
    takeTask: (account) => together(() => { const a = upToDate(account); const most = PLANS[a.plan].tasks; if (most !== null && a.tasks >= most) return false; run('update accounts set tasks = tasks + 1 where id = ?', account); return true; }),
    giveTask: (account) => run('update accounts set tasks = max(0, tasks - 1) where id = ?', account),
    // The first ad account brings a little credit: once for each person, and once for each ad account.
    welcome: (account, adAccount) => together(() => upToDate(account).plan === 'free' && !one(`select 1 from entries where account = ? and kind = 'welcome'`, account) && !one('select 1 from welcomed where hash = ?', welcomeHash(adAccount)) && move(account, 'welcome', adAccount, WELCOME)),
    // `ref` is the payment it came from, so the same payment can't add credit twice.
    topUp: (account, ref, cents) => together(() => move(account, 'topup', ref, cents)),
    // Takes the credit and adds the creation together, or does neither. A key we already have starts nothing.
    start: ({ account, key = null, kind, model, cents, usd }, { mostWorking, dailyUsd }) => together(() => {
      if (key !== null && one('select 1 from creations where account = ? and key = ?', account, key)) return { ok: false, why: 'again' };
      const pots = upToDate(account); const held = pots.cents + pots.plan_cents;
      if (pots.deleting_at) return { ok: false, why: 'deleting', cents: held };
      if (pots.suspended_at) return { ok: false, why: 'suspended', cents: held };
      if (one(`select count(*) as n from creations where account = ? and status = 'working'`, account).n >= mostWorking) return { ok: false, why: 'too_many', cents: held };
      if (one(`select coalesce(sum(usd), 0) as spent from creations where status <> 'failed' and created_at > ?`, now() - DAY_MS).spent + usd > numberOr(dailyUsd, STUDIO_DAILY_USD)) return { ok: false, why: 'daily', cents: held };
      if (held < cents) return { ok: false, why: 'not_enough', cents: held };
      const id = randomUUID();
      // The plan's credit goes first, because it runs out.
      const fromPlan = Math.min(cents, pots.plan_cents);
      run('insert into creations (id, account, key, kind, model, cents, plan_cents, period, usd, created_at) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', id, account, key, kind, model, cents, fromPlan, pots.period, usd, now());
      if (fromPlan > 0) move(account, 'plan_spend', id, -fromPlan, 'plan_cents');
      if (cents > fromPlan) move(account, 'spend', id, fromPlan - cents);
      return { ok: true, id, cents: held - cents };
    }),
    // Answers false when it isn't being made any more.
    setJob: (id, job) => run(`update creations set job = ? where id = ? and status = 'working'`, job, id) === 1,
    // The file it's about to become. Answers false when it isn't being made any more.
    setFile: (id, file) => run(`update creations set file = ? where id = ? and status = 'working'`, file, id) === 1,
    finish: (id, file, mime) => run(`update creations set status = 'done', job = null, file = ?, mime = ? where id = ? and status = 'working'`, file, mime, id),
    // Marks it failed and gives the credit back, once. Credit of a month or a plan that's over by now has ended, and stays gone. Then
    // `refunded` is 0 and the words say what came back.
    fail: (id, problem) => together(() => {
      const row = one(`select account, cents, plan_cents, period from creations where id = ? and status = 'working'`, id);
      if (!row) return;
      const { period } = upToDate(row.account); const ended = row.plan_cents > 0 && row.period !== null && row.period !== period;
      const why = ended ? `${problem} The credit that came with your plan has ended since then${row.cents > row.plan_cents ? ', and the credit you bought is back' : ''}.` : problem;
      run(`update creations set status = 'failed', job = null, refunded = ?, problem = ? where id = ?`, ended ? 0 : 1, why, id);
      if (row.plan_cents > 0 && !ended) move(row.account, 'plan_refund', id, row.plan_cents, 'plan_cents');
      if (row.cents > row.plan_cents) move(row.account, 'refund', id, row.cents - row.plan_cents);
    }),
    get: (account, id) => one(`select * from creations where id = ? and account = ? and status <> 'removed'`, id, account) ?? null,
    // Also one that was removed, so its key can't make another.
    byKey: (account, key) => one('select * from creations where account = ? and key = ?', account, key) ?? null,
    byFile: (account, file) => one(`select * from creations where account = ? and file = ? and status = 'done'`, account, file) ?? null,
    // Pictures whose id starts with this, also removed ones.
    picturesLike: (account, start) => db.prepare(`select * from creations where account = ? and kind = 'picture' and substr(id, 1, ?) = ? limit 2`).all(account, start.length, start),
    list: (account, limit = 60) => db.prepare(`select * from creations where account = ? and status <> 'removed' order by created_at desc, rowid desc limit ?`).all(account, limit),
    working: () => db.prepare(`select * from creations where status = 'working'`).all(),
    remove(account, id) {
      const row = one(`select file from creations where id = ? and account = ? and status in ('done', 'failed')`, id, account);
      if (!row) return null;
      // The line stays, so what it cost still counts towards the daily limit.
      run(`update creations set status = 'removed', usd = case status when 'failed' then 0 else usd end, file = null where id = ?`, id);
      return row;
    },
    // Nothing is sent to the AI before the person agrees. The chat and making things each have their own yes.
    agreeAi: (account) => { run('update accounts set ai_ok_at = ? where id = ?', now(), account); },
    disagreeAi: (account) => { run('update accounts set ai_ok_at = null where id = ?', account); },
    agreedAi: (account) => Boolean(one('select ai_ok_at from accounts where id = ?', account)?.ai_ok_at),
    agreeMaking: (account) => { run('update accounts set making_ok_at = ? where id = ?', now(), account); },
    disagreeMaking: (account) => { run('update accounts set making_ok_at = null where id = ?', account); },
    agreedMaking: (account) => Boolean(one('select making_ok_at from accounts where id = ?', account)?.making_ok_at),
    // Counts one chat message, or takes credit for it, and opens its turn, or does neither. `chat` is null for a new chat.
    // The same `key` again is the same message sent twice.
    // A chat whose last answer took more than `mostSize` tokens takes no more, and someone has `mostRunning` answers on their way at most.
    // `guess` says what the first step of an answer can cost, in dollars, from the model and the size of the chat: `most`, which counts
    // until `holdTurn` or the end says more, and `lost`, which counts when the answer is lost.
    startTurn: ({ account, key, chat, model, asked, pay }, { dailyUsd, mostSize = Infinity, mostRunning = Infinity, guess = () => ({ most: 0, lost: 0 }) }) => together(() => {
      const sent = one('select id, chat from turns where account = ? and key = ?', account, key);
      if (sent) return { ok: false, why: 'again', chat: sent.chat, id: sent.id };
      const held = chat === null ? null : liveChat(account, chat);
      if (chat !== null && !held) return { ok: false, why: 'missing' };
      failStuck(undefined, 'and account = ?', account);
      const a = upToDate(account); const plan = PLANS[a.plan]; if (a.suspended_at) return { ok: false, why: 'suspended' };
      if (held && one(`select 1 from turns where chat = ? and status = 'working'`, chat)) return { ok: false, why: 'busy' };
      if (held && held.size > mostSize) return { ok: false, why: 'long' };
      if (one('select coalesce(sum(usd), 0) as spent from turns where at > ?', now() - DAY_MS).spent >= numberOr(dailyUsd, CHAT_DAILY_USD)) return { ok: false, why: 'daily' };
      const counted = a.messages < a.most;
      if (!counted && (a.plan === 'free' || !pay)) return { ok: false, why: 'limit' };
      const cents = counted ? 0 : EXTRA_MESSAGE;
      if (a.cents + a.plan_cents < cents) return { ok: false, why: 'not_enough' };
      if (one(`select count(*) as n from turns where account = ? and status = 'working'`, account).n >= mostRunning) return { ok: false, why: 'slow' };
      const id = randomUUID(); const chatId = held?.id ?? randomUUID();
      const fromPlan = Math.min(cents, a.plan_cents);
      if (held) run('update chats set touched_at = ? where id = ?', now(), chatId);
      else run('insert into chats (id, account, title, model, touched_at, at) values (?, ?, ?, ?, ?, ?)', chatId, account, titleOf(asked), model, now(), now());
      const { most, lost } = guess(held?.model ?? model, held?.size ?? 0);
      run('insert into turns (id, key, chat, account, asked, usd, lost_usd, month, cents, plan_cents, at) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', id, key, chatId, account, asked, most, lost, a.period, cents, fromPlan, now());
      if (counted) run('update accounts set messages = messages + 1 where id = ?', account);
      if (fromPlan > 0) move(account, 'plan_chat', id, -fromPlan, 'plan_cents');
      if (cents > fromPlan) move(account, 'chat', id, fromPlan - cents);
      return { ok: true, id, chat: chatId, model: held?.model ?? model };
    }),
    // Before each step of an answer: counts what it can have cost after it. Answers false, and holds nothing, when `spent` and everyone
    // else's answers are at the day's cap and `extra` dollars more already.
    holdTurn: (id, { spent, most, lost }, { dailyUsd, extra = 0 }) => together(() => {
      if (one('select coalesce(sum(usd), 0) as spent from turns where at > ? and id <> ?', now() - DAY_MS, id).spent + spent >= numberOr(dailyUsd, CHAT_DAILY_USD) + extra) return false;
      run(`update turns set usd = ?, lost_usd = ? where id = ? and status = 'working'`, most, lost, id); return true;
    }),
    // What it did cost so far, between two steps.
    countTurn: (id, usd) => run(`update turns set usd = ?1, lost_usd = ?1 where id = ?2 and status = 'working'`, usd, id),
    // `messages` is what the AI is sent again next time, `shown` is what the person sees. A removed chat keeps neither.
    // Answers whether it was saved, which it isn't when the turn was given up on before.
    finishTurn: (id, { messages, shown, usd, size }) => together(() => {
      addCost(id, usd);
      const turn = one(`select turns.chat, chats.title from turns join chats on chats.id = turns.chat where turns.id = ? and turns.status = 'working'`, id);
      if (!turn) return false;
      const kept = turn.title !== '';
      run(`update turns set status = 'done', messages = ?, shown = ? where id = ?`, kept ? JSON.stringify(messages) : null, kept ? JSON.stringify(shown) : null, id);
      run('update chats set size = ?, touched_at = ? where id = ?', numberOr(size, 0), now(), turn.chat);
      return true;
    }),
    // `shown` is what stays to see of a failed one, such as changes that were really made. Call it again to add ones that came later.
    failTurn: (id, problem, usd = null, shown = null) => together(() => { addCost(id, usd); failWorking(id, problem, shown); }),
    // With `before`, every answer that began before then is over, however short ago. Only for when nothing can be working on them any more.
    endTurns: (before) => together(() => failStuck(before)),
    chats: (account) => db.prepare(`select id, title, touched_at as at from chats where account = ? and title <> '' order by touched_at desc, rowid desc`).all(account),
    chat(account, id) {
      const found = liveChat(account, id);
      if (!found) return null;
      const turns = db.prepare('select id, asked, shown, status, problem, at from turns where chat = ? order by at, rowid').all(id);
      return { id, title: found.title, model: found.model, size: found.size, turns: turns.map((turn) => ({ ...turn, shown: turn.shown === null ? null : JSON.parse(turn.shown) })) };
    },
    history: (chat) => db.prepare(`select messages from turns where chat = ? and status = 'done' and messages is not null order by at, rowid`).all(chat).flatMap((turn) => JSON.parse(turn.messages)),
    removeChat: (account, id) => together(() => { if (!liveChat(account, id)) return false; blank(id); return true; }),
    tidyChats: () => together(() => { for (const { id } of db.prepare(`select id from chats where title <> '' and touched_at < ?`).all(now() - CHAT_KEPT_MS)) blank(id); }),

    // Where an account's ad platforms are connected, and the most it may spend in a day.
    adsOf: (account) => one('select profile, daily_limit as dailyLimit, asleep, watched_at as watchedAt, unchecked from ads where account = ?', account) ?? null,
    startAds: (account, profile, dailyLimit) => { run('insert or ignore into ads (account, profile, daily_limit) values (?, ?, ?)', account, profile, dailyLimit); },
    // 1 when we disconnected its logins because nobody was around, 2 when there was nothing left to disconnect.
    setAsleep: (account, asleep) => run('update ads set asleep = ? where account = ?', asleep, account),
    // Whose logins can be disconnected when they stay away. A suspended person can't come by, so theirs stay.
    awake: () => db.prepare('select a.id, max(coalesce(a.seen_at, 0), a.created_at) as seen, ads.profile from ads join accounts a on a.id = ads.account where ads.asleep = 0 and a.suspended_at is null').all(),
    // Everyone whose ads can be checked and who had no turn in the round that began at `round`, the longest ago first. After them
    // come the ones whose turn was cut off, unless that happened too often in this round. With nothing given, everyone.
    toWatch: (round = Infinity) => db.prepare(`select account from ads where asleep = 0 and account not in (select id from accounts where suspended_at is not null) and (coalesce(watch_tried_at, 0) < ?1 or (coalesce(watch_done_at, 0) < watch_tried_at and watch_tries < ?2))
      order by coalesce(watch_tried_at, 0) >= ?1, watch_tried_at, rowid`).all(round, MOST_TRIES).map((a) => a.account),
    // Someone's turn in a round begins. False when they were put to sleep or suspended. `endWatch` is for when it's over, however it went, and
    // `watched` for when all their ads could really be looked at.
    startWatch: (account, round) => run('update ads set watch_tries = case when watch_tried_at >= ? then watch_tries + 1 else 1 end, watch_tried_at = ? where account = ? and asleep = 0 and (select suspended_at from accounts where id = account) is null', round, now(), account) > 0,
    endWatch: (account) => run('update ads set watch_done_at = ? where account = ?', now(), account),
    watched: (account) => run('update ads set watched_at = ? where account = ?', now(), account),
    // Whether the last check left something out, so no problems found doesn't mean there are none.
    setUnchecked: (account, unchecked) => run('update ads set unchecked = ? where account = ?', unchecked ? 1 : 0, account),
    // Which ad accounts have a place in the plan. One switched off keeps its line, so it isn't picked again by itself.
    picks: (account) => db.prepare('select ad_account as id, used, worked_at as workedAt, found_at as foundAt from picks where account = ? order by at, rowid').all(account),
    pick: (account, adAccount, used) => run('insert into picks (account, ad_account, used, at) values (?, ?, ?, ?) on conflict do update set used = excluded.used, at = excluded.at, worked_at = null', account, adAccount, used ? 1 : 0, now()),
    // A new ad account that took a free place by itself. Choosing it later doesn't change when it was found.
    pickFound: (account, adAccount) => run('insert into picks (account, ad_account, at, found_at) values (?, ?, ?, ?) on conflict do nothing', account, adAccount, now(), now()),
    workedOn: (account, adAccount) => run('update picks set worked_at = ? where account = ? and ad_account = ? and used = 1 and worked_at is null', now(), account, adAccount),
    // What's wrong in an ad account now. Answers the problems to tell the person about: the ones that weren't open before, and that
    // they weren't told about in the last day. It gives them again until `toldAlerts` says they were told. A problem that isn't in the list closes, except the keys in
    // `unchecked`, and with `partial` none close.
    setAlerts: (account, adAccount, name, problems, { unchecked = [], partial = false } = {}) => together(() => {
      const found = new Map(problems.map((p) => [p.key, p])); const known = new Map(db.prepare('select key, open, told_at as toldAt from alerts where account = ? and ad_account = ?').all(account, adAccount).map((p) => [p.key, p])); const fresh = [];
      for (const { key, open } of known.values()) if (open && !partial && !found.has(key) && !unchecked.includes(key)) run('update alerts set open = 0, at = ? where account = ? and ad_account = ? and key = ?', now(), account, adAccount, key);
      for (const problem of found.values()) {
        const { key, title, text } = problem; const old = known.get(key); const tell = old?.open ? old.toldAt === null : (old?.toldAt ?? -Infinity) <= now() - DAY_MS;
        run(`insert into alerts (account, ad_account, key, name, title, text, told_at, at) values (?, ?, ?, ?, ?, ?, ?, ?)
          on conflict do update set name = excluded.name, title = excluded.title, text = excluded.text, told_at = excluded.told_at, at = case open when 1 then at else excluded.at end, open = 1`, account, adAccount, key, name, title, text, tell ? null : old.toldAt, now());
        if (tell) fresh.push(problem);
      }
      return fresh;
    }),
    toldAlerts: (account, adAccount, keys) => run('update alerts set told_at = ? where account = ? and ad_account = ? and key in (select value from json_each(?))', now(), account, adAccount, JSON.stringify(keys)),
    // The open problems of these ad accounts stay. The ones of any other ad account close, as it isn't in use any more.
    keepAlerts: (account, adAccounts) => run('update alerts set open = 0, at = ? where account = ? and open = 1 and ad_account not in (select value from json_each(?))', now(), account, JSON.stringify(adAccounts)),
    // `at` is when it was found.
    alerts: (account) => db.prepare('select ad_account as adAccount, name, key, title, text, at from alerts where account = ? and open = 1 order by at desc, rowid').all(account),
    tidyAlerts: () => run('delete from alerts where open = 0 and at < ?', now() - ALERT_KEPT_MS),
    setDailyLimit: (account, dailyLimit) => run('update ads set daily_limit = ? where account = ?', dailyLimit, account),
    addChange: ({ id, account, adAccount, text, plan }) => run('insert into changes (id, account, ad_account, text, plan, at) values (?, ?, ?, ?, ?, ?)', id, account, adAccount, text, JSON.stringify(plan), now()),
    change: (account, id) => one('select * from changes where id = ? and account = ?', id, account) ?? null,
    // Every change suggested after `since` that's still waiting, then the last of the others. Newest first.
    changes(account, since = 0, others = 30) {
      const waiting = db.prepare(`select * from changes where account = ? and status = 'waiting' and at >= ? order by at desc, rowid desc`).all(account, since);
      return [...waiting, ...db.prepare(`select * from changes where account = ? and not (status = 'waiting' and at >= ?) order by ${TOUCHED} desc, rowid desc limit ?`).all(account, since, others)];
    },
    // Takes a waiting change for sending, unless the account is locked by then. Only one caller gets it. Each is sent later than the one before, even in the same millisecond.
    takeChange: (account, id) => run(`update changes set status = 'sending', sent_at = max(?, coalesce((select max(sent_at) from changes where account = ?), 0) + 1) where id = ? and account = ? and status = 'waiting' and (select coalesce(deleting_at, suspended_at) from accounts where id = account) is null`, now(), account, id, account) === 1,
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

    // Suspending an account, and taking that back. Everyone is signed out and every AI app is disconnected, which stays so after it's taken
    // back. An access key works again then. Both answer false when there was nothing to do.
    suspend: (account) => together(() => {
      if (run('update accounts set suspended_at = ? where id = ? and suspended_at is null and deleting_at is null', now(), account) === 0) return false;
      // A phone that was signed in can still hear why it isn't any more.
      run('insert or ignore into stopped select hash, account, until from sessions where account = ? and until > ?', account, now());
      for (const table of LETS_IN) run(`delete from ${table} where account = ?`, account);
      return true;
    }),
    // They couldn't come by, so the days they stayed away start again.
    unsuspend: (account) => together(() => { run('delete from stopped where account = ?', account); return run('update accounts set suspended_at = null, seen_at = ? where id = ? and suspended_at is not null', now(), account) === 1; }),
    isSuspended: (account) => Boolean(one('select suspended_at from accounts where id = ?', account)?.suspended_at),
    // Whether nothing may begin for it any more, as it's being deleted or is suspended.
    isLocked: (account) => Boolean(one('select coalesce(deleting_at, suspended_at) as at from accounts where id = ?', account)?.at),

    // Deleting an account. This locks it: everything that lets someone in ends, and nothing new begins. What's being made is let go.
    setDeleteCode(account, code, until) { this.setCode(deleteCode(account), code, until); },
    useDeleteCode(account, code, most) { return this.useCode(deleteCode(account), code, most); },
    // `deletion` is a random id from whoever asked, to hear later how it went. Only its hash is kept, and that stays.
    startDeleting: (account, deletion = null) => together(() => {
      if (run('update accounts set deleting_at = ?, deletion = ?, key_hash = ?, ai_ok_at = null, making_ok_at = null where id = ? and deleting_at is null', now(), deletion && hash(deletion), hash(randomUUID()), account) === 0) return;
      for (const table of [...LETS_IN, 'stopped']) run(`delete from ${table} where account = ?`, account);
      run(`update creations set status = 'removed', job = null where account = ? and status = 'working'`, account);
      // So no check of its ads begins.
      run('update ads set asleep = 1 where account = ?', account);
    }),
    deletionState(deletion) { const a = one('select deleted_at from accounts where deletion = ?', hash(deletion)); return !a ? 'unknown' : a.deleted_at ? 'done' : 'going'; },
    // Whether an account was here and is gone for good.
    isGone: (account) => Boolean(one('select deleted_at from accounts where id = ?', account)?.deleted_at),
    isDeleting: (account) => Boolean(one('select deleting_at from accounts where id = ?', account)?.deleting_at),
    deleting: () => db.prepare('select id, deleting_at as since from accounts where deleting_at is not null and deleted_at is null order by deleting_at').all(),
    // Accounts that are gone here and may still have a profile at Zernio. `at` is when they were deleted.
    sweeps: () => db.prepare('select account, at from sweeps order by at').all(),
    endSweep: (account) => run('delete from sweeps where account = ?', account),
    isSending: (account) => Boolean(one(`select 1 from changes where account = ? and status = 'sending'`, account)),
    filesOf: (account) => db.prepare('select id, file from creations where account = ? and file is not null').all(account),
    // The last step, all at once. Only payments stay, with the account's number, and for a day what its chats cost.
    clearAccount(account) { together(() => {
      const a = one('select email from accounts where id = ? and deleting_at is not null and deleted_at is null', account); if (!a) return;
      for (const { ref } of db.prepare(`select ref from entries where account = ? and kind = 'welcome'`).all(account)) run('insert or ignore into welcomed values (?)', welcomeHash(ref));
      run(`delete from entries where account = ? and kind not in ${PAYMENTS}`, account);
      // Also without an ad account here, as a profile could have been made just before we saved it.
      run('insert or replace into sweeps values (?, ?)', account, now());
      // Also after a refund, as Apple can take that back.
      run('update apple_month set until = min(ends, ?) where id in (select id from apple where account = ?)', now() + GONE_KEPT_MS, account);
      const waiting = db.prepare(`select next from apple where account = ? and instr(next, '"to":') > 0`).all(account).map((x) => JSON.parse(x.next));
      run('update apple set next = null where instr(next, ?) > 0', account);
      for (const table of GOES) run(`delete from ${table} where account = ?`, account);
      for (const { id } of db.prepare('select id from chats where account = ?').all(account)) blank(id);
      // The key came from the phone, so it could be anything, even the id of another turn.
      run('update turns set key = lower(hex(randomblob(16))) where account = ?', account);
      run('delete from codes where email in (?, ?)', a.email, deleteCode(account));
      // Every column goes back to what it is at first, also ones added later.
      const columns = db.prepare('pragma table_info(accounts)').all().filter((c) => !['id', 'name', 'key_hash', 'created_at', 'deleting_at', 'deleted_at', 'deletion'].includes(c.name));
      run(`update accounts set ${columns.map((c) => `${c.name} = ${c.dflt_value ?? 'null'}`).join(', ')}, name = '', key_hash = ?, created_at = 0, deleted_at = ? where id = ?`, hash(randomUUID()), now(), account);
      tidyGone();
      // A renewal that waited for this account's paid time goes to the one it's for.
      for (const { to, ...said } of waiting) hearApple(to, said);
    }); clearLog(); },
    // The log is emptied each time, in case something was reading it after a deletion.
    tidyDeleted: () => { together(tidyGone); clearLog(); },
    close: () => db.close(),
  };
};
