import Constants from 'expo-constants';

// Set in app.config.ts.
const { server, appStoreId, eas } = Constants.expoConfig!.extra as { server: string; appStoreId?: string; eas?: { projectId?: string } };
export const SERVER = server;
export const APP_STORE_PAGE = appStoreId ? `https://apps.apple.com/app/id${appStoreId}` : null;
/** Where someone cancels what they pay for through Apple. */
export const APPLE_SUBSCRIPTIONS = 'https://apps.apple.com/account/subscriptions';
export const VERSION = Constants.expoConfig!.version;
/** Expo's number for this app. Without it there are no notifications. */
export const PROJECT_ID = eas?.projectId;
