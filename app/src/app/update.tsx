import { Linking } from 'react-native';

import { APP_STORE_PAGE } from '@/server';
import { Button } from '@/ui/Button';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';

export default function Update() {
  return (
    <Screen title="Please update" footer={APP_STORE_PAGE && <Button title="Open the App Store" onPress={() => { Linking.openURL(APP_STORE_PAGE!).catch(() => {}); }} />}>
      <Text color="mute">This version of Punchy Mango is too old to go on. Get the new one in the App Store. Your account and your ads stay as they are.</Text>
    </Screen>
  );
}
