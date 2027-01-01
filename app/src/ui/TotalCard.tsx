import { useState } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { count, money } from '../say';
import { createStyles, theme, useColors } from '../theme';
import type { Numbers } from '../types';
import { Text, useTextSize } from './Text';

type Total = Numbers['totals'][0];
type Daily = NonNullable<Total['daily']>;

/** What was spent in one currency, and what came of it. With a line of the days when the server knows each of them. */
export function TotalCard({ days, total: { currency, spend, results, daily }, now }: { days: number; total: Total; now: number }) {
  const styles = useStyles();
  const shown = count(results);
  const hasResults = results > 0 && shown !== '0';
  const each = money(Math.round((spend / results) * 100) / 100, currency);
  const unit = shown === '1' ? 'result' : 'results';
  // The server's days are those of UTC, which can be at tomorrow already. Nothing was spent then yet, so it would look like a fall.
  const today = dateOn(now);
  const here = daily?.length === days ? daily.filter(({ date }) => date <= today) : [];
  const line = here.length > 1 && here.some((one) => one.spend > 0) ? here : undefined;
  const most = line?.reduce((a, b) => (b.spend > a.spend ? b : a));
  const read = [
    `Spent in ${days} days: ${money(spend, currency)}`,
    most && `Most on ${dayOf(most.date, 'long')}: ${money(most.spend, currency)}`,
    hasResults ? `${shown} ${unit}, ${each} each` : 'No results yet',
  ].filter(Boolean).join('. ');
  return (
    <View accessible accessibilityLabel={`${read}.`} style={styles.card}>
      <Text kind="detail" color="mute">{`Spent in ${days} days`}</Text>
      <Text kind="title">{money(spend, currency)}</Text>
      {line && <Days daily={line} today={today} />}
      <View style={styles.numbers}>
        {hasResults
          ? <><Text color="mute"><Text kind="strong">{shown}</Text>{` ${unit}`}</Text><Text color="mute"><Text kind="strong">{each}</Text>{' each'}</Text></>
          : <Text color="mute">No results yet</Text>}
      </View>
    </View>
  );
}

const HEIGHT = 70;
// Half the line's width, so it isn't cut off at the top and the bottom.
const ROOM = 1.5;

/** A line that starts at nothing, so twice as high is twice as much. It says so when the last day is today, which isn't over yet. */
function Days({ daily, today }: { daily: Daily; today: string }) {
  const styles = useStyles();
  const c = useColors();
  const [width, setWidth] = useState(0);
  const { large } = useTextSize();
  const first = dayOf(daily[0]!.date, 'short');
  const end = daily.at(-1)!.date;
  const last = `${dayOf(end, 'short')}${end === today ? ' so far' : ''}`;
  const most = Math.max(...daily.map(({ spend }) => spend));
  const points = daily.map(({ spend }, i) => `${(i / (daily.length - 1)) * width} ${ROOM + (1 - spend / most) * (HEIGHT - 2 * ROOM)}`);
  const line = `M${points.join('L')}`;
  return (
    <View testID="days" style={styles.days}>
      <View style={styles.plot} onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}>
        {width > 0 && most > 0 && (
          <Svg width={width} height={HEIGHT}>
            <Path d={`${line}L${width} ${HEIGHT}L0 ${HEIGHT}Z`} fill={c.chartSoft} />
            <Path testID="days-line" d={line} fill="none" stroke={c.chart} strokeWidth={2 * ROOM} strokeLinejoin="round" />
          </Svg>
        )}
      </View>
      <View style={styles.ends}>
        {/* Below each other they'd say nothing about the two ends. */}
        {large ? <Text kind="detail" color="mute">{`${first} to ${last}`}</Text> : <><Text kind="detail" color="mute">{first}</Text><Text kind="detail" color="mute">{last}</Text></>}
      </View>
    </View>
  );
}

// Today on this phone, written as the server does.
const dateOn = (now: number) => { const day = new Date(now); return [day.getFullYear(), day.getMonth() + 1, day.getDate()].map((part) => String(part).padStart(2, '0')).join('-'); };
// A date without a time, so the phone's time zone must not move it to the day before.
const dayOf = (date: string, month: 'short' | 'long') => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { month, day: 'numeric', timeZone: 'UTC' });

/** Its grey shape, while it loads. */
export function TotalShape() {
  const styles = useStyles();
  return (
    <View accessible accessibilityLabel="Loading" accessibilityState={{ busy: true }} style={[styles.card, styles.shape]}>
      <View style={[styles.bar, styles.short]} />
      <View style={[styles.bar, styles.big]} />
      <View style={[styles.bar, styles.short]} />
    </View>
  );
}

const useStyles = createStyles((c) => ({
  card: { backgroundColor: c.group, borderRadius: theme.radius.big, paddingVertical: 16, paddingHorizontal: 18, gap: 2 },
  days: { gap: 4, paddingTop: 10, paddingBottom: 8 },
  plot: { height: HEIGHT },
  ends: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 12 },
  numbers: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 22 },
  shape: { gap: 14 },
  bar: { height: 12, borderRadius: 6, backgroundColor: c.line },
  short: { width: '40%' },
  big: { width: '60%', height: 28 },
}));
