import { Text as NativeText, useWindowDimensions, type TextProps } from 'react-native';

import { theme, useColors, type Colors } from '../theme';

type Props = TextProps & { kind?: keyof typeof theme.type; color?: keyof Pick<Colors, 'ink' | 'mute' | 'bad' | 'ok' | 'onMango' | 'onBad' | 'paper'> };

// All words in the app go through here, so they have the right color and grow with the phone's text size.
export function Text({ kind = 'body', color = 'ink', style, ...rest }: Props) {
  const colors = useColors();
  const { ramp, style: type } = theme.type[kind];
  return <NativeText dynamicTypeRamp={ramp} style={[type, { color: colors[color] }, style]} {...rest} />;
}

// The iPhone's ordinary text sizes end at about 1.35. Past that come the accessibility sizes, where things side by side no longer fit.
// `grow` makes an icon bigger along with the words next to it, up to twice its size.
export function useTextSize() {
  const { fontScale } = useWindowDimensions();
  return { large: fontScale > 1.4, grow: (size: number) => size * Math.min(Math.max(fontScale, 1), 2) };
}
