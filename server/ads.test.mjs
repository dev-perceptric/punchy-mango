import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { costAfter, createAds, daily, dailyTotal, linksIn } from './ads.mjs';
import { createApp } from './app.mjs';
import { checkLink, isPublic } from './links.mjs';
import { openStore } from './store.mjs';
import { createZernio, ZernioError } from './zernio.mjs';

// What Zernio turns down when an ad is made, from its docs. Without this the stand-in said yes to requests the real one refuses.
const refusal = (platform, b) => {
  const wrong = (field) => ({ error: { code: 'invalid_field_value', message: `${platform}: ${field}` } }); const p = b.promotedObject; const own = b.platformSpecificData; const heads = 1 + (b.additionalHeadlines?.length ?? 0); const texts = 1 + (b.additionalDescriptions?.length ?? 0);
  const never = { facebook: ['smartPlus', 'keywords', 'identityId'], google: ['headlines', 'descriptions', 'promotedObject'], microsoft: ['headlines', 'descriptions', 'campaignType', 'interests', 'ageMin', 'ageMax'], tiktok: ['video'], amazon: ['headline', 'body', 'linkUrl', 'imageUrl', 'countries', 'interests', 'callToAction'], apple: ['callToAction', 'headline', 'linkUrl'], reddit: ['ageMin', 'ageMax'], snapchat: [], linkedin: [], pinterest: [] }[platform];
  const extra = never.find((f) => f in b); if (extra) return wrong(extra);
  if (!['amazon', 'apple', 'tiktok'].includes(platform) && !b.headline) return wrong('headline'); if (['google', 'microsoft'].includes(platform) && (b.headline.length > 30 || !b.body || heads < 3 || heads > 15 || texts < 2 || texts > 4)) return wrong('additionalHeadlines');
  if (b.adSetId) return ['budgetAmount', 'countries', 'promotedObject', 'interests'].some((f) => f in b) ? wrong('adSetId') : null;
  const goals = { google: ['traffic', 'awareness', 'engagement'], microsoft: ['traffic'], amazon: ['conversions'], apple: ['app_promotion'], pinterest: ['traffic', 'awareness', 'engagement', 'video_views'] }[platform]; if (goals && !goals.includes(b.goal)) return wrong('goal');
  if (['conversions', 'lead_conversion'].includes(b.goal) && ['facebook', 'tiktok', 'reddit', 'snapchat'].includes(platform) && !p?.customEventType) return wrong('promotedObject.customEventType'); if (p && ['facebook', 'tiktok'].includes(platform) && !p.pixelId) return wrong('promotedObject.pixelId');
  if (platform === 'facebook' && p && (b.goal === 'conversions') === (p.customEventType === 'LEAD')) return wrong('promotedObject.customEventType'); if (platform === 'facebook' && !b.callToAction) return wrong('callToAction');
  if (b.goal === 'lead_generation' && ['facebook', 'linkedin'].includes(platform) && !b.leadGenFormId) return wrong('leadGenFormId'); if (platform === 'tiktok' && (!b.imageUrl || (b.smartPlus && b.leadGenFormId && b.callToAction))) return wrong('callToAction');
  if (platform === 'amazon' && (!own?.adProduct || Boolean(own.asins) === Boolean(own.skus) || !own.defaultBid || (own.targetingType === 'MANUAL' && !b.keywords))) return wrong('platformSpecificData'); if (platform === 'apple' && (!own?.appId || !own.defaultBid)) return wrong('platformSpecificData.appId');
  return null;
};

// A stand-in for Zernio with two customers' ad accounts in it. `sent` is what reached an ad platform.
const setUp = (t, { confirm, ad = {}, plan = 'pro', more = [], logins: signedIn = ['metaads'], at = {}, tags = [{ id: 'px1', name: 'Shop tag', status: 'active' }], leads = {}, runs = {}, synced = () => undefined, aged = () => ({}), sets = {}, see = null, hides = () => false, job = 'running', moreAds = {}, alerts = {}, down = () => false, diff = () => undefined, seen = () => null, edit = () => null, daysRefused = null, onlyFrom = 0, check = async (l) => (l.includes('gone') ? { ok: false, why: 'the page answers 404' } : { ok: true }) } = {}) => {
  const asked = []; const sent = []; const held = new Map(); const profiles = []; let n = 0;
  const homes = [{ id: 'home1', platform: 'facebook', platformAdAccountId: 'act_1', name: 'Hot sauce', currency: 'USD', owner: 0 }, { id: 'home2', platform: 'facebook', platformAdAccountId: 'act_2', name: 'Not yours', currency: 'USD', owner: 1 }, ...more];
  const blind = new Set(); const signs = new Map(); const signsOf = (profile) => { if (!signs.has(profile)) signs.set(profile, signedIn.map((platform) => ({ id: `login-${platform}-${profile}`, platform, username: 'sunny', status: 'connected', needsReconnection: false }))); return signs.get(profile); };
  const mainCampaigns = {
    c1: { id: 'c1', name: 'Taco night', platform: 'facebook', platformCampaignId: '101', platformAdAccountId: 'act_1', status: 'active', budget: { amount: 30, type: 'daily' } },
    c2: { id: 'c2', name: 'Summer', platform: 'facebook', platformCampaignId: '102', platformAdAccountId: 'act_1', status: 'paused', budget: { amount: 15, type: 'daily' } },
    c3: { id: 'c3', name: 'Gifts', platform: 'facebook', platformCampaignId: '103', platformAdAccountId: 'act_1', status: 'paused', budget: { amount: 12, type: 'daily' } },
    x1: { id: 'x1', name: 'Theirs', platform: 'facebook', platformCampaignId: '901', platformAdAccountId: 'act_2', status: 'active', budget: { amount: 5, type: 'daily' } },
    ...runs,
  };
  // `see` gives what Zernio's list shows when it's behind the platform.
  const shows = () => see?.() ?? { campaigns: mainCampaigns, sets };
  const ads = { a1: { id: 'a1', name: 'Old banner', platform: 'facebook', platformAdAccountId: 'act_1', platformCampaignId: '102', status: 'paused', details: { creative: { linkUrl: 'https://shop.example/gone' } }, ...ad }, ...moreAds };
  const answer = (body, status = 200, headers = {}) => new Response(status === 204 ? null : JSON.stringify(body), { status, headers });
  const fetchImpl = async (address, init = {}) => {
    const url = new URL(address); const path = url.pathname.replace('/v2', ''); const body = init.body && typeof init.body === 'string' ? JSON.parse(init.body) : init.body; const q = Object.fromEntries(url.searchParams);
    asked.push({ method: init.method, path, q, body, headers: init.headers });
    // As Zernio does it: `limit` rows a page, and the next page by its cursor.
    const paged = (rows, usual, meta) => { const from = Number(q.cursor ?? 0); const to = from + Number(q.limit ?? usual); const more = to < rows.length; return answer({ data: rows.slice(from, to), pagination: { nextCursor: more ? String(to) : null, hasMore: more }, ...(meta ? { meta } : {}) }); };
    const list = (data) => answer({ data, pagination: { nextCursor: null, hasMore: false } });
    if (url.host === 'up.example') return answer({});
    if (down(path)) return answer({ error: { code: 'platform_unavailable', message: 'secret details' } }, 503);
    if (path.endsWith('/alerts')) return 'limit' in q ? answer({ error: { code: 'unknown_field', message: 'limit' } }, 400) : paged(alerts[path.split('/')[2]] ?? [], 50);
    if (/^\/ad-accounts\/[^/]+\/ads$/.test(path) && init.method === 'GET') return paged(Object.values(ads).filter((a) => a.platformAdAccountId === homes.find((h) => h.id === path.split('/')[2]).platformAdAccountId && (q.status !== 'active' || a.status === 'active')), 50);
    if (path === '/profiles' && init.method === 'GET') return list(profiles.filter((p) => p.externalId === q.externalId));
    if (path === '/profiles') { profiles.push({ id: `p${profiles.length}`, ...body }); return answer(profiles.at(-1), 201); }
    if (path === '/connections') return answer({ id: 'k', authUrl: 'https://login.example' }, 201);
    if (path === '/accounts') return list(signsOf(q.profileId));
    if (path.startsWith('/accounts/') && init.method === 'DELETE') { const id = path.split('/')[2]; for (const [k, v] of signs) signs.set(k, v.filter((l) => l.id !== id)); return answer(null, 204); }
    if (path === '/ad-accounts') return list(homes.filter((h) => `p${h.owner}` === q.profileId && signsOf(q.profileId).some((l) => l.platform === (h.platform === 'facebook' ? 'metaads' : `${h.platform}ads`) && (!q.connectionId || (q.connectionId === l.id && !blind.has(l.id))))));
    if (path.endsWith('/campaigns')) {
      // What Zernio says to a request with the days in it, from this page on. 0 is no answer at all.
      if (daysRefused !== null && q.granularity && Number(q.cursor ?? 0) >= onlyFrom) { if (daysRefused === 0) return new Promise((_, fail) => { const awake = setInterval(() => {}, 1000); init.signal.addEventListener('abort', () => { clearInterval(awake); fail(new Error('no answer')); }); }); return answer({ error: { code: 'no_days', message: 'granularity', details: { scope: 'minute' } } }, daysRefused, { 'Retry-After': '99' }); }
      const rows = Object.values(shows().campaigns).filter((c) => c.platformAdAccountId === homes.find((h) => path.includes(h.id)).platformAdAccountId && (!q.status || (q.status === 'not_deleted' ? c.status !== 'cancelled' : c.status === q.status)) && !hides(c.id) && (!q.campaignId || q.campaignId.split(',').includes(c.platformCampaignId))).map((c) => ({ ...c, campaignName: c.name, metrics: { spend: 20, conversions: 2, clicks: 9 }, ...runs[c.id] }));
      const syncedAt = synced(path.split('/')[2]); return paged(rows, 50, syncedAt === undefined ? null : { syncedAt, ...aged(path.split('/')[2]) });
    }
    // `hides` says what's missing from the lists, though it has a page of its own.
    if (path.endsWith('/ad-sets')) return paged(Object.values(shows().sets).filter((x) => !hides(x.id) && x.platformAdAccountId === homes.find((h) => path.includes(h.id)).platformAdAccountId && (!q.status || (q.status === 'not_deleted' ? x.status !== 'cancelled' : x.status === q.status)) && (!q.campaignId || q.campaignId === x.platformCampaignId) && (!q.adSetId || q.adSetId.split(',').includes(x.platformAdSetId))), 50);
    if (path.startsWith('/jobs/')) return answer({ id: 'j1', status: job });
    if (path.endsWith('/targeting/search')) return answer({ results: q.q === 'tacos' ? [{ id: '6003', name: 'Tacos (food)', type: 'interest' }] : [] });
    if (path === '/tracking/tags') return list(tags);
    if (path === '/leads') return list(q.accountId.startsWith('login-') && leads[q.formId] ? leads[q.formId] : []);
    if (path.startsWith('/profiles/') && init.method === 'PATCH') return answer({ id: path.split('/')[2], ...body });
    if (path.endsWith('/lead-forms') && init.method === 'GET') return list(Object.keys(leads).map((id) => ({ id, name: `Form ${id}`, status: 'ACTIVE' })));
    if (path.endsWith('/ads') || path.endsWith('/ads/validations')) { const said = refusal(homes.find((h) => path.includes(`/${h.id}/`)).platform, body ?? {}); if (init.method === 'POST' && said) return answer(said, 400); if (path.endsWith('/validations')) return answer({ nodes: [] }); }
    if (path === '/media/uploads') return answer({ id: 'u1', uploadUrl: 'https://up.example/x' }, 201);
    if (path.endsWith('/complete')) return answer({ url: 'https://media.example/ad.png' });
    const change = /^\/ads\/changes\/(\w+)(\/confirm)?$/.exec(path);
    if (change?.[2]) { const c = held.get(change[1]); if (confirm) { const said = confirm(c); if (said) return answer(...said); } sent.push(c); if (c.path.startsWith('/campaigns/')) { const row = mainCampaigns[c.path.split('/')[2]] ?? {}; if (c.body.status) row.status = c.body.status; } return answer({ id: change[1], status: 'confirmed', job: null }); }
    if (change && init.method === 'GET') { const said = seen(change[1]); return said ? answer({ id: change[1], status: 'staged', stale: true, ...said }) : answer({ error: { code: 'platform_unavailable', message: 'x' } }, 503); }
    // `edit` is what Zernio reads on the platform when a held change gets its body again.
    if (change && init.method === 'PATCH') { const said = edit(change[1]); held.get(change[1]).body = body.body; if (said === 'not json') return new Response('<html>'); return said ? answer({ id: change[1], status: 'staged', stale: false, ...said }) : answer({ error: { code: 'platform_unavailable', message: 'x' } }, 503); }
    if (change && init.method === 'DELETE') return answer(null, 204);
    if (q.stage === 'true') { const id = `ch${++n}`; held.set(id, { path, body }); return answer({ id, status: 'staged', diff: diff({ path, body }) }, 202); }
    // A campaign or an ad set also goes by the platform's own id.
    const [, kind, key] = path.split('/'); const find = (rows, own) => rows[key] ?? Object.values(rows).find((x) => x[own] === key);
    const row = kind === 'campaigns' ? find(shows().campaigns, 'platformCampaignId') : kind === 'ad-sets' ? find(shows().sets, 'platformAdSetId') : kind === 'ads' ? ads[key] : null;
    return row ? answer(row) : answer({ error: { code: 'not_found', message: 'Not found.' } }, 404);
  };
  const file = join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db'); const store = openStore(file, { now: () => at.now ?? Date.now() }); const db = new DatabaseSync(file); t.after(() => { db.close(); store.close(); });
  const maya = store.addAccount('Maya'); const sam = store.addAccount('Sam'); for (const { id } of [maya, sam]) store.setPlan(id, plan);
  const service = createAds({ store, zernio: createZernio('sk_secret', fetchImpl), publicUrl: 'https://p.example', pollMs: 1, jobMs: 0, againMs: 0, daysMs: 20, now: () => at.now ?? Date.now(), fileFor: async (_a, id) => (id === 'pic' ? { name: 'ad.png', type: 'image/png', bytes: Buffer.from('x') } : null), check });
  return { asked, sent, store, db, logins: signsOf, campaigns: mainCampaigns, blind, signIn: (profile, platform, id = `login-${platform}-${profile}`) => signsOf(profile).push({ id, platform, username: 'sunny', status: 'connected', needsReconnection: false }), ads: service, maya, sam, both: async () => { await service.connect(maya.id, 'Meta'); await service.connect(sam.id, 'metaads'); } };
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
  const held = await s.ads.launch(s.maya.id, { ad_account: 'home1', name: 'Mango', headline: 'Hot sauce', daily_budget: 20, link: 'https://shop.example', picture: 'pic', status: 'ACTIVE', interests: ['tacos'], age_from: 21 });
  const body = s.asked.find((r) => r.q.stage && r.method === 'POST').body;
  assert.equal(body.status, 'PAUSED'); assert.equal(body.imageUrl, 'https://media.example/ad.png'); assert.equal(body.budgetAmount, 20); assert.match(held.text, /paused, at \$20\.00 a day in US, for people into Tacos \(food\), ages 21 to 65/); assert.deepEqual(body.interests, [{ id: '6003', name: 'Tacos (food)' }]); assert.equal(body.ageMin, 21);
  await assert.rejects(s.ads.launch(s.maya.id, { ad_account: 'home1', name: 'x', daily_budget: 5, interests: ['zzz'] }), /no interest called/); await assert.rejects(s.ads.launch(s.maya.id, { ad_account: 'home1', name: 'x', daily_budget: 5, age_from: 13 }), /18 to 65/);
  await assert.rejects(s.ads.launch(s.maya.id, { ad_account: 'home1', name: 'x', daily_budget: 5, picture: 'nope' }), /isn’t here/);
});

test('every platform gets the campaign it asks for', async (t) => {
  const kinds = ['google', 'microsoft', 'tiktok', 'linkedin', 'pinterest', 'snapchat', 'reddit', 'amazon', 'apple'];
  const s = setUp(t, { logins: ['metaads', ...kinds.map((k) => `${k}ads`)], more: kinds.map((k) => ({ id: k, platform: k, platformAdAccountId: `${k}-1`, name: k, currency: 'USD', owner: 0 })), plan: 'agency', tags: [{ id: 'px1', name: 'Shop tag', status: 'active', events: [{ name: 'Payment', optimizationEvent: 'SHOPPING', custom: false }] }] });
  await s.ads.connect(s.maya.id, 'Meta'); const words = { headline: 'Hot sauce', body: 'Try it', link: 'https://shop.example' }; const search = { headlines: ['Hot sauce', 'Mango sauce', 'Made today'], descriptions: ['Try it', 'Or don’t'], keywords: ['hot sauce', '[mango sauce]'], link: 'https://shop.example' }; const picture = 'pic'; const video = 'https://m.example/a.mp4';
  const make = async (ad_account, asked) => { const held = await s.ads.launch(s.maya.id, { ad_account, name: 'Mango', daily_budget: 20, ...asked }); const { body } = s.asked.findLast((r) => r.q.stage); assert.equal(body.status, 'PAUSED'); return { ...body, text: held.text }; };
  const sales = await make('home1', { ...words, picture, goal: 'conversions' }); assert.deepEqual([sales.goal, sales.promotedObject], ['conversions', { pixelId: 'px1', customEventType: 'PURCHASE' }]); assert.match(sales.text, /Goal: sales, counting “purchase” with the tag “Shop tag”/);
  assert.equal((await make('home1', { ...words, picture, goal: 'lead_generation' })).goal, 'lead_conversion'); const form = await make('home1', { ...words, picture, goal: 'lead_generation', form: '77' }); assert.deepEqual([form.goal, form.leadGenFormId, form.linkUrl], ['lead_generation', '77', undefined]);
  const google = await make('google', { ...search, goal: 'conversions' }); assert.deepEqual([google.goal, google.headline, google.additionalHeadlines, google.keywords[1]], ['engagement', 'Hot sauce', ['Mango sauce', 'Made today'], { text: 'mango sauce', matchType: 'exact' }]);
  assert.equal((await make('microsoft', search)).keywords[1].matchType, 'EXACT'); assert.equal((await make('linkedin', { ...words, picture, goal: 'lead_generation', form: '5' })).leadGenFormId, '5');
  const tiktok = await make('tiktok', { ...words, video, goal: 'conversions' }); assert.deepEqual([tiktok.smartPlus, tiktok.imageUrl, tiktok.promotedObject.customEventType], [true, video, 'SHOPPING']); await assert.rejects(make('tiktok', { ...words, video, goal: 'conversions', event: 'sign_up' }), /doesn’t count that yet. It counts: Payment/);
  await make('pinterest', { ...words, picture }); await make('reddit', { ...words, picture, goal: 'conversions' }); await make('snapchat', { ...words, picture, goal: 'conversions', event: 'sign_up', profile: 'pp' });
  assert.deepEqual((await make('amazon', { skus: ['SAUCE-1'], max_bid: 0.8 })).platformSpecificData, { adProduct: 'SPONSORED_PRODUCTS', skus: ['SAUCE-1'], targetingType: 'AUTO', defaultBid: 0.8 }); assert.equal((await make('apple', { app: 'https://apps.apple.com/us/app/sauce/id123456789', max_bid: 1 })).platformSpecificData.appId, '123456789');
  const before = s.asked.filter((r) => r.q.stage).length;
  for (const [home, asked, says] of [['google', { ...search, headlines: ['One'] }, /3 to 15 headlines/], ['google', { ...search, headlines: ['A headline that is far too long to fit', 'B', 'C'] }, /up to 30 letters/], ['microsoft', { ...search, goal: 'conversions' }, /can go for visits/], ['pinterest', { ...words, picture, goal: 'conversions' }, /can go for visits/], ['linkedin', { ...words, picture, goal: 'lead_generation' }, /collects leads with a form/], ['tiktok', words, /needs a video/], ['amazon', { max_bid: 1 }, /needs the products/], ['amazon', { skus: ['a'] }, /max_bid/], ['apple', { max_bid: 1 }, /needs the app/], ['home1', { ...words, picture, goal: 'lead_generation', form: '7', button: 'SHOP_NOW' }, /no “SHOP_NOW” button/], ['reddit', { ...words, picture, age_from: 21 }, /by age/], ['home1', { ...words, picture, special_category: 'housing', age_from: 21 }, /by age/], ['home1', { headline: 'x', picture }, /needs the page/]]) await assert.rejects(make(home, asked), says);
  assert.equal(s.asked.filter((r) => r.q.stage).length, before); assert.equal(s.sent.length, 0);
});

test('a sales campaign needs a tracking tag, and asks which when there are several', async (t) => {
  const asked = { ad_account: 'home1', name: 'x', daily_budget: 5, headline: 'Hi', link: 'https://shop.example', picture: 'pic', goal: 'conversions' };
  const none = setUp(t, { tags: [] }); await none.both(); await assert.rejects(none.ads.launch(none.maya.id, asked), /no tracking tag/);
  const two = setUp(t, { tags: [{ id: 'px1', name: 'Shop' }, { id: 'px2', name: 'Blog' }] }); await two.both(); await assert.rejects(two.ads.launch(two.maya.id, asked), /more than one tracking tag.*Shop \(px1\), Blog \(px2\)/); assert.match((await two.ads.launch(two.maya.id, { ...asked, pixel: 'px2' })).text, /with the tag “Blog”/);
});

test('lead forms are made after a yes, and who signed up is read but never kept', async (t) => {
  const s = setUp(t, { leads: { 77: [{ createdTime: '2026-12-28T10:00:00Z', formId: '77', formName: null, fields: { full_name: 'Robin Pepper', email: 'robin@example.com' } }] } }); await s.both();
  const held = await s.ads.newForm(s.maya.id, { ad_account: 'home1', name: 'Quote', questions: [{ question: 'Email' }, { question: 'How spicy?', choices: ['Mild', 'Hot'] }], privacy_link: 'https://shop.example/privacy' });
  const { path, body } = s.asked.findLast((r) => r.q.stage); assert.equal(path, '/accounts/login-metaads-p0/lead-forms'); assert.deepEqual(body.questions, [{ type: 'EMAIL' }, { type: 'CUSTOM', key: 'q2', label: 'How spicy?', options: [{ key: 'a1', value: 'Mild' }, { key: 'a2', value: 'Hot' }] }]); assert.equal(s.sent.length, 0);
  assert.equal((await s.ads.approve(s.maya.id, held.id))[0].status, 'done'); assert.equal(s.sent.length, 1);
  await assert.rejects(s.ads.newForm(s.maya.id, { ad_account: 'home1', name: 'x', questions: ['Email'] }), /privacy policy/); await assert.rejects(s.ads.forms(s.maya.id, { ad_account: 'home2' }), /No connected ad account/); await assert.rejects(s.ads.leads(s.maya.id, { ad_account: 'home1', form: '99' }), /No lead form of yours/);
  const seen = await s.ads.leads(s.maya.id, { ad_account: 'home1' }); assert.equal(seen.leads[0].answers.email, 'robin@example.com');
  assert.deepEqual(s.asked.find((r) => r.method === 'PATCH' && r.path === '/profiles/p0').body, { contentRetention: 'none' }); assert.ok(!JSON.stringify(s.store.changes(s.maya.id)).includes('Robin'));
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
  const s = setUp(t, { leads: { 77: [{ createdTime: '2026-12-28T10:00:00Z', fields: { email: 'robin@example.com' } }] } }); await s.both();
  const app = createApp({ ads: s.ads, store: s.store, studio: { models: () => [] }, site: join(import.meta.dirname, '..'), folder: tmpdir(), publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close());
  const ask = (path, body) => fetch(`http://127.0.0.1:${app.address().port}${path}`, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${s.maya.key}` }, body: body && JSON.stringify(body) });
  const tell = async (name, args) => (await (await ask('/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })).json()).result;
  const { tools } = (await (await ask('/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/list' })).json()).result;
  assert.equal(tools.length, 22); assert.ok(!tools.some((x) => /limit/.test(x.name))); assert.equal(tools.find((x) => x.name === 'approve_changes').annotations.destructiveHint, true);
  assert.match((await tell('ad_accounts')).content[0].text, /home1: Meta, Hot sauce, in USD/); assert.match((await tell('ad_results', { ad_account: 'home1' })).content[0].text, /Taco night, active, spent \$20\.00, 2 results at \$10\.00 each/);
  const said = (await tell('suggest_changes', { changes: [{ action: 'pause', type: 'campaign', id: 'c1' }] })).content[0].text; assert.match(said, /nothing is sent yet/); assert.equal(s.sent.length, 0);
  assert.match((await tell('approve_changes', { ids: [/ch\d+/.exec(said)[0]] })).content[0].text, /\(done\)/); assert.equal(s.sent.length, 1);
  assert.equal((await tell('suggest_changes', { changes: [{ action: 'pause', type: 'campaign', id: 'x1' }] })).isError, true);
  assert.match((await tell('lead_forms', { ad_account: 'home1' })).content[0].text, /form 77: Form 77, active/); assert.match((await tell('leads', { ad_account: 'home1' })).content[0].text, /1 sign-up from 1 lead form\n2026-12-28 10:00, Form 77: email: robin@example.com/);
  // A key may be in an AI app, so what a person has to do themselves takes a sign-in.
  for (const path of ['ads/limit', 'ads/use', 'ads/approve', 'billing/start', 'billing/credit', 'billing/change', 'billing/manage', 'connect/answer']) assert.equal((await ask(`/api/${path}`, { amount: 90, ids: [] })).status, 403, path);
  s.db.prepare(`update accounts set email = 'maya@shop.example' where id = ?`).run(s.maya.id); s.store.signIn('maya@shop.example', 'web', Date.now() + 60_000);
  const limit = (amount) => fetch(`http://127.0.0.1:${app.address().port}/api/ads/limit`, { method: 'POST', headers: { Cookie: 'pm_session=web', Origin: 'https://p.example' }, body: JSON.stringify({ amount }) });
  assert.equal((await (await limit(80)).json()).dailyLimit, 80); assert.equal((await limit(-1)).status, 400);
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

const running = (id, link, home = 'act_1') => ({ id, name: `Ad ${id}`, platform: 'facebook', platformAdAccountId: home, status: 'active', details: { creative: { linkUrl: link } } });
const TIKTOK = { id: 'tt', platform: 'tiktok', platformAdAccountId: 'act_tt', name: 'Sauce clips', currency: 'USD', owner: 0 };
const run = (id, home, spend, conversions, more = {}) => ({ id, name: id, platform: 'facebook', platformCampaignId: id, platformAdAccountId: home, status: 'active', metrics: { spend, conversions }, ...more });
const campaignAsks = (s) => s.asked.filter((r) => r.path.endsWith('/campaigns'));
// Our server with these ads in it. `as` asks it with somebody's key.
const online = async (t, s) => {
  const app = createApp({ ads: s.ads, store: s.store, studio: { models: () => [] }, site: join(import.meta.dirname, '..'), folder: tmpdir(), publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close());
  return (path, { as, body } = {}) => fetch(`http://127.0.0.1:${app.address().port}${path}`, { redirect: 'manual', method: body ? 'POST' : 'GET', headers: as ? { Authorization: `Bearer ${as}` } : {}, body: body && JSON.stringify(body) });
};
const holdOne = (s, id, status, { adAccount = 'home1', account = s.maya.id } = {}) => { s.store.addChange({ id, account, adAccount, text: id, plan: { costs: true, on: {}, budget: { 'c:101': 45 } } }); if (status) s.store.endChange(id, status); };

test('looking in the background uses no task and holds no place', async (t) => {
  const s = setUp(t, { plan: 'free', more: [own(1)], alerts: { home1: [{ title: 'Ad turned down', message: 'Too spicy', entity: { id: '9', name: 'Banner' } }, { title: 'Card declined', message: 'Pay', entity: { name: 'Billing' } }] } }); s.store.startAds(s.maya.id, 'p0', 50);
  assert.deepEqual(await s.ads.look(s.maya.id).then((all) => all.map((l) => [l.home.id, l.problems])), [['home1', [{ key: 'alert:Ad turned down:9', title: 'Ad turned down', text: 'Too spicy' }, { key: 'alert:Card declined:Billing', title: 'Card declined', text: 'Pay' }]]]);
  assert.equal(s.store.planOf(s.maya.id).tasksUsed, 0); assert.ok(s.store.picks(s.maya.id).length > 0); assert.ok(s.store.picks(s.maya.id).every((p) => p.workedAt === null));
  assert.deepEqual(await s.ads.look(s.sam.id), []);
});

test('what a platform says is a problem stays plain and short, and comes once', async (t) => {
  const long = { title: 'a'.repeat(400), message: 'b'.repeat(4000) };
  const s = setUp(t, { alerts: { home1: [long, long, { title: null, message: { html: 'x' } }] } }); s.store.startAds(s.maya.id, 'p0', 50);
  const [{ problems }] = await s.ads.look(s.maya.id);
  assert.deepEqual(problems.map((p) => [p.title.length, p.text.length]), [[120, 500], [18, 0]]); assert.ok(problems.every((p) => typeof p.title === 'string' && typeof p.text === 'string'));
});

test('E62, E63: a link is only broken after two tries', async (t) => {
  const says = { 'https://a.example/blip': [false, true], 'https://a.example/broken': [false, false], 'https://a.example/shy': [null, null], 'https://a.example/fine': [true, true], 'https://a.example/unsure': [false, null] }; const tries = {};
  const check = async (link) => { tries[link] = (tries[link] ?? 0) + 1; return { ok: says[link][tries[link] - 1], why: 'the page answers 404' }; };
  const s = setUp(t, { check, moreAds: Object.fromEntries(Object.keys(says).map((link, i) => [`l${i}`, running(`l${i}`, link)])) }); s.store.startAds(s.maya.id, 'p0', 50);
  const [{ problems, unchecked }] = await s.ads.look(s.maya.id);
  assert.deepEqual(unchecked, ['link:https://a.example/shy', 'link:https://a.example/unsure']);
  assert.deepEqual(problems.map((p) => [p.key, p.title]), [['link:https://a.example/broken', 'Broken link']]); assert.match(problems[0].text, /the page answers 404.*Ad l1/);
  assert.deepEqual(Object.values(tries), [2, 2, 1, 1, 2]);
});

test('a look knows when nothing runs any more, and only says so when it’s sure', async (t) => {
  t.mock.method(console, 'error', () => {}); const WARN = [{ title: 'Card declined', message: 'Pay', entity: { name: 'Billing' } }]; const LINK = 'link:https://shop.example/gone'; const PAID = 'alert:Card declined:Billing';
  const look = async ({ status = 'paused', c1 = {}, ads = {}, read = -DAY, login = {}, passed = DAY, prepare = () => {}, ...more } = {}) => {
    const at = { now: Date.now() }; const s = setUp(t, { at, runs: { c1: run('c1', 'act_1', 0, 0, { status, ...c1 }) }, moreAds: ads, alerts: { home1: WARN }, synced: () => (typeof read === 'number' ? new Date(at.now + read).toISOString() : read), ...more }); s.store.startAds(s.maya.id, 'p0', 50);
    await s.ads.overview(s.maya.id); at.now += passed; Object.assign(s.logins('p0')[0], login); prepare(s); const [l] = await s.ads.look(s.maya.id); return [l.idle, l.problems.map((p) => p.key), l.unchecked];
  };
  const sure = [true, [PAID], []]; const unsure = [false, [PAID], []]; const broken = running('r1', 'https://shop.example/gone');
  // The platform's own problem stays, also when nothing runs. An old date is fine then, because Zernio only reads running ads often.
  assert.deepEqual(await look(), sure); assert.deepEqual(await look({ read: -30 * DAY }), sure); assert.deepEqual(await look({ status: 'rejected' }), sure); assert.deepEqual(await look({ status: 'active', c1: { adCount: 0 } }), sure);
  // A campaign that was switched off can still have ads that are on.
  assert.deepEqual(await look({ ads: { r1: broken } }), sure); assert.deepEqual(await look({ ads: { r1: broken }, check: async () => ({ ok: null }) }), sure);
  assert.deepEqual(await look({ status: 'active', ads: { r1: broken } }), [false, [PAID, LINK], []]); assert.deepEqual(await look({ status: 'active', ads: { r1: broken }, check: async () => ({ ok: null }) }), [false, [PAID], [LINK]]);
  for (const c1 of [{ status: 'active' }, { status: 'pending_review' }, { status: 'something new' }, { reviewStatus: 'in_review' }]) assert.deepEqual(await look({ c1 }), unsure);
  // Never read, a stored copy, nothing in it, a login that ended or is new, and no answer.
  for (const more of [{ read: null }, { read: undefined, synced: () => undefined }, { aged: () => ({ stale: true, staleSince: null }) }, { see: () => ({ campaigns: {}, sets: {} }) }, { login: { status: 'disconnected' } }, { login: { createdAt: new Date(Date.now() + DAY - HOUR).toISOString() } }, { passed: HOUR }, { down: (path) => path.endsWith('/campaigns') }]) assert.deepEqual(await look(more), unsure, JSON.stringify(more));
  // With no ads there's never a date of a reading, so an empty list counts when the login is known to be there for longer.
  const long = { createdAt: new Date(Date.now() - DAY).toISOString() }; const empty = { see: () => ({ campaigns: {}, sets: {} }), read: null, login: long }; assert.deepEqual(await look(empty), sure);
  for (const more of [{ login: {} }, { login: { createdAt: 'soon' } }, { login: { ...long, status: 'disconnected' } }, { login: { createdAt: new Date(Date.now() + DAY - HOUR).toISOString() } }, { passed: HOUR }, { aged: () => ({ stale: true, staleSince: null }) }, { synced: () => undefined }, { down: (path) => path.endsWith('/campaigns') }]) assert.deepEqual(await look({ ...empty, ...more }), unsure, JSON.stringify(more));
  // Ads that are on can't be in an empty ad account, whatever the list of campaigns says.
  assert.deepEqual(await look({ ...empty, ads: { r1: broken } }), [false, [PAID, LINK], []]);
  const capped = Object.fromEntries(Array.from({ length: 501 }, (_, i) => [`r${i}`, running(`r${i}`, 'https://shop.example/')])); assert.equal((await look({ ads: capped }))[0], false);
});

test('a platform that’s down gives null, not an empty list', async (t) => {
  const logged = t.mock.method(console, 'error', () => {});
  const s = setUp(t, { more: [TIKTOK], logins: ['metaads', 'tiktokads'], down: (path) => path === '/ad-accounts/tt/alerts' }); s.store.startAds(s.maya.id, 'p0', 50);
  assert.deepEqual((await s.ads.look(s.maya.id)).map((l) => [l.home.id, l.problems]), [['home1', []], ['tt', null]]); assert.deepEqual(logged.mock.calls.map((c) => c.arguments), [['Couldn’t look at one ad account:', 'platform_unavailable']]);
});

test('E20, E23, E24: today adds up each currency by itself, and asks again only after 15 minutes', async (t) => {
  const at = { now: Date.parse('2027-01-01T02:00:00Z') };
  const s = setUp(t, { at, more: [own(1), { ...own(2), currency: 'EUR' }, own(3)], runs: { m3: run('m3', 'act_more3', 0, 0), m1: run('m1', 'act_more1', 1.1, 1), m2: run('m2', 'act_more2', 7, 0) } }); s.store.startAds(s.maya.id, 'p0', 50);
  const first = await s.ads.today(s.maya.id);
  assert.deepEqual(first, { days: 7, totals: [{ currency: 'USD', spend: 61.1, results: 7 }, { currency: 'EUR', spend: 7, results: 0 }], missing: [], waiting: 0, checkedAt: at.now });
  const asks = campaignAsks(s); assert.equal(asks.length, 4); assert.ok(asks.every((r) => r.q.fromDate === '2026-12-26' && r.q.toDate === '2027-01-01' && r.q.include === undefined));
  // What's waiting is always as it is now. Only the platforms' numbers are kept.
  const before = s.asked.length; holdOne(s, 'w1'); at.now += 14 * 60_000;
  assert.deepEqual(await s.ads.today(s.maya.id), { ...first, waiting: 1 }); assert.equal(s.asked.length, before);
  at.now += 60_000; assert.equal((await s.ads.today(s.maya.id)).checkedAt, at.now); assert.equal(campaignAsks(s).length, 8);
  assert.equal(s.store.planOf(s.maya.id).tasksUsed, 0); assert.ok(s.store.picks(s.maya.id).every((p) => p.workedAt === null));
});

test('today says what was spent each day, from the same requests, and only when the days add up to the total', async (t) => {
  const each = (...spends) => spends.map(([day, spend]) => ({ date: `2026-12-${day}`, spend })); const euro = { ...own(1), id: 'e1', platformAdAccountId: 'act_e1', currency: 'EUR' };
  const s = setUp(t, { at: { now: Date.parse('2026-12-31T12:00:00Z') }, more: [euro, { ...euro, id: 'g1', platformAdAccountId: 'act_g1', currency: 'GBP' }, { ...euro, id: 'j1', platformAdAccountId: 'act_j1', currency: 'JPY' }], runs: {
    c1: run('c1', 'act_1', 20, 2, { daily: each([25, 5], [27, 15]) }), c2: run('c2', 'act_1', 10.01, 0, { daily: each([27, 3.34], [28, 3.34], [31, 3.34]) }), c3: run('c3', 'act_1', 0, 0, { daily: [] }),
    m1: run('m1', 'act_e1', 30, 1, { daily: each([26, 10]) }), m2: run('m2', 'act_g1', 30, 1), m3: run('m3', 'act_j1', 0, 0, { daily: [] }) } }); s.store.startAds(s.maya.id, 'p0', 50);
  const { totals } = await s.ads.today(s.maya.id); const of = (currency) => totals.find((x) => x.currency === currency);
  assert.deepEqual(of('USD').daily, each([25, 5], [26, 0], [27, 18.34], [28, 3.34], [29, 0], [30, 0], [31, 3.34]));
  // Days that are missing something, or aren't there, would draw a wrong line. Without any spending there's nothing to draw.
  for (const currency of ['EUR', 'GBP', 'JPY']) assert.equal('daily' in of(currency), false, currency);
  const asks = campaignAsks(s); assert.equal(asks.length, 4); assert.ok(asks.every((r) => r.q.granularity === 'day' && r.q.dailyLevel === 'campaign'));
});

for (const status of [0, 400, 422, 500, 503]) test(`when Zernio won’t give the days (${status || 'no answer'}), today still has the totals, after one more request`, async (t) => {
  const s = setUp(t, { daysRefused: status }); s.store.startAds(s.maya.id, 'p0', 50);
  assert.deepEqual((await s.ads.today(s.maya.id)).totals, [{ currency: 'USD', spend: 60, results: 6 }]); assert.deepEqual(campaignAsks(s).map((r) => r.q.granularity), ['day', undefined]);
});

test('once one ad account gets no days, the next ones are read without them, so nobody waits for each group', async (t) => {
  const at = { now: Date.parse('2027-01-01T12:00:00Z') }; const s = setUp(t, { daysRefused: 0, at, more: [1, 2, 3, 4, 5, 6].map((i) => own(i)) }); s.store.startAds(s.maya.id, 'p0', 50);
  assert.equal((await s.ads.today(s.maya.id)).totals[0].spend, 60); const asks = campaignAsks(s).map((r) => r.q.granularity);
  assert.deepEqual([asks.filter((x) => x === 'day').length, asks.length], [5, 12]);
  // The next look tries the days again.
  at.now += 20 * 60_000; await s.ads.today(s.maya.id); assert.equal(campaignAsks(s)[12].q.granularity, 'day'); assert.equal(campaignAsks(s).length, 24);
});

test('without the days it isn’t asked again when Zernio is busy, keeps us out, or is down for those too', async (t) => {
  for (const status of [401, 403, 429]) { const s = setUp(t, { daysRefused: status }); s.store.startAds(s.maya.id, 'p0', 50); await assert.rejects(s.ads.today(s.maya.id)); assert.deepEqual(campaignAsks(s).map((r) => r.q.granularity), ['day'], String(status)); }
  const s = setUp(t, { down: (path) => path.endsWith('/campaigns') }); s.store.startAds(s.maya.id, 'p0', 50); await assert.rejects(s.ads.today(s.maya.id)); assert.deepEqual(campaignAsks(s).map((r) => r.q.granularity), ['day', undefined]);
});

test('a later page that fails doesn’t start the whole list over, as that’s more than one request', async (t) => {
  const s = setUp(t, { daysRefused: 503, onlyFrom: 1, runs: Object.fromEntries(Array.from({ length: 170 }, (_, i) => [`m${i}`, run(`m${i}`, 'act_1', 0.1, 1)])) }); s.store.startAds(s.maya.id, 'p0', 50);
  await assert.rejects(s.ads.today(s.maya.id)); assert.deepEqual(campaignAsks(s).map((r) => r.q.granularity), ['day', 'day']);
});

test('today reads every page, and two looks at once share one', async (t) => {
  const s = setUp(t, { more: [own(1)], runs: Object.fromEntries(Array.from({ length: 620 }, (_, i) => [`m${i}`, run(`m${i}`, 'act_more1', 0.1, 1)])) }); s.store.startAds(s.maya.id, 'p0', 50);
  const [a, b] = await Promise.all([s.ads.today(s.maya.id), s.ads.today(s.maya.id)]);
  assert.deepEqual(a, b); assert.deepEqual(a.totals, [{ currency: 'USD', spend: 122, results: 626 }]); assert.equal(campaignAsks(s).length, 8);
});

test('E18, E19: one platform down leaves the others, and all down says so', async (t) => {
  t.mock.method(console, 'error', () => {}); const at = { now: Date.now() };
  let off = (path) => /\/(tt|tt2)\/campaigns/.test(path);
  const s = setUp(t, { at, more: [TIKTOK, { ...TIKTOK, id: 'tt2', platformAdAccountId: 'act_tt2' }], logins: ['metaads', 'tiktokads'], down: (path) => off(path) }); s.store.startAds(s.maya.id, 'p0', 50); s.store.startAds(s.sam.id, 'p1', 50);
  const some = await s.ads.today(s.maya.id); assert.deepEqual(some.missing, ['TikTok']); assert.deepEqual(some.totals, [{ currency: 'USD', spend: 60, results: 6 }]);
  off = (path) => path.endsWith('/campaigns'); await assert.rejects(s.ads.today(s.sam.id), (e) => /didn’t answer/.test(e.problem) && !e.problem.includes('secret'));
  // That's kept for a minute, so opening Today again and again doesn't ask the platforms each time.
  off = () => false; const n = s.asked.length; at.now += 59_000; await assert.rejects(s.ads.today(s.sam.id), /didn’t answer/); assert.equal(s.asked.length, n);
  at.now += 2000; assert.equal((await s.ads.today(s.sam.id)).totals[0].spend, 20);
});

test('alerts and waiting changes still show when no numbers can be read', async (t) => {
  t.mock.method(console, 'error', () => {}); const at = { now: Date.now() }; let off = () => false; let read; const s = setUp(t, { at, more: [TIKTOK], logins: ['metaads', 'tiktokads'], down: (path) => off(path), synced: () => read }); s.store.startAds(s.maya.id, 'p0', 50);
  const ask = await online(t, s); const today = async () => { const r = await ask('/api/today', { as: s.maya.key }); return { status: r.status, body: await r.json() }; }; const LATE = 'The ad platform didn’t answer. Try again in a minute.';
  holdOne(s, 'w1'); s.store.setAlerts(s.maya.id, 'home1', 'Hot sauce', [{ key: 'a', title: 'Ad turned down', text: '' }]);
  const unread = async (problem, missing = ['Meta', 'TikTok']) => { at.now += 61_000; const { status, body } = await today(); assert.equal(status, 200); assert.equal(body.alerts[0].title, 'Ad turned down'); assert.deepEqual({ ...body, alerts: 0 }, { days: 7, totals: [], missing, waiting: 1, alerts: 0, checkedAt: null, watchedAt: null, unchecked: false, problem }); };
  const good = (await today()).body; assert.deepEqual([good.missing.length < 2, 'problem' in good], [true, false]); at.now += HOUR;
  off = (path) => path.endsWith('/campaigns'); await unread(LATE); const n = s.asked.length; at.now += 59_000; assert.equal((await today()).body.problem, LATE); assert.equal(s.asked.length, n, 'it’s kept for a minute');
  off = (path) => path === '/ad-accounts'; await unread(LATE, []);
  off = () => false; read = new Date(at.now - 7 * HOUR).toISOString(); s.campaigns.m1 = run('m1', 'act_tt', 5, 0, { platform: 'tiktok' }); await unread(LATE);
  read = null; await unread('We’re still reading your ads for the first time. Try again in a few minutes.');
  read = undefined; at.now += 61_000; assert.equal('problem' in (await today()).body, false);
});

test('someone whose only login ran out still sees alerts and waiting changes', async (t) => {
  t.mock.method(console, 'error', () => {}); const s = setUp(t); s.store.startAds(s.maya.id, 'p0', 50); const ask = await online(t, s); await s.ads.overview(s.maya.id); s.logins('p0')[0].status = 'disconnected';
  holdOne(s, 'w1'); s.store.setAlerts(s.maya.id, 'home1', 'Hot sauce', [{ key: 'a', title: 'Ad turned down', text: '' }]); const r = await ask('/api/today', { as: s.maya.key }); const body = await r.json();
  assert.deepEqual([r.status, body.problem, body.code, body.totals, body.missing, body.waiting, body.alerts.length], [200, 'That ad account isn’t letting us in. Connect it again.', 'reconnect', [], ['Meta'], 1, 1]);
});

test('Today never shows a raw error, and a bug stays an error', async (t) => {
  t.mock.method(console, 'error', () => {}); let error = new ZernioError(422, 'odd', 'secret details'); const store = openStore(join(mkdtempSync(join(tmpdir(), 'punchy-')), 'p.db')); const { id, key } = store.addAccount('Maya'); store.startAds(id, 'p0', 50);
  const zernio = { waitMs: 1000, as: (_who, work) => work(), later: (work) => work(), all: async (path) => (path === '/ad-accounts' ? [{ id: 'home1', platform: 'facebook', platformAdAccountId: 'act_1', name: 'Hot sauce' }] : []), pages: async () => { throw error; } }; const at = { now: Date.now() };
  const ask = await online(t, { ads: createAds({ store, zernio, publicUrl: 'https://p.example', now: () => at.now }), store }); const today = async () => { at.now += 61_000; const r = await ask('/api/today', { as: key }); return [r.status, (await r.json()).problem]; };
  assert.deepEqual(await today(), [200, 'The ad platform didn’t answer. Try again in a minute.']); error = new ZernioError(401, 'no', 'secret details'); assert.deepEqual(await today(), [200, 'That ad account isn’t letting us in. Connect it again.']);
  error = new TypeError('secret details'); assert.deepEqual(await today(), [500, 'Something broke on our side. Try again.']);
});

test('problems close with the ad accounts they’re in', async (t) => {
  const at = { now: Date.now() }; const s = setUp(t, { plan: 'free', at, more: [own(1, 'google')], logins: ['metaads', 'googleads'] }); s.store.setPlan(s.maya.id, 'plus'); s.store.startAds(s.maya.id, 'p0', 50); await s.ads.overview(s.maya.id);
  const find = (home) => { at.now += DAY; s.store.setAlerts(s.maya.id, home, 'x', [{ key: 'a', title: 'a', text: '' }]); }; const open = () => s.store.alerts(s.maya.id).map((a) => a.adAccount).sort(); find('home1'); find('more1');
  await s.ads.choose(s.maya.id, 'more1', false); assert.deepEqual(open(), ['home1']); await s.ads.choose(s.maya.id, 'more1', true); find('more1');
  await s.ads.disconnect(s.maya.id, 'login-googleads-p0'); assert.deepEqual(open(), ['home1']);
  s.store.setPlan(s.maya.id, 'free'); at.now += 15 * DAY; await s.ads.tidy(); assert.deepEqual(open(), []);
});

test('today’s numbers are asked for again after connecting, disconnecting or choosing', async (t) => {
  const s = setUp(t, { more: [own(1)], logins: ['metaads', 'googleads'], runs: { m1: run('m1', 'act_more1', 5, 0) } }); s.store.startAds(s.maya.id, 'p0', 50);
  const spend = async () => (await s.ads.today(s.maya.id)).totals[0]?.spend; assert.equal(await spend(), 65);
  await s.ads.choose(s.maya.id, 'more1', false); assert.equal(await spend(), 60);
  const asks = () => campaignAsks(s).length; const n = asks(); await s.ads.connect(s.maya.id, 'Google'); await spend(); assert.ok(asks() > n);
  // Numbers still on their way when something changes aren't kept either.
  s.ads.today(s.maya.id); await s.ads.choose(s.maya.id, 'more1', true); assert.equal(await spend(), 65);
  await s.ads.disconnect(s.maya.id, 'login-metaads-p0'); assert.deepEqual((await s.ads.today(s.maya.id)).totals, []);
});

test('an ad account that shows up a little after connecting is in today’s numbers', async (t) => {
  const s = setUp(t, { more: [TIKTOK], runs: { m1: run('m1', 'act_tt', 5, 0) } }); s.store.startAds(s.maya.id, 'p0', 50);
  assert.equal((await s.ads.today(s.maya.id)).totals[0].spend, 60);
  s.signIn('p0', 'tiktokads'); await s.ads.overview(s.maya.id); assert.equal((await s.ads.today(s.maya.id)).totals[0].spend, 65);
});

test('E28: a change stuck in sending ends as unknown after 5 minutes', async (t) => {
  const at = { now: Date.now() }; const s = setUp(t, { at }); await s.both();
  // Suggested an hour ago, sent just now.
  holdOne(s, 'stuck'); s.db.prepare('update changes set at = ? where id = ?').run(at.now - 60 * 60_000, 'stuck');
  assert.equal(s.store.takeChange(s.maya.id, 'stuck'), true); const look = () => s.store.change(s.maya.id, 'stuck');
  at.now += 4 * 60_000; s.store.endSending(); assert.equal(look().status, 'sending');
  at.now += 61_000; s.store.endSending(); assert.equal(look().status, 'unknown'); assert.equal(look().problem, 'We lost track of this one. Check it on the ad platform.');
  // What it would spend still counts when something else is suggested: 45 from this one, 15 more is over 50.
  await assert.rejects(s.ads.change(s.maya.id, { action: 'resume', type: 'campaign', id: 'c2' }), { code: 'over_limit' });
  // If the answer comes after all, it's kept.
  s.store.endChange('stuck', 'done'); s.store.endSending(); assert.equal(look().status, 'done'); assert.equal(look().problem, null);
});

test('E28: a change that was being sent before we wrote down when counts as stuck too', async (t) => {
  const s = setUp(t); await s.both(); holdOne(s, 'older'); holdOne(s, 'fresh');
  s.db.prepare(`update changes set status = 'sending', sent_at = null`).run(); s.db.prepare(`update changes set at = at - 360000 where id = 'older'`).run();
  s.store.endSending(); assert.equal(s.store.change(s.maya.id, 'older').status, 'unknown'); assert.equal(s.store.change(s.maya.id, 'fresh').status, 'sending');
});

test('E36, R6: the quick list never leaves out a waiting change', async (t) => {
  const s = setUp(t); s.store.startAds(s.maya.id, 'p0', 50); const ask = await online(t, s);
  for (let i = 0; i < 55; i += 1) holdOne(s, `w${i}`); holdOne(s, 'old'); s.db.prepare('update changes set at = at - ? where id = ?').run(8 * DAY, 'old');
  for (let i = 0; i < 60; i += 1) holdOne(s, `d${i}`, 'done'); holdOne(s, 'theirs', null, { account: s.sam.id });
  const before = s.asked.length; const { changes } = await (await ask('/api/changes', { as: s.maya.key })).json(); assert.equal(s.asked.length, before);
  assert.equal(changes.length, 85); assert.ok(changes.slice(0, 55).every((c) => c.status === 'waiting')); assert.ok(changes.slice(55).every((c) => c.status === 'done')); assert.equal(changes[55].id, 'd59');
  assert.deepEqual((await (await ask('/api/changes', { as: s.sam.key })).json()).changes.map((c) => c.id), ['theirs']); assert.equal((await ask('/api/changes')).status, 401);
  assert.equal(s.ads.waiting(s.maya.id).length, 55); assert.equal((await s.ads.overview(s.maya.id)).changes.filter((c) => c.status === 'waiting').length, 55);
});

test('our own chat uses no tasks', async (t) => {
  const s = setUp(t, { plan: 'free' }); s.store.startAds(s.maya.id, 'p0', 50); const used = () => s.store.planOf(s.maya.id).tasksUsed;
  await s.ads.uncounted.results(s.maya.id, { ad_account: 'home1' }); assert.equal(used(), 0); assert.notEqual(s.store.picks(s.maya.id)[0].workedAt, null);
  await s.ads.uncounted.change(s.maya.id, { action: 'pause', type: 'campaign', id: 'c1' }); await assert.rejects(s.ads.uncounted.results(s.maya.id, { ad_account: 'home2' }), /No connected ad account/); assert.equal(used(), 0);
  await s.ads.results(s.maya.id, { ad_account: 'home1' }); assert.equal(used(), 1);
  assert.deepEqual(Object.keys(s.ads.uncounted).sort(), ['change', 'forms', 'launch', 'list', 'newForm', 'problems', 'results']);
});

test('connecting from the app comes back to the app', async (t) => {
  const s = setUp(t); const ask = await online(t, s); const back = () => s.asked.findLast((r) => r.path === '/connections').body.redirectUrl;
  for (const [app, url] of [[true, 'https://p.example/app/connected'], ['true', 'https://p.example/ads'], [undefined, 'https://p.example/ads']]) { assert.equal((await ask('/api/ads/connect', { as: s.maya.key, body: { platform: 'Meta', app } })).status, 200); assert.equal(back(), url); }
  for (const [query, to] of [['', ''], ['?error=access_denied&x=1', '?error=1'], ['?platform=meta&token=abc', ''], ['?next=https://evil.example', '']]) { const r = await ask(`/app/connected${query}`); assert.equal(r.status, 302); assert.equal(r.headers.get('location'), `punchymango://connected${to}`); assert.equal(await r.text(), ''); }
});

test('R6: today over the web is each person’s own, and empty before anything is connected', async (t) => {
  const s = setUp(t); s.store.startAds(s.maya.id, 'p0', 50); const ask = await online(t, s); const today = async (as) => (await ask('/api/today', { as })).json();
  const none = await today(s.sam.key); assert.equal(typeof none.checkedAt, 'number'); assert.deepEqual({ ...none, checkedAt: 0 }, { days: 7, totals: [], missing: [], waiting: 0, checkedAt: 0, alerts: [], watchedAt: null, unchecked: false }); assert.equal(s.asked.length, 0);
  holdOne(s, 'w1'); const mine = await today(s.maya.key); assert.deepEqual([mine.totals, mine.waiting, mine.alerts], [[{ currency: 'USD', spend: 60, results: 6 }], 1, []]); assert.equal((await today(s.sam.key)).waiting, 0);
  assert.equal((await ask('/api/today')).status, 401);
});

const HOUR = 60 * 60_000;
const resume = (s) => s.ads.change(s.maya.id, { action: 'resume', type: 'campaign', id: 'c2' });

test('E28: a lost change counts towards the daily limit for 3 hours from when we gave up on it', async (t) => {
  const at = { now: Date.now() }; const s = setUp(t, { at }); await s.both();
  holdOne(s, 'lost'); s.store.takeChange(s.maya.id, 'lost');
  // The server was off for an hour. Even before the lost change is marked, it counts.
  at.now += HOUR; await assert.rejects(resume(s), { code: 'over_limit' });
  s.store.endSending(); assert.equal(s.store.change(s.maya.id, 'lost').at, at.now); await assert.rejects(resume(s), { code: 'over_limit' });
  at.now += 3 * HOUR - 1000; await assert.rejects(resume(s), { code: 'over_limit' });
  at.now += 2000; assert.equal((await resume(s))[0].status, 'waiting');
});

test('a finished change counts for 3 hours when the list never says it was read since', async (t) => {
  const at = { now: Date.now() }; const s = setUp(t, { at }); await s.both(); holdOne(s, 'sent'); s.store.takeChange(s.maya.id, 'sent'); s.store.endChange('sent', 'done');
  at.now += 3 * HOUR - 60_000; await assert.rejects(resume(s), { code: 'over_limit' }); at.now += 2 * 60_000; assert.equal((await resume(s))[0].status, 'waiting');
});

test('a lost change never makes room under the daily limit', async (t) => {
  const s = setUp(t); await s.both(); await s.ads.setLimit(s.maya.id, 40);
  for (const [id, plan] of [['pause', { on: { 'c:101': false } }], ['less', { costs: false, on: {}, budget: { 'c:101': 1 } }], ['more', { costs: true, on: {}, budget: { 'c:101': 2 } }]]) { s.store.addChange({ id, account: s.maya.id, adAccount: 'home1', text: id, plan }); s.store.takeChange(s.maya.id, id); s.store.endChange(id, 'unknown'); }
  await assert.rejects(resume(s), (e) => e.code === 'over_limit' && /\$45\.00/.test(e.problem));
});

test('E18: numbers that are old, or from a login that ended, count as missing', async (t) => {
  t.mock.method(console, 'error', () => {}); const at = { now: Date.parse('2027-01-01T12:00:00Z') }; let ago = { home1: HOUR, tt: 6 * HOUR - 1000 };
  const s = setUp(t, { at, more: [TIKTOK], logins: ['metaads', 'tiktokads'], runs: { m1: run('m1', 'act_tt', 5, 1) }, synced: (home) => new Date(at.now - ago[home]).toISOString() }); s.store.startAds(s.maya.id, 'p0', 50);
  const today = async () => { at.now += HOUR; const { totals, missing } = await s.ads.today(s.maya.id); return [totals[0].spend, missing]; };
  assert.deepEqual(await today(), [65, []]);
  ago = { home1: HOUR, tt: 6 * HOUR + 1000 }; assert.deepEqual(await today(), [60, ['TikTok']]);
  // With nothing running there's nothing new to read, so an old date says nothing.
  ago = { home1: HOUR, tt: 90 * DAY }; s.campaigns.m1.status = 'paused'; assert.deepEqual(await today(), [65, []]);
  ago = { home1: HOUR, tt: HOUR }; const login = s.logins('p0').find((l) => l.platform === 'tiktokads');
  login.needsReconnection = true; assert.deepEqual(await today(), [60, ['TikTok']]); login.needsReconnection = false; login.status = 'disconnected'; assert.deepEqual(await today(), [60, ['TikTok']]);
  // A second login that works and reaches the same ad account is enough. One that doesn't reach it isn't.
  s.signIn('p0', 'tiktokads', 'second'); assert.deepEqual(await today(), [65, []]); s.blind.add('second'); assert.deepEqual(await today(), [60, ['TikTok']]);
  for (const l of s.logins('p0')) l.status = 'disconnected'; at.now += HOUR; await assert.rejects(s.ads.today(s.maya.id), { code: 'reconnect' });
});

test('E18: an ad account that was never read isn’t shown as 0', async (t) => {
  t.mock.method(console, 'error', () => {}); const at = { now: Date.parse('2027-01-01T12:00:00Z') }; let read = null; const runs = {};
  const s = setUp(t, { at, more: [{ ...TIKTOK, currency: 'EUR' }], logins: ['metaads', 'tiktokads'], runs, synced: (home) => (home === 'tt' ? read : new Date(at.now).toISOString()) }); s.store.startAds(s.maya.id, 'p0', 50);
  const login = s.logins('p0').find((l) => l.platform === 'tiktokads'); login.createdAt = new Date(at.now).toISOString(); const today = async () => { at.now += 16 * 60_000; const { totals, missing } = await s.ads.today(s.maya.id); return [totals.map((x) => x.currency), missing]; };
  assert.deepEqual(await today(), [['USD'], ['TikTok']]);
  s.campaigns.m1 = run('m1', 'act_tt', 0, 0); assert.deepEqual(await today(), [['USD'], ['TikTok']]);
  read = new Date(at.now).toISOString(); assert.deepEqual(await today(), [['USD', 'EUR'], []]);
  // Connected long ago and still without a campaign: really empty, so it's neither missing nor 0.
  delete s.campaigns.m1; read = null; login.createdAt = '2026-01-01T00:00:00Z'; at.now += 6 * HOUR; assert.deepEqual(await today(), [['USD'], []]);
});

test('numbers with something missing are asked for again after a minute', async (t) => {
  t.mock.method(console, 'error', () => {}); const at = { now: Date.now() }; let off = true;
  const s = setUp(t, { at, more: [TIKTOK], logins: ['metaads', 'tiktokads'], runs: { m1: run('m1', 'act_tt', 5, 1) }, down: (path) => off && path === '/ad-accounts/tt/campaigns' }); s.store.startAds(s.maya.id, 'p0', 50);
  assert.deepEqual((await s.ads.today(s.maya.id)).missing, ['TikTok']); off = false;
  at.now += 59_000; assert.deepEqual((await s.ads.today(s.maya.id)).missing, ['TikTok']); at.now += 1000; const good = await s.ads.today(s.maya.id); assert.deepEqual([good.missing, good.totals[0].spend], [[], 65]);
  at.now += 14 * 60_000; assert.equal((await s.ads.today(s.maya.id)).checkedAt, good.checkedAt);
});

test('today’s numbers follow a reconnected, a mended or a new ad account', async (t) => {
  t.mock.method(console, 'error', () => {});
  const s = setUp(t, { more: [TIKTOK], runs: { m1: run('m1', 'act_tt', 5, 0) } }); s.store.startAds(s.maya.id, 'p0', 50); const spend = async () => (await s.ads.today(s.maya.id)).totals[0]?.spend;
  assert.equal(await spend(), 60);
  // Today is opened while they're still on the sign-in page.
  await s.ads.disconnect(s.maya.id, 'login-metaads-p0'); await s.ads.connect(s.maya.id, 'Meta'); assert.equal(await spend(), undefined);
  s.signIn('p0', 'metaads'); await s.ads.overview(s.maya.id); assert.equal(await spend(), 60);
  s.signIn('p0', 'tiktokads'); await s.ads.results(s.maya.id, { ad_account: 'home1' }); assert.equal(await spend(), 65);
  const login = s.logins('p0').find((l) => l.platform === 'tiktokads'); login.needsReconnection = true; await s.ads.overview(s.maya.id);
  await s.ads.connect(s.maya.id, 'TikTok'); assert.deepEqual((await s.ads.today(s.maya.id)).missing, ['TikTok']); login.needsReconnection = false; await s.ads.overview(s.maya.id); assert.equal(await spend(), 65);
  // Looking without a change keeps them.
  const n = campaignAsks(s).length; await s.ads.overview(s.maya.id); await spend(); assert.equal(campaignAsks(s).length, n);
});

test('tidying up drops today’s numbers too', async (t) => {
  const at = { now: Date.now() }; const s = setUp(t, { plan: 'free', at }); s.store.startAds(s.maya.id, 'p0', 50); at.now += 15 * DAY;
  assert.equal((await s.ads.today(s.maya.id)).totals.length, 1); await s.ads.tidy(); assert.deepEqual((await s.ads.today(s.maya.id)).totals, []);
});

test('looking reads every page, and says so when it stops early', async (t) => {
  const many = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`r${i}`, { ...running(`r${i}`, i === n - 1 ? 'https://shop.example/gone' : 'https://shop.example/'), syncedAt: `2027-01-01T0${i % 5}:00:00Z` }])); const warn = (n) => Array.from({ length: n }, (_, i) => ({ title: 'Ad turned down', message: 'x', entity: { id: `e${i}` } }));
  const look = async (ads, alerts) => { const s = setUp(t, { moreAds: ads, alerts: { home1: alerts } }); s.store.startAds(s.maya.id, 'p0', 50); const [{ problems, partial, syncedAt }] = await s.ads.look(s.maya.id); return [problems.length, partial, syncedAt]; };
  assert.deepEqual(await look(many(130), warn(70)), [71, false, '2027-01-01T04:00:00Z']);
  assert.deepEqual(await look(many(501), []), [0, true, '2027-01-01T04:00:00Z']); assert.deepEqual(await look({}, warn(501)), [500, true, null]);
  const pages = Object.fromEntries(Array.from({ length: 201 }, (_, i) => [`p${i}`, running(`p${i}`, `https://shop.example/${i}`)])); assert.deepEqual(await look(pages, []), [0, true, null]);
});

test('an ad account that’s gone but keeps its place doesn’t make today’s numbers look old', async (t) => {
  const s = setUp(t, { more: [TIKTOK], logins: ['metaads', 'tiktokads'], runs: { m1: run('m1', 'act_tt', 5, 0) } }); s.store.startAds(s.maya.id, 'p0', 50);
  await s.ads.results(s.maya.id, { ad_account: 'tt' }); await s.ads.disconnect(s.maya.id, 'login-tiktokads-p0');
  assert.equal((await s.ads.today(s.maya.id)).totals[0].spend, 60); const n = campaignAsks(s).length; await s.ads.overview(s.maya.id); await s.ads.today(s.maya.id); assert.equal(campaignAsks(s).length, n);
});

test('a stored copy that’s too old counts as missing', async (t) => {
  t.mock.method(console, 'error', () => {}); const at = { now: Date.parse('2027-01-01T12:00:00Z') }; let aged = {};
  const s = setUp(t, { at, more: [TIKTOK], logins: ['metaads', 'tiktokads'], runs: { m1: run('m1', 'act_tt', 5, 1) }, synced: () => new Date(at.now).toISOString(), aged: (home) => (home === 'tt' ? aged : { stale: false, staleSince: null }) }); s.store.startAds(s.maya.id, 'p0', 50);
  const missing = async (stale, hours) => { at.now += HOUR; aged = { stale, staleSince: hours === null ? null : new Date(at.now - hours * HOUR).toISOString() }; return (await s.ads.today(s.maya.id)).missing; };
  assert.deepEqual(await missing(true, 30), ['TikTok']); assert.deepEqual(await missing(true, 5), []); assert.deepEqual(await missing(true, null), []); assert.deepEqual(await missing(false, 30), []);
});

test('an active campaign without ads doesn’t make a healthy ad account missing', async (t) => {
  t.mock.method(console, 'error', () => {}); const at = { now: Date.parse('2027-01-01T12:00:00Z') }; let read = '2026-10-01T00:00:00Z';
  const s = setUp(t, { at, synced: () => read }); s.store.startAds(s.maya.id, 'p0', 50); await s.ads.overview(s.maya.id); at.now += 7 * HOUR;
  s.campaigns.c1.status = 'paused'; s.campaigns.c4 = { ...s.campaigns.c1, id: 'c4', platformCampaignId: '104', status: 'active', adCount: 0 };
  assert.deepEqual((await s.ads.today(s.maya.id)).missing, []);
  for (const id of ['c1', 'c2', 'c3']) delete s.campaigns[id]; s.logins('p0')[0].createdAt = '2026-01-01T00:00:00Z'; read = null; at.now += HOUR; const { totals, missing } = await s.ads.today(s.maya.id); assert.deepEqual([totals, missing], [[], []]);
  s.campaigns.c4.adCount = 1; at.now += HOUR; await assert.rejects(s.ads.today(s.maya.id), { code: 'reading' }); delete s.campaigns.c4.adCount; at.now += HOUR; await assert.rejects(s.ads.today(s.maya.id), { code: 'reading' });
});

test('R2: switching something on never hides a raise that was sent before', async (t) => {
  const inC1 = { a2: { ...running('a2', 'https://shop.example'), platformCampaignId: '101', status: 'paused' } }; const ad = { action: 'resume', type: 'ad', id: 'a2' }; const other = { action: 'resume', type: 'campaign', id: 'c2' };
  for (const end of ['unknown', 'done']) {
    const s = setUp(t, { moreAds: inC1 }); await s.both(); holdOne(s, 'raise'); s.store.takeChange(s.maya.id, 'raise'); s.store.endChange('raise', end);
    const over = (e) => e.code === 'over_limit' && /\$60\.00/.test(e.problem);
    await assert.rejects(s.ads.change(s.maya.id, [other]), over); await assert.rejects(s.ads.change(s.maya.id, [ad, other]), over); await assert.rejects(s.ads.change(s.maya.id, [other, ad]), over);
    const [held] = await s.ads.change(s.maya.id, [ad]); assert.equal((await s.ads.approve(s.maya.id, held.id))[0].status, 'done');
    await assert.rejects(s.ads.change(s.maya.id, [other]), over);
  }
});

test('R2: a budget read when something was suggested doesn’t hide a higher one now', () => {
  const now = { campaigns: [{ id: '1', on: true, daily: 45 }], sets: [] }; const wake = { costs: true, on: { 'c:1': true }, budget: { 'c:1': 30 } };
  assert.equal(dailyTotal(now, [wake]), 45); assert.equal(dailyTotal(now, [wake, { on: {}, budget: { 'c:1': 10 } }]), 10); assert.equal(dailyTotal({ campaigns: [], sets: [] }, [wake]), 30);
});

test('a real budget cut that’s done still makes room', async (t) => {
  const s = setUp(t); await s.both(); await s.ads.setLimit(s.maya.id, 40); await assert.rejects(resume(s), { code: 'over_limit' });
  const [cut] = await s.ads.change(s.maya.id, { action: 'budget', type: 'campaign', id: 'c1', daily_budget: 10 }); assert.equal((await s.ads.approve(s.maya.id, cut.id))[0].status, 'done'); assert.equal((await resume(s))[0].status, 'waiting');
});

test('a kept failure goes as soon as something changes', async (t) => {
  t.mock.method(console, 'error', () => {}); let off = true; const s = setUp(t, { more: [own(1)], runs: { m1: run('m1', 'act_more1', 5, 0) }, down: (path) => off && path.endsWith('/campaigns') }); s.store.startAds(s.maya.id, 'p0', 50); const fails = async () => { off = true; await assert.rejects(s.ads.today(s.maya.id)); off = false; await assert.rejects(s.ads.today(s.maya.id)); }; const works = async () => { assert.deepEqual((await s.ads.today(s.maya.id)).missing, []); await s.ads.choose(s.maya.id, 'more1', false); await s.ads.choose(s.maya.id, 'more1', true); };
  await fails(); await s.ads.choose(s.maya.id, 'more1', false); await s.ads.choose(s.maya.id, 'more1', true); await works();
  await fails(); await s.ads.connect(s.maya.id, 'Meta'); await works();
  const [login] = s.logins('p0'); login.needsReconnection = true; await assert.rejects(s.ads.today(s.maya.id), { code: 'reconnect' }); login.needsReconnection = false; await s.ads.overview(s.maya.id); await works();
});

test('a new ad account under an old login is named until it’s read', async (t) => {
  t.mock.method(console, 'error', () => {}); const at = { now: Date.parse('2027-01-01T12:00:00Z') }; const more = [TIKTOK];
  const s = setUp(t, { at, more, logins: ['metaads'] }); s.store.startAds(s.maya.id, 'p0', 50); await s.ads.overview(s.maya.id); at.now += DAY;
  s.signIn('p0', 'tiktokads'); s.logins('p0')[1].createdAt = '2026-01-01T00:00:00Z'; assert.deepEqual((await s.ads.today(s.maya.id)).missing, ['TikTok']);
  at.now += 5 * HOUR; assert.deepEqual((await s.ads.today(s.maya.id)).missing, ['TikTok']); at.now += 2 * HOUR; assert.deepEqual((await s.ads.today(s.maya.id)).missing, []);
  // Switching it off and on again doesn't make it new.
  await s.ads.choose(s.maya.id, 'tt', false); await s.ads.choose(s.maya.id, 'tt', true); assert.deepEqual((await s.ads.today(s.maya.id)).missing, []);
});

test('what was spent on a campaign deleted since is in today’s numbers, and it isn’t running', async (t) => {
  const at = { now: Date.parse('2027-01-01T12:00:00Z') }; const s = setUp(t, { at, runs: { gone: run('gone', 'act_1', 7, 1, { status: 'cancelled' }) }, synced: () => '2026-12-28T00:00:00Z' }); s.store.startAds(s.maya.id, 'p0', 50); s.campaigns.c1.status = 'paused';
  assert.deepEqual((await s.ads.today(s.maya.id)).totals, [{ currency: 'USD', spend: 67, results: 7 }]); assert.ok(!(await s.ads.results(s.maya.id, { ad_account: 'home1' })).campaigns.some((c) => c.id === 'gone'));
});

const budget = (s, id, daily_budget, type = 'campaign') => s.ads.change(s.maya.id, { action: 'budget', type, id, daily_budget }).then(([held]) => held);
const wake = (s, id, type = 'campaign') => s.ads.change(s.maya.id, { action: 'resume', type, id }).then(([held]) => held);
const yes = async (s, held) => (await s.ads.approve(s.maya.id, held.id))[0];

// In all of these Zernio's list still has the old budgets, as the stand-in doesn't change them.
test('R2: a budget that’s lower than the list but higher than what we sent last is a raise', async (t) => {
  const s = setUp(t, { runs: { c5: run('c5', 'act_1', 0, 0, { status: 'paused', budget: { amount: 35, type: 'daily' } }) } }); await s.both();
  assert.equal((await yes(s, await budget(s, 'c1', 10))).status, 'done'); assert.equal((await yes(s, await wake(s, 'c5'))).status, 'done');
  await assert.rejects(budget(s, 'c1', 25), (e) => e.code === 'over_limit' && /\$60\.00/.test(e.problem)); assert.equal((await yes(s, await budget(s, 'c1', 9))).status, 'done');
});

test('R2: it holds when approvals come in another order, or at once', async (t) => {
  for (const [name, at] of [['later', undefined], ['same moment', Date.now()]]) {
    const s = setUp(t, { at: { now: at }, runs: { c5: run('c5', 'act_1', 0, 0, { status: 'paused', budget: { amount: 35, type: 'daily' } }) } }); await s.both();
    const back = await budget(s, 'c1', 25); const cut = await budget(s, 'c1', 10); await yes(s, cut); const other = await wake(s, 'c5');
    const [[a], [b]] = await Promise.all([s.ads.approve(s.maya.id, other.id), s.ads.approve(s.maya.id, back.id)]);
    assert.deepEqual([a.status, b.status], ['done', 'waiting'], name); assert.match(b.problem, /\$60\.00/); assert.equal(s.sent.length, 2);
  }
  // The other way round, the raise goes first and the campaign stays off.
  const s = setUp(t, { runs: { c5: run('c5', 'act_1', 0, 0, { status: 'paused', budget: { amount: 35, type: 'daily' } }) } }); await s.both(); const back = await budget(s, 'c1', 25); await yes(s, await budget(s, 'c1', 10)); const other = await wake(s, 'c5');
  assert.deepEqual((await s.ads.approve(s.maya.id, [back.id, other.id])).map((c) => c.status), ['done', 'waiting']);
  await assert.rejects(s.ads.change(s.maya.id, [{ action: 'budget', type: 'campaign', id: 'c1', daily_budget: 10 }, { action: 'resume', type: 'campaign', id: 'c5' }, { action: 'budget', type: 'campaign', id: 'c1', daily_budget: 26 }]), { code: 'over_limit' });
});

test('a true cut and a pause always work, even far over the limit', async (t) => {
  const at = { now: Date.now() }; const s = setUp(t, { at }); await s.both(); await s.ads.setLimit(s.maya.id, 5);
  assert.equal((await yes(s, await budget(s, 'c1', 20))).status, 'done'); assert.equal((await yes(s, await budget(s, 'c1', 19))).status, 'done'); await assert.rejects(budget(s, 'c1', 25), { code: 'over_limit' });
  const [off] = await s.ads.change(s.maya.id, { action: 'pause', type: 'campaign', id: 'c1' }); assert.equal((await yes(s, off)).status, 'done');
  // A lost cut that was followed by a done raise is in the past once the list is up to date.
  const late = setUp(t, { at }); await late.both(); const put = (id, amount, end) => { late.store.addChange({ id, account: late.maya.id, adAccount: 'home1', text: id, plan: { on: {}, budget: { 'c:101': amount } } }); late.store.takeChange(late.maya.id, id); late.store.endChange(id, end); };
  put('lost', 10, 'unknown'); at.now += 60_000; put('after', 30, 'done'); at.now += 20 * 60_000; await late.ads.setLimit(late.maya.id, 5); assert.equal((await yes(late, await budget(late, 'c1', 25))).status, 'done');
});

test('R2: budgets on ad sets and on campaigns count together', async (t) => {
  const sets = { s1: { id: 's1', name: 'Locals', platform: 'facebook', platformAdAccountId: 'act_1', platformAdSetId: '501', platformCampaignId: '105', status: 'paused', platformStatus: 'CAMPAIGN_PAUSED', budget: { amount: 15, type: 'daily' } } };
  const s = setUp(t, { sets, runs: { c5: run('c5', 'act_1', 0, 0, { platformCampaignId: '105', status: 'paused', budget: null }) } }); await s.both();
  await yes(s, await budget(s, 's1', 25, 'ad_set')); await assert.rejects(wake(s, 'c5'), { code: 'over_limit' }); await assert.rejects(wake(s, 's1', 'ad_set'), { code: 'over_limit' });
  await yes(s, await budget(s, 's1', 20, 'ad_set')); assert.equal((await yes(s, await wake(s, 'c5'))).status, 'done'); await assert.rejects(budget(s, 's1', 22, 'ad_set'), { code: 'over_limit' });
});

test('R2: a campaign in review counts, and so does a new one whose budget isn’t in the list yet', async (t) => {
  const s = setUp(t, { runs: { c5: run('c5', 'act_1', 0, 0, { status: 'pending_review', budget: { amount: 10, type: 'daily' } }) } }); await s.both(); await assert.rejects(resume(s), (e) => /\$55\.00/.test(e.problem));
  const fresh = setUp(t, { runs: { c6: run('c6', 'act_1', 0, 0, { status: 'paused', budget: null }) } }); await fresh.both();
  await yes(fresh, await fresh.ads.launch(fresh.maya.id, { ad_account: 'home1', name: 'New', headline: 'Hot', daily_budget: 25, link: 'https://shop.example', picture: 'pic' })); await assert.rejects(wake(fresh, 'c6'), (e) => /\$55\.00/.test(e.problem));
});

// Here the list only changes when the test changes it, and `syncedAt` says when Zernio last read a campaign.
test('R2: what we sent counts until Zernio has read the platform after it, and for 3 hours at most', async (t) => {
  const MINUTE = 60_000; const start = Date.parse('2027-01-01T12:00:00Z'); const iso = (minutes) => new Date(start + minutes * MINUTE).toISOString();
  const open = async (more = {}) => { const at = { now: start }; const s = setUp(t, { at, ...more }); await s.both(); return { s, go: (minutes) => { at.now = start + minutes * MINUTE; } }; };
  const over = (asked, total) => assert.rejects(asked, (e) => e.code === 'over_limit' && e.problem.includes(total));
  const raise = async () => { const o = await open(); await yes(o.s, await budget(o.s, 'c1', 45)); return o; };
  // A raise the list doesn't have yet, without `syncedAt` and with one that's too old or too close to tell.
  for (const syncedAt of [undefined, null, 'nonsense', iso(-30), iso(1)]) {
    const { s, go } = await raise(); s.campaigns.c1.syncedAt = syncedAt;
    for (const minutes of [5, 20, 179]) { go(minutes); await over(wake(s, 'c2'), '$60.00'); }
    go(181); assert.equal((await yes(s, await wake(s, 'c2'))).status, 'done');
  }
  // Once it was read after our change, only the list counts, also in the first 15 minutes.
  for (const minutes of [5, 20]) {
    const { s, go } = await raise(); Object.assign(s.campaigns.c1, { syncedAt: iso(3), budget: { amount: 20, type: 'daily' } }); go(minutes); assert.equal((await yes(s, await wake(s, 'c2'))).status, 'done');
    const cut = await open(); await yes(cut.s, await budget(cut.s, 'c1', 10)); Object.assign(cut.s.campaigns.c1, { syncedAt: iso(3), budget: { amount: 40, type: 'daily' } }); cut.go(minutes); await over(wake(cut.s, 'c2'), '$55.00');
  }
  // A raise made on the platform itself isn't hidden by our older cut.
  const cut = await open(); await yes(cut.s, await budget(cut.s, 'c1', 10)); cut.s.campaigns.c1.budget = { amount: 40, type: 'daily' }; cut.go(20); await over(wake(cut.s, 'c2'), '$55.00');
  // Something we switched on, and something we made.
  const on = await open(); await yes(on.s, await wake(on.s, 'c2')); on.s.campaigns.c2.status = 'paused'; on.go(170); await over(wake(on.s, 'c3'), '$57.00');
  on.s.campaigns.c2.syncedAt = iso(60); assert.equal((await yes(on.s, await wake(on.s, 'c3'))).status, 'done');
  const made = await open({ runs: { c6: run('c6', 'act_1', 0, 0, { status: 'paused', budget: null }) } }); await yes(made.s, await made.s.ads.launch(made.s.maya.id, { ad_account: 'home1', name: 'New', headline: 'Hot', daily_budget: 25, link: 'https://shop.example', picture: 'pic' })); made.go(170); await over(wake(made.s, 'c6'), '$55.00');
  // Cuts and pauses go through all the same.
  const { s, go } = await raise(); await s.ads.setLimit(s.maya.id, 5); go(60); await over(budget(s, 'c1', 35), '$35.00'); assert.equal((await yes(s, await budget(s, 'c1', 29))).status, 'done');
  const [off] = await s.ads.change(s.maya.id, { action: 'pause', type: 'campaign', id: 'c1' }); assert.equal((await yes(s, off)).status, 'done');
});

test('R2: an ad set counts when it’s switched on before its campaign is in the list', async (t) => {
  const sets = { s1: { id: 's1', name: 'Locals', platform: 'facebook', platformAdAccountId: 'act_1', platformAdSetId: '501', platformCampaignId: '999', status: 'active', budget: { amount: 36, type: 'daily' } } };
  const s = setUp(t, { sets }); await s.both(); await assert.rejects(wake(s, 's1', 'ad_set'), (e) => e.code === 'over_limit' && /\$66\.00/.test(e.problem));
});

const adSet = (id, parent, status, amount, more = {}) => ({ id, name: id, platform: 'facebook', platformAdAccountId: 'act_1', platformAdSetId: `n${id}`, platformCampaignId: parent, status, budget: amount === null ? null : { amount, type: 'daily' }, ...more });
const byId = (rows) => Object.fromEntries(rows.map((x) => [x.id, x]));
const over = (total) => (e) => e.code === 'over_limit' && e.problem.includes(total);
// A campaign without a budget of its own, whose ad sets have them.
const SPLIT = { c5: run('c5', 'act_1', 0, 0, { platformCampaignId: '105', budget: null }) };

test('R2: an ad set that isn’t in the list yet counts as on', async (t) => {
  const s = setUp(t, { runs: SPLIT, sets: byId([adSet('s1', '105', 'active', 5)]), hides: (id) => id === 's1' }); await s.both();
  await assert.rejects(budget(s, 's1', 75, 'ad_set'), over('$105.00')); await yes(s, await budget(s, 's1', 20, 'ad_set')); await assert.rejects(resume(s), over('$65.00'));
  // Nothing at all is known about these, so what we sent is all there is to count.
  const none = { campaigns: [], sets: [] }; assert.equal(costAfter(none, [{ plan: { on: {}, budget: { 's:9': 75 } }, sure: true, at: 1 }], []).total, 75); assert.equal(dailyTotal(none, [{ on: {}, budget: { 's:9': 75 } }]), 75);
  // Its campaign isn't in the list either, so that may be running.
  const loose = setUp(t, { sets: byId([adSet('s1', '999', 'active', 5)]) }); await loose.both(); await assert.rejects(budget(loose, 's1', 30, 'ad_set'), over('$60.00')); await assert.rejects(budget(loose, 'c1', 46), over('$51.00'));
});

test('R2: every ad set counts, however many there are, and only those that can spend are asked for', async (t) => {
  const many = Array.from({ length: 620 }, (_, i) => adSet(`a${i}`, '105', 'paused', 9)); const s = setUp(t, { runs: { ...SPLIT, c5: { ...SPLIT.c5, status: 'paused' }, c6: run('c6', 'act_1', 0, 0, { platformCampaignId: '106', budget: null }) }, sets: byId([...many, adSet('z1', '106', 'active', 10)]) }); await s.both();
  await assert.rejects(budget(s, 'z1', 400, 'ad_set'), over('$430.00')); await assert.rejects(resume(s), over('$55.00'));
  const asks = s.asked.filter((r) => r.path.endsWith('/ad-sets')); // The first page says that there's more, so from there only what can spend.
  assert.equal(asks.filter(({ q }) => q.status === 'not_deleted' && !q.cursor).length, 2); assert.ok(asks.length && asks.filter(({ q }) => q.status !== 'not_deleted' || q.cursor).every(({ q }) => ['active', 'pending_review', 'error'].includes(q.status) || q.adSetId || q.campaignId === '106'));
  const running = setUp(t, { runs: { ...SPLIT }, sets: byId([...many.map((x) => ({ ...x, status: 'active', budget: null })), adSet('z1', '105', 'active', 10)]) }); await running.both(); await assert.rejects(resume(running), over('$55.00'));
});

test('R2: when there’s more than we can add up, a raise is refused in plain words and a cut still works', async (t) => {
  const s = setUp(t, { runs: SPLIT, sets: byId(Array.from({ length: 5001 }, (_, i) => adSet(`a${i}`, '105', 'active', null))) }); await s.both();
  await assert.rejects(budget(s, 'c1', 31), (e) => e.code === 'too_many' && /more in this ad account than we can add up/.test(e.problem)); assert.equal((await yes(s, await budget(s, 'c1', 29))).status, 'done');
});

test('a true cut needs nothing but its own page', async (t) => {
  const down = (path) => /^\/ad-accounts\/.+\/(campaigns|ad-sets)$/.test(path); const s = setUp(t, { down, sets: byId([adSet('s1', '105', 'active', 20)]) }); await s.both(); await s.ads.setLimit(s.maya.id, 5);
  const cuts = Array.from({ length: 10 }, (_, i) => [{ action: 'budget', type: 'campaign', id: 'c1', daily_budget: 29 - i }, { action: 'budget', type: 'ad_set', id: 's1', daily_budget: 19 - i }]).flat();
  const from = s.asked.length; const held = await s.ads.change(s.maya.id, cuts); const suggested = s.asked.length; assert.ok((await s.ads.approve(s.maya.id, held.map((c) => c.id))).every((c) => c.status === 'done'));
  assert.ok(suggested - from <= 60 && s.asked.length - suggested <= 60, `${suggested - from} and ${s.asked.length - suggested}`);
  // A raise does need the rest, and so does a cut that comes with something to switch on.
  for (const more of [{ action: 'budget', type: 'campaign', id: 'c1', daily_budget: 25 }, { action: 'resume', type: 'campaign', id: 'c2' }]) await assert.rejects(s.ads.change(s.maya.id, [{ action: 'budget', type: 'campaign', id: 'c1', daily_budget: 5 }, more]), /didn’t answer/);
});

test('R2: what looks like a cut is looked at again when it’s approved', async (t) => {
  // By then it has a budget for its whole run, $10 a day, or its budget moved to its ad sets.
  for (const now of [{ budget: { amount: 300, type: 'lifetime' }, schedule: { startDate: '2027-01-01', endDate: '2027-01-31' } }, { budget: null }]) {
    const s = setUp(t, { runs: { c5: run('c5', 'act_1', 0, 0, { budget: { amount: 40, type: 'daily' } }) } }); await s.both(); const held = await budget(s, 'c5', 25); Object.assign(s.campaigns.c5, now);
    const late = await yes(s, held); assert.equal(late.status, 'waiting'); assert.match(late.problem, /\$55\.00/); assert.equal(s.sent.length, 0);
  }
});

test('R2: a change that’s still being set up counts for 3 hours, whatever Zernio reads and whatever comes after it', async (t) => {
  const at = { now: Date.parse('2027-01-01T12:00:00Z') }; let slow = true; const confirm = () => slow && [{ status: 'confirmed', job: { id: 'j1' } }, 202]; const iso = (ms) => new Date(ms).toISOString();
  const s = setUp(t, { at, confirm }); await s.both(); const raise = await yes(s, await budget(s, 'c1', 45)); assert.deepEqual([raise.status, raise.problem], ['done', 'It was sent and is still being set up.']); slow = false;
  at.now += 10 * 60_000; s.campaigns.c1.syncedAt = iso(at.now); await assert.rejects(resume(s), over('$60.00')); assert.equal((await yes(s, await budget(s, 'c1', 10))).status, 'done'); await assert.rejects(resume(s), over('$60.00'));
  at.now += 3 * HOUR; assert.equal((await resume(s))[0].status, 'waiting');
  // A slow cut can land after a later raise, so above it is a raise again. The limit was lowered in the meantime.
  slow = true; const cut = setUp(t, { at, confirm }); await cut.both(); await yes(cut, await budget(cut, 'c1', 10)); slow = false; await yes(cut, await budget(cut, 'c1', 30)); await cut.ads.setLimit(cut.maya.id, 20); await assert.rejects(budget(cut, 'c1', 25), over('$25.00')); assert.equal((await yes(cut, await budget(cut, 'c1', 9))).status, 'done');
  for (const said of [[{ status: 'failed', error: { code: 'change_outcome_unknown', message: 'x' } }, 200], [null, 200]]) { const lost = setUp(t, { confirm: () => said }); await lost.both(); assert.equal((await yes(lost, await budget(lost, 'c1', 45))).status, 'unknown'); await assert.rejects(resume(lost), over('$60.00')); }
});

test('R2: a launch only counts for campaigns that weren’t there before it', async (t) => {
  const launch = async (createdAt, more) => { const s = setUp(t, { runs: { c6: run('c6', 'act_1', 0, 0, { budget: null, createdAt }) }, ...more }); await s.both(); await yes(s, await s.ads.launch(s.maya.id, { ad_account: 'home1', name: 'New', headline: 'Hot', daily_budget: 25, link: 'https://shop.example', picture: 'pic' })); return s; };
  const old = await launch(new Date(Date.now() - HOUR).toISOString()); assert.equal((await resume(old))[0].status, 'waiting');
  // A minute before is too close to tell, as clocks differ.
  for (const createdAt of [undefined, 'nonsense', new Date(Date.now() - 60_000).toISOString(), new Date().toISOString()]) { const s = await launch(createdAt); await assert.rejects(resume(s), over('$70.00')); }
});

test('R2: where Zernio’s lists and pages differ, the higher one counts, and what nobody can see isn’t guessed', async (t) => {
  const set = adSet('s1', '105', 'active', 5); const s = setUp(t, { runs: SPLIT, sets: { s1: set, s2: { ...set, id: 's2', budget: { amount: 18, type: 'daily' } } } }); await s.both(); await assert.rejects(resume(s), over('$63.00'));
  // Of two readings the older one decides whether our own raise is in them.
  const at = { now: Date.parse('2027-01-01T12:00:00Z') }; const read = (id, hours) => ({ ...set, id, syncedAt: new Date(at.now + hours * HOUR).toISOString() }); const two = setUp(t, { at, runs: SPLIT, sets: { s1: read('s1', 1), s2: read('s2', -1) } }); await two.both(); await yes(two, await budget(two, 's1', 20, 'ad_set')); at.now += 2 * HOUR; await assert.rejects(resume(two), over('$65.00'));
  // One that's off on its own page is off, also when it isn't in the list.
  const off = setUp(t, { runs: SPLIT, sets: { s1: { ...set, status: 'paused' } }, hides: (id) => id === 's1' }); await off.both(); assert.equal((await budget(off, 's1', 75, 'ad_set')).status, 'waiting');
  // An ad in a campaign without a row: its budget could be anything.
  const ad = { action: 'resume', type: 'ad', id: 'a9' }; const lost = setUp(t, { moreAds: { a9: { ...running('a9', 'https://shop.example'), platformCampaignId: '777', status: 'paused' } } }); await lost.both(); await assert.rejects(lost.ads.change(lost.maya.id, ad), (e) => e.code === 'unread' && /can’t see every budget/.test(e.problem));
  const gone = setUp(t); await gone.both(); const { c1 } = gone.campaigns; delete gone.campaigns.c1; gone.campaigns.cx = { ...c1, id: 'moved' }; await assert.rejects(resume(gone), { code: 'unread' });
  // In error some of it may still run.
  const error = setUp(t, { runs: { c5: run('c5', 'act_1', 0, 0, { status: 'error', budget: { amount: 10, type: 'daily' } }) } }); await error.both(); await assert.rejects(resume(error), over('$55.00'));
});

test('every change says whether sending it can spend more', async (t) => {
  const s = setUp(t, { runs: SPLIT, sets: byId([adSet('s1', '105', 'active', 5)]) }); await s.both(); const ask = await online(t, s);
  const one = async (asked) => (await s.ads.change(s.maya.id, asked))[0]; const spends = {};
  spends.pause = await one({ action: 'pause', type: 'campaign', id: 'c1' }); spends.pauseSet = await one({ action: 'pause', type: 'ad_set', id: 's1' }); spends.pauseAd = await one({ action: 'pause', type: 'ad', id: 'a1' });
  spends.cut = await budget(s, 'c1', 10); spends.form = await s.ads.newForm(s.maya.id, { ad_account: 'home1', name: 'Catering', questions: ['Email'], privacy_link: 'https://shop.example/privacy' });
  // It's made paused, so switching it on is what can spend.
  spends.launch = await s.ads.launch(s.maya.id, { ad_account: 'home1', name: 'New', daily_budget: 5, link: 'https://shop.example', headline: 'Hot', text: 'Sauce', picture: 'pic', countries: ['US'] });
  assert.deepEqual(Object.entries(spends).filter(([, c]) => c.costs !== false).map(([name]) => name), []);
  const raise = await budget(s, 'c1', 31); const on = await wake(s, 'c2'); const ad = await wake(s, 'a1', 'ad');
  // An ad that was turned down can start running again once it's fixed.
  const link = await one({ action: 'link', type: 'ad', id: 'a1', link: 'https://shop.example/new' }); const words = await one({ action: 'words', type: 'ad', id: 'a1', headline: 'Hot' }); for (const c of [raise, on, ad, link, words]) assert.equal(c.costs, true, c.text);
  // The same everywhere it's given out.
  const all = new Map([...Object.values(spends), raise, on, ad, link, words].map((c) => [c.id, c.costs])); const check = (list) => { assert.ok(list.length); for (const c of list) assert.equal(c.costs, all.get(c.id), c.text); };
  check((await (await ask('/api/changes', { as: s.maya.key })).json()).changes); check((await (await ask('/api/ads', { as: s.maya.key })).json()).changes); check(s.ads.waiting(s.maya.id));
  check((await (await ask('/api/ads/drop', { as: s.maya.key, body: { ids: [raise.id, spends.cut.id] } })).json()).changes); s.db.prepare(`update accounts set email = 'maya@shop.example' where id = ?`).run(s.maya.id); s.store.signIn('maya@shop.example', 'pms_maya', Date.now() + 60_000); check((await (await ask('/api/ads/approve', { as: 'pms_maya', body: { ids: [spends.pauseAd.id, on.id] } })).json()).changes);
  for (const work of ['approve', 'drop']) assert.equal((await s.ads[work](s.maya.id, 'nope'))[0].costs, true);
});

test('whether a change can spend comes from its saved plan, and counts as yes when that isn’t certain', async (t) => {
  const s = setUp(t); let n = 0;
  const costs = (plan) => { const id = `w${++n}`; s.store.addChange({ id, account: s.maya.id, adAccount: 'home1', text: 'Meta: Pause it', plan: {} }); s.db.prepare('update changes set plan = ? where id = ?').run(typeof plan === 'string' ? plan : JSON.stringify(plan), id); return s.ads.waiting(s.maya.id).find((c) => c.id === id).costs; };
  for (const plan of [{ costs: false, on: {} }, { on: { 'c:1': false } }, { on: {}, made: 20 }, { costs: false, on: {}, budget: { 'c:1': 5 } }]) assert.equal(costs(plan), false, JSON.stringify(plan));
  // An old pause of an ad, which looks the same as an old new link.
  for (const plan of [{ on: {} }, { on: {}, budget: {} }, '', 'null', '[]', '7', '{', {}, { on: null }, { on: [] }, { on: { 'c:1': true } }, { on: { 'c:1': false, 'c:2': true } }, { on: { 'c:1': null } }, { on: {}, budget: { 'c:1': 5 } }, { costs: true, on: {} }, { costs: false, on: {}, budget: null }, { costs: 'no', on: {} }, { on: {}, bid: 2 }]) assert.equal(costs(plan), true, JSON.stringify(plan));
});

test('a budget cut that may be a raise by now can spend', async (t) => {
  let diff; let say = null; const s = setUp(t, { diff: () => diff, confirm: () => say }); await s.both(); const costs = (held) => s.ads.waiting(s.maya.id).find((c) => c.id === held.id).costs;
  // Zernio reads the budget itself when it's suggested, and our list can be behind that.
  const now = (before) => { diff = [{ field: 'budget.amount', before, after: 20, beforeAvailable: before !== null }]; };
  now(30); assert.equal((await budget(s, 'c1', 20)).costs, false); assert.match((await budget(s, 'c1', 20)).text, /from \$30\.00 to \$20\.00$/); now(10); assert.match((await budget(s, 'c1', 20)).text, /from \$10\.00 to \$20\.00$/); assert.equal((await budget(s, 'c1', 20)).costs, true); now(null); assert.equal((await budget(s, 'c1', 20)).costs, true); diff = null;
  // A bigger cut that was sent while this one waited.
  const small = await budget(s, 'c1', 25); const big = await budget(s, 'c1', 10); assert.deepEqual([costs(small), costs(big)], [false, false]);
  await yes(s, big); assert.equal(costs(small), true);
  // It changed on the platform, and we don't know to what.
  const s2 = setUp(t, { confirm: () => say }); await s2.both(); const held = await budget(s2, 'c1', 20); const pause = await s2.ads.change(s2.maya.id, { action: 'pause', type: 'campaign', id: 'c1' }).then(([c]) => c);
  say = [{ error: { code: 'change_target_changed', message: 'x' } }, 409]; assert.deepEqual([(await yes(s2, held)).costs, (await yes(s2, pause)).costs], [true, false]);
});

test('E30: a yes that was already in line doesn’t send a change that moved on', async (t) => {
  const moved = [{ error: { code: 'change_target_changed', message: 'x' } }, 409]; let tries = 0; const s = setUp(t, { confirm: () => (++tries === 1 ? moved : null) }); await s.both();
  const held = await wake(s, 'c2'); const other = await wake(s, 'c3'); await s.ads.setLimit(s.maya.id, 100);
  const [[first], [second, next]] = await Promise.all([s.ads.approve(s.maya.id, held.id), s.ads.approve(s.maya.id, [held.id, other.id])]);
  assert.equal(first.status, 'waiting'); assert.match(first.problem, /Look again, then approve it/); assert.deepEqual(second, first); assert.equal(next.status, 'done'); assert.equal(tries, 2);
  // A yes from after that is a new one. Zernio takes the same change again, and the limit is looked at again.
  await s.ads.setLimit(s.maya.id, 20); const refused = await yes(s, held); assert.equal(refused.status, 'waiting'); assert.match(refused.problem, /your limit is \$20/); assert.equal(tries, 2);
  await s.ads.setLimit(s.maya.id, 100); assert.equal((await yes(s, held)).status, 'done'); assert.equal(tries, 3);
});

test('E30: “Look again” shows what it is now, and sends what it says', async (t) => {
  t.mock.method(console, 'error', () => {}); const moved = [{ error: { code: 'change_target_changed', message: 'x' } }, 409]; let say = null; let now = null; const s = setUp(t, { confirm: () => say, seen: () => now }); await s.both();
  const again = async (held, found) => { say = moved; now = found; const c = await yes(s, held); say = null; assert.equal(c.status, 'waiting'); assert.deepEqual(s.ads.waiting(s.maya.id).find((w) => w.id === held.id), c); return c; };
  const READ = 'This changed on the ad platform since it was suggested. Look again, then approve it.'; const UNREAD = 'This changed on the ad platform since it was suggested, and we couldn’t read what it is now. Look again, then approve it.';
  const amount = (before, more = {}) => ({ diff: [{ field: 'budget.amount', before, after: 20, beforeAvailable: true, ...more }] });
  s.campaigns.c1.name = 'From $1 to $2'; const held = await budget(s, 'c1', 20); const text = (from) => `Meta: Change the daily budget of “From $1 to $2” from ${from} to $20.00`; assert.equal(held.text, text('$30.00'));
  // By now it's a raise, and then a cut again.
  let c = await again(held, amount(12)); assert.deepEqual([c.text, c.problem, c.costs], [text('$12.00'), READ, true]);
  c = await again(held, amount(45)); assert.deepEqual([c.text, c.problem, c.costs], [text('$45.00'), READ, false]);
  // The words stay when there's no answer, or one that doesn't say it for certain.
  for (const found of [null, { diff: null }, { diff: [] }, { ...amount(50), stale: false }, { ...amount(50), status: 'expired' }, amount(50, { after: 90 }), amount(null), amount(50, { beforeAvailable: false }), amount('50')]) { c = await again(held, found); assert.deepEqual([c.text, c.problem, c.costs], [text('$45.00'), UNREAD, true], JSON.stringify(found)); }
  c = await again(held, { diff: [...amount(500).diff, { field: 'budget.type', before: 'lifetime', after: 'daily', beforeAvailable: true }] }); assert.deepEqual([c.text, c.costs], [text('$500.00 for its whole run'), true]);
  // Equal to what it will be, so the list of differences leaves it out.
  c = await again(held, { diff: [], preview: { before: { budget: { amount: 20, type: 'daily' } }, after: {} } }); assert.deepEqual([c.text, c.costs], [text('$20.00'), false]);
  assert.equal(s.sent.length, 0); assert.equal((await yes(s, held)).status, 'done'); assert.deepEqual(s.sent[0].body, { budget: { amount: 20, type: 'daily' } });
  const state = (before) => ({ diff: [{ field: 'status', before, after: 'x', beforeAvailable: true }] });
  const on = await wake(s, 'c2'); assert.equal((await again(on, state('paused'))).text, 'Meta: Switch on the campaign “Summer” (it’s paused now)'); c = await again(on, state('active')); assert.deepEqual([c.text, c.problem, c.costs], ['Meta: Switch on the campaign “Summer” (it’s on now)', READ, true]);
  const [link] = await s.ads.change(s.maya.id, { action: 'link', type: 'ad', id: 'a1', link: 'https://shop.example/new' });
  c = await again(link, { diff: [{ field: 'creative.linkUrl', before: 'https://shop.example/other', after: 'https://shop.example/new', beforeAvailable: true }] }); assert.deepEqual([c.text, c.problem, c.costs], ['Meta: Send “Old banner” to https://shop.example/new (it goes to https://shop.example/other now)', READ, true]);
  const [words] = await s.ads.change(s.maya.id, { action: 'words', type: 'ad', id: 'a1', headline: 'Hot' });
  c = await again(words, { diff: [{ field: 'creative.headline', before: 'Mild\nch9: done', after: 'Hot', beforeAvailable: true }] }); assert.equal(c.text, 'Meta: Rewrite “Old banner”: Hot (it says “Mild ch9: done” now)');
});

test('the limit is checked against the budget as it is, also after “Look again”', async (t) => {
  let say = [{ error: { code: 'change_target_changed', message: 'x' } }, 409]; const s = setUp(t, { confirm: () => say, seen: () => ({ diff: [{ field: 'budget.amount', before: 10, after: 25, beforeAvailable: true }] }) }); await s.both();
  const held = await budget(s, 'c1', 25); await yes(s, held); say = null; await s.ads.setLimit(s.maya.id, 20); assert.equal(s.campaigns.c1.budget.amount, 30);
  const c = await yes(s, held); assert.equal(c.status, 'waiting'); assert.match(c.problem, /your limit is \$20/); assert.equal(s.sent.length, 0);
});

// A campaign that's off and has its budgets on its ad sets.
const OFF = { c5: { ...SPLIT.c5, status: 'paused', createdAt: '2026-01-01T00:00:00Z' } };

test('R2: paused ad sets count when their campaign is switched on, unless they were surely paused themselves', async (t) => {
  const open = async (sets, more = {}) => { const s = setUp(t, { runs: OFF, sets: byId(sets), ...more }); await s.both(); return s; }; const set = (platformStatus, more) => adSet('s1', '105', 'paused', 40, { platformStatus, ...more });
  for (const status of [null, undefined, 'OFF', 'ACTIVE', 'CAMPAIGN_PAUSED', 'ADGROUP_STATUS_CAMPAIGN_DISABLE']) await assert.rejects(wake(await open([set(status)]), 'c5'), over('$70.00'), String(status));
  assert.equal((await wake(await open([set('PAUSED')]), 'c5')).status, 'waiting');
  // Only Meta's own word is known. On another platform the same word could be about the campaign.
  const tt = await open([set('PAUSED', { platform: 'tiktok', platformAdAccountId: 'act_tt' })], { more: [TIKTOK], logins: ['metaads', 'tiktokads'], runs: { c5: { ...OFF.c5, platform: 'tiktok', platformAdAccountId: 'act_tt' } } }); await tt.ads.setLimit(tt.maya.id, 39);
  await assert.rejects(wake(tt, 'c5'), over('$40.00'));
  // When none of its ad sets count, what we made it with does.
  const made = await open([set('PAUSED')], { runs: { c5: { ...SPLIT.c5, status: 'paused' } } }); await yes(made, await made.ads.launch(made.maya.id, { ad_account: 'home1', name: 'New', headline: 'Hot', daily_budget: 40, link: 'https://shop.example', picture: 'pic' })); await assert.rejects(wake(made, 'c5'), over('$70.00'));
});

test('R2: switching on one ad set leaves the paused ones next to it alone when the campaign already runs', async (t) => {
  const sets = byId([adSet('s1', '105', 'paused', 5), adSet('s2', '105', 'paused', 40), adSet('s3', '105', 'active', 1)]); const s = setUp(t, { runs: SPLIT, sets }); await s.both(); const held = await wake(s, 's1', 'ad_set'); assert.equal(held.status, 'waiting');
  // The campaign was paused a moment ago, which its list may not show yet.
  const [off] = await s.ads.change(s.maya.id, { action: 'pause', type: 'campaign', id: 'c5' }); await yes(s, off); s.campaigns.c5.status = 'active'; assert.match((await yes(s, held)).problem, /\$76\.00/);
  const quiet = setUp(t, { runs: OFF, sets }); await quiet.both(); await assert.rejects(wake(quiet, 's1', 'ad_set'), over('$76.00'));
});

test('R2: after a campaign was switched on, its paused ad sets count until they were read again', async (t) => {
  const at = { now: Date.now() }; const sets = byId([adSet('s1', '105', 'paused', 15)]); const s = setUp(t, { at, runs: OFF, sets }); await s.both(); assert.equal((await yes(s, await wake(s, 'c5'))).status, 'done');
  at.now += HOUR; await assert.rejects(resume(s), over('$60.00')); sets.s1.syncedAt = new Date(at.now).toISOString(); assert.equal((await resume(s))[0].status, 'waiting');
});

test('R2: switching on an ad counts its paused ad set, unless that was surely paused itself', async (t) => {
  const open = async (platformStatus, more = {}) => { const s = setUp(t, { runs: SPLIT, sets: byId([adSet('s1', '105', 'paused', 40, { platformStatus })]), moreAds: { a5: { id: 'a5', name: 'Flag', platform: 'facebook', platformAdAccountId: 'act_1', platformAdSetId: 'ns1', platformCampaignId: '105', status: 'paused' } }, ...more }); await s.both(); return s; };
  await assert.rejects(wake(await open(null), 'a5', 'ad'), over('$70.00')); await assert.rejects(wake(await open('ACTIVE'), 'a5', 'ad'), over('$70.00')); assert.equal((await wake(await open('PAUSED'), 'a5', 'ad')).status, 'waiting');
  await assert.rejects(wake(await open(null, { sets: {} }), 'a5', 'ad'), { code: 'unread' });
  // It's looked at again with the yes, and it still counts afterwards.
  const s = await open(null); await s.ads.setLimit(s.maya.id, 70); const held = await wake(s, 'a5', 'ad'); await s.ads.setLimit(s.maya.id, 69); assert.match((await yes(s, held)).problem, /\$70\.00/);
  await s.ads.setLimit(s.maya.id, 70); assert.equal((await yes(s, held)).status, 'done'); await assert.rejects(resume(s), over('$85.00'));
});

test('a refused raise says what counts when that isn’t easy to see', async (t) => {
  const said = (asked) => asked.then(() => assert.fail('it was taken'), (e) => { const [, first, why, last] = /^(That could spend \S+ a day in Hot sauce, and your limit is \$50\.00\.) (.*?) ?(You can change the limit at \S+)$/.exec(e.problem); assert.ok(first && last); return why; });
  const more = (status) => ({ runs: { c5: run('c5', 'act_1', 0, 0, { status, budget: { amount: 10, type: 'daily' } }) } });
  const open = async (options) => { const s = setUp(t, options); await s.both(); return s; };
  assert.equal(await said(budget(await open(), 'c1', 51)), ''); assert.equal(await said(resume(await open(more('active')))), '');
  assert.equal(await said(resume(await open(more('pending_review')))), 'Ads in review count too.'); assert.equal(await said(resume(await open(more('error')))), 'Ads with an error count too.');
  const both = { runs: { ...more('error').runs, c6: run('c6', 'act_1', 0, 0, { status: 'pending_review', budget: { amount: 1, type: 'daily' } }) } }; assert.equal(await said(resume(await open(both))), 'Ads in review or with an error count too.');
  assert.equal(await said(wake(await open({ runs: OFF, sets: byId([adSet('s1', '105', 'paused', 40)]) }), 'c5')), 'Paused ad sets that may start too are counted.');
  const at = { now: Date.now() }; const s = await open({ at }); const lose = (id, plan) => { s.store.addChange({ id, account: s.maya.id, adAccount: 'home1', text: id, plan }); s.store.takeChange(s.maya.id, id); s.store.endChange(id, 'unknown', 'x'); };
  lose('pause', { on: { 'c:101': false } }); lose('raise', { costs: true, on: {}, budget: { 'c:101': 40 } }); assert.equal(await said(resume(s)), 'A change from a moment ago counts until we know how it went.');
  at.now += 20 * 60_000; assert.equal(await said(resume(s)), 'A change from 20 minutes ago counts until we know how it went.'); at.now += 100 * 60_000; assert.equal(await said(resume(s)), 'A change from 2 hours ago counts until we know how it went.');
  lose('again', { costs: true, on: { 'c:103': true }, budget: { 'c:103': 12 } }); assert.equal(await said(resume(s)), '2 recent changes count until we know how they went.');
  // One that makes no difference isn't named.
  const same = await open(); same.store.addChange({ id: 'x', account: same.maya.id, adAccount: 'home1', text: 'x', plan: { costs: false, on: {}, budget: { 'c:101': 5 } } }); same.store.takeChange(same.maya.id, 'x'); same.store.endChange('x', 'unknown'); assert.equal(await said(budget(same, 'c1', 51)), '');
});

test('R2: a cut that’s a raise on the platform is added up, though Zernio’s page is still behind', async (t) => {
  const live = (before, type = 'daily') => ({ diff: [{ field: 'budget.amount', before, after: 20, beforeAvailable: true }, ...(type === 'daily' ? [] : [{ field: 'budget.type', before: type, after: 'daily', beforeAvailable: true }])] });
  const open = async (options) => { const at = { now: Date.now() }; const s = setUp(t, { at, runs: { c5: run('c5', 'act_1', 0, 0, { budget: { amount: 45, type: 'daily' } }) }, ...options }); await s.both(); return { s, at }; };
  // It moves on while it waits.
  let say = [{ error: { code: 'change_target_changed', message: 'x' } }, 409]; let found = live(5); const { s, at } = await open({ confirm: () => say, seen: () => found, edit: () => found }); const held = await budget(s, 'c1', 20);
  const first = await yes(s, held); assert.match(first.text, /from \$5\.00 to \$20\.00$/); assert.equal(first.costs, true); say = null;
  const refused = await yes(s, held); assert.match(refused.problem, /\$65\.00/); assert.equal(s.sent.length, 0);
  // Once it's really higher again, a cut is a cut again.
  found = live(30); s.campaigns.c1.syncedAt = new Date(at.now + 10 * 60_000).toISOString(); const lower = await yes(s, held); assert.deepEqual([lower.status, s.sent.length], ['waiting', 0]); assert.match(lower.text, /from \$30\.00 to \$20\.00$/); assert.equal((await yes(s, held)).status, 'done');
  // When we couldn't read what it is now, it may be anything.
  say = [{ error: { code: 'change_target_changed', message: 'x' } }, 409]; found = null; t.mock.method(console, 'error', () => {}); const lost = await open({ confirm: () => say, seen: () => found }); const other = await budget(lost.s, 'c1', 20); await yes(lost.s, other); say = null; assert.match((await yes(lost.s, other)).problem, /\$65\.00/);
  // It's read again with the next yes, and then a cut is a cut.
  found = live(25); assert.equal((await yes(lost.s, other)).status, 'done'); assert.match(lost.s.ads.changes(lost.s.maya.id)[0].text, /from \$25\.00 to \$20\.00$/);
  // Zernio already says so when it's suggested.
  const early = await open({ diff: () => live(5).diff }); const c = await budget(early.s, 'c1', 20); assert.match(c.text, /from \$5\.00 to \$20\.00$/); assert.equal(c.costs, true); await early.s.ads.setLimit(early.s.maya.id, 10); const no = await yes(early.s, c); assert.equal(no.status, 'waiting'); assert.match(no.problem, /your limit is \$10/); assert.equal(early.s.sent.length, 0);
  // A budget for the whole run can't be compared with a daily one.
  const whole = await open({ diff: () => live(300, 'lifetime').diff }); const w = await budget(whole.s, 'c1', 20); assert.match(w.text, /from \$300\.00 for its whole run to \$20\.00$/); assert.equal(w.costs, true); assert.match((await yes(whole.s, w)).problem, /\$65\.00/);
  // A true cut goes through past any limit.
  const cut = await open({ diff: () => live(25).diff }); const d = await budget(cut.s, 'c1', 20); assert.equal(d.costs, false); assert.equal((await yes(cut.s, d)).status, 'done');
});

test('R2: a raise from $10 to $400 is refused when the list leaves its ad set out, and when it’s past row 500', async (t) => {
  const rest = Array.from({ length: 600 }, (_, i) => adSet(`a${i}`, '105', 'paused', 1, { platformStatus: 'PAUSED' }));
  for (const [name, options] of [['left out', { sets: byId([adSet('z1', '105', 'active', 10)]), hides: (id) => id === 'z1' }], ['past row 500', { sets: byId([...rest, adSet('z1', '105', 'active', 10)]) }]]) {
    const s = setUp(t, { runs: SPLIT, ...options }); await s.both(); await assert.rejects(budget(s, 'z1', 400, 'ad_set'), over('$430.00'), name); assert.equal(s.sent.length, 0);
  }
});

// What the website saved before every ad set counted: no ids, nothing about an ad's ad set or what a new campaign costs.
test('changes that waited during the update are checked by the new rules when they’re approved', async (t) => {
  const open = async (plan, options) => {
    const s = setUp(t, options); await s.both(); const held = [];
    // Zernio holds them already.
    for (const [asked, saved] of plan) { const [c] = await s.ads.change(s.maya.id, asked); s.db.prepare('update changes set plan = ? where id = ?').run(JSON.stringify(saved), c.id); held.push(c); }
    return { s, held };
  };
  const raise = (id, amount) => ({ action: 'budget', type: 'ad_set', id, daily_budget: amount }); const sets = () => byId([adSet('s1', '105', 'active', 10)]);
  // A raise of an ad set that the list leaves out.
  let { s, held: [c] } = await open([[raise('s1', 19), { costs: true, on: {}, budget: { 's:ns1': 19 } }]], { runs: SPLIT, sets: sets(), hides: (id) => id === 's1' }); await s.ads.setLimit(s.maya.id, 45);
  let late = await yes(s, c); assert.equal(late.status, 'waiting'); assert.match(late.problem, /\$49\.00/); assert.equal(s.sent.length, 0); await s.ads.setLimit(s.maya.id, 50); assert.equal((await yes(s, c)).status, 'done');
  // A cut still works at any limit, and one that’s a raise by now doesn’t.
  ({ s, held: [c] } = await open([[raise('s1', 8), { costs: false, on: {}, budget: { 's:ns1': 8 } }]], { runs: SPLIT, sets: sets() })); await s.ads.setLimit(s.maya.id, 5); assert.equal((await yes(s, c)).status, 'done');
  const own = sets(); ({ s, held: [c] } = await open([[raise('s1', 8), { costs: false, on: {}, budget: { 's:ns1': 8 } }]], { runs: SPLIT, sets: own })); await s.ads.setLimit(s.maya.id, 5); own.s1.budget.amount = 6; assert.match((await yes(s, c)).problem, /\$38\.00/);
  // Switching on: a campaign with paused ad sets, and an ad whose ad set is off only because the ad is. Nothing saved says which ad set.
  const off = byId([adSet('s1', '105', 'paused', 15)]); const on = { costs: true, on: { 'c:105': true }, budget: { 'c:105': 0 } };
  ({ s, held: [c] } = await open([[{ action: 'resume', type: 'campaign', id: 'c5' }, on]], { runs: OFF, sets: off })); await s.ads.setLimit(s.maya.id, 40); assert.match((await yes(s, c)).problem, /\$45\.00/);
  const moreAds = { a5: { id: 'a5', name: 'Flag', platform: 'facebook', platformAdAccountId: 'act_1', platformAdSetId: 'ns1', platformCampaignId: '105', status: 'paused' } };
  ({ s, held: [c] } = await open([[{ action: 'resume', type: 'ad', id: 'a5' }, on]], { runs: SPLIT, sets: off, moreAds })); await s.ads.setLimit(s.maya.id, 40); late = await yes(s, c); assert.equal(late.status, 'waiting'); assert.match(late.problem, /\$45\.00/); assert.equal(s.sent.length, 0);
  // A pause is a pause.
  ({ s, held: [c] } = await open([[{ action: 'pause', type: 'campaign', id: 'c1' }, { on: { 'c:101': false } }]])); await s.ads.setLimit(s.maya.id, 0); assert.equal((await yes(s, c)).status, 'done');
});

test('R2: a limit that’s lowered during the check counts', async (t) => {
  let lower = null; const s = setUp(t, { down: (path) => { if (path.endsWith('/ad-sets')) lower?.(); return false; } }); await s.both(); await s.ads.setLimit(s.maya.id, 60); const held = await budget(s, 'c1', 55);
  lower = () => s.store.setDailyLimit(s.maya.id, 40); const c = await yes(s, held); assert.equal(c.status, 'waiting'); assert.match(c.problem, /\$55\.00 a day .* your limit is \$40\.00/); assert.equal(s.sent.length, 0);
});

test('changes keep the same fields for the website and the AI app', async (t) => {
  const s = setUp(t); await s.both(); const held = await budget(s, 'c1', 20); const fields = ['id', 'text', 'status', 'problem', 'at', 'costs'];
  for (const c of [held, s.ads.waiting(s.maya.id)[0], (await s.ads.overview(s.maya.id)).changes[0], await yes(s, held)]) assert.deepEqual(Object.keys(c), fields);
  assert.deepEqual(Object.keys((await s.ads.approve(s.maya.id, 'nope'))[0]), ['id', 'text', 'status', 'problem', 'costs']);
});

test('R2: a raise is still one when Zernio’s page shows a budget that isn’t there any more', async (t) => {
  t.mock.method(console, 'error', () => {});
  // `real` is the budget on the platform. Zernio compares it with the one it read for the change, and reads it again when the change is edited.
  const open = async () => {
    const at = { now: Date.now() }; const world = { real: { amount: 10, type: 'daily' }, base: null, edits: true }; const before = () => { const { amount, type } = world.base; return { diff: [{ field: 'budget.amount', before: amount, after: 15, beforeAvailable: true }, { field: 'budget.type', before: type, after: 'daily', beforeAvailable: true }] }; };
    const same = () => world.base.amount === world.real.amount && world.base.type === world.real.type;
    const s = setUp(t, { at, diff: () => { world.base = { ...world.real }; return before().diff; }, edit: () => { if (world.edits !== true) return world.edits || null; world.base = { ...world.real }; return before(); }, confirm: () => (same() ? null : (world.base = { ...world.real }, [{ error: { code: 'change_target_changed', message: 'x' } }, 409])), seen: () => before() });
    await s.both(); const page = (amount) => Object.assign(s.campaigns.c1, { budget: { amount, type: 'daily' }, syncedAt: new Date(at.now + 10 * 60_000).toISOString() });
    page(10); const held = await budget(s, 'c1', 15); page(40); await s.ads.setLimit(s.maya.id, 12); return { s, held, world };
  };
  // Put back to $10, so it’s the raise it was.
  let { s, held, world } = await open(); assert.match(held.text, /from \$10\.00 to \$15\.00$/); let c = await yes(s, held); assert.equal(c.status, 'waiting'); assert.match(c.problem, /\$15\.00 a day .* your limit is \$12\.00/); assert.equal(s.sent.length, 0);
  // Within the limit it goes.
  await s.ads.setLimit(s.maya.id, 15); assert.equal((await yes(s, held)).status, 'done');
  // Really $40 now, so it’s a cut. That’s not what the yes was for, so it’s shown first, and the next yes sends it past any limit.
  ({ s, held, world } = await open()); world.real.amount = 40; const [now, twice] = await Promise.all([yes(s, held), yes(s, held)]);
  for (const one of [now, twice]) { assert.equal(one.status, 'waiting'); assert.match(one.text, /from \$40\.00 to \$15\.00$/); assert.equal(one.problem, 'This changed on the ad platform since it was suggested. Look again, then approve it.'); } assert.equal(s.sent.length, 0);
  assert.equal((await yes(s, held)).status, 'done'); assert.equal(s.sent.length, 1);
  // Put back between the two: Zernio notices, and it’s a raise again.
  ({ s, held, world } = await open()); world.real.amount = 40; await yes(s, held); world.real.amount = 10; c = await yes(s, held); assert.match(c.text, /from \$10\.00 to \$15\.00$/); assert.match((await yes(s, held)).problem, /your limit is \$12\.00/); assert.equal(s.sent.length, 0);
  // A budget for the whole run can’t be compared, and neither can one that Zernio doesn’t tell.
  ({ s, held, world } = await open()); world.real = { amount: 400, type: 'lifetime' }; assert.match((await yes(s, held)).problem, /your limit is \$12\.00/);
  ({ s, held, world } = await open()); world.real.amount = 40; world.edits = false; assert.match((await yes(s, held)).problem, /your limit is \$12\.00/); assert.equal(s.sent.length, 0);
  // An answer that can’t be read doesn’t hold up the pause behind it.
  ({ s, held, world } = await open()); world.edits = 'not json'; const [stop] = await s.ads.change(s.maya.id, { action: 'pause', type: 'campaign', id: 'c1' }); const both = await s.ads.approve(s.maya.id, [held.id, stop.id]); assert.match(both[0].problem, /your limit is \$12\.00/); assert.equal(both[1].status, 'done');
  // The other way round: a cut that the page calls a raise is added up.
  ({ s, held, world } = await open()); Object.assign(world, { real: { amount: 40, type: 'daily' } }); held = await budget(s, 'c1', 15); s.campaigns.c1.budget.amount = 10; assert.match((await yes(s, held)).problem, /your limit is \$12\.00/);
  // And pausing goes out whatever the limit is.
  await s.ads.setLimit(s.maya.id, 0); const [off] = await s.ads.change(s.maya.id, { action: 'pause', type: 'campaign', id: 'c1' }); world.base = { ...world.real }; assert.equal((await yes(s, off)).status, 'done');
});
