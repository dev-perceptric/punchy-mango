import { StyleSheet, View } from 'react-native';

import { usePast } from '@/changes';
import { when } from '@/say';
import { ChangeCard } from '@/ui/ChangeCard';
import { Notice } from '@/ui/Notice';
import { RowShapes } from '@/ui/RowShapes';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { useReadAgain } from '@/useReadAgain';

/** The last changes that are over. What still waits is in Ads. */
export default function Changed() {
  const { list, past } = usePast();
  useReadAgain(list);
  return (
    <Screen title="What it changed">
      {list.error && !list.isFetching ? <Notice bad text={list.error.message} action={{ title: 'Try again', onPress: () => { list.refetch(); } }} /> : null}
      {!list.data && !list.error ? <RowShapes count={3} /> : null}
      {list.data && !past.length ? <Text>Nothing yet. Changes show here once you’ve answered them.</Text> : null}
      {past.map((change) => (
        <View key={change.id} style={styles.one}>
          <Text kind="detail" color="mute" style={styles.time}>{capital(when(change.at))}</Text>
          <ChangeCard change={change} />
        </View>
      ))}
    </Screen>
  );
}

const capital = (words: string) => words.charAt(0).toUpperCase() + words.slice(1);

const styles = StyleSheet.create({ one: { gap: 6 }, time: { paddingHorizontal: 4 } });
