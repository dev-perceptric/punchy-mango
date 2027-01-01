import { UNSENT, WAITING, type useShop } from '../shop';
import { EmailUs } from './EmailUs';
import { Notice } from './Notice';
import { Text } from './Text';

/** What came of buying, and what's still on its way. */
export function ShopNotices({ shop: { state, isUnsent, stuck, isSendingAgain, isWaiting, words, sendAgain } }: { shop: ReturnType<typeof useShop> }) {
  const line = stuck ? `Apple’s number for the purchase: ${stuck.ids.join(', ')}` : '';
  return (
    <>
      {isUnsent ? <Notice text={UNSENT} action={isSendingAgain || state === 'off' ? undefined : { title: 'Try now', onPress: sendAgain }} /> : null}
      {stuck ? (
        <>
          <Text>Still not there? Write to us, and we’ll look into it. Please add this line to your email.</Text>
          <Text selectable>{line}</Text>
          <EmailUs quiet subject="I paid Apple, but it isn’t in my account" body={`My account: ${stuck.email}\n${line}`} />
        </>
      ) : null}
      {isWaiting ? <Notice text={WAITING} /> : null}
      {words ? <Notice bad={words.isBad} text={words.text} /> : null}
    </>
  );
}
