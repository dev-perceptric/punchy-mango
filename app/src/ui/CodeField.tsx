import type { Ref } from 'react';
import type { TextInputInstance } from 'react-native';

import { Field } from './Field';

export const CODE_LENGTH = 6;
export const TOO_SHORT = 'Type all 6 numbers.';

type Props = { value: string; onChange: (numbers: string) => void; problem?: string; ref?: Ref<TextInputInstance> };

/** For the numbers from an email. Of whatever is typed or pasted, only the numbers count. */
export function CodeField({ value, onChange, problem, ref }: Props) {
  return (
    <Field
      ref={ref}
      code
      label="Your code"
      value={value}
      onChangeText={(text) => onChange(text.replace(/\D/g, '').slice(0, CODE_LENGTH))}
      problem={problem}
      keyboardType="number-pad"
      textContentType="oneTimeCode"
      autoComplete="one-time-code"
      autoFocus
    />
  );
}
