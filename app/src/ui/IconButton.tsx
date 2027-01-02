import { SymbolView } from 'expo-symbols';
import { Pressable } from 'react-native';

import { createStyles, theme, useColors } from '../theme';
import type { Icon } from './icons';

type Props = {
  icon: Icon;
  /** What VoiceOver reads. */
  label: string;
  onPress: () => void;
  disabled?: boolean;
  /** Without the grey circle, for small ones in a row or in a field. */
  plain?: boolean;
  size?: number;
  color?: 'ink' | 'mute' | 'ok';
};

/** Only an icon, such as at the top of a screen. */
export function IconButton({ icon, label, onPress, disabled = false, plain = false, size = 20, color = 'ink' }: Props) {
  const styles = useStyles();
  const c = useColors();
  return (
    <Pressable role="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.button, !plain && styles.round, pressed && styles.pressed]}>
      <SymbolView name={icon} size={size} weight="medium" tintColor={disabled ? c.faint : c[color]} />
    </Pressable>
  );
}

const useStyles = createStyles((c) => ({
  button: { width: theme.touch, height: theme.touch, borderRadius: theme.radius.round, alignItems: 'center', justifyContent: 'center' },
  round: { backgroundColor: c.fill },
  pressed: { opacity: 0.6 },
}));
