import { useFocusEffect, useNavigation, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AppState, KeyboardAvoidingView, Pressable, RefreshControl, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-screens/experimental';

import { useAds } from '@/ads';
import { partsOf } from '@/changeWords';
import { useChanges } from '@/changes';
import { useToday } from '@/numbers';
import { sendInNewChat } from '@/openChat';
import { readOpenChat, readOwner, saveDraft, saveOpenChat } from '@/phone';
import { ago, many } from '@/say';
import { createStyles, theme, useColors } from '@/theme';
import { ASLEEP, missingWords, problemsIn } from '@/todayWords';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Composer } from '@/ui/Composer';
import { IconButton } from '@/ui/IconButton';
import { ICONS } from '@/ui/icons';
import { Notice } from '@/ui/Notice';
import { PastChats } from '@/ui/PastChats';
import { ProfileCircle } from '@/ui/ProfileCircle';
import { Strip, StripShape } from '@/ui/Strip';
import { Suggestions } from '@/ui/Suggestions';
import { Text, useTextSize } from '@/ui/Text';
import { useDraft } from '@/useDraft';
import { useNow } from '@/useNow';
import { useOpen } from '@/useOpen';
import { useReadOut } from '@/useReadOut';

export default function Home() {
  const styles = useStyles();
  const c = useColors();
  const router = useRouter();
  const navigation = useNavigation();
  const now = useNow();
  const [owner, setOwner] = useState<string | null>(null);
  const [isPastOpen, setPastOpen] = useState(false);
  const news = useNews();
  useEffect(() => {
    let isHere = true;
    readOwner().catch(() => null).then((person) => { if (isHere) setOwner(person ?? ''); });
    return () => { isHere = false; };
  }, []);

  // A late second tap can still get here while the chat slides over it, and then it's nothing.
  const canSend = () => navigation.isFocused();
  const send = (text: string) => {
    // `navigate`, so two taps before the chat is there open one.
    router.navigate({ pathname: '/chat', params: { ticket: sendInNewChat(text.trim()) } });
  };
  const forget = async (id: string) => {
    saveDraft(owner!, id, null);
    if (await readOpenChat(owner!) === id) saveOpenChat(owner!, null);
  };

  return (
    <SafeAreaView testID="home-screen" edges={{ top: true, bottom: true }} collapsable={false} style={styles.screen}>
      <KeyboardAvoidingView behavior="padding" style={styles.all}>
        <View style={styles.top}>
          <IconButton icon={ICONS.chats} label="Your chats" disabled={owner === null} onPress={() => setPastOpen(true)} />
          <ProfileCircle />
        </View>
        {/* The field comes first here, so the rest waits for what was typed. */}
        {owner !== null && <Field owner={owner} canSend={canSend} onSend={send}>{(suggestions) => (
          <ScrollView
            testID="home"
            style={styles.all}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            refreshControl={<RefreshControl refreshing={news.isPulled} onRefresh={news.refresh} tintColor={c.ink} />}>
            <Text kind="title" role="heading" style={styles.hello}>{greeting(new Date(now).getHours())}</Text>
            <News news={news} now={now} />
            <View style={styles.low}>{suggestions}</View>
          </ScrollView>
        )}</Field>}
      </KeyboardAvoidingView>
      {isPastOpen && (
        <PastChats
          onClose={() => setPastOpen(false)}
          onOpen={(id) => { setPastOpen(false); router.navigate({ pathname: '/chat', params: { id } }); }}
          onDeleted={forget}
        />
      )}
    </SafeAreaView>
  );
}

const greeting = (hour: number) => (hour >= 5 && hour < 12 ? 'Good morning' : hour >= 12 && hour < 18 ? 'Good afternoon' : 'Good evening');

/** The field of a new chat, with what to start with for as long as nothing is typed. */
function Field({ owner, canSend, onSend, children }: { owner: string; canSend: () => boolean; onSend: (text: string) => void; children: (suggestions: ReactNode) => ReactNode }) {
  const { text, change } = useDraft(owner, null);
  return (
    <>
      {children(text?.trim() ? null : <Suggestions disabled={text === null} onPick={(words) => { if (!canSend()) return; change(words); onSend(words); }} />)}
      <Composer value={text ?? ''} ready={text !== null} onChange={change} onSend={() => { if (canSend()) onSend(text ?? ''); }} />
    </>
  );
}

/** What Home says about their ads, read again each time someone comes to this screen, from another one or from another app. */
function useNews() {
  const ads = useAds();
  const { today, numbers } = useToday();
  const { list, idle } = useChanges();
  const [isPulled, setPulled] = useState(false);
  const [readToday, readList, readAds] = [today.refetch, list.refetch, ads.refetch];
  const readAll = useCallback(() => {
    // One that's on its way already is fine.
    const how = { cancelRefetch: false };
    return Promise.all([readToday(how), readList(how), readAds(how)]);
  }, [readToday, readList, readAds]);
  useFocusEffect(useCallback(() => {
    readAll();
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') readAll(); });
    return () => back.remove();
  }, [readAll]));
  const problems = problemsIn(today, list, ads);
  const { startTap, endTap } = useReadOut(problems.join(' '), today.isFetching || list.isFetching || ads.isFetching);
  const refresh = async () => {
    if (!startTap()) return;
    setPulled(true);
    const [a, b, c] = await readAll();
    setPulled(false);
    endTap(problemsIn(a, b, c).join(' '));
  };
  return { ads, today, numbers, waiting: idle, problems, isPulled, refresh };
}

/** Only the short of it. The rest is on Ads. */
function News({ news: { ads, today, numbers, waiting, problems, refresh }, now }: { news: ReturnType<typeof useNews>; now: number }) {
  const styles = useStyles();
  const router = useRouter();
  const open = useOpen();
  const connect = () => open('/connect');
  const toAds = () => router.navigate('/ads');
  const { data } = today;
  const needsConnect = data?.code === 'reconnect' && !today.error;
  const isAlone = ads.data?.platforms?.some(({ logins }) => logins.length) === false;
  const used = ads.data?.adAccounts?.filter((account) => account.used) ?? [];
  const first = numbers?.totals[0];
  const more = (numbers?.totals.length ?? 0) - 1;
  const alerts = data?.alerts ?? [];
  const notes = numbers ? [
    numbers.missing.length ? missingWords(numbers.missing, used.map(({ platform }) => platform), Boolean(first)) : '',
    more > 0 ? `This is in ${first!.currency}. ${more === 1 ? 'Another currency is' : `${more} other currencies are`} in Ads.` : '',
    // Only when newer ones couldn't be read, as these can be from days ago.
    problems.length && numbers.checkedAt ? `Updated ${ago(numbers.checkedAt, now)}.` : '',
  ].filter(Boolean) : [];
  return (
    <>
      {isAlone ? (
        <Card>
          <View style={styles.words}>
            <Text kind="strong">Connect your ads</Text>
            <Text kind="detail" color="mute">{ads.data!.asleep ? ASLEEP : 'Then you see here how they’re doing, and you can ask anything about them.'}</Text>
          </View>
          <Button small title="Connect" onPress={connect} />
        </Card>
      ) : first ? <Strip days={numbers!.days} total={first} /> : !numbers && !problems.length ? <StripShape /> : null}
      {!isAlone && notes.length ? <Text kind="detail" color="mute" style={styles.note}>{notes.join(' ')}</Text> : null}
      {waiting.length ? <Line mark={<View style={styles.dot} />} title={`${many(waiting.length, 'change')} ${waiting.length === 1 ? 'needs' : 'need'} your yes`} detail={[partsOf(waiting[0]!.text).words, waiting.length > 1 && `and ${waiting.length - 1} more`].filter(Boolean).join(' ')} onPress={toAds} /> : null}
      {alerts.length ? <Line isWarning title={`${many(alerts.length, 'problem')} to fix`} detail={[alerts[0]!.title, alerts.length > 1 && `and ${alerts.length - 1} more`].filter(Boolean).join(' ')} onPress={toAds} /> : null}
      {problems.length ? <Notice bad text={problems.join(' ')} action={needsConnect ? { title: 'Connect', onPress: connect } : { title: 'Try again', onPress: refresh }} /> : null}
    </>
  );
}

type LineProps = { mark?: ReactNode; isWarning?: boolean; title: string; detail: string; onPress: () => void };
/** One thing that's for them to do, and the way to it. The whole text is on Ads, so here it can end early. */
function Line({ mark, isWarning = false, title, detail, onPress }: LineProps) {
  const styles = useStyles();
  const c = useColors();
  const { large, grow } = useTextSize();
  return (
    <Pressable role="button" accessibilityLabel={`${title}, ${detail}`} onPress={onPress} style={({ pressed }) => [styles.line, pressed && styles.pressed]}>
      {isWarning ? <SymbolView name={ICONS.warning} size={grow(20)} tintColor={c.ink} /> : mark}
      <View style={styles.rest}>
        <Text kind="strong">{title}</Text>
        <Text kind="detail" color="mute" numberOfLines={large ? 4 : 2}>{detail}</Text>
      </View>
      <SymbolView name={ICONS.more} size={grow(13)} weight="semibold" tintColor={c.faint} />
    </Pressable>
  );
}

const useStyles = createStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.paper },
  all: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 6 },
  content: { flexGrow: 1, paddingHorizontal: theme.space.edge, paddingTop: 14, paddingBottom: 6, gap: 10 },
  hello: { marginBottom: 8 },
  // Whatever room is left goes above it.
  low: { flexGrow: 1, justifyContent: 'flex-end', paddingTop: 14 },
  words: { gap: 4 },
  note: { paddingHorizontal: 4 },
  line: { minHeight: 64, borderWidth: 1, borderColor: c.line, borderRadius: theme.radius.big, paddingVertical: 12, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 13 },
  pressed: { backgroundColor: c.group },
  rest: { flex: 1 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: c.mango },
}));
