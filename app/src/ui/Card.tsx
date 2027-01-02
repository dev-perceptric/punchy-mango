import type { ReactNode } from 'react';
import { View } from 'react-native';

import { createStyles, theme } from '../theme';

/** Something by itself, with a thin line around it. At most two buttons in one. */
export function Card({ testID, children }: { testID?: string; children: ReactNode }) {
  return <View testID={testID} style={useStyles().card}>{children}</View>;
}

const useStyles = createStyles((c) => ({
  card: { borderWidth: 1, borderColor: c.line, borderRadius: theme.radius.big, backgroundColor: c.paper, padding: 15, gap: 12 },
}));
