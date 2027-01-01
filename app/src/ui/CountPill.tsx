import { View } from 'react-native';

import { createStyles } from '../theme';
import { count } from '../say';
import { Text } from './Text';

/** How many, in mango, such as next to “Needs your yes”. */
export function CountPill({ n }: { n: number }) {
  return <View style={useStyles().pill}><Text kind="detail" color="onMango" style={{ fontWeight: '600' }}>{count(n)}</Text></View>;
}

const useStyles = createStyles((c) => ({ pill: { minWidth: 27, paddingHorizontal: 8, paddingVertical: 1, borderRadius: 99, alignItems: 'center', backgroundColor: c.mango } }));
