import { SymbolView } from 'expo-symbols';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { createStyles, useColors } from '../theme';
import { ICONS, type Icon } from './icons';
import { Text, useTextSize } from './Text';

type Words = {
  icon?: Icon;
  /** Something else in the icon's place, such as a logo. */
  left?: ReactNode;
  title: string;
  detail?: string;
  /** Shows the detail in red. The words still have to say what's wrong. */
  bad?: boolean;
};
// VoiceOver reads a row that can be pressed as one button, so it can't hold another one.
type Pressed = {
  onPress: () => void;
  right?: string;
  /** Off for a row that does something right away instead of opening a page. */
  arrow?: boolean;
  /** For what can't be undone, and for signing out. */
  danger?: boolean;
  /** One of several to choose from, which shows a check when it's the one. */
  picked?: boolean;
  /** Shows a green check before the arrow. These words say for VoiceOver what it means, such as “Connected”. */
  done?: string;
};
type Still = {
  onPress?: undefined;
  /** A value, or something of its own such as a button. */
  right?: ReactNode;
  arrow?: undefined;
  danger?: undefined;
  picked?: undefined;
  done?: undefined;
};
type Props = Words & (Pressed | Still);

/** One line in a `Group`. */
export function Row({ icon, left, title, detail, bad = false, right, onPress, arrow = true, danger = false, picked, done }: Props) {
  const styles = useStyles();
  const c = useColors();
  const { large: stacked, grow } = useTextSize();
  const value = typeof right === 'string' ? right : undefined;
  const ownPart = right != null && value === undefined;
  const all = [title, detail, value, done].filter(Boolean).join(', ');
  const first = icon ? <SymbolView name={icon} size={grow(22)} tintColor={danger ? c.bad : c.ink} /> : left;

  const inside = (
    <>
      <View style={[styles.line, Boolean(first) && styles.inset]} />
      {first && <View testID="row-left" style={stacked && styles.top}>{first}</View>}
      <View testID="row-words" style={[styles.words, stacked && styles.stacked]}>
        <View style={!stacked && styles.name} accessible={ownPart}>
          <Text kind={detail ? 'strong' : 'body'} color={danger ? 'bad' : 'ink'}>{title}</Text>
          {detail ? <Text kind="detail" color={bad ? 'bad' : 'mute'}>{detail}</Text> : null}
        </View>
        {value === undefined ? right : <Text color="mute" style={!stacked && styles.value}>{value}</Text>}
      </View>
    </>
  );

  if (!onPress) {
    return <View style={styles.row} accessible={!ownPart} accessibilityLabel={ownPart ? undefined : all}>{inside}</View>;
  }
  return (
    <Pressable role="button" accessibilityLabel={all} accessibilityState={picked === undefined ? undefined : { selected: picked }} onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      {inside}
      {picked ? <SymbolView name={ICONS.check} size={grow(17)} weight="semibold" tintColor={c.ink} /> : null}
      {done ? <SymbolView testID="row-done" name={ICONS.check} size={grow(17)} weight="semibold" tintColor={c.ok} /> : null}
      {arrow && picked === undefined && <SymbolView testID="row-arrow" name={ICONS.more} size={grow(13)} weight="semibold" tintColor={c.faint} />}
    </Pressable>
  );
}

const useStyles = createStyles((c) => ({
  row: { minHeight: 52, paddingVertical: 11, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 13 },
  line: { position: 'absolute', top: 0, left: 16, right: 0, height: 1, backgroundColor: c.line },
  // Past the icon, as the iPhone's own lists do.
  inset: { left: 51 },
  pressed: { backgroundColor: c.line },
  // Next to the name, which is the first of many lines.
  top: { alignSelf: 'flex-start', paddingTop: 8 },
  words: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  stacked: { flexDirection: 'column', alignItems: 'stretch', gap: 6 },
  name: { flex: 1 },
  value: { flexShrink: 1, maxWidth: '55%', textAlign: 'right' },
}));
