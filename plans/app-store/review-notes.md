# Notes for Apple's reviewer

These go in App Store Connect, in your app's version 1.0.0, under App Review Information. Apple takes at most 4,000 bytes in Notes, and `npm test` counts them.

Never write the review address or its code in this file. The repo is public, and whoever has both gets into that account.

## Sign-in and contact

| Field | What to enter |
| --- | --- |
| Sign-in required | Yes |
| User name | The address you set as `REVIEW_EMAIL` |
| Password | The 6 digits you set as `REVIEW_CODE` |
| Contact name, phone, email | Yours, with the phone number starting with + and the country code. Apple uses it if the reviewer gets stuck |
| Attachment | The screen recording of an account being deleted |

## Notes (4,000 bytes at most)

Put the real campaign name where it says [campaign].

```text
Punchy Mango is an AI agent that helps people who advertise run their own paid ads.

SIGN IN
Tap Continue with email and type the user name. On the next screen, type the 6-digit password as the code. This address gets no email, and the code works each time. If it says to wait, ask for a new code a little later. We only use our own email sign-in.

WHAT'S IN THE ACCOUNT
Our own ad account with paused test campaigns. Its daily limit is $0, so raising a budget, switching ads on and making a new campaign, even a paused one, are refused on purpose. Lowering a budget works. The app lets you raise the limit, but please leave it at $0, because the ad account is real.

WHERE THINGS ARE
- Home: the last 7 days, and the field to start a chat. Ask "How did my ads do this week?" To try a change, ask: "Lower the daily budget of [campaign] a little." To try a picture, ask: "Suggest a picture for a new ad." The list icon at the top left has past chats.
- Ads: numbers, changes that need a yes, and problems we found.
- Create: pictures, videos, voices and sounds. The yellow button shows the price in credit, and the account has some.
- Account: tap the circle with a letter at the top right. It has the plan, credit, ad platforms, daily limit, notifications, help, and deleting the account.

NOTHING CHANGES IN AN AD ACCOUNT WITHOUT A YES
The chat can suggest a change but can't approve one. Our partner Zernio, which connects the ad accounts, holds the suggestion until someone taps Approve. Only then is anything changed on the ad platform. For a new campaign, Google or Meta may check the details first, without making anything. New campaigns are made paused.

AI AND CONSENT (5.1.2)
Before the first message, a sheet names Anthropic and says what it gets. Before the first thing someone makes, another sheet names fal, the maker of the picked AI model, ElevenLabs and HeyGen. It says that some of them may use what they get to improve their AI. Nothing goes to any of them before "I agree". Both can be taken back in Account, Privacy and AI.
A picture the chat suggests is a card with its full words and price. Only a tap on "Create for" and the price makes it.

AI CONTENT (1.2)
- Filter: a basic filter checks what people ask us to make and refuses what it recognizes as banned by our terms.
- Report: tap the three dots under a finished AI answer, or on the page of a thing made. It opens an email to us with an id we can look up.
- Suspend: we can suspend an account that breaks our terms (section 7). They ban sexual content, content that harms children or attacks people, and copying a real person without permission.
- Contact: support@punchymango.com, also in the app under Account, Help.
What people make stays in their own account. The app has no feed and no messages between users.

PLANS AND CREDIT (3.1.1, 3.1.3(b))
Account, Plan has three auto-renewable subscriptions, monthly or yearly. Account, AI credit has three consumables. Credit pays for what people make and, on a paid plan, for extra chat messages after a yes. Bought credit never expires. A plan's own credit starts fresh each month.
A plan from our website works here too, and the app sells the same plans. It has no links to buy elsewhere. Your test purchases work in this account. Restore Purchases is called Restore, at the bottom of that page.

DELETING AN ACCOUNT (5.1.1(v))
Account, Delete account. We email a code to make sure it's the owner. It's never the sign-in code above, so the attached recording shows a full deletion.

NOTIFICATIONS (4.5.4)
We ask after the first ad account is connected or a change is approved. They're about a problem with someone's ads or a change waiting for a yes, never marketing. The app works without them.

OTHER
Photos are picked in the iPhone's own picker. The app asks to add to Photos only when someone saves. It never uses the camera or the microphone. Ad accounts are connected on each platform's own sign-in page.
```

## For each plan and credit pack

Every product has its own Review Notes field. Paste the matching one.

Plans:
```text
In the app: tap the circle at the top right, then Plan. Pick Monthly or Yearly, then the plan, and tap the button with the price. It raises the number of ad accounts and chat messages, takes away the limit on tasks, and includes AI credit each month.
```

AI credit:
```text
In the app: tap the circle at the top right, then AI credit, and look under Get more. It adds credit for making pictures, videos and sounds. Bought credit doesn't expire.
```

## Fill the review account before you send the app in

A new account lands on "Connect your ads", and Home, Ads and Create have almost nothing to show without an ad account. So the reviewer needs one that's ready, with an ad account that can't spend, a few chats and pictures, and one change that waits for a yes. Suggest that change right before you send the app in, because it runs out after 7 days.
