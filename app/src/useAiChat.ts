import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { AccessibilityInfo, Alert } from 'react-native';

import { api, Problem, samePerson } from './api';
import { chatsQuery } from './chat';
import { readOwner, saveDraft } from './phone';
import { useWork } from './useWork';

const STOPPED = 'AI chat is off. We’ll ask again before your next message.';
const GONE = 'Your chats are deleted.';
const NOT_ALL = 'Not all chats were deleted. Try again.';

/** Taking back the yes to AI chat, and deleting every chat. Nothing is sent before someone answers the iPhone's question. */
export function useAiChat() {
  const client = useQueryClient();
  const query = useQuery(chatsQuery);
  const { data } = query;
  const { busy, problem, run } = useWork();
  const [done, setDone] = useState('');
  const say = (words: string) => { setDone(words); AccessibilityInfo.announceForAccessibility(words); };

  const removeAll = () => run(async () => {
    setDone('');
    const isSame = samePerson();
    const owner = await readOwner().catch(() => null);
    // With chat switched off the server doesn't list them any more, but it still deletes the ones the app knows.
    const { chats } = await api.get<NonNullable<typeof data>>('/api/chats').catch((wrong: Problem) => {
      if (wrong.code === 'off' && data) return data;
      throw wrong;
    });
    const gone = new Set<string>();
    // The server deletes them one by one.
    for (const { id } of chats) {
      if (!isSame()) return;
      // Already gone is what was asked for.
      const isGone = await api.remove(`/api/chats/${encodeURIComponent(id)}`).then(() => true, (wrong: Problem) => wrong.status === 404);
      if (isGone && owner && isSame()) saveDraft(owner, id, null);
      if (isGone) gone.add(id);
    }
    if (!isSame()) return;
    await client.cancelQueries(chatsQuery);
    client.setQueryData(chatsQuery.queryKey, (was) => was && { ...was, chats: was.chats.filter(({ id }) => !gone.has(id)) });
    await query.refetch();
    if (!isSame()) return;
    if (gone.size < chats.length) throw new Problem(NOT_ALL, 0);
    say(GONE);
  });
  const askToRemove = (title: string) => {
    const isSame = samePerson();
    Alert.alert(title, 'They’ll be gone for good. Changes that wait for your yes stay in Ads.', [
      { text: 'Keep them', style: 'cancel' },
      { text: 'Delete all', style: 'destructive', onPress: () => { if (isSame()) removeAll(); } },
    ]);
  };

  const stop = () => run(async () => {
    setDone('');
    const isSame = samePerson();
    await api.remove('/api/chat/agree');
    if (!isSame()) return;
    // An older answer that's still on its way would say they agreed.
    await client.cancelQueries(chatsQuery);
    client.setQueryData(chatsQuery.queryKey, (was) => was && { ...was, agreed: false });
    say(STOPPED);
    if (client.getQueryData(chatsQuery.queryKey)?.chats?.length) askToRemove('Delete all your chats too?');
  });
  const askToStop = () => {
    const isSame = samePerson();
    Alert.alert('Stop AI chat?', 'We won’t send anything to the AI any more, until you say yes again.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Stop', style: 'destructive', onPress: () => { if (isSame()) stop(); } },
    ]);
  };

  return { query, hasAgreed: data?.agreed ?? false, hasChats: Boolean(data?.chats?.length), busy, problem, done, askToStop, askToRemoveAll: () => askToRemove('Delete all your chats?') };
}
