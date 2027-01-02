import { useQuery } from '@tanstack/react-query';
import { SymbolView } from 'expo-symbols';
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { accountQuery } from '../account';
import { createStyles, theme, useColors } from '../theme';
import { Text } from './Text';

/** The first letter of their email. We don't know a name. */
export function Initial({ email, big = false }: { email?: string; big?: boolean }) {
  const styles = useStyles();
  const c = useColors();
  return (
    <View style={[styles.circle, big && styles.big]}>
      {email ? <Text kind={big ? 'heading' : 'strong'} color="onMango" maxFontSizeMultiplier={1.2}>{email.charAt(0).toUpperCase()}</Text> : <SymbolView name={{ ios: 'person.fill', android: 'person', web: 'person' }} size={18} tintColor={c.onMango} />}
    </View>
  );
}

/** At the top right of each tab. It opens Account. */
export function ProfileCircle() {
  const styles = useStyles();
  const router = useRouter();
  const { data } = useQuery(accountQuery);
  // `navigate`, so an impatient second tap opens no second one.
  return <Pressable role="button" accessibilityLabel="Account" onPress={() => router.navigate('/account')} style={({ pressed }) => [styles.touch, pressed && styles.pressed]}><Initial email={data?.email} /></Pressable>;
}

const useStyles = createStyles((c) => ({
  touch: { width: theme.touch, height: theme.touch, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
  circle: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: c.mango },
  big: { width: 54, height: 54, borderRadius: 27 },
}));
