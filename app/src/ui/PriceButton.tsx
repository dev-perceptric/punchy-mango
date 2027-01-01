import { SymbolView } from 'expo-symbols';
import { ActivityIndicator, Pressable } from 'react-native';

import { createStyles, theme, useColors } from '../theme';
import { ICONS } from './icons';
import { Text } from './Text';

type Props = {
  /** What's on it, such as “$0.08”. Empty while that isn't known. */
  price: string;
  /** What a tap does, or why it can't be tapped. */
  label: string;
  busy: boolean;
  disabled: boolean;
  /** The price is on its way. */
  checking: boolean;
  onPress: () => void;
};

/** Creates something for the price that's on it. */
export function PriceButton({ price, label, busy, disabled, checking, onPress }: Props) {
  const styles = useStyles();
  const c = useColors();
  const isOff = disabled && !busy;
  const color = isOff ? 'ink' : 'onMango';
  return (
    <Pressable
      role="button"
      accessibilityLabel={label}
      accessibilityState={{ busy, disabled: busy || disabled }}
      disabled={busy || disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, isOff && styles.off, pressed && styles.pressed]}>
      {busy || checking ? <ActivityIndicator size="small" color={c[color]} /> : null}
      {price && !checking ? <Text kind="strong" color={color} style={styles.price}>{price}</Text> : null}
      {busy || checking ? null : <SymbolView name={ICONS.send} size={17} weight="bold" tintColor={isOff ? c.mute : c.onMango} />}
    </Pressable>
  );
}

const useStyles = createStyles((c) => ({
  // As wide as most prices, so it stays the same while one is on its way.
  button: { minHeight: theme.touch, minWidth: 94, paddingHorizontal: 14, paddingVertical: 8, borderRadius: theme.radius.round, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: c.mango },
  off: { backgroundColor: c.line },
  pressed: { opacity: 0.7 },
  price: { fontSize: 16, lineHeight: 22 },
}));
