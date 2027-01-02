import * as SecureStore from 'expo-secure-store';

// The iPhone's secure storage. What's here can only be read while the phone is unlocked, and isn't copied to a new phone.
const PASS = 'pass';
const ENDED = 'ended';
const kept = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };

export const readPass = () => SecureStore.getItemAsync(PASS);
export const writePass = (pass: string) => SecureStore.setItemAsync(PASS, pass, kept);
export const removePass = () => SecureStore.deleteItemAsync(PASS);

/** Passes that are only waiting to be ended on the server. Used by ended.ts and nothing else. */
export const readEnded = () => SecureStore.getItemAsync(ENDED);
export const writeEnded = (list: string) => SecureStore.setItemAsync(ENDED, list, kept);
export const removeEnded = () => SecureStore.deleteItemAsync(ENDED);
