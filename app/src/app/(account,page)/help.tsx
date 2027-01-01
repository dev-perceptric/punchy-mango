import { EmailUs } from '@/ui/EmailUs';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';

export default function Help() {
  return (
    <Screen title="Help" footer={<EmailUs subject="Help with the iPhone app" />}>
      <Text color="mute">Stuck, or something looks wrong? Tell us what happened, and we’ll write back.</Text>
    </Screen>
  );
}
