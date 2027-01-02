import { useCanGoBack, useRouter } from 'expo-router';
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Alert, StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { accountsOn, connectPlatform, isConnected, roomWords, useAds, useSearch } from '@/ads';
import { api, Problem } from '@/api';
import { useSession } from '@/session';
import type { Ads, Platform } from '@/types';
import { Button } from '@/ui/Button';
import { Group } from '@/ui/Group';
import { Notice } from '@/ui/Notice';
import { PlatformLogo } from '@/ui/PlatformLogo';
import { Row } from '@/ui/Row';
import { RowShapes } from '@/ui/RowShapes';
import { Screen } from '@/ui/Screen';
import { Sheet } from '@/ui/Sheet';
import { Text, useTextSize } from '@/ui/Text';
import { useOpen } from '@/useOpen';
import { useToPlans } from '@/useWays';
import { useWork } from '@/useWork';

const FAILED = 'That didn’t connect. Try again, and say yes to everything it asks for.';
const ASLEEP = 'We disconnected your ad accounts because nobody used them for two weeks. Your ads kept running. Connect them again below.';
const NOT_FOUND = 'We couldn’t find an ad account in that login. Check that you picked one, or try another login.';

export default function Connect() {
  const router = useRouter();
  const open = useOpen();
  const { skipConnect } = useSession();
  const ads = useAds();
  const { data, error, errorUpdateCount, isFetching, refetch } = ads;
  const { searching, notFound, again } = useSearch(ads);
  const { busy, problem, code, run } = useWork();
  const toPlans = useToPlans();
  // Which platform the work and its problem are about. Null is the whole list.
  const [about, setAbout] = useState<string | null>(null);
  // Whose sheet is open. It closes by itself once that platform isn't connected any more.
  const [openId, setOpenId] = useState<string | null>(null);
  const shown = data?.platforms.find((platform) => platform.id === openId && isConnected(platform));
  if (openId && data && !shown) setOpenId(null);
  const page = useRef<ScrollViewInstance>(null);
  const here = useIsHere();
  const { grow } = useTextSize();
  const logo = Math.min(grow(28), 40);

  const work = (id: string | null, job: () => Promise<void>) => {
    if (busy) return;
    setAbout(id);
    run(job);
  };
  // An iPhone doesn't read out words that appear by themselves. What goes wrong after a tap is read out by useWork.
  const tapped = useRef(false);
  const firstProblem = data ? undefined : error?.message;
  useEffect(() => {
    if (!firstProblem) return;
    if (!tapped.current) AccessibilityInfo.announceForAccessibility(firstProblem);
    // The next one may come by itself again.
    tapped.current = false;
    // Also when the same words come again.
  }, [firstProblem, errorUpdateCount]);
  useEffect(() => {
    if (notFound) AccessibilityInfo.announceForAccessibility(NOT_FOUND);
  }, [notFound]);

  const read = async () => {
    tapped.current = true;
    const now = await refetch();
    if (now.error) throw now.error;
    return now.data!;
  };

  const readAll = () => work(null, async () => { again(); await read(); });

  const connect = ({ id }: Platform) => work(id, async () => {
    const how = await connectPlatform(id, here);
    if (!here()) return;
    again();
    // Closing the page is never a problem, and it may have worked in the platform's own app.
    if (how === 'closed') return void await refetch();
    const now = await read();
    if (now.platforms.some((platform) => platform.id === id && isConnected(platform))) page.current?.scrollTo?.({ y: 0 });
    else if (how === 'failed') throw new Problem(FAILED, 0);
  });
  const disconnect = ({ id, name, logins }: Platform) => Alert.alert(
    `Disconnect ${name}?`,
    'Your ads keep running, but Punchy Mango can’t look after them.',
    [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Disconnect',
        style: 'destructive',
        onPress: () => work(id, async () => {
          try {
            for (const login of logins) await api.remove(`/api/ads/logins/${encodeURIComponent(login.id)}`);
          } catch (wrong) {
            await refetch();
            throw wrong;
          }
          await read();
        }),
      },
    ],
  );
  const lookAgain = ({ id }: Platform) => work(id, async () => { again(); await read(); });

  const rightOf = (platform: Platform) => {
    const { id, name, logins } = platform;
    const waiting = busy && about === id;
    const title = logins.length ? 'Reconnect' : 'Connect';
    return <Button small raised kind="quiet" title={title} label={`${title} ${name}`} busy={waiting} disabled={busy && !waiting} onPress={() => connect(platform)} />;
  };
  const rowOf = (platform: Platform) => {
    const row = { left: <PlatformLogo name={platform.id} size={logo} />, title: platform.name, ...detailOf(platform, data!, searching) };
    if (!isConnected(platform)) return <Row {...row} right={rightOf(platform)} />;
    return <Row {...row} done={row.bad ? undefined : 'Connected'} onPress={() => setOpenId(platform.id)} />;
  };
  const problemAt = (id: string) => (about === id && problem ? <Notice bad text={problem} action={code === 'plan' ? toPlans : undefined} /> : null);

  // After signing in this is the only page, so it needs a way on. From Account there's the way back.
  const isOnlyPage = !useCanGoBack();
  const goOn = () => { skipConnect(); router.dismissTo('/'); };
  const connected = data?.platforms.some(isConnected);

  return (
    <Screen
      ref={page}
      title="Connect your ads"
      refreshing={busy && about === null && Boolean(data)}
      onRefresh={readAll}
      footer={isOnlyPage && <Button title={connected ? 'Go to Home' : 'I’ll do this later'} kind={connected ? 'main' : 'quiet'} onPress={goOn} />}>
      <Text color="mute">Sign in on each platform’s own page. We never see your passwords.</Text>
      {data?.asleep && !data.adAccounts.length && <Notice text={ASLEEP} />}
      {data && about === null && problem ? <Notice bad text={problem} /> : null}
      {!data && (error && !isFetching ? <Notice bad text={error.message} action={{ title: 'Try again', onPress: readAll }} /> : <RowShapes count={10} />)}
      {data && (
        <Group>
          {connectedFirst(data.platforms).map((platform) => (
            <Fragment key={platform.id}>
              <View testID="platform">
                {rowOf(platform)}
              </View>
              {/* While its sheet is open, it's said there. */}
              {platform.id !== openId && <View style={styles.problem}>{problemAt(platform.id)}</View>}
            </Fragment>
          ))}
        </Group>
      )}
      {data && <Room ads={data} onChoose={() => open('/accounts')} />}
      {data && shown && (
        <OnePlatform
          platform={shown}
          ads={data}
          searching={searching}
          problem={problemAt(shown.id)}
          busy={busy}
          isAbout={about === shown.id}
          onLookAgain={() => lookAgain(shown)}
          onDisconnect={() => disconnect(shown)}
          onClose={() => setOpenId(null)}
        />
      )}
    </Screen>
  );
}

// Within each half, the server's order stays.
const connectedFirst = (platforms: Platform[]) => [...platforms.filter((p) => p.logins.length), ...platforms.filter((p) => !p.logins.length)];

function detailOf(platform: Platform, ads: Ads, searching: boolean): { detail?: string; bad?: boolean } {
  if (!platform.logins.length) return { detail: platform.also ?? undefined };
  if (!isConnected(platform)) return { detail: 'The sign-in ran out. Connect it again.', bad: true };
  const accounts = accountsOn(platform, ads);
  if (accounts.length) return { detail: accounts.map((account) => account.name).join(', ') };
  return searching ? { detail: 'Looking for your ad accounts…' } : { detail: NOT_FOUND, bad: true };
}

type OnePlatformProps = {
  platform: Platform;
  ads: Ads;
  searching: boolean;
  problem: ReactNode;
  busy: boolean;
  /** Whether what's busy is about this one. */
  isAbout: boolean;
  onLookAgain: () => void;
  onDisconnect: () => void;
  onClose: () => void;
};

/** A connected platform: its ad accounts, and the way to disconnect it. */
function OnePlatform({ platform, ads, searching, problem, busy, isAbout, onLookAgain, onDisconnect, onClose }: OnePlatformProps) {
  const accounts = accountsOn(platform, ads);
  const isEmpty = !searching && !accounts.length;
  const { detail, bad } = detailOf(platform, ads, searching);
  return (
    <Sheet
      title={platform.name}
      hasClose
      onClose={onClose}
      footer={(
        <>
          {isEmpty && <Button title="Try again" label={`Try again with ${platform.name}`} busy={busy && isAbout} disabled={busy} onPress={onLookAgain} />}
          <Button kind="quiet" title="Disconnect" label={`Disconnect ${platform.name}`} busy={busy && isAbout && !isEmpty} disabled={busy} onPress={onDisconnect} />
        </>
      )}>
      {problem}
      {accounts.length
        ? <Group title="Ad accounts">{accounts.map(({ id, name, used }) => <Row key={id} title={name} right={used ? 'In use' : 'Not in use'} />)}</Group>
        : <Text color={bad ? 'bad' : 'mute'}>{detail}</Text>}
    </Sheet>
  );
}

/** Says so when the plan has no room for every ad account. */
function Room({ ads, onChoose }: { ads: Ads; onChoose: () => void }) {
  if (ads.adAccounts.every((account) => account.used)) return null;
  return (
    <Group title="Ad accounts in use" note={roomWords(ads)}>
      <Row title="Choose ad accounts" onPress={onChoose} />
    </Group>
  );
}

/** Tells work that takes a while whether this page is still there. */
function useIsHere() {
  const here = useRef(true);
  useEffect(() => {
    here.current = true;
    return () => { here.current = false; };
  }, []);
  return () => here.current;
}

const styles = StyleSheet.create({
  problem: { paddingHorizontal: 16 },
});
