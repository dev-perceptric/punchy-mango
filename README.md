# Punchy Mango

The AI agent that runs your paid ads. This repo has the homepage, sign-up, payments, the studio, the ads page and the server behind them.

## Run it

You need Node 22.13 or newer and a [fal](https://fal.ai/dashboard/keys) key. Install what the server needs before the first start, and again when `package-lock.json` changes:

```bash
npm ci
FAL_KEY=your-key npm start
```

- Homepage: http://localhost:8787
- Studio: http://localhost:8787/studio
- Ad accounts: http://localhost:8787/ads
- Your account: http://localhost:8787/account
- Terms, privacy and refunds: `/terms`, `/privacy`, `/refunds`. The iPhone app opens them with `?app`: the same files without the menu, the footer and links to our other pages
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

## iPhone app

It's in `app`, made with Expo, and has its own packages. The server doesn't need them.

```bash
cd app
npm install
npm test
npm run typecheck
npx expo start
```

The app has three tabs: Home with the field to start a chat, Ads, and Create. Account opens from the circle at the top right, and a chat has its own full screen. Colors and sizes are in `app/src/theme.ts`, for light and dark, and the parts of a screen are in `app/src/ui`. In the code and on the server, Create is still called `make`.

`npx expo start --web` shows the screens in a browser. That's only to look at them, not a test of the iPhone app.

The app talks to https://punchymango.com. Set `PUNCHY_SERVER` to use another server. Without https that only works for one on your own computer or network, and never in a build. Once the app is in the App Store, `APP_STORE_ID` gives “Please update” its button. For builds, set it at Expo in the environments `preview` and `production`, which `app/eas.json` names. Make it plain text or sensitive there, because EAS can't read a secret one while it prepares a build. The app is in the `sayhallelujah` account at Expo, and its number is in `app/app.config.ts`. Notifications need it. To use a project of your own, set `EAS_PROJECT_ID` and change `owner`.

Buying goes through `expo-iap`, and `app/src/store.ts` is the only file that talks to it. `app/src/shop.ts` decides what happens with a purchase: it's finished at Apple only once our server has it, and until then it's sent again. What the plans give is also in `app/src/plans.ts`, and a test checks it against the server. Prices always come from Apple. Apple's shop doesn't run in Expo Go or in the browser, so trying it takes a real build on an iPhone.

## Settings

| Name | Usual value | What it does |
| --- | --- | --- |
| `FAL_KEY` | none | Switches on the studio and pays for everything that gets made |
| `ZERNIO_API_KEY` | none | Switches on the ad accounts |
| `ANTHROPIC_API_KEY` | none | Switches on the chat in the iPhone app. It needs `ZERNIO_API_KEY` too |
| `CHAT_DAILY_USD` | `50` | The most the chat may cost in a day, over all accounts. After that it takes no new messages until the day’s total drops. Answers under way may still finish, which can add up to $1 |
| `APP_OLDEST` | `1.0.0` | The oldest version of the iPhone app that still works. Older ones ask for an update |
| `EXPO_ACCESS_TOKEN` | none | Goes with each notification to the iPhone app. Only needed once “Enhanced push security” is switched on at Expo |
| `WATCH_HOURS` | `0` | How many hours between two checks of everyone’s ads, which tell phones about new problems. `0` switches them off. Keep it off until the privacy page tells about it, and set `6` after that |
| `CLARITIA_API_KEY` | none | Opens sign-up: sends the codes through Claritia |
| `CLARITIA_URL` | `https://app.tryclaritia.com` | Another address for Claritia, such as one for testing |
| `CLARITIA_WEBHOOK_SECRET` | none | Checks Claritia's reports at `/claritia` about emails that bounced |
| `MAIL_PASSWORD` | none | The password of a mailbox that sends the codes when there's no Claritia key |
| `MAIL_USER`, `MAIL_HOST` | `login@punchymango.com`, `smtp.purelymail.com` | That mailbox and its server |
| `STRIPE_SECRET_KEY` | none | Switches on payments |
| `APPLE_ISSUER_ID` | none | Needed to sell in the iPhone app. App Store Connect, Users and Access, Integrations, In-App Purchase: the issuer ID above the keys |
| `APPLE_KEY_ID` | none | The same page: the key ID of the In-App Purchase key you made there |
| `APPLE_PRIVATE_KEY` | none | The same page: the whole text of that key's `.p8` file, which Apple lets you download once. On one line, write `\n` for each new line |
| `APPLE_APP_ID` | none | App Store Connect, your app, App Information: the number called Apple ID |
| `APPLE_TESTERS` | none | Emails of Punchy Mango accounts that may use free test purchases, with commas, semicolons, spaces or new lines in between. The log says how many there are at the start. These are our own accounts, not the ones under Sandbox in App Store Connect |
| `REVIEW_EMAIL` | none | The account Apple's reviewer signs in with, as you enter it in App Store Connect under App Review Information. Test purchases count for it too |
| `REVIEW_CODE` | none | The fixed code that signs in `REVIEW_EMAIL`, for Apple's reviewer. 6 random digits. Remove both settings after the review |
| `PORT`, `HOST` | `8787` | Where it listens |
| `PUBLIC_URL` | the local address | The whole address of the website, with `https://`. Used in links, for the payment pages and for the check of the legal pages |
| `DATA_DIR` | `data/` | Accounts, credit and finished files |
| `MARKUP` | `1.5` | What people pay, times fal's price |
| `DAILY_LIMIT_USD` | `50` | The most fal can be asked to spend in a day, over all accounts |

Settings can go in a `.env` file, which git ignores. When one is wrong, the log says so in one line at the start. A number that can't be read becomes the usual value.

## Ad accounts

Put a [Zernio](https://zernio.com/dashboard/api-keys) key in `.env` as `ZERNIO_API_KEY` and open `/ads`. It connects Meta, Google, TikTok, LinkedIn, Pinterest, Snapchat, Reddit, Microsoft, Amazon and Apple. People sign in on each platform's own page.

Three rules hold in `server/ads.mjs`, and `server/ads.test.mjs` checks them:

- People only reach their own ad accounts. Each one gets their own Zernio profile, and every campaign, ad set and ad is looked up before it's touched.
- No ad account changes before a yes, on `/ads`, in the iPhone app or in the AI app. Google and Meta may check the details of a new campaign or ad before that, without making anything. New campaigns are made paused.
- Nothing is sent that would take an ad account past its daily limit, $50 at first. Only the person can change it, on `/ads` or in the iPhone app.

With `WATCH_HOURS=6`, the server looks for problems in everyone's ads every 6 hours. A host that stops a quiet server stops these checks too, so let something outside open `/api/wake` every hour. It needs no sign-in, shows nothing, and only starts a check when it's time.

The iPhone app's Ads tab draws a line of what was spent each day. `/api/today` sends that as `daily` with each total, from the same request at Zernio as the totals. It's left out when Zernio gives no days or they don't add up, and then the app shows no line.

What each platform allows differs. Changing the link or words works on Meta, TikTok, LinkedIn and Google, but not on Pinterest or Snapchat. The reason is shown when something can't be done.

## Plans

The plans are in `server/plans.mjs`, and the homepage is built from the same list.

- **Ad accounts:** new ones take the free places by themselves, and people choose which to use on `/ads`. One that was worked on keeps its place for a week, so many can't pass through one place.
- **Logins:** nobody can have more than their plan has ad accounts, because each login costs us money every day.
- **Tasks:** one look at the ads or one set of suggestions is one task. Only Free has a limit. A task that fails isn't counted.
- **Messages:** what people send to the chat in the iPhone app, counted each month. Its looks at the ads aren't tasks. On a paid plan an extra message costs 10 credits, and the server only takes them when the app says the person agreed. One that fails isn't counted.
- **Free:** the first ad account brings $1 of credit. After 14 days without a visit the logins are disconnected.
- **Not built yet:** teammates, rules for each client, and a limit on how many ads run at once.

## Signing in

People type their email and get a six-number code. There are no passwords. `server/entry.mjs` also runs the sign-in for AI apps (OAuth 2.1): the app sends the person to `/connect`, they say yes, and the app gets its own pass, which only works on `/mcp`. Apps can be disconnected on `/account`.

### For Apple's reviewer

The reviewer can't read our email. So while `REVIEW_EMAIL` and `REVIEW_CODE` are both set, that address signs in with that code each time, and no sign-in email is sent.

- **Use an address made just for this.** Whoever has the code gets into the account of that address, so never take a customer's or your own.
- **Make the address hard to guess,** with some random letters in it, and not `review@` or `apple@`. Anyone who knows it can use up its tries, and then the reviewer can't get in for a while.
- **They still ask for a code first,** as everyone does. A code works for 10 minutes and allows 5 tries, and then they ask again.
- **Use 6 random digits.** With anything else, or an easy one such as `123456`, the server doesn't start and says why.
- **Deleting the account** still takes a code from its email.
- **Remove both settings after the review** and start the server again. That signs out everyone in that account, and disconnects its AI apps. Changing the address or the code does the same. As long as they're set, the log says so at each start.

## Deleting an account

People delete their own account with a code from their email, which is never the same as a sign-in code. `server/goodbye.mjs` locks the account at once, waits up to 5 minutes for changes that are being sent, ends the plan at Stripe without a refund, disconnects the ad logins, removes the files and then clears everything in one step. A login only counts as gone when Zernio doesn't list it any more. Four hours later, when no open sign-in page works any more, the empty profile at Zernio is deleted too. When Stripe or Zernio doesn't answer, the account stays locked and it's tried again at the next start and each time `/api/wake` is opened.

What stays: payments and refunds with the account's number, one line with that number for each plan bought through Apple so nobody else can claim it, what that plan gave this month without the account's number until the month ends or for 30 days, whichever is shorter, what the chats cost for one more day, and a hash of the ad account that got the $1 of credit, so it isn't given twice. The blank account row also keeps a hash of the random id the iPhone app made for this deletion. With that id the app can ask `/api/account/deletion` how it went when the answer got lost, as its pass ends with the account. Ads keep running on their platforms.

### When someone asks by email

The pages promise to do it within 30 days. The sender of an email can be faked, and a deletion can't be undone, so ask first:

1. Write a new email to the address of the account, and ask if they want it deleted. Don't use the reply button, as that answer could go to someone else.
2. Wait for their yes in a reply to your email.
3. Run this on the computer the server runs on, with the same `DATA_DIR`, `PORT` and `HOST` as the server:

```bash
npm run delete-account -- maya@shop.example
```

It shows what will happen, such as a plan at Apple that goes on, and asks you to type the address again. Then it locks the account and wakes the running server, which does the same job as for the button in the app. If it's still under way after two minutes, run it again later to see how it went. Someone who is owed a refund gets that at Stripe first, as deleting gives none.

The customer at Stripe stays, with the email address and bills. Remove that there by hand if they ask for it and the law lets you. Codes nobody used are removed each hour, with the address they were for.

A new table needs a line in `server/goodbye.test.mjs`, which reads the list from the database and fails on one it doesn't know.

## Suspending an account

For someone who breaks [the rules](terms.html) in section 7 of our terms. Run it on the computer the server runs on, with the same `DATA_DIR`:

```bash
npm run suspend -- maya@shop.example
npm run suspend -- maya@shop.example --undo
```

It shows the account's number, its plan and what will happen, and asks you to type the address again. The server needs no restart. A change that's being sent right then may still finish, and the command waits for that, so nothing is sent after it says done. It also closes payment pages that are still open at Stripe, and says so when Stripe doesn't answer. Then run it again.

- **They're out everywhere:** the website, the iPhone app, AI apps and the access key stop working, and so do alerts and the checks of their ads. Changes that wait can't be approved. Only someone with a right sign-in code reads that the account is suspended, so nobody can find it out from outside.
- **What goes on:** ads that run keep running and spending, links to files keep working, and nothing is deleted. Old chats still go after 30 days. Stripe and Apple keep charging, and payments and refunds still count. The command says what to cancel at Stripe, or what to tell them about Apple.
- **With `--undo`** everything is back as it was, apart from sign-ins: they sign in again and connect their AI apps again. An access key works again by itself.
- **If they want their account deleted,** they can't do it in the app, as they can't sign in. They write to us, and `npm run delete-account` works on a suspended account too. After that the same address can start a new account.

It doesn't stop anyone from signing up with another address. Nobody is told by itself, so write to them.

A new address in `server/app.mjs` needs a line in `server/suspend.test.mjs`, which tries every one with a suspended account.

## Payments

Make a Stripe key and set it as `STRIPE_SECRET_KEY`. On its first start the server makes the products, prices, the page for cards and bills, and the webhook, so there is nothing else to set up. The key needs these permissions:

- **Write:** Products, Prices, Customers, Checkout Sessions, Subscriptions, Invoices, Customer portal, Webhook Endpoints
- **Read:** Charges, PaymentIntents, Disputes

Cards are only typed on Stripe's pages. `server/billing.mjs` always reads back from Stripe what was paid, so a message that comes twice or late changes nothing. A bigger plan starts now and a smaller one when the paid time is over. When a card fails the plan goes on for three days.

The server reads Invoices to find which plan a disputed payment was for. A key that can't do that makes it say so in the log.

To refund a plan, refund it at Stripe and cancel the subscription there too. Refunded credit is taken back by itself.

Changing a price in `server/plans.mjs` makes a new price at Stripe. People who already pay keep their old one. Tax isn't collected until Stripe Tax is set up.

## Selling in the iPhone app

`server/apple.mjs` takes plans and credit bought through Apple. It's on once the four `APPLE_` settings for the key and the app are there. Without them `/api/app/about` says `buy: false`, and everything else works as before.

Set this address in App Store Connect under App Information, App Store Server Notifications, for both Production and Sandbox, with version 2: `https://punchymango.com/apple`.

- **What counts:** everything has to be signed by Apple for our app, and then the purchase is read back from Apple. The server needs to reach `api.storekit.apple.com`, `api.storekit-sandbox.apple.com` and `ocsp.apple.com`.
- **Whose it is:** the account whose number the app put in the purchase, whoever sends it.
- **Test purchases** are free, so they only count for `APPLE_TESTERS` and `REVIEW_EMAIL`.
- **Plans:** a bigger one starts now, a smaller one at the renewal, and a failed card keeps the plan for three days. Apple charges for a renewal up to a day early. What's paid for already goes on until it ends.
- **A bigger plan** starts a new month at once, other than with Stripe. Apple takes its full price and pays back the unused time of the old plan. So it brings its full credit and messages without the old plan's part for that time, and what's left stays. Plus to Pro right away brings $15 more, and near the end of the month almost $20.
- **One Apple ID with several accounts:** what a plan gave this month counts for that plan, whoever has it next. A free trial brings no credit.
- **Refunds** take what's left of what the plan gave. If Apple takes the refund back, exactly that comes back.
- **Missed messages:** every hour the server asks Apple for the ones that didn't get through, and looks at plans it hasn't seen for a few hours. One that can't be read is logged once and tried again for a week, without holding up the others.
- **Paid twice:** when someone pays at Stripe and at Apple, the bigger plan counts, and `/api/account` says in `twice` what to cancel. Each plan's credit stays for the month it was given for, and the bigger plan's is used first. Messages don't add up: the bigger plan's count, and the other plan's own are there again when it's the only one.
- **Deleting an account** doesn't stop Apple from billing. Only the person can cancel that, and the app says so.

The products and what they give are in `PRODUCTS`. Their prices are only at Apple. Apple's root certificates in `server/apple-certs` are public files from [Apple's own page](https://www.apple.com/certificateauthority/).

## How the money works

One credit is one cent. The credit in a plan is used first and starts fresh each month. Credit people buy stays. The price is shown first, taken when something starts and given back if it fails. Credit from a plan isn't given back once that month or the plan has ended. What people ask the studio for is never stored on the server, whether it comes from the studio, from Create in the app or from an AI app. Chats are stored, with the words on their picture cards, as the next part explains.

Models, settings and prices are in `server/models.mjs`. Check fal's page for a model before changing its line.

## What the studio refuses

[Our terms](terms.html) don't allow sexual content, hate or anything that harms children. `server/filter.mjs` reads every text before something is made: what someone asks for, a script, how a person should move, and the words of a song. That's for the studio, Create in the app, picture cards and AI apps. Nothing is charged, sent or kept when it says no.

- **What it stops:** clear requests to show nudity or sex, a child in a sexual way or naked, gore or someone being hurt badly, and clear calls for hate or self-harm. It sees through the usual tricks with spaces, digits, accents and look-alike letters.
- **What it lets through:** ordinary ads for things like lingerie, breast pumps, condoms, knives, weight loss and war museums. A single word is never enough, so health, history, crime novels and charities that protect children are fine too. "Sexy" is fine with adults.
- **With children it's strict.** A word for a child and a word for nudity or something sexual in the same sentence is enough, so an innocent ad is stopped now and then, such as a naked baby in a shampoo ad. Parents, places without kids and charities that protect children are fine.
- **What it can't do:** it's basic and mostly in English, with a few simple words for nudity in German, French, Spanish, Dutch and Portuguese. It doesn't look at photos, doesn't understand what someone means, and misses clever wording. Apart from children, it's made to rather miss something than stop an ordinary ad, as the AI models check too.
- **The words stay private.** It runs on our server, sends them to nobody, and logs and stores none of them.

The AI models' own checks come on top. fal's safety setting is switched on for every model that has one, and `server/studio.test.mjs` lists which do. When such a check stops something, the credit goes back.

The sentence people read asks them to write to us when we got it wrong. Add an ad that should have passed to `server/filter.ads.txt`, which holds hundreds of them, and something that should have been stopped to `server/filter.test.mjs`. Then change the rule, and don't add an exception for one sentence.

## Chat and alerts

These are for the iPhone app.

- **The chat** is in `server/chat.mjs`, and its words, tools and AI models are in `server/chat-words.mjs`. It sends nothing to Anthropic before the person says yes. It can suggest a change, but it has no tool to approve one. A page in a suggestion is one the person typed in that chat or one their own ads already use, letter for letter, as Meta and Google can look at it before the yes. It can suggest a picture too: that's a card with the words and the price, and only a tap makes it, through the same `/api/make` as Create. The card's key is made on the server, so it makes and costs one picture, however often and on however many phones it's tapped.
- **What's kept:** the questions, the answers, the words on picture cards and what the chat looked up. The words go when the person deletes the chat, or 30 days after its last message. What each message cost stays, because it counts towards `CHAT_DAILY_USD`.
- **Alerts** are in `server/watch.mjs`, which looks for problems, and `server/push.mjs`, which tells phones about new ones through Expo. A problem is deleted 30 days after it's solved, so the list stays short.

**When someone reports something the AI made,** their email to support@punchymango.com has an id at the end. This finds the account number, date and model that go with it, and it only reads. Add `--words` only when you need to see what the chat said, or the file that was made:

```bash
npm run find -- <id> --words
```

Run it as the same user as the server, so any small files it leaves next to the database belong to the right one.

The [privacy page](privacy.html) tells people all this. When you change what's kept or who gets it, change that page too.

## The start date of the legal pages

The legal pages and help pages that are here don't tell about the iPhone app yet. The ones that do are on the branch `claude/app-legal-pages`, and go live together on one start date. **Until then, leave `ANTHROPIC_API_KEY`, the `APPLE_` settings and `WATCH_HOURS` off on the live server**, and give the app to nobody outside the team.

On that branch `privacy.html`, `terms.html` and `refunds.html` say "From [start date]" until you pick a day. Until then the server only starts with a `PUBLIC_URL` on your own computer or network, and it says which file and line to change.

1. Have the pages checked by someone who knows the law.
2. Pick a day before you send the app to Apple, as its reviewer needs this server and these pages. The terms promise customers an email at least 14 days before a change, so the day has to be at least 14 days after that email.
3. Write the same date in all three pages, such as "From February 3, 2027". A day that doesn't exist or three different ones stop the server too. A real date that looks odd, such as one from 2020, only gives a line in the log.

## Putting it live

1. Look at `PUBLIC_URL`. It has to be `https://punchymango.com`. Without it the server thinks it's on your own computer, so links are wrong and nothing checks the date on the legal pages.
2. Stop the old server. Only run one server for each `DATA_DIR`. Changes are sent one at a time by that server, so two at once could go past someone's daily limit.
3. Copy the whole `DATA_DIR` folder while nothing is running. The copy is only for when the database breaks.
4. Get the new code and run `npm ci`. It installs what the server needs. Without it the chat and buying in the iPhone app stay off, and the log says so.
5. Clean the database once, when this update is the first one with the iPhone app. This removes leftovers of old data from the file. Check first that the file exists, with your own path, because a wrong path would make a new, empty one:

```bash
ls -l data/punchy.db
node -e "new (require('node:sqlite').DatabaseSync)('data/punchy.db').exec('vacuum')"
```

6. Start the server with `npm start`. It only starts on a public address once the legal pages have a start date, as "The start date of the legal pages" explains.
7. Check that something outside opens `/api/wake` every hour. This does it from any computer with cron, a tool that runs commands on a schedule:

```
0 * * * * curl -fsS https://punchymango.com/api/wake
```

8. Sign in on the website with an account that has running ads, and open `/api/today`. Each total should have `daily` with an amount for each day. This was never tried with the real Zernio.
9. Delete the copy of `DATA_DIR` once all is well. It still has the data of people who delete their account after that day.

### Going back

Stop the server, get the old code, run `npm ci` if it has a `package-lock.json`, and start it with the database as it is now. The old code works with it. Use the copy only when the database itself is broken, because everything since then is missing in it: payments, new accounts and deletions.

The version from before the iPhone app can do less, so go forward again soon:

- The chat and the iPhone app stop working, and renewals from Apple aren't taken in.
- Deletions that are under way wait until the new code runs again.
- The access key of a suspended account works again.

## Test

```bash
npm test
```

Before the chat goes live, and after a change to its words or tools, ask the real AI the 33 questions in `server/chat-eval.mjs`. They're about made-up ad accounts, but the answers cost real money, so agree on an amount first. It stops before it would go past it:

```bash
node --env-file=.env server/chat-eval.mjs --usd <dollars>
```
