// Opens the pages ads point to and says which are broken. The addresses come from ad accounts, so this never opens anything
// inside our own network: every address, and every one it's sent on to, is looked up and checked first.
import { lookup as realLookup } from 'node:dns';
import { request } from 'node:https';
import { BlockList, isIP } from 'node:net';

const MOST_HOPS = 5;
const WAIT_MS = 12_000;
const inside = new BlockList();
for (const [net, bits] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3]]) inside.addSubnet(net, bits, 'ipv4');
export const isPublic = (address) => {
  const kind = isIP(address);
  if (kind === 4) return !inside.check(address, 'ipv4');
  // Only the range real IPv6 websites use, without the parts that carry an IPv4 address inside.
  return kind === 6 && /^[23][0-9a-f]{3}:/i.test(address) && !/^2002:|^2001:0?:/i.test(address);
};

// Node connects to exactly what this answers, so a name can't be checked as one address and opened as another.
const safeLookup = (lookup) => (host, options, done) => lookup(host, { ...options, all: true }, (error, found) => {
  if (error) return done(error);
  if (!found.length || !found.every((a) => isPublic(a.address))) return done(Object.assign(new Error('private'), { code: 'PRIVATE' }));
  return options.all ? done(null, found) : done(null, found[0].address, found[0].family);
});

const knock = (url, lookup) => new Promise((done, fail) => {
  const asked = request(url, { method: 'GET', lookup: safeLookup(lookup), timeout: WAIT_MS, headers: { 'User-Agent': 'Mozilla/5.0 (compatible; LinkCheck/1.0)', Accept: 'text/html,*/*' } }, (response) => { response.destroy(); done({ status: response.statusCode, to: response.headers.location }); });
  asked.on('timeout', () => asked.destroy(new Error('slow'))); asked.on('error', fail); asked.end();
});

// `ok` is null when it can't be told, such as a site that turns robots away.
export const checkLink = async (link, lookup = realLookup, open = knock) => {
  let url = link;
  try {
    for (let hop = 0; hop <= MOST_HOPS; hop++) {
      const at = URL.canParse(url) ? new URL(url) : null;
      if (at?.protocol === 'http:') at.protocol = 'https:';
      if (at?.protocol !== 'https:' || at.username || (at.port && at.port !== '443') || (isIP(at.hostname.replace(/^\[|\]$/g, '')) && !isPublic(at.hostname.replace(/^\[|\]$/g, '')))) return { ok: null, why: 'not a normal web page' };
      const { status, to } = await open(at, lookup);
      if (status >= 300 && status < 400 && to) { url = new URL(to, at).href; continue; }
      if (status < 400) return { ok: true };
      return [404, 410].includes(status) || status >= 500 ? { ok: false, why: `the page answers ${status}` } : { ok: null, why: `the site answered ${status} to our check` };
    }
    return { ok: false, why: 'it keeps sending people somewhere else' };
  } catch (error) {
    if (error.code === 'PRIVATE') return { ok: null, why: 'not a normal web page' };
    return error.code === 'ENOTFOUND' ? { ok: false, why: 'the website doesn’t exist' } : { ok: null, why: 'the site didn’t answer our check' };
  }
};

// Reads a small JSON page from a public address, for apps that describe themselves on the web. It never follows a redirect.
export const readJson = (address, lookup = realLookup) => new Promise((done, fail) => {
  const at = new URL(address); const host = at.hostname.replace(/^\[|\]$/g, '');
  if (at.protocol !== 'https:' || at.username || (at.port && at.port !== '443') || (isIP(host) && !isPublic(host))) { fail(new Error('address')); return; }
  const asked = request(at, { lookup: safeLookup(lookup), timeout: 6000, signal: AbortSignal.timeout(8000), headers: { 'User-Agent': 'Mozilla/5.0 (compatible; LinkCheck/1.0)', Accept: 'application/json' } }, (response) => {
    if (response.statusCode !== 200) { response.destroy(); fail(new Error('status')); return; }
    let text = ''; response.setEncoding('utf8');
    response.on('data', (part) => { text += part; if (text.length > 20_000) { response.destroy(); fail(new Error('big')); } });
    response.on('end', () => { try { done(JSON.parse(text)); } catch (error) { fail(error); } }); response.on('error', fail);
  });
  asked.on('timeout', () => asked.destroy(new Error('slow'))); asked.on('error', fail); asked.end();
});
