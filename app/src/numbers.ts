import AsyncStorage from '@react-native-async-storage/async-storage';
import { queryOptions, useQuery } from '@tanstack/react-query';

import { api, samePerson } from './api';
import { askFresh } from './fresh';
import { OWNER } from './phone';
import type { Numbers, TodayAnswer } from './types';

// The last numbers that could be read stay on the phone, to show while new ones load. Signing out removes them with everything else.
const SAVED = 'numbers';
type Saved = { owner: string | null; numbers: Numbers };

const savedQuery = queryOptions({ queryKey: ['numbers'], queryFn: readSaved, staleTime: Infinity });

async function readSaved(): Promise<Numbers | null> {
  const [[, kept], [, owner]] = await AsyncStorage.multiGet([SAVED, OWNER]);
  try {
    const saved = JSON.parse(kept ?? 'null') as Saved | null;
    return saved?.owner === owner && Array.isArray(saved?.numbers.totals) ? saved.numbers : null;
  } catch {
    return null;
  }
}

/** Never throws: without this, there's only nothing to show at the next start. */
async function save(numbers: Numbers, isSame: () => boolean) {
  try {
    const owner = await AsyncStorage.getItem(OWNER);
    if (!isSame()) return;
    await AsyncStorage.setItem(SAVED, JSON.stringify({ owner, numbers } satisfies Saved));
    // Signing out may have cleared the phone just before this was written.
    if (!isSame()) await AsyncStorage.removeItem(SAVED);
  } catch {}
}

/** What the server says about today, and the last `numbers` that could be read, which may be older. */
export function useToday() {
  const today = useQuery({
    queryKey: ['today'],
    queryFn: async ({ client }) => {
      const isSame = samePerson();
      const { said: answer } = await askFresh(() => api.get<TodayAnswer>('/api/today'));
      if (isSame() && !answer.problem && Array.isArray(answer.totals)) {
        const { days, totals, missing, checkedAt } = answer;
        const numbers = { days, totals, missing, checkedAt };
        await client.cancelQueries(savedQuery);
        if (isSame()) {
          client.setQueryData(savedQuery.queryKey, numbers);
          save(numbers, isSame);
        }
      }
      return answer;
    },
  });
  const { data: numbers } = useQuery(savedQuery);
  return { today, numbers: numbers ?? undefined };
}
