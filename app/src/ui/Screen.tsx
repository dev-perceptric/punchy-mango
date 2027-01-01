import type { ReactNode, Ref } from 'react';
import { RefreshControl, ScrollView, View, type ScrollViewInstance } from 'react-native';
import { SafeAreaView } from 'react-native-screens/experimental';

import { createStyles, theme, useColors } from '../theme';
import { IconButton } from './IconButton';
import { ICONS } from './icons';
import { ProfileCircle } from './ProfileCircle';
import { Text, useTextSize } from './Text';

type Props = {
  title: string;
  refreshing?: boolean;
  onRefresh?: () => void;
  /** Stays at the bottom while the rest scrolls. At the largest text sizes it would take too much room, so there it comes last. */
  footer?: ReactNode;
  /** The profile circle next to the title, for a tab. */
  hasProfile?: boolean;
  /** For a sheet: a small title in the middle of the bar at the top, or a big one in the middle below it. Without it the title is big, at the left. */
  titleAt?: 'bar' | 'below';
  /** Shows the round Close next to the title, for a page without a way back at the top. */
  onClose?: () => void;
  ref?: Ref<ScrollViewInstance>;
  children: ReactNode;
};

// At the largest text sizes one long word, such as “Notifications”, would break in the middle on a small iPhone.
const mostFor = (title: string) => (title.split(' ').some((word) => word.length > 12) ? 1.5 : undefined);

// The wrapper keeps words out from under the clock. The ScrollView stays its first child,
// because the native tab bar looks there to make room at the bottom and to scroll to the top.
export function Screen({ title, refreshing = false, onRefresh, footer, hasProfile = false, titleAt, onClose, ref, children }: Props) {
  const styles = useStyles();
  const c = useColors();
  const { large } = useTextSize();
  return (
    <SafeAreaView edges={{ top: true, bottom: Boolean(footer) }} collapsable={false} style={styles.screen}>
      <ScrollView
        ref={ref}
        testID="screen"
        contentInsetAdjustmentBehavior="automatic"
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
        refreshControl={onRefresh && <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={c.ink} />}>
        <View style={styles.top}>
          {/* As wide as Close, so the title is really in the middle. */}
          {titleAt === 'bar' && <View style={styles.side} />}
          {titleAt === 'below' ? <View style={styles.title} /> : <Text kind={titleAt ? 'strong' : 'title'} role="heading" maxFontSizeMultiplier={mostFor(title)} style={[styles.title, titleAt && styles.middle]}>{title}</Text>}
          {hasProfile && <ProfileCircle />}
          {onClose && <IconButton icon={ICONS.close} label="Close" size={16} onPress={onClose} />}
        </View>
        {titleAt === 'below' && <Text kind="title" role="heading" maxFontSizeMultiplier={mostFor(title)} style={styles.middle}>{title}</Text>}
        {children}
        {large && footer}
      </ScrollView>
      {!large && footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

const useStyles = createStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.paper },
  content: { paddingHorizontal: theme.space.edge, paddingTop: 8, paddingBottom: 24, gap: theme.space.gap },
  top: { minHeight: theme.touch, flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { flex: 1 },
  side: { width: theme.touch },
  middle: { textAlign: 'center' },
  footer: { paddingHorizontal: theme.space.edge, paddingVertical: 12 },
}));
