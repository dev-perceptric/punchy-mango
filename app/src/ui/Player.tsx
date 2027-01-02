import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';

import { fileSource } from '../api';
import { createStyles, theme } from '../theme';
import { Button } from './Button';
import { Notice } from './Notice';

type Props = { file: string; /** A sound has no picture, so it only gets a button. */ isSound: boolean };

/** Plays a video or a sound from the server. Nothing plays before someone taps. */
export function Player({ file, isSound }: Props) {
  const styles = useStyles();
  const source = fileSource(file);
  const player = useVideoPlayer(source, (made) => { made.loop = false; });
  const [isPlaying, setPlaying] = useState(false);
  const [isOver, setOver] = useState(false);
  const [isBroken, setBroken] = useState(false);
  useEffect(() => {
    const all = [
      player.addListener('playingChange', (event) => setPlaying(event.isPlaying)),
      player.addListener('playToEnd', () => setOver(true)),
      player.addListener('statusChange', ({ status }) => setBroken(status === 'error')),
    ];
    return () => all.forEach((one) => one.remove());
  }, [player]);
  const press = () => {
    if (isPlaying) return player.pause();
    if (isOver) player.replay();
    setOver(false);
    player.play();
  };
  if (isBroken) return <Notice bad text="This one won’t play right now." action={{ title: 'Try again', onPress: () => { setBroken(false); player.replaceAsync(source).catch(() => setBroken(true)); } }} />;
  if (isSound) return <Button title={isPlaying ? 'Pause' : 'Play'} onPress={press} />;
  return <VideoView testID="video" accessibilityLabel="Your video" player={player} nativeControls contentFit="contain" allowsPictureInPicture={false} style={styles.video} />;
}

const useStyles = createStyles((c) => ({ video: { height: 380, borderRadius: theme.radius.big, overflow: 'hidden', backgroundColor: c.fill } }));
