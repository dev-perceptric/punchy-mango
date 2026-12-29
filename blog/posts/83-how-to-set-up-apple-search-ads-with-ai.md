---
title: How to set up Apple Search Ads with AI
keyword: set up apple search ads with ai
kind: How to
live: 2027-01-22T23:55:00Z
desc: Set up Apple Search Ads with AI. Work out your highest bid, sort keywords into four groups, launch paused and clean up weekly, with one app and 12 tools.
---
It's 3:12 in the morning. The baby is asleep, finally. The parent isn't. They're lying there with the screen on the lowest brightness, typing "baby sleep app" into the App Store with one thumb.

They'll tap one of the first things they see. They're not going to compare eleven apps.

That's what Apple Search Ads sells you: the first thing they see, at the moment they're looking for it. (Apple calls it just "Apple Ads" these days, but everyone I know still uses the old name.) And when someone taps, they're already in the store. There's no website in between, no form and no cart. There's a button that says Get.

Compared to other ad platforms, there's not a lot to design. Your ad is your App Store page. So the work is choosing words and prices, and being tidy about it. AI is really useful for that, as long as you've told it one number that only you know.

I'll take one app through the whole setup, from that number to a set of paused campaigns, and then to the ten minutes a week it needs afterwards. There are 12 tools at the bottom.

Keep your voice down, though. He's only just gone to sleep.

## The app

**Nap Ledger** tracks when your baby slept and guesses when the next nap is due. It's free to try, and a subscription is **$29.99 a year**. It's an example I came up with, and a tired one.

After Apple's share, about **$25** of that is left. And let's say one out of ten people who download it ends up paying.

There's $600 for the first month, so about **$20 a day**.

## The number only you know

Ask an AI what to bid and it'll say "$1 to $2, depending on the category". That's a horoscope. Do this instead:

- A subscriber is worth $25 in the first year.
- One in ten downloads becomes a subscriber. So a **download is worth $2.50**.
- Say half of the people who tap also download. So a **tap is worth $1.25**.

And there it is. $1.25 is where you earn nothing and lose nothing. Apple calls this your **max CPT**, the highest you'll pay for a tap. You'll normally pay less than your maximum, but don't count on it.

If you don't know your numbers yet, use a careful guess and write the word GUESS next to it. In four weeks you'll have real ones.

::: prompt What's a tap worth to me?
My app: [what it does]. Price: [subscription or one-time], after Apple's share I keep [amount].
Out of 100 downloads, [x] end up paying. Out of 100 taps on my page, [y] download.

Work out what a download and a tap are worth in the first year. Show the steps.
Then do it again with half as many people paying, so I can see how bad it could get.
Suggest a starting bid with some safety, and say which of my numbers matters the most.
:::

With half as many paying, a tap is worth 63 cents. So I'd start most words at **80 cents** and go from there.

## You've got one ad, and it's your store page

Before we get to keywords, look at the page. Because that's what they'll see at 3:12.

Apple builds the ad from what you already have in the App Store: icon, name, subtitle and screenshots. You don't type a headline. So if your first screenshot says "Welcome to Nap Ledger", that's your ad now.

Ask the AI to look at it like the tired parent would:

::: prompt Three seconds at 3 am
Here are my app's name, subtitle and first three screenshots: [paste or describe].
Someone just searched for "[keyword]". They're tired and give me three seconds.

1. What do they think this app does?
2. What are they looking for that I'm not showing?
3. Write 5 new subtitles, up to 30 characters.
4. Suggest a caption for each of the first three screenshots, up to 6 words. Say what it does for them, not what the feature is called.
:::

"Know when the next nap is due" beats "Smart sleep insights". It isn't close.

You can go further with **custom product pages**. Those are extra versions of your store page that you make in App Store Connect. One could be about twins, for the word "twin baby tracker". Then you choose that page as the ad for these words. I'd leave it for month two, but it's the best trick on this platform.

## Four boxes for your words

Apple recommends sorting your campaigns into four kinds, and I think it's great advice, because it stops you from mixing things up that have nothing in common.

1. **Brand.** Your own name. "Nap ledger". It's cheap, and it keeps other apps from sitting on top of you.
2. **Category.** What it does. "Baby sleep tracker", "nap schedule", "newborn log".
3. **Competitor.** The names of similar apps. These people had something else in mind, so it's harder.
4. **Discovery.** You give Apple a longer leash, and it finds words that you didn't think of.

In the first three, you use **exact match**, and you turn off a thing called **Search Match**. That's Apple picking searches for you.

In Discovery it's the other way around. It gets two ad groups. One has all your words again but as *broad* match. The other has no words at all and Search Match on. And here comes the part that people forget: you add all of your exact words to Discovery as **negative keywords**. Otherwise Discovery just buys the same words again, and you'll never find anything new.

That's a lot of lists that have to fit together. Which is why I'd let the AI do it.

::: prompt Fill the four boxes
My app: [paste the App Store text]
Similar apps: [names]

Make keyword lists for: brand (up to 5), category (up to 25), competitor (up to 10).
Think of what people type in the App Store, so 1 to 4 words, sometimes misspelled.
For the category words, mark how likely it is that this person wants MY app: high, medium, low.
Then make the lists for Discovery: the same words as broad match, and all of them as exact negatives.
Also suggest negatives for things we aren't: [for example white noise, sleep music, baby monitor].
Say it openly if you don't know how popular a word is.
:::

It *doesn't* know how popular they are, by the way. A normal chat has no idea what people type into the App Store. Apple shows you suggestions and popularity in Apple Ads itself, and some of the tools below can read them.

For Nap Ledger with $20 a day, I wouldn't even run all four. The competitor box can wait. So:

- **Brand:** $2 a day, bid 80 cents
- **Category:** $12 a day, 15 words, bid 80 cents, and up to $1.10 for the "high" ones
- **Discovery:** $6 a day, bid 60 cents

One country only. Yes, you could tick forty. But then you'd have a budget of 50 cents per country, and screenshots in the wrong language.

## Set it up without starting it

In Apple Ads, the order goes like this: choose the app, choose where the ad appears (take **search results**), the countries, a name, the daily budget. Then the ad group with its bid, Search Match on or off, the words, and who should see it.

About that last one: leave it at everyone. Apple says itself that narrowing it down means fewer people see you.

Two details about the money:

**The daily budget is an average.** Apple can spend more on a good day. Over a month it won't go beyond 30.4 times your daily amount. For us that's $608.

**Paused really has to mean paused.** If you create a campaign before you've added a credit card, it starts running *by itself* as soon as the card is in, unless you set it to paused. That's the sort of thing you find out by accident, from your bank.

::: prompt Three campaigns, all sleeping
Create three search results campaigns in Apple Ads for my app [name], only in the United States. Status: paused, every one.

Brand: $2 a day. Exact match, Search Match off. Words and bids: [list]
Category: $12 a day. Exact match, Search Match off. Words and bids: [list]
Discovery: $6 a day. Two ad groups. "Broad": all words as broad match, Search Match off, bid $0.60. "Search Match": no words, Search Match on, bid $0.60. Add all the exact words as exact negatives.

Audience: everyone. No end date.
Before you start, tell me what you can't set. Afterwards list each campaign with its status, budget, Search Match setting and number of words.
:::

::: chat Sample chat, invented at a normal time of day
You: Are they all asleep?
Claude: Yes, all three are paused. One thing doesn't fit your plan: Search Match is on in the Brand campaign.
You: Turn it off there, please.
Claude: It's off. Brand has 3 words, Category 15, and Discovery has the same 18 as negatives.
:::

That Search Match check is the one to remember. If it's on in Brand, you're buying random searches and calling them "brand". Your brand numbers look terrible, and you don't know why.

## The short way, and when I'd take it

Apple has a type of campaign called **Maximize Conversions**. You tell it what a download may cost, and it does the rest. It picks the searches and sets the bids. You don't sort any words.

If your evening is short, do that. You can set it up in Apple Ads by yourself, probably faster than you can explain the four boxes to an AI. For Nap Ledger the target would be $2.50 per download, or a little less.

Apple says to give it a budget for at least **five downloads a day**, so about $12.50 for us, and to let it run for two weeks before you judge.

What it can't do is tell a parent who pays from someone who deletes the app in the morning. It's aiming for downloads. So I'd see it like this:

- **One app, one country, not much time:** Maximize Conversions, by hand, no extra tool.
- **You want to know which *words* bring subscribers:** the boxes, with AI.

## Ten minutes, once a week

Leave it alone for the first week. After that, get the **search terms** and go through them with your AI:

1. **What did Discovery find?** Words that brought downloads at a good price move to Category as exact. And they go into Discovery as negatives. Both steps, every time.
2. **What costs money and brings nothing?** "White noise" with 14 taps and no download is a negative now.
3. **Who's thirsty?** If a good word hardly gets shown, your bid is too low. Raise it by 10 or 15 cents.
4. **Did anyone subscribe?** Apple counts downloads. It doesn't see who paid. For that you need your subscription service, or one of the tools below that joins the two.

The fourth one is the whole game. I can easily imagine that "baby tracker" gets lots of cheap downloads and "nap schedule 4 month old" gets six, and that the six all pay. They're having a very specific night.

And don't *remove* a campaign to tidy up. Apple doesn't let you bring it back. Pause it.

## Before you connect a tool, ask one question

Apple has replaced the technical connection that tools use for its ads, and the old one shuts down on **January 26, 2027**. A tool that hasn't moved to the new one, the **Apple Ads Platform API**, stops working. So write to support and ask, "Are you on the Platform API?" It takes a minute. I've marked the ones below where I'd ask.

You'll also need the right login. Most of these want an API key that you create in Apple Ads. A few let you sign in with Apple, which is a lot nicer.

## 12 tools for setting up Apple Search Ads

I read each one's pages for what it can do on Apple and how it logs in. What I haven't done is run an app through all of them.

::: names
:::

## They build the campaigns

::: tool opusg
best: Setting up the boxes without touching an API key
how: I'd sign in with Apple, paste my lists, and get the three campaigns paused.
This is the easiest way in that I found. Opus Growth lets you use Sign in with Apple, so there's no key to create at midnight. It's on the new API, and it can do campaigns, ad groups, words, negatives and bids.
It also shows you Apple's own suggestions for words, so your list doesn't depend on what an AI made up.
+ No keys and no certificates
+ Covers everything in our setup
- $49 a month is a lot next to $600 of ads
- You only get a week to try it
overall: Overall, my first choice if you'd like to be done today.
:::

::: tool hermoso
best: Pasting in a long list of words
how: I'd put all three lists in one spreadsheet and let it sort them into the campaigns.
Hermoso can add words in bulk, and negatives too, so the "same 18 words in Discovery" part goes quickly. It can also check how popular a word is before you bid on it.
You connect with a key, and the guide goes step by step. Managing ads doesn't use up credits.
It'll offer you videos and emails and a hundred other things. Just say no.
+ Quick with long lists
+ You can start on the free plan
- Takes some patience to connect
- Does so much that it's easy to get lost
overall: Overall, great value if you don't mind making a key.
:::

::: tool sprites
best: Correcting a bid right before it goes out
how: I'd let it suggest bids and then type my own number on the card.
In Sprites every change shows up as a little card, with the old value and the new one, and you can edit it before you say yes. For a platform where everything is about 80 cents or $1.10, that's exactly what you'd want.
The price goes from $29 to $99 depending on your business, and I couldn't tell which one I'd get. The trial is a dollar.
+ You change the number, and not the prompt
+ Helps with creating the key
- It isn't clear what you'll pay
- More useful after the setup than for it
overall: Overall, the best feeling of being in charge.
:::

::: tool mango
best: One simple App Store campaign and nothing more
how: I'd make the Category campaign with it, one bid for all 15 words, paused.
Punchy Mango can make a new App Store search campaign with your app, your words and a single bid. You confirm it, and it's off until you switch it on.
So it does one of our boxes well. It doesn't do Discovery, because it can't add negatives or read search terms, and the weekly routine lives from those. And you can't give your best words a higher bid when you create it.
I'd only use it here if I were already running Meta or TikTok with it, though it doesn't make app campaigns on those.
+ Quick for a plain first campaign
+ A yes from you before each step
- Discovery is out, since it can't add negatives
- One bid for all of the words
overall: Overall, okay for a first try. For the four boxes, pick Opus Growth or Hermoso.
:::

::: tool synter
best: Apps that advertise in lots of places on a small budget
how: I'd check in with support first, then use it for the Category campaign.
Synter starts at $20 a month and works with a very long list of ad platforms, with Apple being one. New campaigns are paused, and it can read back what's there.
Its page about Apple still mentioned the old connection when I read it. So this is one of the tools where you send that question.
+ Low monthly price
+ Handy if you're on many platforms
- Ask about the new API first
- Apple isn't where it's strongest
overall: Overall, a maybe, and it becomes a yes if support has a good answer.
:::

## They know who paid

::: tool adapty
best: Raising bids for words that bring subscribers
how: I'd set one rule: lower the bid if a word has cost $25 and nobody has subscribed.
Adapty runs the subscriptions in your app, so it knows about the parent who paid. It connects that to the word they typed, and you can make rules from it.
That's the answer to question four, all in one place. You do need to have your subscriptions there, and that means work in your app's code.
It's free up to $5,000 a month in app income, and then 1%.
+ Money for each word, and not just downloads
+ Rules that follow the money
- You need to build it into the app
- The 1% grows with you
overall: Overall, if you haven't launched yet, start with this and thank yourself later.
:::

::: tool adpilot
best: One person, one app, RevenueCat
how: I'd connect it for free and ask "which words paid for themselves?"
AdPilot does Apple Ads and nothing else. If you use RevenueCat for your subscriptions, it puts both together and answers in normal sentences.
With the $29 plan it can also make changes, and it does so without asking each time, inside limits that you've set. So set the highest bid to $1.25 before you do anything else.
+ Free for looking
+ Made for tiny teams
- Changes happen without a yes, so your limits matter
- Its strengths need RevenueCat
overall: Overall, the one I'd want on my phone at 3 am.
:::

## They're free, if you're technical

::: tool aisfapple
best: Developers who'd like to script the whole setup
how: I'd keep dry-run on until the plan looks right, and then let it build.
You made an app. You can probably install this. It's open source, it has 89 tools for Apple's new API, and new things start paused. If a bid goes up by more than 20%, it asks you again.
It runs in apps on your computer, like Claude Desktop or Cursor (now Grok Build).
+ Everything's possible, for $0
+ Good brakes
- No ChatGPT, no website
- You're the support team
overall: Overall, for a developer with one app, it's hard to argue with.
:::

::: tool zelentsov
best: People who are scared of their own scripts
how: I'd use it to find words I'm missing, and leave changes switched off for a month.
It's another open source one, and it's careful to a degree that I find adorable. It only reads until you say otherwise. After that, every change needs a preview first, and the preview is only good for a few minutes.
You install it with Homebrew, and it's written for the new API as well.
+ Very hard to make a mistake with
+ Easy to install, by developer standards
- One person maintains it
- Slow if you've got 200 changes
overall: Overall, perfect for an app with a small budget and a nervous owner.
:::

## They help you look

::: tool porter
best: Search terms every week, for nothing
how: I'd open it on Mondays and go through the four questions.
Porter Metrics gives you three accounts for free, and it reads your words and search terms. It can also make a few changes, like adding negatives.
Its help pages still described the old connection when I looked. Reading and changing may not be on the same one, so ask about both.
+ Free, and enough for one app
+ Search terms included
- Get an answer about the new API
- Remembers only 30 days on the free plan
overall: Overall, a good free habit, once you've checked that it'll last.
:::

::: tool markifact
best: Reports that put Apple next to Meta and TikTok
how: I'd ask it once a month where a download was cheapest.
On Apple, Markifact only reads. So it won't build your boxes. I'm mentioning it because lots of apps advertise on other platforms too, and there it *can* build things.
For Apple alone, $79 a month is far too much.
+ Apple and the other platforms in one answer
+ Already on the new connection
- Can't change anything on Apple
- Priced for bigger teams
overall: Overall, only if Apple is a small part of what you do.
:::

## And Apple itself

::: tool appleads
best: The one-hour version of all this
how: I'd run Maximize Conversions here for two weeks, to have something to beat.
You can do the whole thing in Apple Ads for free. It suggests words, shows you how popular they are, and it has the automatic campaign that I'd recommend to anyone with little time.
It gets tedious when you copy words from box to box. And it'll never tell you who subscribed.
+ Free, and nothing to connect
+ Automatic campaigns that are easy to start
- Moving words around is boring work
- It stops counting at the download
overall: Overall, everyone should start here. A few people never need to leave.
:::

## What I'd do for Nap Ledger

Week one: **Apple Ads** by itself with a Maximize Conversions campaign, while I fix the first screenshot.

After that I'd build the boxes. With **Opus Growth** if I want it to be easy, with **aisfapple's open source server** if I'm the developer anyway, and with **Hermoso** if I've got a long list. For knowing who paid, it's **AdPilot** if you're on RevenueCat, and **Adapty** if you're still choosing. **Punchy Mango** is fine for one simple campaign if it's already doing your other ads.

I've also written about [the best Apple Search Ads MCP servers](/blog/best-apple-search-ads-mcp-servers) if you'd like more to choose from.

My guess is that sorting words into boxes will go away at some point. Apple is clearly moving toward "tell us what a download is worth and we'll do it". But then the number is *all* that's left. And most people I read about don't know theirs.

So do the sum tonight. You might be up anyway.
