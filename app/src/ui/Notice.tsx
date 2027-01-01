import { View } from 'react-native';

import { createStyles, theme } from '../theme';
import { Button } from './Button';
import { Text } from './Text';

type Props = { text: string; bad?: boolean; action?: { title: string; onPress: () => void } };

export function Notice({ text, bad = false, action }: Props) {
  const styles = useStyles();
  return (
    <View style={styles.notice}>
      <Text role={bad ? 'alert' : undefined} color={bad ? 'bad' : 'ink'}>{text}</Text>
      {action && <View style={styles.action}><Button small raised kind="quiet" title={action.title} onPress={action.onPress} /></View>}
    </View>
  );
}

const useStyles = createStyles((c) => ({
  notice: { backgroundColor: c.group, borderRadius: theme.radius.big, paddingVertical: 14, paddingHorizontal: 16, gap: 12 },
  action: { alignItems: 'flex-start' },
}));
