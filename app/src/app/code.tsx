import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type TextInputInstance } from 'react-native';

import { Problem } from '@/api';
import { sendCode, WAIT_MS } from '@/code';
import { useSession } from '@/session';
import { Button } from '@/ui/Button';
import { CODE_LENGTH, CodeField, TOO_SHORT } from '@/ui/CodeField';
import { EmailUs, SUSPENDED_EMAIL } from '@/ui/EmailUs';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { useSecondsUntil } from '@/useSecondsUntil';
import { useWork } from '@/useWork';

export default function Code() {
  const { email, at } = useLocalSearchParams<{ email?: string; at?: string }>();
  return email ? <CodeFor email={email} sentAt={Number(at) || 0} /> : <Redirect href="/email" />;
}

function CodeFor({ email, sentAt }: { email: string; sentAt: number }) {
  const router = useRouter();
  const { enter, stopEntering } = useSession();
  const field = useRef<TextInputInstance>(null);
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(sentAt);
  const left = useSecondsUntil(sent + WAIT_MS);
  const { busy, problem, run, setProblem, code: why } = useWork();
  const isSuspended = why === 'suspended';

  // Whoever goes back from here doesn't want to be signed in by an answer that's still on its way.
  useEffect(() => stopEntering, [stopEntering]);

  const signIn = (full: string) => run(async () => {
    try {
      await enter(email, full);
    } catch (error) {
      // A code that was turned down is no use any more. One that never arrived can be sent again.
      if (error instanceof Problem && error.status >= 400 && error.status < 500) setCode('');
      // Then there's a button below, which the keyboard would cover.
      if (error instanceof Problem && error.code === 'suspended') field.current?.blur();
      else field.current?.focus();
      throw error;
    }
  });
  const type = (numbers: string) => {
    if (busy) return;
    setCode(numbers);
    if (numbers.length === CODE_LENGTH && numbers !== code) signIn(numbers);
  };
  const again = () => run(async () => {
    setSent((await sendCode(email)).at);
    setCode('');
    field.current?.focus();
  });

  return (
    <Screen title="Check your email.">
      <Text color="mute">We sent 6 numbers to <Text kind="strong">{email}</Text></Text>
      <CodeField ref={field} value={code} onChange={type} problem={problem} />
      {isSuspended ? <EmailUs subject={SUSPENDED_EMAIL} body={`My Punchy Mango account: ${email}.`} /> : <Button title="Sign in" busy={busy} onPress={() => (code.length === CODE_LENGTH ? signIn(code) : setProblem(TOO_SHORT))} />}
      <View style={styles.others}>
        <Button small kind="quiet" title={left ? `Send a new one in ${left}` : 'Send a new one'} disabled={left > 0} onPress={again} />
        <Button small kind="quiet" title="Use another email" onPress={() => router.back()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  others: { gap: 10 },
});
