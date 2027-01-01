import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { deleteFor } from './delete.mjs';
import { createGoodbye } from './goodbye.mjs';
import { openStore } from './store.mjs';

const DAY = 24 * 60 * 60_000; const EMAIL = 'maya@shop.example';
const setUp = (t) => {
  t.mock.method(console, 'error', () => {});
  const at = { now: Date.now() }; const now = () => at.now; const data = mkdtempSync(join(tmpdir(), 'delete-')); const store = openStore(join(data, 'punchy.db'), { now });
  t.after(() => { store.close(); rmSync(data, { recursive: true }); });
  const id = store.signIn(EMAIL, 'maya-web', at.now + DAY); store.signIn('sam@shop.example', 'sam-web', at.now + DAY);
  const ended = []; const stripe = { down: false };
  // The same job as the server's. Only Stripe, Zernio and the files are stand-ins.
  const goodbye = createGoodbye({ store, now, pollMs: 1, entry: {}, ads: { disconnectAll: async () => { ended.push('logins'); }, removeProfile: async () => {} }, studio: { removeAll: async () => { ended.push('files'); } }, billing: { stop: async () => { if (stripe.down) throw new Error('down'); ended.push('plan'); } } });
  const said = []; const asked = [];
  const run = (email, answer, more = {}) => deleteFor({ store, email, say: (line) => said.push(line), ask: async (question) => { asked.push(question); return answer; }, wake: () => goodbye.round(), waitMs: 30, pollMs: 1, ...more });
  return { at, data, store, id, ended, stripe, said, asked, run, isOpen: () => store.accountIn('maya-web')?.id === id };
};

test('it shows what will happen first, and deletes once the email is typed again', async (t) => {
  const s = setUp(t); s.store.startAds(s.id, 'p-maya', 50); s.store.topUp(s.id, 'pi_1', 700); s.store.setCustomer(s.id, 'cus_1');
  s.store.setBilling(s.id, { sub: 'sub_1', plan: 'pro', extra: 0, yearly: false, leaving: false, from: s.at.now - DAY, paidUntil: s.at.now + 20 * DAY, until: s.at.now + 23 * DAY, later: null });
  s.store.addChange({ id: 'ch1', account: s.id, adAccount: 'a', text: 'Pause it', plan: {} });
  assert.equal(await s.run(EMAIL, 'yes'), 1); assert.equal(s.isOpen(), true); assert.deepEqual(s.ended, []);
  const shown = s.said.join('\n'); for (const part of [EMAIL, s.id, /Pro plan from our website ends at once, without a refund/, /\$27\.00 of credit/, /1 change .*never sent/, /Ads that run now keep running/, /can’t be undone/]) assert.match(shown, part instanceof RegExp ? part : new RegExp(part.replaceAll('.', '\\.')));
  assert.equal(await s.run(' Maya@Shop.example ', ' MAYA@shop.example '), 0); assert.equal(s.isOpen(), false); assert.deepEqual(s.ended, ['plan', 'logins', 'files']); assert.match(s.said.at(-1), /^Done/);
  // Nobody else’s went, and there's nothing left to find.
  assert.ok(s.store.accountIn('sam-web')); assert.equal(await s.run(EMAIL, EMAIL), 1); assert.match(s.said.at(-1), /No account/);
});

test('another email than the one that was given deletes nothing', async (t) => {
  const s = setUp(t); for (const answer of ['', 'sam@shop.example', 'maya', undefined]) assert.equal(await s.run(EMAIL, answer), 1);
  assert.equal(s.isOpen(), true); for (const email of ['', 'maya', 'nobody@shop.example', undefined]) assert.equal(await s.run(email, email), 1); assert.equal(s.asked.length, 4);
});

const fromApple = (s, more = {}) => s.store.setApple(s.id, { id: '1000', shop: 'Production', signed: 1, plan: 'plus', yearly: false, from: s.at.now - DAY, paidUntil: s.at.now + 20 * DAY, until: s.at.now + 23 * DAY, ends: s.at.now + 20 * DAY, period: 'a', later: null, leaving: false, renewal: false, over: false, free: false, ...more });
test('a plan from Apple goes on, and it says so', async (t) => {
  const s = setUp(t); fromApple(s); await s.run(EMAIL, ''); assert.match(s.said.join('\n'), /Apple keeps charging them for the Plus plan until they cancel it there/);
});

test('a plan from Apple that’s cancelled already doesn’t renew', async (t) => {
  const s = setUp(t); fromApple(s, { leaving: true }); await s.run(EMAIL, ''); const shown = s.said.join('\n');
  assert.match(shown, /Plus plan from Apple is cancelled already, so Apple won’t renew it/); assert.doesNotMatch(shown, /keeps charging/);
});

test('it says to ask first, as a sender can be faked', async (t) => {
  const s = setUp(t); await s.run(EMAIL, ''); assert.ok(s.said.includes('Only go on if they said yes in a reply from that address, after you wrote to it.'));
});

test('when something outside is down the account stays locked, and running it again goes on', async (t) => {
  const s = setUp(t); s.store.setCustomer(s.id, 'cus_1'); s.stripe.down = true;
  assert.equal(await s.run(EMAIL, EMAIL), 2); assert.equal(s.isOpen(), false); assert.match(s.said.at(-1), /still under way/); assert.equal(s.store.deleting().length, 1);
  s.stripe.down = false; s.at.now += 2 * 60_000; assert.equal(await s.run(EMAIL, 'never asked'), 0); assert.equal(s.asked.length, 1); assert.equal(s.store.deleting().length, 0);
  // The server itself can be off. Then the account is locked, and its next start goes on.
  assert.equal(await s.run('sam@shop.example', 'sam@shop.example', { wake: async () => { throw new Error('off'); } }), 2); assert.equal(s.store.deleting().length, 1);
});

test('as a command it makes no new database, and no answer deletes nothing', (t) => {
  const s = setUp(t); const run = (folder, email, input) => spawnSync(process.execPath, [join(import.meta.dirname, 'delete.mjs'), ...(email ? [email] : [])], { env: { PATH: process.env.PATH, DATA_DIR: folder, PORT: '1' }, input, encoding: 'utf8', timeout: 20_000 });
  const none = join(s.data, 'none'); assert.equal(run(none, EMAIL, '').status, 1); assert.equal(existsSync(none), false);
  assert.match(run(s.data, null, '').stderr, /^Use:/); const { status, stdout } = run(s.data, EMAIL, ''); assert.equal(status, 1); assert.match(stdout, /Nothing was deleted/); assert.equal(s.isOpen(), true);
});
