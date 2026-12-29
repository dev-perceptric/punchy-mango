---
title: How to connect Apple Search Ads to ChatGPT or Claude
keyword: connect apple search ads to chatgpt
kind: How to
live: 2027-01-07T23:38:00Z
desc: Connect Apple Search Ads to ChatGPT or Claude before Apple closes its old API on January 26, with the right role, two ways to sign in, and 11 tools to choose from.
---
On January 26, Apple is switching off the connection that a lot of Apple Ads tools run on.

It's called the Campaign Management API, and Apple is replacing it with a new one, the Apple Ads Platform API. If you're about to connect your App Store ads to ChatGPT or Claude, that's great timing in one way and terrible timing in another. You could spend tonight setting up a tool that stops working in under three weeks.

So before you sign up for anything, send its support team one question: "Are you on the Apple Ads Platform API yet?" A good tool will have an answer ready.

Okay, with that out of the way, the rest is a nice story. Apple Search Ads (it's officially just Apple Ads now) is a small, tidy ad platform. There are keywords, taps, installs and not much else. An AI can really get its head around it.

I'll go over who in your team can give access, the two ways to sign in, a few Apple rules that make reports look strange, and what to ask. After that come 11 tools. Only some of them say which API they use, so I'll point it out where I found it, and you ask the rest.

## Who can give access

Is there an official Apple server for this, like Google and Amazon have? I looked and couldn't find one, and a few of the tool makers below say the same. So you'll need another company in the middle.

Apple is stricter than most about who can invite one. To connect a tool with Sign in with Apple, you need to be an **Account Admin** or a **Campaign Group Manager**. If you're on Read & Write or Read Only, you'll have to ask someone.

When you approve a tool, you choose how much it gets:

- **Read and Write**, for everything
- **Read Only**, for reports
- **Limited Access**, for the campaign groups you pick

I'd choose Read Only for the first month, honestly. With Apple's version of it, the tool can't change a bid even if the AI gets a brilliant idea at 2 am.

And here's the rule that surprises people: each admin or campaign group manager can give access to **only one** third-party provider per account at a time. So if you already approved a tool this way with your login, a second one may need a colleague's. Plan for that before you start comparing four trials on the same afternoon.

## Two ways to connect

### Sign in with Apple

This is the quick one. The tool sends you to Apple, you sign in, choose the access level and you're done. On this list, Opus Growth and Supermetrics both describe it in their docs.

To take it back later, open your **Account Settings** in Apple Ads, go to the **API** tab and revoke the access.

### An API user and three IDs

Most of the other tools use this one. It looks scary, but it's really a lot of copy and paste:

1. **Invite a user in Apple Ads** under User Management, and give it an API role. There's API Account Manager, API Account Read Only, and two limited versions for certain campaign groups.
2. **Accept the invite** with the Apple Account of that same email address.
3. **Get the public key** from your tool. Porter, Hermoso and AdPilot all create it for you, so you don't have to do anything on a command line.
4. **Sign in as the API user,** open Account Settings, then API, and paste the key.
5. **Copy the three IDs** that Apple shows you (client, team and key) back into the tool.

If you can't find where to paste the key, you're probably signed in as the admin. The field only shows up for a user with an API role. Hermoso explains this one in its guide, and I'm grateful, since Apple's own page doesn't make it very clear.

Also, leave that user's role alone once it works. If you change it to a role without API access, the access is gone.

After that, you add the tool to ChatGPT or Claude like any other one. In Claude that's Customize, then Connectors. In ChatGPT it's Plugins, and [this guide](/blog/how-to-connect-google-ads-to-chatgpt) shows each click and which plans can add a tool by its address.

## Why Apple's numbers look odd

Before you accuse your AI of making things up, know these four:

**Some search terms are hidden.** Apple won't name a search that had very few impressions in a day. It groups them as low volume terms instead. If a third of your spend sits in there, the AI can't tell you what those people typed, and neither can Apple. (The new API added a weekly report for low volume terms in December, so that's getting better.)

**There are two kinds of installs.** Tap-through means someone tapped the ad and then installed. View-through means they only saw it. Your cost per install looks better when both are counted, so ask which one you're getting.

**New downloads and redownloads are different people.** Someone who deleted your app in 2024 and came back isn't a new customer, however much your dashboard would like that.

**Search Match isn't a keyword.** It's Apple picking searches for you. When you ask for your best keyword, make sure Search Match has its own line.

## What to ask first

::: prompt A first look at your Apple Ads account
Only read. Don't change bids, budgets or keywords.

1. List the campaigns you can see, with country, daily budget and status.
2. For the last 30 days, show spend, taps, installs and cost per install for each one. Tell me if installs are tap-through or total.
3. Split it into my brand name, competitor names, generic words and Search Match.
4. List search terms with 5 or more installs that aren't exact match keywords yet.
5. List search terms with more than 30 taps and no installs.
6. Tell me how much spend is in low volume terms that you can't see.
:::

Question four is how you grow on Apple. You let Search Match and broad match explore, and then you move the winners to exact match with their own bid. Doing it by hand each week is dull. Asking for the list takes ten seconds.

Then try these when you have a feel for it:

- "Taps are steady but installs dropped. Which product page were people sent to?" If people tap and leave, the ad did its job and your screenshots didn't.
- "What do I pay for people who search my own name, and does anyone else show up there?"
- "Where is my impression share low on words that are popular?" This one needs a tool that reads impression share, and several don't.
- "What does a paying subscriber cost me per keyword?" For that, the tool has to know your revenue.

## 11 tools that connect Apple Search Ads

Everything here is from the companies' own docs and pricing pages. I didn't connect 11 of them to one account. (With Apple's one-provider rule, I'd need a lot of friends.)

::: names
:::

## Made for apps

They know what happens after the install.

::: tool adapty
best: Subscription apps that want to bid on revenue
how: "Which keywords brought in people who paid, and not only installed?"
Adapty handles in-app subscriptions, and it has an Ads Manager for Apple Ads on top. Through its connector, you can ask an AI about campaigns and keywords next to trials, subscriptions and revenue.
That's such a better question than cost per install. A $6 install that subscribes beats a $1 one that leaves the same day.
Its docs warn you that changes are real and spend real money, so keep your AI app set to ask before each action. And it's a whole platform for selling subscriptions. You don't sneak it in on a Friday.
+ Revenue for each keyword
+ Free until your app earns $5,000 a month
+ Has automation rules too
- You need its subscription tools for the full picture
- Takes 1% of tracked revenue once you grow
overall: Overall, look here first if your app sells subscriptions, and skip it if it doesn't.
:::

::: tool adpilot
best: Indie developers who use RevenueCat
how: The free plan for my one app, to find wasted keywords
AdPilot does Apple Ads and nothing else. It connects your ads with RevenueCat and gives ChatGPT, Claude or Cursor about forty tools, with names like "find wasted spend" and "analyze under-delivery".
You set a spending limit, a highest bid and the countries. Inside those limits, it makes the changes you ask for right away, without a second question. I'd feel better with one, so start with low limits. There's a history of changes, and many can be rolled back.
The free plan is read-only and covers one app, which is exactly how I'd want to begin. I couldn't find which Apple API it uses, so ask.
+ Only does Apple Ads, and does it in depth
+ Your own limits on spend and bids
+ Free for one app
- Changes inside your limits don't wait for approval
- You make a key and an API user
overall: Overall, I'd recommend it to any solo developer with RevenueCat.
:::

## They can build and change campaigns

::: tool opusg
best: The easiest sign-in, already on the new API
how: Impression share on my ten best keywords
Opus Growth says it connects through the Apple Ads Platform API, so January 26 shouldn't bother it. And it uses Sign in with Apple, so no keys and no IDs. For this post, that's two big points before we've even started.
It goes deep, too: impression share, search popularity, Apple's recommendations, rejection reasons, custom product pages and Apple Maps ads. Campaigns, ad groups and ads are created paused, and you turn on each level yourself.
There's no free plan, only a trial week, and then it's $49 a month.
+ On Apple's new API
+ No keys to copy
+ Reads impression share and popularity
- Costs $49 a month after the first week
- You need to be an admin or campaign group manager to connect
overall: Overall, it's the safest choice this month, and a very complete one.
:::

::: tool porter
best: Three accounts for free, with editing
how: Keyword and search term reports, then a few negatives
Porter's free plan surprised me. You get three connected accounts, 30 days of history, and it can make changes. It adds keywords and campaign negatives, changes budgets and bids, and creates new campaigns paused.
Its docs also list what it doesn't do, which I wish everyone did. No impression share, no age or gender, no split by country or device, and you can't edit an existing keyword's settings from the chat.
Now the important bit. When I read those docs, they said Porter's actions still use the old API that Apple closes on January 26. They clearly know about it. Just check that it's been switched before you count on it.
+ Free for three accounts, edits included
+ Very honest docs
+ New campaigns start paused
- Was still on the old API at last check
- No impression share
overall: Overall, it's the best free deal here, as long as the move to the new API goes through.
:::

::: tool hermoso
best: Getting Apple reports into a Google Sheet
how: Last week's keywords, added to the same sheet every Monday
Hermoso does a lot of marketing jobs from ChatGPT or Claude, and one of them is Apple Ads, with 44 things it can do there. Campaigns, keywords, negatives, budget orders, impression share and ads on Apple Maps are all in.
What I like is the report part. It pulls the numbers and writes them into a Google Sheet, and reading a report doesn't use credits.
You connect with a key and three IDs, and its guide walks you through every screen. Since it also makes videos, sends emails and posts on social media, you'll have to ignore a lot of buttons.
+ Reports straight into Google Sheets
+ Free to start without a card
+ The clearest setup guide for Apple's keys
- Tries to be everything at once
- Credits for the creative stuff can run out
overall: Overall, it's handy for a small team that lives in spreadsheets.
:::

::: tool synter
best: App teams that also run Google and Meta
how: Free reports first, paused campaigns later
With Synter, reading your Apple results is free, and it can prepare paused campaigns from the $20 Solo plan. It covers the other big ad platforms, so you could compare an install from Apple with one from Google.
Its Apple page names the old API in the headline, or it did when I read it. That could just be an old headline. It could also be a broken report on January 27, so ask before you pay.
+ Reports are free
+ Compare installs across platforms
+ Low price for editing
- Page still mentioned the old Apple API
- Not made for apps specifically
overall: Overall, good value if Apple is one channel of many. Get an answer on the API first.
:::

::: tool mango
best: Making new ads for Meta while Apple brings the searches
how: "What did an install cost me on Apple and on Meta this month?"
Punchy Mango connects Apple Ads together with nine other platforms, in ChatGPT, Claude or Cursor. Most apps don't live on App Store searches alone, so one place for Apple, Meta, TikTok and Snapchat makes sense.
It asks for your yes before each change. On Apple those are pausing, budgets and simple new campaigns, with your app, some keywords and the most you'd pay for a tap. You also set a daily limit for each ad account. And it can make images and videos for the platforms that need them, with the price shown before you agree.
For Apple alone, it's thinner than Opus Growth. There are no search term reports and no negative keywords, and those are what I'd do every week on Apple. It doesn't connect to RevenueCat or Adapty from what I can see either.
+ Apple next to TikTok, Meta and Snapchat
+ Makes video ads for the other channels
+ Asks before it changes anything
- Doesn't show search terms or add negatives
- Nothing about subscriptions or revenue in your app
overall: Overall, pick it for the mix of channels. For App Store keywords alone, there are better ones on this list.
:::

## They're for reports

These read your Apple results and leave the account alone.

::: tool supermetrics
best: Companies with an analyst
how: Weekly tap-through rate, with the bad weeks marked
Supermetrics offers both sign-in types for Apple, and it only reads. There are 117 fields to ask about, and you can put Apple's cost next to your other channels by day.
It's a paid tool after two weeks, and it's meant for teams that report on everything. If Apple Ads is your only channel, that's a big hammer for a small nail.
+ Sign in with Apple works
+ Can't change anything
+ Combines Apple with other channels
- No free plan
- A lot of tool for one ad account
overall: Overall, it's fine if your company already pays for it.
:::

::: tool windsor
best: A free report from a simple account
how: One Apple account on the free plan
Windsor.ai can send Apple Ads data to ChatGPT or Claude, and the free plan includes one source with one account. For "what did I spend and what did I get?", you don't need more.
Its list of things an AI can change covers Google, Meta, TikTok, Microsoft and LinkedIn, but I didn't see Apple in that table. So count on reports only.
+ Free for a single account
+ Quick to understand
+ Also reads analytics and shops
- I found no Apple actions, only data
- Only the last 30 days on free
overall: Overall, it's a decent way to find out if you even enjoy asking an AI about this.
:::

::: tool coupler
best: Putting Apple costs next to your App Store income
how: Ad spend and revenue in one table, by country
Coupler.io has a source for Apple Search Ads, with reports for campaigns, keywords and search terms by country. It sends a copy to ChatGPT or Claude, so the AI never touches the ad account.
The country split is useful for apps. A keyword that's hopeless in the US can be a bargain in Portugal, and an average will never tell you.
+ Search terms by country
+ Mixes with your other data
+ The AI only sees a copy
- You set up a data flow first
- Refreshing by hand on the free plan
overall: Overall, it's good for people who already think in tables.
:::

::: tool markifact
best: Sending an Apple report to Slack by itself
how: A Monday message with installs and cost per country
Markifact's docs show two things for Apple: choose your accounts and get a report. So no changes here, although it does make changes on other platforms.
What makes it interesting is that you can turn the report into a workflow. It runs on its own and lands in Slack or your inbox, and you never have to ask.
+ Reports that arrive by themselves
+ Can't touch your Apple campaigns
+ One tool for lots of platforms
- Apple is one of its smaller connections
- No free plan once the trial credits are gone
overall: Overall, get it for the automation, not for Apple in particular.
:::

## Before January 26 and after

Here's how I'd decide:

- **If you want to connect today and forget about the deadline:** **Opus Growth**. It says it's on the new API already.
- **If your app sells subscriptions:** **Adapty**, or **AdPilot** if you use RevenueCat.
- **If you don't want to pay:** **Porter**, once they confirm the switch.
- **If you live in Google Sheets:** **Hermoso**.
- **If Apple is one of many channels:** **Punchy Mango** or **Synter**.
- **If you only need the numbers:** **Windsor.ai**, or **Supermetrics** if it's already in your company.

And put January 27 in your calendar. Open the chat, ask for yesterday's spend, and compare it with Apple. If it works, you're set. If it doesn't, you'll know why, and you can stop blaming your Wi-Fi.

I think the new API is good news in the long run. It knows more than the old one, and I'd love to see Apple build its own server on top of it. I wouldn't hold my breath, but I'd be the first to write about it.

Good luck out there. May your brand name stay cheap.
