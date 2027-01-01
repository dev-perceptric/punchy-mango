import { blocksOf, plainOf, type Block } from './answerWords';

const spans = (text: string, isLive = false) => (blocksOf(text, isLive)[0] as Block).spans;

test('paragraphs, lists and bold', () => {
  expect(blocksOf('Two of them.\nSee **below**.\n\n- One\n  - **Two**: x\n* Three\n\n1. First\n2) Second')).toEqual([
    { spans: [{ text: 'Two of them.\nSee ' }, { text: 'below', bold: true }, { text: '.' }] },
    { marker: '•', depth: 0, spans: [{ text: 'One' }] },
    { marker: '•', depth: 1, spans: [{ text: 'Two', bold: true }, { text: ': x' }] },
    { marker: '•', depth: 0, spans: [{ text: 'Three' }] },
    { marker: '1.', depth: 0, spans: [{ text: 'First' }] },
    { marker: '2.', depth: 0, spans: [{ text: 'Second' }] },
  ]);
});

test('everything else is plain text', () => {
  expect(plainOf('## Your `ads`\n> quoted\n*soft* and __loud__')).toBe('Your ads\nquoted\nsoft and loud');
  for (const same of ['5 * 3 * 2 = 30', '<b>hi</b> <img src="x">', 'my_ad_name', 'a ** b', '-5 degrees', '2027 was good']) expect(plainOf(same)).toBe(same);
});

test('web pictures never load, and links show their site name', () => {
  expect(spans('![a cat](https://evil.example/cat.png) ok')).toEqual([{ text: 'a cat ok' }]);
  expect(spans('See [your **page**](https://www.shop.example/a?b=1).')).toEqual([{ text: 'See ' }, { text: 'your page (www.shop.example)', url: 'https://www.shop.example/a?b=1' }, { text: '.' }]);
  // Whatever the words say, the real site shows.
  expect(spans('[google.com](https://evil.example)')[0].text).toBe('google.com (evil.example)');
  expect(spans('**Go to https://shop.example/tacos.**')).toEqual([{ text: 'Go to ', bold: true }, { text: 'shop.example/tacos', bold: true, url: 'https://shop.example/tacos' }, { text: '.', bold: true }]);
});

test.each([
  '[x](http://shop.example)', '[x](javascript:alert(1))', '[x](punchymango://chat)', '[x](tel:112)', '[x](https://google.com@evil.example)', '[x](https://gооgle.com)', 'http://shop.example', '[x](https://)',
  // Nothing in the app leads to our own prices.
  '[x](https://punchymango.com/#pricing)', 'https://www.punchymango.com/account',
])('%s can’t be opened', (text) => {
  expect(spans(text).some(({ url }) => url)).toBe(false);
});

test('characters nobody can see don’t show, and an address with one can’t be opened', () => {
  for (const hidden of ['\u200b', '\u200c', '\u200d', '\u200e', '\u200f', '\u061c', '\u202a', '\u202e', '\u2060', '\u2066', '\u2069']) {
    expect(spans(`[a${hidden}b](https://shop.example) c${hidden}d`)).toEqual([{ text: 'ab (shop.example)', url: 'https://shop.example' }, { text: ' cd' }]);
    for (const link of [`[x](https://shop.example/a${hidden}b)`, `https://shop.example/a${hidden}b`]) {
      expect(spans(link).some(({ url }) => url)).toBe(false);
      expect(plainOf(link)).not.toContain(hidden);
    }
  }
  // Emoji are put together with one of them.
  for (const emoji of ['👩‍🍳', '🏳️‍🌈', '👩🏽‍⚕️', '❤️‍🔥', '👨‍👩‍👧']) expect(plainOf(`Hi ${emoji}!`)).toBe(`Hi ${emoji}!`);
});

test('words in other scripts keep the characters that shape them, and an address never does', () => {
  for (const words of ['می\u200cخواهم', 'ශ්\u200dරී', 'ക്\u200cഷ', 'র\u200d্য']) {
    expect(plainOf(`Hi ${words}!`)).toBe(`Hi ${words}!`);
    expect(spans(`[x](https://shop.example/${words})`).some(({ url }) => url)).toBe(false);
  }
  expect(plainOf('می\u200c خواهم\u200d')).toBe('می خواهم');
});

test('a dot after the site changes nothing about where it goes', () => {
  expect(spans('[x](https://shop.example./a)')[0]).toEqual({ text: 'x (shop.example)', url: 'https://shop.example./a' });
  for (const ours of ['https://punchymango.com./account', 'https://www.punchymango.com./', 'https://punchymango.com../']) expect(spans(`[x](${ours})`).some(({ url }) => url)).toBe(false);
});

test('while it’s written, half a mark doesn’t show and nothing can be opened', () => {
  expect(spans('So **this is', true)).toEqual([{ text: 'So ' }, { text: 'this is', bold: true }]);
  expect(spans('So **this*', true)).toEqual([{ text: 'So ' }, { text: 'this', bold: true }]);
  expect(spans('So **', true)).toEqual([{ text: 'So' }]);
  // E42: half an emoji waits for its other half.
  expect(spans('Mango \ud83e', true)).toEqual([{ text: 'Mango' }]);
  expect(spans('Mango \ud83e' + '\udd6d', true)).toEqual([{ text: 'Mango 🥭' }]);
  expect(spans('https://shop.exam', true).some(({ url }) => url)).toBe(false);
});

test('a long answer is read quickly, whatever is in it', () => {
  const start = Date.now();
  for (const piece of ['*', '**', '[', '![', '[a](', '_', '`', 'https://a.example ', '<', '- ']) blocksOf(piece.repeat(20000), true);
  expect(Date.now() - start).toBeLessThan(2000);
});
