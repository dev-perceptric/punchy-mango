import { useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { ActivityIndicator, Pressable, TextInput, View } from 'react-native';

import { useHasCreate } from '../about';
import { count } from '../say';
import { createStyles, theme, useColors } from '../theme';
import { IconButton } from './IconButton';
import { ICONS } from './icons';
import { openMenu } from './menu';
import { Text } from './Text';

// What the server takes. It counts an emoji as one, and not the spaces around the message.
const MOST = 4000;
const COUNT_FROM = 3500;
const sizeOf = (text: string) => Array.from(text.trim()).length;

type Props = {
  value: string;
  onChange: (text: string) => void;
  onSend: () => void;
  /** An answer is being made. The next message can be typed already. */
  busy?: boolean;
  /** Off until it's known what was typed before. */
  ready: boolean;
};

/** Where a message is typed, with its “+” and its Send button. */
export function Composer({ value, onChange, onSend, busy = false, ready }: Props) {
  const styles = useStyles();
  const c = useColors();
  const router = useRouter();
  const hasCreate = useHasCreate();
  const size = sizeOf(value);
  const canSend = ready && !busy && size > 0 && size <= MOST;
  // The tabs are below a chat, so that one closes. What's typed stays.
  const create = (kind: string) => () => router.dismissTo({ pathname: '/create', params: { kind } });
  return (
    <View style={styles.composer}>
      {size >= COUNT_FROM && <Text kind="detail" color={size > MOST ? 'bad' : 'mute'} style={styles.count}>{`${count(size)} of ${count(MOST)}`}</Text>}
      <View style={styles.box}>
        {hasCreate ? <IconButton plain icon={ICONS.add} label="Create something" size={21} onPress={() => openMenu([{ title: 'Create a picture', onPress: create('picture') }, { title: 'Create a video', onPress: create('video') }])} /> : <View style={styles.room} />}
        <TextInput
          accessibilityLabel="Your message"
          placeholder="Ask about your ads"
          placeholderTextColor={c.mute}
          keyboardAppearance={c.isDark ? 'dark' : 'light'}
          multiline
          editable={ready}
          value={value}
          onChangeText={onChange}
          style={styles.input}
        />
        <Pressable role="button" accessibilityLabel="Send" accessibilityState={{ busy, disabled: !canSend }} disabled={!canSend} onPress={onSend} style={({ pressed }) => [styles.touch, pressed && styles.pressed]}>
          <View style={[styles.send, canSend && styles.on]}>
            {busy ? <ActivityIndicator size="small" color={c.ink} /> : <SymbolView name={ICONS.send} size={19} weight="bold" tintColor={canSend ? c.paper : c.mute} />}
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const useStyles = createStyles((c) => ({
  composer: { paddingHorizontal: 14, paddingTop: 4, paddingBottom: 8, gap: 6 },
  count: { textAlign: 'right', paddingHorizontal: 8 },
  box: { minHeight: 54, flexDirection: 'row', alignItems: 'flex-end', padding: 5, borderRadius: 27, backgroundColor: c.fill },
  room: { width: 13 },
  // About five lines, or two at the largest text sizes. After that it scrolls, so the chat stays in view above the keyboard.
  input: { flex: 1, minHeight: theme.touch, maxHeight: 132, paddingLeft: 2, paddingRight: 6, paddingTop: 11, paddingBottom: 11, color: c.ink, fontSize: 17 },
  touch: { width: theme.touch, height: theme.touch, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
  send: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: c.line },
  on: { backgroundColor: c.ink },
}));
