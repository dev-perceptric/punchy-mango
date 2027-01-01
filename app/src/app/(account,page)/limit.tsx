import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { AccessibilityInfo, Alert } from 'react-native';

import { adsQuery, currenciesIn, useAds } from '@/ads';
import { api, inTime, Problem, samePerson } from '@/api';
import { amountIn, MOST, perDay, raises, severalOf } from '@/limit';
import { listed } from '@/say';
import type { Ads, NewLimit } from '@/types';
import { Button } from '@/ui/Button';
import { Field } from '@/ui/Field';
import { Notice } from '@/ui/Notice';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { useWork } from '@/useWork';

const NOT_CLEAR = 'Type an amount, such as 50 or 50.25.';
// The server's words.
const OUTSIDE = 'Pick a limit from 0 to 100,000.';
// Without an answer by then, saving asks.
const READ_MS = 8_000;

function inEach(amount: number, ads: Ads | undefined, isNamed = false) {
  // No ad account means no currency either, so an amount by itself would leave people guessing.
  if (ads?.adAccounts?.length === 0) return `${amount.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 })} a day in each ad account you connect, in that ad account’s own currency`;
  const currencies = ads ? currenciesIn(ads) : [];
  const several = severalOf(currencies);
  return `${perDay(amount, currencies)} a day in each ad account${several.length ? `, in its own currency${isNamed ? ` (${listed(several)})` : ''}` : ''}`;
}

/** The most each ad account can be set to spend in a day. The AI can't change it, here or anywhere. */
export default function Limit() {
  const client = useQueryClient();
  const { data, error, isFetching, refetch } = useAds();
  const { busy, problem, run } = useWork();
  // Null is what the server says.
  const [typed, setTyped] = useState<string | null>(null);
  const [isSaved, setSaved] = useState(false);

  const limit = data?.dailyLimit;
  const value = typed ?? (limit === undefined ? '' : String(limit));

  // An older answer that's still on its way doesn't count any more.
  const readNow = async () => {
    await client.cancelQueries(adsQuery);
    return client.fetchQuery({ ...adsQuery, staleTime: 0 });
  };
  const write = async (dailyLimit: number | undefined) => {
    await client.cancelQueries(adsQuery);
    client.setQueryData(adsQuery.queryKey, (was) => was && { ...was, dailyLimit });
  };
  const sayIsSaved = (dailyLimit: number) => {
    setTyped(null);
    setSaved(true);
    AccessibilityInfo.announceForAccessibility(`Saved. It’s ${inEach(dailyLimit, client.getQueryData(adsQuery.queryKey))}.`);
  };

  const send = async (amount: number) => {
    const isSame = samePerson();
    try {
      const { dailyLimit } = await api.post<NewLimit>('/api/ads/limit', { amount });
      if (!isSame()) return;
      await write(dailyLimit);
      if (isSame()) sayIsSaved(dailyLimit);
    } catch (wrong) {
      if (!isSame()) return;
      // Without a clear no, it may have arrived. So nobody knows the limit until it's read again, here or in Account.
      const { status } = wrong as Problem;
      const isLost = !status || status >= 500;
      if (isLost) await write(undefined);
      const now = await readNow().catch(() => null);
      if (!isSame()) return;
      if (!isLost || now?.dailyLimit !== Math.round(amount * 100) / 100) throw wrong;
      sayIsSaved(now.dailyLimit);
    }
  };
  const save = () => {
    if (busy) return;
    setSaved(false);
    const amount = amountIn(value);
    if (amount === null || amount < 0 || amount > MOST) return void run(async () => { throw new Problem(amount === null ? NOT_CLEAR : OUTSIDE, 0); });
    const isSame = samePerson();
    // What they see and say yes to stays in the field, also when the limit turns out to be another one.
    setTyped(value);
    run(async () => {
      // It may have been changed somewhere else since this page opened.
      const now = await inTime(readNow(), READ_MS).catch(() => null);
      if (!isSame()) return;
      if (!raises(amount, now?.dailyLimit)) return send(amount);
      Alert.alert(`Let Punchy Mango set up to ${inEach(amount, now ?? data)}?`, undefined, [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes, raise it', onPress: () => { if (isSame()) run(() => send(amount)); } },
      ]);
    });
  };

  return (
    <Screen title="Daily limit">
      <Text color="mute">The most each ad account can be set to spend in a day. Only you can change it.</Text>
      {!data && error && !isFetching ? <Notice bad text={error.message} action={{ title: 'Try again', onPress: () => { refetch(); } }} /> : null}
      {data && limit === undefined && !isFetching ? <Notice text="We’re not sure what your limit is now." action={{ title: 'Try again', onPress: () => { refetch(); } }} /> : null}
      {limit !== undefined && <Text color={isSaved ? 'ok' : 'ink'}>{`${isSaved ? 'Saved. ' : ''}It’s ${inEach(limit, data, true)}.`}</Text>}
      <Field
        label="Daily limit"
        value={value}
        onChangeText={(next) => { setTyped(next); setSaved(false); }}
        problem={problem}
        keyboardType="decimal-pad"
        editable={!busy}
      />
      <Button title="Save" busy={busy} disabled={!data && !error} onPress={save} />
    </Screen>
  );
}
