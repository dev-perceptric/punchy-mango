# Punchy Mango

The AI agent that runs your paid ads. This repo has the homepage, sign-up, payments, the studio, the ads page and the server behind them.

## Run it

You need Node 22.13 or newer and a [fal](https://fal.ai/dashboard/keys) key. There is nothing to install.

```bash
FAL_KEY=your-key npm start
```

- Homepage: http://localhost:8787
- Studio: http://localhost:8787/studio
- Ad accounts: http://localhost:8787/ads
- Your account: http://localhost:8787/account
- Terms, privacy and refunds: `/terms`, `/privacy`, `/refunds`
- Blog: `/blog`. Posts are in `blog/posts`, tool facts and prices in `blog/tools.mjs`. Run `npm run blog` after a change and commit the pages it writes. A post with a `live` time stays hidden until then. `blog/make` picks the times and makes the pictures
- Product docs: `docs`, a Mintlify site. Run `npx mint dev` in that folder to see it. When a price, plan or limit changes, change it there too
- Connection for ChatGPT, Claude or Cursor: `http://localhost:8787/mcp`

Sign in with any email address. On your own computer the code shows up in the terminal.

You can also make an account by hand, with some credit. It prints an access key once, which works on `/mcp` as a Bearer token:

```bash
npm run account -- "Sunny" 10
```

This gives Sunny a month of Pro for free, with two more ad accounts:

```bash
npm run account -- "Sunny" 0 --plan pro --months 1 --extra 2
```

## Settings

| Name | Usual value | What it does |
| --- | --- | --- |
| `FAL_KEY` | none | Switches on the studio and pays for everything that gets made |
| `ZERNIO_API_KEY` | none | Switches on the ad accounts |
| `CLARITIA_API_KEY` | none | Opens sign-up: sends the codes through Claritia |
| `CLARITIA_WEBHOOK_SECRET` | none | Checks Claritia's reports at `/claritia` about emails that bounced |
| `MAIL_PASSWORD` | none | The password of a mailbox that sends the codes when there's no Claritia key |
| `MAIL_USER`, `MAIL_HOST` | `login@punchymango.com`, `smtp.purelymail.com` | That mailbox and its server |
| `STRIPE_SECRET_KEY` | none | Switches on payments |
| `PORT`, `HOST` | `8787` | Where it listens |
| `PUBLIC_URL` | the local address | Used in links given to AI apps |
| `DATA_DIR` | `data/` | Accounts, credit and finished files |
| `MARKUP` | `1.5` | What people pay, times fal's price |
| `DAILY_LIMIT_USD` | `50` | The most fal can be asked to spend in a day, over all accounts |

Settings can go in a `.env` file, which git ignores.

## Ad accounts

Put a [Zernio](https://zernio.com/dashboard/api-keys) key in `.env` as `ZERNIO_API_KEY` and open `/ads`. It connects Meta, Google, TikTok, LinkedIn, Pinterest, Snapchat, Reddit, Microsoft, Amazon and Apple. People sign in on each platform's own page.

Three rules hold in `server/ads.mjs`, and `server/ads.test.mjs` checks them:

- People only reach their own ad accounts. Each one gets their own Zernio profile, and every campaign, ad set and ad is looked up before it's touched.
- Nothing is sent before a yes, on `/ads` or in the AI app. New campaigns are made paused.
- Nothing is sent that would take an ad account past its daily limit, $50 at first. Only the person can change it, and only on `/ads`.

What each platform allows differs. Changing the link or words works on Meta, TikTok, LinkedIn and Google, but not on Pinterest or Snapchat. The reason is shown when something can't be done.

## Plans

The plans are in `server/plans.mjs`, and the homepage is built from the same list.

- **Ad accounts:** new ones take the free places by themselves, and people choose which to use on `/ads`. One that was worked on keeps its place for a week, so many can't pass through one place.
- **Logins:** nobody can have more than their plan has ad accounts, because each login costs us money every day.
- **Tasks:** one look at the ads or one set of suggestions is one task. Only Free has a limit. A task that fails isn't counted.
- **Free:** the first ad account brings $1 of credit. After 14 days without a visit the logins are disconnected.
- **Not built yet:** teammates, rules for each client, and a limit on how many ads run at once.

## Signing in

People type their email and get a six-number code. There are no passwords. `server/entry.mjs` also runs the sign-in for AI apps (OAuth 2.1): the app sends the person to `/connect`, they say yes, and the app gets its own pass, which only works on `/mcp`. Apps can be disconnected on `/account`.

## Payments

Make a Stripe key and set it as `STRIPE_SECRET_KEY`. On its first start the server makes the products, prices, the page for cards and bills, and the webhook, so there is nothing else to set up. The key needs these permissions:

- **Write:** Products, Prices, Customers, Checkout Sessions, Subscriptions, Invoices, Customer portal, Webhook Endpoints
- **Read:** Charges, PaymentIntents, Disputes

Cards are only typed on Stripe's pages. `server/billing.mjs` always reads back from Stripe what was paid, so a message that comes twice or late changes nothing. A bigger plan starts now and a smaller one when the paid time is over. When a card fails the plan goes on for three days.

To refund a plan, refund it at Stripe and cancel the subscription there too. Refunded credit is taken back by itself.

Changing a price in `server/plans.mjs` makes a new price at Stripe. People who already pay keep their old one. Tax isn't collected until Stripe Tax is set up.

## How the money works

One credit is one cent. The credit in a plan is used first and starts fresh each month. Credit people buy stays. The price is shown first, taken when something starts and given back if it fails. What people ask for is never stored on the server.

Models, settings and prices are in `server/models.mjs`. Check fal's page for a model before changing its line.

## Test

```bash
npm test
```
