// Our real server with an empty database in a new folder and stand-ins for Zernio, the AI, fal and Apple, for contract.test.ts.
// It needs no keys. It tells the test its address and every email it would have sent.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createAds } from '../../server/ads.mjs';
import { createApp } from '../../server/app.mjs';
import { createApple } from '../../server/apple.mjs';
import { createChat } from '../../server/chat.mjs';
import { createEntry } from '../../server/entry.mjs';
import { createFal } from '../../server/fal.mjs';
import { createGoodbye } from '../../server/goodbye.mjs';
import { createMcp } from '../../server/mcp.mjs';
import { openStore } from '../../server/store.mjs';
import { createStudio } from '../../server/studio.mjs';

const folder = mkdtempSync(join(tmpdir(), 'punchy-app-'));
process.on('exit', () => rmSync(folder, { recursive: true, force: true }));
process.on('disconnect', () => process.exit());

const publicUrl = 'https://punchymango.example';
const store = openStore(join(folder, 'p.db'));
// Opening a sign-in page counts as having signed in there. The page it would open carries the way back.
let logins = [];
// Nobody can be disconnected while this is on.
let isDown = false;
// Everyone has the same ad and campaign here, in the ad account that was connected last.
const ofLast = (row) => ({ ...row, platform: 'facebook', platformAdAccountId: logins.at(-1)?.id, status: 'active', platformCampaignId: 'pc1', syncedAt: new Date().toISOString() });
const ROWS = {
  '/ads/ad1': () => ofLast({ id: 'ad1', name: 'Old banner' }),
  '/campaigns/c1': () => ofLast({ id: 'c1', name: 'Taste test', budget: { amount: 20, type: 'daily' } }),
};
let staged = 0;
const zernio = {
  waitMs: 0,
  as: (_who, work) => work(),
  later: (work) => work(),
  all: async (path, { profileId }) => (path === '/accounts' ? logins.filter((l) => l.profileId === profileId)
    : path === '/ad-accounts' ? logins.filter((l) => l.profileId === profileId).map((l) => ({ id: `home-${l.id}`, platform: 'facebook', platformAdAccountId: l.id, name: 'Hot sauce', currency: 'USD' }))
    : path.endsWith('/campaigns') ? [ROWS['/campaigns/c1']()] : []),
  get: async (path) => ROWS[path]?.() ?? { data: [] },
  pages: async () => ({ rows: [{ id: 'c1', status: 'active', adCount: 1, currency: 'USD', metrics: { spend: 1132, conversions: 61 } }], metas: [{ syncedAt: new Date().toISOString() }], more: false }),
  post: async (path, body) => {
    if (path === '/profiles') return { id: `p-${body.externalId}` };
    if (path.endsWith('/confirm')) return { status: 'done' };
    logins.push({ id: `login${logins.length}`, platform: body.platform, profileId: body.profileId, username: 'sunny', status: 'connected' });
    return { authUrl: `https://login.example/?back=${encodeURIComponent(body.redirectUrl)}` };
  },
  patch: async () => null,
  remove: async (path) => { if (isDown) throw Object.assign(new Error('Down.'), { status: 503, code: 'down' }); logins = logins.filter((l) => path.split('?')[0] !== `/accounts/${l.id}`); },
  stage: async () => ({ id: `change${staged++}` }),
};
const ads = createAds({ store, zernio, publicUrl });
// The chat's AI pauses the ad when it's asked to, suggests a picture, breaks when it's asked to, and says the same to everything else.
const words = (text) => ({ type: 'text', text });
const USAGE = { input_tokens: 100, output_tokens: 50 };
const ai = { beta: { messages: { stream({ messages, model }) {
  const hears = [];
  const last = JSON.stringify(messages.at(-1).content);
  return {
    on(event, hear) { if (event === 'text') hears.push(hear); },
    async finalMessage() {
      await null;
      if (last.includes('Break')) throw Object.assign(new Error('broke'), { status: 400 });
      if (last.includes('Pause') && !last.includes('tool_result')) return { content: [{ type: 'tool_use', id: 'use1', name: 'suggest_changes', input: { changes: [{ action: 'pause', type: 'ad', id: 'ad1' }] } }], stop_reason: 'tool_use', model, usage: USAGE };
      if (last.includes('Picture') && !last.includes('tool_result')) return { content: [{ type: 'tool_use', id: 'use2', name: 'suggest_picture', input: { ask: { prompt: 'A red bottle' } } }], stop_reason: 'tool_use', model, usage: USAGE };
      for (const part of ['It’s **', 'done** 🌮.']) hears.forEach((hear) => hear(part));
      return { content: [words('It’s **done** 🌮.')], stop_reason: 'end_turn', model, usage: USAGE };
    },
  };
} } } };
// It makes the same small picture each time, and turns down whatever has “Refuse” in it.
const reply = (body, status = 200) => new Response(Buffer.isBuffer(body) ? body : JSON.stringify(body), { status });
let refused = false;
const fal = createFal('no-key', async (url, { method, body } = {}) => {
  if (method === 'POST') { refused = body.includes('Refuse'); return reply({ response_url: `${url}/requests/1` }); }
  if (url.startsWith('https://v3b.fal.media')) return reply(Buffer.from('89504e470d0a1a0a0000', 'hex'));
  if (url.endsWith('/status')) return reply({ status: 'COMPLETED' });
  return refused ? reply({ detail: 'no' }, 422) : reply({ images: [{ url: 'https://v3b.fal.media/x.png' }] });
});
const studio = createStudio({ store, fal, folder: join(folder, 'files'), pollMs: 1 });
const chat = createChat({ store, ads, studio, ai, publicUrl, againMs: 1, mcp: createMcp({ studio, ads: { ...ads, ...ads.uncounted }, store, publicUrl }) });
// What Apple signs reads `signed|{...}` here, and Apple knows every purchase it signed. “down” is when nobody can ask it.
const bought = new Map();
const signed = (body) => `signed|${JSON.stringify({ signedDate: Date.now(), ...body })}`;
const verifyIn = (shop) => async (text) => {
  if (!text.startsWith('signed|')) throw Object.assign(new Error('not verified'), { status: 1 });
  const body = JSON.parse(text.slice(7));
  if (body.environment !== shop) throw Object.assign(new Error('another shop'), { status: 4 });
  // Of a plan, Apple tells about the newest payment.
  const id = body.expiresDate ? body.originalTransactionId : body.transactionId;
  if (id && !(bought.get(id)?.purchaseDate > body.purchaseDate)) bought.set(id, body);
  return body;
};
const appleSays = (id) => { const one = bought.get(id); if (one.isDown) throw Object.assign(new Error(), { httpStatusCode: 500 }); return one; };
const shops = (make) => ({ Production: make('Production'), Sandbox: make('Sandbox') });
const apple = createApple({
  store,
  verifier: shops((shop) => ({ verifyAndDecodeTransaction: verifyIn(shop), verifyAndDecodeRenewalInfo: verifyIn(shop) })),
  api: shops(() => ({
    getTransactionInfo: async (id) => ({ signedTransactionInfo: signed(appleSays(id)) }),
    getAllSubscriptionStatuses: async (id) => {
      const one = appleSays(id);
      const renewal = { originalTransactionId: id, environment: one.environment, productId: one.productId, autoRenewProductId: one.productId, autoRenewStatus: 1 };
      return { bundleId: one.bundleId, data: [{ lastTransactions: [{ originalTransactionId: id, status: 1, signedTransactionInfo: signed(one), signedRenewalInfo: signed(renewal) }] }] };
    },
  })),
});
// The test gives a plan without paying. Other changes only ever come from an AI too, so the test asks for them here. The same goes for connecting an AI app, and for
// which phones would get a notification.
// Whose pass it was, for after it ended.
const people = new Map();
const who = (pass) => { const id = store.accountIn(pass)?.id ?? people.get(pass); people.set(pass, id); return id; };
// The next code to the same address only goes out 25 seconds later, so the test can move the clock of sign-in.
let later = 0;
process.on('message', async ({ pass, asked, app: appName, isOnList, plan, isGone, isSuspended, wait = 0, down = isDown }) => {
  later += wait;
  isDown = down;
  if (plan) store.setPlan(who(pass), plan);
  if (isGone) { const id = who(pass); store.startDeleting(id); store.clearAccount(id); }
  if (isSuspended) store.suspend(who(pass));
  if (asked) await ads.uncounted.change(who(pass), asked);
  if (appName) store.addPass({ pass: 'refresh-pass', kind: 'refresh', account: who(pass), app: 'app1', appName, connection: 'c1', until: Date.now() + 60_000 });
  process.send({ held: true, devices: isOnList && store.devices(who(pass)).map(({ token, zone }) => [token, zone]) });
});
const entry = createEntry({ store, publicUrl, now: () => Date.now() + later, mail: async ({ to, text }) => { process.send({ to, text }); } });
const app = createApp({
  store, folder: join(folder, 'files'), publicUrl,
  ads,
  entry,
  goodbye: createGoodbye({ store, entry, ads, studio }),
  studio, chat, apple,
  site: join(import.meta.dirname, '../..'),
  oldest: '1.0.0',
});
app.listen(0, '127.0.0.1', () => process.send({ url: `http://127.0.0.1:${app.address().port}` }));
