// Notifications to phones with the iPhone app, through Expo. Logs never hold a phone's address, as anyone who has it could write to it.
const SEND = 'https://exp.host/--/api/v2/push/send';
const RECEIPTS = 'https://exp.host/--/api/v2/push/getReceipts';
const MOST_MESSAGES = 100;
const MOST_RECEIPTS = 1000;
const WAIT_MS = 10_000;
const HOUR_MS = 60 * 60_000;
// Whether Apple took a notification is known a little later, and Expo forgets it after a day.
const READY_MS = 15 * 60_000;
const FORGOTTEN_MS = 24 * HOUR_MS;
const NIGHT_FROM = 21;
const NIGHT_UNTIL = 8;

// Whether this is an address Expo gives to a phone.
export const isPhone = (value) => typeof value === 'string' && /^Expo(?:nent)?PushToken\[[^[\]\s]{1,200}\]$/.test(value);
// What a phone is told when another AI app suggested changes. What the changes are stays out of it.
export const waitingWords = (n) => ({ title: 'Waiting for your yes', body: n === 1 ? '1 change is ready for you to check.' : `${n} changes are ready for you to check.`, open: 'today' });

const groups = (list, size) => Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, (i + 1) * size));
// Expo's messages can hold a phone's address, so only its one-word codes are passed on.
const codeOf = (value) => (typeof value === 'string' && /^[A-Za-z_]{1,60}$/.test(value) ? value : 'no reason given');
const failed = (what) => (error) => { console.error(`${what} failed:`, error.why ?? error.name); };
// Without a time zone we know, it counts as day.
const isNight = (zone, at) => {
  if (!zone) return false;
  try { const hour = Number(new Intl.DateTimeFormat('en-US', { hour: 'numeric', hourCycle: 'h23', timeZone: zone }).format(at)); return hour >= NIGHT_FROM || hour < NIGHT_UNTIL; } catch { return false; }
};

export const createPush = ({ store, fetchImpl = fetch, token, now = Date.now }) => {
  const ask = async (url, body) => {
    const res = await fetchImpl(url, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body), signal: AbortSignal.timeout(WAIT_MS) });
    const said = await res.json().catch(() => null);
    if (!res.ok || !said?.data) throw Object.assign(new Error('Expo said no'), { why: `${res.status} ${codeOf(said?.errors?.[0]?.code)}` });
    return said.data;
  };
  // Whether Expo took it for at least one phone. With no phones there's nobody left to tell, so that counts too.
  const send = async (account, { title, body, open }) => {
    const devices = store.devices(account); let taken = !devices.length;
    for (const group of groups(devices, MOST_MESSAGES)) {
      // The answers are in the order of the messages.
      const tickets = await ask(SEND, group.map(({ token: to, zone }) => ({ to, title, body, ...(isNight(zone, now()) ? {} : { sound: 'default' }), data: { open } })));
      group.forEach(({ token: to, addedAt }, i) => {
        const ticket = tickets[i];
        if (ticket?.status === 'ok') taken = true;
        if (ticket?.status === 'ok' && typeof ticket.id === 'string') store.setTicket(to, ticket.id, addedAt);
        else if (ticket?.details?.error === 'DeviceNotRegistered') store.dropDevice(to, addedAt);
        else console.error('A notification wasn’t taken:', codeOf(ticket?.details?.error));
      });
    }
    return taken;
  };
  const readReceipts = async () => {
    const all = store.tickets();
    for (const { ticket } of all.filter((d) => d.at <= now() - FORGOTTEN_MS)) store.endTicket(ticket);
    for (const group of groups(all.filter((d) => d.at <= now() - READY_MS && d.at > now() - FORGOTTEN_MS), MOST_RECEIPTS)) {
      const receipts = await ask(RECEIPTS, { ids: group.map((d) => d.ticket) });
      for (const { token: to, ticket, addedAt } of group) {
        // One that isn't there yet is asked for again next time.
        const receipt = receipts[ticket]; if (!receipt) continue;
        if (receipt.details?.error === 'DeviceNotRegistered') { store.dropDevice(to, addedAt); continue; }
        if (receipt.status !== 'ok') console.error('A notification wasn’t delivered:', codeOf(receipt.details?.error));
        store.endTicket(ticket);
      }
    }
  };
  // Neither ever fails for whoever calls it. `tell` says whether it was told.
  return {
    tell: (account, words) => send(account, words).catch((error) => { failed('Sending a notification')(error); return false; }),
    receipts: () => readReceipts().catch(failed('Reading notification receipts')),
  };
};
