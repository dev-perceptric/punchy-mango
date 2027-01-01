import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, AppState, FlatList, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';

import { useKeepTabs } from '../about';
import { Problem } from '../api';
import { useChanges } from '../changes';
import { chatsQuery, useChat, type Refusal } from '../chat';
import { useCreations } from '../make';
import { onArrived } from '../openChat';
import { createStyles, theme } from '../theme';
import { useDraft } from '../useDraft';
import { useOpen } from '../useOpen';
import { ChatQuestion } from './ChatQuestion';
import { Composer } from './Composer';
import { IconButton } from './IconButton';
import { ICONS } from './icons';
import { Notice } from './Notice';
import { RowShapes } from './RowShapes';
import { Suggestions } from './Suggestions';
import { Text } from './Text';
import { TurnView } from './TurnView';

// This close to the end counts as being there.
const NEAR = 40;

type Props = {
  owner: string;
  /** Null for a new chat. */
  id: string | null;
  /** Why there's a new chat, when the last one is gone. */
  words: string;
  /** Sent right away. Only Home gives one, after a tap on its own Send. */
  message: string | null;
  /** To fill in, from another screen. It's never sent by itself. */
  fill: string | null;
  onFilled: () => void;
  /** The chat exists now, or had a new message. */
  onTaken: (id: string) => void;
  /** Opens this chat instead. */
  onShow: (id: string) => void;
  /** Opens a new chat. `carry` takes along what's typed here, and a message that wasn't taken. */
  onNew: (how?: { words?: string; carry?: string }) => void;
};

/** One chat: the top, what was said and the field. */
export function Conversation({ owner, id: first, words, message, fill, onFilled, onTaken, onShow, onNew }: Props) {
  const styles = useStyles();
  const router = useRouter();
  const { text: typed, change: setTyped, tried, keep, taken } = useDraft(owner, first);
  const list = useRef<FlatList>(null);
  const client = useQueryClient();

  // A card can only be answered once the server's own list has it, so that's read whenever cards come in.
  const { list: { refetch: readChanges, error: unread, isFetching } } = useChanges();
  const { talk, id, title, turns, busy, isWaiting, isLoading, sending, loadProblem, problem, question } = useChat(first, useMemo(() => ({
    onKey: keep,
    onTaken: (text: string, chat: string) => { taken(text, chat); onTaken(chat); },
    onGone: (why: string, text = '') => onNew({ words: why, carry: text }),
    // A list that's on its way may be from before the change was made, so that one is dropped.
    onCards: () => { client.cancelQueries({ queryKey: ['changes'] }).then(() => readChanges()); },
  }), [keep, taken, onTaken, onNew, client, readChanges]));
  const isReady = typed !== null;
  useEffect(() => {
    const before = isReady && tried();
    if (before) talk.remember(before.text, before.key);
  }, [isReady, tried, talk]);
  // An answer that's coming in, a question and a refusal are only here. The rest is on the phone or the server.
  useKeepTabs(busy || Boolean(question || problem));
  const hasCards = turns.some(({ shown }) => shown?.some(({ type }) => type === 'changes'));
  const hasPictures = turns.some(({ shown }) => shown?.some(({ type }) => type === 'make'));
  // And again each time someone comes back, also when the chat itself can't be read.
  useFocusEffect(useCallback(() => {
    if (!hasCards) return;
    // One that's on its way already is fine.
    const again = () => { readChanges({ cancelRefetch: false }); };
    again();
    const back = AppState.addEventListener('change', (state) => { if (state === 'active') again(); });
    return () => back.remove();
  }, [hasCards, readChanges]));

  // Whether someone agreed. Chat being switched off shows before anything is typed.
  const { error } = useQuery(chatsQuery);
  const off = error instanceof Problem && error.code === 'off' && !problem ? error.message : '';

  useEffect(() => {
    if (fill === null || typed === null) return;
    onFilled();
    if (!typed.trim() || typed.trim() === fill.trim()) return void setTyped(fill);
    Alert.alert('Replace your message?', 'You have one here that isn’t sent yet.', [
      { text: 'Keep mine', style: 'cancel' },
      { text: 'Replace', style: 'destructive', onPress: () => { setTyped(fill); } },
    ]);
  }, [fill, typed, setTyped, onFilled]);

  // New words only pull the list along while someone is at the end. Only scrolling up lets go of it.
  const isAtEnd = useRef(true);
  const lastY = useRef(0);
  const scrolled = ({ nativeEvent: { contentOffset, contentSize, layoutMeasurement } }: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (contentOffset.y + layoutMeasurement.height >= contentSize.height - NEAR) isAtEnd.current = true;
    else if (contentOffset.y < lastY.current) isAtEnd.current = false;
    lastY.current = contentOffset.y;
  };
  // The list's own `scrollToEnd` guesses how high the last rows are.
  const size = useRef({ content: 0, list: 0 });
  const toEnd = useCallback(() => list.current?.scrollToOffset({ offset: Math.max(0, size.current.content - size.current.list), animated: false }), []);
  // A new chat starts at its top, also when the text is large.
  const stay = () => { if (isAtEnd.current && (turns.length || problem)) toEnd(); };

  const send = useCallback((text: string) => {
    isAtEnd.current = true;
    toEnd();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    talk.send(text);
  }, [talk, toEnd]);
  const start = (text: string) => { setTyped(text); send(text); };
  // After what was tried before is known, so the same words keep their key.
  const isSent = useRef(false);
  useEffect(() => {
    if (message === null || !isReady || isSent.current) return;
    isSent.current = true;
    send(message);
  }, [message, isReady, send]);
  useEffect(() => { if (problem) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {}); }, [problem]);

  // A message on its way is in the chat already, so the field only shows what's typed after it. The phone keeps both until it's there.
  const isAbove = sending !== null && typed?.trimStart().startsWith(sending);
  const inField = isAbove ? typed!.trimStart().slice(sending.length).trimStart() : typed ?? '';
  const type = (next: string) => { setTyped(isAbove ? [sending, next].filter(Boolean).join('\n') : next); };

  const isEmpty = !id && !turns.length;
  // A message from before they left this screen and came back. An empty chat makes room for it, but not for someone who's typing.
  const [came, setCame] = useState<string | null>(null);
  useEffect(() => onArrived(setCame), []);
  useEffect(() => {
    if (came === null) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCame(null);
    if (came === id) talk.look();
    else if (isEmpty && !busy && !question && !problem && !typed?.trim()) onShow(came);
  }, [came, id, talk, isEmpty, busy, question, problem, typed, onShow]);
  const end = (
    <View style={styles.end}>
      {words && !turns.length ? <Notice text={words} /> : null}
      {off ? <Notice bad text={off} /> : null}
      {isLoading ? <RowShapes count={3} /> : null}
      {loadProblem ? <Notice bad text={loadProblem} action={{ title: 'Try again', onPress: talk.again }} /> : null}
      {isEmpty && !typed?.trim() && !busy && !off ? (
        <Suggestions disabled={typed === null} onPick={start} />
      ) : null}
      {hasCards && unread && !isFetching ? <Notice bad text="We couldn’t check these changes with the server." action={{ title: 'Check again', onPress: () => { readChanges(); } }} /> : null}
      {problem ? <Refused problem={problem} busy={busy} onAgain={send} onNew={(text) => onNew({ carry: text })} /> : null}
    </View>
  );

  return (
    <View style={styles.all}>
      <View style={styles.top}>
        {/* Opened by a link there may be nothing below it. */}
        <IconButton label="Back" icon={ICONS.back} onPress={() => { if (router.canGoBack()) router.back(); else router.dismissTo('/'); }} />
        <Text kind="strong" role="heading" numberOfLines={1} maxFontSizeMultiplier={1.6} style={styles.title}>{title || (isEmpty ? 'New chat' : 'Chat')}</Text>
        <IconButton label="New chat" icon={ICONS.newChat} disabled={isEmpty || sending !== null} onPress={() => onNew()} />
      </View>
      <FlatList
        ref={list}
        testID="turns"
        style={styles.all}
        contentContainerStyle={[styles.turns, isEmpty && styles.low]}
        data={turns}
        keyExtractor={(turn) => turn.id}
        renderItem={({ item, index }) => <TurnView turn={item} isWaiting={isWaiting} onAgain={index === turns.length - 1 && !busy && !problem ? send : undefined} />}
        ListFooterComponent={end}
        onScroll={scrolled}
        scrollEventThrottle={16}
        onContentSizeChange={(_, height) => { size.current.content = height; stay(); }}
        // The keyboard opened or closed.
        onLayout={({ nativeEvent: { layout } }) => { size.current.list = layout.height; stay(); }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      />
      {hasPictures ? <Pictures /> : null}
      <Composer value={inField} ready={typed !== null} busy={busy} onChange={type} onSend={() => send(inField)} />
      {question && <ChatQuestion question={question} onAgree={talk.agree} onPay={talk.goOn} onNotNow={talk.notNow} />}
    </View>
  );
}

/** Follows what's being made for all the picture cards, in one place. */
function Pictures() {
  useCreations();
  return null;
}

function Refused({ problem: { words, text, help }, busy, onAgain, onNew }: { problem: Refusal; busy: boolean; onAgain: (text: string) => void; onNew: (text: string) => void }) {
  const open = useOpen();
  const actions = {
    again: { title: 'Try again', onPress: () => onAgain(text) },
    'new chat': { title: 'New chat', onPress: () => onNew(text) },
    connect: { title: 'Connect', onPress: () => open('/connect') },
  };
  return <Notice bad text={words} action={help && !(help === 'again' && busy) ? actions[help] : undefined} />;
}

const useStyles = createStyles(() => ({
  all: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 6 },
  title: { flex: 1, textAlign: 'center' },
  turns: { paddingHorizontal: theme.space.edge, paddingTop: 12, paddingBottom: 6 },
  // What to start with sits right above the field.
  low: { flexGrow: 1, justifyContent: 'flex-end' },
  end: { gap: theme.space.gap },
}));
