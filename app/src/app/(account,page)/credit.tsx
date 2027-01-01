import { useQuery } from '@tanstack/react-query';
import { useRef } from 'react';
import { View, type ScrollViewInstance } from 'react-native';

import { accountQuery, creditIn } from '@/account';
import { credit, day } from '@/say';
import { useShop } from '@/shop';
import { createStyles, theme } from '@/theme';
import { Button } from '@/ui/Button';
import { Group } from '@/ui/Group';
import { Notice } from '@/ui/Notice';
import { Row } from '@/ui/Row';
import { RowShapes } from '@/ui/RowShapes';
import { Screen } from '@/ui/Screen';
import { ShopNotices } from '@/ui/ShopNotices';
import { Text } from '@/ui/Text';
import { useReadAgain } from '@/useReadAgain';

export default function Credit() {
  const styles = useStyles();
  const account = useQuery(accountQuery);
  const { data, error, isFetching, refetch } = account;
  useReadAgain(account);
  const page = useRef<ScrollViewInstance>(null);
  const shop = useShop('credit', page);
  const left = data && creditIn(data);
  const { monthly, monthlyLeft = 0, own = 0, next } = data?.plan ?? {};
  return (
    <Screen ref={page} title="AI credit">
      <ShopNotices shop={shop} />
      {!data && (error && !isFetching ? <Notice bad text={error.message} action={{ title: 'Try again', onPress: () => { refetch(); } }} /> : <RowShapes count={2} />)}
      {data && left === null ? <Text>We can’t show your credit right now.</Text> : null}
      {typeof left === 'number' && (
        <>
          <View accessible style={styles.total}>
            <Text kind="detail" color="mute">You have</Text>
            <Text kind="title">{credit(left)}</Text>
          </View>
          <Group>
            {monthly ? <Row title="From your plan" detail={next ? `New on ${day(next)}` : undefined} right={credit(monthlyLeft)} /> : null}
            <Row title="Your own" detail="Stays until you use it" right={credit(own)} />
          </Group>
          <Text kind="detail" color="mute" style={styles.about}>Credit is for the pictures, videos and sounds Punchy Mango makes for you{monthly ? ', and for going on in chat after your last message of the month. What’s from your plan goes first' : ''}.</Text>
        </>
      )}
      {data && shop.state !== 'off' ? <Packs shop={shop} /> : null}
    </Screen>
  );
}

/** Credit to buy, for Apple's prices. It isn't there while nothing can be bought. */
function Packs({ shop }: { shop: ReturnType<typeof useShop> }) {
  const styles = useStyles();
  return (
    <>
      <View style={styles.more}>
        <Text kind="heading" role="heading">Get more</Text>
        <Text kind="detail" color="mute">You pay once, and credit you buy never runs out.</Text>
      </View>
      {shop.hasNoPrices ? <Notice text="We couldn’t get the prices from Apple." action={{ title: 'Try again', onPress: () => { shop.load(); } }} /> : null}
      {shop.isLoading ? <RowShapes count={3} /> : (
        <Group>
          {shop.credit.map(({ id, cents, price }) => (
            <Row
              key={id}
              title={`${credit(cents)} of credit`}
              right={<Button small raised kind="quiet" title={price} label={`Buy ${credit(cents)} of credit for ${price}`} busy={shop.going === id} disabled={!shop.canPay && shop.going !== id} onPress={() => { shop.buy(id); }} />}
            />
          ))}
        </Group>
      )}
    </>
  );
}

const useStyles = createStyles((c) => ({
  total: { backgroundColor: c.group, borderRadius: theme.radius.big, paddingVertical: 16, paddingHorizontal: 18, gap: 2 },
  about: { paddingHorizontal: 16 },
  more: { gap: 4, marginTop: 10 },
}));
