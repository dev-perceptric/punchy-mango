import { SymbolView } from 'expo-symbols';
import { memo } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { plainOf } from '../answerWords';
import { failedWords, TOOLS, type Turn } from '../chat';
import { createStyles, theme, useColors } from '../theme';
import { Answer } from './Answer';
import { AnswerActions } from './AnswerActions';
import { ChangeCard } from './ChangeCard';
import { MakeCard } from './MakeCard';
import { ICONS } from './icons';
import { Notice } from './Notice';
import { Text, useTextSize } from './Text';

type Props = {
  turn: Turn;
  /** The line to this answer was lost, so it comes from the saved chat later. */
  isWaiting: boolean;
  /** Asks the same again. Only for the last one. */
  onAgain?: (text: string) => void;
};

// The same words would end the same way.
const NO_USE_AGAIN = /Try asking for less|^I can’t help with that/;

/** One question and its answer. */
export const TurnView = memo(function TurnView({ turn: { id, asked, shown, status, problem, at }, isWaiting, onAgain }: Props) {
  const styles = useStyles();
  const isWorking = status === 'working';
  const parts = shown ?? [];
  const last = parts.at(-1)?.type;
  const words = failedWords(problem);
  const said = isWorking ? '' : parts.map((part) => (part.type === 'text' ? plainOf(part.text) : '')).filter(Boolean).join('\n\n');
  return (
    <View testID="turn" style={styles.turn}>
      <View style={styles.asked}><Text>{asked}</Text></View>
      {parts.map((part, i) => {
        if (part.type === 'text') return <Answer key={i} text={part.text} isLive={isWorking} />;
        if (part.type === 'tool') return <Line key={i} words={TOOLS[part.name]} isGoing={isWorking && !isWaiting && i === parts.length - 1} />;
        if (part.type === 'changes') return part.changes.map((change) => <ChangeCard key={change.id} change={{ ...change, problem: change.problem ?? null, at }} />);
        if (part.type === 'make') return <MakeCard key={part.key} card={part} />;
        return null;
      })}
      {isWorking && isWaiting ? <Line isGoing words="Still working on it…" /> : null}
      {isWorking && !isWaiting && last !== 'text' && last !== 'tool' ? <Line isGoing words="Working on it…" /> : null}
      {status === 'failed' ? <Notice bad text={words} action={onAgain && !NO_USE_AGAIN.test(words) ? { title: 'Try again', onPress: () => onAgain(asked) } : undefined} /> : null}
      {!isWorking && parts.some(({ type }) => type !== 'tool') ? <AnswerActions id={id} words={said} /> : null}
    </View>
  );
});

function Line({ words, isGoing }: { words: string; isGoing: boolean }) {
  const styles = useStyles();
  const c = useColors();
  const { grow } = useTextSize();
  return (
    <View style={styles.line}>
      {isGoing ? <ActivityIndicator size="small" color={c.mute} /> : <SymbolView name={ICONS.check} size={grow(16)} tintColor={c.ok} />}
      <Text kind="detail" color="mute" style={styles.words}>{words}</Text>
    </View>
  );
}

const useStyles = createStyles((c) => ({
  turn: { gap: theme.space.gap, paddingBottom: 22 },
  asked: { alignSelf: 'flex-end', maxWidth: '84%', backgroundColor: c.fill, borderRadius: 22, paddingVertical: 10, paddingHorizontal: 16 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  words: { flex: 1 },
}));
