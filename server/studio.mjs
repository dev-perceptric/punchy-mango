// Takes an ask, charges for it, has fal make it and keeps the finished file. Whatever fails gives the credit back.
import { randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { FalError } from './fal.mjs';
import { centsFor, listed, MARKUP, readAsk } from './models.mjs';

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

const SORRY = { refused: 'The model turned this one down. Try saying it another way.', broke: 'That didn’t work. Try again in a minute.', lost: 'The server restarted before this began.', slow: 'It took too long, so we stopped it.' };
const NO = { not_enough: 'You need more credit for this.', too_many: `You have ${MOST_WORKING} going already. Let one finish first.`, daily: 'The studio has hit its daily limit. It opens again within a day.' };
const no = (code, problem) => Object.assign(new Error(problem), { problem, code });

export const createStudio = ({ store, fal, folder, markup = MARKUP, dailyUsd = 50, pollMs = 2500 }) => {
  mkdirSync(folder, { recursive: true });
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

  const make = async (id, job, next) => {
    const until = Date.now() + LONGEST_MS;
    try {
      let address = job ?? await fal.start(next.first);
      store.setJob(id, address);
      let url = await finished(address, until);
      if (next?.then) {
        address = await fal.start(next.then(url));
        store.setJob(id, address);
        url = await finished(address, until);
      }
      const bytes = await fal.download(url);
      const type = typeOf(bytes);
      if (!type) throw new FalError(false, 'unknown file');
      const name = `${randomBytes(18).toString('hex')}.${type}`;
      await writeFile(join(folder, name), bytes);
      if (store.finish(id, name, MIME[type]) === 0) await rm(join(folder, name), { force: true });
    } catch (error) { store.fail(id, error.refused ? SORRY.refused : error.message === 'slow' ? SORRY.slow : SORRY.broke); }
  };
  const go = (id, ...rest) => { const work = make(id, ...rest).finally(() => running.delete(id)); running.set(id, work); return work; };

  const shown = (row) => row && { id: row.id, kind: row.kind, model: row.model, status: row.status, cents: row.cents, refunded: Boolean(row.refunded), problem: row.problem, file: row.file ? `/files/${row.file}` : null, mime: row.mime, at: row.created_at };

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

  return {
    models: () => listed(markup),
    price: (body) => { const { model, ask } = readAsk(body); return centsFor(model.usd(ask), markup); },
    async make(account, body) {
      if (!fal) throw no('off', 'The studio isn’t switched on yet.');
      const { model, ask } = readAsk(await withOwnPictures(account, body));
      const usd = model.usd(ask);
      const started = store.start({ account, kind: model.kind, model: model.id, cents: centsFor(usd, markup), usd }, { mostWorking: MOST_WORKING, dailyUsd });
      if (!started.ok) throw no(started.why, NO[started.why]);
      void go(started.id, null, { first: model.order(ask), then: model.then && ((sound) => model.then(ask, sound)) });
      return { creation: shown(store.get(account, started.id)), cents: started.cents };
    },
    get: (account, id) => shown(store.get(account, id)),
    list: (account) => store.list(account).map(shown),
    // The finished file itself, for putting it in an ad.
    async fileOf(account, id) { const row = store.get(account, id); return row?.file ? { name: `ad.${row.file.split('.').pop()}`, type: row.mime, bytes: await readFile(join(folder, basename(row.file))) } : null; },
    // Waits a while for one to finish, for callers that can't ask again soon.
    async waitFor(account, id, ms) { if (store.get(account, id) && running.has(id)) await Promise.race([running.get(id), wait(ms)]); return shown(store.get(account, id)); },
    async remove(account, id) { const row = store.remove(account, id); if (row?.file) await rm(join(folder, basename(row.file)), { force: true }); return Boolean(row); },
    // After a restart: goes on with what fal is still making, and gives back the credit for what never began.
    // A talking video whose voice was still being made can't go on, because its script was never stored.
    resume() { for (const row of store.working()) { if (!row.job || (row.kind === 'talking' && !row.job.includes('/avatar-6'))) store.fail(row.id, SORRY.lost); else void go(row.id, row.job); } },
    settled: () => Promise.all(running.values()),
  };
};
