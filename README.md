# Punchy Mango

The AI agent that runs your paid ads. This repo has the homepage, the studio, the ads page and the server behind them.

## Run it

You need Node 22.13 or newer and a [fal](https://fal.ai/dashboard/keys) key. There is nothing to install.

```bash
FAL_KEY=your-key npm start
```

- Homepage: http://localhost:8787
- Studio: http://localhost:8787/studio
- Ad accounts: http://localhost:8787/ads
- Connection for ChatGPT, Claude or Cursor: `http://localhost:8787/mcp`, with the access key as a Bearer token

Make an account with some credit. It prints the access key once:

```bash
npm run account -- "Sunny" 10
```

Sign-up and payments aren't built yet, so this is also how someone gets on a paid plan. This puts Sunny on Pro for a month, with two more ad accounts:

```bash
npm run account -- "Sunny" 0 --plan pro --months 1 --extra 2
```

## Settings

| Name | Usual value | What it does |
| --- | --- | --- |
| `FAL_KEY` | none | Switches on the studio and pays for everything that gets made |
| `ZERNIO_API_KEY` | none | Switches on the ad accounts |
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

## How the money works

One credit is one cent. The credit in a plan is used first and starts fresh each month. Credit people buy stays. The price is shown first, taken when something starts and given back if it fails. What people ask for is never stored on the server.

Models, settings and prices are in `server/models.mjs`. Check fal's page for a model before changing its line.

## Test

```bash
npm test
```
