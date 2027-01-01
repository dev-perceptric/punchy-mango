// What the chat's answers may look like: paragraphs, lists and bold. Everything else becomes plain text, so nothing in an
// answer can load a picture or hide where a link goes.

export type Span = { text: string; bold?: true; /** Opens when tapped. The text always shows the real site. */ url?: string };
export type Block = { spans: Span[]; /** “•” or “1.”, for a line in a list. */ marker?: string; depth?: number };

// Characters that can't be seen. They can turn words around or make one address look like another.
const HIDDEN = /[\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/;
// The same, apart from U+200C and U+200D between two parts of an emoji, or two letters of a script that's shaped by them, such as
// Persian or Sinhala. Hermes has no names for scripts, so these are ranges: Arabic to Mongolian, and the newer Indian ones.
const HIDDEN_ALL = /[\u061c\u180e\u200b\u200e\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]|(?<![\u0620-\u1cff\ua800-\uabff\udc00-\udfff\ufe0f\u2600-\u27bf])[\u200c\u200d]|[\u200c\u200d](?![\u0620-\u1cff\ua800-\uabff\ud804-\ud806\ud83c-\ud83e\u2600-\u27bf\u2b00-\u2bff\u2190-\u21ff])/g;

const LIST_LINE = /^(\s*)(?:([-*+•])|(\d{1,3})[.)])\s+(.*)$/;
const DEEPEST = 2;

/** `isLive` is for an answer that's still being written: half a mark doesn't show yet, and nothing can be opened. */
export function blocksOf(answer: string, isLive = false): Block[] {
  const lines = (isLive ? withoutHalves(answer) : answer).split(/\r?\n/);
  const found: { text: string; marker?: string; depth?: number }[] = [];
  let isOpen = false;
  for (const line of lines) {
    if (/^\s*$|^\s*([-*_])(\s*\1){2,}\s*$|^\s*```/.test(line)) { isOpen = false; continue; }
    const [, indent, dot, number, rest] = LIST_LINE.exec(line) ?? [];
    if (rest !== undefined) {
      found.push({ text: rest, marker: dot ? '•' : `${number}.`, depth: Math.min(DEEPEST, Math.floor(indent.length / 2)) });
      isOpen = true;
      continue;
    }
    const words = line.trim().replace(/^(?:#{1,6}\s+|(?:>\s?)+)/, '');
    const last = found.at(-1);
    if (isOpen && last && (!last.marker || /^\s/.test(line))) last.text += `\n${words}`;
    else found.push({ text: words });
    isOpen = true;
  }
  return found.map(({ text, ...rest }) => ({ ...rest, spans: spansOf(text, isLive) })).filter(({ spans }) => spans.length);
}

/** The same words without any marks, for VoiceOver. */
export const plainOf = (answer: string) => blocksOf(answer).map(({ marker, spans }) => (marker && marker !== '•' ? `${marker} ` : '') + spans.map(({ text }) => text).join('')).join('\n');

/** An emoji of which only half is here, and marks that may not be finished. */
const withoutHalves = (answer: string) => answer
  .replace(/[\ud800-\udbff]$/, '')
  .replace(/!?\[([^[\]\n]{0,300})(?:\](?:\([^()\s]{0,2000})?)?$/, '$1')
  .replace(/(?<![*_])[*_]{1,2}$/, '');

// A link or a picture, an address by itself, or where bold begins or ends.
const MARK = /(!?)\[([^[\]\n]{0,300})\]\(([^()\s]{1,2000})[^()\n]{0,200}\)|(https:\/\/[^\s<>"“”*`[\]()]+)|(\*\*|(?<!\w)__(?=\S)|(?<=\S)__(?!\w))/g;

function spansOf(text: string, isLive: boolean): Span[] {
  const marks = [...text.replace(/<(https:\/\/[^\s<>]{1,2000})>/g, '$1').matchAll(MARK)];
  const source = marks[0]?.input ?? text;
  const turns = marks.filter((mark) => mark[5]);
  // The last one has no other half. While it's written, that half may still come.
  const alone = turns.length % 2 ? turns.at(-1) : undefined;
  const spans: Span[] = [];
  let isBold = false;
  const add = (said: string, url?: string) => {
    const words = said.replace(HIDDEN_ALL, '');
    const shown = url ? words : words.replace(/`/g, '').replace(/(?<![\w*])\*([^\s*](?:[^*\n]{0,300}[^\s*])?)\*(?![\w*])/g, '$1');
    if (!shown) return;
    const last = spans.at(-1);
    if (last && !url && !last.url && Boolean(last.bold) === isBold) last.text += shown;
    else spans.push({ text: shown, ...(isBold && { bold: true as const }), ...(url && { url }) });
  };
  let at = 0;
  for (const mark of marks) {
    const [whole, picture, label, address, bare, turn] = mark;
    add(source.slice(at, mark.index));
    at = mark.index + whole.length;
    if (turn) {
      if (mark === alone && !isLive) add(whole);
      else isBold = !isBold;
    } else if (bare) {
      const url = bare.replace(/[.,;:!?'’]+$/, '');
      const site = siteOf(url);
      if (site && !isLive) add(url.slice('https://'.length), url);
      else add(url);
      add(bare.slice(url.length));
    } else {
      const words = label.replace(/\*\*|__|`/g, '');
      const site = picture ? null : siteOf(address);
      if (site && !isLive) add(`${words} (${site})`, address);
      else add(site ? `${words} (${site})` : !picture && /^http:\/\//i.test(address) ? `${words} (${address})` : words);
    }
  }
  add(source.slice(at));
  return spans;
}

// Apple doesn't allow sending people to prices on our website.
const OURS = /(^|\.)punchymango\.com$/;
/** The full name of the site behind an address that may be opened, or null. */
export function siteOf(address: string): string | null {
  if (HIDDEN.test(address)) return null;
  // Only ordinary letters, because others can be made to look like them.
  const written = /^https:\/\/([a-z0-9.-]+)(?::\d+)?(?:[/?#]|$)/i.exec(address)?.[1].toLowerCase().replace(/\.$/, '');
  if (!written || !written.includes('.') || written.endsWith('.') || OURS.test(written)) return null;
  try {
    const { protocol, hostname, username, password } = new URL(address);
    return protocol === 'https:' && hostname.replace(/\.$/, '') === written && !username && !password ? written : null;
  } catch {
    return null;
  }
}
