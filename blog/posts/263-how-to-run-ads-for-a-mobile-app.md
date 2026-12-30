---
title: How to run ads for a mobile app
keyword: run ads for a mobile app
kind: How to
live: 2027-03-24T21:15:00Z
desc: How to run ads for a mobile app when you sell a subscription, with the first platform, a budget, what to track, six weeks and 13 tools.
---
Congratulations, 400 people installed your app this week. It cost $900. Do you know how many of them will pay you?

Most people I'd ask couldn't say. They'd open the ad account and show me the price per install. It's a nice number! It goes down when things go well and up when they don't. It just has nothing to do with your bank account until you connect it to one.

That's what makes app ads different from other ads. There's a store in the middle that isn't yours, a trial that hides the answer for a week, and Apple's privacy rules on top. By the time you know, you've already spent next week's money.

So I'd go slower than the ad platforms would like. In this post we'll take one small subscription app and go through it in order: what an install may cost, what has to be measured before the first ad, which platform goes first, six weeks on the calendar, and where you stop. Then 13 tools with the job I'd give each one.

It's based on Apple's and Google's documentation and on what these companies publish. I haven't launched an app with this plan.

Phones out. Let's go.

## The app: Pocket Perch

**Pocket Perch** helps you write down which birds you've seen. You hear something, you look it up, you add it to your list, and your sister-in-law gets jealous. I made it up, together with all the numbers here.

- It's on iPhone first. Android comes later.
- It costs **$29.99 a year**, after a 7-day trial.
- Of 100 people who install it, **28** start a trial and **9** end up paying.

Let's say the store keeps 15% (check your own share). Then one paying person is worth about **$25.50** in the first year. Nine of them are $229.50. Divided by the 100 installs, that's **$2.29** for an install.

So $2.29 is break-even in year one. I'd aim for **$1.80** or less, because some people ask for refunds, and because I'd like Pocket Perch to exist next year.

You can also turn it around: a *payer* may cost up to $25.50. I prefer that number. Installs from different ads aren't worth the same, and a payer is always a payer.

## Three things to fix while ads are still off

**The store page.** Every ad for an app ends there. If people arrive and don't install, you're paying for window shopping. The first screenshot should show the thing working, with a sentence a stranger understands. "Your life list, in your pocket" is cute. "Write down every bird you see" gets installed.

**The first two minutes.** If someone opens Pocket Perch and has to create an account before adding a robin, they're gone. Watch three people install it. Say nothing. It's painful and it's free.

**The trial screen.** Do people understand what it costs and when? Honest wording loses you a few trials and saves you the refunds.

If fewer than two or three out of 100 people end up paying, stay here for a while. Ads won't fix it. They'll only show it to more people, faster.

## What has to be counted

There are three things to connect, and each one lives somewhere else:

1. **The ad.** Which campaign and which keyword.
2. **The install.** Apple Ads can tell your app that somebody came from an Apple ad. Apple counts an install if it happens within 30 days of a tap, or within a day of seeing the ad.
3. **The money.** Trial started, trial turned into a payment, refund.

For Apple Ads, a subscription tool can join these three without much work. For Meta, TikTok and the rest, you usually need a measurement partner's code in the app.

On iPhones there's also Apple's own system, called AdAttributionKit. It doesn't need the "Allow tracking?" question. But the reports arrive 24 to 48 hours after someone opens the app, and details are left out when only a few people installed. With ten installs a day, you'll see lots of blanks. That isn't a bug. It's Apple being Apple.

So start on the one platform where the counting is easiest.

## Apple Ads first, and it isn't close

For Pocket Perch I'd begin with **ads in App Store search**. There are three reasons.

People there are searching for an app, with their thumb already next to the button. Someone who types "bird identifier" doesn't need a funny video. The keyword tells you what they wanted, too. And you can follow it from the word to the payment.

Google's **App campaigns** would be the first choice if you were on Android. They do a lot by themselves, across Search, Google Play, YouTube and other apps. But look at the budget. For install campaigns, Google's help pages recommend a daily budget of at least **50 times** what you want to pay per install. At $1.80, that's **$90 a day**. So it isn't a "let's try it with ten dollars" platform.

**Meta and TikTok** come after that, once you know what a payer is worth and have videos that show the real app. If you'd like all the platforms next to each other, I've compared the [best ad platforms for mobile apps](/blog/best-ad-platforms-for-mobile-apps).

One change to know about if you build TikTok campaigns through another tool: from January 2027, new app campaigns made that way have to be TikTok's automatic kind, called Smart+.

## The budget, starting from the payer

I want to see at least **30 payers** before I believe anything. At $20 each, that's $600. Some of the money will go to words that don't work, so I'd plan **$900 over six weeks**. That's a bit more than $21 a day.

With $300 you'll learn which words bring installs. You won't learn which words bring payers, and that's fine as long as you don't pretend.

Set a highest price for a tap as well. If about half the people who tap also install, a $0.90 tap makes a $1.80 install. If it's a quarter, the same tap makes a $3.60 one. Your own rate shows up after a few days, so begin low.

## Build four small campaigns

This is a common way to set up Apple Ads, and it keeps things readable.

- **Your own name.** "pocket perch". Cheap, and it stops others from standing in front of you.
- **What it does.** "bird log", "bird list app", "birdwatching journal".
- **Other apps' names.** People looking for a competitor. They cost more and install less. Keep the budget small.
- **Discovery.** Apple searches for new words for you. When one works, move it to the group where it belongs, and block it here so that you don't pay twice.

Here's how I'd get the words:

::: prompt Find words for App Store search ads
My app is [name]. It helps [who] to [do what]. It costs [price] after a [length] trial.

Give me 40 searches people might type into the App Store when they need this. Sort them into: what it does, the problem they have, other apps' names, and too broad. For each one, tell me how likely it is that this person would pay for a yearly subscription, and why. Mark every word where somebody might expect a free app.
:::

And before you switch it on:

::: prompt Check the App Store campaign first
Look at the paused Apple campaign for [app]. Don't change anything. Tell me the daily budget, the highest bid, the countries, and every keyword.

Then answer: what's the most this can spend in a week? Which keywords overlap with another campaign? Which three would you remove, if I only care about people who pay and not about installs?
:::

## Six weeks, and patience in the middle

**Week 1.** Own name and "what it does", $15 a day. Check that installs and trials show up in your subscription tool. If they don't, pause. You'd be flying blind.

**Week 2.** Add discovery and competitor names. Look at the searches, not at the cost.

**Week 3.** The first trials from week 1 have ended. Now you have your first few payers. Don't celebrate or panic, it's four people.

**Week 4.** Make a table: word, spend, installs, trials, payers. Turn off words with 30 installs and no trial.

**Week 5.** Change the store page. One new first screenshot, nothing else.

**Week 6.** Decide.

::: prompt Which keywords bring people who pay?
Here's my data by keyword for the last [number] weeks: spend, taps, installs, trials started, trials that turned into payments. [paste]

A payer is worth [amount] to me. Make three lists: raise the bid, leave it, turn it off. Only put a keyword in the first or last list if there's enough data, and tell me what you counted as enough. Ignore trials that started in the last [trial length + 1] days, since they can't have paid yet.
:::

That last line matters. Fresh trials make every new keyword look terrible.

## When it's time to stop

- A payer costs you more than **$25.50** after you've had 20 of them. Stop and fix the app or the price.
- Trials are cheap and nobody pays. That's not an ad problem. Read the cancellations.
- You've spent $200 and your subscription tool shows nothing. Something's broken in the counting.
- Taps are fine and installs aren't. Pause, and go back to the first screenshot.
- It works, and the cost creeps up every time you add budget. You've probably reached most of the people who search. That's when a second platform makes sense.

## 13 tools for running app ads

I went through each company's own pages for these.

::: names
:::

## Before the first tap

::: tool claude
best: Reading your reviews and turning them into words
how: Pasting in 80 App Store reviews, mine and my competitors'
Ask Claude what people were trying to do when they went looking for an app like yours. You'll get phrases like "I kept forgetting where I saw it", which is a screenshot headline and also three keywords.
It'll happily invent numbers about search volume, though. Don't ask it for those. That's what the next two tools are for.
+ You don't have to pay for this job
+ Spots one complaint behind twenty wordings
- No idea how many people search for something
- Likes the word "seamless" a bit too much
overall: Overall, it's a smart reader and a bad source for numbers.
:::

::: tool astro
best: Cheap keyword numbers for iPhone apps
how: Splitting my 40 words into "free" and "pay"
Astro shows how popular a search is, with numbers that come from Apple Ads, and how hard it would be to rank for it without paying.
So for Pocket Perch I'd look for easy words to put in the title, and hard ones to buy. "bird log" might be free. "bird identifier" won't be.
+ $9 a month, billed yearly
+ No limit on apps or keywords
- Doesn't touch your campaigns
- Popularity is a score, not a number of people
overall: Overall, for $108 a year I'd get it before the first ad.
:::

::: tool pickfu
best: Choosing the first screenshot
how: Showing two versions to 50 strangers
Everything you pay for lands on that screenshot. PickFu asks real people which of two they'd tap, and they have to write down why.
"I thought it was a game" is the kind of sentence that saves you hundreds of dollars. Fifty answers to a simple question cost about $50.
+ Real people with reasons
+ No subscription
- Choosing in a survey isn't the same as installing
- Asking only bird people costs extra
overall: Overall, it's a cheap argument-ender for a team of two.
:::

## Counting the money

::: tool revenuecat
best: Seeing which ad brought a payer
how: Turning on the Apple Ads connection in week zero
RevenueCat handles the subscription itself, so it knows when a trial becomes a payment. Connect Apple Ads and you can filter your income by campaign and ad group.
It's free until your app makes $2,500 a month. After that it's 1%. For a small app, that's a very fair trade for not building it yourself.
+ From the ad to the yearly payment
+ Free while you're small
- Shows you things, but doesn't change your ads
- You need to add it to the app before launch
overall: Overall, if you sell a subscription, start with this one.
:::

::: tool adapty
best: Subscriptions and Apple campaigns in the same place
how: Looking at cost per payer, keyword by keyword
Adapty does the subscription part as well, and it has its own Ads Manager for Apple Ads on top. So you can see a keyword, what it cost and what it earned on one screen, and change the bid there.
It's one or the other with RevenueCat. If your main plan is Apple Ads for a long time, I'd lean toward Adapty. If you want it simple, the other one.
+ The money sits next to the keyword
+ Free under $5,000 a month in app revenue
- Moving from another subscription tool is real work
- Changes there spend real money
overall: Overall, a strong choice if Apple Ads is your main channel.
:::

::: tool singular
best: The moment you add a second ad network
how: Putting it in the app a month before I need it
With only Apple Ads you can live without this. Add Meta or Google, and both will say that the same install was theirs. Singular is the referee, and it brings costs and income together.
The free plan covers up to 15,000 paid conversions, so a small app may never see a bill.
+ One count for every network
+ A big free plan
- A developer has to add it
- Overkill for a single platform
overall: Overall, install it early, use it later.
:::

## Running it

::: tool appleads
best: The first $900
how: Four campaigns, exact words, low bids
Apple Ads is where the plan above happens. You choose words, set the most you'd pay for a tap, and your app shows up in the App Store's search results.
It can also find words by itself, which is what the discovery campaign is for. Go in once a week and move the good ones.
+ The thumb is already next to the button
+ You can follow a word all the way to a payment
- Only for Apple devices, of course
- It counts installs, so the payers have to come from somewhere else
overall: Overall, there's no better first stop for an iPhone app.
:::

::: tool apptweak
best: Automatic bids without paying for them
how: One rule that lowers bids when installs get too expensive
AppTweak's Campaign Manager is free up to $25,000 a month in Apple Ads spend, and it comes with 10 automation rules. It also puts your normal rank next to your ads.
If you're already first for "bird journal" and nobody else is buying that word, you can stop paying for it. I'd check that before raising any bid.
+ Free for nearly everybody reading this
+ Shows paid and unpaid results together
- The store research part is a separate plan
- Rules need data, and week one doesn't have any
overall: Overall, add it once your campaigns have been running for a month.
:::

::: tool mango
best: Building the App Store campaign by describing it
how: Giving it my keyword list and checking the paused campaign
Punchy Mango connects to ten ad platforms, Apple's among them, and you use it from ChatGPT, Claude or Cursor (now Grok Build). It makes new App Store search campaigns with your app, your keywords and one bid. They're paused, and you say yes before anything changes.
Be clear about what it doesn't do here. It has no install campaigns for Google, Meta or TikTok, and it can't see who paid. You'd put your RevenueCat numbers into the chat yourself.
+ A keyword list becomes a campaign in one conversation
+ Can make pictures and short videos too
- Apple search is the only kind of app campaign it makes
- No negative keywords, so blocking is done at Apple
overall: Overall, good for starting on Apple. For other app campaigns you'll need the platforms themselves.
:::

::: tool aisfapple
best: Developers who'd rather have a free server than a subscription
how: Asking Claude Desktop for my ten worst keywords every Friday
You built an app, so a config file won't scare you. This open source server connects Apple's ads to an AI app on your computer, with 89 tools and sensible brakes. New things start paused, and bigger bid changes have to be confirmed.
You need your own key from Apple, and you're the one who fixes it when it breaks.
+ Free, with a lot of control
+ Has a read-only mode
- Doesn't work in ChatGPT or on the Claude website
- No support desk
overall: Overall, it's the obvious pick for people who like the terminal.
:::

## When Apple isn't enough

::: tool googleappcampaigns
best: Android, with a proper budget
how: Waiting until I can afford $90 a day
You give Google texts, pictures, videos, a bid and a budget, and it puts the ads together and decides where they go. You can ask for installs, or for people who do something inside the app.
Google also says that changing things before you've reached 100 conversions can disturb the learning. So set it up well, then sit on your hands.
+ Reaches Search, Play, YouTube and more
+ Very little to manage
- Needs a real daily budget to learn
- You don't get to choose the places
overall: Overall, it's the first choice for Android and the second step for everyone else.
:::

::: tool metaads
best: Apps that look good in five seconds
how: One screen recording with a robin in it
Nobody on Instagram is searching for a bird app. But some people there really love birds, and Meta is good at finding out who.
You'll have to connect the app properly first, through Meta's own code or a measurement partner. Then I'd run the plainest video possible: hear a bird, tap, it's on the list.
+ Finds people who didn't know they wanted this
+ You can test many short videos
- Install numbers on iPhone are partly estimates
- Needs new videos all the time
overall: Overall, this is month three, not week one.
:::

::: tool capcut
best: Turning screen recordings into ads
how: Cutting my recording to eight seconds and adding captions
Record the app on your phone, in the park, with the wind in it. CapCut cuts it, writes the captions and makes it the right shape.
Show the real app. If the ad has a feature the app doesn't, you'll buy installs that leave within a minute. Watch out with the music as well, because a song in the app isn't automatically okay for ads.
+ The free plan covers the basics
+ Works on the phone you recorded with
- Templates make everybody look the same
- Doesn't run anything
overall: Overall, one honest recording and this app are enough for a month of ads.
:::

## What I'd do with Pocket Perch

- **Before spending:** **RevenueCat** in the app, and a better first screenshot, with **PickFu** as the judge.
- **The first six weeks:** **Astro** for the words and **Apple Ads** for the campaigns, $900 in total. **Punchy Mango** or the **AI Shopping Feeds** server if you'd rather talk to it.
- **Month three:** **Singular**, then **Meta** with real screen recordings.
- **When Android is ready:** **Google App campaigns**, and not a day before you can pay for them.

There's a screen-by-screen walkthrough for the Apple part in my guide on [setting up Apple Search Ads with AI](/blog/how-to-set-up-apple-search-ads-with-ai).

I expect Apple and Google to hide even more settings over the next few years. You'll hand over an app, a budget and a goal. Then the only thing you really bring is the goal, so it should be a good one. "People who pay" is a good one.

Now watch somebody install your app. Not a word from you, remember?
