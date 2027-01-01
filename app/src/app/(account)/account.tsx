import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCanBuy } from '@/about';
import { accountQuery, creditIn } from '@/account';
import { currenciesIn, isConnected, useAds } from '@/ads';
import type { Problem } from '@/api';
import { perDay } from '@/limit';
import { useAlerts } from '@/push';
import { count, credit } from '@/say';
import { useSession } from '@/session';
import { Group } from '@/ui/Group';
import { ICONS } from '@/ui/icons';
import { Notice } from '@/ui/Notice';
import { Row } from '@/ui/Row';
import { Screen } from '@/ui/Screen';
import { Who, WhoShape } from '@/ui/Who';
import { useOpen, type Page } from '@/useOpen';
import { useReadAgain } from '@/useReadAgain';

export default function Account() {
  const router = useRouter();
  const open = useOpen();
  const { leave } = useSession();
  const account = useQuery(accountQuery);
  const ads = useAds();
  const alerts = useAlerts();
  // Opened by a link there may be nothing below it.
  const close = () => (router.canGoBack() ? router.back() : router.dismissTo('/'));
  const canBuy = useCanBuy();
  useReadAgain(account, ads);

  // A pass that ended has its own words on Welcome.
  const wrong = [...new Set([account.error, ads.error].filter((error) => error && (error as Problem).status !== 401).map((error) => error!.message))];
  const again = () => { account.refetch(); ads.refetch(); };
  const left = account.data && creditIn(account.data);
  const { platforms = [], adAccounts = [], plan, dailyLimit } = ads.data ?? {};
  const connected = platforms.filter(isConnected).length;
  const to = (page: Page) => () => open(page);

  return (
    <Screen title="Account" titleAt="bar" onClose={close}>
      {account.data ? <Who account={account.data} /> : !account.error && <WhoShape />}
      {wrong.length ? <Notice bad text={wrong.join(' ')} action={{ title: 'Try again', onPress: again }} /> : null}
      <Group>
        {canBuy ? <Row icon={ICONS.plan} title="Plan" right={account.data?.plan?.name} onPress={to('/plans')} /> : null}
        <Row icon={ICONS.credit} title="AI credit" right={typeof left === 'number' ? credit(left) : undefined} onPress={to('/credit')} />
      </Group>
      <Group title="Your ads">
        <Row icon={ICONS.link} title="Ad platforms" right={ads.data && (connected ? count(connected) : 'None yet')} onPress={to('/connect')} />
        <Row icon={ICONS.accounts} title="Ad accounts in use" right={plan && adAccounts.length ? `${adAccounts.filter(({ used }) => used).length} of ${plan.adAccounts}` : undefined} onPress={to('/accounts')} />
        {/* Without an ad account nobody knows which currency it counts in. */}
        <Row icon={ICONS.limit} title="Daily limit" right={ads.data && adAccounts.length && dailyLimit !== undefined ? perDay(dailyLimit, currenciesIn(ads.data)) : undefined} onPress={to('/limit')} />
        <Row icon={ICONS.clock} title="What it changed" onPress={to('/changed')} />
      </Group>
      <Group title="App">
        <Row icon={ICONS.bell} title="Notifications" right={alerts.state === 'loading' ? undefined : alerts.state !== 'on' ? 'Off' : alerts.problem ? 'Not on yet' : 'On'} onPress={to('/notifications')} />
        <Row icon={ICONS.apps} title="Connected AI apps" onPress={to('/apps')} />
        <Row icon={ICONS.help} title="Help" onPress={to('/help')} />
        <Row icon={ICONS.privacy} title="Privacy and AI" onPress={to('/privacy')} />
      </Group>
      <Group>
        <Row danger title="Sign out" arrow={false} onPress={() => { leave(); }} />
        <Row danger title="Delete account" arrow={false} onPress={to('/delete')} />
      </Group>
    </Screen>
  );
}
