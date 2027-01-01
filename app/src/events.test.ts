import { readEvents } from './events';

const streamOf = (parts: Uint8Array[]) => new ReadableStream<Uint8Array>({ start(line) { parts.forEach((part) => line.enqueue(part)); line.close(); } });
const bytes = (text: string) => new TextEncoder().encode(text);
const all = async (parts: Uint8Array[]) => { const events = []; for await (const event of readEvents(streamOf(parts))) events.push(event); return events; };

const EVENTS = [{ type: 'start', chat: 'c', turn: 't' }, { type: 'text', text: 'It’s “Crème brûlée” 🥭\n\nOK' }, { type: 'done' }];
const WHOLE = bytes(`data: ${JSON.stringify(EVENTS[0])}\n\n: wait\n\ndata: ${JSON.stringify(EVENTS[1])}\n\n: wait\n\ndata: ${JSON.stringify(EVENTS[2])}\n\n`);

test('events cut in half are put back together', async () => {
  expect(await all([WHOLE])).toEqual(EVENTS);
  for (let i = 1; i < WHOLE.length; i++) expect(await all([WHOLE.slice(0, i), WHOLE.slice(i)])).toEqual(EVENTS);
  expect(await all([...WHOLE].map((byte) => new Uint8Array([byte])))).toEqual(EVENTS);
});

test('a line that makes no sense is skipped, and half an event at the end is never used', async () => {
  expect(await all([bytes('data: {"type":\n\ndata: null\n\ndata: 7\n\nevent: x\n\ndata: {"type":"done"}\r\n\r\ndata: {"type":"text","text":"ha')])).toEqual([{ type: 'done' }]);
});

test('a line that breaks is an error, after what came before it', async () => {
  const heard: unknown[] = [];
  const parts = [bytes('data: {"type":"done"}\n\n')];
  const broken = new ReadableStream<Uint8Array>({ pull(line) { const part = parts.shift(); if (part) line.enqueue(part); else line.error(new Error('gone')); } });
  await expect((async () => { for await (const event of readEvents(broken)) heard.push(event); })()).rejects.toThrow('gone');
  expect(heard).toEqual([{ type: 'done' }]);
});
