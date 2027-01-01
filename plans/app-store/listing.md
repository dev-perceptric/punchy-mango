# App Store listing

Drafts to paste into App Store Connect, Apple's website for app makers. Copy only what's inside the boxes. `npm test` counts every box, so you'll hear about it if an edit gets too long.

Apple's rules were read on January 1, 2027: [version information](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information), [app information](https://developer.apple.com/help/app-store-connect/reference/app-information/app-information), [In-App Purchase information](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-information) and [product page tips](https://developer.apple.com/app-store/product-page/).

## App Information

### Name (30 characters at most)
```text
Punchy Mango
```

### Subtitle (30 characters at most)
```text
The AI agent for your paid ads
```

### Other fields

| Field | What to enter | Why |
| --- | --- | --- |
| Primary language | English (U.S.) | The app is in English |
| Bundle ID | `com.punchymango.app` | The app's fixed id, from `app/app.config.ts` |
| SKU | `punchy-mango-ios` | Your own label. Customers never see it |
| Primary category | Business | It's a work tool for advertisers |
| Secondary category | Productivity | The closest second fit |
| Content rights | Yes, it shows third-party content, and you have the rights | The app shows people's own campaigns from ad platforms. Read Zernio's and the platforms' terms before you answer |
| License agreement | Leave Apple's standard one | It's the simplest choice. Your own license would need Apple's [minimum terms](https://www.apple.com/legal/internet-services/itunes/dev/minterms/) in it |
| Made for Kids | No | Our terms say 18 or older (section 3.1) |

## Version 1.0.0

### Promotional text (170 characters at most)
```text
Wondering which ads are worth the money? Ask in plain words, and Punchy Mango looks at your ad accounts and gets the next step ready. You approve each change it suggests.
```

### Description (4,000 characters at most)
```text
Punchy Mango is an AI agent that helps you run your paid ads from your iPhone. Ask what's going on, and it looks at your ad accounts and tells you what it finds. If something could be better, it gets the change ready for you to check. Nothing changes in your ad account before you approve it.

If you can describe what you sell and who it's for, you've got enough to start.

See how your ads are doing
Home shows what you spent in the last 7 days and the results you got for it. The Ads tab shows changes that need your yes. Punchy Mango also checks the ad accounts you use a few times a day for trouble, such as an ad that was turned down or a link that stopped working. Tap a problem in Ads, and the chat opens with your question filled in.

Ask about your ads
Try "Which ads are wasting my money?" or "How did my ads do this week?" You'll get an answer based on your own results. If a change would help, it shows up as a card you can read through first.

You stay in charge
A change from the chat waits until you tap Approve. Another AI app you've connected can send one after you say yes in its own chat. New campaigns are made paused, so you can look them over before they spend anything. You also pick a daily limit, which is the most each ad account can be set to spend in a day through Punchy Mango. Ad platforms can spend more than a daily budget on some days, sometimes a lot more, so it's worth setting a limit there too.

Create something for your next ad
Describe the picture or video you have in mind, or start from a photo of your product. You can make voice-overs, music, sound effects and talking ads too. The price in AI credit is on the button before you tap, and if something fails to make, the credit comes back. Save what you like to Photos or share it.

The chat can suggest a picture as well. You'll see a card with its words and price, and it's only made if you tap the button.

Bring the ad accounts you have
Connect Meta (Facebook and Instagram), Google, TikTok, LinkedIn, Pinterest, Snapchat, Reddit, Microsoft, Amazon or Apple ads. What you can change differs a bit for each one, and the app tells you when something can't be done.

Know where your words go
Before your first chat, the app tells you which AI company gets your messages and ad results, and asks if that's okay. It asks again before it first creates something for you. You can take each yes back in Account, under Privacy and AI. You can delete your chats or your whole account too.

AI gets things wrong now and then. If an answer or something it made doesn't look right, tap the three dots below it and choose Report.

Free, with plans when you need more room
The free plan comes with 1 ad account, 30 chat messages and 15 tasks a month. A task is one look at your ads, or one set of suggestions, from another AI app you've connected. Chatting here doesn't use any. If you don't visit for 14 days, we disconnect your ad account. Your ads keep running, and you can connect it again when you're back.

You need an account with an ad platform, and you pay them for your ads.

You can buy these in the app:
- Plus: 3 ad accounts and 150 chat messages a month
- Pro: 10 ad accounts and 500 chat messages a month
- Agency: 25 ad accounts and 1,000 chat messages a month
- AI credit for the things you make. Each paid plan includes some, which starts fresh each month. Credit you buy stays until you use it

Plans are monthly or yearly. Payment goes to your Apple Account when you confirm, and a plan renews by itself until you cancel. You can cancel in your iPhone's settings, under Subscriptions, at least a day before it renews. Already have a Punchy Mango account? Sign in with the same email and your plan comes along.

Punchy Mango is for people who are 18 or older.

Stuck? Write to support@punchymango.com and we'll help.

Terms: https://punchymango.com/terms?app
Apple's license: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Privacy: https://punchymango.com/privacy?app
```

### Keywords (100 bytes at most)
```text
marketing,campaign,advertising,advertiser,budget,ppc,manager,creative,video,maker,performance,report
```

Apple counts these in bytes. Each word needs at least three letters, and there are no brand names because Apple turns those down.

### What's New (4,000 characters at most)

Apple doesn't show this field for a first version, so leave 1.0.0 as it is. Here's a start for your first update. Change it to what you really fixed or added, because people like to know what's different.

```text
Thanks for trying Punchy Mango! This update fixes a few things that got in the way.

If something feels off or you have an idea, write to support@punchymango.com. We read what you send.
```

### Addresses and the rest

| Field | What to enter | Check first |
| --- | --- | --- |
| Support URL | `https://docs.punchymango.com/help/troubleshooting` | It has to open for everyone and show the support email. I couldn't open it from here. If it doesn't work, use `https://punchymango.com`, which has the email too |
| Marketing URL (optional) | `https://punchymango.com` | |
| Privacy Policy URL (under App Privacy) | `https://punchymango.com/privacy?app` | `?app` is the same page without the menu and price links |
| Version | `1.0.0` | Same as `app/app.config.ts` |
| Copyright | `2027 Perceptric LLC` | |
| Price | Free | The plans are bought inside the app |
| Countries | Your choice | Consider leaving China mainland out at first, because Apple says some apps need extra papers from the government there |

## Plans and AI credit

Make one subscription group and put the plans in it. Level 1 is the biggest, which is how Apple knows what's an upgrade.

### Subscription group name (30 characters at most)
```text
Punchy Mango plans
```

The product ID can't be changed or used again after you save it, so copy it exactly. A name can have 30 characters and a description 45. Apple's product page tips say 35 and 55, so these fit both.

| Product ID | Type | Level | Name | Description |
| --- | --- | --- | --- | --- |
| `com.punchymango.agency.month` | 1 month | 1 | Agency, monthly | 25 ad accounts and 1,000 messages a month |
| `com.punchymango.agency.year` | 1 year | 1 | Agency, yearly | 25 ad accounts and 1,000 messages a month |
| `com.punchymango.pro.month` | 1 month | 2 | Pro, monthly | 10 ad accounts and 500 messages a month |
| `com.punchymango.pro.year` | 1 year | 2 | Pro, yearly | 10 ad accounts and 500 messages a month |
| `com.punchymango.plus.month` | 1 month | 3 | Plus, monthly | 3 ad accounts and 150 messages a month |
| `com.punchymango.plus.year` | 1 year | 3 | Plus, yearly | 3 ad accounts and 150 messages a month |
| `com.punchymango.credit.10` | Consumable | | Small AI credit | For pictures, videos and sounds you make |
| `com.punchymango.credit.25` | Consumable | | Medium AI credit | For pictures, videos and sounds you make |
| `com.punchymango.credit.50` | Consumable | | Large AI credit | For pictures, videos and sounds you make |

The credit packs have no amount in their names, because Apple doesn't want prices there. The app itself shows how much credit each one gives.

For every product, leave Family Sharing off and add no offers. Each one also needs a picture of the screen where it's sold, for the reviewer only: Plans for the subscriptions, AI credit for the packs.

**Prices are your decision.** The website's prices are on [the homepage under Pricing](https://punchymango.com/#pricing) and come from `server/plans.mjs`. Apple keeps 30% of a sale, and 15% of a subscription once someone has paid for a year. In the [Small Business Program](https://developer.apple.com/app-store/small-business-program/) it keeps 15% from the first day. You have to sign up for that, and it's for developers who earned up to 1 million US dollars in the App Store last year, or who are new. The app shows whatever price you set at Apple. (Read January 1, 2027, there and on [Apple's page about subscriptions](https://developer.apple.com/app-store/subscriptions/).)

## Pictures

They go in `plans/app-store/pictures/`. Apple needs at least one and takes up to 10 for each size ([sizes](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications), read January 1, 2027). That page asks for the iPhone with a Dynamic Island, medium: 1206 x 2622 or 1179 x 2556. Pictures at 1320 x 2868 cover the large iPhones. From April 2027, apps made with the iOS 27.1 kit or later also need iPhone Duo pictures, so check which kit the build used if you send it then.
