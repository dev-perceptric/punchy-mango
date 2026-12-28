import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createAds, daily, dailyTotal, linksIn } from './ads.mjs';
import { createApp } from './app.mjs';
import { checkLink, isPublic } from './links.mjs';
import { openStore } from './store.mjs';
import { createZernio } from './zernio.mjs';

// A stand-in for Zernio with two customers' ad accounts in it. `sent` is what reached an ad platform.
const setUp = (t, { confirm, ad = {}, plan = 'pro', more = [], logins: signedIn = ['metaads'], at = {} } = {}) => {
  const asked = []; const sent = []; const held = new Map(); const profiles = []; let n = 0;
  const homes = [{ id: 'home1', platform: 'facebook', platformAdAccountId: 'act_1', name: 'Hot sauce', currency: 'USD', owner: 0 }, { id: 'home2', platform: 'facebook', platformAdAccountId: 'act_2', name: 'Not yours', currency: 'USD', owner: 1 }, ...more];
  const signs = new Map(); const signsOf = (profile) => { if (!signs.has(profile)) signs.set(profile, signedIn.map((platform) => ({ id: `login-${platform}-${profile}`, platform, username: 'sunny', status: 'connected', needsReconnection: false }))); return signs.get(profile); };
  const campaigns = {
    c1: { id: 'c1', name: 'Taco night', platform: 'facebook', platformCampaignId: '101', platformAdAccountId: 'act_1', status: 'active', budget: { amount: 30, type: 'daily' } },
    c2: { id: 'c2', name: 'Summer', platform: 'facebook', platformCampaignId: '102', platformAdAccountId: 'act_1', status: 'paused', budget: { amount: 15, type: 'daily' } },
    c3: { id: 'c3', name: 'Gifts', platform: 'facebook', platformCampaignId: '103', platformAdAccountId: 'act_1', status: 'paused', budget: { amount: 12, type: 'daily' } },
    x1: { id: 'x1', name: 'Theirs', platform: 'facebook', platformCampaignId: '901', platformAdAccountId: 'act_2', status: 'active', budget: { amount: 5, type: 'daily' } },
  };
  const ads = { a1: { id: 'a1', name: 'Old banner', platform: 'facebook', platformAdAccountId: 'act_1', platformCampaignId: '102', status: 'paused', details: { creative: { linkUrl: 'https://shop.example/gone' } }, ...ad } };
  const answer = (body, status = 200) => new Response(status === 204 ? null : JSON.stringify(body), { status });
  const fetchImpl = async (address, init = {}) => {
    const url = new URL(address); const path = url.pathname.replace('/v2', ''); const body = init.body && typeof init.body === 'string' ? JSON.parse(init.body) : init.body; const q = Object.fromEntries(url.searchParams);
    asked.push({ method: init.method, path, q, body, headers: init.headers });
    const list = (data) => answer({ data, pagination: { nextCursor: null, hasMore: false } });
    if (url.host === 'up.example') return answer({});
    if (path === '/profiles' && init.method === 'GET') return list(profiles.filter((p) => p.externalId === q.externalId));
    if (path === '/profiles') { profiles.push({ id: `p${profiles.length}`, ...body }); return answer(profiles.at(-1), 201); }
    if (path === '/connections') return answer({ id: 'k', authUrl: 'https://login.example' }, 201);
    if (path === '/accounts') return list(signsOf(q.profileId));
    if (path.startsWith('/accounts/')) { const id = path.split('/')[2]; for (const [k, v] of signs) signs.set(k, v.filter((l) => l.id !== id)); return answer(null, 204); }
    if (path === '/ad-accounts') return list(homes.filter((h) => `p${h.owner}` === q.profileId && signsOf(q.profileId).some((l) => l.platform === (h.platform === 'facebook' ? 'metaads' : `${h.platform}ads`) && (!q.connectionId || q.connectionId === l.id))));
    if (path.endsWith('/campaigns')) return list(Object.values(campaigns).filter((c) => c.platformAdAccountId === homes.find((h) => path.includes(h.id)).platformAdAccountId && (!q.status || q.status === 'not_deleted' || c.status === q.status) && (!q.campaignId || c.platformCampaignId === q.campaignId)).map((c) => ({ ...c, campaignName: c.name, metrics: { spend: 20, conversions: 2, clicks: 9 } })));
    if (path.endsWith('/ad-sets')) return list([]);
    if (path.endsWith('/targeting/search')) return answer({ results: q.q === 'tacos' ? [{ id: '6003', name: 'Tacos (food)', type: 'interest' }] : [] });
    if (path === '/media/uploads') return answer({ id: 'u1', uploadUrl: 'https://up.example/x' }, 201);
    if (path.endsWith('/complete')) return answer({ url: 'https://media.example/ad.png' });
    const change = /^\/ads\/changes\/(\w+)(\/confirm)?$/.exec(path);
    if (change?.[2]) { const c = held.get(change[1]); if (confirm) { const said = confirm(c); if (said) return answer(...said); } sent.push(c); if (c.path.startsWith('/campaigns/')) { const row = campaigns[c.path.split('/')[2]]; if (c.body.status) row.status = c.body.status; } return answer({ id: change[1], status: 'confirmed', job: null }); }
    if (change && init.method === 'DELETE') return answer(null, 204);
    if (q.stage === 'true') { const id = `ch${++n}`; held.set(id, { path, body }); return answer({ id, status: 'staged' }, 202); }
    const row = path.startsWith('/campaigns/') ? campaigns[path.split('/')[2]] : path.startsWith('/ads/') ? ads[path.split('/')[2]] : null;
    return row ? answer(row) : answer({ error: { code: 'not_found', message: 'Not found.' } }, 404);
  };
  const store = openStore(join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db'), { now: () => at.now ?? Date.now() }); t.after(() => store.close());
  const maya = store.addAccount('Maya'); const sam = store.addAccount('Sam'); for (const { id } of [maya, sam]) store.setPlan(id, plan);
  const service = createAds({ store, zernio: createZernio('sk_secret', fetchImpl), publicUrl: 'https://p.example', pollMs: 1, now: () => at.now ?? Date.now(), fileFor: async (_a, id) => (id === 'pic' ? { name: 'ad.png', type: 'image/png', bytes: Buffer.from('x') } : null), check: async (l) => (l.includes('gone') ? { ok: false, why: 'the page answers 404' } : { ok: true }) });
  return { asked, sent, store, ads: service, maya, sam, both: async () => { await service.connect(maya.id, 'Meta'); await service.connect(sam.id, 'metaads'); } };
};

test('each person gets their own profile, and only once', async (t) => {
  const s = setUp(t); await Promise.all([s.ads.connect(s.maya.id, 'Meta'), s.ads.connect(s.maya.id, 'Google')]);
  const made = s.asked.filter((r) => r.path === '/profiles' && r.method === 'POST');
  assert.equal(made.length, 1); assert.equal(made[0].body.externalId, s.maya.id); assert.ok(!JSON.stringify(made).includes('Maya'));
  assert.equal(s.asked.find((r) => r.path === '/connections').body.redirectUrl, 'https://p.example/ads');
  await assert.rejects(s.ads.connect(s.maya.id, 'MySpace'), { code: 'bad' });
});

test('nobody can see or change someone else’s ads', async (t) => {
  const s = setUp(t); await s.both();
  await assert.rejects(s.ads.results(s.maya.id, { ad_account: 'home2' }), /No connected ad account/);
  await assert.rejects(s.ads.change(s.maya.id, { action: 'pause', type: 'campaign', id: 'x1' }), /No campaign of yours/);
  await assert.rejects(s.ads.launch(s.maya.id, { ad_account: 'home2', name: 'x', daily_budget: 5 }), /No connected ad account/);
  const [theirs] = await s.ads.change(s.sam.id, { action: 'pause', type: 'campaign', id: 'x1' });
  assert.equal((await s.ads.approve(s.maya.id, [theirs.id]))[0].status, 'failed'); await s.ads.drop(s.maya.id, [theirs.id]);
  await assert.rejects(s.ads.disconnect(s.maya.id, 'login-p1'), /isn’t connected/);
  assert.equal(s.sent.length, 0); assert.equal(s.ads.waiting(s.sam.id).length, 1);
});

test('nothing is sent before a yes, and a yes sends it once', async (t) => {
  const s = setUp(t); await s.both();
  const [held] = await s.ads.change(s.maya.id, { action: 'pause', type: 'campaign', id: 'c1' });
  assert.equal(held.text, 'Meta: Pause the campaign “Taco night”'); assert.equal(s.sent.length, 0);
  assert.ok(s.asked.filter((r) => ['PATCH', 'PUT'].includes(r.method)).every((r) => r.q.stage === 'true'));
  const both = await Promise.all([s.ads.approve(s.maya.id, held.id), s.ads.approve(s.maya.id, held.id)]);
  assert.equal(both[0][0].status, 'done'); assert.equal(s.sent.length, 1);
  const [other] = await s.ads.change(s.maya.id, { action: 'budget', type: 'campaign', id: 'c2', daily_budget: 9 });
  assert.equal((await s.ads.drop(s.maya.id, other.id))[0].status, 'dropped'); await s.ads.approve(s.maya.id, other.id); assert.equal(s.sent.length, 1);
});

test('the daily limit holds when suggesting, when approving, and for two at once', async (t) => {
  const s = setUp(t); await s.both();
  await assert.rejects(s.ads.change(s.maya.id, { action: 'budget', type: 'campaign', id: 'c1', daily_budget: 51 }), { code: 'over_limit' });
  await assert.rejects(s.ads.change(s.maya.id, ['c2', 'c3'].map((id) => ({ action: 'resume', type: 'campaign', id }))), { code: 'over_limit' });
  await assert.rejects(s.ads.launch(s.maya.id, { ad_account: 'home1', name: 'x', daily_budget: 60 }), { code: 'over_limit' });
  assert.equal(s.ads.waiting(s.maya.id).length, 0);
  // 30 is running. 15 or 12 more fits under 50, but not both.
  const [a] = await s.ads.change(s.maya.id, { action: 'resume', type: 'campaign', id: 'c2' }); const [b] = await s.ads.change(s.maya.id, { action: 'resume', type: 'campaign', id: 'c3' });
  const [[first], [second]] = await Promise.all([s.ads.approve(s.maya.id, a.id), s.ads.approve(s.maya.id, b.id)]);
  assert.equal(first.status, 'done'); assert.equal(second.status, 'waiting'); assert.match(second.problem, /\$57\.00 a day.*\$50\.00/); assert.equal(s.sent.length, 1);
  await s.ads.setLimit(s.maya.id, 57); assert.equal((await s.ads.approve(s.maya.id, b.id))[0].status, 'done');
});

test('switching on one ad counts the budget of the campaign it wakes up', async (t) => {
  const s = setUp(t); await s.both(); await s.ads.setLimit(s.maya.id, 40);
  await assert.rejects(s.ads.change(s.maya.id, { action: 'resume', type: 'ad', id: 'a1' }), { code: 'over_limit' });
});

test('a new campaign is made paused, with a picture made here', async (t) => {
  const s = setUp(t); await s.both();
  const held = await s.ads.launch(s.maya.id, { ad_account: 'home1', name: 'Mango', daily_budget: 20, link: 'https://shop.example', picture: 'pic', status: 'ACTIVE', interests: ['tacos'], age_from: 21 });
  const body = s.asked.find((r) => r.q.stage && r.method === 'POST').body;
  assert.equal(body.status, 'PAUSED'); assert.equal(body.imageUrl, 'https://media.example/ad.png'); assert.equal(body.budgetAmount, 20); assert.match(held.text, /paused, at \$20\.00 a day in US, for people into Tacos \(food\), ages 21 to 65/); assert.deepEqual(body.interests, [{ id: '6003', name: 'Tacos (food)' }]); assert.equal(body.ageMin, 21);
  await assert.rejects(s.ads.launch(s.maya.id, { ad_account: 'home1', name: 'x', daily_budget: 5, interests: ['zzz'] }), /no interest called/); await assert.rejects(s.ads.launch(s.maya.id, { ad_account: 'home1', name: 'x', daily_budget: 5, age_from: 13 }), /18 to 65/);
  await assert.rejects(s.ads.launch(s.maya.id, { ad_account: 'home1', name: 'x', daily_budget: 5, picture: 'nope' }), /isn’t here/);
});

test('a change that moved on needs a new yes, and a lost answer is never sent again', async (t) => {
  let say = [{ error: { code: 'change_target_changed', message: 'x' } }, 409]; const s = setUp(t, { confirm: () => say }); await s.both();
  const [held] = await s.ads.change(s.maya.id, { action: 'pause', type: 'campaign', id: 'c1' });
  assert.equal((await s.ads.approve(s.maya.id, held.id))[0].status, 'waiting');
  say = [{ error: { code: 'change_outcome_unknown', message: 'x' } }, 409]; assert.equal((await s.ads.approve(s.maya.id, held.id))[0].status, 'unknown');
  say = null; await s.ads.approve(s.maya.id, held.id); assert.equal(s.sent.length, 0);
});

test('broken links are found and can be fixed', async (t) => {
  const s = setUp(t); await s.both(); const [held] = await s.ads.change(s.maya.id, { action: 'link', type: 'ad', id: 'a1', link: 'https://shop.example/new' });
  await s.ads.approve(s.maya.id, held.id); assert.deepEqual(s.sent[0].body, { creative: { linkUrl: 'https://shop.example/new' } });
  await assert.rejects(s.ads.change(s.maya.id, { action: 'link', type: 'ad', id: 'a1', link: 'javascript:alert(1)' }), /https/);
  assert.deepEqual(linksIn({ creative: { linkUrl: 'https://a.example', imageUrl: 'https://b.example/x.png', cards: [{ link: 'https://c.example' }] }, finalUrls: ['https://d.example'] }), ['https://a.example', 'https://c.example', 'https://d.example']);
});

test('what a day can cost', () => {
  assert.equal(daily({ amount: 100, type: 'lifetime' }, { startDate: '2026-01-01', endDate: '2026-01-11' }), 10); assert.equal(daily({ amount: 100, type: 'lifetime' }, null), 100); assert.equal(daily(null), 0);
  const now = { campaigns: [{ id: '1', on: true, daily: 0 }], sets: [{ id: '5', campaign: '1', on: true, daily: 20 }, { id: '6', campaign: '2', on: true, daily: 7 }] };
  assert.equal(dailyTotal(now, []), 20); assert.equal(dailyTotal(now, [{ on: { 'c:2': true } }]), 27); assert.equal(dailyTotal(now, [{ on: { 'c:1': false } }]), 0); assert.equal(dailyTotal(now, [{ on: {}, budget: { 's:5': 30 } }]), 30);
});

test('the link check never opens anything inside our own network', async () => {
  for (const a of ['127.0.0.1', '10.1.2.3', '169.254.169.254', '192.168.1.1', '100.64.0.1', '0.0.0.0', '::1', '::ffff:127.0.0.1', 'fd00::1', 'fe80::1', '2002:7f00:1::', '64:ff9b::7f00:1']) assert.equal(isPublic(a), false, a);
  assert.equal(isPublic('93.184.216.34'), true); assert.equal(isPublic('2606:2800:220:1::1'), true);
  const opened = []; const open = (answers) => async (url) => { opened.push(url.href); return answers.shift(); };
  for (const bad of ['https://127.0.0.1/', 'https://[::1]/', 'https://a.example:8080/', 'https://u:p@a.example/', 'file:///etc/passwd', 'nope']) assert.equal((await checkLink(bad, null, open([]))).ok, null, bad);
  assert.equal((await checkLink('https://a.example', null, open([{ status: 302, to: 'https://10.0.0.1/' }]))).ok, null); assert.deepEqual(opened, ['https://a.example/']);
  assert.equal((await checkLink('https://a.example', null, open([{ status: 301, to: '/b' }, { status: 200 }]))).ok, true); assert.equal((await checkLink('https://a.example', null, open([{ status: 404 }]))).ok, false); assert.equal((await checkLink('https://a.example', null, open([{ status: 403 }]))).ok, null);
  // A name that points inside is stopped by the real opener, before it connects.
  assert.equal((await checkLink('https://sneaky.example/', (_h, _o, done) => done(null, [{ address: '127.0.0.1', family: 4 }]))).ok, null);
});

test('over the web and in the AI app: the tools work, and the limit can only be changed on the page', async (t) => {
  const s = setUp(t); await s.both();
  const app = createApp({ ads: s.ads, store: s.store, studio: { models: () => [] }, site: join(import.meta.dirname, '..'), folder: tmpdir(), publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close());
  const ask = (path, body) => fetch(`http://127.0.0.1:${app.address().port}${path}`, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${s.maya.key}` }, body: body && JSON.stringify(body) });
  const tell = async (name, args) => (await (await ask('/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })).json()).result;
  const { tools } = (await (await ask('/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/list' })).json()).result;
  assert.equal(tools.length, 19); assert.ok(!tools.some((x) => /limit/.test(x.name))); assert.equal(tools.find((x) => x.name === 'approve_changes').annotations.destructiveHint, true);
  assert.match((await tell('ad_accounts')).content[0].text, /home1: Meta, Hot sauce, in USD/); assert.match((await tell('ad_results', { ad_account: 'home1' })).content[0].text, /Taco night, active, spent \$20\.00, 2 results at \$10\.00 each/);
  const said = (await tell('suggest_changes', { changes: [{ action: 'pause', type: 'campaign', id: 'c1' }] })).content[0].text; assert.match(said, /nothing is sent yet/); assert.equal(s.sent.length, 0);
  assert.match((await tell('approve_changes', { ids: [/ch\d+/.exec(said)[0]] })).content[0].text, /\(done\)/); assert.equal(s.sent.length, 1);
  assert.equal((await tell('suggest_changes', { changes: [{ action: 'pause', type: 'campaign', id: 'x1' }] })).isError, true);
  assert.equal((await (await ask('/api/ads/limit', { amount: 80 })).json()).dailyLimit, 80); assert.equal((await ask('/api/ads/limit', { amount: -1 })).status, 400);
  const page = await (await ask('/api/ads')).json(); assert.equal(page.platforms.length, 10); assert.equal(page.platforms[0].logins[0].name, 'sunny'); assert.ok(!JSON.stringify(page).includes('sk_secret'));
});

const DAY = 24 * 60 * 60_000;
const own = (n, platform = 'facebook') => ({ id: `more${n}`, platform, platformAdAccountId: `act_more${n}`, name: `More ${n}`, currency: 'USD', owner: 0 });

test('a plan works on as many ad accounts as it has room for, and one keeps its place for a week', async (t) => {
  const at = { now: Date.now() }; const s = setUp(t, { plan: 'free', at, more: [own(1)] });
  s.store.setPlan(s.maya.id, 'free'); s.store.startAds(s.maya.id, 'p0', 50);
  const using = async () => (await s.ads.overview(s.maya.id)).adAccounts.filter((a) => a.used).map((a) => a.id);
  assert.deepEqual(await using(), ['home1']);
  await assert.rejects(s.ads.results(s.maya.id, { ad_account: 'more1' }), { code: 'plan' });
  await assert.rejects(s.ads.choose(s.maya.id, 'more1', true), { code: 'plan' });
  await s.ads.choose(s.maya.id, 'home1', false); await s.ads.choose(s.maya.id, 'more1', true); assert.deepEqual(await using(), ['more1']);
  await s.ads.results(s.maya.id, { ad_account: 'more1' });
  await assert.rejects(s.ads.choose(s.maya.id, 'more1', false), { code: 'plan' });
  at.now += 8 * DAY; await s.ads.choose(s.maya.id, 'more1', false); await s.ads.choose(s.maya.id, 'home1', true); assert.deepEqual(await using(), ['home1']);
  await assert.rejects(s.ads.choose(s.maya.id, 'home2', true), { code: 'bad' });
});

test('a waiting change isn’t sent once its ad account is out of the plan', async (t) => {
  const at = { now: Date.now() }; const s = setUp(t, { plan: 'plus', at, more: [own(1)] }); s.store.startAds(s.maya.id, 'p0', 50);
  const [held] = await s.ads.change(s.maya.id, [{ action: 'pause', type: 'campaign', id: 'c1' }]);
  at.now += 7.5 * DAY; await s.ads.choose(s.maya.id, 'home1', false); at.now -= DAY;
  const [said] = await s.ads.approve(s.maya.id, [held.id]); assert.match(said.problem, /Choose which ones/); assert.equal(s.sent.length, 0);
});

test('nobody connects more logins than their plan has room for', async (t) => {
  const s = setUp(t, { plan: 'free' }); s.store.startAds(s.maya.id, 'p0', 50);
  await assert.rejects(s.ads.connect(s.maya.id, 'Google'), { code: 'plan' });
  s.store.setPlan(s.maya.id, 'plus'); assert.equal((await s.ads.connect(s.maya.id, 'Google')).platform, 'Google');
});

test('Free has 15 tasks a month, one that fails isn’t counted, and paid plans have no limit', async (t) => {
  const s = setUp(t, { plan: 'free' }); s.store.startAds(s.maya.id, 'p0', 50); const look = () => s.ads.results(s.maya.id, { ad_account: 'home1' });
  await assert.rejects(s.ads.results(s.maya.id, { ad_account: 'nope' })); assert.equal(s.store.planOf(s.maya.id).tasksUsed, 0);
  for (let i = 0; i < 15; i += 1) await look();
  await assert.rejects(look(), (e) => e.code === 'plan' && /all 15 tasks/.test(e.problem));
  s.store.setPlan(s.maya.id, 'plus'); for (let i = 0; i < 20; i += 1) await look();
});

test('the first ad account on Free brings $1, once for each ad account and person', async (t) => {
  const s = setUp(t, { plan: 'free', more: [own(1)] }); s.store.startAds(s.maya.id, 'p0', 50);
  assert.equal(s.store.balance(s.maya.id), 0); await s.ads.overview(s.maya.id); assert.equal(s.store.balance(s.maya.id), 100);
  await s.ads.choose(s.maya.id, 'home1', false); await s.ads.choose(s.maya.id, 'more1', true); await s.ads.overview(s.maya.id); assert.equal(s.store.balance(s.maya.id), 100);
  assert.equal(s.store.welcome(s.sam.id, 'facebook:act_1'), false); assert.equal(s.store.balance(s.sam.id), 0);
});

test('logins are disconnected when a Free account goes quiet, or when a smaller plan has no room for them', async (t) => {
  const at = { now: Date.now() }; const s = setUp(t, { plan: 'free', at }); s.store.startAds(s.maya.id, 'p0', 50); s.store.startAds(s.sam.id, 'p1', 50); s.store.setPlan(s.sam.id, 'plus', { months: 6 });
  const left = async (id) => (await s.ads.overview(id)).platforms.flatMap((p) => p.logins).length; const gone = () => s.asked.filter((r) => r.method === 'DELETE').length;
  await s.ads.tidy(); assert.equal(gone(), 0);
  at.now += 15 * DAY; await s.ads.tidy(); assert.equal(gone(), 1); assert.equal(await left(s.maya.id), 0); assert.equal(await left(s.sam.id), 1);
  assert.equal((await s.ads.overview(s.maya.id)).asleep, true); await s.ads.tidy(); assert.equal(gone(), 1);
  await s.ads.connect(s.maya.id, 'Meta'); assert.equal((await s.ads.overview(s.maya.id)).asleep, false);
  const small = setUp(t, { plan: 'plus', more: [own(1, 'google'), own(2, 'tiktok')], logins: ['metaads', 'googleads', 'tiktokads'] }); small.store.startAds(small.maya.id, 'p0', 50);
  await small.ads.overview(small.maya.id); await small.ads.tidy(); assert.equal(small.asked.filter((r) => r.method === 'DELETE').length, 0);
  small.store.setPlan(small.maya.id, 'free'); await small.ads.tidy();
  assert.deepEqual((await small.ads.overview(small.maya.id)).platforms.flatMap((p) => p.logins).map((l) => l.id), ['login-metaads-p0']);
});
