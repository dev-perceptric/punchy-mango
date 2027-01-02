import { SymbolView } from 'expo-symbols';
import { useEffect, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';

import { isOver, useAnswer, useChange } from '../changes';
import { canSpend, partsOf, problemOf, shortOf, STATUS } from '../changeWords';
import { when } from '../say';
import { createStyles, theme, useColors } from '../theme';
import type { Change } from '../types';
import { useAskInChat } from '../useAskInChat';
import { useOpen } from '../useOpen';
import { Button } from './Button';
import { Card } from './Card';
import { ICONS } from './icons';
import { PlatformLogo } from './PlatformLogo';
import { Text, useTextSize } from './Text';
import { TextLink } from './TextLink';

// A longer text folds. A shorter one never does, so nothing is cut off without “Show all”.
const LONG = 280;
const FOLDED_LINES = 6;
const STEPS = {
  approve: { queued: 'Waiting its turn', sending: 'Being sent', checking: 'No answer came back, so we’re checking if it was sent.' },
  drop: { queued: 'Waiting its turn', sending: 'Saying no…', checking: 'No answer came back, so we’re checking if your no came through.' },
};

type Props = {
  change: Change;
  /** Called once, when it's over while this card shows. */
  onDone?: (change: Change) => void;
};

/** One change with its buttons, or what became of it. It follows the change by its id, wherever it's answered.
 * The buttons only show once `/api/changes` listed it, so a screen with cards has to read that list (`useChanges`). */
export function ChangeCard({ change, onDone }: Props) {
  const styles = useStyles();
  const c = useColors();
  const open = useOpen();
  const askInChat = useAskInChat();
  const { approve, drop } = useAnswer();
  const { now, going, canAnswer, endedAt } = useChange(change);
  const { large, grow } = useTextSize();
  const [isOpen, setOpen] = useState(false);

  const over = isOver(now);
  const wasOver = useRef(over);
  useEffect(() => {
    if (over && !wasOver.current) onDone?.(now);
    wasOver.current = over;
  }, [over, now, onDone]);

  const { platform, words } = partsOf(now.text);
  const isWaiting = now.status === 'waiting' && !going;
  const { words: why, fix } = going ? { words: '' } : problemOf(now);
  const warning = isWaiting && canSpend(now) ? 'This can spend money.' : '';
  const status = going ? STEPS[going.how][going.step] : now.status === 'waiting' ? '' : STATUS[now.status] ?? STATUS.unknown;
  const short = shortOf(now.text);
  const isLong = words.length > LONG;
  const ask = () => askInChat(now.status === 'old'
    ? `This change got too old to send: ${cut(now.text)}. Can you look at it again?`
    : `This change didn’t work: ${cut(now.text)}. ${why && `${cut(why)} `}What can I do?`);

  const read = [platform, words, warning, status, why].filter(Boolean).map((part) => part!.replace(/\.$/, '')).join('. ') + '.';
  const all = <Text kind="strong" numberOfLines={isLong && !isOpen ? FOLDED_LINES : undefined}>{words}</Text>;
  const more = isLong && (
    <View style={styles.more}>
      <TextLink small plain title={isOpen ? 'Show less' : 'Show all'} onPress={() => setOpen(!isOpen)} />
    </View>
  );

  // What's settled takes less room.
  if (now.status === 'done' || now.status === 'dropped') {
    const isDone = now.status === 'done';
    return (
      <Card testID="change">
        <View accessible accessibilityLabel={read} style={styles.settled}>
          <View style={[styles.mark, isDone && styles.good]}><SymbolView name={isDone ? ICONS.check : ICONS.close} size={isDone ? 16 : 13} weight="bold" tintColor={isDone ? c.ok : c.mute} /></View>
          <View style={styles.rest}>
            {all}
            <View style={styles.platform}>
              {platform && <PlatformLogo name={platform} size={grow(15)} />}
              <Text kind="detail" color="mute" style={styles.rest}>{isDone && endedAt ? `${status} ${when(endedAt)}` : status}</Text>
            </View>
            {why ? <Text kind="detail" color="mute">{why}</Text> : null}
          </View>
        </View>
        {more}
      </Card>
    );
  }
  const way = canAnswer && fix ? FIXES[fix] : undefined;
  return (
    <Card testID="change">
      <View accessible accessibilityLabel={read} style={styles.words}>
        {platform && (
          <View style={styles.platform}>
            <PlatformLogo name={platform} size={grow(18)} />
            <Text kind="detail" color="mute">{platform}</Text>
          </View>
        )}
        {all}
        {warning ? <Text kind="detail" color="mute">{warning}</Text> : null}
        {status ? <Text kind="strong" color={going ? 'mute' : 'bad'}>{status}</Text> : null}
        {why ? <Text kind="detail" color="bad">{why}</Text> : null}
      </View>
      {more}
      {/* A way out, as a line. The buttons are for the answer. */}
      {way ? (
        <Pressable role="button" accessibilityLabel={way.title} onPress={() => open(way.page)} style={({ pressed }) => [styles.way, pressed && styles.pressed]}>
          <Text kind="medium" style={styles.rest}>{way.title}</Text>
          <SymbolView name={ICONS.more} size={grow(13)} weight="semibold" tintColor={c.faint} />
        </Pressable>
      ) : null}
      {canAnswer && (
        <View testID="choices" style={[styles.choices, large && styles.stacked]}>
          <View style={!large && styles.no}><Button small kind="quiet" title="No" label={`No: ${short}`} onPress={() => { drop([now.id]); }} /></View>
          <View style={!large && styles.yes}><Button small title={why ? 'Try again' : 'Approve'} label={`${why ? 'Try again' : 'Approve'}: ${short}`} onPress={() => { approve([now.id]); }} /></View>
        </View>
      )}
      {now.status === 'failed' || now.status === 'old' ? <Button small kind="quiet" title="Ask in chat" label={`Ask in chat: ${short}`} onPress={ask} /> : null}
    </Card>
  );
}

const FIXES = { limit: { title: 'Change the daily limit', page: '/limit' }, connect: { title: 'Connect', page: '/connect' } } as const;
const MOST_IN_CHAT = 1500;
// Without the full stop, because the sentence goes on. A message has room for 4,000 characters.
const cut = (text: string) => (text.length > MOST_IN_CHAT ? `${text.slice(0, MOST_IN_CHAT)}…` : text);

const useStyles = createStyles((c) => ({
  words: { gap: 5 },
  platform: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  settled: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  mark: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: c.fill },
  good: { backgroundColor: c.okSoft },
  rest: { flex: 1 },
  more: { alignItems: 'flex-start', marginVertical: -12 },
  way: { minHeight: theme.touch, marginVertical: -4, flexDirection: 'row', alignItems: 'center', gap: 10 },
  pressed: { opacity: 0.6 },
  choices: { flexDirection: 'row', gap: 8 },
  stacked: { flexDirection: 'column' },
  no: { flex: 1 },
  yes: { flex: 1.7 },
}));
