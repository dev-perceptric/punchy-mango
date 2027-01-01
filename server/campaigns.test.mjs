import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createAds } from './ads.mjs';
import { formBody } from './campaigns.mjs';
import { openStore } from './store.mjs';

const KINDS = ['facebook', 'google', 'microsoft', 'tiktok', 'linkedin', 'pinterest', 'snapchat', 'reddit', 'amazon', 'apple'];
const OWN = '1a2b3c4d-0000-4000-8000-000000000000'; const UPLOADED = 'https://media.example/made.png';
// A stand-in that holds whatever it's given. `bodies` is what would be sent after a yes.
const setUp = (t) => {
  const store = openStore(':memory:'); t.after(() => store.close()); const { id } = store.addAccount('Maya'); store.setPlan(id, 'agency'); store.startAds(id, 'p0', 500); const bodies = []; let n = 0;
  const homes = KINDS.map((k) => ({ id: k, platform: k, platformAdAccountId: `${k}-1`, name: k, currency: 'USD' })); const tags = [{ id: 'px1', name: 'Shop tag', status: 'active' }];
  const zernio = {
    waitMs: 1000, as: (_who, work) => work(), later: (work) => work(), post: async () => ({}), patch: async () => ({}), upload: async () => UPLOADED,
    all: async (path) => (path === '/ad-accounts' ? homes : path === '/tracking/tags' ? tags : path === '/accounts' ? [{ id: 'l1', platform: 'metaads', status: 'connected' }, { id: 'l2', platform: 'linkedinads', status: 'connected' }] : []),
    get: async (path, q) => (path.startsWith('/ad-sets/') ? { id: 's1', name: 'Taco fans', platform: path.slice(9), platformAdSetId: 'set-9', platformAdAccountId: `${path.slice(9)}-1` } : { results: [{ id: '6003', name: `${q.q} (food)` }] }),
    stage: async (_method, _path, body) => { bodies.push(body); return { id: `ch${++n}` }; },
  };
  const ads = createAds({ store, zernio, publicUrl: 'https://p.example', fileFor: async (_account, file) => (file === OWN ? { name: 'ad.png', type: 'image/png', bytes: Buffer.from('x') } : null) });
  return { launch: async (ad_account, asked) => ({ text: (await ads.launch(id, { ad_account, name: 'Mango', daily_budget: 20, ...asked })).text, body: bodies.at(-1) }), form: async (ad_account, asked) => ({ text: (await ads.newForm(id, { ad_account, ...asked })).text, body: bodies.at(-1) }) };
};

// Every value in a body, with where it is.
const leaves = (value, at = '') => (value && typeof value === 'object' ? Object.entries(value).flatMap(([key, inner]) => leaves(inner, Array.isArray(value) ? at : [at, key].filter(Boolean).join('.'))) : [[at, value]]);
// How a value shows when the card doesn't say it letter for letter. `null` is for what nobody chose, such as a number that only ties things together.
const plain = (value) => String(value).toLowerCase().replaceAll('_', ' ');
const SHOWS = {
  status: () => 'paused', budgetType: () => 'a day', budgetAmount: (v) => `$${v.toFixed(2)}`, adSetId: () => 'Taco fans', callToAction: plain, specialAdCategories: plain, 'interests.id': () => null, 'promotedObject.pixelId': (v) => (v === 'px1' ? 'Shop tag' : v),
  goal: (v) => ({ traffic: 'Goal: visits', conversions: 'Goal: sales', lead_conversion: 'Goal: leads', lead_generation: 'lead form', engagement: 'the most results', app_promotion: 'Goal: app installs' })[v],
  'promotedObject.customEventType': (v) => ({ PURCHASE: '“purchase”', SHOPPING: '“purchase”', LEAD: '“lead”', SIGN_UP: '“sign up”' })[v], 'keywords.matchType': (v) => `(${v.toLowerCase()})`, smartPlus: () => 'Smart+', campaignType: () => null,
  'platformSpecificData.adProduct': () => null, 'platformSpecificData.targetingType': () => null, 'platformSpecificData.searchMatch': () => null,
  platform: () => null, adAccountId: () => null, state: () => null, 'contextCard.style': () => null, 'questions.type': (v) => (v === 'CUSTOM' ? null : plain(v)), 'questions.key': () => null, 'questions.options.key': () => null, 'questions.kind': () => null, 'questions.name': () => null, 'questions.required': () => null, 'questions.choices.id': () => null,
};
// Fails for every field the card leaves out, so also for one that's added later.
const saysAll = ({ text, body }, own = []) => {
  for (const [at, value] of leaves(body)) {
    const wanted = SHOWS[at] ? SHOWS[at](value) : value === UPLOADED ? 'made here (1a2b3c4d)' : String(value);
    if (wanted !== null) assert.ok(wanted !== undefined && (SHOWS[at] ? text.toLowerCase().includes(wanted.toLowerCase()) : text.includes(wanted)), `“${at}” is sent as ${JSON.stringify(value)}, and the card doesn’t say so: ${text}`);
  }
  for (const at of own) assert.ok(leaves(body).some(([key]) => key === at), `${at} should be in this body`);
};

const WORDS = { headline: 'Hot sauce', body: 'Sweet heat', link: 'https://shop.example/mango' }; const PICTURE = 'https://cdn.example/p.png?size=big'; const VIDEO = 'https://cdn.example/v.mp4';
const SEARCH = { headlines: ['Hot sauce', 'Mango sauce', 'Made today'], descriptions: ['Try it', 'Or don’t'], keywords: ['hot sauce', '[mango sauce]', '"taco sauce"'], link: WORDS.link };

test('a campaign’s card says everything that’s sent, on every platform', async (t) => {
  const s = setUp(t); const all = { ...WORDS, countries: ['US', 'DE'], interests: ['tacos'], age_from: 21, age_to: 50 }; const eu = { page: '9990001', advertiser: 'Maya’s Sauces Ltd' };
  saysAll(await s.launch('facebook', { ...all, ...eu, picture: PICTURE, button: 'ORDER_NOW', goal: 'conversions' }), ['imageUrl', 'pageId', 'dsaBeneficiary', 'dsaPayor', 'callToAction', 'promotedObject.pixelId']);
  saysAll(await s.launch('facebook', { ...all, ...eu, picture: PICTURE, video: VIDEO }), ['video.url', 'video.thumbnailUrl']); saysAll(await s.launch('facebook', { ...WORDS, picture: OWN, special_category: 'housing' }), ['imageUrl', 'specialAdCategories']);
  saysAll(await s.launch('facebook', { ...WORDS, ...eu, picture: PICTURE, goal: 'lead_generation', form: '7001' }), ['leadGenFormId']); saysAll(await s.launch('facebook', { ...WORDS, ...eu, picture: PICTURE, ad_set: 'facebook' }), ['adSetId', 'pageId']);
  for (const k of ['google', 'microsoft']) saysAll(await s.launch(k, SEARCH), ['keywords.matchType', 'additionalHeadlines']); saysAll(await s.launch('google', { ...SEARCH, goal: 'conversions' }));
  saysAll(await s.launch('tiktok', { ...all, video: VIDEO, picture: PICTURE, brand: 'Mango Maya', goal: 'conversions' }), ['imageUrl', 'brandIdentity.displayName', 'brandIdentity.imageUrl', 'smartPlus']); saysAll(await s.launch('tiktok', { ...all, video: VIDEO, profile: 'identity-5' }), ['identityId']);
  saysAll(await s.launch('linkedin', { ...all, picture: PICTURE, page: '8880002' }), ['organizationId']); saysAll(await s.launch('linkedin', { ...all, video: VIDEO }), ['video.url']); saysAll(await s.launch('pinterest', { ...all, picture: OWN }), ['imageUrl']);
  saysAll(await s.launch('snapchat', { ...all, age_to: 50, picture: PICTURE, profile: 'profile-6', brand: 'Mango Maya', goal: 'conversions', event: 'sign_up', pixel: 'snap-tag-3' }), ['identityId', 'businessName', 'promotedObject.pixelId']);
  saysAll(await s.launch('reddit', { ...WORDS, picture: PICTURE, video: VIDEO }), ['video.url', 'video.thumbnailUrl']);
  for (const more of [{ skus: ['SAUCE-1', 'SAUCE-2'] }, { asins: ['B0MANGO'], keywords: ['hot sauce'] }]) saysAll(await s.launch('amazon', { ...more, max_bid: 0.8 }), ['platformSpecificData.defaultBid']);
  saysAll(await s.launch('apple', { app: 'https://apps.apple.com/us/app/sauce/id123456789', max_bid: 1.5, keywords: ['[sauce]'] }), ['platformSpecificData.appId']);
});

test('a lead form’s card says everything that’s sent, also the page people go on to', async (t) => {
  const s = setUp(t); const asked = { name: 'Catering list', questions: [{ question: 'Email' }, { question: 'How spicy?', choices: ['Mild', 'Hot'] }], privacy_link: 'https://shop.example/privacy', headline: 'Get the list', intro: 'Once a month, no more.' };
  saysAll(await s.form('facebook', { ...asked, link: 'https://shop.example/after', thanks: 'See you at the truck.', page: '9990001' }), ['followUpActionUrl', 'thankYouTitle', 'thankYouBody', 'contextCard.title', 'contextCard.content', 'pageId']);
  saysAll(await s.form('facebook', { name: asked.name, questions: ['work email'], privacy_link: asked.privacy_link })); saysAll(await s.form('linkedin', asked), ['headline', 'description', 'questions.choices.text']);
});

test('nothing in a form or a brand is cut short without a word', async (t) => {
  const s = setUp(t); const form = (more, platform = 'linkedin') => () => formBody({ home: { platform }, asked: { name: 'List', questions: ['email'], privacy_link: 'https://shop.example/privacy', headline: 'Hi', intro: 'Hello', ...more } });
  assert.throws(form({ name: 'n'.repeat(201) }), /up to 200 letters/); assert.throws(form({ headline: 'h'.repeat(256) }), /up to 255 letters/); assert.throws(form({ intro: 'i'.repeat(1501) }), /up to 1500 letters/); form({ headline: 'h'.repeat(255), intro: 'i'.repeat(1500), name: 'n'.repeat(200) })();
  await assert.rejects(s.launch('tiktok', { ...WORDS, video: VIDEO, picture: PICTURE, brand: 'b'.repeat(41) }), /brand name of up to 40 letters/);
});
