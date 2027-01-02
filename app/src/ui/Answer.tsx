import { openBrowserAsync } from 'expo-web-browser';
import { memo, useMemo } from 'react';
import { View } from 'react-native';

import { blocksOf, type Block } from '../answerWords';
import { createStyles } from '../theme';
import { Text, useTextSize } from './Text';

type Props = { text: string; /** Still being written. VoiceOver gets it when it's finished. */ isLive?: boolean };

/** Words from the chat: bold, lists and paragraphs. A link opens in the app's own browser, and only when tapped. */
export function Answer({ text, isLive = false }: Props) {
  const styles = useStyles();
  const blocks = useMemo(() => blocksOf(text, isLive), [text, isLive]);
  return (
    <View style={styles.answer} aria-hidden={isLive}>
      {blocks.map((block, i) => <Lines key={i} block={block} />)}
    </View>
  );
}

// While an answer is written only its last lines change, so the others aren't drawn again.
const Lines = memo(function Lines({ block: { marker, depth = 0, spans } }: { block: Block }) {
  const styles = useStyles();
  const { grow } = useTextSize();
  const words = (
    <Text style={marker ? styles.item : undefined}>
      {spans.map(({ text, bold, url }, i) => (
        <Text key={i} kind={bold ? 'strong' : 'body'} {...(url && { role: 'link' as const, style: styles.link, onPress: () => { openBrowserAsync(url).catch(() => {}); } })}>{text}</Text>
      ))}
    </Text>
  );
  if (!marker) return words;
  return (
    <View style={[styles.line, { paddingLeft: depth * grow(16) }]}>
      <Text>{marker}</Text>
      {words}
    </View>
  );
}, (was, is) => JSON.stringify(was.block) === JSON.stringify(is.block));

const useStyles = createStyles((c) => ({
  answer: { gap: 12 },
  line: { flexDirection: 'row', gap: 8, marginTop: -6 },
  item: { flex: 1 },
  link: { textDecorationLine: 'underline', color: c.ink },
}));
