import { useState } from 'react';
import { View } from 'react-native';

import { count, money } from '../say';
import { createStyles, theme } from '../theme';
import type { Numbers } from '../types';
import { Shape } from './Shape';
import { Text, useTextSize } from './Text';

/** Three numbers next to each other, or below each other when the text is large or a number is long. */
export function Strip({ days, total: { currency, spend, results } }: { days: number; total: Numbers['totals'][0] }) {
  const styles = useStyles();
  const { large } = useTextSize();
  const [width, setWidth] = useState(0);
  // The same rounding as on Ads.
  const shown = count(results);
  const each = results > 0 && shown !== '0' ? money(Math.round((spend / results) * 100) / 100, currency) : '–';
  const all = [[`Spent in ${days} days`, money(spend, currency)], ['Results', shown], ['Each', each]] as const;
  // About what a number takes, at 21 points.
  const isTight = large || (width > 0 && all.some(([, value]) => value.length * 12 > width / 3));
  return (
    <View accessible accessibilityLabel={all.map(([name, value]) => `${name}: ${value === '–' ? 'nothing yet' : value}`).join(', ')} onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width - 32)} style={[styles.strip, isTight && styles.stacked]}>
      {all.map(([name, value], i) => (
        <View key={name} style={isTight ? styles.line : [styles.one, i === 0 && styles.first]}>
          <Text kind="detail" color="mute" style={styles.name}>{name}</Text>
          <Text kind="heading">{value}</Text>
        </View>
      ))}
    </View>
  );
}

/** Its grey shape, while it loads. */
export function StripShape() {
  const styles = useStyles();
  return (
    <View accessible accessibilityLabel="Loading" accessibilityState={{ busy: true }} style={styles.strip}>
      {[0, 1, 2].map((i) => <View key={i} style={[styles.one, styles.shape]}><Shape width="70%" height={10} /><Shape width="55%" height={18} /></View>)}
    </View>
  );
}

const useStyles = createStyles((c) => ({
  strip: { backgroundColor: c.group, borderRadius: theme.radius.big, paddingVertical: 14, paddingHorizontal: 16, flexDirection: 'row', gap: 10 },
  stacked: { flexDirection: 'column', gap: 8 },
  one: { flex: 1 },
  first: { flex: 1.15 },
  shape: { gap: 9, paddingVertical: 4 },
  line: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', columnGap: 12 },
  name: { fontSize: 13.5 },
}));
