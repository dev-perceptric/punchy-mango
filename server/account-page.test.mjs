import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import vm from 'node:vm';

const html = readFileSync(join(import.meta.dirname, '..', 'account.html'), 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
// Just enough of a browser to run the page's own script. Only ids the page really has can be found.
const open = async (account, search = '') => {
  const make = () => ({ textContent: '', innerHTML: '', hidden: false, disabled: false, children: [], classList: { toggle() {} }, setAttribute() {}, scrollIntoView() { this.seen = true; } }); const asked = [];
  const all = Object.fromEntries([...html.matchAll(/<(\w+)[^>]*? id="([\w-]+)"([^>]*)/g)].map(([tag, , id]) => [id, { ...make(), hidden: / hidden/.test(tag) }])); all.sw.children = [make(), make()];
  const answers = { '/api/account': account, '/api/billing/start': { url: 'https://pay.example' } };
  vm.runInNewContext(script, { document: { getElementById: (id) => all[id] ?? null, querySelectorAll: () => [] }, fetch: async (path) => { asked.push(path); return { ok: true, json: async () => structuredClone(answers[path]) }; }, location: { search, assign() {}, replace() {} }, history: { replaceState() {} }, addEventListener() {}, URLSearchParams, Intl, setTimeout: () => 0 });
  await new Promise((done) => { setTimeout(done, 20); }); return { ...all, asked };
};
const plan = { id: 'pro', name: 'Pro', adAccounts: 10, tasks: null, tasksUsed: 0, monthly: 2000, monthlyLeft: 1500, own: 0, next: Date.UTC(2027, 1, 5), until: Date.UTC(2027, 1, 8) };
const billing = { paying: false, yearly: false, extra: 0, leaving: false, late: false, paidUntil: null, later: null };
const account = (more = {}) => ({ id: 'a', email: 'maya@shop.example', plan, biller: 'apple', twice: null, billing, connections: [], link: 'https://p.example/mcp', ...more });
const TWICE = 'You’re paying for two plans.';

test('with an Apple plan the account page points to the iPhone’s settings, and has no plan to buy or change', async () => {
  const page = await open(account()); assert.deepEqual([page.ap.hidden, page.pick.hidden, page.buy.hidden, page.bills.hidden, page.tw.hidden], [false, true, false, true, true]); assert.match(page.ps.textContent, /Apple/); assert.doesNotMatch(page.ps.textContent, /until/);
  // A link to a plan from the homepage doesn't start a second one.
  const linked = await open(account(), '?plan=agency&yearly=1'); assert.deepEqual(linked.asked, ['/api/account']); assert.equal(linked.ap.seen, true); assert.equal(linked.pick.hidden, true);
});

test('someone who pays twice reads what to cancel, and can still open their bills', async () => {
  const page = await open(account({ twice: TWICE, billing: { ...billing, paying: true, paidUntil: Date.UTC(2027, 1, 1) } })); assert.deepEqual([page.tw.hidden, page.tw.textContent, page.bills.hidden, page.pick.hidden], [false, TWICE, false, true]); assert.match(page.ps.textContent, /Apple/);
  const other = await open(account({ biller: 'stripe', twice: TWICE, billing: { ...billing, paying: true, paidUntil: Date.UTC(2027, 1, 1) } })); assert.deepEqual([other.tw.hidden, other.ap.hidden, other.pick.hidden], [false, true, false]);
});

test('everyone else sees the plans, as before', async () => {
  const pays = { ...billing, paying: true, paidUntil: Date.UTC(2027, 1, 1) };
  for (const more of [{ biller: 'stripe', billing: pays }, { biller: null, plan: { ...plan, id: 'free', name: 'Free', until: null } }, { biller: null, billing: null }]) { const page = await open(account(more)); assert.deepEqual([page.pick.hidden, page.ap.hidden, page.tw.hidden], [false, true, true]); assert.doesNotMatch(page.ps.textContent, /Apple/); }
  assert.deepEqual((await open(account({ biller: null, plan: { ...plan, id: 'free', name: 'Free', until: null } }), '?plan=pro')).asked, ['/api/account', '/api/billing/start']);
});
