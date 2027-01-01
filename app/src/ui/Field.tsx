import type { Ref } from 'react';
import { TextInput, View, type TextInputInstance, type TextInputProps } from 'react-native';

import { createStyles, useColors } from '../theme';
import { Text } from './Text';

type Props = Omit<TextInputProps, 'style'> & {
  label: string;
  /** What's wrong, shown under the field. useWork reads it out. */
  problem?: string;
  /** Big numbers with space between them, for a code. */
  code?: boolean;
  ref?: Ref<TextInputInstance>;
};

export function Field({ label, problem, code = false, ...rest }: Props) {
  const styles = useStyles();
  const c = useColors();
  return (
    <View style={styles.field}>
      <Text kind="medium">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={c.mute}
        keyboardAppearance={c.isDark ? 'dark' : 'light'}
        // Six big numbers don't fit next to each other past this size.
        maxFontSizeMultiplier={code ? 1.7 : undefined}
        style={[styles.input, code && styles.code]}
        {...rest}
      />
      {problem ? <Text role="alert" color="bad">{problem}</Text> : null}
    </View>
  );
}

const useStyles = createStyles((c) => ({
  field: { gap: 8 },
  input: {
    minHeight: 54,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: c.fill,
    color: c.ink,
    fontSize: 17,
  },
  code: { fontWeight: '600', fontSize: 28, letterSpacing: 9, textAlign: 'center' },
}));
