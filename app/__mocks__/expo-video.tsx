import { useState } from 'react';
import { View, type ViewProps } from 'react-native';

/** Each player that was made, for tests to look in. */
export const players: any[] = [];
export function createVideoPlayer(source: unknown): any {
  const listeners = new Map<string, Set<(event: any) => void>>();
  const emit = (name: string, event: object) => listeners.get(name)?.forEach((listener) => listener(event));
  const player = {
    source, playing: false, currentTime: 0, duration: 12, status: 'readyToPlay', videoTrack: null, timeUpdateEventInterval: 0, emit,
    play: jest.fn(() => { player.playing = true; emit('playingChange', { isPlaying: true }); }),
    pause: jest.fn(() => { player.playing = false; emit('playingChange', { isPlaying: false }); }),
    replay: jest.fn(() => { player.currentTime = 0; }),
    replaceAsync: jest.fn(async () => {}),
    release: jest.fn(),
    generateThumbnailsAsync: jest.fn(async () => [{ width: 1, height: 1 }]),
    addListener: (name: string, listener: (event: any) => void) => {
      if (!listeners.has(name)) listeners.set(name, new Set());
      listeners.get(name)!.add(listener);
      return { remove: () => { listeners.get(name)!.delete(listener); } };
    },
  };
  players.push(player);
  return player;
}
export function useVideoPlayer(source: unknown, setUp?: (player: any) => void) {
  const [player] = useState(() => { const made = createVideoPlayer(source); setUp?.(made); return made; });
  return player;
}
export const VideoView = ({ player, ...rest }: ViewProps & { player: unknown }) => <View testID="video" {...rest} {...{ player }} />;
