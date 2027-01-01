# App privacy answers

In App Store Connect: your app, App Privacy, Get Started. This is what people see on your App Store page under App Privacy. Apple's page was read on January 1, 2027: [App privacy details](https://developer.apple.com/app-store/app-privacy-details/) and [how to fill it in](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy).

The numbers below are the sections of our Privacy Policy, `privacy.html`. I checked every answer against it on January 1, 2027. If the policy changes before you send the app in, check them again.

## The first answers

- **Do you or your partners collect data from this app?** Yes. For Apple, "collect" means data leaves the phone and is kept longer than it takes to answer right away. Partners count too.
- **Is any of it used for tracking?** No, for every kind. Tracking means linking it with data from other companies for ads, or giving it to a data broker. The app has no ad, analytics or crash kits (`app/package.json`).
- **Is it linked to the person?** Yes, for every kind. It's all kept with an account.

## Tick these

| Apple's name | What it is here | Purpose to tick | Section in `privacy.html` | In the code |
| --- | --- | --- | --- | --- |
| Contact Info: Email Address | For signing in and writing about the account | App Functionality | 3.1(a), 11.1 | `server/entry.mjs`, `accounts.email` in `server/store.mjs` |
| User Content: Photos or Videos | Photos people add in Create, which go to fal and the model's maker, and the pictures and videos that come out | App Functionality | 3.1(h), 4.1(e), 7.1 to 7.4 | `app/src/make.ts`, `server/studio.mjs`, `server/fal.mjs` |
| User Content: Customer Support | What people write to us through Help and Report. A report also has the id of the answer or the made thing | App Functionality | 3.1(k), 14.6(d) | `app/src/ui/EmailUs.tsx`, `app/src/ui/Report.tsx` |
| User Content: Other User Content | Chats, the words on picture cards, words typed in Create, sounds made, and suggested changes with names and texts of ads | App Functionality | 3.1(d), (f) and (h), 4.1(d), section 6, 7.1, 11.2 | `chats`, `turns`, `changes` and `creations` in `server/store.mjs` |
| Identifiers: User ID | The account's number, also given to Apple with a purchase and to Zernio | App Functionality | 11.1 (Zernio, Apple) | `app/src/store.ts`, `server/ads.mjs` |
| Identifiers: Device ID | The phone's address for notifications, kept by us and used by Expo | App Functionality | 3.1(g), section 9 | `devices` in `server/store.mjs`, `app/src/push.ts` |
| Purchases: Purchase History | Plans and credit bought, and refunds | App Functionality | 3.1(b) and (c) | `apple` and `entries` in `server/store.mjs` |
| Usage Data: Product Interaction | The last visit, how many tasks and messages were used, when someone agreed to AI | App Functionality | 3.1(f), (h) and (j) | `accounts.seen_at`, `tasks` and `messages` in `server/store.mjs` |
| Other Data: Other Data Types | Results and settings of the person's own ad campaigns, problems found, the daily limit and the time zone. Also the sign-ins for their ad platforms, which Zernio keeps, and internet (IP) addresses in our web host's logs | App Functionality | 3.1(d), (e), (f) and (g), 3.2, 4.1, 6.2, 11.1 | `ads`, `alerts`, `devices` and `turns` in `server/store.mjs` |

**Why IP addresses are here.** Apple wants them declared by what they're used for. We only use them for a short time, to stop too many requests for sign-in codes, but the host may keep them in its logs for longer (3.2). We don't work out where someone is or recognize their phone with them, so Location and Device ID don't fit. Other Data Types does.

**Why Analytics isn't ticked.** Nothing in the code counts how people use the app, and the policy doesn't name it as a purpose (10.1). Our own plan does want to count things such as how many people come back in week 2. Before anyone starts on that, add it to 10.1 and tick Analytics next to Product Interaction.

## Leave these empty

| Apple's name | Why |
| --- | --- |
| Usage Data: Advertising Data | It sounds right, but Apple means the ads a person has *seen*. The app shows no ads. People's own campaign results are under Other Data Types above |
| Financial Info: Payment Info | Cards are typed at Apple, and we never get them. Apple says you don't declare that |
| Financial Info: Other Financial Info | Apple's examples are a person's salary, income, assets and debts. What a campaign spends and brings in says how an ad is doing, and it's under Other Data Types above. We don't see what someone owns, earns or owes |
| Contact Info: Name, Phone Number, Physical Address | The app never asks. Stripe may have a name or address from the website (11.1), which is outside the app |
| Diagnostics, all kinds | There's no crash or performance kit in the app. Apple's own crash reports don't count as ours. The server's own error log can have an account number in it (3.2), but it's about the server and nothing is sent from the app for it |
| Location | Never asked, and we don't work it out from an IP address. Those are under Other Data Types above |
| User Content: Audio Data | The app never records someone's voice. Voices made by AI are under Other User Content |
| Contacts, Health, Browsing History, Search History, Sensitive Info | The app doesn't ask for them |

People can type anything in a chat. Apple says to declare free text as Other User Content, and that you don't have to guess what's in it.

## Check that the form and `privacy.html` say the same

Apple can turn the app down when they differ. Today they agree on each of these, so look at them again if either one changes:

1. **Words typed in Create.** Our server doesn't keep them (4.1(d)). The app remembers the last 200 on the phone, up to 300 characters each (8.1(c)). They go to fal and the model's maker, who may keep logs (7.2). That's why they're ticked.
2. **Words on a picture card** are kept with the chat, and go to fal when someone taps the button (6.4, 11.1).
3. **Photos** pass through our server and aren't saved there (4.1(e)). What fal and the model's maker keep isn't certain, so they're ticked. ElevenLabs and HeyGen say they may train on what they get, and the policy says we can't promise otherwise (7.3).
4. **Zernio** holds a suggested change, with its picture or video, before someone says yes (11.2). It's part of Other User Content.
5. **Stripe** gets the email address as soon as someone opens a payment page on the website (11.1, 14.6(a)). That's outside the app, so it isn't in Apple's form.
6. **The yes for AI.** The chat's sheet names Anthropic, like the policy (6.1). The sheet for making things names fal, the maker of the picked model, ElevenLabs and HeyGen, and says that some may use what they get to improve their AI. That's the same as 7.1 and 7.3, and the review notes say it too. People take either yes back in Account, under Privacy and AI.
7. **Deleting an account.** What stays is in 14.3 and 14.6, and the app's delete screen links to the policy.
8. **No tracking, no ads, no selling** is in 10.4, and 5.1 says there are no tracking cookies.

Under Privacy Policy, enter `https://punchymango.com/privacy?app`. The second address, for privacy choices, is optional. You can use the same one, because section 16, "Your Rights and Choices", is on that page.

## Small files inside the app

Apple wants a "privacy manifest" from many packages. That's a file that says what the package does with data. In the packages installed now, the ones from Expo, React Native and Async Storage have one, and each says no tracking and no data collected. The picture package, `expo-image`, brings in SDWebImage and three helpers. Those only arrive during a build on a Mac, so I couldn't look inside them here. Expo's packages without a manifest are fine as long as they don't use the parts of iOS that Apple asks reasons for.

After the first real build, someone with a Mac can open the finished app file in Xcode's Organizer and choose "Generate Privacy Report". It should list no tracking, and nothing the tables above don't have. Without a Mac, wait for Apple's email after the upload, which names a missing reason as `ITMS-91053`.
