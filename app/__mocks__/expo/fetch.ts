// The app streams chat answers with the iPhone's own fetch. In tests it's the same made-up server as for everything else.
export const fetch = (url: string, init?: RequestInit) => globalThis.fetch(url, init);
