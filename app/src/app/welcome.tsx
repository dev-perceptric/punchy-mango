import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { AccessibilityInfo, Image, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { readPage } from '@/readPage';
import { useSession } from '@/session';
import { createStyles, theme } from '@/theme';
import { Button } from '@/ui/Button';
import { EmailUs, SUSPENDED_EMAIL } from '@/ui/EmailUs';
import { Notice } from '@/ui/Notice';
import { Text } from '@/ui/Text';
import { TextLink } from '@/ui/TextLink';
import { Wordmark } from '@/ui/Wordmark';
import { NOT_KNOWN } from '@/useDeletion';
import { useWork } from '@/useWork';

const DELETED = {
  done: 'Your account is deleted.',
  going: 'We’re deleting your account, and there’s nothing else you have to do.',
  unsure: NOT_KNOWN,
};

const SUSPENDED = 'Your account is suspended, so you’re signed out. Write to us, and we’ll look into it with you.';

export default function Welcome() {
  const styles = useStyles();
  const router = useRouter();
  const { ended, deleted, findOut } = useSession();
  const { busy, run } = useWork();
  const isSuspended = ended === 'suspended';
  const news = deleted ? DELETED[deleted] : isSuspended ? SUSPENDED : '';
  // An iPhone reads the top of a new page first, and this is further down.
  useEffect(() => { if (news) AccessibilityInfo.announceForAccessibility(news); }, [news]);
  const { bottom } = useSafeAreaInsets();
  return (
    <ScrollView testID="screen" contentInsetAdjustmentBehavior="never" alwaysBounceVertical={false} style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.photos} aria-hidden>
        <View style={styles.tall}><Image source={require('../../assets/ad-4.jpg')} style={styles.photo} /></View>
        <View style={styles.pair}>
          <View style={styles.half}><Image source={require('../../assets/ad-2.jpg')} style={styles.photo} /></View>
          <View style={styles.half}><Image source={require('../../assets/ad-3.jpg')} style={styles.photo} /></View>
        </View>
      </View>
      <View style={[styles.words, { paddingBottom: Math.max(bottom, 12) }]}>
        <Wordmark width={220} />
        <Text kind="title" role="heading">The AI agent that runs your paid ads.</Text>
        <Text color="mute">It makes the ads, builds the campaigns and keeps improving them. You approve everything that goes live.</Text>
        {news ? <Notice text={news} /> : null}
        {deleted === 'unsure' && <Button kind="quiet" title="Check again" busy={busy} onPress={() => run(findOut)} />}
        {isSuspended && <EmailUs quiet subject={SUSPENDED_EMAIL} />}
        {ended && !isSuspended && <Notice text="You’ve been signed out. Sign in to go on." />}
        <View>
          <Button title="Continue with email" onPress={() => router.push('/email')} />
          <View style={styles.fine}>
            <Text kind="detail" color="mute" style={styles.agree}>By going on, you agree to our </Text>
            <View style={styles.links}>
              <TextLink small role="link" title="Terms" onPress={() => readPage('/terms')} />
              <Text kind="detail" color="mute"> and </Text>
              <TextLink small role="link" title="Privacy Policy" onPress={() => readPage('/privacy')} />
              <Text kind="detail" color="mute">.</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const useStyles = createStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.paper },
  content: { flexGrow: 1 },
  // The photos take the room the words leave, so the button is on the screen on a small iPhone too.
  photos: { flexGrow: 1, flexBasis: 180, minHeight: 180, flexDirection: 'row', gap: 8 },
  tall: { flex: 55 },
  pair: { flex: 45, gap: 8 },
  half: { flex: 1 },
  // Out of the layout, so a photo's own size never counts.
  photo: { position: 'absolute', width: '100%', height: '100%', resizeMode: 'cover' },
  words: { paddingHorizontal: theme.space.edge, paddingTop: 24, gap: theme.space.gap },
  fine: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  links: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', maxWidth: '100%', marginVertical: -6 },
  agree: { textAlign: 'center' },
}));
