import { SymbolView } from 'expo-symbols';
import { Pressable, View } from 'react-native';

import { createStyles, theme, useColors } from '../theme';
import { ICONS, type Icon } from './icons';
import { Text, useTextSize } from './Text';

const ALL: { icon: Icon; text: string }[] = [
  { icon: ICONS.trend, text: 'How did my ads do this week?' },
  { icon: ICONS.waste, text: 'Which ads are wasting money?' },
  { icon: ICONS.launch, text: 'Help me launch a campaign' },
];

/** Right above the field of a new chat. A tap sends it. */
export function Suggestions({ disabled = false, onPick }: { disabled?: boolean; onPick: (text: string) => void }) {
  const styles = useStyles();
  const c = useColors();
  const { grow } = useTextSize();
  return (
    <View>
      {ALL.map(({ icon, text }) => (
        <Pressable key={text} role="button" accessibilityLabel={text} accessibilityState={{ disabled }} disabled={disabled} onPress={() => onPick(text)} style={({ pressed }) => [styles.one, pressed && styles.pressed]}>
          <SymbolView name={icon} size={grow(21)} tintColor={c.mute} />
          <Text style={styles.words}>{text}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const useStyles = createStyles(() => ({
  one: { minHeight: theme.touch + 2, paddingHorizontal: 6, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 14 },
  pressed: { opacity: 0.6 },
  words: { flex: 1 },
}));
