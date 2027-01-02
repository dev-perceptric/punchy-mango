import { View } from 'react-native';

import { comingWords } from '../plans';
import { count } from '../say';
import { useComing } from '../shop';
import { createStyles } from '../theme';
import type { Account } from '../types';
import { Initial } from './ProfileCircle';
import { Shape } from './Shape';
import { Text } from './Text';

/** Who's signed in, their plan and how many messages are left. */
export function Who({ account }: { account: Account }) {
  const styles = useStyles();
  const { email, plan } = account;
  const coming = useComing(account);
  const all = plan?.messages;
  const left = all ? `${count(Math.max(0, all - (plan?.messagesUsed ?? 0)))} of ${count(all)} messages left this month` : '';
  const words = [plan?.name, left].filter(Boolean).join(', ');
  return (
    <View accessible style={styles.all}>
      <View style={styles.circle}><Initial big email={email} /></View>
      <Text kind="strong" style={styles.line}>{email}</Text>
      {words ? <Text kind="detail" color="mute" style={styles.line}>{words}</Text> : null}
      {coming ? <Text kind="detail" color="mute" style={styles.line}>{comingWords(coming)}</Text> : null}
    </View>
  );
}

/** Its grey shape, while it loads. */
export function WhoShape() {
  const styles = useStyles();
  return (
    <View accessible accessibilityLabel="Loading" accessibilityState={{ busy: true }} style={[styles.all, styles.shape]}>
      <View style={styles.round} />
      <Shape width="55%" />
      <Shape width="40%" height={10} />
    </View>
  );
}

const useStyles = createStyles((c) => ({
  all: { alignItems: 'center', gap: 2, paddingBottom: 4 },
  circle: { marginBottom: 6 },
  // As wide as the screen, so a long email goes on below.
  line: { alignSelf: 'stretch', textAlign: 'center' },
  // As high as the words that come in its place, so nothing below it moves.
  shape: { minHeight: 111, gap: 11 },
  round: { width: 54, height: 54, borderRadius: 27, backgroundColor: c.line },
}));
