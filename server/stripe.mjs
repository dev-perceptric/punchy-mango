// Talks to Stripe over plain HTTPS, and checks that its messages really come from Stripe.
import { createHmac, timingSafeEqual } from 'node:crypto';

export const VERSION = '2026-12-16.endive';
const WAIT_MS = 30_000;
const OLD_S = 300;

export class StripeError extends Error {
  constructor(status, { message = 'Stripe didn’t answer.', code = null, type = null } = {}, request = null) { super(message); this.name = 'StripeError'; this.status = status; this.code = code; this.type = type; this.request = request; }
}

// Stripe takes forms: { a: { b: [1] } } becomes a[b][0]=1.
export const formOf = (value, name = '', out = new URLSearchParams()) => {
  if (value === undefined || value === null) return out;
  if (typeof value === 'object') for (const [key, inner] of Object.entries(value)) formOf(inner, name ? `${name}[${key}]` : key, out);
  else out.append(name, String(value));
  return out;
};

export const createStripe = (key, fetchImpl = fetch) => {
  const ask = async (method, path, values, once) => {
    const form = formOf(values); const inUrl = method === 'GET' && form.size > 0;
    let response;
    try {
      response = await fetchImpl(`https://api.stripe.com/v1${path}${inUrl ? `?${form}` : ''}`, {
        method, signal: AbortSignal.timeout(WAIT_MS), body: method === 'POST' ? form.toString() : undefined,
        headers: { Authorization: `Bearer ${key}`, 'Stripe-Version': VERSION, ...(method === 'POST' ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}), ...(once ? { 'Idempotency-Key': once } : {}) },
      });
    } catch { throw new StripeError(0); }
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new StripeError(response.status, body.error, response.headers?.get('request-id'));
    return body;
  };
  return { get: (path, values) => ask('GET', path, values), post: (path, values, once) => ask('POST', path, values, once), remove: (path) => ask('DELETE', path) };
};

// Reads one of Stripe's messages, or answers null when it isn't signed with our secret or is too old.
export const readEvent = (raw, header, secret, now = Date.now) => {
  const parts = String(header ?? '').split(',').map((p) => p.trim().split('='));
  const at = Number(parts.find(([k]) => k === 't')?.[1]);
  if (!secret || !Number.isInteger(at) || Math.abs(now() / 1000 - at) > OLD_S) return null;
  const wanted = createHmac('sha256', secret).update(`${at}.`).update(raw).digest();
  const signed = parts.some(([k, v]) => { const given = k === 'v1' ? Buffer.from(v ?? '', 'hex') : Buffer.alloc(0); return given.length === wanted.length && timingSafeEqual(given, wanted); });
  if (!signed) return null;
  try { return JSON.parse(raw.toString()); } catch { return null; }
};
