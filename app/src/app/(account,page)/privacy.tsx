import type { Problem } from '@/api';
import { readPage } from '@/readPage';
import { Group } from '@/ui/Group';
import { Notice } from '@/ui/Notice';
import { Row } from '@/ui/Row';
import { RowShapes } from '@/ui/RowShapes';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { useAiChat } from '@/useAiChat';
import { useAiMaking } from '@/useAiMaking';
import { useReadAgain } from '@/useReadAgain';

/** What they agreed to, and taking back their yes to AI. */
export default function Privacy() {
  const chat = useAiChat();
  const making = useAiMaking();
  useReadAgain(chat.query, making.query);
  const queries = [chat.query, making.query];
  // One that's switched off has nothing to take back, and a pass that ended has its own words on Welcome.
  const wrong = [...new Set(queries.filter(({ data, error }) => !data && error && (error as Problem).code !== 'off' && (error as Problem).status !== 401).map(({ error }) => error!.message))];
  const again = () => queries.forEach(({ refetch }) => refetch());
  const hasSomething = chat.hasAgreed || chat.hasChats || making.hasAgreed;
  return (
    <Screen title="Privacy and AI">
      <Text color="mute">AI chat and Create only send your words and photos to AI companies after you say yes. You can take that yes back here.</Text>
      {chat.problem ? <Notice bad text={chat.problem} /> : chat.done ? <Notice text={chat.done} /> : null}
      {making.problem ? <Notice bad text={making.problem} /> : making.done ? <Notice text={making.done} /> : null}
      {wrong.length ? <Notice bad text={wrong.join(' ')} action={{ title: 'Try again', onPress: again }} /> : null}
      {!hasSomething ? queries.some(({ isLoading }) => isLoading) && <RowShapes count={1} /> : (
        <Group>
          {chat.hasAgreed ? <Row title="Stop AI chat" arrow={false} onPress={() => { if (!chat.busy) chat.askToStop(); }} /> : chat.hasChats && <Row title="Delete all chats" arrow={false} onPress={() => { if (!chat.busy) chat.askToRemoveAll(); }} />}
          {making.hasAgreed ? <Row title="Stop AI in Create" arrow={false} onPress={() => { if (!making.busy) making.askToStop(); }} /> : null}
        </Group>
      )}
      <Group>
        <Row title="Terms" onPress={() => readPage('/terms')} />
        <Row title="Privacy Policy" onPress={() => readPage('/privacy')} />
      </Group>
    </Screen>
  );
}
