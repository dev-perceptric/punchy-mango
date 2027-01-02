import { View } from 'react-native';

import { createStyles, theme } from '../theme';
import { Shape } from './Shape';

/** Grey shapes where a `Group` with rows will be, while they load. */
export function RowShapes({ count }: { count: number }) {
  const styles = useStyles();
  return (
    <View accessible accessibilityLabel="Loading" accessibilityState={{ busy: true }} style={styles.box}>
      {Array.from({ length: count }, (_, i) => (
        <View key={i} style={styles.row}>
          <Shape width={28} height={28} />
          <View style={styles.words}>
            <Shape width="30%" />
            <Shape width="50%" />
          </View>
        </View>
      ))}
    </View>
  );
}

const useStyles = createStyles((c) => ({
  box: { borderRadius: theme.radius.big, backgroundColor: c.group },
  row: { minHeight: 66, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 13 },
  words: { flex: 1, gap: 8 },
}));
