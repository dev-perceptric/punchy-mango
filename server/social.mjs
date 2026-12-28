// Connects an account and publishes a post from the terminal. Needs ZERNIO_API_KEY in .env.
//   npm run social -- connect instagram
//   npm run social -- check <connection id>
//   npm run social -- accounts
//   npm run social -- post <account id> <picture link> "the words" [--yes]
import { createZernio } from './zernio.mjs';

const { ZERNIO_API_KEY } = process.env;
const args = process.argv.slice(2); const yes = args.includes('--yes');
const [what, ...rest] = args.filter((a) => a !== '--yes');
const stop = (words) => { console.error(words); process.exit(1); };
if (!ZERNIO_API_KEY) stop('Put ZERNIO_API_KEY in .env first. Get one at https://zernio.com/dashboard/api-keys');
const zernio = createZernio(ZERNIO_API_KEY);
const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });

const showConnection = (c) => {
  console.log(`${c.platform}: ${c.status}`);
  if (c.authUrl) console.log(`Open this and approve:\n${c.authUrl}\nThen: npm run social -- check ${c.id}`);
  if (c.error) console.log(c.error.message);
  for (const o of c.options ?? []) console.log(`choice ${o.id}: ${o.name}`);
  for (const id of c.accountIds) console.log(`account ${id}`);
};

try {
  if (what === 'connect') { const profiles = await zernio.profiles(); showConnection(await zernio.connect(rest[0] ?? 'instagram', (profiles.find((p) => p.isDefault) ?? profiles[0]).id)); }
  else if (what === 'check') showConnection(await zernio.connection(rest[0]));
  else if (what === 'accounts') { for (const a of await zernio.accounts()) console.log(`${a.id}  ${a.platform}  ${a.username}  ${a.status}`); }
  else if (what === 'post') {
    const [accountId, image, words] = rest;
    const account = (await zernio.accounts()).find((a) => a.id === accountId) ?? stop('No connected account has that id. See: npm run social -- accounts');
    if (!image || !words) stop('Give a picture link and the words.');
    console.log(`To ${account.platform} @${account.username}\n${image}\n\n${words}\n`);
    if (!yes) stop('Nothing was sent. Add --yes to publish it.');
    let post = await zernio.publish({ platform: account.platform, accountId, image, words });
    for (let i = 0; i < 20 && ['pending', 'processing', 'uploading'].includes(post.platforms?.[0]?.status); i++) { await wait(3000); post = await zernio.post(post.id); }
    const at = post.platforms?.[0];
    console.log(`${at?.status ?? post.status} ${at?.platformPostUrl ?? at?.error?.message ?? ''}\npost ${post.id}`);
    if (at?.status !== 'published') process.exitCode = 1;
  } else stop('Say what to do: connect, check, accounts or post.');
} catch (error) { stop(error.name === 'Error' || error.code ? `${error.code}: ${error.message}` : 'Something broke.'); }
