// Sends email through Claritia, our own email service, and hears back when one bounces. The address it comes from is set in Claritia.
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { addressOf } from './mail.mjs';

const WAIT_MS = 8000;
const FRESH_S = 300;
const pause = (ms) => new Promise((done) => { setTimeout(done, ms); });

// Every try carries the same key, so a person never gets one email twice from one ask.
export const createClaritia = ({ key, url = 'https://app.tryclaritia.com', name = 'Punchy Mango', tries = 3, ask = fetch, wait = pause }) => async ({ to, subject, text, html }) => {
  if (addressOf(to) !== to) throw new Error('bad address');
  // For a code, sending again is better than not knowing.
  const body = JSON.stringify({ email: 'product', from_name: name, to, subject, text, html, retry_unclear: true, idempotency_key: randomUUID() });
  for (let n = 1; ; n += 1) {
    let problem; let final = false;
    try {
      const res = await ask(`${url}/api/v1/emails/send`, { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body, signal: AbortSignal.timeout(WAIT_MS) });
      const said = await res.text();
      if (res.ok && !/"status"\s*:\s*"suppressed"/.test(said)) return;
      // An address that bounced or reported us before. Trying again wouldn't change it.
      if (res.ok) throw Object.assign(new Error('mail blocked'), { blocked: true });
      // Only the number, as the words can repeat the email with the code in it. They're in Claritia's Logs.
      problem = `Claritia answered ${res.status}`;
      final = res.status < 500 && ![408, 409, 429].includes(res.status);
    } catch (error) {
      if (error.blocked) throw error;
      problem = `Claritia didn't answer: ${error.name}`;
    }
    if (final || n >= tries) throw new Error(problem);
    await wait(1000 * n);
  }
};

// Claritia tells us when an email couldn't arrive. Only its id is written down: the address is in Claritia's Logs. Answers whether it was really Claritia.
export const createReports = ({ secret, now = Date.now, log = console.error }) => (raw, header) => {
  const t = /(?:^|,)t=(\d+)/.exec(header ?? '')?.[1];
  if (!secret || !t || Math.abs(now() / 1000 - Number(t)) > FRESH_S) return false;
  const want = createHmac('sha256', secret).update(`${t}.`).update(raw).digest();
  if (![...header.matchAll(/v1=([0-9a-f]+)/g)].some(([, hex]) => { const got = Buffer.from(hex, 'hex'); return got.length === want.length && timingSafeEqual(got, want); })) return false;
  let told = null; try { told = JSON.parse(raw.toString()); } catch { return false; }
  if (/^email\.(bounced|complained|suppressed|failed)$/.test(told?.type ?? '')) log(`Mail: ${told.type}, Claritia id ${told.data?.id ?? 'unknown'}`);
  return true;
};
