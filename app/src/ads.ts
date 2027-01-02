import { queryOptions, useQuery } from '@tanstack/react-query';
import { openAuthSessionAsync } from 'expo-web-browser';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { api, Problem, samePerson } from './api';
import { askFresh } from './fresh';
import { askForAlerts } from './push';
import type { Ads, ConnectPage, Platform } from './types';

// Where the server sends people back to after a platform's page.
const RETURN = 'punchymango://connected';
const NO_PAGE = 'That sign-in page didn’t open. Try again.';
// A new ad account takes up to a minute to come through.
const LOOK_MS = 4000;
const MOST_LOOKS = 20;
// How long the platform's page takes to slide away.
const CLOSING_MS = 1000;
let pageGone: Promise<unknown> = Promise.resolve();

export const adsQuery = queryOptions({ queryKey: ['ads'], queryFn: async () => (await askFresh(() => api.get<Ads>('/api/ads'))).said });

/** What's connected. It's read again whenever the app comes back, because a platform's own app may have opened in between. */
export function useAds() {
  // Several screens can listen at the same time, and one request is enough for all of them.
  const ads = useQuery(adsQuery);
  const { refetch } = ads;
  useEffect(() => {
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') refetch({ cancelRefetch: false }); });
    return () => back.remove();
  }, [refetch]);
  // The first ad account just came in.
  const found = ads.data?.adAccounts?.length;
  const before = useRef(found);
  useEffect(() => {
    if (before.current === 0 && found) askOncePageGone();
    before.current = found;
  }, [found]);
  return ads;
}

// Ad accounts can come in while the platform's page is still open, and then there's no room for our question.
function askOncePageGone() {
  const isSame = samePerson();
  pageGone.then(() => { if (isSame()) askForAlerts(); });
}

export const isConnected = ({ logins }: Platform) => logins.length > 0 && logins.every((login) => login.ok);
export const accountsOn = ({ name }: Platform, { adAccounts }: Ads) => adAccounts.filter((account) => account.platform === name);

export const roomWords = ({ adAccounts, plan }: Ads) =>
  `Your plan has room for ${plan.adAccounts}, and you’re using ${adAccounts.filter(({ used }) => used).length}. One that was worked on keeps its place for a week.`;
/** The currencies the daily limit counts in: of what's in use, or of everything when nothing is. */
export function currenciesIn({ adAccounts = [] }: Partial<Ads>) {
  const used = adAccounts.filter((account) => account.used);
  return (used.length ? used : adAccounts).map(({ currency }) => currency);
}

/** Reads the list again every 4 seconds while a connected platform has no ad accounts, 20 times at most. */
export function useSearch({ data, refetch }: ReturnType<typeof useAds>) {
  const [looks, setLooks] = useState(0);
  const missing = data?.platforms.some((platform) => isConnected(platform) && !accountsOn(platform, data).length) ?? false;
  const searching = missing && looks < MOST_LOOKS;
  useEffect(() => {
    if (!searching) return;
    let here = true;
    const next = setTimeout(async () => {
      await refetch();
      if (here) setLooks(looks + 1);
    }, LOOK_MS);
    return () => { here = false; clearTimeout(next); };
  }, [searching, looks, refetch]);
  return { searching, notFound: missing && !searching, again: useCallback(() => setLooks(0), []) };
}

/**
 * Opens the platform's own sign-in page. The way back only says whether it failed: what's connected is up to the server.
 * The page isn't opened when it's no longer `wanted` by the time it's ready.
 */
export async function connectPlatform(id: string, wanted = () => true): Promise<'done' | 'closed' | 'failed'> {
  const { url } = await api.post<ConnectPage>('/api/ads/connect', { platform: id, app: true });
  if (!wanted()) return 'closed';
  if (!/^https:\/\//i.test(url)) throw new Problem(NO_PAGE, 0);
  const page = openAuthSessionAsync(url, RETURN);
  pageGone = page.catch(() => {}).then(() => new Promise((done) => setTimeout(done, CLOSING_MS)));
  const back = await page.catch(() => { throw new Problem(NO_PAGE, 0); });
  if (back.type !== 'success') return 'closed';
  return /[?&]error\b/.test(back.url) ? 'failed' : 'done';
}
