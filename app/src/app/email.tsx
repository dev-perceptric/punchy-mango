import { useRouter } from 'expo-router';
import { useState } from 'react';

import { sendCode } from '@/code';
import { Button } from '@/ui/Button';
import { Field } from '@/ui/Field';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { useWork } from '@/useWork';

export default function Email() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const { busy, problem, run } = useWork();
  const send = () => run(async () => {
    const sent = await sendCode(email);
    router.push({ pathname: '/code', params: { email: sent.email, at: sent.at } });
  });

  return (
    <Screen title="Come on in.">
      <Text color="mute">New here or coming back, it’s the same: we email you a code.</Text>
      <Field
        label="Your email"
        value={email}
        onChangeText={setEmail}
        onSubmitEditing={send}
        problem={problem}
        placeholder="you@yourshop.com"
        keyboardType="email-address"
        textContentType="emailAddress"
        autoComplete="email"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="send"
        submitBehavior="submit"
        autoFocus
      />
      <Button title="Send me a code" busy={busy} onPress={send} />
    </Screen>
  );
}
