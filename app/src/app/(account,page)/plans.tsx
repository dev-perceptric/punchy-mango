import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useRef, useState, type ReactNode } from 'react';
import { Linking, Pressable, View, type ScrollViewInstance } from 'react-native';

import { accountQuery } from '@/account';
import { PLAN, Problem, showable } from '@/api';
import { comingWords, planIn, PLANS, productFor, type Every, type Plan, type PlanId } from '@/plans';
import { readPage } from '@/readPage';
import { count, credit, day } from '@/say';
import { APPLE_SUBSCRIPTIONS } from '@/server';
import { notFound, UNREAD, useComing, useShop } from '@/shop';
import { manage, type Bought, type Product } from '@/store';
import { createStyles, theme, useColors } from '@/theme';
import type { Account } from '@/types';
import { Button } from '@/ui/Button';
import { Group } from '@/ui/Group';
import { ICONS } from '@/ui/icons';
import { Notice } from '@/ui/Notice';
import { Row } from '@/ui/Row';
import { RowShapes } from '@/ui/RowShapes';
import { Screen } from '@/ui/Screen';
import { Segmented } from '@/ui/Segmented';
import { ShopNotices } from '@/ui/ShopNotices';
import { Text, useTextSize } from '@/ui/Text';
import { TextLink } from '@/ui/TextLink';
import { useOpen } from '@/useOpen';
import { useReadAgain } from '@/useReadAgain';
import { useWork } from '@/useWork';

const PERIODS = [{ id: 'month', name: 'Monthly' }, { id: 'year', name: 'Yearly' }];
const NO_PAGE = 'Your iPhone couldn’t open that page. Go to Settings, tap your name and then Subscriptions.';
/** What someone without a plan sees first. */
const FIRST: PlanId = 'pro';
const size = (id: string | undefined) => PLANS.findIndex((plan) => plan.id === id);

/** The plans, with Apple's prices. Someone with a plan from the website only sees where to change that one. */
export default function Plans() {
  const styles = useStyles();
  const router = useRouter();
  const open = useOpen();
  const account = useQuery(accountQuery);
  useReadAgain(account);
  const page = useRef<ScrollViewInstance>(null);
  const shop = useShop('plan', page);
  const [pickedEvery, setEvery] = useState<Every | null>(null);
  const [pickedPlan, setPlan] = useState<PlanId | null>(null);
  const { data, error, isFetching } = account;
  const coming = useComing(data);
  const close = () => (router.canGoBack() ? router.back() : router.dismissTo('/'));

  if (shop.state === 'off') return <Screen title="Plans" titleAt="below" onClose={close}><Text>{PLAN}</Text></Screen>;
  if (!data) {
    return (
      <Screen ref={page} title="Plans" titleAt="below" onClose={close}>
        {error && !isFetching ? <Notice bad text={error.message} action={{ title: 'Try again', onPress: () => { account.refetch(); } }} /> : <RowShapes count={3} />}
      </Screen>
    );
  }
  const news = (
    <>
      <ShopNotices shop={shop} />
      {coming ? <Notice text={comingWords(coming)} /> : null}
      {data.twice ? <Notice text={twiceWords(data)} /> : null}
    </>
  );
  if (data.biller === 'stripe') {
    return (
      <Screen ref={page} title="Your plan" titleAt="below" onClose={close} footer={<Bottom shop={shop}><Button title="Buy AI credit" onPress={() => open('/credit')} /></Bottom>}>
        {news}
        <Text>{`You got your ${data.plan?.name ?? ''} plan on our website. That’s also where you change or cancel it.`.replace('  ', ' ')}</Text>
        <Text color="mute">You can buy AI credit here whenever you like.</Text>
      </Screen>
    );
  }

  const { owned } = shop;
  const every = pickedEvery ?? (owned?.product.endsWith('.year') ? 'year' : 'month');
  const mine = size(data.plan?.id);
  const hasPlan = Boolean(data.plan) && data.plan!.id !== 'free';
  const canChange = shop.planAt !== 'elsewhere' && shop.planAt !== 'unread';
  // Apple can leave one out.
  const offers = PLANS.flatMap((plan) => { const product = shop.plans.get(productFor(plan.id, every)); return product ? [{ plan, product }] : []; });
  const offerOf = (id: string | null | undefined) => offers.find(({ plan }) => plan.id === id);
  const picked = offerOf(pickedPlan) ?? offerOf(data.plan?.id) ?? offerOf(FIRST) ?? offers[0];
  const isTheirs = picked?.plan.id === data.plan?.id && (!owned || owned.product === picked?.product.id);
  // Below the plans, or right below the words that send them there.
  const atApple = data.biller === 'apple' ? <AtApple owned={coming ? null : owned} /> : null;
  const isComing = Boolean(picked) && coming?.plan === picked?.plan;

  return (
    <Screen
      ref={page}
      title={!picked || isComing || (!canChange && !isTheirs) ? 'Plans' : isTheirs ? `You’re on ${picked.plan.name}` : size(picked.plan.id) > mine ? `Do more with ${picked.plan.name}` : `Change to ${picked.plan.name}`}
      titleAt="below"
      onClose={close}
      footer={(
        <Bottom shop={shop} every={picked && canChange && !isTheirs && !isComing ? picked.product.every : undefined}>
          {!picked ? null : isTheirs || isComing ? <Text kind="strong" style={styles.said}>{isTheirs ? 'This is your plan.' : 'This one is paid, and starts later.'}</Text> : canChange ? (
            <Button
              title={`${hasPlan ? 'Change to' : 'Get'} ${picked.plan.name} for ${priceWords(picked.product)}`}
              busy={shop.going === picked.product.id}
              disabled={(!shop.canPay || shop.planAt === 'asking') && shop.going !== picked.product.id}
              onPress={() => { shop.buy(picked.product.id); }}
            />
          ) : null}
        </Bottom>
      )}>
      {news}
      {shop.planAt === 'elsewhere' ? <><Notice text={notFound(data.plan?.name)} />{atApple}</> : null}
      {shop.planAt === 'unread' ? <Notice text={UNREAD} action={{ title: 'Try again', onPress: shop.readPlan }} /> : null}
      <Segmented label="How often you pay" options={PERIODS} picked={every} onPick={(id) => setEvery(id as Every)} />
      {shop.hasNoPrices ? <Notice text="We couldn’t get the prices from Apple." action={{ title: 'Try again', onPress: () => { shop.load(); } }} /> : null}
      {shop.isLoading ? <RowShapes count={3} /> : null}
      {picked ? (
        <>
          <View role="radiogroup" accessibilityLabel="Plans" style={styles.options}>
            {offers.map(({ plan, product }) => <PlanOption key={plan.id} plan={plan} product={product} isPicked={plan === picked.plan} onPick={() => setPlan(plan.id)} />)}
          </View>
          <Included plan={picked.plan} />
        </>
      ) : null}
      {shop.planAt === 'elsewhere' ? null : atApple}
      <Text kind="detail" color="mute">Your Apple Account is charged when you confirm. A plan renews by itself until you cancel. You can cancel any time in your iPhone’s settings, under Subscriptions, at least a day before it renews.</Text>
    </Screen>
  );
}

const priceWords = ({ price, every }: Product) => (every ? `${price} ${every}` : price);

/** Stays at the bottom: the one button, what it means, and what Apple wants near it. `every` is how often the plan on the button is paid. */
function Bottom({ shop, every, children }: { shop: ReturnType<typeof useShop>; every?: string | null; children: ReactNode }) {
  const styles = useStyles();
  return (
    <View style={styles.bottom}>
      {children}
      {every ? <Text kind="detail" color="mute" style={styles.middle}>{`Renews ${every.replace(/^a /, 'each ')} until you cancel at Apple`}</Text> : null}
      <View style={styles.links}>
        <TextLink small title={shop.isRestoring ? 'Restoring…' : 'Restore'} label="Restore Purchases" disabled={shop.state === 'busy'} onPress={shop.restore} />
        <TextLink small role="link" title="Terms" onPress={() => readPage('/terms')} />
        <TextLink small role="link" title="Privacy" label="Privacy Policy" onPress={() => readPage('/privacy')} />
        <TextLink small role="link" title="Refunds" onPress={() => readPage('/refunds')} />
      </View>
    </View>
  );
}

/** One of the plans, to pick. The price has the period that's picked above them. */
function PlanOption({ plan: { id, name, adAccounts, messages }, product, isPicked, onPick }: { plan: Plan; product: Product; isPicked: boolean; onPick: () => void }) {
  const styles = useStyles();
  const c = useColors();
  const { large, grow } = useTextSize();
  const about = `${adAccounts} accounts, ${count(messages)} messages`;
  const mark = { width: grow(24), height: grow(24), borderRadius: grow(12) };
  return (
    <Pressable testID={`plan-${id}`} role="radio" accessibilityLabel={`${name}, ${about}, ${priceWords(product)}`} accessibilityState={{ checked: isPicked }} onPress={onPick} style={[styles.option, isPicked && styles.picked]}>
      <View style={[styles.mark, mark, isPicked && styles.marked, large && styles.first]}>{isPicked && <SymbolView name={ICONS.check} size={grow(13)} weight="bold" tintColor={c.paper} />}</View>
      <View style={[styles.words, large && styles.stacked]}>
        <View style={!large && styles.name}>
          <Text kind="strong">{name}</Text>
          <Text kind="detail" color="mute">{about}</Text>
        </View>
        {/* Past this size a long price would break in the middle. The button has it in full size. */}
        <Text kind="strong" maxFontSizeMultiplier={2}>{product.price}</Text>
      </View>
    </Pressable>
  );
}

function Included({ plan }: { plan: Plan }) {
  const styles = useStyles();
  const c = useColors();
  const { large, grow } = useTextSize();
  const lines = [`${credit(plan.credit).replace('.00', '')} of AI credit each month`, `${count(plan.messages)} chat messages each month`, 'Unlimited tasks', 'All ad platforms'];
  return (
    <View style={styles.lines}>
      {lines.map((line) => <View key={line} style={styles.line}><View style={large && styles.first}><SymbolView name={ICONS.check} size={grow(16)} weight="semibold" tintColor={c.ink} /></View><Text style={styles.name}>{line}</Text></View>)}
    </View>
  );
}

/** When a plan from Apple goes on or ends, and the way to Apple's own page for it. */
function AtApple({ owned }: { owned: Bought | null }) {
  const { busy, problem, run } = useWork();
  const words = owned && whenWords(owned);
  const open = () => run(async () => {
    try {
      await manage();
    } catch {
      await Linking.openURL(APPLE_SUBSCRIPTIONS).catch(() => { throw new Problem(NO_PAGE, 0); });
    }
  });
  return (
    <>
      {problem ? <Notice bad text={problem} /> : null}
      <Group><Row title="Change or cancel at Apple" detail={words ?? undefined} onPress={() => { if (!busy) open(); }} /></Group>
    </>
  );
}

function whenWords({ until, renews, next }: Bought) {
  if (!until || renews === null) return null;
  if (!renews) return `Cancelled. You keep it until ${day(until)}.`;
  const plan = next && planIn(next);
  return plan ? `Changes to ${plan.name} on ${day(until)}.` : `Renews on ${day(until)}.`;
}

/** The server's words can have a web address in them, which Apple doesn't allow here. */
const twiceWords = ({ twice, plan }: Account) => showable(twice) ?? `You’re paying for two plans, and only ${plan?.name ?? 'one'} counts. To stop paying twice, cancel the one you got on our website.`;

const useStyles = createStyles((c) => ({
  bottom: { gap: 6 },
  middle: { textAlign: 'center' },
  // With the room of the button it stands in for.
  said: { paddingVertical: 13, textAlign: 'center' },
  links: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 18 },
  options: { gap: 10 },
  // The line gets thicker inside, so nothing moves when another one is picked.
  option: { minHeight: 70, flexDirection: 'row', alignItems: 'center', gap: 13, borderRadius: theme.radius.big, borderWidth: 1, borderColor: c.line, paddingVertical: 13, paddingHorizontal: 16 },
  picked: { borderWidth: 2, borderColor: c.ink, paddingVertical: 12, paddingHorizontal: 15 },
  mark: { borderWidth: 2, borderColor: c.faint, alignItems: 'center', justifyContent: 'center' },
  marked: { borderColor: c.ink, backgroundColor: c.ink },
  words: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  stacked: { flexDirection: 'column', alignItems: 'stretch', gap: 6 },
  name: { flex: 1 },
  // Next to the first of several lines.
  first: { alignSelf: 'flex-start', marginTop: 6 },
  lines: { paddingHorizontal: 6, paddingVertical: 4, gap: 11 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 12 },
}));
