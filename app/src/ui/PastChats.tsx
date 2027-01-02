import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, type ReactNode } from 'react';
import { Alert, Pressable, ScrollView, useWindowDimensions, View } from 'react-native';

import { api, type Problem } from '../api';
import { chatsQuery } from '../chat';
import { when } from '../say';
import { createStyles, theme } from '../theme';
import type { Chats } from '../types';
import { useWork } from '../useWork';
import { Group } from './Group';
import { Notice } from './Notice';
import { Row } from './Row';
import { RowShapes } from './RowShapes';
import { Sheet } from './Sheet';
import { Text } from './Text';

const GONE = 'A chat is deleted 30 days after its last message.';

type Props = { onClose: () => void; onOpen: (id: string) => void; onDeleted: (id: string) => void };

/** Every chat that's still there, the newest first. Swiping one to the left shows Delete. */
export function PastChats({ onClose, onOpen, onDeleted }: Props) {
  const client = useQueryClient();
  const { data, error, isFetching, refetch } = useQuery(chatsQuery);
  const { busy, problem, run } = useWork();
  useEffect(() => { refetch(); }, [refetch]);

  const remove = (id: string) => run(async () => {
    await api.remove(`/api/chats/${encodeURIComponent(id)}`).catch((wrong: Problem) => {
      // Already gone is what was asked for.
      if (wrong.status !== 404) throw wrong;
    });
    client.setQueryData(chatsQuery.queryKey, (was: Chats | undefined) => was && { ...was, chats: was.chats.filter((chat) => chat.id !== id) });
    onDeleted(id);
  });
  const askToRemove = ({ id, title }: Chats['chats'][0]) => Alert.alert('Delete this chat?', `“${title}” will be gone for good. Changes that wait for your yes stay in Ads.`, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: () => { remove(id); } },
  ]);

  return (
    <Sheet title="Your chats" hasClose onClose={onClose}>
      {problem ? <Notice bad text={problem} /> : null}
      {!data && (error && !isFetching ? <Notice bad text={error.message} action={{ title: 'Try again', onPress: () => { refetch(); } }} /> : <RowShapes count={4} />)}
      {data && !data.chats.length ? <Text color="mute">{`No chats yet. ${GONE}`}</Text> : null}
      {data?.chats.length ? (
        <Group note={GONE}>
          {data.chats.map((chat) => (
            <Swiped key={chat.id} label={`Delete: ${chat.title}`} disabled={busy} onDelete={() => askToRemove(chat)}>
              <Row title={chat.title} detail={`Last message ${when(chat.at)}`} onPress={() => onOpen(chat.id)} />
            </Swiped>
          ))}
        </Group>
      ) : null}
    </Sheet>
  );
}

type SwipedProps = { label: string; disabled: boolean; onDelete: () => void; children: ReactNode };

// The iPhone's own sideways scrolling, with Delete waiting past the edge. VoiceOver finds the button after the row.
function Swiped({ label, disabled, onDelete, children }: SwipedProps) {
  const styles = useStyles();
  const width = useWindowDimensions().width - 2 * theme.space.edge;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} snapToEnd decelerationRate="fast" bounces={false} directionalLockEnabled>
      <View style={{ width }}>{children}</View>
      <Pressable role="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onDelete} style={styles.delete}>
        <Text kind="strong" color="onBad">Delete</Text>
      </Pressable>
    </ScrollView>
  );
}

const useStyles = createStyles((c) => ({
  delete: { minWidth: 92, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: c.bad },
}));
