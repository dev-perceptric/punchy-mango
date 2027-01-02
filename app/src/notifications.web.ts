// Only for looking at screens in a browser, which has none of this. Files ending in .web.ts never go into an iPhone build.
import type { Permission } from './notifications';

const now = () => (window.sessionStorage.getItem('web-look-alerts') ?? 'ask') as Permission;
const nothing = { remove: () => {} };
export const readPermission = async () => now();
export const askPermission = async () => now();
export const register = async () => ({ type: 'web', data: 'look' });
export const unregister = () => {};
export const readAddress = async () => 'ExponentPushToken[look]';
export const onNewAddress = () => nothing;
export const showWhen = () => {};
export const clearShown = async () => {};
export const onTap = () => nothing;
