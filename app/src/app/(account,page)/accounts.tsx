import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { roomWords, useAds } from '@/ads';
import { api, Problem } from '@/api';
import type { Ads } from '@/types';
import { Button } from '@/ui/Button';
import { Group } from '@/ui/Group';
import { Notice } from '@/ui/Notice';
import { PlatformLogo } from '@/ui/PlatformLogo';
import { Row } from '@/ui/Row';
import { RowShapes } from '@/ui/RowShapes';
import { Screen } from '@/ui/Screen';
import { Text, useTextSize } from '@/ui/Text';
import { useOpen } from '@/useOpen';
import { useToPlans } from '@/useWays';
import { useWork } from '@/useWork';

const KEEPS_PLACE = 'This one was worked on this week, so it keeps its place for now.';
const FULL = ' Stop using another one first.';

/** Which ad accounts have a place in the plan. */
export default function Accounts() {
  const open = useOpen();
  const client = useQueryClient();
  const { data, error, isFetching, refetch } = useAds();
  const { busy, problem, code, run } = useWork();
  const toPlans = useToPlans();
  const [about, setAbout] = useState<string | null>(null);
  const { grow } = useTextSize();
  const logo = Math.min(grow(28), 40);

  const accounts = data?.adAccounts ?? [];
  const use = ({ id, used }: Ads['adAccounts'][0]) => {
    if (busy) return;
    setAbout(id);
    run(async () => {
      try {
        await api.post('/api/ads/use', { id, used: !used });
      } catch (wrong) {
        // The app has one sentence for a full plan, which doesn't say what helps here.
        if (wrong instanceof Problem && wrong.code === 'plan') throw used ? new Problem(KEEPS_PLACE, wrong.status) : new Problem(wrong.message + FULL, wrong.status, wrong.code);
        throw wrong;
      } finally {
        // Also after a lost answer, because it may have worked.
        await refetch();
        client.invalidateQueries({ queryKey: ['today'] });
      }
    });
  };

  return (
    <Screen title="Ad accounts in use">
      {data && <Text color="mute">{accounts.length ? roomWords(data) : 'There are no ad accounts yet.'}</Text>}
      {data && !accounts.length ? <Button title="Ad platforms" onPress={() => open('/connect')} /> : null}
      {problem ? <Notice bad text={problem} action={code === 'plan' ? toPlans : undefined} /> : null}
      {!data && (error && !isFetching ? <Notice bad text={error.message} action={{ title: 'Try again', onPress: () => { refetch(); } }} /> : <RowShapes count={3} />)}
      {accounts.length > 0 && (
        <Group>
          {accounts.map((account) => {
            const title = account.used ? 'Stop using' : 'Use';
            const isBusy = busy && about === account.id;
            return (
              <Row
                key={account.id}
                left={<PlatformLogo name={account.platform} size={logo} />}
                title={account.name}
                detail={account.platform}
                right={<Button small raised kind="quiet" title={title} label={`${title} ${account.name}`} busy={isBusy} disabled={busy && !isBusy} onPress={() => use(account)} />}
              />
            );
          })}
        </Group>
      )}
    </Screen>
  );
}
