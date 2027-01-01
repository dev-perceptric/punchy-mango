import { useEffect } from 'react';
import { Linking } from 'react-native';

import { checkAlerts, turnOffAlerts, turnOnAlerts, useAlerts } from '@/push';
import { Button } from '@/ui/Button';
import { Group } from '@/ui/Group';
import { ICONS } from '@/ui/icons';
import { Notice } from '@/ui/Notice';
import { Row } from '@/ui/Row';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { useWork } from '@/useWork';

export default function Notifications() {
  const { state, problem: notAdded } = useAlerts();
  const { busy, problem, run } = useWork();
  useEffect(() => { checkAlerts(); }, []);
  const turnOn = () => run(turnOnAlerts);
  const button = state === 'on' ? <Button kind="quiet" title="Turn off notifications" busy={busy} onPress={() => run(turnOffAlerts)} />
    : state === 'off' ? <Button title="Turn on notifications" busy={busy} onPress={turnOn} />
      : state === 'blocked' ? <Button title="Open Settings" onPress={() => { Linking.openSettings().catch(() => {}); }} />
        : null;
  return (
    <Screen title="Notifications" footer={button}>
      <Text color="mute">We tell you when we find a problem with your ads, and when a change is waiting for your yes. Nothing else.</Text>
      {state === 'unready' && <Notice text="Notifications can’t be turned on yet." />}
      {state === 'on' && notAdded ? <Notice bad text={notAdded} action={{ title: 'Try again', onPress: turnOn }} /> : problem ? <Notice bad text={problem} /> : null}
      {button ? (
        <Group>
          <Row icon={ICONS.bell} title="On this iPhone" right={state !== 'on' ? 'Off' : notAdded ? 'Not on yet' : 'On'} />
        </Group>
      ) : null}
      {state === 'blocked' && <Text>You can turn them on in your iPhone’s Settings.</Text>}
    </Screen>
  );
}
