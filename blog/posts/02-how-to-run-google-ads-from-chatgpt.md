---
title: How to run Google Ads from ChatGPT
keyword: run google ads from chatgpt
kind: How to
date: 2026-12-29
desc: How to connect Google Ads to ChatGPT, find wasted spend and build a campaign, plus 12 tools that make it work.
---
You can run your Google Ads from ChatGPT now, and I don't think enough people know about it.

I'm not talking about asking it to write headlines. I mean ChatGPT opening your actual account, telling you which campaign is wasting money, and pausing it when you say so.

Google Ads is a lot. There are menus inside of menus, and half of them seem to exist so you'll raise your budget. So being able to type "what's costing me money without bringing in calls?" and get a straight answer is kind of a big deal.

In this post I'll go over how to set it up, what to ask, where ChatGPT tends to mess up, and 12 tools that can connect the two.

If you already know how all of this works and just want the tools, feel free to skip ahead.

## Can ChatGPT run Google Ads?

Yes, but not by itself. On its own, ChatGPT knows a lot about Google Ads and nothing about your Google Ads. Ask it why your clicks got more expensive and it'll give you eight reasons that could be true for anyone.

To get real answers, you need to connect your account with an app. You'll see these called plugins, connectors or MCP servers. MCP stands for Model Context Protocol, and it's basically a standard way for AI apps to talk to other tools.

Once that's connected, ChatGPT can do things like:

- Check what you spent and what you got for it
- Find ads that were rejected or that link to a broken page
- Pause campaigns and change budgets
- Build a new search campaign with keywords and ads
- Find searches you should stop paying for (with some tools)

## How to connect Google Ads to ChatGPT

I'll use Punchy Mango for this walkthrough because the free plan covers one ad account and it asks before every change. Most of the other tools on this list work in a similar way.

1. **Open ChatGPT on your computer.** Go to chatgpt.com/plugins. This part doesn't work from your phone.
2. **Click the plus button and choose "Add custom MCP server".** Call it Punchy Mango and paste `https://punchymango.com/mcp` as the server URL. Leave authentication on OAuth.
3. **Check the box that says you understand, then create it.** ChatGPT shows you a warning here. Do read it, since you're connecting something that can spend money.
4. **Install it and sign in.** You'll get a 6-digit code by email, so there's no password to make up.
5. **Ask ChatGPT to connect your Google Ads.** It gives you a link, you sign in on Google's page, and you pick the account.
6. **Ask it something you already know the answer to.** Like "how much did I spend last week?" If it matches what you see in Google Ads, you're good to go.

Check your ChatGPT plan before you start. OpenAI says adding your own MCP server is for Business, Enterprise and Edu, and at work your admin might need to allow it first. If you don't see the "Add custom MCP server" button, you can connect the same link in Claude, and the free plan works there. Better to find that out before you block off an afternoon for it.

## What to ask first

Don't start by changing things. Spend the first week just asking questions.

Let's say you run a boiler repair company in Leeds (I'm making this one up). You spend about £40 a day on Google and you're getting fewer calls than last month. Here's how that could go:

::: chat Sample chat with made-up numbers
You: @mango check my Google Ads for the last 30 days. What’s costing me money without bringing calls?
Mango: Your campaign “Boiler repair” spent £1,190 and brought 31 calls, so about £38 each. The ad group “Boiler installation” spent £310 of that and brought 1. One ad also sends people to a page that no longer opens.
You: Pause that ad group, and send the broken ad to dorasboilers.example/repairs instead.
Mango: Both changes are ready and nothing is sent yet. 1. Pause the ad group “Boiler installation”. 2. Change the link on the ad “Boiler broken today?”. Shall I send them?
:::

That broken page could've been sitting there for weeks. It's not something you'd notice unless you clicked on your own ad.

But look at who made the call on the installation ads. ChatGPT only knows they brought in one call. You might know that one installation job pays for the whole month. So always read what it's suggesting and don't just say yes to everything.

## Two prompts you can copy

If you're only going to save two things from this post, save these. The first one works even if you never connect anything.

::: prompt Prompt for writing Google search ads
You write Google search ads for [business], which sells [product or service] in [place].

Use only these facts:
[prices, delivery times, guarantees, opening hours]

People will see this ad when they search for: [3 to 5 searches]

Write 15 headlines of 30 characters or fewer and 4 descriptions of 90 characters or fewer.
- Put the search words in at least 4 headlines.
- Put a real fact or number in at least 5 headlines.
- Every headline has to make sense next to any other one, because Google mixes them.
- Show the character count after each line.
If you need a fact I haven't given you, write [CHECK: what's missing].
:::

The facts are what make this work. Without them you'll get "Quality You Can Trust" and 14 more just like it.

The second one is for building a campaign once you're connected:

::: prompt Prompt for building a Google search campaign
Build a Google search campaign for [business]. Keep it paused.

Selling: [one product or service]
Where: [city, region or country]
Landing page: [link]
Budget: [amount] a day
Success means: [a call, a form, a sale]

Before you build it, show me:
1. The keywords you'd use, and which searches each one should catch
2. The headlines and descriptions
3. Anything you had to guess
Wait for my yes before you make anything.
:::

Read the guesses first. That's where it'll tell you it assumed you're open on Sundays.

## Where ChatGPT gets Google Ads wrong

It's really good at this, but it's not perfect. Here are some things to watch out for:

- **It judges too fast.** Four days without a sale might just be bad luck. Ask it how many clicks it's looking at.
- **It trusts your tracking.** If your website counts every form twice, you'll get very confident advice based on numbers that are wrong.
- **It loves adding keywords.** On a small budget, ten good ones will do more for you than 80 okay ones.
- **It doesn't know how daily budgets work in practice.** Google can spend up to twice your daily budget on a busy day and evens it out over the month. That's normal, so don't panic.

Okay, now let's get into the tools.

## 12 best tools for running Google Ads from ChatGPT

These are the tools I'd look at, based on their docs, websites and pricing pages (I haven't run a live account through all 12). All of them work with ChatGPT:

::: names
:::

Let's go over each one.

::: tool mango
best: Checking and fixing small accounts with approvals
how: A quick check every Monday, exactly like the example above
Punchy Mango is an AI agent for paid ads that works in ChatGPT, Claude and Cursor. For Google, it checks your campaigns, finds broken links and rejected ads, changes budgets and wording, and builds search campaigns with your keywords.
Everything waits for your yes, and new campaigns are made paused. There's also a daily limit on the account that ChatGPT can't change.
The big thing it's missing is search terms. It can't show you what people typed or block the bad ones, so you'd still do that in Google Ads or with Opus Growth.
+ Asks before every change
+ Same chat works for Meta, TikTok and seven others
+ Free plan for one ad account
- Can't add negative keywords
- Only builds search campaigns on Google
overall: Overall, it's a great place to start if Google is one of a few places you advertise.
:::

::: tool adspirer
best: Researching keywords and building campaigns
how: Starting a new search campaign from a two-line brief
Adspirer is already in ChatGPT's app store, so you just search for it, connect and sign in. That makes it the easiest one here to set up.
It's great at building. It finds keywords, groups them, writes the ads and leaves the campaign paused. If you're starting from an empty account, I'd try this one first.
You get 15 free tasks a month. That goes quickly when you're having fun with it, so save them for a real campaign.
+ Easiest install on the list
+ Keyword research is built in
+ Campaigns are created paused
- Task limits on every plan
- You need to pay yearly for the listed prices
overall: Overall, Adspirer is the one I'd pick for launching something new.
:::

::: tool googlemcp
best: Developers who want the free official option
how: Asking really specific questions about my data
Google has its own MCP server for Google Ads. It's free, open source, and it can answer super detailed questions about your account.
The catch is the setup. To use it with ChatGPT you have to host it yourself, which means a Google Cloud project, Python and a sign-in screen. If you read that and thought "easy", go for it.
It's also mostly for reading. You can add negative keywords and labels, but you can't create a campaign or change a budget.
+ Free and made by Google
+ Very detailed answers
+ Can add negative keywords
- You have to host it yourself for ChatGPT
- Can't build campaigns or change budgets
overall: Overall, it's awesome if you're technical, and a headache if you're not.
:::

::: tool adkit
best: Reviewing every change as a draft
how: Having it find search terms that never convert
AdKit connects ChatGPT to Google Ads and eight other platforms. Whatever ChatGPT wants to change becomes a draft in AdKit first. On a new project ChatGPT can also publish it when you tell it to. Pick "Draft only" in the settings if you'd rather do that part yourself.
It can also use Keyword Planner and Search Console to check its ideas, which is nice because ChatGPT might otherwise guess the search volumes.
+ Every change starts as a draft
+ Checks ideas against Keyword Planner
+ You set access per account
- ChatGPT can publish until you switch it to "Draft only"
- 7-day trial and no free plan
overall: Overall, it's one extra setting, but you'll sleep better.
:::

::: tool pipeboard
best: People who already know Google Ads really well
how: Changing things that would take me 12 clicks
Pipeboard gives ChatGPT access to almost everything in Google Ads. Bids, assets, schedules, you name it.
It doesn't suggest much by itself. You need to know what to ask for. But if you do, it's so much faster than clicking around.
+ Access to nearly every setting
+ Has a read-only option
+ Unlimited use from $29.90 a month
- No recommendations
- 30 free runs a week isn't a lot
overall: Overall, go with Pipeboard if you know Google Ads and you're just tired of the interface.
:::

::: tool opusg
best: Cleaning up search terms
how: Blocking bad searches once a week, right from the chat
Opus Growth is in ChatGPT's plugin list and it does the thing Punchy Mango can't. It reads your search terms, picks out the ones that make no sense for you, and shows you the list before it blocks them.
For a small Google account, this might be the most valuable 10 minutes of your week.
+ Great with negative keywords
+ Tells you what it left out and why
+ Trial doesn't need a card
- $49 a month to start
- One Google account on that plan
overall: Overall, if most of your budget is on Google, this one is easy to justify.
:::

::: tool groas
best: Getting one job done without a subscription
how: A one-time check on an account I've ignored for months
groas works in ChatGPT and charges you per job. You see the cost first, and if you don't use it you don't pay.
It can also run Google Ads on autopilot if you give it a goal. I'd be careful with that on a small budget, and I'd look at the log every few days.
+ No monthly fee
+ Shows the price before each job
+ Can improve your landing pages too
- A busy month can get expensive
- Autopilot needs clear limits
overall: Overall, it's perfect for the "I just need someone to look at this" moment.
:::

::: tool superscale
best: Google campaigns that need images and videos
how: Making visuals for a Performance Max campaign
Superscale makes ads and runs them on Google and Meta from inside ChatGPT. If you're only doing text ads on search, you don't need it.
But Performance Max campaigns want images and video, and most small businesses don't have any. That's where this comes in.
+ Makes images and videos
+ You publish when you're ready
+ Free credits every day
- Overkill for text ads
- Asking about your account uses credits too
overall: Overall, it's a creative tool first and a Google Ads tool second.
:::

::: tool paidsync
best: Knowing which problem to fix first
how: Fixing the top three things on the list and ignoring the rest
PaidSync audits your Google account and ranks everything by how much money you'd save. Wasted searches, tight budgets, weak ads, it's all in one list.
You can use it in ChatGPT, but the approval cards and the undo button are at their best in the PaidSync app. So you might end up using both.
+ Sorted by money saved
+ Undo for a lot of changes
+ 100 free tasks a month
- $99 a month after the free plan
- Works better in its own app
overall: Overall, the free plan alone makes it worth connecting.
:::

::: tool windsor
best: Asking questions about your data on a budget
how: Comparing what Google says I sold with what my store says
Windsor.ai connects more than 350 data sources to ChatGPT. It started as a data tool, and now you can also pause campaigns, change budgets and launch ads.
At $19 a month for three sources, it's the cheapest paid plan here. Just know that it gives you answers and not so much advice.
+ Only $19 a month
+ Combines ads with store and analytics data
+ Has its own ChatGPT app
- Doesn't tell you what to fix
- Three sources on the first plan
overall: Overall, it's a great pick if your main question is "are these numbers right?"
:::

::: tool supermetrics
best: Teams that already use Supermetrics
how: Asking follow-up questions about the monthly report
Supermetrics is the OG of marketing data. A lot of companies already use it to fill their spreadsheets and dashboards, and now it works in ChatGPT too.
You can ask about your campaigns and then move budget or pause something. If your team already pays for it, try this before you buy anything else.
+ Same numbers as your reports
+ Can move budget from the chat
+ 14-day trial with no card
- One user and two sources on Starter
- Pricey next to Windsor.ai
overall: Overall, it makes a lot of sense if you have it and not much sense if you don't.
:::

::: tool optmyzr
best: PPC professionals with a lot of accounts
how: Writing a rule once and running it on every client
Optmyzr is a full PPC platform with its own AI assistant, and it has an MCP connection so ChatGPT can use it.
The part people love is the Rule Engine. You write something like "if a keyword spends $80 with no sale, pause it" and it runs on a schedule. It takes a while to learn, and honestly, if you have one campaign it's way too much tool.
+ Rules that run on their own
+ Really deep Google Ads features
+ 14-day trial with no card
- Steep learning curve
- Price depends on how much you spend
overall: Overall, this is the pro option. You'll know if you're the person it's for.
:::

## Should you run your Google Ads from ChatGPT?

I'd say yes, as long as you're the one approving things.

Here's how I'd choose a tool:

- Go with **Punchy Mango** if you want simple checks and approvals across a few platforms.
- **Adspirer** if you're starting from scratch.
- **Opus Growth** if wasted searches are your problem.
- **PaidSync** if you want to be told what to fix first.
- **Windsor.ai** if you mostly have questions.
- **Google's own server** if you're a developer.
- **Optmyzr** if this is your full-time job.

Start with one account, only ask questions for a week, and then let it make small changes. If it saves you from paying for one bad ad group, it already paid for itself.

And if you're running ads on Facebook too, I wrote a separate guide on [how to run Facebook ads from ChatGPT](/blog/how-to-run-facebook-ads-from-chatgpt). Same idea, but there the ads matter a lot more than the settings.

Now go find out what you've been paying for.
