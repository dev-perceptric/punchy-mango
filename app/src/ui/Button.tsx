import { ActivityIndicator, Pressable } from 'react-native';

import { createStyles, theme, useColors } from '../theme';
import { Text } from './Text';

type Props = {
  title: string;
  /** `main` is the one thing a screen is for. `danger` is for what can't be undone. */
  kind?: 'main' | 'quiet' | 'danger';
  onPress: () => void;
  busy?: boolean;
  /** Off while something else is going. */
  disabled?: boolean;
  /** For inside a row or a card. */
  small?: boolean;
  /** On something grey, such as a group or a notice, where a quiet one wouldn't show. */
  raised?: boolean;
  /** What VoiceOver reads, when the title alone doesn't say enough. */
  label?: string;
};

export function Button({ title, kind = 'main', onPress, busy = false, disabled = false, small = false, raised = false, label = title }: Props) {
  const styles = useStyles();
  const c = useColors();
  const isOff = disabled && !busy;
  return (
    <Pressable
      role="button"
      accessibilityLabel={label}
      accessibilityState={{ busy, disabled: busy || disabled }}
      disabled={busy || disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, small && styles.small, isOff ? styles.quiet : styles[kind], raised && (isOff || kind === 'quiet') && styles.raised, pressed && styles.pressed]}>
      {busy && <ActivityIndicator color={kind === 'danger' ? c.onBad : kind === 'main' ? c.onMango : c.ink} />}
      <Text kind="strong" color={isOff ? 'mute' : kind === 'danger' ? 'onBad' : kind === 'main' ? 'onMango' : 'ink'} style={[styles.title, small && styles.less]}>{title}</Text>
    </Pressable>
  );
}

const useStyles = createStyles((c) => ({
  button: {
    minHeight: 50,
    minWidth: theme.touch,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: theme.radius.round,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  small: { minHeight: theme.touch, paddingHorizontal: 18 },
  main: { backgroundColor: c.mango },
  quiet: { backgroundColor: c.fill },
  danger: { backgroundColor: c.bad },
  raised: { backgroundColor: c.raised },
  pressed: { opacity: 0.7 },
  title: { flexShrink: 1, textAlign: 'center' },
  less: { fontSize: 16, lineHeight: 22 },
}));
