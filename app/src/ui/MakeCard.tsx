import { useQuery } from '@tanstack/react-query';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, Pressable, View } from 'react-native';

import { agreeText } from '../agreeText';
import { fileSource } from '../api';
import { creationsQuery, failedOf, studioQuery, useCardMaking, useHere, usePrice, waitOf, type Ask, type Tap } from '../make';
import { credit } from '../say';
import { createStyles, theme, useColors } from '../theme';
import type { Creation, MakeCard as CardPart } from '../types';
import { useAskInChat } from '../useAskInChat';
import { useReadAgain } from '../useReadAgain';
import { useToCredit } from '../useWays';
import { AgreeSheet } from './AgreeSheet';
import { Button } from './Button';
import { Card } from './Card';
import { Notice } from './Notice';
import { Text } from './Text';

const DELETED = 'You created this one, and then it was deleted.';
const GONE = 'That model isn’t here any more. Ask for the picture again.';

/** A picture that the chat suggested, and what came of it. Only a tap on its button makes it, for the price that's on there. */
export function MakeCard({ card }: { card: CardPart }) {
  const styles = useStyles();
  const c = useColors();
  const askInChat = useAskInChat();
  const studio = useQuery(studioQuery);
  const { data } = useQuery(creationsQuery);
  const making = useCardMaking(card.key);
  // The list is newer than the chat, but it only has the last ones.
  const made = data?.creations.find(({ key }) => key === card.key) ?? card.made ?? null;
  const isGone = !made && (making.isGone || card.isGone === true);
  const models = studio.data?.models;
  const model = models?.find(({ id }) => id === card.model);
  const why = made || isGone ? '' : models && !model ? GONE : card.cents === null ? card.problem ?? GONE : '';
  const { prompt, shape, size } = card.ask;
  const short = `“${prompt.length > MOST_IN_CHAT ? `${prompt.slice(0, MOST_IN_CHAT)}…` : prompt}”`;

  // VoiceOver hears what became of it, without someone having to look for it.
  const status = made?.status;
  const was = useRef(status);
  const outcome = made?.status === 'failed' ? failedOf(made) : 'Your picture is ready.';
  useEffect(() => {
    if (was.current === 'working' && status && status !== 'working') AccessibilityInfo.announceForAccessibility(outcome);
    was.current = status;
  }, [status, outcome]);

  return (
    <Card testID="picture card">
      {made?.status === 'done' ? <Picture creation={made} shape={shape} prompt={prompt} /> : null}
      <View style={styles.words}>
        {/* Nothing is cut off: these are the words that are sent. */}
        <Text>{prompt}</Text>
        <Text kind="detail" color="mute">{[model?.name ?? card.model, shape, size].filter(Boolean).join(', ')}</Text>
      </View>
      {made?.status === 'working' ? (
        <View accessible accessibilityState={{ busy: true }} style={styles.line}>
          <ActivityIndicator size="small" color={c.mute} />
          <Text kind="strong" color="mute" style={styles.rest}>{`It’s being made. ${waitOf(made)}.`}</Text>
        </View>
      ) : null}
      {made?.status === 'failed' ? <Text kind="detail" color="bad">{failedOf(made)}</Text> : null}
      {isGone ? <Text kind="detail" color="mute">{DELETED}</Text> : null}
      {why ? <Text kind="detail" color="bad">{why}</Text> : null}
      {made?.status === 'done' ? <Button small kind="quiet" title="Use it in an ad" onPress={() => askInChat(`Use this picture (${made.id.slice(0, CODE)}) in a new ad: ${short}`)} /> : null}
      {made?.status === 'failed' ? <Button small kind="quiet" title="Ask for another one" onPress={() => askInChat(`That picture didn’t work: ${short}. Can you suggest another one?`)} /> : null}
      {!made && !isGone && !why ? <Tapping card={card} maker={model} left={data?.cents} agreed={data?.agreed} making={making} studio={studio} /> : null}
    </Card>
  );
}

type TappingProps = {
  card: CardPart;
  /** The model with its company. Nothing can be tapped before it's known, as the question about a yes names it. */
  maker?: { name: string; maker: string };
  left?: number;
  agreed?: boolean;
  making: ReturnType<typeof useCardMaking>;
  studio: { error: Error | null; isFetching: boolean; refetch: (how?: { cancelRefetch: boolean }) => unknown };
};

/** The button, with everything around paying for it. */
function Tapping({ card, maker, left, agreed, making, studio }: TappingProps) {
  const { isFocused, here } = useHere();
  const toCredit = useToCredit('Get credit');
  useReadAgain(studio);
  const ask: Ask = { model: card.model, ...card.ask, pictures: [] };
  const price = usePrice(ask);
  const { cents } = price;
  const { step, problem, isShort: saidShort, asking } = making;
  const isShort = cents !== null && left !== undefined && left < cents;

  // The answer shows on the card, wherever they are by then.
  const send = async (tap: Tap) => { if (await making.make(tap) === 'price') price.again(); };
  const go = () => {
    if (!here.current || cents === null) return;
    const tap = { ask, cents, words: card.ask.prompt };
    if (agreed === false) making.askFirst(tap);
    else send(tap);
  };
  const agree = async () => {
    const tap = await making.agree();
    if (tap && here.current) send(tap);
  };

  const noStudio = !maker && studio.error && !studio.isFetching ? studio.error.message : '';
  const title = step === 'starting' ? 'Starting…' : step !== 'idle' ? 'Looking for it…' : cents !== null && maker ? `Create for ${credit(cents)}` : price.problem || noStudio ? 'No price yet' : 'Checking the price…';
  return (
    <>
      {step === 'checking' ? <Notice text="No answer came back, so we’re checking if it was started." /> : null}
      {step === 'idle' && problem ? <Notice bad text={problem} action={saidShort ? toCredit : undefined} /> : null}
      {step === 'idle' && (price.problem || noStudio) ? <Notice bad text={price.problem || noStudio} action={{ title: 'Try again', onPress: () => { price.again(); studio.refetch(); } }} /> : null}
      {step === 'idle' && isShort && !problem ? <Notice text={`You have ${credit(left)} left, and this costs ${credit(cents)}.`} action={toCredit} /> : null}
      <Button small title={title} label={`${title}: ${card.ask.prompt.slice(0, MOST_IN_LABEL)}`} busy={step !== 'idle'} disabled={cents === null || !maker || isShort || !isFocused} onPress={go} />
      {asking && maker ? <AgreeSheet text={agreeText(maker)} onAgree={agree} onNotNow={making.notNow} /> : null}
    </>
  );
}

function Picture({ creation: { id, file }, shape, prompt }: { creation: Creation; shape?: string; prompt: string }) {
  const styles = useStyles();
  const router = useRouter();
  const [isBroken, setBroken] = useState(false);
  const [wide = 1, high = 1] = (shape ?? '').split(':').map(Number).filter((n) => n > 0);
  if (isBroken) return <Notice bad text="We can’t show this picture. It may be gone, or the signal is weak." action={{ title: 'Try again', onPress: () => setBroken(false) }} />;
  return (
    <Pressable role="button" accessibilityLabel={`Open the picture: ${prompt.slice(0, MOST_IN_LABEL)}`} onPress={() => router.push({ pathname: '/made/[id]', params: { id, from: 'chat' } })} style={({ pressed }) => [styles.picture, wide < high ? styles.tall : styles.wide, { aspectRatio: wide / high }, pressed && styles.pressed]}>
      <Image testID="made picture" source={fileSource(file)} onError={() => setBroken(true)} contentFit="cover" style={styles.image} />
    </Pressable>
  );
}

/** The start of a picture's id tells the server which one it is, also in a new chat. */
const CODE = 8;
const MOST_IN_CHAT = 300;
const MOST_IN_LABEL = 60;
const useStyles = createStyles((c) => ({
  words: { gap: 6 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  rest: { flex: 1 },
  picture: { borderRadius: theme.radius.small, overflow: 'hidden', backgroundColor: c.fill },
  wide: { width: '100%' },
  tall: { height: 320, maxWidth: '100%', alignSelf: 'center' },
  pressed: { opacity: 0.8 },
  image: { flex: 1 },
}));
