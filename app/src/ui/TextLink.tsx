import { Pressable } from 'react-native';

import { createStyles, theme } from '../theme';
import { Text } from './Text';

type Props = {
  title: string;
  onPress: () => void;
  /** `link` opens a web page, `button` does something here. */
  role?: 'link' | 'button';
  disabled?: boolean;
  small?: boolean;
  /** Without the line under it, for something that isn't a link at all. */
  plain?: boolean;
  /** What VoiceOver reads, when the title alone doesn't say enough. */
  label?: string;
};

export function TextLink({ title, onPress, role = 'button', disabled = false, small = false, plain = false, label = title }: Props) {
  const styles = useStyles();
  return (
    <Pressable
      role={role}
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.link, pressed && styles.pressed]}>
      <Text kind={small ? 'detail' : 'body'} color={disabled ? 'mute' : 'ink'} style={plain ? styles.plain : !disabled && styles.line}>{title}</Text>
    </Pressable>
  );
}

const useStyles = createStyles(() => ({
  link: { minHeight: theme.touch, minWidth: theme.touch, maxWidth: '100%', flexShrink: 1, justifyContent: 'center', alignItems: 'center' },
  pressed: { opacity: 0.6 },
  plain: { fontWeight: '600' },
  line: { textDecorationLine: 'underline' },
}));
