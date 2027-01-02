import { askShown, stopAsking, turnOnAlerts, useAlerts } from '../push';
import { useWork } from '../useWork';
import { Button } from './Button';
import { Sheet } from './Sheet';
import { Text } from './Text';

/** Our own question, before the iPhone's. It shows once, when `askForAlerts` says it's a good moment. */
export function AskAlerts() {
  const { isAsking } = useAlerts();
  const { busy, run } = useWork();
  if (!isAsking) return null;
  // What goes wrong shows on the Notifications page, and the app tries again by itself.
  const yes = () => run(() => turnOnAlerts().catch(() => {}).finally(stopAsking));
  const answers = (
    <>
      <Button title="Turn on notifications" busy={busy} onPress={yes} />
      <Button kind="quiet" title="Not now" disabled={busy} onPress={stopAsking} />
    </>
  );
  return (
    <Sheet title="Want to hear about your ads?" onClose={stopAsking} onShow={askShown} footer={answers}>
      <Text>We can send you a notification when we find a problem with your ads, and when a change is waiting for your yes.</Text>
      <Text color="mute">Nothing else, and no advertising. You can turn them off any time in Account.</Text>
    </Sheet>
  );
}
