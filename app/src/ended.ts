import { endPass } from './api';
import { readEnded, removeEnded, writeEnded } from './pass';

// Passes of people who signed out while the server couldn't be told. They're only ever used to end them there.
const MOST = 5;

// One change to the list at a time, or one could undo another.
let changing: Promise<unknown> = Promise.resolve();
function change(next: (list: string[]) => string[]) {
  const changed = changing.then(async () => {
    const before = await read();
    const after = next(before);
    if (after.length) await writeEnded(JSON.stringify(after));
    else if (before.length) await removeEnded();
  });
  changing = changed.catch(() => {});
  return changed;
}

async function read(): Promise<string[]> {
  const kept = await readEnded();
  try {
    return kept ? JSON.parse(kept) : [];
  } catch {
    return [];
  }
}

export const keepEnded = (pass: string) => change((list) => [...list.filter((one) => one !== pass), pass].slice(-MOST));
/** Never throws. What couldn't be removed is asked about once more later, which does no harm. */
export const dropEnded = (pass: string) => change((list) => list.filter((one) => one !== pass)).catch(() => {});
export const clearEnded = () => removeEnded();

/** Ends a pass nobody uses, right away if it can. Never throws. */
export async function endUnused(pass: string) {
  const ending = endPass(pass);
  await keepEnded(pass).catch(() => {});
  if (await ending) await dropEnded(pass);
}

/** Tries all that are waiting. Never throws: a phone that's locked or has no signal tries again later. */
export async function endWaiting() {
  const waiting = await read().catch(() => []);
  await Promise.all(waiting.map(async (pass) => { if (await endPass(pass)) await dropEnded(pass); }));
}
