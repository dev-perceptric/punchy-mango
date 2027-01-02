import { SymbolView } from 'expo-symbols';
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { createStyles, theme, useColors } from '../theme';
import type { Icon } from './icons';
import { Text, useTextSize } from './Text';

type Props = {
  icon: Icon;
  title: string;
  /** What VoiceOver reads, when the title alone doesn't say enough. */
  label?: string;
  onPress: () => void;
  busy?: boolean;
  /** Off while something else is going. */
  disabled?: boolean;
};

/** An icon with a word below it, in a row with others. Put them in `ActionTiles`. */
export function ActionTile({ icon, title, label = title, onPress, busy = false, disabled = false }: Props) {
  const styles = useStyles();
  const c = useColors();
  const { large, grow } = useTextSize();
  const color = disabled && !busy ? 'mute' : 'ink';
  const size = grow(22);
  return (
    <Pressable role="button" accessibilityLabel={label} accessibilityState={{ busy, disabled: busy || disabled }} disabled={busy || disabled} onPress={onPress} style={({ pressed }) => [styles.tile, large ? styles.line : styles.one, pressed && styles.pressed]}>
      <View style={[styles.icon, { height: size }]}>{busy ? <ActivityIndicator size="small" color={c.ink} /> : <SymbolView name={icon} size={size} tintColor={c[color]} />}</View>
      <Text kind="medium" color={color} style={styles.word}>{title}</Text>
    </Pressable>
  );
}

/** Next to each other, or below each other when the text is large. */
export function ActionTiles({ children }: { children: ReactNode }) {
  const styles = useStyles();
  const { large } = useTextSize();
  return <View style={[styles.all, large && styles.stacked]}>{children}</View>;
}

const useStyles = createStyles((c) => ({
  all: { flexDirection: 'row', gap: 8 },
  stacked: { flexDirection: 'column' },
  tile: { minHeight: 66, paddingHorizontal: 8, paddingVertical: 10, borderRadius: theme.radius.big, alignItems: 'center', justifyContent: 'center', gap: 5, backgroundColor: c.fill },
  one: { flex: 1 },
  line: { flexDirection: 'row', gap: 12 },
  pressed: { opacity: 0.6 },
  icon: { justifyContent: 'center' },
  word: { fontSize: 15, lineHeight: 20, textAlign: 'center' },
}));
