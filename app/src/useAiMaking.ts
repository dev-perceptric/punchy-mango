import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { AccessibilityInfo, Alert } from 'react-native';

import { samePerson } from './api';
import { creationsQuery, setAgreed } from './make';
import { useWork } from './useWork';

const STOPPED = 'AI in Create is off. We’ll ask again before you make something.';

/** Taking back the yes to sending things to the companies behind Create. The chat has its own. */
export function useAiMaking() {
  const client = useQueryClient();
  const query = useQuery(creationsQuery);
  const { busy, problem, run } = useWork();
  const [done, setDone] = useState('');
  const stop = () => run(async () => {
    setDone('');
    if (!(await setAgreed(client, false))) return;
    setDone(STOPPED);
    AccessibilityInfo.announceForAccessibility(STOPPED);
  });
  const askToStop = () => {
    const isSame = samePerson();
    Alert.alert('Stop AI in Create?', 'We won’t send your words or photos to the AI any more, until you say yes again. What’s being made now is still finished first, and what you’ve made stays.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Stop', style: 'destructive', onPress: () => { if (isSame()) stop(); } },
    ]);
  };
  return { query, hasAgreed: query.data?.agreed ?? false, busy, problem, done, askToStop };
}
