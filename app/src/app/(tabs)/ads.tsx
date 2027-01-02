import { useFocusEffect, useIsFocused } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { AccessibilityInfo, Alert, AppState, StyleSheet, View } from 'react-native';

import { useAds } from '@/ads';
import { canSpend } from '@/changeWords';
import { clearEnded, isOver, useAnswer, useChanges } from '@/changes';
import { useToday } from '@/numbers';
import { ASLEEP, missingWords, problemsIn } from '@/todayWords';
import { useNow } from '@/useNow';
import { useReadOut } from '@/useReadOut';
import { ago, listed, many, when } from '@/say';
import { theme } from '@/theme';
import type { Ads, Numbers, TodayAnswer } from '@/types';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { ChangeCard } from '@/ui/ChangeCard';
import { CountPill } from '@/ui/CountPill';
import { Group } from '@/ui/Group';
import { ICONS } from '@/ui/icons';
import { Notice } from '@/ui/Notice';
import { Row } from '@/ui/Row';
import { RowShapes } from '@/ui/RowShapes';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { TotalCard, TotalShape } from '@/ui/TotalCard';
import { useOpen } from '@/useOpen';
import { useAskInChat } from '@/useAskInChat';

const NOT_ALL = 'Not all of them were sent. The rest still wait for your yes.';
// Everyone's ads are checked every 6 hours. After two rounds without a full check, “no problems” is too much to say.
const FRESH_MS = 12 * 3_600_000;

export default function AdsPage() {
  const open = useOpen();
  const askInChat = useAskInChat();
  const ads = useAds();
  const { today, numbers } = useToday();
  const { list, changes, idle, ready } = useChanges();
  const { approve } = useAnswer();
  const isFocused = useIsFocused();
  const now = useNow();
  const [isPulled, setPulled] = useState(false);
  // What “Approve all” was for when it stopped. It's over once none of them waits for a yes any more.
  const [cutShort, setCutShort] = useState<string[]>([]);
  const isCutShort = idle.some(({ id }) => cutShort.includes(id));
  if (cutShort.length && !isCutShort) setCutShort([]);

  const [readToday, readList, readAds] = [today.refetch, list.refetch, ads.refetch];
  const readAll = useCallback(() => {
    // One that's on its way already is fine.
    const how = { cancelRefetch: false };
    return Promise.all([readToday(how), readList(how), readAds(how)]);
  }, [readToday, readList, readAds]);
  // Again each time someone comes to this screen, from another one or from another app.
  useFocusEffect(useCallback(() => {
    readAll();
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') readAll(); });
    return () => { back.remove(); clearEnded(); };
  }, [readAll]));

  const problems = problemsIn(today, list, ads);
  const { startTap, endTap } = useReadOut(problems.join(' '), today.isFetching || list.isFetching || ads.isFetching);
  const refresh = async () => {
    if (!startTap()) return;
    setPulled(true);
    setCutShort([]);
    clearEnded();
    const [a, b, c] = await readAll();
    setPulled(false);
    endTap(problemsIn(a, b, c).join(' '));
  };

  const approveAll = () => {
    const spending = ready.filter(canSpend).length;
    // Exactly the ones on the screen now, whatever comes in while the question is open.
    const ids = ready.map(({ id }) => id);
    Alert.alert(`Approve ${ids.length} changes?`, spending ? `${spending === ids.length ? 'They' : `${spending} of them`} can spend money.` : undefined, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Approve', onPress: async () => { setCutShort([]); if (!(await approve(ids))) setCutShort(ids); } },
    ]);
  };
  useEffect(() => {
    if (isCutShort && isFocused) AccessibilityInfo.announceForAccessibility(NOT_ALL);
  }, [isCutShort, isFocused]);

  const { data } = today;
  const connect = { title: 'Connect', onPress: () => open('/connect') };
  const again = { title: 'Try again', onPress: refresh };
  const isConnected = ads.data?.platforms?.some(({ logins }) => logins.length);
  const isAlone = isConnected === false;
  const alerts = data?.alerts ?? [];

  return (
    <Screen hasProfile title="Ads" refreshing={isPulled} onRefresh={refresh}>
      {isAlone
        ? (
          <Card>
            <View style={styles.words}>
              <Text kind="strong">{ads.data!.asleep ? 'Your ads aren’t connected any more' : 'Nothing connected yet'}</Text>
              <Text kind="detail" color="mute">{ads.data!.asleep ? ASLEEP : 'Connect your ads to see how they’re doing.'}</Text>
            </View>
            <Button small title={connect.title} onPress={connect.onPress} />
          </Card>
        )
        : (
          <>
            {numbers && <Totals numbers={numbers} ads={ads.data} now={now} onConnect={connect.onPress} onChat={askInChat} />}
            {!numbers && !problems.length && <TotalShape />}
          </>
        )}
      {problems.length ? <Notice bad text={problems.join(' ')} action={data?.code === 'reconnect' && !today.error ? connect : again} /> : null}
      {data?.problem && data.missing?.length ? <Text kind="detail" color="mute">{`We couldn’t read ${listed(data.missing)}.`}</Text> : null}

      {!list.data && list.error && data?.waiting ? <Text>{`${many(data.waiting, 'change')} ${data.waiting === 1 ? 'is' : 'are'} waiting for your yes, but we couldn’t show ${data.waiting === 1 ? 'it' : 'them'}.`}</Text> : null}
      {!list.data && !list.error && !isAlone ? <RowShapes count={2} /> : null}
      {changes.length ? (
        <View style={styles.part}>
          {!changes.every(isOver) && (
            <View style={styles.top}>
              <View accessible role="heading" accessibilityLabel={['Needs your yes', idle.length].filter(Boolean).join(', ')} style={styles.heading}>
                <Text kind="heading">Needs your yes</Text>
                {idle.length ? <CountPill n={idle.length} /> : null}
              </View>
              {ready.length > 1 && <Button small kind="quiet" title="Approve all" label={`Approve all ${ready.length}`} onPress={approveAll} />}
            </View>
          )}
          {isCutShort && <Notice text={NOT_ALL} />}
          {changes.map((change) => <ChangeCard key={change.id} change={change} />)}
        </View>
      ) : null}

      {alerts.length ? (
        <View style={styles.part}>
          <Text kind="heading" role="heading">Problems</Text>
          <Group note={`Tap one to fix it in chat. ${alerts.length > 1 ? 'The newest was found' : 'Found'} ${when(Math.max(...alerts.map(({ at }) => at)), now)}.`}>
            {alerts.map(({ adAccount, key, name, title, text }) => (
              <Row
                key={`${adAccount} ${key}`}
                icon={ICONS.warning}
                title={title}
                right={name}
                onPress={() => askInChat(`Help me fix this in ${name}: ${title}.${text && ` ${text}`}`)}
              />
            ))}
          </Group>
        </View>
      ) : null}
      {data && !isAlone ? <Checked today={data} isCurrent={!today.error} ads={ads.data} now={now} /> : null}
    </Screen>
  );
}

type TotalsProps = { numbers: Numbers; ads?: Ads; now: number; onConnect: () => void; onChat: (text: string) => void };

function Totals({ numbers: { days, totals, missing, checkedAt }, ads, now, onConnect, onChat }: TotalsProps) {
  const used = ads?.adAccounts?.filter((account) => account.used) ?? [];
  const ranOut = ads?.platforms?.some(({ name, logins }) => missing.includes(name) && logins.some(({ ok }) => !ok));
  if (!totals.length && !missing.length) {
    // Without knowing what's connected, there's nothing to say about it.
    if (!ads) return null;
    if (!used.length) return <Notice text="No ad account is in use yet." action={{ title: 'Ad platforms', onPress: onConnect }} />;
    return <Notice text="No campaigns here yet." action={{ title: 'Create one in chat', onPress: () => onChat('Help me create my first campaign.') }} />;
  }
  const from = used.length > 1 && totals.length ? `From ${used.length} ad accounts. A result is whatever each campaign counts, such as a sale or a sign-up.` : '';
  const updated = checkedAt ? `Updated ${ago(checkedAt, now)}` : '';
  return (
    <View style={styles.totals}>
      {totals.map((total) => <TotalCard key={total.currency} days={days} total={total} now={now} />)}
      {missing.length ? <Text>{missingWords(missing, used.map(({ platform }) => platform), totals.length > 0)}</Text> : null}
      {ranOut ? <Button small kind="quiet" title="Connect again" onPress={onConnect} /> : null}
      {from || updated ? <Text kind="detail" color="mute" style={styles.note}>{from ? <Text kind="detail" color="mute">{from}</Text> : null}{from && updated ? ' ' : ''}{updated ? <Text kind="detail" color="mute">{updated}</Text> : null}</Text> : null}
    </View>
  );
}

/** When everything was last checked for problems. It only says there are none when that's surely so. */
function Checked({ today: { alerts, missing, problem, watchedAt, unchecked }, isCurrent, ads, now }: { today: TodayAnswer; isCurrent: boolean; ads?: Ads; now: number }) {
  const isWhole = isCurrent && !problem && !missing?.length;
  // When the numbers are missing something too, that's said above already.
  if (unchecked && isCurrent) return <Notice text={`We couldn’t check everything for problems${watchedAt ? `. Last checked ${when(watchedAt, now)}` : ' yet'}.`} />;
  if (!watchedAt) {
    const isUsed = ads?.adAccounts?.some((account) => account.used);
    return isWhole && isUsed && !alerts?.length ? <Notice text="We’re checking your ads for the first time." /> : null;
  }
  if (isWhole && !alerts?.length && now - watchedAt < FRESH_MS) return <Notice text={`No problems found. Last checked ${when(watchedAt, now)}.`} />;
  return <Text kind="detail" color="mute">{`Last checked for problems ${when(watchedAt, now)}.`}</Text>;
}

const styles = StyleSheet.create({
  totals: { gap: 10 },
  note: { paddingHorizontal: 4 },
  part: { gap: 12, paddingTop: 6 },
  words: { gap: 4 },
  top: { minHeight: theme.touch, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  heading: { flexDirection: 'row', alignItems: 'center', flexShrink: 1, gap: 8 },
});
