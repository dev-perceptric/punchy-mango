import { useIsFocused } from 'expo-router';
import type { ReactNode } from 'react';
import { Modal, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { createStyles, OnSheet, theme } from '../theme';
import { IconButton } from './IconButton';
import { ICONS } from './icons';
import { Text, useTextSize } from './Text';

type Props = {
  title: string;
  /** Also when it's swiped down. */
  onClose: () => void;
  /** Once it's really there: an iPhone refuses a sheet while another one is open. */
  onShow?: () => void;
  /** Shows the round Close at the top. A sheet that asks something, with its own answers at the end, doesn't need it. */
  hasClose?: boolean;
  /** Stays at the bottom, near the thumb, such as the answers to a question. At the largest text sizes it scrolls along. */
  footer?: ReactNode;
  children: ReactNode;
};

/** The iPhone's own sheet, over the screen it belongs to. It hides while that screen doesn't show, such as after a tap on a notification. */
export function Sheet(props: Props) {
  const isFocused = useIsFocused();
  const { onClose, onShow } = props;
  return (
    <Modal visible={isFocused} animationType="slide" presentationStyle="pageSheet" allowSwipeDismissal onRequestClose={onClose} onShow={onShow}>
      <OnSheet value><Inside {...props} /></OnSheet>
    </Modal>
  );
}

function Inside({ title, onClose, hasClose = false, footer, children }: Props) {
  const styles = useStyles();
  const { large } = useTextSize();
  const paddingBottom = Math.max(useSafeAreaInsets().bottom, 24);
  const stays = footer && !large ? <View style={[styles.footer, { paddingBottom }]}>{footer}</View> : null;
  return (
    <View style={styles.sheet}>
      <View style={styles.bar} />
      <ScrollView testID="sheet" contentContainerStyle={[styles.content, !stays && { paddingBottom }]}>
        <View style={styles.top}>
          <Text kind="heading" role="heading" style={styles.title}>{title}</Text>
          {hasClose && <IconButton icon={ICONS.close} label="Close" size={16} onPress={onClose} />}
        </View>
        {children}
        {large && footer ? <View style={styles.answers}>{footer}</View> : null}
      </ScrollView>
      {stays}
    </View>
  );
}

const useStyles = createStyles((c) => ({
  sheet: { flex: 1, backgroundColor: c.paper },
  bar: { alignSelf: 'center', width: 38, height: 5, borderRadius: 3, marginTop: 7, backgroundColor: c.faint, opacity: 0.6 },
  content: { paddingHorizontal: theme.space.edge, paddingTop: 12, paddingBottom: 12, gap: theme.space.gap },
  top: { minHeight: theme.touch, flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { flex: 1 },
  footer: { paddingHorizontal: theme.space.edge, paddingTop: 10, gap: 10 },
  answers: { gap: 10 },
}));
