// Picks when the next day's posts go live: 3, 4 or 5 of them, spread over morning, afternoon and evening in New York.
//   node blog/make/times.mjs 2026-12-30     prints one time a line, to put after `live: ` in each post
// Every part of the day gets one or two posts, never less than 45 minutes apart.
const day = process.argv[2]; if (!/^\d{4}-\d\d-\d\d$/.test(day ?? '')) throw new Error('Say which day, like 2026-12-30');
const PARTS = [6, 14, 22]; // Each part runs for 8 hours, so the evening one ends at 6 the next morning.
const utc = (hour) => { // That hour on that day in New York, summer time included.
  const guess = Date.parse(`${day}T00:00:00Z`) + hour * 3600e3; const there = new Date(guess).toLocaleString('sv', { timeZone: 'America/New_York' });
  return guess + (guess - Date.parse(`${there.replace(' ', 'T')}Z`));
};
const count = 3 + Math.floor(Math.random() * 3); const spare = Math.floor(Math.random() * 3);
const each = PARTS.map((_, i) => (count === 3 ? 1 : count === 4 ? (i === spare ? 2 : 1) : i === spare ? 1 : 2));
let times;
do times = PARTS.flatMap((start, i) => Array.from({ length: each[i] }, () => utc(start) + Math.floor(Math.random() * 480) * 60e3)).sort((a, b) => a - b);
while (times.some((t, i) => i && t - times[i - 1] < 45 * 60e3));
for (const t of times) console.log(new Date(t).toISOString().replace('.000', ''));
