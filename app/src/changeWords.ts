import { showable } from './api';
import type { Change } from './types';
import { LOGOS } from './ui/logos';

// The website's words.
export const STATUS: Record<Exclude<Change['status'], 'waiting'>, string> = {
  done: 'Done',
  failed: 'Didn’t work',
  dropped: 'You said no',
  unknown: 'Not sure it worked',
  sending: 'Being sent',
  old: 'Too old to send',
};
const PLATFORMS = new Set(Object.values(LOGOS).map(({ name }) => name));

/** The server puts the platform's name before the change, as in “Meta: Pause the ad “Old banner””. */
export function partsOf(text: string): { platform: string | null; words: string } {
  const end = text.indexOf(': ');
  const platform = text.slice(0, end);
  return end > 0 && PLATFORMS.has(platform) ? { platform, words: text.slice(end + 2) } : { platform: null, words: text };
}

// For a server that doesn't say which changes can spend, its words do. Only what surely spends nothing goes without the warning.
const SPENDS_NOTHING = /^(Pause the |Make the campaign “[^]*”, paused|Add the ad “[^]*”, paused|Make the lead form |Send “|Rewrite “)/;
const BUDGET = /^Change the daily budget of [^]* from (\S[^]*?) to ([^]*)$/;
const amountIn = (words: string) => parseFloat(words.replace(/[^\d.]/g, ''));
export function canSpend({ text, costs }: Pick<Change, 'text' | 'costs'>) {
  if (typeof costs === 'boolean') return costs;
  const { words } = partsOf(text);
  const [, from, to] = BUDGET.exec(words) ?? [];
  if (from && to) return !(amountIn(to) <= amountIn(from));
  return !SPENDS_NOTHING.test(words);
}

/** Why a change wasn't sent or didn't work, in words that can be shown, and what helps. */
export function problemOf({ text, status, problem }: Change): { words: string; fix?: 'limit' | 'connect' } {
  const isWaiting = status === 'waiting';
  // Where to change the limit on the website. Here there's a button for it.
  const said = problem?.replace(/ You can change (the limit|it) at \S+$/, '') ?? '';
  if (isWaiting && /your limit is /.test(said)) return { words: showable(said) ?? 'That could go past your daily limit.', fix: 'limit' };
  // These words are for an AI app.
  if (isWaiting && said.startsWith('No connected ad account has that id.')) return { words: 'That ad account isn’t connected any more. Connect it again.', fix: 'connect' };
  const words = showable(said);
  if (words) return isWaiting && /connect it again/i.test(words) ? { words, fix: 'connect' } : { words };
  if (status === 'unknown') return { words: `Check it on ${partsOf(text).platform ?? 'the ad platform'}.` };
  if (!said) return { words: '' };
  return { words: isWaiting ? 'This one can’t be sent right now.' : status === 'failed' ? 'The ad platform turned it down.' : '' };
}

const MOST_SHORT = 100;
/** For VoiceOver, as in “Approve: pause the ad Old banner”. The whole text is read before the buttons. */
export function shortOf(text: string) {
  const words = partsOf(text).words.replace(/[“”]/g, '');
  const short = words.length > MOST_SHORT ? `${words.slice(0, MOST_SHORT)}…` : words;
  return short.charAt(0).toLowerCase() + short.slice(1);
}
