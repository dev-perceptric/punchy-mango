import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { test } from 'node:test';
import { createApp } from './app.mjs';
import { createClaritia, createReports } from './claritia.mjs';
import { createEntry } from './entry.mjs';

const LETTER = { to: 'maya@shop.example', subject: '123456 is your code', text: 'Your code is 123456', html: '<p>123456</p>' };
const answering = (...answers) => {
  const asked = [];
  const ask = async (url, options) => { asked.push({ url, ...options, body: JSON.parse(options.body) }); const next = answers.length > 1 ? answers.shift() : answers[0]; if (next instanceof Error) throw next; return new Response(next[1] ?? '{"status":"queued"}', { status: next[0] }); };
  return { asked, mail: createClaritia({ key: 'k1', ask, wait: async () => {} }) };
};

test('a letter goes to Claritia over real HTTP with the key, the name and one address', async (t) => {
  let got; const server = createServer(async (req, res) => { const parts = []; for await (const p of req) parts.push(p); got = { path: req.url, key: req.headers.authorization, body: JSON.parse(Buffer.concat(parts)) }; res.writeHead(202).end('{"status":"queued"}'); });
  await new Promise((up) => { server.listen(0, '127.0.0.1', up); }); t.after(() => server.close());
  await createClaritia({ key: 'k1', url: `http://127.0.0.1:${server.address().port}` })(LETTER);
  assert.equal(got.path, '/api/v1/emails/send'); assert.equal(got.key, 'Bearer k1');
  const { idempotency_key: key, ...rest } = got.body; assert.ok(key); assert.deepEqual(rest, { email: 'product', from_name: 'Punchy Mango', retry_unclear: true, ...LETTER });
});

test('it tries again with the same key when Claritia is busy or silent, and stops when the answer won’t change', async () => {
  const busy = answering([503], new TypeError('no'), [202]); await busy.mail(LETTER); assert.equal(busy.asked.length, 3); assert.equal(new Set(busy.asked.map((a) => a.body.idempotency_key)).size, 1);
  const down = answering([500]); await assert.rejects(down.mail(LETTER), /answered 500/); assert.equal(down.asked.length, 3);
  const refused = answering([401, `{"error":"no ${LETTER.to}"}`]); await assert.rejects(refused.mail(LETTER), (e) => /answered 401/.test(e.message) && !e.message.includes(LETTER.to)); assert.equal(refused.asked.length, 1);
  await assert.rejects(answering([422, JSON.stringify({ error: 'no', sent: LETTER })]).mail(LETTER), { message: 'Claritia answered 422' });
  const blocked = answering([202, '{"status":"suppressed"}']); await assert.rejects(blocked.mail(LETTER), { blocked: true }); assert.equal(blocked.asked.length, 1);
  await assert.rejects(answering([202]).mail({ ...LETTER, to: 'a@b.example\r\nBcc: c@d.example' }), /bad address/);
});

test('someone whose address is blocked is told so', async () => {
  const entry = createEntry({ store: { setCode() {} }, publicUrl: 'https://p.example', mail: answering([202, '{"status":"suppressed"}']).mail });
  await assert.rejects(entry.sendCode(LETTER.to, '1.1.1.1'), (e) => e.code === 'blocked' && e.problem.includes('support@punchymango.com'));
});

test('only Claritia can report a bounce, and the address stays out of the log', async (t) => {
  const lines = []; const secret = 's1'; const reports = createReports({ secret, log: (line) => lines.push(line) });
  const app = createApp({ reports, studio: {}, store: {}, site: tmpdir(), folder: tmpdir(), publicUrl: 'https://p.example' });
  await new Promise((up) => { app.listen(0, '127.0.0.1', up); }); t.after(() => app.close());
  const raw = JSON.stringify({ type: 'email.bounced', data: { id: 'e1', to: LETTER.to } }); const now = Math.floor(Date.now() / 1000);
  const sign = (at, body = raw, by = secret) => `t=${at},v1=${createHmac('sha256', by).update(`${at}.${body}`).digest('hex')}`;
  const post = async (header, body = raw) => (await fetch(`http://127.0.0.1:${app.address().port}/claritia`, { method: 'POST', headers: header ? { 'claritia-signature': header } : {}, body })).status;
  for (const bad of [null, sign(now, raw, 'other'), sign(now - 900), sign(now, '{}'), `t=${now},v1=00`]) assert.equal(await post(bad), 401);
  assert.deepEqual(lines, []); assert.equal(await post(sign(now)), 200); assert.deepEqual(lines, ['Mail: email.bounced, Claritia id e1']);
  assert.equal(createReports({ secret: undefined })(Buffer.from(raw), sign(now)), false);
});
