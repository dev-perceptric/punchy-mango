// The phone's own folders, kept in memory. `files` is for tests to look in, and `downloads` is what was asked for.
export const files = new Map<string, string>();
export const downloads: { url: string; headers?: Record<string, string> }[] = [];
/** For tests: what the next downloads do. */
export const line = { work: async () => {} };

const join = (parts: unknown[]) => parts.map((part) => (part instanceof Place ? part.uri : String(part))).join('/');
class Place {
  uri: string;
  constructor(...parts: unknown[]) { this.uri = join(parts); }
}
export class Directory extends Place {
  get exists() { return [...files.keys()].some((uri) => uri.startsWith(`${this.uri}/`)); }
  create() {}
  delete() { [...files.keys()].filter((uri) => uri.startsWith(`${this.uri}/`)).forEach((uri) => files.delete(uri)); }
}
export class File extends Place {
  get exists() { return files.has(this.uri); }
  delete() { files.delete(this.uri); }
  static downloadFileAsync = jest.fn(async (url: string, to: File, { headers }: { headers?: Record<string, string> } = {}) => {
    downloads.push({ url, headers });
    await line.work();
    files.set(to.uri, url);
    return to;
  });
}
export const Paths = { cache: new Directory('file:///cache') };
