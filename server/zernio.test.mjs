import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createZernio } from './zernio.mjs';

const setUp = (answer, status = 200) => {
  const sent = [];
  return { sent, zernio: createZernio('sk_secret', async (url, init) => { sent.push({ url, ...init, body: init.body && JSON.parse(init.body) }); return new Response(JSON.stringify(answer), { status }); }) };
};
const post = { platform: 'instagram', accountId: 'a1', image: 'https://x.example/a.jpg', words: 'Hello' };

test('connecting sends the platform and profile, and keeps the key in the header', async () => {
  const { sent, zernio } = setUp({ id: 'c1', authUrl: 'https://i.example' }, 201);
  assert.equal((await zernio.connect('instagram', 'p1')).authUrl, 'https://i.example');
  assert.equal(sent[0].url, 'https://api.zernio.com/v2/connections'); assert.equal(sent[0].headers.Authorization, 'Bearer sk_secret');
  assert.deepEqual(sent[0].body, { platform: 'instagram', profileId: 'p1' });
});

test('sending the same post again uses the same key, and a different post doesn’t', async () => {
  const { sent, zernio } = setUp({ id: 'x' }, 202);
  await zernio.publish(post); await zernio.publish(post); await zernio.publish({ ...post, words: 'Other' });
  const keys = sent.map((r) => r.headers['Idempotency-Key']);
  assert.equal(keys[0], keys[1]); assert.notEqual(keys[0], keys[2]);
  assert.deepEqual(sent[0].body.mediaItems, [{ type: 'image', url: post.image }]); assert.equal(sent[0].body.publishNow, true);
});

test('a refusal says why without the key, and a bad picture link is never sent', async () => {
  const { sent, zernio } = setUp({ error: { code: 'not_allowed', message: 'No.' } }, 403);
  await assert.rejects(zernio.accounts(), (e) => e.code === 'not_allowed' && e.message === 'No.' && !JSON.stringify(e).includes('sk_secret'));
  assert.throws(() => zernio.publish({ ...post, image: 'http://x.example/a.jpg' }), { code: 'bad_image' }); assert.equal(sent.length, 1);
});
