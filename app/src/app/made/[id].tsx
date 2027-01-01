import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, Alert, Linking, useWindowDimensions, View } from 'react-native';

import { api, fileSource, Problem, samePerson } from '@/api';
import { forgetShown, saveToPhotos, shareFile } from '@/files';
import { changeList, failedOf, isPicture, nameOf, studioQuery, useCreations, useHasBefore, useNews, useWords, waitOf } from '@/make';
import { credit } from '@/say';
import { createStyles, theme, useColors } from '@/theme';
import type { Creation } from '@/types';
import { ActionTile, ActionTiles } from '@/ui/ActionTile';
import { Button } from '@/ui/Button';
import { Group } from '@/ui/Group';
import { ICONS } from '@/ui/icons';
import { openMenu } from '@/ui/menu';
import { Notice } from '@/ui/Notice';
import { Player } from '@/ui/Player';
import { useReport } from '@/ui/Report';
import { Row } from '@/ui/Row';
import { RowShapes } from '@/ui/RowShapes';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { useWork } from '@/useWork';

const SAVED = 'It’s in your Photos.';
const NOT_SENT = 'We couldn’t get the file. The signal may be weak, or your iPhone short on space. Try again.';
const NO_PICTURE = 'We can’t show this picture. It may be gone, or the signal is weak.';

/** One thing they made, or that's being made. */
export default function MadePage() {
  const { id, from } = useLocalSearchParams<{ id: string; from?: string }>();
  const { data, error, isFetching, refetch } = useCreations();
  const studio = useQuery(studioQuery);
  const words = useWords(data?.creations);
  const creation = data?.creations.find((one) => one.id === id);
  // It can be newer than the list, such as one from the website.
  if (!creation && (!data || isFetching) && !(error && !isFetching)) return <Screen title="Create"><RowShapes count={2} /></Screen>;
  if (!creation) return <Screen title="Create">{error ? <Notice bad text={error.message} action={{ title: 'Try again', onPress: () => { refetch(); } }} /> : <Text>That one isn’t here any more.</Text>}</Screen>;
  const known = studio.data?.models.find((one) => one.id === creation.model);
  return (
    <Screen title={nameOf(creation.kind)}>
      <One key={creation.id} creation={creation} words={words[creation.id]} model={known?.name ?? creation.model} hasModel={known !== undefined} isFromChat={from === 'chat'} />
    </Screen>
  );
}

function One({ creation, words, model, hasModel, isFromChat }: { creation: Creation; words?: string; model: string; hasModel: boolean; isFromChat: boolean }) {
  const styles = useStyles();
  const c = useColors();
  const router = useRouter();
  const client = useQueryClient();
  const files = useWork();
  const removing = useWork();
  // Getting a long video takes a while, so the button that was tapped shows that.
  const [doing, setDoing] = useState<'save' | 'share'>('save');
  const [isBroken, setBroken] = useState(false);
  const news = useNews(creation.id);
  const [note, setNote] = useState<'' | 'saved' | 'refused'>('');
  const { id, status, file, mime, cents, refunded } = creation;
  const isSound = Boolean(mime?.startsWith('audio/'));
  const isImage = Boolean(mime?.startsWith('image/'));
  // Photos takes no drawings and no sounds.
  const canSave = isPicture(creation) || Boolean(mime?.startsWith('video/'));

  // VoiceOver hears what became of it, without someone having to look for it.
  const was = useRef(status);
  const outcome = status === 'failed' ? failedOf(creation) : 'It’s ready.';
  useEffect(() => {
    if (was.current === 'working' && status !== 'working') {
      AccessibilityInfo.announceForAccessibility(outcome);
      const { Error: Wrong, Success } = Haptics.NotificationFeedbackType;
      Haptics.notificationAsync(status === 'failed' ? Wrong : Success).catch(() => {});
    }
    was.current = status;
  }, [status, outcome]);

  const withFile = (what: typeof doing, work: (file: string) => Promise<unknown>) => files.run(async () => {
    setNote('');
    setDoing(what);
    await work(file!).catch(() => { throw new Problem(NOT_SENT, 0); });
  });
  const save = () => withFile('save', async (mine) => {
    const isSaved = await saveToPhotos(mine);
    setNote(isSaved ? 'saved' : 'refused');
    if (isSaved) AccessibilityInfo.announceForAccessibility(SAVED);
  });
  const remove = () => removing.run(async () => {
    const isSame = samePerson();
    // Already gone is what was asked for.
    await api.remove(`/api/creations/${encodeURIComponent(id)}`).catch((wrong: Problem) => { if (wrong.status !== 404) throw wrong; });
    if (!isSame()) return;
    forgetShown().catch(() => {});
    router.dismissTo(isFromChat ? '/chat' : '/create');
    await changeList(client, (was) => was && { ...was, creations: was.creations.filter((one) => one.id !== id) });
  });
  const askToRemove = () => {
    const isSame = samePerson();
    Alert.alert('Delete it for good?', 'It’s gone from the website too.', [
      { text: 'Keep', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { if (isSame()) remove(); } },
    ]);
  };
  const hasBefore = useHasBefore(id);
  const { report, help } = useReport('made', id);
  // Once it's known how wide and high the picture is, it's as large as fits, with its words and the first buttons in view.
  const [ratio, setRatio] = useState(1);
  const screen = useWindowDimensions();
  const width = Math.min(screen.width - 2 * theme.space.edge, screen.height * MOST_HIGH * ratio);
  const startFrom = (to: string) => () => router.dismissTo({ pathname: '/create', params: { from: id, to } });

  return (
    <>
      {status === 'working' ? (
        <View style={styles.wait} accessible accessibilityState={{ busy: true }}>
          <ActivityIndicator size="large" color={c.ink} />
          <Text kind="strong">{waitOf(creation)}</Text>
          <Text color="mute" style={styles.middle}>You can leave. It goes on without you.</Text>
        </View>
      ) : null}
      {status === 'failed' ? <Notice bad text={failedOf(creation)} /> : null}
      {news ? <Notice text={news} /> : null}
      {status === 'done' && isImage && isBroken ? <Notice bad text={NO_PICTURE} action={{ title: 'Try again', onPress: () => setBroken(false) }} /> : null}
      {status === 'done' && isImage && !isBroken ? <Image onError={() => setBroken(true)} onLoad={({ source: { width: wide, height: high } }) => { if (wide && high) setRatio(wide / high); }} source={fileSource(file)} contentFit="contain" accessible accessibilityLabel={words ?? `Made with ${model}`} style={[styles.image, { width, height: width / ratio }]} /> : null}
      {status === 'done' && file && !isImage ? <Player key={file} file={file} isSound={isSound} /> : null}
      <View style={styles.about}>
        {words ? <Text>{words}</Text> : null}
        <Text kind="detail" color="mute">{`${model}${refunded ? '' : `, ${credit(cents)}`}`}</Text>
      </View>
      {files.problem ? <Notice bad text={files.problem} /> : null}
      {removing.problem ? <Notice bad text={removing.problem} /> : null}
      {note === 'saved' ? <Notice text={SAVED} /> : null}
      {note === 'refused' ? <Notice text="Your iPhone doesn’t let us add to your Photos. You can turn that on in Settings." action={{ title: 'Open Settings', onPress: () => { Linking.openSettings().catch(() => {}); } }} /> : null}
      {status === 'done' && file ? (
        <ActionTiles>
          {canSave ? <ActionTile icon={ICONS.save} title="Save" label="Save to Photos" busy={files.busy && doing === 'save'} disabled={files.busy} onPress={save} /> : null}
          <ActionTile icon={ICONS.share} title="Share" busy={files.busy && doing === 'share'} disabled={files.busy} onPress={() => withFile('share', shareFile)} />
          <ActionTile icon={ICONS.menu} title="More" busy={removing.busy} onPress={() => openMenu([{ title: 'Report this', onPress: report }, { title: 'Delete', danger: true, onPress: askToRemove }])} />
        </ActionTiles>
      ) : null}
      {help}
      {isPicture(creation) ? (
        <Group title="What’s next?">
          <Row icon={ICONS.video} title="Create a video from it" onPress={startFrom('video')} />
          <Row icon={ICONS.picture} title="Use in a new one" onPress={startFrom('picture')} />
          {creation.model === 'cut-out' ? null : <Row icon={ICONS.cut} title="Cut it out" onPress={startFrom('fix')} />}
        </Group>
      ) : null}
      {status === 'failed' && hasBefore && hasModel ? <Button title="Change it and try again" onPress={() => router.dismissTo({ pathname: '/create', params: { again: id } })} /> : null}
      {status === 'failed' ? <Button kind="quiet" title="Delete" busy={removing.busy} onPress={askToRemove} /> : null}
    </>
  );
}

const MOST_HIGH = 0.56;
const useStyles = createStyles((c) => ({
  wait: { minHeight: 240, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 20, borderRadius: theme.radius.big, backgroundColor: c.fill },
  middle: { textAlign: 'center' },
  image: { alignSelf: 'center', borderRadius: theme.radius.big, backgroundColor: c.fill },
  about: { gap: 4 },
}));
