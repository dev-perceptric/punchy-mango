import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { createAds } from './ads.mjs';
import { createApp } from './app.mjs';
import { createBilling } from './billing.mjs';
import { createChat } from './chat.mjs';
import { createEntry } from './entry.mjs';
import { createGoodbye } from './goodbye.mjs';
import { createMcp } from './mcp.mjs';
import { createPush } from './push.mjs';
import { openStore } from './store.mjs';
import { StripeError } from './stripe.mjs';
import { createStudio } from './studio.mjs';
import { createWatch } from './watch.mjs';
import { ZernioError } from './zernio.mjs';

const MINUTE = 60_000; const HOUR = 60 * MINUTE; const DAY = 24 * HOUR;
const PNG = Buffer.from('89504e470d0a1a0a0000', 'hex');
const gate = () => { let open; const opened = new Promise((done) => { open = done; }); return { open, opened }; };
const soon = async (look, what) => { for (const until = Date.now() + 5000; Date.now() < until; await new Promise((done) => { setTimeout(done, 2); })) { const found = await look(); if (found) return found; } throw new Error(`never happened: ${what}`); };
const refuses = (code, status) => (error) => { assert.equal(error.code, code); if (status) assert.equal(error.status, status); return true; };

// The real store, sign-in, ads, studio and payments. Zernio, Stripe and fal are stand-ins that can be down.
const setUp = (t, { answerMs = 2000, payments = true, platforms = true } = {}) => {
  const logged = []; t.mock.method(console, 'error', (...words) => { const line = words.join(' '); if (!line.includes('ExperimentalWarning')) logged.push(line); });
  const at = { now: Date.now() }; const now = () => at.now; const data = mkdtempSync(join(tmpdir(), 'punchy-')); const path = join(data, 'p.db'); const folder = join(data, 'files'); const publicUrl = 'https://p.example';
  const store = openStore(path, { now }); const raw = new DatabaseSync(path); const mails = []; const did = [];
  // Its logins with their profile and status, each profile's ad accounts, and whose profile it is. Ending a login or a profile is a job,
  // and `job` says how those go: 'ok', 'failed', 'slow' (never over) or 'silent' (done, but asking about it gets no answer).
  const zernioHas = { down: false, job: 'ok', logins: {}, homes: {}, profiles: {}, isDefault: false, confirm: async () => ({ status: 'confirmed', job: null }) }; const jobs = new Map(); const lists = [];
  const up = () => { if (zernioHas.down) throw new ZernioError(503, 'down', 'Down.'); }; const not = () => new ZernioError(404, 'not_found', 'Not there.');
  const jobFor = (work) => { const id = `job${jobs.size + 1}`; if (zernioHas.job === 'silent') work(); jobs.set(id, { looks: 0, work }); return { id, status: 'queued' }; };
  const zernio = {
    waitMs: 1000, as: (_who, work) => work(), later: (work) => work(),
    async all(what, { profileId, status, category, includeOverLimit } = {}) {
      up(); if (what === '/ad-accounts') return (zernioHas.homes[profileId] ?? []).map((id) => ({ id: `home-${id}`, platform: 'facebook', platformAdAccountId: id, name: 'Hot sauce', currency: 'USD' })); if (what !== '/accounts') return [];
      lists.push({ profileId, category, includeOverLimit });
      // As at Zernio: without a profile it's everyone's.
      return Object.entries(zernioHas.logins).filter(([, l]) => (profileId === undefined || l.profile === profileId) && (status ? l.status === status : l.status !== 'disconnected') && (!category || l.platform.endsWith('ads'))).map(([id, l]) => ({ id, platform: l.platform, status: l.status, profileId: l.profile }));
    },
    async get(what, query) {
      up(); const id = what.split('/').at(-1);
      if (what === '/profiles') return { data: Object.entries(zernioHas.profiles).filter(([, account]) => zernioHas.odd || account === query.externalId).map(([id, externalId]) => ({ id, externalId, isDefault: zernioHas.isDefault })) };
      if (what.startsWith('/jobs/')) {
        const job = jobs.get(id); job.looks += 1; if (zernioHas.job === 'silent') throw new ZernioError(0, 'no_answer', 'No answer.'); if (zernioHas.job === 'slow' || job.looks < 2) return { id, status: 'running' };
        if (zernioHas.job === 'failed') return { id, status: 'failed', errors: [{ code: 'x', message: 'maya' }] }; job.work(); return { id, status: 'succeeded', result: {} };
      }
      return { id: 'c1', name: 'Taco night', platform: 'facebook', platformCampaignId: '101', platformAdAccountId: 'act_maya', status: 'active', budget: { amount: 30, type: 'daily' } };
    },
    async post(what) { up(); did.push(`zernio post ${what}`); return zernioHas.confirm(); },
    async remove(what) {
      up(); did.push(`zernio remove ${what}`); const [, kind, id] = /^\/(accounts|profiles|ads\/changes)\/([^/?]+)(?:\?purge=true)?$/.exec(what) ?? assert.fail(what);
      if (kind === 'ads/changes') { if (id === 'ch-gone') throw not(); return null; }
      if (kind === 'accounts') { if (!zernioHas.logins[id] || zernioHas.gone === id) { delete zernioHas.logins[id]; throw not(); } return jobFor(() => { delete zernioHas.logins[id]; }); }
      if (!zernioHas.profiles[id]) throw not(); const on = Object.values(zernioHas.logins).filter((l) => l.profile === id); assert.deepEqual(on, [], 'a profile with something on it'); return jobFor(() => { delete zernioHas.profiles[id]; });
    },
    stage: async () => ({ id: 'ch-late' }), patch: async () => {},
  };
  // Payment pages by customer. `expire` can answer with an error in place of closing the page.
  const stripeHas = { down: false, subs: {}, pages: {}, expire: null }; const open = () => { if (stripeHas.down) throw new StripeError(503); };
  const pageAt = (id) => Object.values(stripeHas.pages).flat().find((x) => x.id === id);
  const stripe = {
    async get(what, { customer, status } = {}) {
      open(); if (what === '/subscriptions') return { data: (stripeHas.subs[customer] ?? []).map((id) => ({ id })) }; if (what === '/checkout/sessions') return { data: (stripeHas.pages[customer] ?? []).filter((x) => x.status === status).map((x) => ({ ...x })) };
      const page = pageAt(what.split('/').at(-1)); assert.ok(page, what); return { ...page };
    },
    async post(what) { open(); did.push(`stripe post ${what}`); const page = pageAt(what.split('/').at(-2)); stripeHas.expire?.(page); page.status = 'expired'; return {}; },
    async remove(what, ...more) { open(); assert.deepEqual(more, []); const id = what.split('/').at(-1); did.push(`stripe remove ${id}`); const held = Object.values(stripeHas.subs).find((list) => list.includes(id)); if (!held) throw new StripeError(404, { code: 'resource_missing' }); held.splice(held.indexOf(id), 1); },
  };
  const falHas = { until: null, loads: null, loading: false }; const fal = { start: async ({ path }) => { did.push(`fal ${path}`); return 'https://queue.fal.run/x/requests/1'; }, news: async () => { await falHas.until; return 'https://v3b.fal.media/x.png'; }, download: async () => { falHas.loading = true; await falHas.loads; return PNG; } };
  const entry = createEntry({ store, publicUrl, now, mail: async (m) => { mails.push(m); } });
  const studio = createStudio({ store, folder, fal, pollMs: 1 }); const ads = createAds({ store, zernio, publicUrl, now, pollMs: 1, jobMs: 40, againMs: 1 }); const billing = createBilling({ store, stripe, publicUrl, now });
  const parts = { entry, ads: platforms ? ads : null, studio, billing: payments ? billing : null, now, pollMs: 2, answerMs };
  const goodbye = createGoodbye({ store, ...parts });
  t.after(() => { raw.close(); store.close(); });
  const person = (name) => {
    const email = `${name}@shop.example`; const id = store.signIn(email, `${name}-web`, at.now + DAY); store.startAds(id, `p-${name}`, 50); zernioHas.profiles[`p-${name}`] = id; zernioHas.logins[`login-${name}`] = { profile: `p-${name}`, platform: 'metaads', status: 'connected' }; zernioHas.homes[`p-${name}`] = [`act_${name}`];
    return { id, email };
  };
  const pays = ({ id }, name) => { store.setCustomer(id, `cus_${name}`); store.setBilling(id, { sub: `sub_${name}`, plan: 'pro', extra: 0, yearly: false, leaving: false, from: at.now - DAY, paidUntil: at.now + 20 * DAY, until: at.now + 23 * DAY, later: null }); stripeHas.subs[`cus_${name}`] = [`sub_${name}`]; };
  const codeIn = () => /\d{6}/.exec(mails.at(-1).text)[0];
  const code = async (id) => { at.now += MINUTE; await goodbye.sendCode(id); return codeIn(); };
  const row = (id) => ({ ...raw.prepare('select * from accounts where id = ?').get(id) });
  const loginsOn = (profile) => Object.keys(zernioHas.logins).filter((l) => zernioHas.logins[l].profile === profile);
  return { zernio, lists, loginsOn, at, store, raw, path, folder, mails, did, logged, entry, studio, ads, billing, goodbye, parts, zernioHas, stripeHas, falHas, person, pays, code, codeIn, row, leave: async (id) => goodbye.start(id, await code(id)) };
};
const serve = async (t, s, more = {}) => {
  const app = createApp({ ...s, ...more, chat: null, site: join(import.meta.dirname, '..'), publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => { app.closeAllConnections(); app.close(); });
  return async (method, path, { body, headers = {} } = {}) => { const r = await fetch(`http://127.0.0.1:${app.address().port}${path}`, { method, headers, body: body && JSON.stringify(body) }); return { status: r.status, set: r.headers.get('set-cookie'), body: await r.json() }; };
};

test('a sign-in code can’t delete an account, and a delete code can’t sign anyone in', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); const sam = s.person('sam');
  await s.entry.sendCode(maya.email, 'x'); const signIn = s.codeIn();
  await assert.rejects(s.goodbye.start(maya.id, signIn), refuses('bad', 400)); assert.equal(s.row(maya.id).deleting_at, null);
  const wrongTurn = await s.code(maya.id); assert.equal(s.mails.at(-1).to, maya.email); assert.match(s.mails.at(-1).text, /delete/);
  assert.throws(() => s.entry.checkCode(maya.email, wrongTurn === signIn ? 'x' : wrongTurn), refuses('bad', 400));
  // It's also only for the account that asked.
  await assert.rejects(s.goodbye.start(sam.id, wrongTurn), refuses('bad', 400)); assert.equal(s.row(sam.id).deleting_at, null);
  // Neither used the other one up.
  assert.ok(s.entry.checkCode(maya.email, signIn).session); assert.deepEqual(await s.goodbye.start(maya.id, wrongTurn), { done: true });
});

// What the app makes for each time someone deletes.
const ATTEMPT = '3f0c9f7e-52d5-4f0a-9d0e-0d1c1f6c8a11-6b1f8a52-7c0e-4b4e-8a39-5f2f0f7f4c21';

test('whoever knows the id of a deletion hears how it went, and nothing else', async (t) => {
  const s = setUp(t); const ask = await serve(t, s); const maya = s.person('maya'); const headers = { Cookie: 'pm_session=maya-web' };
  const how = async (body, more) => { const { status, body: said, set } = await ask('POST', '/api/account/deletion', { body, headers: more }); assert.equal(set, null); return [status, said]; };
  const unknown = [200, { state: 'unknown' }];
  assert.deepEqual(await how({ id: ATTEMPT }), unknown);
  // A wrong code deletes nothing, so its id stays unknown.
  await s.code(maya.id); assert.equal((await ask('POST', '/api/account/delete', { body: { code: 'x', id: ATTEMPT }, headers })).status, 400); assert.deepEqual(await how({ id: ATTEMPT }), unknown);
  s.zernioHas.down = true; const code = await s.code(maya.id); assert.deepEqual((await ask('POST', '/api/account/delete', { body: { code, id: ATTEMPT }, headers })).body, { done: false });
  assert.deepEqual(await how({ id: ATTEMPT }), [200, { state: 'going' }]);
  s.zernioHas.down = false; s.at.now += MINUTE; await s.goodbye.round(); assert.deepEqual(await how({ id: ATTEMPT }), [200, { state: 'done' }]);
  // Nobody has to be signed in, and it makes no difference who is.
  assert.deepEqual(await how({ id: ATTEMPT }, { Authorization: 'Bearer pms_gone' }), [200, { state: 'done' }]);
  for (const id of [undefined, null, '', 7, {}, [], [ATTEMPT], maya.id, maya.email, s.row(maya.id).deletion, ATTEMPT.slice(1), `${ATTEMPT} `, 'x'.repeat(5000)]) assert.deepEqual(await how({ id }), unknown, String(id));
  assert.deepEqual(s.raw.prepare('select * from accounts').all().filter((x) => JSON.stringify(x).includes(ATTEMPT)), []);
});

test('an odd id or none deletes all the same, and isn’t kept', async (t) => {
  const s = setUp(t);
  for (const [i, id] of [undefined, null, 7, {}, '', 'maya@shop.example', 'short', 'x'.repeat(500)].entries()) { const { id: account } = s.person(`p${i}`); assert.deepEqual(await s.goodbye.start(account, await s.code(account), id), { done: true }); assert.equal(s.row(account).deletion, null, String(id)); assert.equal(s.goodbye.howIs(id), 'unknown'); }
});

test('asking how a deletion went has a limit for each address', async (t) => {
  const s = setUp(t); const ask = await serve(t, s, { clock: () => s.at.now }); const how = (from) => ask('POST', '/api/account/deletion', { body: { id: ATTEMPT }, headers: { 'X-Forwarded-For': from } });
  for (let i = 0; i < 60; i += 1) assert.equal((await how('203.0.113.7')).status, 200);
  const no = await how('203.0.113.7'); assert.deepEqual([no.status, no.body.code], [429, 'slow']); assert.equal((await how('203.0.113.8')).status, 200);
  s.at.now += MINUTE; assert.equal((await how('203.0.113.7')).status, 200);
});

test('a file from before gets the column, and one that older code used in between still opens', (t) => {
  const s = setUp(t); const maya = s.person('maya'); const path = join(s.folder, '..', 'old.db'); openStore(path).close();
  const old = new DatabaseSync(path); old.exec('drop index accounts_by_deletion; alter table accounts drop column deletion'); old.close();
  for (const pass of ['first', 'again']) { const store = openStore(path); assert.ok(store.signIn('sam@shop.example', pass, Date.now() + DAY)); assert.equal(store.deletionState(ATTEMPT), 'unknown'); store.close(); }
  // Older code blanks every column it doesn't know when it clears an account. Then the id is just unknown again.
  s.store.startDeleting(maya.id, ATTEMPT); assert.equal(s.store.deletionState(ATTEMPT), 'going'); s.raw.prepare('update accounts set deletion = null where id = ?').run(maya.id); assert.equal(s.store.deletionState(ATTEMPT), 'unknown');
});

test('too many codes in an hour isn’t called “just sent”', async (t) => {
  const s = setUp(t); const { id } = s.person('maya'); for (let i = 0; i < 6; i += 1) await s.code(id); s.at.now += MINUTE;
  for (let i = 0; i < 2; i += 1) await assert.rejects(s.goodbye.sendCode(id), refuses('often', 429));
  assert.equal(s.mails.length, 6);
});

test('signing in on the app tells which account it is, and after a deletion the same email has another number', async (t) => {
  const s = setUp(t); const ask = await serve(t, s); const maya = s.person('maya');
  const enter = async () => { s.at.now += MINUTE; await s.entry.sendCode(maya.email, 'x'); const { status, body } = await ask('POST', '/api/app/enter', { body: { email: maya.email, code: s.codeIn() } }); assert.equal(status, 200); return body; };
  for (let i = 0; i < 2; i += 1) { const said = await enter(); assert.deepEqual(Object.keys(said).sort(), ['id', 'pass', 'seconds']); assert.equal(said.id, maya.id); }
  await s.goodbye.start(maya.id, await s.code(maya.id)); const { id } = await enter(); assert.equal(typeof id, 'string'); assert.notEqual(id, maya.id);
});

test('a delete code works once, for 10 minutes and five tries, and can’t be asked for too often', async (t) => {
  const s = setUp(t); const { id } = s.person('maya'); let right = await s.code(id); const wrongOf = (c) => (c === '000000' ? '000001' : '000000');
  await assert.rejects(s.goodbye.sendCode(id), refuses('slow', 429));
  for (let i = 0; i < 5; i += 1) await assert.rejects(s.goodbye.start(id, wrongOf(right)), refuses('bad')); await assert.rejects(s.goodbye.start(id, right), refuses('bad'));
  right = await s.code(id); s.at.now += 10 * MINUTE; await assert.rejects(s.goodbye.start(id, right), refuses('bad'));
  const old = await s.code(id); do right = await s.code(id); while (right === old); await assert.rejects(s.goodbye.start(id, old), refuses('bad'));
  for (const bad of [undefined, null, 7, {}, '']) await assert.rejects(s.goodbye.start(id, bad), refuses('bad'));
  for (let i = 0; i < 9; i += 1) { s.at.now += 30_000; await s.goodbye.sendCode(id).catch(() => {}); } assert.equal(s.mails.length, 6); assert.equal(s.row(id).deleting_at, null);
});

// Every table there is, and what stays in it of someone who's gone. A new table has to be added here, and to `clearAccount` in the
// store when it holds anything about a person.
// `sweeps` holds the account's number until its profile at Zernio is gone.
// `apple_month` has a subscription's number at Apple and what it gave, without an account, until that month ends. apple.test.mjs looks at it.
const NOBODYS = ['apple_month', 'apps', 'settings', 'welcomed'];
const TABLES = { accounts: 'blank', entries: 'payments', turns: 'cost', chats: 'cost', creations: 'nothing', ads: 'nothing', changes: 'nothing', picks: 'nothing', codes: 'nothing', sessions: 'nothing', stopped: 'nothing', passes: 'nothing', devices: 'nothing', alerts: 'nothing', apple: 'nothing', sweeps: 'number' };
const tablesIn = (raw) => raw.prepare(`select name from sqlite_master where type = 'table' and name not like 'sqlite_%' order by name`).all().map((x) => x.name);

test('nothing is left behind', async (t) => {
  const s = setUp(t); const ids = { maya: s.person('maya').id, sam: s.person('sam').id }; s.raw.exec('delete from sessions; delete from ads;');
  assert.deepEqual(tablesIn(s.raw), [...NOBODYS, ...Object.keys(TABLES)].sort(), 'a table this test doesn’t know');
  // Every column of every table gets something that names the person, so a new column is looked at too.
  const fill = (table, name, set = {}) => {
    const columns = s.raw.prepare(`pragma table_info(${table})`).all(); const valueOf = (c) => (c.name in set ? set[c.name] : c.name === 'account' ? ids[name] : c.type.toLowerCase() === 'text' ? `${name}-${table}-${c.name}` : 7);
    s.raw.prepare(`insert into ${table} (${columns.map((c) => c.name)}) values (${columns.map(() => '?')})`).run(...columns.map(valueOf));
  };
  for (const name of ['maya', 'sam']) {
    const own = { email: `${name}@shop.example`, name: `${name}@shop.example`, plan: 'pro', biller: 'stripe', customer: `cus_${name}`, sub: `sub_${name}`, later: `{"plan":"${name}"}`, aside: `{"stripe":{"plan":"${name}"}}`, plan_until: s.at.now + DAY, deleting_at: null, deleted_at: null, suspended_at: null };
    for (const c of s.raw.prepare('pragma table_info(accounts)').all()) if (c.name !== 'id') s.raw.prepare(`update accounts set ${c.name} = ? where id = ?`).run(c.name in own ? own[c.name] : c.type.toLowerCase() === 'text' ? `${name}-${c.name}` : 7, ids[name]);
    s.stripeHas.subs[`cus_${name}`] = [`sub_${name}`];
    for (const [kind, ref] of [['topup', `pi_${name === 'maya' ? 1 : 2}`], ['taken', `pi_${name === 'maya' ? 1 : 2}:5`], ['apple', `apple:${name === 'maya' ? 1 : 2}`], ['welcome', `facebook:act_${name}`], ['spend', `${name}-made`], ['plan', `${name}-month`], ['chat', `${name}-turn`]]) fill('entries', name, { kind, ref });
    for (const [chat, when] of [['new', s.at.now], ['old', s.at.now - 2 * DAY]]) { fill('chats', name, { id: `${name === 'maya' ? 1 : 2}-${chat}`, model: 'claude' }); fill('turns', name, { id: `${name === 'maya' ? 1 : 2}-t-${chat}`, chat: `${name === 'maya' ? 1 : 2}-${chat}`, key: `${name}-key-${chat}`, status: 'done', at: when }); }
    const file = `${name}.png`; fill('creations', name, { status: 'done', file }); writeFileSync(join(s.folder, file), PNG);
    fill('ads', name, { profile: `p-${name}` }); fill('codes', name, { email: `${name}@shop.example` });
    for (const table of ['changes', 'picks', 'sessions', 'stopped', 'passes', 'devices', 'alerts', 'sweeps']) fill(table, name);
    fill('apple', name, { ends: s.at.now + DAY });
  }
  // Last, as a suspended account takes no sessions.
  s.raw.exec('update accounts set suspended_at = 7');
  const all = () => Object.fromEntries(tablesIn(s.raw).map((table) => [table, s.raw.prepare(`select * from ${table}`).all().map((x) => ({ ...x }))]));
  const samIn = (everything) => Object.fromEntries(Object.entries(everything).map(([table, rows]) => [table, rows.filter((x) => JSON.stringify(x).includes('sam') || Object.values(x).includes(ids.sam))]));
  const before = all(); for (const table of Object.keys(TABLES)) assert.ok(before[table].some((x) => /maya/.test(JSON.stringify(x)) || x.account === ids.maya) && samIn(before)[table].length, `${table} isn’t filled`);

  const code = await s.code(ids.maya); assert.deepEqual(await s.goodbye.start(ids.maya, code, ATTEMPT), { done: true }); const after = all();
  assert.doesNotMatch(JSON.stringify(after), /maya/i); assert.deepEqual(samIn(after), samIn(before));
  const left = Object.fromEntries(Object.entries(after).map(([table, rows]) => [table, rows.filter((x) => !samIn(after)[table].includes(x))]));
  for (const [table, stays] of Object.entries(TABLES)) if (stays === 'nothing') assert.deepEqual(left[table], [], table);
  assert.deepEqual(left.entries.map(({ account, kind, ref }) => [account, kind, ref]), [[ids.maya, 'topup', 'pi_1'], [ids.maya, 'taken', 'pi_1:5'], [ids.maya, 'apple', 'apple:1']]);
  assert.deepEqual(left.sweeps, [{ account: ids.maya, at: s.at.now }]);
  // What the chats cost in the last day, and not a word of them.
  assert.deepEqual(left.chats, [{ id: '1-new', account: ids.maya, title: '', model: 'claude', size: 7, touched_at: 7, at: 7 }]);
  const [{ key: blanked }] = left.turns; assert.match(blanked, /^[0-9a-f]{32}$/);
  assert.deepEqual(left.turns, [{ id: '1-t-new', key: blanked, chat: '1-new', account: ids.maya, status: 'done', asked: '', messages: null, shown: null, problem: null, usd: 7, lost_usd: 7, month: 7, cents: 7, plan_cents: 7, at: before.turns.find((x) => x.id === '1-t-new').at }]);
  const [blank] = left.accounts; const { id, key_hash: key, created_at: made, deleting_at: began, deleted_at: ended, deletion, ...rest } = blank; assert.match(deletion, /^[0-9a-f]{64}$/); assert.equal(left.accounts.length, 1); assert.equal(id, ids.maya); assert.match(key, /^[0-9a-f]{64}$/); assert.equal(made, 0); assert.equal(began, s.at.now); assert.equal(ended, s.at.now);
  // A new column that isn't blank shows up here.
  assert.deepEqual(rest, { name: '', cents: 0, plan: 'free', plan_from: null, plan_until: null, extra: 0, plan_cents: 0, month: -1, tasks: 0, seen_at: null, messages: 0, period: 0, ai_ok_at: null, making_ok_at: null, email: null, month_credit: 0, paid_until: null, customer: null, sub: null, checkout: null, yearly: 0, leaving: 0, later: null, biller: null, aside: null, suspended_at: null });
  assert.deepEqual(left.welcomed.map((x) => [Object.keys(x), /^[0-9a-f]{64}$/.test(x.hash)]), [[['hash'], true]]);
  assert.deepEqual(readdirSync(s.folder), ['sam.png']); assert.deepEqual(Object.keys(s.zernioHas.logins), ['login-sam']); assert.deepEqual(s.stripeHas.subs, { cus_maya: [], cus_sam: ['sub_sam'] });
  // Nothing can be written for them again, in any table.
  for (const table of Object.keys(TABLES).filter((x) => !['accounts', 'codes'].includes(x))) { fill(table, 'maya', { ...(table === 'turns' ? { chat: '1-new', id: 'maya-x' } : {}), ...(table === 'entries' ? { kind: 'topup', ref: 'pi_9' } : {}) }); }
  assert.deepEqual(all(), after);
});

test('E75: changes being sent are waited for, and waiting ones can’t be approved any more', async (t) => {
  const s = setUp(t); const { id } = s.person('maya'); const sending = gate(); s.zernioHas.confirm = async () => { await sending.opened; return { status: 'confirmed', job: null }; };
  for (const change of ['ch1', 'ch2']) s.store.addChange({ id: change, account: id, adAccount: 'home-act_maya', text: change, plan: { costs: false, on: {} } });
  const approved = s.ads.approve(id, ['ch1', 'ch2']); await soon(() => s.store.change(id, 'ch1').status === 'sending', 'sending');
  const leaving = s.leave(id); await soon(() => s.row(id).deleting_at, 'locked'); await new Promise((done) => { setTimeout(done, 30); });
  assert.deepEqual(s.loginsOn('p-maya'), ['login-maya']); assert.equal(s.row(id).deleted_at, null); assert.equal(s.store.takeChange(id, 'ch2'), false);
  sending.open(); assert.deepEqual(await leaving, { done: true }); await approved; assert.equal(s.did.filter((x) => x.includes('confirm')).length, 1); assert.deepEqual(s.loginsOn('p-maya'), []); assert.deepEqual(s.logged, []);
});

test('E75: the wait is 5 minutes at most, and a late answer writes nothing', async (t) => {
  const s = setUp(t, { answerMs: 20 }); const { id } = s.person('maya'); const sending = gate(); s.zernioHas.confirm = async () => { await sending.opened; return { status: 'confirmed', job: null }; };
  s.store.addChange({ id: 'ch1', account: id, adAccount: 'home-act_maya', text: 'x', plan: { costs: false, on: {} } });
  const approved = s.ads.approve(id, ['ch1']); await soon(() => s.store.change(id, 'ch1').status === 'sending', 'sending');
  assert.deepEqual(await s.leave(id), { done: false }); s.at.now += 5 * MINUTE - 1; await new Promise((done) => { setTimeout(done, 20); }); assert.equal(s.row(id).deleted_at, null);
  s.at.now += 1; await soon(() => s.row(id).deleted_at, 'deleted'); sending.open(); const [late] = await approved; assert.equal(late.status, 'failed'); assert.equal(s.raw.prepare('select count(*) as n from changes').get().n, 0);
});

for (const [who, name] of [['stripeHas', 'Stripe'], ['zernioHas', 'Zernio']]) test(`E76: ${name} is down, so the account is locked at once and the rest is done later, also after a restart`, async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.pays(maya, 'maya'); const { key } = s.store.addAccount('pal@shop.example'); const pass = { kind: 'access', account: maya.id, app: 'a', appName: 'ChatGPT', connection: 'c', until: s.at.now + DAY };
  s.store.addPass({ ...pass, pass: 'pma_1' }); s.store.addPass({ ...pass, pass: 'pmr_1', kind: 'refresh' }); s.store.addDevice(maya.id, 'ExponentPushToken[m]', null, 'maya-web'); s.store.agreeAi(maya.id); s.store.agreeMaking(maya.id);
  s[who].down = true; assert.deepEqual(await s.leave(maya.id), { done: false });
  assert.equal(s.store.accountIn('maya-web'), null); assert.equal(s.store.accountFor('pma_1'), null); assert.equal(s.store.usePass('pmr_1', 'refresh'), null); assert.deepEqual(s.store.devices(maya.id), []); assert.equal(s.store.agreedAi(maya.id), false); assert.equal(s.store.agreedMaking(maya.id), false); assert.ok(s.store.accountFor(key));
  // A yes to an AI app that was on its way gives no pass either.
  s.store.addPass({ ...pass, pass: 'pma_2' }); assert.equal(s.store.accountFor('pma_2'), null);
  s.at.now += MINUTE; await s.entry.sendCode(maya.email, 'x'); assert.throws(() => s.entry.checkCode(maya.email, s.codeIn()), (error) => { assert.match(error.problem, /being deleted/); return refuses('deleting', 409)(error); });
  assert.equal((await s.studio.make(maya.id, { model: 'muse-image-2', prompt: 'x' }).catch((error) => error)).code, 'deleting'); await assert.rejects(s.billing.start(maya.id, { plan: 'pro' }), refuses('deleting', 409));
  await s.goodbye.round(); assert.equal(s.row(maya.id).deleted_at, null); assert.equal(s.row(maya.id).email, maya.email); assert.ok(s.logged.every((line) => !line.includes('maya')));
  s[who].down = false; const store = openStore(s.path, { now: () => s.at.now }); t.after(() => store.close());
  const again = createGoodbye({ ...s.parts, store }); await Promise.all([again.round(), again.round()]);
  assert.equal(s.row(maya.id).email, null); assert.ok(s.row(maya.id).deleted_at); assert.deepEqual(s.stripeHas.subs.cus_maya, []); assert.deepEqual(s.loginsOn('p-maya'), []);
  // Two rounds at once did it once.
  assert.equal(s.did.filter((x) => x === (who === 'stripeHas' ? 'stripe remove sub_maya' : 'zernio remove /accounts/login-maya?purge=true')).length, 1);
});

test('a plan or logins that can’t be reached because a part is switched off keep the job open', async (t) => {
  for (const off of ['payments', 'platforms']) { const s = setUp(t, { [off]: false }); const maya = s.person('maya'); s.pays(maya, 'maya'); assert.deepEqual(await s.leave(maya.id), { done: false }, off); assert.equal(s.row(maya.id).customer, 'cus_maya'); }
  const s = setUp(t, { payments: false, platforms: false }); const { id } = s.store.addAccount('pal@shop.example'); assert.deepEqual(await s.leave(id), { done: true });
});

test('a login already gone at Zernio, or a plan already gone at Stripe, counts as done', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.pays(maya, 'maya'); s.stripeHas.subs.cus_maya = []; s.zernioHas.gone = 'login-maya';
  assert.deepEqual(await s.leave(maya.id), { done: true }); assert.ok(s.did.includes('stripe remove sub_maya')); assert.ok(s.did.includes('zernio remove /accounts/login-maya?purge=true'));
});

test('a plan we never heard of and a payment page that’s still open end too', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.store.setCustomer(maya.id, 'cus_maya'); s.stripeHas.subs.cus_maya = ['sub_new']; s.stripeHas.pages.cus_maya = [{ id: 'cs_1', status: 'open', mode: 'subscription' }];
  assert.deepEqual(await s.leave(maya.id), { done: true }); assert.deepEqual(s.did.filter((x) => x.startsWith('stripe')), ['stripe post /checkout/sessions/cs_1/expire', 'stripe remove sub_new']);
});

test('a login only counts as gone when Zernio doesn’t list it any more, however its job went', async (t) => {
  for (const job of ['failed', 'slow']) {
    const s = setUp(t); const maya = s.person('maya'); s.zernioHas.job = job; assert.deepEqual(await s.leave(maya.id), { done: false }, job); assert.equal(s.row(maya.id).deleted_at, null); assert.ok(s.store.adsOf(maya.id)); assert.ok(s.logged.length && s.logged.every((line) => !line.includes('maya')));
    s.zernioHas.job = 'ok'; await s.goodbye.round(); assert.ok(s.row(maya.id).deleted_at); assert.deepEqual(s.loginsOn('p-maya'), []);
  }
  // The job did it, but nobody could say so. The list does.
  const s = setUp(t); const maya = s.person('maya'); s.zernioHas.job = 'silent'; assert.deepEqual(await s.leave(maya.id), { done: true }); assert.deepEqual(s.loginsOn('p-maya'), []);
});

test('every login of the profile goes, of any kind and also a disconnected one, and never someone else’s', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.person('sam'); s.zernioHas.logins['page-maya'] = { profile: 'p-maya', platform: 'facebook', status: 'connected' }; s.zernioHas.logins['old-maya'] = { profile: 'p-maya', platform: 'metaads', status: 'disconnected' };
  assert.deepEqual(await s.leave(maya.id), { done: true }); assert.deepEqual(Object.keys(s.zernioHas.logins), ['login-sam']); assert.ok(s.lists.filter((x) => !x.category).every((x) => x.profileId === 'p-maya' && x.includeOverLimit === true));
});

test('an empty or odd profile id never lists or ends anything', async (t) => {
  for (const odd of ['', ' ', 'p-maya&x=1', '../accounts']) { const s = setUp(t); const maya = s.person('maya'); s.person('sam'); s.raw.prepare('update ads set profile = ? where account = ?').run(odd, maya.id); assert.deepEqual(await s.leave(maya.id), { done: false }, odd); assert.equal(Object.keys(s.zernioHas.logins).length, 2); assert.equal(s.lists.length, 0); }
  // And a list with someone else's login in it isn't touched.
  const s = setUp(t); const maya = s.person('maya'); s.person('sam'); const all = s.zernio.all; s.zernio.all = (what, query) => all(what, { ...query, profileId: undefined }); assert.deepEqual(await s.leave(maya.id), { done: false }); assert.equal(Object.keys(s.zernioHas.logins).length, 2);
});

test('changes that still wait are discarded at Zernio first', async (t) => {
  const s = setUp(t); const { id } = s.person('maya'); for (const change of ['ch1', 'ch-gone', 'ch-done']) s.store.addChange({ id: change, account: id, adAccount: 'h', text: 'x', plan: {} }); s.store.endChange('ch-done', 'done');
  assert.deepEqual(await s.leave(id), { done: true }); assert.deepEqual(s.did.slice(0, 2).sort(), ['zernio remove /ads/changes/ch-gone', 'zernio remove /ads/changes/ch1']); assert.deepEqual(s.did.slice(2), ['zernio remove /accounts/login-maya?purge=true']);
});

const sweeps = (s) => s.raw.prepare('select count(*) as n from sweeps').get().n;
test('4 hours later a late login and then the profile go too, also after a restart', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); const sam = s.person('sam'); await s.leave(maya.id); s.zernioHas.logins['login-late'] = { profile: 'p-maya', platform: 'metaads', status: 'connected' }; s.did.length = 0;
  s.at.now += 4 * HOUR - 1; await s.goodbye.round(); assert.deepEqual(s.did, []); assert.ok(s.zernioHas.profiles['p-maya']);
  // Nothing is counted as done before it is, however often it takes, and it isn't forgotten.
  for (const job of ['failed', 'slow']) { s.at.now += 3 * DAY; s.zernioHas.job = job; await s.goodbye.round(); assert.deepEqual(s.loginsOn('p-maya'), ['login-late'], job); assert.ok(!s.did.some((x) => x.includes('/profiles/'))); assert.equal(sweeps(s), 1); }
  s.zernioHas.job = 'ok'; const store = openStore(s.path, { now: () => s.at.now }); t.after(() => store.close()); await createGoodbye({ ...s.parts, store }).round();
  assert.deepEqual(Object.keys(s.zernioHas.logins), ['login-sam']); assert.deepEqual(s.zernioHas.profiles, { 'p-sam': sam.id }); assert.equal(s.did.at(-1), 'zernio remove /profiles/p-maya'); assert.equal(sweeps(s), 0); assert.equal(s.row(sam.id).deleting_at, null);
  s.did.length = 0; s.at.now += DAY; await s.goodbye.round(); assert.deepEqual(s.did, []);
});

test('a profile counts as gone only when its own job says so, or when it isn’t there', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); await s.leave(maya.id); s.at.now += 4 * HOUR;
  for (const job of ['failed', 'slow', 'silent']) { s.zernioHas.job = job; s.at.now += MINUTE; await s.goodbye.round(); assert.equal(sweeps(s), 1, job); }
  assert.deepEqual(s.zernioHas.profiles, {}); s.at.now += MINUTE; await s.goodbye.round(); assert.equal(sweeps(s), 0);
});

test('a profile that isn’t surely theirs, or that is the team’s own, is never deleted', async (t) => {
  for (const set of [{ isDefault: true }, { odd: true }]) {
    const s = setUp(t); const maya = s.person('maya'); s.person('sam'); await s.leave(maya.id); if (set.odd) delete s.zernioHas.profiles['p-maya']; Object.assign(s.zernioHas, set); s.at.now += 4 * HOUR; await s.goodbye.round();
    assert.ok(!s.did.some((x) => x.includes('/profiles/')), JSON.stringify(set)); assert.deepEqual(Object.keys(s.zernioHas.logins), ['login-sam']);
  }
});

test('a change Zernio won’t discard for another reason than being over keeps the job open', async (t) => {
  const s = setUp(t); const { id } = s.person('maya'); s.store.addChange({ id: 'ch1', account: id, adAccount: 'h', text: 'x', plan: {} }); const remove = s.zernio.remove; let status = 403; s.zernio.remove = async (what) => { if (what.includes('/ads/changes/') && status) throw new ZernioError(status, status === 409 ? 'change_not_staged' : 'x', 'No.'); return remove(what); };
  for (status of [401, 403, 429, 503]) { s.at.now += MINUTE; if (status === 401) assert.deepEqual(await s.leave(id), { done: false }); else await s.goodbye.round(); assert.equal(s.row(id).deleted_at, null, String(status)); }
  status = 409; s.at.now += MINUTE; await s.goodbye.round(); assert.ok(s.row(id).deleted_at);
});

test('a profile made in the moment before we saved it goes too', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.raw.prepare('delete from ads where account = ?').run(maya.id); assert.deepEqual(await s.leave(maya.id), { done: true });
  assert.ok(s.zernioHas.profiles['p-maya']); s.at.now += 4 * HOUR; await s.goodbye.round(); assert.deepEqual([s.zernioHas.profiles, s.zernioHas.logins, sweeps(s)], [{}, {}, 0]);
});

test('a payment page that Stripe won’t close keeps the job open, unless it’s over anyway', async (t) => {
  const page = () => ({ id: 'cs_1', status: 'open', mode: 'payment', payment_status: 'unpaid' }); const refuse = (change = () => {}) => (x) => { change(x); throw new StripeError(400, { code: 'x' }); };
  const s = setUp(t); const maya = s.person('maya'); s.store.setCustomer(maya.id, 'cus_maya'); s.stripeHas.pages.cus_maya = [page()]; s.stripeHas.expire = refuse();
  assert.deepEqual(await s.leave(maya.id), { done: false }); assert.equal(s.row(maya.id).customer, 'cus_maya'); s.stripeHas.expire = null; await s.goodbye.round(); assert.ok(s.row(maya.id).deleted_at);
  for (const status of ['expired', 'complete']) { const o = setUp(t); const sam = o.person('sam'); o.store.setCustomer(sam.id, 'cus_sam'); o.stripeHas.pages.cus_sam = [page()]; o.stripeHas.expire = refuse((x) => { x.status = status; }); assert.deepEqual(await o.leave(sam.id), { done: true }, status); }
});

test('a payment page that’s being made while the account goes is closed again', async (t) => {
  for (const closes of [true, false]) {
    const s = setUp(t); const maya = s.person('maya'); let asked; const begun = new Promise((done) => { asked = done; }); let go; const opened = new Promise((done) => { go = done; }); const pages = []; let tries = 0;
    const stripe = {
      get: async (what, { status } = {}) => (what === '/checkout/sessions' ? { data: pages.filter((x) => x.status === status) } : { id: 'x', status: 'x', data: [] }), remove: async () => ({}),
      async post(what) {
        if (what === '/customers') { asked(); await opened; return { id: 'cus_new' }; } if (what === '/checkout/sessions') { pages.push({ id: 'cs_new', status: 'open' }); return { id: 'cs_new', url: 'https://pay.example' }; }
        if (what.endsWith('/expire')) { tries += 1; if (!closes && tries === 1) throw new StripeError(0); pages[0].status = 'expired'; } return { id: `made${what}`, secret: 's' };
      },
    };
    const billing = createBilling({ store: s.store, stripe, publicUrl: 'https://p.example', now: () => s.at.now }); const goodbye = createGoodbye({ store: s.store, ...s.parts, billing });
    const page = billing.credit(maya.id, 20).then(() => 'open', (error) => error.code); await begun; const code = await s.code(maya.id); const left = goodbye.start(maya.id, code); await new Promise((later) => { setTimeout(later, 20); }); assert.equal(s.row(maya.id).deleted_at, null);
    go(); assert.equal(await page, 'deleting'); assert.deepEqual(await left, { done: true }); assert.deepEqual(pages.map((x) => x.status), ['expired']);
  }
});

test('credit that was paid just before gets its payment line, once', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.store.setCustomer(maya.id, 'cus_maya'); s.store.topUp(maya.id, 'pi_old', 1000);
  const paid = (id, intent, more = {}) => ({ id, status: 'complete', mode: 'payment', payment_status: 'paid', customer: 'cus_maya', client_reference_id: maya.id, currency: 'usd', payment_intent: intent, amount_subtotal: 2500, ...more });
  // One is paid in the moment it's being closed.
  s.stripeHas.pages.cus_maya = [paid('cs_1', 'pi_new'), paid('cs_2', 'pi_old', { amount_subtotal: 1000 }), paid('cs_3', 'pi_unpaid', { payment_status: 'unpaid' }), paid('cs_4', 'pi_other', { client_reference_id: 'x' }), { ...paid('cs_5', 'pi_last'), status: 'open' }];
  s.stripeHas.expire = (x) => { x.status = 'complete'; throw new StripeError(400); };
  assert.deepEqual(await s.leave(maya.id), { done: true }); assert.deepEqual(s.raw.prepare(`select ref, cents from entries where account = ? order by ref`).all(maya.id).map((x) => [x.ref, x.cents]), [['pi_last', 2500], ['pi_new', 2500], ['pi_old', 1000]]);
});

test('a message whose key looks like another one can’t get in the way', async (t) => {
  const s = setUp(t); const { id } = s.person('maya'); const turn = (key) => s.store.startTurn({ account: id, key, chat: null, model: 'm', asked: 'x', pay: false }, { dailyUsd: 50 }); const first = turn('a'); turn(first.id);
  assert.deepEqual(await s.leave(id), { done: true });
});

test('after a day the log says which deletion is stuck and for how long, and never whose email it is', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.pays(maya, 'maya'); s.stripeHas.down = true; await s.leave(maya.id);
  s.at.now += DAY - 1; await s.goodbye.round(); assert.ok(s.logged.length && s.logged.every((line) => !line.includes(maya.id)));
  s.at.now += 1 + MINUTE; await s.goodbye.round(); assert.match(s.logged.at(-1), new RegExp(`account ${maya.id}, for 1 day now: its plan didn’t work yet: stripe`)); s.at.now += 2 * DAY; await s.goodbye.round(); assert.match(s.logged.at(-1), /for 3 days now/);
  s.stripeHas.down = false; s.at.now += MINUTE; await s.goodbye.round(); assert.ok(s.row(maya.id).deleted_at);
  // The same for its empty profile.
  s.zernioHas.down = true; s.at.now += 2 * DAY; await s.goodbye.round(); assert.match(s.logged.at(-1), new RegExp(`account ${maya.id}, for 2 days now: its profile at Zernio`)); assert.ok(s.logged.every((line) => !/maya|shop/.test(line)));
});

test('the team’s own profile keeps its logins, and the log says it was met', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); await s.leave(maya.id); s.zernioHas.logins['login-team'] = { profile: 'p-maya', platform: 'metaads', status: 'connected' }; s.zernioHas.isDefault = true; s.did.length = 0; s.at.now += 4 * HOUR; await s.goodbye.round();
  assert.deepEqual(s.did, []); assert.deepEqual(s.loginsOn('p-maya'), ['login-team']); assert.equal(s.logged.length, 1); assert.match(s.logged[0], new RegExp(`default profile.*${maya.id}`)); assert.doesNotMatch(s.logged[0], /maya/);
});

test('emptying the log doesn’t hold up the server when something else reads the database', async (t) => {
  const exec = t.mock.method(DatabaseSync.prototype, 'exec'); const s = setUp(t); const db = exec.mock.calls[0].this; const { id } = s.person('maya'); const timeout = () => Object.values(db.prepare('pragma busy_timeout').get())[0]; assert.equal(timeout(), 3000);
  s.raw.exec('begin'); s.raw.prepare('select * from accounts').all(); s.store.topUp(id, 'pi_1', 5);
  const began = performance.now(); s.store.tidyDeleted(); assert.ok(performance.now() - began < 1500); assert.equal(timeout(), 3000); s.raw.exec('commit');
});

test('the words are gone from the database file itself', async (t) => {
  const s = setUp(t); const { id, email } = s.person('maya'); const words = 'Purple walrus '.repeat(800); const { id: turn } = s.store.startTurn({ account: id, key: 'k', chat: null, model: 'm', asked: words, pay: false }, { dailyUsd: 50 }); s.store.finishTurn(turn, { messages: [words], shown: [words], usd: 1, size: 1 });
  const inFiles = (text) => ['', '-wal'].some((end) => existsSync(s.path + end) && readFileSync(s.path + end).includes(text)); assert.ok(inFiles('Purple walrus') && inFiles(email));
  await s.leave(id); for (const text of ['Purple walrus', email, 'login-maya', 'p-maya']) assert.equal(inFiles(text), false, text);
});

test('a file is known before it’s written, so one cut off by a restart is found', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.store.topUp(maya.id, 'pi_1', 1000); const finish = s.store.finish; let during; s.store.finish = (...all) => { during = [s.store.filesOf(maya.id).map((x) => x.file ?? x), readdirSync(s.folder)]; const [x] = s.studio.list(maya.id); assert.equal(x.file, null); return finish(...all); };
  await s.studio.make(maya.id, { model: 'muse-image-2', prompt: 'x' }); await s.studio.settled(); s.store.finish = finish; assert.equal(during[0].length, 1); assert.deepEqual(during[0], during[1]); assert.deepEqual(readdirSync(s.folder), during[1]);
  // The server stopped while writing: the same creation goes on, and only its new file stays.
  s.raw.exec(`update creations set status = 'working', job = 'https://queue.fal.run/x/requests/1', mime = null`); s.studio.resume(); await s.studio.settled(); const [again] = readdirSync(s.folder); assert.equal(readdirSync(s.folder).length, 1); assert.notEqual(again, during[1][0]); assert.equal(s.studio.list(maya.id)[0].file, `/files/${again}`);
  // Or the account is deleted after such a stop.
  s.raw.exec(`update creations set status = 'working'`); assert.deepEqual(await s.leave(maya.id), { done: true }); assert.deepEqual(readdirSync(s.folder), []);
});

test('E77: an Apple plan doesn’t stop it, and Apple’s later messages change nothing', async (t) => {
  const s = setUp(t); const { id } = s.person('maya'); const plan = { id: '1', period: '1', free: false, ends: s.at.now + 30 * DAY, shop: 'Production', signed: 1, over: false, renewal: false, plan: 'pro', yearly: false, leaving: false, from: s.at.now, paidUntil: s.at.now + 30 * DAY, until: s.at.now + 33 * DAY, later: null };
  s.store.setApple(id, plan); assert.equal(s.store.billingOf(id).biller, 'apple'); assert.deepEqual(await s.leave(id), { done: true }); assert.deepEqual(s.did.filter((x) => x.startsWith('stripe')), []);
  const before = s.row(id); s.at.now += 30 * DAY; s.store.setApple(id, { ...plan, signed: 2, period: '2', renewal: true, from: s.at.now, ends: s.at.now + 30 * DAY, paidUntil: s.at.now + 30 * DAY, until: s.at.now + 33 * DAY }); assert.equal(s.store.topUp(id, 'apple-1', 1000), false); assert.equal(s.store.takeBack(id, 'apple-1', 1000), false); s.store.endBilling(id, null);
  assert.deepEqual(s.row(id), before); assert.equal(s.store.balance(id), 0); assert.equal(s.raw.prepare('select count(*) as n from entries where account = ?').get(id).n, 1);
});

test('who bills is known for Stripe, also for plans from before', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); assert.equal(s.store.billingOf(maya.id).biller, null); s.pays(maya, 'maya'); assert.equal(s.store.billingOf(maya.id).biller, 'stripe');
  s.raw.exec('update accounts set biller = null'); const later = openStore(s.path); assert.equal(later.billingOf(maya.id).biller, 'stripe'); later.close(); s.store.endBilling(maya.id, 'sub_maya'); assert.equal(s.store.billingOf(maya.id).biller, null);
});

test('E78: the same email starts fresh, without a second welcome for the same ad account', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); await s.ads.overview(maya.id); assert.equal(s.store.balance(maya.id), 100); await s.leave(maya.id);
  const id = s.store.signIn(maya.email, 'new', s.at.now + DAY); assert.notEqual(id, maya.id); assert.deepEqual([s.store.balance(id), s.store.planOf(id).id, s.store.chats(id), s.store.adsOf(id), s.store.changes(id)], [0, 'free', [], null, []]);
  s.store.startAds(id, 'p-new', 50); s.zernioHas.homes['p-new'] = ['act_maya']; await s.ads.overview(id); assert.equal(s.store.picks(id).length, 1); assert.equal(s.store.balance(id), 0);
  // Another ad account still brings it.
  const sam = s.person('sam'); await s.ads.overview(sam.id); assert.equal(s.store.balance(sam.id), 100);
});

test('work that was going on writes nothing afterwards', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.store.topUp(maya.id, 'pi_1', 1000); s.store.agreeAi(maya.id); s.store.agreeMaking(maya.id); s.store.addDevice(maya.id, 'ExponentPushToken[m]', null, 'maya-web');
  // A file, a chat answer and the 6-hour check, each held halfway.
  const file = gate(); s.falHas.until = file.opened; await s.studio.make(maya.id, { model: 'muse-image-2', prompt: 'x' });
  const answer = gate(); const publicUrl = 'https://p.example'; const requests = [];
  const ai = { beta: { messages: { stream: (request) => { requests.push(request); return { on() {}, finalMessage: async () => { await answer.opened; return { model: request.model, content: [{ type: 'text', text: 'Secret answer' }], stop_reason: 'end_turn', usage: { input_tokens: 1000, output_tokens: 500 } }; } }; } } } };
  const chat = createChat({ store: s.store, ads: s.ads, ai, publicUrl, now: () => s.at.now, againMs: 1, mcp: createMcp({ studio: s.studio, ads: s.ads, store: s.store, publicUrl }) });
  const sent = chat.send(maya.id, { key: 'secret-key', text: 'Secret question' }); await soon(() => requests.length, 'asked');
  const look = gate(); const pushed = []; const push = createPush({ store: s.store, fetchImpl: async (...all) => { pushed.push(all); throw new Error('no'); } });
  const watch = createWatch({ store: s.store, push, now: () => s.at.now, ads: { look: async () => { await look.opened; return [{ home: { id: 'home1', name: 'Hot sauce' }, problems: [{ key: 'a', title: 'Ad turned down', text: 'x' }], unchecked: [], partial: false, syncedAt: new Date(s.at.now).toISOString(), idle: false }]; } } });
  const round = watch.round(); await soon(() => s.raw.prepare('select watch_tried_at as at from ads').get()?.at, 'checking');

  assert.deepEqual(await s.leave(maya.id), { done: true }); const row = s.row(maya.id);
  file.open(); answer.open(); look.open(); await Promise.all([s.studio.settled(), sent, round]);
  for (const table of ['creations', 'alerts', 'ads', 'picks', 'devices']) assert.equal(s.raw.prepare(`select count(*) as n from ${table}`).get().n, 0, table);
  assert.deepEqual(readdirSync(s.folder), []); assert.deepEqual(pushed, []); assert.deepEqual(s.row(maya.id), row); assert.doesNotMatch(JSON.stringify([s.raw.prepare('select * from turns').all(), s.raw.prepare('select * from chats').all()]), /secret/i);
  assert.equal(s.store.list(maya.id).length, 0); assert.ok(s.raw.prepare('select usd from turns').get().usd > 0); assert.deepEqual(s.logged, []);
});

test('a file that gets ready while the rest is still under way goes too', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.store.topUp(maya.id, 'pi_1', 1000); const file = gate(); s.falHas.loads = file.opened; await s.studio.make(maya.id, { model: 'muse-image-2', prompt: 'x' }); await soon(() => s.falHas.loading, 'loading');
  s.zernioHas.down = true; assert.deepEqual(await s.leave(maya.id), { done: false }); file.open(); await s.studio.settled(); assert.deepEqual(readdirSync(s.folder), []);
  s.zernioHas.down = false; await s.goodbye.round(); assert.ok(s.row(maya.id).deleted_at);
});

test('from the lock on, nothing more goes to the AI or to fal', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); s.store.topUp(maya.id, 'pi_1', 5000); s.store.agreeAi(maya.id); s.store.agreeMaking(maya.id);
  // A talking video is made in two steps, and this is during the first.
  const voice = gate(); s.falHas.until = voice.opened; await s.studio.make(maya.id, { model: 'avatar-6', text: 'Hello', pictures: ['https://x.example/a.png'] }); await soon(() => s.did.length, 'first step');
  const answer = gate(); let requests = 0; const events = []; const publicUrl = 'https://p.example';
  const ai = { beta: { messages: { stream: (request) => { requests += 1; return { on() {}, finalMessage: async () => { await answer.opened; return { model: request.model, content: [{ type: 'tool_use', id: 'u1', name: 'ad_accounts', input: {} }], stop_reason: 'tool_use', usage: { input_tokens: 1, output_tokens: 1 } }; } }; } } } };
  const chat = createChat({ store: s.store, ads: s.ads, ai, publicUrl, now: () => s.at.now, mcp: createMcp({ studio: s.studio, ads: s.ads, store: s.store, publicUrl }) });
  const sent = chat.send(maya.id, { key: 'k', text: 'How are my ads?' }, (event) => { events.push(event); }); await soon(() => requests, 'asked');
  s.zernioHas.down = true; assert.deepEqual(await s.leave(maya.id), { done: false }); voice.open(); answer.open(); await Promise.all([sent, s.studio.settled()]);
  assert.equal(requests, 1); assert.deepEqual(events.at(-1), { type: 'problem', problem: 'This account is being deleted, so this stopped.' }); assert.equal(s.did.filter((x) => x.startsWith('fal')).length, 1);
});

test('turns keep their cost for a day, without words, and then go too', async (t) => {
  const s = setUp(t); const maya = s.person('maya'); const sam = s.person('sam'); const turn = (account, key) => s.store.startTurn({ account, key, chat: null, model: 'm', asked: 'Secret question', pay: false }, { dailyUsd: 50 });
  const { id } = turn(maya.id, 'secret-key'); s.store.finishTurn(id, { messages: ['secret'], shown: ['secret'], usd: 50, size: 1 }); await s.leave(maya.id);
  const kept = s.raw.prepare('select * from turns').all(); assert.equal(kept.length, 1); assert.equal(kept[0].usd, 50); assert.doesNotMatch(JSON.stringify([kept, s.raw.prepare('select * from chats').all()]), /secret/i);
  assert.equal(turn(sam.id, 'k1').why, 'daily'); await s.goodbye.round(); assert.equal(s.raw.prepare('select count(*) as n from turns').get().n, 1);
  s.at.now += DAY; assert.equal(turn(sam.id, 'k2').ok, true); await s.goodbye.round();
  for (const table of ['turns', 'chats']) assert.deepEqual(s.raw.prepare(`select distinct account from ${table}`).all().map((x) => x.account), [sam.id], table);
});

test('an AI pass can’t delete, and neither can an access key or another website', async (t) => {
  const s = setUp(t); const ask = await serve(t, s); const maya = s.person('maya'); s.store.addPass({ pass: 'pma_1', kind: 'access', account: maya.id, app: 'a', appName: 'ChatGPT', connection: 'c', until: s.at.now + DAY }); const { id, key } = s.store.addAccount('pal@shop.example');
  const code = await s.code(maya.id); const sent = s.mails.length;
  for (const pass of ['pma_1', key]) for (const [path, body] of [['/api/account/delete/code', {}], ['/api/account/delete', { code }]]) assert.equal((await ask('POST', path, { body, headers: { Authorization: `Bearer ${pass}` } })).status, 403, `${pass} ${path}`);
  for (const [headers, status] of [[{}, 401], [{ Cookie: 'pm_session=maya-web', Origin: 'https://evil.example' }, 401]]) assert.equal((await ask('POST', '/api/account/delete', { body: { code }, headers })).status, status);
  assert.equal((await ask('POST', '/api/account/delete', { headers: { Cookie: 'pm_session=maya-web' } })).status, 400);
  assert.equal(s.mails.length, sent); assert.equal(s.row(maya.id).deleting_at, null); assert.equal(s.row(id).deleting_at, null);
});

test('the website and the iPhone app can delete, and the account says who bills', async (t) => {
  const s = setUp(t); const ask = await serve(t, s); const maya = s.person('maya'); s.pays(maya, 'maya'); const sam = s.person('sam'); s.store.signIn(sam.email, 'pms_sam', s.at.now + DAY);
  const web = { Cookie: 'pm_session=maya-web' }; const phone = { Authorization: 'Bearer pms_sam' };
  assert.equal((await ask('GET', '/api/account', { headers: web })).body.biller, 'stripe'); assert.equal((await ask('GET', '/api/account', { headers: phone })).body.biller, null);
  for (const [headers, { id }] of [[web, maya], [phone, sam]]) {
    const asked = await ask('POST', '/api/account/delete/code', { body: {}, headers }); assert.deepEqual([asked.status, asked.body], [200, {}]);
    const gone = await ask('POST', '/api/account/delete', { body: { code: s.codeIn() }, headers }); assert.deepEqual([gone.status, gone.body], [200, { done: true }]); assert.ok(s.row(id).deleted_at); if (headers === web) assert.match(gone.set, /Max-Age=0/);
    assert.equal((await ask('GET', '/api/account', { headers })).status, 401);
  }
});

test('waking up goes on with accounts that are still being deleted', async (t) => {
  const s = setUp(t); const ask = await serve(t, s); const maya = s.person('maya'); s.zernioHas.down = true; await s.leave(maya.id); s.zernioHas.down = false;
  assert.deepEqual((await ask('GET', '/api/wake')).body, {}); await soon(() => s.row(maya.id).deleted_at, 'deleted'); assert.equal(existsSync(s.folder), true);
});

test('a code nobody used goes once it ran out, with the address it was for', async (t) => {
  const s = setUp(t); const { id } = s.person('maya'); const codes = () => s.raw.prepare('select email from codes').all().length;
  // One for someone without an account, and one for deleting an account.
  await s.entry.sendCode('new@shop.example', 'x'); await s.goodbye.sendCode(id); assert.equal(codes(), 2);
  s.at.now += 10 * MINUTE - 1; s.store.tidyCodes(); assert.equal(codes(), 2); await s.entry.sendCode('late@shop.example', 'x');
  s.at.now += 1; s.store.tidyCodes(); assert.deepEqual(s.raw.prepare('select email from codes').all().map((x) => x.email), ['late@shop.example']);
  assert.ok(s.entry.checkCode('late@shop.example', s.codeIn()).session); assert.doesNotMatch(readFileSync(s.path, 'latin1'), /new@shop\.example/);
});
