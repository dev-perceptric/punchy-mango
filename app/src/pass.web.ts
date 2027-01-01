// Only for looking at screens in a browser, which has no secure storage. Files ending in .web.ts never go into an iPhone build,
// and this one only works on your own computer.
const KEY = 'web-look-pass';
const ENDED = 'web-look-ended';
const tab = () => {
  if (!['localhost', '127.0.0.1'].includes(window.location.hostname)) throw new Error('The web version is only for looking at screens.');
  return window.sessionStorage;
};

export const readPass = async () => tab().getItem(KEY);
export const writePass = async (pass: string) => tab().setItem(KEY, pass);
export const removePass = async () => tab().removeItem(KEY);

export const readEnded = async () => tab().getItem(ENDED);
export const writeEnded = async (list: string) => tab().setItem(ENDED, list);
export const removeEnded = async () => tab().removeItem(ENDED);
