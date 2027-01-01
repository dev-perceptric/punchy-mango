import { View } from 'react-native';

import { readPage } from '../readPage';
import { useWork } from '../useWork';
import { Button } from './Button';
import { Notice } from './Notice';
import { Sheet } from './Sheet';
import { Text } from './Text';
import { TextLink } from './TextLink';

type Props = {
  /** What is sent, and to whom. */
  text: string;
  /** Saves the yes on the server first, and sends what it's for after that. */
  onAgree: () => Promise<void>;
  onNotNow: () => void;
};

/** Asks for a yes before anything of theirs goes to another company's AI. Without it nothing is sent. */
export function AgreeSheet({ text, onAgree, onNotNow }: Props) {
  const { busy, problem, run } = useWork();
  const answers = (
    <>
      {problem ? <Notice bad text={problem} /> : null}
      <Button title="I agree" busy={busy} onPress={() => run(onAgree)} />
      <Button kind="quiet" title="Not now" disabled={busy} onPress={onNotNow} />
    </>
  );
  return (
    <Sheet title="Before you start" onClose={onNotNow} footer={answers}>
      <Text>{text}</Text>
      <View style={{ alignItems: 'flex-start' }}>
        <TextLink role="link" title="Privacy Policy" onPress={() => readPage('/privacy')} />
      </View>
    </Sheet>
  );
}
