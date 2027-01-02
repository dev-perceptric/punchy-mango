import AsyncStorage from '@react-native-async-storage/async-storage';

import { clearEnded, keepEnded } from './ended';
import { forgetFiles } from './files';
import { readPass, removePass, writePass } from './pass';

// What the phone remembers between starts. The pass is in secure storage, which an iPhone keeps when an app is deleted.
// Normal storage goes with the app, so without this mark there, whatever is in secure storage is from an older install.
const MARK = 'installed';
const READY = '1';
// The app stopped in the middle of forgetting, or of a sign-in. The next start goes on forgetting, in the same way.
const FORGETTING = 'forgetting';
const FORGETTING_ANSWERS = 'forgetting answers';
// Whose answers and drafts are on this phone.
export const OWNER = 'owner';
// The number of their account. A new account with the same email has another one.
const ACCOUNT = 'account';
/** This phone's address for notifications, while the server may have it. */
export const DEVICE = 'device';
// That we asked about notifications, and that they were turned off here. Both are about this phone and say nothing about anyone,
// so they stay when someone signs out, and a no stays a no.
export const ALERTS_ASKED = 'alerts asked';
export const ALERTS_OFF = 'alerts off';
// That the server had Create the last time it said so. That's about the server, so it stays too.
const MAKE_ON = 'make is on';
const STAYS = [MARK, ALERTS_ASKED, ALERTS_OFF, MAKE_ON];
// The id of a deletion that may have arrived, or can still, and after it whether they were told that the account is still there.
// It also outlives a pass that ended, until it's known why.
const DELETING = 'deleting';
/** Half-typed messages are saved under names that start with this. They outlive a pass that ended, for the same person. */
export const DRAFT = 'draft:';

// The key for something that may have been started. It costs money, so this outlives signing out and works again once the same person
// is back. It has no words in it. There's one for each account, under its number, so no email stays here with it.
const OPEN_MAKE = 'open make:';

/** The pass from last time. Throws when the phone can't read it right now. */
export async function openPhone(): Promise<string | null> {
  const mark = await AsyncStorage.getItem(MARK);
  if (mark === READY) return readPass();
  if (mark) await forget({ keepDrafts: mark === FORGETTING_ANSWERS, pass: await readPass() });
  else {
    await clearEnded();
    await forget();
  }
  return null;
}

/**
 * Throws when the phone can't keep the pass, or can't clear what's there from someone else.
 * It only counts after `signedIn`: until then, the next start forgets the pass again and has it ended.
 */
export async function remember(email: string, pass: string, account?: string) {
  const [owner, known] = await Promise.all([AsyncStorage.getItem(OWNER), AsyncStorage.getItem(ACCOUNT)]);
  const isSame = owner === email && Boolean(account) && known === account;
  // One that couldn't be read at the start, or that this sign-in takes the place of.
  const old = await readPass().catch(() => null);
  if (!(await clear(isSame, old))) throw new Error('Not everything was cleared');
  // The same email only gets another number once the account before it is deleted, so nobody comes back for its key.
  if (owner === email && account && known && !isSame) await saveOpenMake(known, null);
  await writePass(pass);
  // From here on the drafts are this person's, so the next start keeps them even when `signedIn` goes wrong.
  await AsyncStorage.multiSet([[OWNER, email], ...(account ? [[ACCOUNT, account] as [string, string]] : []), [MARK, FORGETTING_ANSWERS]]);
}
export const signedIn = () => AsyncStorage.setItem(MARK, READY);

/** Never throws, and answers whether all of it worked. A `pass` that the server may still know moves to the ones waiting to be ended there. */
export async function forget({ keepDrafts = false, pass = null as string | null } = {}) {
  const worked = await clear(keepDrafts, pass);
  if (worked) await AsyncStorage.setItem(MARK, READY).catch(() => {});
  return worked;
}

/** Whose open key it is. Only a server from before account numbers leaves it at the email. */
export const readPayer = async () => (await AsyncStorage.getItem(ACCOUNT)) ?? readOwner();

/** The account is gone, so the key that outlives signing out goes too. */
export async function forgetAccount() {
  const payer = await readPayer().catch(() => null);
  if (payer) await saveOpenMake(payer, null);
  return forget();
}

/** Leaves the mark on forgetting. */
async function clear(keepDrafts: boolean, pass: string | null) {
  // Once everything had to go, a later reason to keep drafts doesn't bring them back.
  const keep = keepDrafts && (await AsyncStorage.getItem(MARK).catch(() => null)) !== FORGETTING;
  const marked = await AsyncStorage.setItem(MARK, keep ? FORGETTING_ANSWERS : FORGETTING).then(() => true, () => false);
  // Being signed out on this phone comes first, so this going wrong stops nothing.
  if (pass) await keepEnded(pass).catch(() => {});
  const done = await Promise.allSettled([removePass(), forgetAnswers(keep), forgetFiles()]);
  return marked && done.every(({ status }) => status === 'fulfilled');
}

async function forgetAnswers(keepDrafts: boolean) {
  const keys = await AsyncStorage.getAllKeys();
  await AsyncStorage.multiRemove(keys.filter((key) => !STAYS.includes(key) && !key.startsWith(OPEN_MAKE) && !(keepDrafts && ([OWNER, ACCOUNT, DELETING].includes(key) || key.startsWith(DRAFT)))));
}

/** Neither throws: without this, the tab only comes a little later. */
export const readMakeOn = () => AsyncStorage.getItem(MAKE_ON).then((kept) => kept !== null, () => false);
export const saveMakeOn = (isOn: boolean) => (isOn ? AsyncStorage.setItem(MAKE_ON, '1') : AsyncStorage.removeItem(MAKE_ON)).catch(() => {});

const SAID = ' said';
export const noteDeletion = (id: string, isSaid: boolean) => AsyncStorage.setItem(DELETING, id + (isSaid ? SAID : ''));
/** Never throws: what stays is only looked into once more at the next start. */
export const forgetDeletion = () => AsyncStorage.removeItem(DELETING).catch(() => {});
export const readDeletion = () => AsyncStorage.getItem(DELETING).then((kept) => (kept ? { id: kept.replace(SAID, ''), isSaid: kept.endsWith(SAID) } : null), () => null);

/** A message that isn't sent yet. `key` is there once it was tried, so the same words never count twice. */
export type Draft = { text: string; key?: string };
/** Where the draft for a chat that doesn't exist yet is kept. */
export const NEW_CHAT = 'new';
const OPEN_CHAT = 'open chat';
type KeptDraft = Draft & { owner: string };

/** Who the drafts are for. Ask once, when they come in: later it can be someone else. */
export const readOwner = () => AsyncStorage.getItem(OWNER);

async function readKept(owner: string, chat: string): Promise<Draft | null> {
  try {
    const kept = JSON.parse((await AsyncStorage.getItem(DRAFT + chat)) ?? 'null') as KeptDraft | null;
    return kept?.owner === owner && typeof kept.text === 'string' ? { text: kept.text, ...(kept.key && { key: kept.key }) } : null;
  } catch {
    return null;
  }
}

// One after the other, so the last thing typed is what stays.
let writing: Promise<unknown> = Promise.resolve();
function inLine(work: () => Promise<void>) {
  const done = writing.then(work).catch(() => {});
  writing = done;
  return done;
}

/** Only answers what's from this `owner`. Never throws. */
export const readDraft = (owner: string, chat: string) => writing.then(() => readKept(owner, chat));

/** `isWaiting` is true while nobody knows whether it was started. */
export type OpenMake = { key: string; isWaiting: boolean };
/** Throws when the phone can't read it, because then nobody knows whether there's one. */
export async function readOpenMake(owner: string): Promise<OpenMake | null> {
  await writing;
  const kept = await AsyncStorage.getItem(OPEN_MAKE + owner);
  try {
    const { key, isWaiting } = JSON.parse(kept ?? '{}') as Partial<OpenMake>;
    return typeof key === 'string' && key ? { key, isWaiting: isWaiting === true } : null;
  } catch {
    return null;
  }
}
/** Never throws, so read it back where it has to be there. */
export const saveOpenMake = (owner: string, open: OpenMake | null) => inLine(() => (open ? AsyncStorage.setItem(OPEN_MAKE + owner, JSON.stringify(open)) : AsyncStorage.removeItem(OPEN_MAKE + owner)));

/** Nobody waits for it any more. Only when it's still there: the account can be deleted by now, and the key with it. Never throws. */
export const restOpenMake = (owner: string, key: string) => inLine(async () => {
  if (await AsyncStorage.getItem(OPEN_MAKE + owner)) await AsyncStorage.setItem(OPEN_MAKE + owner, JSON.stringify({ key, isWaiting: false } satisfies OpenMake));
});

async function write(owner: string, chat: string, draft: Draft | null) {
  const name = DRAFT + chat;
  if (!draft?.text) return AsyncStorage.removeItem(name);
  await AsyncStorage.setItem(name, JSON.stringify({ owner, ...draft } satisfies KeptDraft));
  // They may have signed out just before this was written.
  if ((await readOwner()) !== owner) await AsyncStorage.removeItem(name);
}

/** Never throws: without this, there's only nothing filled in at the next start. */
export const saveDraft = (owner: string, chat: string, draft: Draft | null) => inLine(() => write(owner, chat, draft));

/**
 * Puts what was typed in a chat, and `more`, with what's already typed for a new one. Without `from` it was typed for a new one, and
 * the chat its key led to is gone. So the key goes too, or the message could never be sent again.
 */
export const moveDraft = (owner: string, from: string | null, more = '') => inLine(async () => {
  const [old, kept] = await Promise.all([from ? readKept(owner, from) : null, readKept(owner, NEW_CHAT)]);
  const texts = [...new Set([kept?.text, old?.text, more].map((text) => text?.trim()).filter(Boolean))];
  await write(owner, NEW_CHAT, { text: texts.join('\n\n'), ...(from && kept?.key && texts.length === 1 && { key: kept.key }) });
  if (from) await write(owner, from, null);
});

/** The chat that was open last, so the app opens where someone left it. */
export const readOpenChat = async (owner: string) => (await readDraft(owner, OPEN_CHAT))?.text ?? null;
export const saveOpenChat = (owner: string, chat: string | null) => saveDraft(owner, OPEN_CHAT, chat ? { text: chat } : null);
