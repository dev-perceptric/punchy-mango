import { createContext, use } from 'react';
import { StyleSheet, useColorScheme, type ImageStyle, type TextProps, type TextStyle, type ViewStyle } from 'react-native';

// Every color has a name for what it's for. Screens get them from `useColors` or `createStyles`, so they follow the iPhone, and never
// write one down themselves. Mango only fills the one main action on a screen, the profile circle and the count pills. It's never text.
const light = {
  isDark: false,
  /** Behind everything. */
  paper: '#ffffff',
  /** Fields, round buttons and quiet buttons. */
  fill: '#f4f4f4',
  /** Rows that belong together, and notices. */
  group: '#f6f6f6',
  /** What lies on `fill` or `group`, such as a chip. */
  raised: '#ffffff',
  line: '#e6e6e6',
  ink: '#0d0d0d',
  mute: '#6e6e73',
  /** An icon that's off, or says nothing by itself. */
  faint: '#b4b4b9',
  bad: '#c9281c',
  onBad: '#ffffff',
  ok: '#1d7a3c',
  /** Behind a green check. */
  okSoft: '#e3f2e8',
  mango: '#ffc414',
  onMango: '#130f0c',
  /** The line of a chart, and the area below it. */
  chart: '#ffb000',
  chartSoft: '#ffc41430',
  shadow: '#00000020',
};
export type Colors = { [name in keyof typeof light]: (typeof light)[name] extends boolean ? boolean : string };

const dark: Colors = {
  isDark: true,
  paper: '#000000',
  fill: '#1f1f21',
  group: '#1c1c1e',
  raised: '#3a3a3c',
  line: '#38383a',
  ink: '#ffffff',
  mute: '#a1a1a6',
  faint: '#636366',
  bad: '#ff6961',
  onBad: '#130f0c',
  ok: '#4cd07d',
  okSoft: '#16351f',
  mango: '#ffc414',
  onMango: '#130f0c',
  chart: '#ffc414',
  chartSoft: '#ffc41430',
  shadow: '#00000000',
};
// A dark sheet is a little lighter than the screen below it, so what lies on it is lighter too.
const darkSheet: Colors = { ...dark, paper: '#1c1c1e', fill: '#2c2c2e', group: '#2c2c2e', raised: '#48484a', line: '#48484a' };
export const palettes = { light, dark, darkSheet };

/** True for everything inside a sheet. `Sheet` and Account's own layout set it. */
export const OnSheet = createContext(false);

/** The colors of now: light or dark, as the iPhone is, and right for a sheet too. */
export function useColors(): Colors {
  const isOnSheet = use(OnSheet);
  return useColorScheme() !== 'dark' ? light : isOnSheet ? darkSheet : dark;
}

/** Styles that need colors: `const useStyles = createStyles((c) => ({ … }))` next to a component, and `const styles = useStyles()` in it. */
export function createStyles<T extends Record<string, ViewStyle | TextStyle | ImageStyle>>(make: (colors: Colors) => T & Record<string, ViewStyle | TextStyle | ImageStyle>) {
  const made = new Map<Colors, T>();
  return function useStyles(): T {
    const colors = useColors();
    if (!made.has(colors)) made.set(colors, StyleSheet.create(make(colors)) as T);
    return made.get(colors)!;
  };
}

// The iPhone's own font, so none is named. `ramp` is the iPhone text style whose growth each one follows when someone picks a bigger text size.
type Type = { ramp: TextProps['dynamicTypeRamp']; style: TextStyle };
const type = {
  title: { ramp: 'largeTitle', style: { fontSize: 30, lineHeight: 36, fontWeight: '700', letterSpacing: -0.5 } },
  heading: { ramp: 'title3', style: { fontSize: 20, lineHeight: 25, fontWeight: '600', letterSpacing: -0.3 } },
  strong: { ramp: 'body', style: { fontSize: 17, lineHeight: 24, fontWeight: '600' } },
  medium: { ramp: 'body', style: { fontSize: 17, lineHeight: 24, fontWeight: '500' } },
  body: { ramp: 'body', style: { fontSize: 17, lineHeight: 24 } },
  detail: { ramp: 'footnote', style: { fontSize: 14, lineHeight: 19 } },
} satisfies Record<string, Type>;

export const theme = {
  type,
  // `edge` is the space at the sides of a screen, `gap` the space between its parts.
  space: { edge: 18, gap: 14 },
  // `big` is for cards and groups, `small` for pictures and the like. Buttons are `round`.
  radius: { small: 14, big: 20, round: 99 },
  touch: 44,
};
