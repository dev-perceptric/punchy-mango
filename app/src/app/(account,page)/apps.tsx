import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Alert } from 'react-native';

import { accountQuery } from '@/account';
import { api, samePerson } from '@/api';
import { Button } from '@/ui/Button';
import { Group } from '@/ui/Group';
import { Notice } from '@/ui/Notice';
import { Row } from '@/ui/Row';
import { RowShapes } from '@/ui/RowShapes';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { useReadAgain } from '@/useReadAgain';
import { useWork } from '@/useWork';

/** ChatGPT, Claude and other apps that can use this account. They're connected from there. */
export default function Apps() {
  const account = useQuery(accountQuery);
  const { data, error, isFetching, refetch } = account;
  const { busy, problem, run } = useWork();
  const [about, setAbout] = useState<string | null>(null);
  useReadAgain(account);
  const apps = data?.connections ?? [];

  const disconnect = (id: string, name: string) => {
    const isSame = samePerson();
    Alert.alert(`Disconnect ${name}?`, 'It can’t look at your ads or suggest changes any more. Changes that wait for your yes stay in Ads.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Disconnect',
        style: 'destructive',
        onPress: () => {
          if (!isSame()) return;
          setAbout(id);
          run(() => api.post('/api/account/unlink', { id }).then(() => {}).finally(() => refetch()));
        },
      },
    ]);
  };

  return (
    <Screen title="Connected AI apps">
      <Text color="mute">Apps such as ChatGPT and Claude that can use your Punchy Mango account. They can suggest changes to your ads, and send them after you say yes in their chat.</Text>
      {problem ? <Notice bad text={problem} /> : null}
      {!data && (error && !isFetching ? <Notice bad text={error.message} action={{ title: 'Try again', onPress: () => { refetch(); } }} /> : <RowShapes count={2} />)}
      {data && !apps.length ? <Text>None are connected. You connect one from the app itself.</Text> : null}
      {apps.length ? (
        <Group>
          {apps.map(({ id, name }) => (
            <Row key={id} title={name} right={<Button small raised kind="quiet" title="Disconnect" label={`Disconnect ${name}`} busy={busy && about === id} disabled={busy && about !== id} onPress={() => disconnect(id, name)} />} />
          ))}
        </Group>
      ) : null}
    </Screen>
  );
}
