// The link a platform's page ends with. Normally the app catches it itself (ads.ts). It only gets here from outside, such as
// after signing in in Safari, or from another app. So it's trusted with nothing: an open app stays where it is and reads
// its list again because it came back, and a closed one starts on that list.
const RETURN = /^(punchymango:\/\/)?\/?connected\/?([?#]|$)/i;

// What the tabs were called before. Something may still point there.
const OLD = /^((?:punchymango:\/\/)?\/?)(today|make)(?=\/?([?#]|$))/i;

export function redirectSystemPath({ path, initial }: { path: string; initial: boolean }) {
  if (!RETURN.test(path)) return path.replace(OLD, (_, start, name) => start + (name.toLowerCase() === 'make' ? 'create' : 'ads'));
  return initial ? '/connect' : null;
}
