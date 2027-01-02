import type { ReactNode } from 'react';
import { View } from 'react-native';

import { createStyles, theme } from '../theme';
import { Text } from './Text';

/** Rows that belong together, in one grey box. `title` is a small one above it, and `note` explains something below it. */
export function Group({ title, note, children }: { title?: string; note?: string; children: ReactNode }) {
  const styles = useStyles();
  return (
    <View style={styles.all}>
      {title ? <Text kind="detail" color="mute" role="heading" style={styles.words}>{title}</Text> : null}
      {/* Each row has a line above it. The first one's falls outside the box. */}
      <View style={styles.box}><View style={styles.rows}>{children}</View></View>
      {note ? <Text kind="detail" color="mute" style={styles.words}>{note}</Text> : null}
    </View>
  );
}

const useStyles = createStyles((c) => ({
  all: { gap: 7 },
  words: { paddingHorizontal: 16 },
  box: { borderRadius: theme.radius.big, backgroundColor: c.group, overflow: 'hidden' },
  rows: { marginTop: -1 },
}));
