import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { api, BROKE, inTime, onPersonSwitch, Problem, samePerson } from './api';
import { askPermission, clearShown, onNewAddress, readAddress, readPermission, register, showWhen, unregister, type Native, type Permission } from './notifications';
import { ALERTS_ASKED, ALERTS_OFF, DEVICE } from './phone';
import { PROJECT_ID } from './server';

// Notifications for this phone. The server ties the phone's address to the app's pass, so it's sent after every sign-in.
// What someone said no to isn't asked again: that and “off” stay on the phone, whoever signs in next.

const ADDRESS_MS = 30_000;
// A sheet shows within a second. After this long the iPhone refused it.
const SHOW_MS = 5_000;
const NO_ADDRESS = 'We couldn’t turn on notifications. Try again.';

type Alerts = {
  /** What the iPhone says, or null before it's known. */
  permission: Permission | null;
  /** Turned off in the app. */
  isOff: boolean;
  /** Why the server doesn't know about this phone. */
  problem: string;
  /** Our own short question is on the screen. */
  isAsking: boolean;
  /** A notification was tapped, and Ads isn’t open yet. */
  isTapped: boolean;
};
let alerts: Alerts = { permission: null, isOff: false, problem: '', isAsking: false, isTapped: false };
const readers = new Set<() => void>();
function write(next: Partial<Alerts>) {
  alerts = { ...alerts, ...next };
  readers.forEach((reader) => reader());
}
const subscribe = (reader: () => void) => { readers.add(reader); return () => { readers.delete(reader); }; };
const useStore = () => useSyncExternalStore(subscribe, () => alerts);

// Whether someone is really in: a pass is already in use a little before that.
let isIn = false;
// The address the server has, or may have when its answer got lost.
let device: string | null = null;
// The address and time zone the server surely has from this person, since the app started.
let sent: string | null = null;
// The notifications that come in are for this person: the server had this phone from them, and they weren't turned off since.
let isOurs = false;
// The address at Apple that `sent` belongs to.
let native: string | null = null;
// A good moment to ask came by, and our question hasn't shown yet.
let isDue = false;
let refused: ReturnType<typeof setTimeout> | undefined;
// One thing at a time, so turning off is never overtaken by turning on.
let line: Promise<unknown> = Promise.resolve();
function inTurn<T>(work: (isSame: () => boolean) => Promise<T>) {
  const isSame = samePerson();
  const done = line.then(() => work(isSame));
  line = done.catch(() => {});
  return done;
}

onPersonSwitch((hasPass) => {
  const wasIn = isIn;
  isIn = false;
  device = null;
  sent = null;
  isOurs = false;
  native = null;
  isDue = false;
  clearTimeout(refused);
  line = Promise.resolve();
  write({ isAsking: false, problem: '' });
  // The server may not hear about this for a while, so the phone itself stops listening.
  if (!hasPass) unregister();
  // The ones on the lock screen are about the last person's ads.
  if (wasIn) clearShown().catch(() => {});
});
showWhen(() => isIn && isOurs);

/** This phone's address, to take it off the list when signing out. Ask before the pass is out of use. */
export const thisDevice = () => device;

/** Keeps the address, for when it has to be taken off after the app was closed. */
async function keep(address: string, isSame: () => boolean) {
  device = address;
  await AsyncStorage.setItem(DEVICE, address).catch(() => {});
  // Signing out may have cleared the phone just before this was written.
  if (!isSame()) await AsyncStorage.removeItem(DEVICE).catch(() => {});
}

const zoneNow = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

async function findAddress(isSame: () => boolean, moved?: Native) {
  const now = moved ?? await register();
  if (!isSame()) return null;
  const address = await readAddress(PROJECT_ID!, now);
  if (isSame()) return { address, apple: now.data };
  // Asking Expo has the package register this phone again at the next start. That's only right while somebody is in.
  if (!isIn) unregister();
  return null;
}

async function add(isSame: () => boolean, moved?: Native) {
  const zone = zoneNow();
  // Apple also tells about the address that was just asked for.
  if (moved ? moved.data === native : device && sent === `${device} ${zone}`) return;
  const was = sent;
  // Until all of this worked, the next try starts from the beginning.
  sent = null;
  native = null;
  const found = await inTime(findAddress(isSame, moved), ADDRESS_MS).catch(() => { throw new Problem(NO_ADDRESS, 0); });
  if (!found || !isSame()) return;
  const { address, apple } = found;
  const now = `${address} ${zone}`;
  if (was === now) {
    sent = was;
    native = apple;
    return;
  }
  const old = device ?? await AsyncStorage.getItem(DEVICE).catch(() => null);
  if (!isSame()) return;
  // Kept first: when the answer gets lost, the server may know it all the same.
  await keep(address, isSame);
  if (!isSame()) return;
  await api.post('/api/devices', { token: address, zone });
  if (!isSame()) return;
  sent = now;
  isOurs = true;
  native = apple;
  write({ problem: '' });
  if (old && old !== address) await api.remove('/api/devices', { token: old }).catch(() => {});
}

async function takeOff(isSame: () => boolean) {
  const address = device ?? await AsyncStorage.getItem(DEVICE).catch(() => null);
  if (!address || !isSame()) return;
  sent = null;
  await api.remove('/api/devices', { token: address });
  if (!isSame()) return;
  isOurs = false;
  device = null;
  await AsyncStorage.removeItem(DEVICE).catch(() => {});
}

const wordsOf = (error: unknown) => (error instanceof Problem ? error.message : BROKE);

/** Reads what the iPhone says now, and brings the server's list in line with it. Never throws. */
export const checkAlerts = (moved?: Native) => inTurn(async (isSame) => {
  if (!PROJECT_ID) return;
  const [permission, off] = await Promise.all([readPermission(), AsyncStorage.getItem(ALERTS_OFF)]);
  const isOff = off !== null;
  if (!isSame()) return;
  write({ permission, isOff });
  if (!isIn) return;
  if (permission === 'yes' && !isOff) await add(isSame, moved).catch((error) => { if (isSame()) write({ problem: wordsOf(error) }); });
  // Turned off in Settings. When this doesn't arrive, it goes again the next time.
  else await takeOff(isSame);
}).catch(() => {});

/** Called when someone comes in. */
export function startAlerts() {
  isIn = true;
  checkAlerts();
}

/** Someone said yes. The iPhone only asks the first time. Throws when the server couldn't be told. */
export const turnOnAlerts = () => inTurn(async (isSame) => {
  if (!PROJECT_ID) return;
  const permission = await askPermission();
  if (!isSame()) return;
  write({ permission, problem: '' });
  if (permission !== 'yes') return;
  await AsyncStorage.removeItem(ALERTS_OFF);
  if (!isSame()) return;
  write({ isOff: false });
  await add(isSame).catch((error) => {
    if (isSame()) write({ problem: wordsOf(error) });
    throw error;
  });
});

/** Takes this phone off the server's list. Throws when the server couldn't be told, and then they're still on. */
export const turnOffAlerts = () => inTurn(async (isSame) => {
  await takeOff(isSame);
  if (!isSame()) return;
  await AsyncStorage.setItem(ALERTS_OFF, '1');
  write({ isOff: true, problem: '' });
});

/** Shows our own short question, once ever, and only when the iPhone hasn't asked yet. Never throws. */
export const askForAlerts = () => inTurn(async (isSame) => {
  if (!PROJECT_ID || !isIn || alerts.isAsking) return;
  isDue = false;
  if (await AsyncStorage.getItem(ALERTS_ASKED) || (await readPermission()) !== 'ask' || !isSame()) return;
  // An iPhone shows one sheet at a time, and says nothing when it refuses ours. Then it's asked when they're back in the app.
  isDue = true;
  write({ isAsking: true });
  refused = setTimeout(() => write({ isAsking: false }), SHOW_MS);
}).catch(() => {});
/** Our question really shows. Only now it's used up. */
export function askShown() {
  isDue = false;
  clearTimeout(refused);
  AsyncStorage.setItem(ALERTS_ASKED, '1').catch(() => {});
}
/** They answered it. */
export function stopAsking() {
  askShown();
  write({ isAsking: false });
}
/** Someone is back in the app. */
export function askIfDue() {
  if (isDue) askForAlerts();
}

/**
 * A notification was tapped. It always means Ads, for whoever is signed in. What's in the notification is never used:
 * it can be about someone who used this phone before, and an address in it could lead anywhere.
 */
export function openFrom(_notification?: unknown) {
  write({ isTapped: true });
}
export const tapDone = () => write({ isTapped: false });

export { onNewAddress };

/** `unready` is an app without Expo's number, and `blocked` a no that only the iPhone's Settings can change. */
export function useAlerts() {
  const { permission, isOff, problem, isAsking, isTapped } = useStore();
  const state = !PROJECT_ID ? 'unready' : permission === null ? 'loading' : permission === 'no' ? 'blocked' : permission === 'yes' && !isOff ? 'on' : 'off';
  return { state, problem, isAsking, isTapped } as const;
}
