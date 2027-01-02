import { Pressable, View } from 'react-native';

import { createStyles, theme } from '../theme';
import { Text, useTextSize } from './Text';

type Props = { /** What VoiceOver says it's about. */ label: string; options: { id: string; name: string }[]; picked: string; onPick: (id: string) => void };

/** One of a few, all next to each other. It's drawn here, because nothing that's installed brings the iPhone's own. */
export function Segmented({ label, options, picked, onPick }: Props) {
  const styles = useStyles();
  const { large } = useTextSize();
  return (
    <View role="radiogroup" accessibilityLabel={label} style={[styles.all, large && styles.stacked]}>
      {options.map(({ id, name }) => (
        <Pressable key={id} role="radio" accessibilityLabel={name} accessibilityState={{ checked: id === picked }} onPress={() => onPick(id)} style={[styles.one, !large && styles.next, id === picked && styles.picked]}>
          <Text kind="medium" numberOfLines={large ? undefined : 1} style={styles.name}>{name}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const useStyles = createStyles((c) => ({
  all: { flexDirection: 'row', padding: 3, borderRadius: 15, backgroundColor: c.fill },
  stacked: { flexDirection: 'column' },
  one: { minHeight: theme.touch, paddingHorizontal: 6, paddingVertical: 6, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  next: { flex: 1 },
  picked: { backgroundColor: c.raised, boxShadow: `0 1px 4px ${c.shadow}` },
  name: { fontSize: 15, lineHeight: 20 },
}));
