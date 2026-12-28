// Adds an account, puts one on a plan, or adds credit. Run: node server/account.mjs "Maya" 10 --plan pro --months 1
import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { PLANS } from './plans.mjs';
import { openStore } from './store.mjs';

const stop = () => { console.error(`Use: node server/account.mjs "Name" <dollars of credit> [--plan ${Object.keys(PLANS).join('|')}] [--months 1] [--extra <more ad accounts>]`); process.exit(1); };
const whole = (value, least) => { const n = Number(value); return Number.isInteger(n) && n >= least ? n : stop(); };
let given; try { given = parseArgs({ allowPositionals: true, options: { plan: { type: 'string' }, months: { type: 'string', default: '1' }, extra: { type: 'string' } } }); } catch { stop(); }
const { values, positionals: [name, dollars = '0'] } = given;
const cents = whole(Math.round(Number(dollars) * 100), 0); const months = whole(values.months, 1); const extra = values.extra === undefined ? undefined : whole(values.extra, 0);
if (!name || (values.plan !== undefined && !Object.hasOwn(PLANS, values.plan)) || (extra !== undefined && !values.plan)) stop();
const data = process.env.DATA_DIR ?? join(import.meta.dirname, '..', 'data');
mkdirSync(data, { recursive: true });
const store = openStore(join(data, 'punchy.db'));
const known = store.accountNamed(name);
const made = known ? null : store.addAccount(name, cents);
const id = known?.id ?? made.id;
if (known && cents) store.topUp(id, randomUUID(), cents);
if (values.plan) store.setPlan(id, values.plan, { months, extra });
const plan = store.planOf(id);
if (made) console.log(`Access key for ${name}, shown only once: ${made.key}`);
console.log(`${name} is on ${plan.name}${plan.until ? ` until ${new Date(plan.until).toISOString().slice(0, 10)}` : ''}, with ${plan.adAccounts} ad account${plan.adAccounts === 1 ? '' : 's'} and $${((plan.own + plan.monthlyLeft) / 100).toFixed(2)} of credit.`);
store.close();
