---
title: How to run Facebook ads from ChatGPT
keyword: run facebook ads from chatgpt
kind: How to
date: 2026-12-29
desc: How to connect Facebook ads to ChatGPT, come up with better ads, launch them safely, and 11 tools that make it work.
---
Facebook ads used to be all about the targeting.

You'd find some super specific audience, like dog owners who also follow three camping brands, and you'd feel like a genius. That doesn't really work anymore. Meta looks at your ad and figures out who to show it to, and it's usually better at it than you are.

So now it's about the ads. The business with 12 different ads will usually beat the one with a single ad and a perfect audience.

And you know what's really good at coming up with 12 different ads? ChatGPT.

But here's the part a lot of people miss. You can also connect it to your ad account, so it launches those ads and tells you on Thursday which ones are working. No Ads Manager with 40 columns.

In this post I'll show you how to set it up, two prompts you can steal, and 11 tools that connect ChatGPT to Facebook. Everything here works for Instagram too, since both run from the same ad account.

## Can ChatGPT run Facebook ads?

Yes. By itself it can write your ads and make images, and then you copy everything into Ads Manager like it's 2023.

If you connect it to your Meta account with an app, it can do the rest too. It can see how your ads are doing, build campaigns, pause the bad ones and change budgets.

I'd start with just the first part. It's free, it takes 10 minutes, and it'll tell you if you even like working this way.

## Start with your reviews

The reason most AI ads sound the same is that people type in "write me a Facebook ad for my backpack". What's it supposed to do with that?

Give it your reviews. Your customers have already told you why they buy and what they were worried about, in their own words. You really don't need to be more creative than that.

::: prompt Prompt for finding ad ideas in your reviews
Here are reviews from customers of [business], which sells [product].

[paste 15 to 30 reviews, with names removed]

1. List what people were worried about before buying.
2. List the exact words they use for the problem and the result.
3. Write 6 Facebook ads. Each one uses a different worry or result from the reviews.

For each ad give me:
- Text of 2 to 4 short sentences, with the main point in the first line
- A headline of 5 to 7 words
- What the picture or video should show
Don't use facts that aren't in the reviews or below:
[price, delivery, guarantee]
:::

Six ads about six different worries will teach you something. Six versions of "Discover the difference" won't.

## How to connect Facebook ads to ChatGPT

I'm using Punchy Mango for these steps since it has a free plan and asks before it does anything. If you go with a different tool from the list, it'll look pretty similar.

1. **Make sure you can manage the ad account.** If a freelancer or an old agency set it up, check who owns it. This is where a lot of people get stuck, and no app can fix it for you.
2. **Open chatgpt.com/plugins on a computer.** Click the plus button and pick "Add custom MCP server". (MCP is just the standard that lets AI apps talk to other tools.) OpenAI says this is for Business, Enterprise and Edu plans. If you don't see the button, use the same link in Claude, where the free plan works too.
3. **Name it Punchy Mango** and paste `https://punchymango.com/mcp` as the server URL. Keep OAuth, check the box that says you understand, and create it.
4. **Install it and sign in** with your email and the 6-digit code you get.
5. **Ask ChatGPT to connect Meta.** You'll get a link to sign in with Facebook and choose the ad account. Start with one.
6. **Test it.** Ask "which ads ran yesterday?" and compare it with Ads Manager.

That's it. You only have to do this once.

## What it looks like in practice

Say you sell a hiking backpack for $140. You have $30 a day, and the same ad has been running since June.

You paste in 24 reviews. It turns out people worry about three things: will it hurt after a few hours, is it really waterproof, and does it fit under a plane seat. Nobody says anything about "premium materials", which is what your June ad was all about.

So you make six ads, two for each worry. Then you ask for the campaign:

::: chat Sample chat with made-up numbers
You: @mango make a paused Meta campaign for the backpack. Sales, US only, age 25 to 60, $30 a day. Use the plane seat picture and this text first.
Mango: It’s ready to look at. Campaign “Backpack, plane seat”, sales, United States, age 25 to 60, $30 a day, one ad, link fernway.example/backpack. It’ll be made paused. Shall I send it?
You: Yes. Then add the other five ads to the same ad set.
Mango: The campaign is made and paused. The five ads are ready, and they’re paused too. Shall I send them?
:::

Now open Ads Manager and see how each ad looks on a phone before you turn it on. ChatGPT can't really see that your text is covering half of the backpack.

And then comes the hardest part. Don't touch it. Meta wants about 50 results a week per ad set before it settles down, and if you change something every morning, it starts learning all over again. Give it until Thursday.

## A prompt for your weekly check

You only launch once. Checking is what you'll do every week, so this is the prompt I'd save:

::: prompt Prompt for a weekly Facebook ads check
Check my Meta ads for the last 7 days and compare them with the 7 days before.

Tell me:
1. What I spent, what I sold and the cost per sale
2. Which 3 ads did best and what they have in common
3. Which ads spent more than [your target cost] without a sale
4. Any rejected ads, broken links or tracking problems

Then suggest no more than 3 changes, with the reason for each. If there isn't enough data to be sure, say so and suggest nothing. Don't change anything until I say yes.
:::

The "suggest nothing" part matters more than it looks. AI wants to be helpful, so if you ask for ideas, you'll get ideas, even when the right answer is to leave it alone.

## Mistakes ChatGPT makes with Facebook ads

A few things to look out for:

- **It makes up claims.** "Loved by thousands" sounds great until someone asks you to prove it.
- **It gets too personal.** Meta doesn't let you suggest that you know something about the reader, like their weight or their debt. "Struggling with your weight?" can get you rejected.
- **It picks winners too early.** Two sales isn't a winner. Ask how many each ad has.
- **It wants to narrow your audience.** That was good advice in 2019.

Now let's get into the tools.

## 11 best tools for running Facebook ads from ChatGPT

Here are the best tools that connect ChatGPT to Facebook ads. I picked them based on their docs, websites and pricing, and I haven't run live campaigns through every one:

::: names
:::

Okay, let's go over each one.

::: tool mango
best: Making the ad and launching it in the same chat
how: Exactly like the backpack example, one worry at a time
Punchy Mango is an AI agent for paid ads that lives inside ChatGPT (and Claude and Cursor). You ask it for a picture or a video, you see what it costs, and then it goes straight into a paused Meta campaign.
It can also fix ads that are already running, like changing the text or the link, and it'll tell you if something got rejected or if your tracking looks off.
For targeting you get country, age and interests. It can't build an audience out of your customer list, so if you do a lot of retargeting that way, you'd still need Ads Manager.
+ Makes images, video and voice
+ Can edit live ads
+ Daily limit that only you can change
+ Free plan for one ad account
- No customer list audiences
- New campaigns start with one ad and you add the rest
overall: Overall, if your problem is getting from idea to live ad, this is a really quick way to do it.
:::

::: tool metamcp
best: Going straight to the source
how: Building audiences and running proper tests
Yes, Meta has its own MCP server now. It can build and edit campaigns, handle audiences and catalogs, run tests, and you can make your account read-only or set up approvals on Meta's side.
It has the deepest access you can get, but it's still rolling out, so your account might not have it yet. And to use it with ChatGPT, Meta's developer guide asks you for an app ID. If you've never made a Meta app, well, good luck with your afternoon.
+ Made by Meta
+ Covers audiences, catalogs and tests
+ Safety rules live in your own account
- Not available for everyone yet
- Can be technical to set up
- Only does Meta
overall: Overall, check if your account has it. If it does and you're a bit technical, try it before you pay for anything.
:::

::: tool adspirer
best: Going from a quick brief to a full campaign
how: Describing the product and letting it do the setup
Adspirer is in ChatGPT's app store, so it takes about a minute to install. You tell it what you're selling and who it's for, and it builds the Meta campaign and leaves it paused.
It also remembers your rules. So if you never want to spend more than $50 a day or you hate emojis, you only have to say it once.
+ Super easy to install
+ Remembers your rules
+ Free plan with 15 tasks a month
- Task limits on every plan
- Better if you bring your own images
overall: Overall, it's probably the easiest one to get started with.
:::

::: tool pipeboard
best: Agencies that build Meta campaigns all day
how: Editing 50 ads at once from one sentence
Pipeboard is a Meta Business Partner and Meta is where it started, so it goes really deep. If you can do it in Ads Manager, you can most likely do it here.
For one small shop it's too much. For someone with 20 clients, the bulk editing on the $99 plan could save you days every month.
+ Covers almost everything in Ads Manager
+ Bulk edits on Premium
+ Spending caps
- Doesn't make ads
- You need to know what to ask for
overall: Overall, it's the best option here if you do this for a living.
:::

::: tool adkit
best: Keeping an eye on competitors while you build
how: Asking what my competitor's last ten ads have in common
AdKit connects ChatGPT to Meta and eight other platforms, and it comes with a library of competitor ads. You can follow a brand and get told when they launch something.
Then you make your own version and it lands in AdKit as a draft. You can also upload a whole folder of videos and have it build an ad for each one. If you've ever done that by hand, you already want this.
+ Competitor alerts
+ Bulk uploads
+ Everything is a draft first
- ChatGPT can publish too unless you pick "Draft only"
- No free plan
overall: Overall, it's a great mix of research and launching.
:::

::: tool superscale
best: Getting out of a creative rut
how: Letting it read my reviews and pitch me angles
Superscale looks at your reviews, your store and Meta's Ad Library, and tells you what to make. So it does the review exercise from earlier for you. Then it makes the ads and can run them too.
You get free credits every day, which is enough to see if you like its style. Pro is €49 a month plus VAT.
+ Comes up with angles first
+ Images and video
+ Doesn't publish without you
- Only Meta and Google
- Might take a few tries to get your style right
overall: Overall, I'd go with this one if you're out of ideas.
:::

::: tool opusg
best: Splitting a budget between Facebook and Google
how: Asking where the next $500 should go
Opus Growth connects ChatGPT to Meta, Google and a bunch of others. The nice thing is that you can ask one question and get an answer that looks at both.
It doesn't make images or videos, so you'd still need something for that. Everything it changes gets shown to you first.
+ Compares platforms in one answer
+ Preview before every change
+ 7-day trial with no card
- Doesn't make ads
- No free plan
overall: Overall, it makes sense if Facebook is half of your budget and Google is the other half.
:::

::: tool windsor
best: Checking if Meta's numbers are real
how: Asking for Meta's sales and my store's sales side by side
Meta is pretty generous when it counts its own sales. Windsor.ai lets you put Meta's numbers next to your store's numbers right in ChatGPT, so you can see what's really going on.
You can pause campaigns and change budgets as well, but I'd get it for the data.
+ Ads and store data together
+ Starts at $19 a month
+ Has an official ChatGPT app
- Doesn't make ads
- Won't give you much creative advice
overall: Overall, it's a cheap way to stop arguing with your dashboard.
:::

::: tool omneky
best: Brands that are picky about how things look
how: Asking for three new versions of my best ad in every size
Omneky makes images, videos and avatar ads using your logo, colors and fonts. It does 14 different sizes and launches on nine channels, all from ChatGPT if you want.
They ran a test where their own ads came out on top against six other apps. It's their test, so take that how you want and make a few yourself during the trial.
+ Stays on brand
+ Every size at once
+ Launches on nine channels
- 200 credits on the Lite plan go fast
- Trial ads have a watermark
overall: Overall, it's a solid pick if off-brand ads keep you up at night.
:::

::: tool birch
best: Rules that keep running after you close ChatGPT
how: Describing a rule in ChatGPT and letting Birch run it
Birch does something a bit different. You describe a rule in ChatGPT, like "pause any ad that spends $40 without a sale", and Birch runs it about every 15 minutes, forever.
It can even test the rule first and show you which ads it would pause right now. I think this is a really smart way to use AI. It does the thinking once and a boring rule does the rest.
+ Works while you sleep
+ You can test a rule first
+ Meta, TikTok, Google and Snapchat
- Rules need the $99 plan
- Doesn't help you make ads
overall: Overall, this is the one for people who check their ads way too often.
:::

::: tool ryze
best: Freelancers with a bunch of small clients
how: Checking every client's account in one sitting
Ryze AI connects to ChatGPT on every plan, and $89 a month gets you unlimited ad accounts. It looks for tired ads, bad placements and purchases that get counted twice, and it tells you why it's suggesting something.
For one store it's a lot. With six clients it's about $15 each.
+ Unlimited accounts
+ Explains its suggestions
+ You approve the changes
- No free plan
- Too much for one small shop
overall: Overall, it's a really good deal if you have enough accounts.
:::

## Which one should you use?

Here's how I'd break it down:

- Go with **Punchy Mango** if you want to make ads and launch them without leaving ChatGPT.
- **Meta's own server** if your account has it and you're comfortable with the setup.
- **Adspirer** if you want the fastest start.
- **Superscale** or **Omneky** if you need a lot of new ads.
- **AdKit** if you want to watch competitors.
- **Birch** if you want rules running at night.
- **Pipeboard** or **Ryze AI** if you have clients.
- **Windsor.ai** if you don't trust the numbers.
- **Opus Growth** if Google is just as important to you.

But honestly, do the reviews prompt first. Like today, before you connect anything. If it gives you one idea you'd never have thought of, you'll get why people are so into this.

And if you use Claude more than ChatGPT, I've got a guide on [how to run Meta ads with Claude](/blog/how-to-run-meta-ads-with-claude) too.

Now go read your reviews!
