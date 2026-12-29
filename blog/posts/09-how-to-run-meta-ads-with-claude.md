---
title: How to run Meta ads with Claude
keyword: run meta ads with claude
kind: How to
date: 2026-12-29
desc: How to connect Claude to Facebook and Instagram ads, find out why results dropped, and launch new ads, plus 12 tools.
---
If you run Meta ads, you know this feeling. Your cost per sale goes up 40% in a week, and you didn't change anything.

So you open Ads Manager, add a bunch of columns, and stare at it for an hour. You find three things that could be the reason. You change one of them so it feels like you did something. And by Monday you have no idea if it helped.

This is where I think Claude is amazing. It'll compare the two weeks, go through every ad, and tell you which explanation actually matches the numbers. And if it's connected to your account, it can get the fix ready for you too.

So in this post, I'll go over how to connect Claude to Meta, the prompt I'd use to figure out why results dropped, and 12 tools that make it possible. It all works for both Facebook and Instagram.

Let's get into it.

## How does Claude work with Meta ads?

Claude can't see your ad account by itself. You connect it with something called an MCP server, which is just a standard way for AI apps to talk to other tools. In Claude they're called connectors.

You have three options:

- **Export a file:** Download your last 14 days from Ads Manager, broken down by day, and give it to Claude. It's a bit clumsy, but it's free and there's nothing to set up.
- **Use Meta's own server:** Meta launched an official one in 2026. It goes super deep, but not every account has it yet.
- **Use a ready-made connector:** You paste a link, sign in with Facebook and you're done. This is the easiest one.

## How to connect Meta ads to Claude

I'll use Punchy Mango as the example, because you can do this on its free plan. Most of the others work the same way.

1. **Check that you can manage the ad account.** If an old agency still owns it, getting it back can take days. So find out now.
2. **Go to claude.ai/customize/connectors**, click Add and choose "Add custom connector".
3. **Paste** `https://punchymango.com/mcp`, click Continue, name it Punchy Mango and keep OAuth.
4. **Click Connect** and sign in with your email and the six numbers you get.
5. **Turn it on.** In a new chat, click the plus button, open Connectors and switch it on. People miss this one all the time.
6. **Ask Claude to connect Meta.** Sign in with Facebook and choose one ad account.
7. **Ask what you spent yesterday** and compare it with Ads Manager.

If you want to use Meta's own server, the address is `https://mcp.facebook.com/ads`. And if you use Claude Code with your own Meta app, this is the command from Meta's guide:

`claude mcp add --transport http --client-id <META_APP_ID> meta-ads https://mcp.facebook.com/ads`

If you don't have access yet, you didn't do anything wrong. They're turning it on a few accounts at a time.

## How to find out why your Meta ads got worse

This is the prompt I'd save from this whole post:

::: prompt Prompt for finding out why results dropped
My Meta cost per sale went from [amount] to [amount]. Compare the last 7 days with the 7 days before. Don't change anything.

Check these causes in order and say if the numbers support each one:
1. Tracking: did sales in my shop drop too, or only in Meta? (My shop had [number] orders last week and [number] the week before.)
2. Delivery: did the cost to show ads go up (CPM)?
3. The ads: did fewer people click? Did people see the same ad more often (frequency)?
4. The page: did clicks stay the same while sales dropped?
5. Changes: was anything paused, added or edited?

Tell me the most likely cause, how sure you are, and one thing I could do this week. If it's probably normal ups and downs, say that.
:::

The order is on purpose. If your store had the same number of orders as last week, your ads are fine and your tracking is broken. You could spend a whole week making new videos for a problem you don't have.

Say you run a skincare shop and spend $80 a day. A sale cost you $24 last week and now it's $37. Your store's orders dropped too, so it's not the tracking. The cost to show ads is up 6%, which is pretty normal before a holiday. But your best video has been seen 4.8 times by the average person, and clicks are way down.

There it is. People are just tired of the video.

::: chat Sample chat with made-up numbers
Claude: The most likely cause is that your main video, “Morning routine”, is worn out. People have seen it 4.8 times on average and clicks are down by a third. I’m fairly sure. The other ads haven’t changed.
You: OK. Make a new opening for it. Same product, but start with the empty bottle.
Mango: I can make a 9:16 video for that. It costs credit, so here are the prices first. When you like the result, I’ll put it in the same ad set as a new ad, paused.
You: Do it, and lower the ad set to $30 a day until the new one is live.
Mango: The budget change is ready: the ad set “Routines” from $50 to $30 a day. Shall I send it?
:::

You might want to just kill the old video. But it's still selling, only at a worse price. So turn it down until the new one is ready, and make the next one before people have seen it four times.

## What Claude gets wrong with Meta ads

- **It'll always find a reason.** Costs can move 20% for no reason at all. If you ask why, it's going to come up with something. That's why the prompt ends with "if it's normal, say that".
- **It doesn't watch videos like a person.** It can read the numbers, but it won't feel that your first three seconds are boring. Show it to a friend.
- **It loves a tidy account.** It might tell you to merge your ad sets. That can be good advice, but it also resets what Meta has learned.
- **It doesn't know your margins.** A $37 sale is great for a $140 set and terrible for a $29 cream.
- **It writes claims you can't make.** "Clears acne in 7 days" is going to get you rejected.

Okay, now for the tools.

## 12 best tools for running Meta ads with Claude

These are the best tools that connect Claude to Meta ads. This is based on their docs, sites and pricing pages, since I haven't spent real ad budget through each one:

::: names
:::

::: tool mango
best: Finding the problem and making the new ad in one place
how: The skincare example above, pretty much word for word
Punchy Mango connects Claude to your Meta account, and to nine other platforms if you need them. It compares your results, finds rejected ads and tracking issues, and it can change budgets, text and links.
What I like is that it also makes the next ad. So when Claude says your video is tired, you can ask for a new one in the same chat, see the price, and have it added as a paused ad.
It doesn't do catalogs, customer list audiences or proper A/B tests. If your account runs on those, use Meta's server or Madgicx.
+ From problem to new ad in one chat
+ Shows the price before it makes anything
+ Nothing changes until you approve it
- No catalogs or customer list audiences
- No published customer results yet
overall: Overall, it's a great fit if you're the one doing the ads, the videos and everything else.
:::

::: tool metamcp
best: Deep access to Meta and nothing else
how: Setting the account to read-only and asking a lot of questions
Meta's own MCP server gives Claude access to campaigns, audiences, catalogs, signals and tests. Nothing else goes this deep.
You set the rules in your Meta account, so you can make it read-only and know that no app can get around that. I really like that.
It's still new, it's rolling out slowly, and the guides are written for developers. It also only sees Meta, so it can't tell you if your problem started on Google.
+ Official and very complete
+ Safety rules on Meta's side
+ No company in between
- You might not have access yet
- Setup guides are pretty technical
overall: Overall, this is probably going to be the default one day. It's just not quite there for everyone.
:::

::: tool madgicx
best: Stores that basically run on Meta
how: Using its dashboard daily and Claude for questions
Madgicx is an AI media buyer for Meta that also connects to Claude. Since Meta is all it does, it's more specific than most. It'll tell you which audience is tired, which ad deserves more budget and which placement is wasting money.
It starts at $45 a month and goes up with your ad spend.
+ Goes deep on Meta
+ Has a good dashboard too
+ Helps with new ad ideas
- Only runs Meta
- Price goes up as you spend more
overall: Overall, if Meta is your whole business, you'll want a specialist like this.
:::

::: tool birch
best: Catching problems while you sleep
how: "Tell me when frequency goes over 4"
Claude only works while you're talking to it. Birch (which used to be Revealbot) runs rules on your Meta ads day and night.
You can ask Claude to write a rule like "pause anything over $40 a sale after it spends $100", and Birch will show you what it'd pause right now before you turn it on.
Rules start on the $99 plan, so skip the $49 one.
+ Works all night
+ You can test rules first
+ Claude can see what the rules did
- $99 to get rules
- You need to know your numbers
overall: Overall, Claude plus Birch is a really strong combo.
:::

::: tool pipeboard
best: Agencies that work in Claude all day
how: Big batches of changes across clients
Pipeboard is a Meta Business Partner and gives Claude one of the longest lists of Meta actions out there. New campaigns start paused, and you can set a spending cap.
It won't make ads or tell you what to do. You bring the brain, it does the work.
+ Nearly every Meta setting
+ Spending caps and read-only keys
+ Free plan to try it
- No ad creation
- No advice
overall: Overall, it's a pro tool at a very fair price.
:::

::: tool ryze
best: Running Meta for several small brands
how: Asking if it's only Meta that's down or everything
Ryze AI works in Claude on its $89 plan, with unlimited accounts. It looks for tired ads, purchases that get counted twice and money spent at bad times.
It also does Google, TikTok and LinkedIn. So when Meta drops, you can check if everything else dropped too, and that's usually the first question you should ask.
+ Unlimited accounts
+ Finds tracking problems
+ You approve changes
- Uses credits
- Expensive for one tiny account
overall: Overall, a really good option once you have three or more brands.
:::

::: tool atria
best: Figuring out what to make next
how: Saving ads I like and asking what they have in common
Atria is a huge library of ads, with tools to make your own and an AI strategist called Raya. You can connect it to Claude as well.
It's for ideas. It won't watch your budget. And you need the $129 plan if you want to connect your ad account and launch to Meta.
+ So many ads to learn from
+ Turns ideas into new ads
+ Raya can look at your results
- Ad accounts start on the $129 plan
- Not a media buyer
overall: Overall, open this one when you've got no idea what your next video should be.
:::

::: tool adkit
best: Letting Claude prepare it all without publishing
how: Uploading 50 videos and going to lunch
With AdKit, everything Claude makes is a draft first. Choose "Draft only" in the settings and you're the only one who can publish, because new projects let Claude do it when you ask. You can upload 50 videos and have 50 ads waiting for you when you're back.
It also tells you when a competitor launches something new. The plan for one brand is $29 a month if you pay for the year.
+ Every change starts as a draft
+ Builds ads in bulk
+ Competitor alerts
- "Draft only" isn't the default
- Trial only, no free plan
overall: Overall, it's a good choice if you're a little nervous about giving AI access.
:::

::: tool omneky
best: Making lots of ads that all look like your brand
how: Three new versions of whatever worked last month
Omneky works right in Claude. Ask for three versions of your best ad and it makes them with your colors, logo and fonts, in every size Meta wants. It can launch them too.
One high-quality image uses 7 credits. So on the $29 plan you get about 28 of them a month.
+ Stays on brand
+ Images, videos and avatars
+ Launches on Meta and eight other channels
- Videos use more credits
- Won't help much with finding problems
overall: Overall, a solid option for brands that go through a lot of ads.
:::

::: tool synter
best: Letting Claude look but not touch
how: My first week with any new account
Synter has a free read-only server and an official Claude plugin. It can report on Meta and 30+ other platforms, and it can't change a thing.
If connecting AI to your ad account makes you nervous, this is a great way to start. When you want it to make changes, plans start at $20 a month.
+ Free and read-only
+ Official Claude plugin
+ Sees lots of platforms at once
- So many tools that you need to be specific
- Changes need a paid plan
overall: Overall, there's zero risk in trying this one.
:::

::: tool paidsync
best: Finding out if a change actually worked
how: Lowering a budget and checking back a week later
PaidSync works in Claude and in its own app. After every change, it compares the seven days before with the seven days after. So you'd know if turning down that video helped, and you don't have to rely on a feeling.
A lot of changes can be undone too, and the free plan has 100 tasks a month.
+ Before and after for every change
+ Undo
+ Generous free plan
- Next plan is $99
- Doesn't make ads
overall: Overall, this one will make you a better advertiser just by showing you when you were wrong.
:::

::: tool windsor
best: Comparing Meta's numbers with your store
how: Asking why Meta says 52 sales and my store says 34
Windsor.ai gives Claude your Meta data and your store data for $19 a month. You can throw in Google Analytics too.
It can pause campaigns and change budgets, but the comparison is why you'd get it.
+ Meta next to real orders
+ Cheap
+ Native Claude connector
- Three sources on the first plan
- No help with creative
overall: Overall, it's a small price for knowing what's real.
:::

## Which tool should you use?

Here's how I'd choose:

- Go with **Punchy Mango** if you want to find the problem, make the ad and launch it in one chat.
- **Meta's server** if you have access and only need Meta.
- **Madgicx** if you want a Meta specialist with a dashboard.
- **Birch** if you want something watching at night.
- **Synter** if you want to start with read-only.
- **PaidSync** if you want proof.
- **Atria** if you need ideas, or **Omneky** if you need the ads.
- **AdKit** if you want drafts, set to "Draft only".
- **Pipeboard** or **Ryze AI** if you have clients.
- **Windsor.ai** if the numbers don't match.

Most bad weeks on Meta have a pretty boring reason. People got tired of the ad, the page broke, or nothing happened at all and it was just a slow week. Claude is great at finding boring reasons.

So ask it why first. Then change one thing, and leave it alone for four days. I know that's the hard part.

If half of your budget is on Google, check out [how to run Google Ads with Claude](/blog/how-to-run-google-ads-with-claude) next.
