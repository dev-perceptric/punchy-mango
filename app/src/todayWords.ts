import { BROKE, showable, type Problem } from './api';
import { listed } from './say';
import type { Ads, TodayAnswer } from './types';

// What Home and Ads both say.
export const ASLEEP = 'We disconnected your ad accounts because nobody used them for two weeks. Your ads kept running. Connect them again.';

type Asked<T> = { data?: T; error: Error | null };
/** What went wrong with loading, each thing once. A pass that ended has its own words on Welcome. */
export function problemsIn(today: Asked<TodayAnswer>, changes: Asked<unknown>, ads: Asked<Ads>) {
  const unread = today.data?.problem && (showable(today.data.problem) ?? BROKE);
  const wordsOf = (error: Error | null) => (error && (error as Problem).status !== 401 ? error.message : '');
  const found = [today.error ? wordsOf(today.error) : unread, wordsOf(changes.error)].filter(Boolean) as string[];
  // What's connected only matters when nothing else says why there's nothing to show.
  if (!found.length && !today.data?.totals?.length && wordsOf(ads.error)) found.push(wordsOf(ads.error));
  return [...new Set(found)];
}

/** The server only names platforms, so with several ad accounts on one, some of them can still be in the numbers. */
export function missingWords(missing: string[], platforms: string[], hasNumbers: boolean) {
  const names = listed(missing);
  if (!hasNumbers) return `${names} didn’t answer, so there are no numbers yet.`;
  if (missing.some((name) => platforms.filter((platform) => platform === name).length > 1)) return `Not every ad account on ${names} answered, so these numbers aren’t complete.`;
  return missing.length > 1 ? `${names} didn’t answer, so they aren’t in these numbers.` : `${names} didn’t answer, so it isn’t in these numbers.`;
}
