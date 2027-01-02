// Takes an ask, charges for it, has fal make it and keeps the finished file. Whatever fails gives the credit back.
import { randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { FalError } from './fal.mjs';
import { sorryFor, sorryForAI, whyNot } from './filter.mjs';
import { centsFor, listed, MARKUP, readAsk } from './models.mjs';
import { SUSPENDED } from './store.mjs';

const MOST_WORKING = 6;
const LONGEST_MS = 20 * 60_000;
// News can fail a few times in a row without the job failing.
const MOST_MISSES = 5;
const MIME = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml', mp4: 'video/mp4', mp3: 'audio/mpeg', wav: 'audio/wav' };

// What the bytes are, whatever the address says.
export const typeOf = (b) => {
  const at = (from, text) => b.subarray(from, from + text.length).toString('latin1') === text;
  if (at(1, 'PNG')) return 'png';
  if (b[0] === 0xff && b[1] === 0xd8) return 'jpg';
  if (at(0, 'RIFF')) return at(8, 'WEBP') ? 'webp' : at(8, 'WAVE') ? 'wav' : null;
  if (at(4, 'ftyp')) return 'mp4';
  if (at(0, 'ID3') || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0)) return 'mp3';
  return /^\s*(<\?xml[^>]*>\s*)?(<!--.*?-->\s*)?(<!DOCTYPE[^>]*>\s*)?<svg[\s>]/s.test(b.subarray(0, 1000).toString()) ? 'svg' : null;
};

const SORRY = { refused: 'The model turned this one down. Try saying it another way.', blocked: 'The AI model’s own safety check stopped this one. Change the words or the picture and try again.', broke: 'That didn’t work. Try again in a minute.', lost: 'The server restarted before this began.', slow: 'It took too long, so we stopped it.', off: 'The studio was switched off before this was ready.' };
const NO = { not_enough: 'You need more credit for this.', too_many: `You have ${MOST_WORKING} going already. Let one finish first.`, daily: 'The studio has hit its daily limit. It opens again within a day.', deleting: 'This account is being deleted.', suspended: SUSPENDED, gone: 'That one was made, and then deleted.', price: 'The price has changed. Have a look at the new one first.', agree: 'Say yes to using AI first.' };
const no = (code, problem) => Object.assign(new Error(problem), { problem, code });

// Every text in an ask, whatever it's for. A new field is in here by itself.
export const wordsIn = ({ pictures: _, ...ask }) => Object.values(ask).filter((value) => typeof value === 'string');

export const createStudio = ({ store, fal, folder, markup = MARKUP, dailyUsd = 50, pollMs = 2500 }) => {
  mkdirSync(folder, { recursive: true });
  const drop = (file) => rm(join(folder, basename(file)), { force: true });
  const wait = (ms) => new Promise((done) => { setTimeout(done, ms).unref?.(); });
  const running = new Map();

  const finished = async (job, until) => {
    for (let misses = 0; ;) {
      if (Date.now() > until) throw new FalError(false, 'slow');
      try {
        const url = await fal.news(job);
        if (url) return url;
        misses = 0;
      } catch (error) { if (error.refused || ++misses >= MOST_MISSES) throw error; }
      await wait(pollMs);
    }
  };

  // When even this can't be written, for example on a full disk, it stays as it is and the next start settles it.
  const fail = (id, problem) => { try { store.fail(id, problem); } catch (error) { console.error('Ending a creation failed:', error.code ?? error.name); } };

  // `cutOff` is a file that was being written when the server stopped.
  const make = async (id, job, next, cutOff = null) => {
    const until = Date.now() + LONGEST_MS; let name = null;
    try {
      if (cutOff) { await drop(cutOff); store.setFile(id, null); }
      if (!fal) throw new FalError(false, 'off');
      let address = job ?? await fal.start(next.first);
      store.setJob(id, address);
      let url = await finished(address, until);
      // The account is being deleted, so nobody wants it any more.
      if (!store.setJob(id, address)) return;
      if (next?.then) {
        address = await fal.start(next.then(url));
        store.setJob(id, address);
        url = await finished(address, until);
      }
      const bytes = await fal.download(url);
      const type = typeOf(bytes);
      if (!type) throw new FalError(false, 'unknown file');
      // The name is saved first, so a file is never there without anyone knowing. It's shown once it's whole.
      name = `${randomBytes(18).toString('hex')}.${type}`; if (!store.setFile(id, name)) return;
      await writeFile(join(folder, name), bytes);
      if (store.finish(id, name, MIME[type]) === 0) await drop(name);
    } catch (error) {
      if (name) await drop(name).catch(() => {});
      fail(id, error.blocked ? SORRY.blocked : error.refused ? SORRY.refused : ['slow', 'off'].includes(error.message) ? SORRY[error.message] : SORRY.broke);
    }
  };
  const go = (id, ...rest) => { const work = make(id, ...rest).finally(() => running.delete(id)); running.set(id, work); return work; };

  const shown = (row) => row && { id: row.id, key: row.key, kind: row.kind, model: row.model, status: row.status, cents: row.cents, refunded: Boolean(row.refunded), problem: row.problem, file: row.status === 'done' && row.file ? `/files/${row.file}` : null, mime: row.mime, at: row.created_at };

  // A picture can be one made here before, given by its id.
  const withOwnPictures = async (account, body) => {
    if (!Array.isArray(body?.pictures)) return body;
    const pictures = await Promise.all(body.pictures.map(async (p) => {
      if (typeof p !== 'string' || !/^[0-9a-f-]{36}$/.test(p)) return p;
      const row = store.get(account, p);
      if (!row?.file || !['image/png', 'image/jpeg', 'image/webp'].includes(row.mime)) throw no('bad', 'That picture isn’t here any more.');
      return `data:${row.mime};base64,${(await readFile(join(folder, row.file))).toString('base64')}`;
    }));
    return { ...body, pictures };
  };

  // What a key already made, whatever became of it. Null when it's new.
  const madeWith = (account, key) => {
    const row = key === undefined ? null : store.byKey(account, key);
    if (row?.status === 'removed') throw no('gone', NO.gone);
    return row && { creation: shown(row), cents: store.balance(account), again: true };
  };

  return {
    on: Boolean(fal),
    models: () => listed(markup),
    price: (body) => { const { model, ask } = readAsk(body); return centsFor(model.usd(ask), markup); },
    // `key` is a random one for each tap, so the same tap never makes or charges twice. `cents` is the price the person saw. The
    // website sends neither. A key we know is answered first, as nothing that stops a new one matters to one that was made.
    async make(account, body, { fromApp = false } = {}) {
      const { key, cents } = body ?? {};
      if ((key !== undefined && !(typeof key === 'string' && /^[\w-]{1,100}$/.test(key))) || (cents !== undefined && !(Number.isSafeInteger(cents) && cents >= 0))) throw no('bad', 'That didn’t come through right.');
      const made = madeWith(account, key); if (made) return made;
      if (!fal) throw no('off', 'The studio isn’t switched on yet.');
      if (fromApp && !store.agreedMaking(account)) throw no('agree', NO.agree);
      const { model, ask } = readAsk(await withOwnPictures(account, body));
      // Everything that's made goes through here, so this covers the website, the app, its picture cards and AI apps.
      const why = whyNot(wordsIn(ask)); if (why) throw Object.assign(no('rules', sorryFor(why)), { forAI: sorryForAI(why) });
      const usd = model.usd(ask); const price = centsFor(usd, markup);
      if (cents !== undefined && cents !== price) throw no('price', NO.price);
      const started = store.start({ account, key, kind: model.kind, model: model.id, cents: price, usd }, { mostWorking: MOST_WORKING, dailyUsd });
      if (started.why === 'again') return madeWith(account, key);
      if (!started.ok) throw no(started.why, NO[started.why]);
      void go(started.id, null, { first: model.order(ask), then: model.then && ((sound) => model.then(ask, sound)) });
      return { creation: shown(store.get(account, started.id)), cents: started.cents };
    },
    get: (account, id) => shown(store.get(account, id)),
    // What the tap with this key made, for a card in the chat. `isGone` says that it was deleted since. Its `id` is there either way.
    madeBy(account, key) { const row = store.byKey(account, key); const isGone = row?.status === 'removed'; return { id: row?.id ?? null, creation: row && !isGone ? shown(row) : null, isGone }; },
    // Their picture with this code, the first eight letters of its id. Null when there's none or more than one.
    pictureWith(account, code) { const [row, another] = store.picturesLike(account, code); return row && !another ? { id: row.id, status: row.status === 'removed' ? 'deleted' : row.status } : null; },
    list: (account) => store.list(account).map(shown),
    // The finished file itself, for putting it in an ad.
    async fileOf(account, id) { const row = store.get(account, id); return row?.status === 'done' && row.file ? { name: `ad.${row.file.split('.').pop()}`, type: row.mime, bytes: await readFile(join(folder, basename(row.file))) } : null; },
    // Waits a while for one to finish, for callers that can't ask again soon.
    async waitFor(account, id, ms) { if (store.get(account, id) && running.has(id)) await Promise.race([running.get(id), wait(ms)]); return shown(store.get(account, id)); },
    async remove(account, id) { const row = store.remove(account, id); if (row?.file) await drop(row.file); return Boolean(row); },
    // Every file of an account that's being deleted. One with a name is done or being written now, and that's waited for. One without
    // never gets written, as nothing waits for it any more.
    async removeAll(account) { for (const { id, file } of store.filesOf(account)) { await running.get(id); await drop(file); } },
    // After a restart: goes on with what fal is still making, and gives back the credit for what never began.
    // A talking video whose voice was still being made can't go on, because its script was never stored.
    // Without the key for fal nothing can go on, so all of it ends and gives its credit back.
    resume() { for (const row of store.working()) { if (fal && (!row.job || (row.kind === 'talking' && !row.job.includes('/avatar-6')))) fail(row.id, SORRY.lost); else void go(row.id, row.job, undefined, row.file); } },
    settled: () => Promise.all(running.values()),
  };
};
