import { View, type DimensionValue } from 'react-native';

import { createStyles } from '../theme';

/** One grey bar where words or a picture will be. Put them in a `Loading`. */
export function Shape({ width, height = 12 }: { width: DimensionValue; height?: number }) {
  return <View style={[useStyles().bar, { width, height, borderRadius: Math.min(height / 2, 14) }]} />;
}

const useStyles = createStyles((c) => ({ bar: { backgroundColor: c.line } }));
