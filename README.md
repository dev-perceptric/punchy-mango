# Punchy Mango

The AI agent that runs your paid ads. This repo has the homepage, the studio and the server behind it.

## Run it

You need Node 22.13 or newer and a [fal](https://fal.ai/dashboard/keys) key. There is nothing to install.

```bash
FAL_KEY=your-key npm start
```

- Homepage: http://localhost:8787
- Studio: http://localhost:8787/studio
- Connection for ChatGPT, Claude or Cursor: `http://localhost:8787/mcp`, with the access key as a Bearer token

Make an account with some credit. It prints the access key once:

```bash
npm run account -- "Sunny" 10
```

## Settings

| Name | Usual value | What it does |
| --- | --- | --- |
| `FAL_KEY` | none | Pays for everything that gets made |
| `ZERNIO_API_KEY` | none | Connects social accounts and publishes posts |
| `PORT`, `HOST` | `8787` | Where it listens |
| `PUBLIC_URL` | the local address | Used in links given to AI apps |
| `DATA_DIR` | `data/` | Accounts, credit and finished files |
| `MARKUP` | `1.5` | What people pay, times fal's price |
| `DAILY_LIMIT_USD` | `50` | The most fal can be asked to spend in a day, over all accounts |

Settings can go in a `.env` file, which git ignores.

## Connect Instagram and post

Put a [Zernio](https://zernio.com/dashboard/api-keys) key in `.env` as `ZERNIO_API_KEY`. Instagram needs a Business or Creator account.

```bash
npm run social -- connect instagram
```

Open the link it prints and approve, then publish. Without `--yes` it only shows the post:

```bash
npm run social -- post ACCOUNT_ID https://example.com/picture.jpg "The words" --yes
```

## How the money works

One credit is one cent. The price is shown first, taken when something starts and given back if it fails. What people ask for is never stored on the server.

Models, settings and prices are in `server/models.mjs`. Check fal's page for a model before changing its line.

## Test

```bash
npm test
```
