import { openBrowserAsync } from 'expo-web-browser';

import { SERVER } from './server';

/** Opens one of our own pages inside the app. With `?app` they have no links to our prices, which Apple doesn't allow. It only fails when a page is already open. */
export const readPage = (page: '/terms' | '/privacy' | '/refunds') => { openBrowserAsync(`${SERVER}${page}?app`).catch(() => {}); };
