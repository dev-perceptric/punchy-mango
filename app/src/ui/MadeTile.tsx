import { Image } from 'expo-image';
import { useFocusEffect } from 'expo-router';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { fileSource } from '../api';
import { failedOf, nameOf, waitOf } from '../make';
import { createStyles, theme, useColors } from '../theme';
import type { Creation } from '../types';
import { ICONS } from './icons';
import { Text } from './Text';

type Props = { creation: Creation; /** What they asked for, when this phone knows. */ words?: string; model: string; /** How wide it is, and how high at least. */ side: number; onPress: () => void };

/** One thing they made, in the list. */
export function MadeTile({ creation, words, model, side, onPress }: Props) {
  const styles = useStyles();
  const c = useColors();
  const { kind, status, mime, file } = creation;
  const [isBroken, setBroken] = useState(false);
  // The next visit to the screen tries the picture again.
  useFocusEffect(useCallback(() => () => setBroken(false), []));
  const isPicture = status === 'done' && mime?.startsWith('image/');
  const isImage = isPicture && !isBroken;
  const isWrong = status === 'failed' || (isPicture && isBroken);
  const about = status === 'working' ? waitOf(creation) : status === 'failed' ? failedOf(creation) : isWrong ? NO_PICTURE : words ?? `Made with ${model}`;
  return (
    <Pressable role="button" accessibilityLabel={`${nameOf(kind)}, ${about}`} onPress={onPress} style={({ pressed }) => [styles.tile, { minHeight: side }, pressed && styles.pressed]}>
      {isImage ? <Image source={fileSource(file)} onError={() => setBroken(true)} contentFit={mime!.includes('svg') ? 'contain' : 'cover'} style={{ height: side }} /> : (
        <View style={styles.words}>
          {status === 'working' ? <ActivityIndicator color={c.ink} /> : <SymbolView name={isWrong ? WRONG : mime?.startsWith('video/') ? PLAY : ICONS.sound} size={28} tintColor={isWrong ? c.bad : c.ink} />}
          <Text kind="detail" color={isWrong ? 'bad' : 'ink'} numberOfLines={isWrong ? undefined : 4} style={styles.middle}>{about}</Text>
        </View>
      )}
    </Pressable>
  );
}

const NO_PICTURE = 'We can’t show this picture.';
const PLAY: SymbolViewProps['name'] = { ios: 'play.fill', android: 'play_arrow', web: 'play_arrow' };
const WRONG: SymbolViewProps['name'] = { ios: 'exclamationmark.circle', android: 'error', web: 'error' };
const useStyles = createStyles((c) => ({
  tile: { flexGrow: 1, borderRadius: theme.radius.small, overflow: 'hidden', backgroundColor: c.fill },
  pressed: { opacity: 0.8 },
  words: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 12 },
  middle: { textAlign: 'center' },
}));
