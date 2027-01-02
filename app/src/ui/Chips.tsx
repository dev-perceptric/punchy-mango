import { useEffect, useRef } from 'react';
import { Pressable, ScrollView, View, type ScrollViewInstance } from 'react-native';

import { createStyles, theme } from '../theme';
import { Text } from './Text';

// How much of the ones before it stays in view.
const BEFORE = 110;

type Props = { label: string; options: { id: string; name: string }[]; picked: string; onPick: (id: string) => void; /** For a few short ones: what doesn't fit goes on the next line, so all of them always show. */ wraps?: boolean };

/** One choice out of a few, in a line that scrolls sideways. */
export function Chips({ label, options, picked, onPick, wraps = false }: Props) {
  const styles = useStyles();
  const line = useRef<ScrollViewInstance>(null);
  const places = useRef<Record<string, number>>({});
  // The picked one can be past the edge, such as after “Cut it out”.
  useEffect(() => { line.current?.scrollTo({ x: Math.max(0, (places.current[picked] ?? 0) - BEFORE), animated: false }); }, [picked]);
  const chips = options.map(({ id, name }) => (
    <Pressable
      key={id}
      role="radio"
      accessibilityLabel={name}
      accessibilityState={{ checked: id === picked }}
      onLayout={({ nativeEvent: { layout } }) => { places.current[id] = layout.x; }}
      onPress={() => onPick(id)}
      style={[styles.chip, id === picked && styles.picked]}>
      <Text kind="medium" color={id === picked ? 'paper' : 'ink'} style={styles.name}>{name}</Text>
    </Pressable>
  ));
  if (wraps) return <View role="radiogroup" accessibilityLabel={label} style={styles.lines}>{chips}</View>;
  return (
    <ScrollView ref={line} horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" role="radiogroup" accessibilityLabel={label} style={styles.line} contentContainerStyle={styles.chips}>
      {chips}
    </ScrollView>
  );
}

const useStyles = createStyles((c) => ({
  // Up to the sides of the screen, so it shows that there's more.
  line: { marginHorizontal: -theme.space.edge, flexGrow: 0 },
  chips: { paddingHorizontal: theme.space.edge, gap: 8 },
  lines: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: theme.touch, minWidth: theme.touch, paddingHorizontal: 16, paddingVertical: 8, borderRadius: theme.radius.round, alignItems: 'center', justifyContent: 'center', backgroundColor: c.fill },
  picked: { backgroundColor: c.ink },
  name: { fontSize: 15, lineHeight: 20 },
}));
