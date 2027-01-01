import { act, render, renderHook, screen } from '@testing-library/react-native';
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as Native from 'react-native';
import { StyleSheet, type ViewStyle } from 'react-native';

import { createStyles, OnSheet, palettes, useColors, type Colors } from './theme';
import { Text } from './ui/Text';

const scheme = jest.spyOn(Native, 'useColorScheme');
beforeEach(() => { scheme.mockReturnValue('light'); });

const light = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255).map((n) => (n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contrast = (a: string, b: string) => { const [high, low] = [light(a), light(b)].sort((x, y) => y - x); return (high! + 0.05) / (low! + 0.05); };

test.each(Object.entries(palettes))('words can be read on everything they lie on: %s', (_, c: Colors) => {
  for (const words of ['ink', 'mute', 'bad', 'ok'] as const) {
    for (const under of ['paper', 'fill', 'group'] as const) expect([words, under, contrast(c[words], c[under]) >= 4.5]).toEqual([words, under, true]);
  }
  expect(contrast(c.ink, c.raised)).toBeGreaterThan(4.5);
  expect(contrast(c.onMango, c.mango)).toBeGreaterThan(4.5);
  expect(contrast(c.onBad, c.bad)).toBeGreaterThan(4.5);
  expect(contrast(c.ok, c.okSoft)).toBeGreaterThan(4.5);
});

test('mango is the website’s own', () => {
  const page = readFileSync(join(__dirname, '../../ads.html'), 'utf8');
  for (const { mango } of Object.values(palettes)) expect(page).toContain(`--mango:${mango}`);
});

test('the colors follow the iPhone, and a dark sheet has its own', async () => {
  const { result, rerender } = await renderHook(() => useColors());
  expect(result.current).toBe(palettes.light);
  scheme.mockReturnValue('dark');
  await rerender(undefined);
  expect(result.current).toBe(palettes.dark);
  const sheet = await renderHook(() => useColors(), { wrapper: ({ children }) => <OnSheet value>{children}</OnSheet> });
  expect(sheet.result.current).toBe(palettes.darkSheet);
  scheme.mockReturnValue('light');
  await sheet.rerender(undefined);
  expect(sheet.result.current).toBe(palettes.light);
});

test('styles change along with them', async () => {
  const useStyles = createStyles((c) => ({ box: { backgroundColor: c.group } }));
  const { result, rerender } = await renderHook(() => useStyles());
  const first = result.current;
  expect((first.box as ViewStyle).backgroundColor).toBe(palettes.light.group);
  await rerender(undefined);
  expect(result.current).toBe(first);
  scheme.mockReturnValue('dark');
  await rerender(undefined);
  expect((result.current.box as ViewStyle).backgroundColor).toBe(palettes.dark.group);
});

test('words are white on a dark iPhone, in its own font', async () => {
  scheme.mockReturnValue('dark');
  await act(async () => { await render(<Text>Hello</Text>); });
  const style = StyleSheet.flatten(screen.getByText('Hello').props.style);
  expect(style.color).toBe(palettes.dark.ink);
  expect(style.fontFamily).toBeUndefined();
});

test('no screen or part writes down a color or a font of its own', () => {
  const files = globSync('**/*.{ts,tsx}', { cwd: __dirname }).filter((file) => !/\.test\.|^theme\.ts$|logos\.ts$|Wordmark\.tsx$|menu\.web\.ts$/.test(file));
  expect(files.length).toBeGreaterThan(60);
  for (const file of files) expect([file, readFileSync(join(__dirname, file), 'utf8').match(/['"]#[0-9a-f]{3,8}['"]|rgba?\(|fontFamily|expo-google-fonts/gi)]).toEqual([file, null]);
});
