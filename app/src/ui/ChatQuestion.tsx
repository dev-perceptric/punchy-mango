import type { Question } from '../chat';
import { AgreeSheet } from './AgreeSheet';
import { Button } from './Button';
import { Sheet } from './Sheet';
import { Text } from './Text';
import { useToCredit, useToPlans } from '../useWays';

// The privacy page says the same. Change them together.
const AGREE = 'To answer you, Punchy Mango sends your messages and the ad results it needs to Anthropic, the company behind Claude. They’re used to answer you.';

type Props = {
  question: Question;
  /** Saves the yes on the server first, and sends the message after that. */
  onAgree: () => Promise<void>;
  onPay: () => void;
  onNotNow: () => void;
};

/** What has to be answered before a message goes. Without a yes nothing is sent, and the message stays in the field. */
export function ChatQuestion({ question: { kind, words }, onAgree, onPay, onNotNow }: Props) {
  const ways = { out: useToPlans(), short: useToCredit('Get credit') };
  if (kind === 'agree') return <AgreeSheet text={AGREE} onAgree={onAgree} onNotNow={onNotNow} />;
  const way = kind === 'pay' ? { title: 'Go on', onPress: onPay } : ways[kind];
  const answers = way ? (
    <>
      {/* Another page comes without the sheet over it. */}
      <Button title={way.title} onPress={() => { if (kind !== 'pay') onNotNow(); way.onPress(); }} />
      <Button kind="quiet" title="Not now" onPress={onNotNow} />
    </>
  ) : <Button title="OK" onPress={onNotNow} />;
  return <Sheet title="You’re out of messages" onClose={onNotNow} footer={answers}><Text>{words}</Text></Sheet>;
}
