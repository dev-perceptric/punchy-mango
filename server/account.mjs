// Adds an account, or credit to one that's there. Run: node server/account.mjs "Maya" 10
import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { openStore } from './store.mjs';

const [name, dollars = '0'] = process.argv.slice(2);
const cents = Math.round(Number(dollars) * 100);
if (!name || !Number.isInteger(cents) || cents < 0) { console.error('Use: node server/account.mjs "Name" <dollars of credit>'); process.exit(1); }
const data = process.env.DATA_DIR ?? join(import.meta.dirname, '..', 'data');
mkdirSync(data, { recursive: true });
const store = openStore(join(data, 'punchy.db'));
const known = store.accountNamed(name);
if (known) { if (cents) store.topUp(known.id, randomUUID(), cents); console.log(`${name} now has $${(store.balance(known.id) / 100).toFixed(2)}.`); }
else console.log(`Access key for ${name}, shown only once: ${store.addAccount(name, cents).key}`);
store.close();
