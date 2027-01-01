import { useQuery } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useCallback, useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import { Alert, KeyboardAvoidingView, Pressable, ScrollView, TextInput, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-screens/experimental';

import { agreeText } from '@/agreeText';
import { fileSource, samePerson } from '@/api';
import { pickPictures } from '@/files';
import { choicesFor, KINDS, keepLast, missingIn, nameOf, readBefore, readLast, SHOWN, shownIn, studioQuery, useCreations, useHere, useMaking, usePrice, useWords, type Ask, type Choices, type Last, type Tap } from '@/make';
import { readDraft, readOwner } from '@/phone';
import { credit, many } from '@/say';
import { createStyles, theme, useColors } from '@/theme';
import type { Creation, Creations, StudioModel } from '@/types';
import { AgreeSheet } from '@/ui/AgreeSheet';
import { Button } from '@/ui/Button';
import { Choice } from '@/ui/Choice';
import { Group } from '@/ui/Group';
import { IconButton } from '@/ui/IconButton';
import { ICONS } from '@/ui/icons';
import { MadeTile } from '@/ui/MadeTile';
import { Notice } from '@/ui/Notice';
import { PriceButton } from '@/ui/PriceButton';
import { ProfileCircle } from '@/ui/ProfileCircle';
import { Segmented } from '@/ui/Segmented';
import { Shape } from '@/ui/Shape';
import { Text, useTextSize } from '@/ui/Text';
import { fillDraft, useDraft } from '@/useDraft';
import { useReadAgain } from '@/useReadAgain';
import { useToCredit } from '@/useWays';
import { useWork } from '@/useWork';

/** `show` is for the screen and `send` for the server: the picture itself, or the id of something they made. */
type Picture = { show: string | ReturnType<typeof fileSource>; send: string };

// One of these to start with, for someone who has nothing yet.
const EXAMPLES = ['picture', 'video', 'voice'];

export default function Create() {
  const styles = useStyles();
  const studio = useQuery(studioQuery);
  const made = useCreations();
  useReadAgain(studio);
  const { large } = useTextSize();
  const [shown, setShown] = useState('all');
  const [example, setExample] = useState<string | null>(null);
  const noExample = useCallback(() => setExample(null), []);
  const showAll = useCallback(() => setShown('all'), []);
  const models = studio.data?.models;
  // Up here, because the desk moves to another place when the text gets large, and starts anew there.
  const [pictures, setPictures] = useState<Picture[]>([]);
  const [choices, setChoices] = useState<Choices>({});
  const noStudio = !models && studio.error && !studio.isFetching ? studio.error.message : '';
  const noList = made.error && !made.isFetching ? made.error.message : '';
  // Most of the time both have the same reason, so it's said once.
  const again = () => { if (noStudio) studio.refetch(); if (noList) made.refetch(); };

  const desk = models ? <Desk models={models} made={made.data} pictures={pictures} setPictures={setPictures} choices={choices} setChoices={setChoices} example={example} onExampleUsed={noExample} onStarted={showAll} />
    : noStudio ? <Notice bad text={noStudio} action={{ title: 'Try again', onPress: again }} />
    : <View accessible accessibilityLabel="Loading" accessibilityState={{ busy: true }} style={[styles.box, styles.shape]}><Shape width="60%" /><Shape width="40%" /></View>;
  return (
    <SafeAreaView edges={{ top: true, bottom: true }} collapsable={false} style={styles.screen}>
      <KeyboardAvoidingView behavior="padding" style={styles.screen}>
        <ScrollView testID="screen" style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
          <View style={styles.top}>
            <Text kind="title" role="heading" style={styles.rest}>Create</Text>
            <ProfileCircle />
          </View>
          {/* At the largest text sizes the field would take the whole screen, so there it scrolls along. */}
          {large ? <View style={styles.desk}>{desk}</View> : null}
          {noList && !(noStudio && !made.data) ? <Notice bad text={noList} action={{ title: 'Try again', onPress: again }} /> : null}
          {made.data ? <List creations={made.data.creations} models={models} shown={shown} onShow={setShown} onExample={models && setExample} /> : noList ? null : <GridShapes />}
        </ScrollView>
        {large ? null : <View style={[styles.desk, styles.dock]}>{desk}</View>}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/** How wide one of what they've created is: two next to each other, or one when the text is large. */
function useSide() {
  const { width } = useWindowDimensions();
  const { large } = useTextSize();
  const all = width - 2 * theme.space.edge;
  return large ? all : Math.floor((all - GAP) / 2);
}

type ListProps = { creations: Creation[]; models?: StudioModel[]; shown: string; onShow: (id: string) => void; /** Starts with the example of this kind. It isn't there before the models are. */ onExample?: (kind: string) => void };
function List({ creations, models, shown, onShow, onExample }: ListProps) {
  const styles = useStyles();
  const router = useRouter();
  const side = useSide();
  const words = useWords(creations);
  if (!creations.length) return <Examples kinds={EXAMPLES.filter((kind) => models?.some((one) => one.kind === kind))} onPick={onExample} />;
  const these = creations.filter((one) => shown === 'all' || shownIn(one) === shown);
  return (
    <>
      <Segmented label="What to show" options={SHOWN} picked={shown} onPick={onShow} />
      {these.length ? null : <Text color="mute" style={styles.none}>{`No ${SHOWN.find(({ id }) => id === shown)!.name.toLowerCase()} yet.`}</Text>}
      <View style={styles.grid}>
        {these.map((creation) => (
          <View key={creation.id} style={{ width: side }}>
            <MadeTile creation={creation} side={side} words={words[creation.id]} model={models?.find(({ id }) => id === creation.model)?.name ?? creation.model} onPress={() => router.push({ pathname: '/made/[id]', params: { id: creation.id } })} />
          </View>
        ))}
      </View>
    </>
  );
}

/** Grey shapes where what they've created will be. */
function GridShapes() {
  const styles = useStyles();
  const side = useSide();
  return <View accessible accessibilityLabel="Loading" accessibilityState={{ busy: true }} style={styles.grid}>{[0, 1, 2, 3].map((i) => <Shape key={i} width={side} height={side} />)}</View>;
}

/** For someone who hasn't created anything yet. A tap only fills the field. */
function Examples({ kinds, onPick }: { kinds: string[]; onPick?: (kind: string) => void }) {
  const styles = useStyles();
  const c = useColors();
  const { grow } = useTextSize();
  return (
    <>
      <Text color="mute">{kinds.length ? 'Nothing here yet. Start with one of these, or type your own.' : 'Nothing yet. What you create shows up here.'}</Text>
      {kinds.map((kind) => {
        const { name, icon, example } = KINDS[kind]!;
        return (
          <Pressable key={kind} role="button" accessibilityLabel={`${name}: ${example}`} onPress={() => onPick?.(kind)} style={({ pressed }) => [styles.example, pressed && styles.pressed]}>
            <SymbolView name={icon} size={grow(21)} tintColor={c.ink} />
            <View style={styles.rest}>
              <Text kind="strong">{name}</Text>
              <Text kind="detail" color="mute">{example}</Text>
            </View>
          </Pressable>
        );
      })}
    </>
  );
}

/** Puts words in a field, and asks first when someone typed something else there. */
function replaceWords(typed: string | undefined, words: string, put: () => Promise<void>) {
  if (!typed?.trim() || typed.trim() === words.trim()) return put();
  Alert.alert('Replace your words?', 'You’ve typed something else since then.', [
    { text: 'Keep mine', style: 'cancel' },
    { text: 'Replace', style: 'destructive', onPress: () => { put(); } },
  ]);
}

/** What to make, and the pictures for it. Each kind has its own form with its own words. */
type DeskProps = { models: StudioModel[]; made?: Creations; pictures: Picture[]; setPictures: Dispatch<SetStateAction<Picture[]>>; choices: Choices; setChoices: Dispatch<SetStateAction<Choices>>; /** The kind whose example was tapped. */ example: string | null; onExampleUsed: () => void; /** Something is being created. */ onStarted: () => void };
function Desk({ models, made, pictures, setPictures, choices, setChoices, example, onExampleUsed, onStarted }: DeskProps) {
  const router = useRouter();
  // Something they made, to use in the next thing. Another app can open this too, so nothing is ever made by it.
  // `again` is one that failed, to change it and try again.
  // `kind` only opens that form.
  const { from, to, again, kind: asked } = useLocalSearchParams<{ from?: string; to?: string; again?: string; kind?: string }>();
  const [owner, setOwner] = useState<string | null>(null);
  const [last, setLast] = useState<Last>({ models: {} });
  useEffect(() => {
    let isHere = true;
    (async () => {
      const person = (await readOwner().catch(() => null)) ?? '';
      const kept = await readLast(person);
      if (!isHere) return;
      setLast(kept);
      setOwner(person);
    })();
    return () => { isHere = false; };
  }, []);

  const kinds = [...new Set(models.map(({ kind }) => kind))].filter((kind) => kind in KINDS);
  const kind = last.kind && kinds.includes(last.kind) ? last.kind : kinds[0];
  const ofKind = models.filter((one) => one.kind === kind);
  const model = ofKind.find(({ id }) => id === last.models[kind!]) ?? ofKind[0];
  const pick = useCallback((next: Partial<Last>) => {
    const now = { ...last, ...next };
    setLast(now);
    keepLast(owner!, now);
  }, [last, owner]);

  useEffect(() => {
    if (!asked || owner === null) return;
    // The link is used up once.
    router.setParams({ kind: undefined });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (models.some(({ kind: one }) => one === asked)) pick({ kind: asked });
  }, [asked, owner, models, pick, router]);

  const isReady = owner !== null && made !== undefined;
  useEffect(() => {
    if (!from || !to || !isReady) return;
    const source = made.creations.find(({ id }) => id === from);
    const able = models.filter((one) => one.kind === to && one.pictures);
    const next = able.find(({ id }) => id === (to === 'fix' ? 'cut-out' : last.models[to])) ?? able[0];
    // The link is used up once.
    router.setParams({ from: undefined, to: undefined });
    if (!source || !next) return;
    setPictures([{ show: fileSource(source.file), send: source.id }]);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    pick({ kind: to, models: { ...last.models, [to]: next.id } });
  }, [from, to, isReady, made, models, last, pick, router, setPictures]);

  // The form reads its words when it opens, so other words need a new form.
  const [filled, setFilled] = useState(0);
  useEffect(() => {
    if (!again || !isReady) return;
    // The link is used up once.
    router.setParams({ again: undefined });
    const one = made.creations.find(({ id }) => id === again);
    if (!one || !models.some(({ id }) => id === one.model)) return;
    const isSame = samePerson();
    const place = `make:${one.kind}`;
    (async () => {
      const [before, typed] = await Promise.all([readBefore(owner, again), readDraft(owner, place)]);
      if (!before || !isSame()) return;
      const putBack = async () => {
        if (!isSame()) return;
        const { words, style = '', ...picks } = before;
        await Promise.all([fillDraft(owner, place, words), fillDraft(owner, `${place} style`, style)]);
        setChoices((was) => ({ ...was, ...picks }));
        pick({ kind: one.kind, models: { ...last.models, [one.kind]: one.model } });
        setFilled((n) => n + 1);
      };
      return replaceWords(typed?.text, before.words, putBack);
    })();
  }, [again, isReady, made, models, owner, last, pick, router, setChoices]);

  useEffect(() => {
    if (!example || owner === null) return;
    onExampleUsed();
    const isSame = samePerson();
    const place = `make:${example}`;
    const words = KINDS[example]!.example;
    readDraft(owner, place).then((typed) => {
      if (!isSame()) return;
      replaceWords(typed?.text, words, async () => {
        if (!isSame()) return;
        await fillDraft(owner, place, words);
        pick({ kind: example });
      });
    });
  }, [example, owner, onExampleUsed, pick]);

  if (!model) return <Notice text="There’s nothing to create right now." />;
  if (owner === null) return null;
  return (
    <Form
      key={`${model.kind} ${filled}`}
      owner={owner}
      all={models}
      models={ofKind}
      model={model}
      onModel={(id) => pick({ models: { ...last.models, [model.kind]: id } })}
      pictures={pictures}
      onPictures={setPictures}
      picked={choices}
      onPicked={(next) => setChoices((was) => ({ ...was, ...next }))}
      made={made}
      kinds={kinds}
      onKind={(id) => pick({ kind: id })}
      onStarted={onStarted}
    />
  );
}

const addWords = ({ kind }: StudioModel, has: number) => (has ? 'Add another' : kind === 'talking' ? 'Add a photo of the person' : kind === 'video' ? 'Add the first frame' : kind === 'fix' ? 'Add a picture' : 'Add a photo');
const lengthsOf = ([least, most]: [number, number]) => Array.from({ length: most - least + 1 }, (_, i) => least + i).filter((n) => n === least || n === most || n <= 15 || n % 5 === 0);

type FormProps = {
  owner: string;
  /** Of every kind. */
  all: StudioModel[];
  /** Of this kind. */
  models: StudioModel[];
  model: StudioModel;
  onModel: (id: string) => void;
  pictures: Picture[];
  onPictures: Dispatch<SetStateAction<Picture[]>>;
  picked: Choices;
  onPicked: (next: Choices) => void;
  made?: Creations;
  kinds: string[];
  onKind: (id: string) => void;
  onStarted: () => void;
};

function Form({ owner, all, models, model, onModel, pictures: added, onPictures, picked, onPicked, made, kinds, onKind, onStarted }: FormProps) {
  const styles = useStyles();
  const c = useColors();
  const router = useRouter();
  const { isFocused, here } = useHere();
  const toCredit = useToCredit('See your credit');
  const { kind } = model;
  const { asks } = KINDS[kind]!;
  const takesWords = model.needs.includes('text') || model.needs.includes('prompt');
  const { large } = useTextSize();
  const isSpoken = model.needs.includes('text');
  const hasStyle = Boolean(model.takesStyle) || kind === 'talking';
  const { text: typed, change } = useDraft(owner, `make:${kind}`);
  const { text: style, change: changeStyle } = useDraft(owner, `make:${kind} style`);
  const pictures = added.slice(0, model.pictures);
  const choices = choicesFor(model, picked);
  const picking = useWork();
  const making = useMaking(made);

  const words = typed?.trim() ?? '';
  const extra = (hasStyle && style?.trim()) || undefined;
  const missing = missingIn(model, words, pictures.length);
  const ask: Ask = { model: model.id, ...(isSpoken ? { text: words, prompt: extra } : takesWords ? { prompt: words } : {}), pictures: pictures.map(({ send }) => send), ...choices };
  const needsPicture = model.needs.includes('picture') && !pictures.length;
  // Before all of it is there, the price is asked with one letter and one picture in the place of what's missing. Only for words that are read
  // out does it go up with every letter.
  const start: Ask = { ...ask, ...(takesWords && !words && { [isSpoken ? 'text' : 'prompt']: 'x' }), ...(needsPicture && { pictures: ['x'] }) };
  const isLeast = isSpoken && !words;
  // Nothing is asked before it's known what was typed last time.
  const price = usePrice(typed === null || style === null ? null : missing ? start : ask);

  const cents = missing ? null : price.cents;
  const left = made?.cents;
  const short = price.cents !== null && left !== undefined && left < price.cents ? { left, cost: price.cents } : null;
  const isShort = short !== null;
  const { clear } = making;
  // What went wrong was about what was on the screen then.
  const touched = JSON.stringify({ ...ask, pictures: pictures.length });
  useEffect(() => clear, [touched, clear]);

  const open = (id: string) => router.push({ pathname: '/made/[id]', params: { id } });
  const send = async (tap: Tap) => {
    const made = await making.make(tap);
    if (made === 'price') return price.again();
    // Otherwise it could be hidden behind a choice such as “Videos”.
    if (made) onStarted();
    if (made && here.current) open(made.id);
    else if (made) making.tell(made);
  };
  const go = () => {
    if (!here.current || cents === null) return;
    const tap = { ask, cents, words };
    if (made?.agreed === false) return making.askFirst(tap);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    send(tap);
  };
  const agree = async () => {
    const tap = await making.agree();
    if (tap && here.current) send(tap);
  };
  const add = () => picking.run(async () => {
    const more = await pickPictures(model.pictures - pictures.length);
    // Another one can have been taken out meanwhile.
    if (more.length) onPictures((was) => [...was.slice(0, model.pictures), ...more].slice(0, model.pictures));
  });
  const lookAgain = () => making.lookAgain().then((found) => { if (found && here.current) open(found.id); });
  const startOver = () => {
    const isSame = samePerson();
    Alert.alert('Start over?', 'If the first one was started after all, we’ll show you that one first. You won’t pay twice.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Start over', style: 'destructive', onPress: () => { if (isSame()) making.startOver(); } },
    ]);
  };

  const { step, problem } = making;
  useEffect(() => { if (problem) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {}); }, [problem]);

  const isBusy = step !== 'idle';
  const title = step === 'starting' ? 'Starting…' : isBusy ? 'Looking for it…' : missing ?? (cents !== null ? `Create for ${credit(cents)}` : price.problem ? 'No price yet' : 'Checking the price…');
  const onButton = price.cents !== null ? `${isLeast ? 'from ' : ''}${credit(price.cents)}` : price.problem ? 'No price' : '';
  const isOff = cents === null || isShort || !isFocused;
  const hasRoom = pictures.length < model.pictures;
  const choose = (chip: boolean) => (
    <>
      <Choice chip={chip} title="What to create" options={kinds.map((id) => ({ id, name: nameOf(id), icon: KINDS[id]!.icon, detail: KINDS[id]!.about }))} picked={kind} onPick={onKind} />
      {choices.shape ? <Choice chip={chip} title="Shape" options={model.shapes!.map((id) => ({ id, name: id, detail: SHAPES[id] }))} picked={choices.shape} onPick={(shape) => onPicked({ shape })} /> : null}
      <Choice chip={chip} title="Model" options={models.map(({ id, name, maker, about, cents: least }) => ({ id, name, detail: `${maker}. ${about}`, right: `from ${credit(least)}` }))} picked={model.id} onPick={onModel} />
      {choices.size && model.sizes!.length > 1 ? <Choice chip={chip} title="Quality" options={model.sizes!.map(same)} picked={choices.size} onPick={(size) => onPicked({ size })} /> : null}
      {choices.seconds !== undefined ? <Choice chip={chip} title="Length" options={lengthsOf(model.seconds!).map((n) => ({ id: String(n), name: many(n, 'second') }))} picked={String(choices.seconds)} onPick={(n) => onPicked({ seconds: Number(n) })} /> : null}
      {choices.voice ? <Choice chip={chip} title="Voice" options={model.voices!.map(same)} picked={choices.voice} onPick={(voice) => onPicked({ voice })} /> : null}
    </>
  );
  const credits = left !== undefined && !isShort ? <Text kind="detail" color="mute" style={large && styles.left}>{`You have ${credit(left)} in credit.`}</Text> : null;
  const notices = [
    picking.problem && <Notice key="picture" bad text="We couldn’t use that picture. Try another one." />,
    making.news && <Notice key="news" text={making.news.words} action={{ title: 'Open it', onPress: () => open(making.news!.id) }} />,
    step === 'checking' && <Notice key="checking" text="No answer came back, so we’re checking if it was started." />,
    step === 'unsure' && (
      <View key="unsure" style={styles.unsure}>
        <Text role="alert" color="bad">{problem}</Text>
        <View style={styles.answers}>
          <Button small raised kind="quiet" title="Look again" onPress={lookAgain} />
          <Button small raised kind="quiet" title="Start over" onPress={startOver} />
        </View>
      </View>
    ),
    !isBusy && problem && <Notice key="problem" bad text={problem} action={making.isShort ? toCredit : undefined} />,
    !isBusy && price.problem && <Notice key="price" bad text={price.problem} action={{ title: 'Try again', onPress: price.again }} />,
    !isBusy && short && !problem && <Notice key="short" text={`You have ${credit(short.left)} left, and this costs ${isLeast ? 'at least ' : ''}${credit(short.cost)}.`} action={toCredit} />,
  ].filter(Boolean);
  return (
    <>
      {/* On a small iPhone with the keyboard open there may be no room for all of it, and then this part scrolls. */}
      {notices.length ? <ScrollView style={styles.notices} contentContainerStyle={styles.noticesIn} keyboardShouldPersistTaps="handled">{notices}</ScrollView> : null}
      <View style={styles.box}>
        {pictures.length ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={styles.line} contentContainerStyle={styles.pictures}>
            {pictures.map((one, i) => (
              <Pressable key={`${i} ${one.send.slice(-40)}`} role="button" accessibilityLabel={`Take out photo ${i + 1}`} onPress={() => onPictures((was) => was.slice(0, model.pictures).filter((other) => other !== one))} style={styles.picture}>
                <Image source={one.show} contentFit="cover" cachePolicy="memory" style={styles.picture} />
                <View style={styles.out}><SymbolView name={ICONS.close} size={11} weight="bold" tintColor={c.paper} /></View>
              </Pressable>
            ))}
          </ScrollView>
        ) : null}
        {takesWords ? <Words label={asks} value={typed} onChange={change} /> : null}
        {hasStyle ? <View style={styles.style}><Words label={kind === 'talking' ? 'How do they move? (optional)' : 'How should it sound? (optional)'} isSmall value={style} onChange={changeStyle} /></View> : null}
        {needsPicture || (large && hasRoom) ? <View style={styles.add}><Button small raised kind="quiet" title={addWords(model, pictures.length)} busy={picking.busy} onPress={add} /></View> : null}
        {large ? null : (
          <>
            {/* All of them always show, so nobody has to find out that there's more to the side. */}
            <View style={styles.chips}>{choose(true)}</View>
            <View style={styles.bar}>
              {hasRoom && !needsPicture ? <IconButton plain icon={ICONS.add} label={addWords(model, pictures.length)} size={21} disabled={picking.busy} onPress={add} /> : null}
              <View style={[styles.rest, (!hasRoom || needsPicture) && styles.first]}>{credits}</View>
              {step === 'unsure' ? null : <PriceButton price={onButton} label={title} busy={isBusy} checking={!isBusy && !onButton} disabled={isOff} onPress={go} />}
            </View>
          </>
        )}
      </View>
      {large ? <Group>{choose(false)}</Group> : null}
      {large && step !== 'unsure' ? <Button title={missing && !isBusy && price.cents !== null ? `${title}, ${onButton}` : title} label={title} busy={isBusy} disabled={isOff} onPress={go} /> : null}
      {large ? credits : null}
      {making.asking ? <AgreeSheet text={agreeText(all.find(({ id }) => id === making.asking!.ask.model) ?? model)} onAgree={agree} onNotNow={making.notNow} /> : null}
    </>
  );
}

/** One question in the box. `value` is null until it's known what was typed last time. */
function Words({ label, value, onChange, isSmall = false }: { label: string; value: string | null; onChange: (text: string) => void; isSmall?: boolean }) {
  const styles = useStyles();
  const c = useColors();
  const { large } = useTextSize();
  const field = (
    <TextInput
      accessibilityLabel={label}
      placeholder={large ? undefined : label}
      placeholderTextColor={c.mute}
      keyboardAppearance={c.isDark ? 'dark' : 'light'}
      multiline
      editable={value !== null}
      value={value ?? ''}
      onChangeText={onChange}
      style={[styles.input, isSmall && styles.small, large && styles.high]}
    />
  );
  // A large question takes more lines than the field has, so there it's above it.
  return large ? <><Text color="mute" accessible={false} style={styles.question}>{label}</Text>{field}</> : field;
}

const SHAPES: Record<string, string> = { '1:1': 'Square', '4:5': 'A little taller than wide', '9:16': 'Tall, like a phone', '16:9': 'Wide, like a TV' };
const same = (name: string) => ({ id: name, name });

const GAP = 8;
const useStyles = createStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.paper },
  content: { paddingHorizontal: theme.space.edge, paddingTop: 8, paddingBottom: 14, gap: theme.space.gap },
  top: { minHeight: theme.touch, flexDirection: 'row', alignItems: 'center', gap: 12 },
  rest: { flex: 1 },
  none: { paddingVertical: 24, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  example: { minHeight: 64, borderWidth: 1, borderColor: c.line, borderRadius: theme.radius.big, paddingVertical: 12, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 14 },
  pressed: { backgroundColor: c.group },
  desk: { gap: 8 },
  dock: { flexShrink: 1, paddingHorizontal: 14, paddingTop: 4, paddingBottom: 8 },
  shape: { minHeight: 108, padding: 18, gap: 12 },
  notices: { flexGrow: 0, flexShrink: 1 },
  noticesIn: { gap: 8 },
  unsure: { backgroundColor: c.group, borderRadius: theme.radius.big, paddingVertical: 14, paddingHorizontal: 16, gap: 12 },
  answers: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  box: { flexShrink: 0, padding: 6, borderRadius: 26, backgroundColor: c.fill },
  // About five lines. After that it scrolls, so there's room left above it.
  input: { minHeight: 56, maxHeight: 132, paddingHorizontal: 12, paddingTop: 10, paddingBottom: 6, textAlignVertical: 'top', color: c.ink, fontSize: 17 },
  small: { minHeight: theme.touch, maxHeight: 76, paddingTop: 11, paddingBottom: 9, fontSize: 16 },
  high: { minHeight: 64, maxHeight: 700 },
  question: { paddingHorizontal: 12, paddingTop: 10 },
  style: { marginTop: 4, borderTopWidth: 1, borderTopColor: c.line },
  line: { flexGrow: 0 },
  pictures: { gap: 8, padding: 8 },
  picture: { width: 60, height: 60, borderRadius: theme.radius.small },
  out: { position: 'absolute', top: 4, right: 4, width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: c.ink },
  add: { alignItems: 'flex-start', padding: 6 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 6, paddingHorizontal: 4 },
  // Below the words, when there's no “+” before it.
  first: { paddingLeft: 12 },
  left: { textAlign: 'center' },
}));
