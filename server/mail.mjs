// Sends one short email at a time over SMTP, always encrypted. The words are ours, so they need little care. The address isn't.
import { randomUUID } from 'node:crypto';
import { connect } from 'node:tls';

const WAIT_MS = 20_000;
const ADDRESS = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
// The address in the one way we keep it, or null when it isn't one.
export const addressOf = (value) => { const a = typeof value === 'string' ? value.trim().toLowerCase() : ''; return a.length <= 254 && ADDRESS.test(a) ? a : null; };

const b64 = (value) => Buffer.from(value).toString('base64');
const lines = (value) => b64(value).replace(/.{76}/g, '$&\r\n');
const letter = ({ from, name, to, subject, text, html }) => {
  const edge = `m${randomUUID().replaceAll('-', '')}`;
  const part = (type, body) => `--${edge}\r\nContent-Type: ${type}; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n${lines(body)}\r\n`;
  return [`From: ${name} <${from}>`, `To: <${to}>`, `Subject: =?utf-8?B?${b64(subject)}?=`, `Date: ${new Date().toUTCString().replace('GMT', '+0000')}`, `Message-ID: <${randomUUID()}@${from.split('@')[1]}>`, 'MIME-Version: 1.0', 'Auto-Submitted: auto-generated', `Content-Type: multipart/alternative; boundary="${edge}"`, '', `${part('text/plain', text)}${part('text/html', html)}--${edge}--`].join('\r\n');
};

export const createMail = ({ host, port = 465, user, password, from = user, name = 'Punchy Mango', open = connect }) => async ({ to, subject, text, html }) => {
  if (addressOf(to) !== to) throw new Error('bad address');
  const socket = open({ host, port, servername: host });
  try {
    socket.setTimeout(WAIT_MS, () => socket.destroy(new Error('mail slow')));
    let held = ''; let failed = null; let ready = null;
    // An answer can take several lines. The last one has a space after its number.
    const next = () => { const end = /^(\d{3})(?: .*)?\r\n/m.exec(held); if (end && ready) { const { done } = ready; ready = null; held = held.slice(end.index + end[0].length); done(Number(end[1])); } else if (failed && ready) { const { fail } = ready; ready = null; fail(failed); } };
    socket.setEncoding('utf8'); socket.on('data', (data) => { held += data; next(); });
    for (const event of ['error', 'close']) socket.on(event, (error) => { failed ??= error instanceof Error ? error : new Error('mail closed'); next(); });
    const say = async (line, wanted) => { const answer = new Promise((done, fail) => { ready = { done, fail }; next(); }); if (line !== null) socket.write(`${line}\r\n`); const code = await answer; if (code !== wanted) throw new Error(`mail refused ${code}`); };
    await say(null, 220);
    await say(`EHLO ${from.split('@')[1]}`, 250);
    await say(`AUTH PLAIN ${b64(`\0${user}\0${password}`)}`, 235);
    await say(`MAIL FROM:<${from}>`, 250);
    await say(`RCPT TO:<${to}>`, 250);
    await say('DATA', 354);
    await say(`${letter({ from, name, to, subject, text, html })}\r\n.`, 250);
    socket.write('QUIT\r\n');
  } finally { socket.end(); }
};
