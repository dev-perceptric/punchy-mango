---
title: How to Run Meta Ads With Claude
keyword: run meta ads with claude
kind: How to
date: 2026-12-29
desc: Connect Claude to Facebook and Instagram ads, find out why results dropped, and launch new ads safely. With prompts and 12 tools.
---
Your cost per sale went up 40% this week and nobody touched anything. That's the whole mystery of Meta ads in one sentence.

The usual next step is an hour in Ads Manager, adding columns until the table is wider than the screen. You find three possible reasons. You change something, so that it feels handled, and by Monday you can't tell if it helped.

Claude can do that hour properly. It'll compare the two weeks, go through every ad, and tell you which explanation fits the numbers and which only sounds good. Connected to your ad account, it can then prepare the fix and wait for you.

**To run Meta ads with Claude, add a connector that links Claude to your Meta ad account, sign in with Facebook, and ask it to compare this week with last week. Approve the changes you agree with, and have new campaigns made paused so you can check them first.** One connection covers Facebook and Instagram.

- Meta has its own connection for AI apps now, and it's being switched on gradually.
- Ready-made connectors are easier to set up, and many also work for Google.
- Ask for reasons before you ask for changes.

## Three Ways to Connect Claude to Meta Ads

| Way | Good for | What to watch |
|---|---|---|
| Export from Ads Manager | One question, today | It's old as soon as you download it |
| Meta's own Ads MCP server | Deep control of Meta alone | Not on every account yet, and setup can be technical |
| A ready-made connector | Most small teams | What it can change, and how it asks |

### 1. Export from Ads Manager

Choose your ads, pick the last 14 days, break it down by day and export. Then attach the file in Claude and ask your question. It's clumsy, but it shows you how good the answers are before you connect anything.

### 2. Meta's own server

In 2026 Meta opened an official Ads MCP server at `https://mcp.facebook.com/ads`. MCP is the standard that lets AI apps talk to other services. Claude can use it to report on campaigns, create and edit them, and work with audiences and catalogs.

Meta also lets you set rules for AI on your ad account, so you can make it read-only or ask for approval. That's a good idea whatever tool you use. If you'd rather use your own Meta app with Claude Code, Meta's guide gives you this command, with your app's ID in it:

`claude mcp add --transport http --client-id <META_APP_ID> meta-ads https://mcp.facebook.com/ads`

If your account doesn't have access yet, there's nothing you've done wrong. Meta is adding the tools a few accounts at a time.

### 3. A ready-made connector

This is a service that has done the technical part for you. You paste an address into Claude, sign in with Facebook and start asking. Most of the tools on the list below work this way, and several of them also make the ads or cover other platforms.

## Connect Meta Ads to Claude

We'll use Punchy Mango, our own connector, as the example.

1. **Check who owns the ad account.** You need permission to manage ads in it. Old agencies often still own accounts, and that takes days to sort out, so check now.
2. **Go to claude.ai/customize/connectors.** Press Add and choose "Add custom connector".
3. **Paste the address** `https://punchymango.com/mcp`, press Continue, name it Punchy Mango and keep OAuth.
4. **Press Connect.** Sign in with your email and the six numbers we send.
5. **Switch it on in the chat.** In a new chat, press the plus button, open Connectors and turn it on.
6. **Ask Claude to connect Meta.** Sign in with Facebook and choose one ad account.
7. **Test it** by asking what you spent yesterday, and compare the answer with Ads Manager.

## Find Out Why Your Meta Ads Got Worse

This is the prompt we'd frame. It makes Claude behave like a doctor and go through the possible causes in order.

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

The order matters. If your shop had the same number of orders, you don't have an ads problem. You have a counting problem, and a new video won't fix it.

## A Worked Example: A Skincare Shop's Bad Week

Let's use a made-up skincare shop, Olive & Fern. Sam runs it and spends $80 a day on Meta. Last week a sale cost $24, and this week it's $37.

Sam gives Claude the order numbers and the prompt. The shop's own orders dropped as well, so tracking is fine. The cost to show ads went up by 6%, which is normal before a holiday. But one video that brings half the sales has now been seen 4.8 times by the average person, and far fewer people click on it than two weeks ago.

::: chat Sample chat with made-up numbers
Claude: The most likely cause is that your main video, “Morning routine”, is worn out. People have seen it 4.8 times on average and clicks are down by a third. I’m fairly sure. The other ads haven’t changed.
You: OK. Make a new opening for it. Same product, but start with the empty bottle.
Mango: I can make a 9:16 video for that. It costs credit, so here are the prices first. When you like the result, I’ll put it in the same ad set as a new ad, paused.
You: Do it, and lower the ad set to $30 a day until the new one is live.
Mango: The budget change is ready: the ad set “Routines” from $50 to $30 a day. Shall I send it?
:::

Sam almost paused the video completely. But it still sells, just at a worse price, and stopping it before there's a replacement would have made the bad week worse. Turning it down was the calmer choice.

Four days later there are two ads sharing the work. And there's a new line in Sam's notes: make the next video before the frequency reaches 4.

## What Claude Gets Wrong With Meta Ads

- **It finds a story in everything.** Costs go up and down by 20% for no reason. If you ask why, it'll find a why. That's what the last line of the prompt is for.
- **It can't watch a video the way a customer does.** It may read the numbers and a description, but it won't feel that the first three seconds are boring. Show the ad to a friend.
- **It likes tidy accounts.** It may suggest merging your ad sets. That's often good advice, and it also resets what Meta has learned, so do it once and in a calm week.
- **It forgets your margins.** A $37 sale is fine for a $140 set and a disaster for a $29 cream. Tell it what you earn.
- **It writes claims you can't make.** Skincare, health and money have strict rules on Meta. "Clears acne in 7 days" will get the ad rejected, or worse, approved for a while.

## The 12 Best Tools to Run Meta Ads With Claude

All of these work with Claude. We went by their websites, help pages and prices in December 2026.

| If you want | Start with |
|---|---|
| To make, launch and fix ads in one chat | Punchy Mango |
| Meta's own server | Meta Ads MCP server |
| A Meta specialist | Madgicx |
| Rules that run when Claude is closed | Birch |
| Every Meta setting, for many clients | Pipeboard |
| One flat price for many accounts | Ryze AI |
| To study ads that already work | Atria |
| Drafts and nothing more | AdKit |
| On-brand ads in every size | Omneky |
| A read-only connection for free | Synter |
| Undo and before-and-after checks | PaidSync |
| Meta numbers next to your shop's | Windsor.ai |

::: tool mango
best: one person who does the ads, the pictures and everything else
Punchy Mango is our own connector. It compares results, spots rejected ads and tracking trouble, changes budgets, words and links, and makes new pictures and videos you can add to a campaign. All of it waits for a yes, and there's a daily limit on the account that Claude can't change.

It doesn't manage audiences from customer lists, catalogs or formal A/B tests. If your Meta account depends on those, use Meta's own server next to it, or Madgicx.
+ From idea to paused ad in one chat
+ Shows the price before making anything
+ Covers nine more platforms
- No catalogs or customer list audiences
- No published results yet
:::

::: tool metamcp
best: people who only need Meta and like going to the source
Meta's own server gives Claude the deepest access of anything here, with campaigns, audiences, catalogs, signals and tests. The rules live on Meta's side, so you can make an account read-only and know that no app can get around it.

It's new, and it arrives account by account. It also only knows Meta, so it won't tell you that the drop came from Google.
+ Official and very complete
+ Safety rules on Meta's side
+ No middleman
- May not be on your account yet
- Setup guides are written for developers
:::

::: tool madgicx
best: shops where Meta is nearly the whole business
Madgicx is an AI media buyer for Meta that also has a connection for Claude. Because it's only about Meta, its findings are more exact: which audience is tired, which ad deserves more, which placement wastes money.

You could use Claude for questions and Madgicx's own screens for the daily work. It starts from $45 a month and goes up with your ad spend.
+ Deep on Meta
+ Has its own dashboard as well
+ Makes ads from ideas in the Ad Library
- Runs Meta only
- Price follows your spend
:::

::: tool birch
best: catching a bad ad at 2 am
Claude only works while you're talking to it. Birch, which used to be Revealbot, runs rules on Meta around the clock. With its Claude connection you say "pause anything that costs more than $40 a sale after $100 in spend", and it builds the rule and shows what it would pause right now.

Sam could have used one: "warn me when frequency goes over 4". Rules start on the $99 plan.
+ Works all night
+ Test a rule before it runs
+ Claude can read the rule history
- $99 for rules
- You need to know your numbers
:::

::: tool pipeboard
best: agencies that already live in Claude
Pipeboard is a Meta Business Partner and has one of the longest lists of Meta actions you can give to Claude. New campaigns are paused by default, and you can set a spending cap for safety.

It doesn't make ads or give advice, and at $29.90 for three accounts it doesn't need to.
+ Nearly every Meta setting
+ Caps and read-only keys
+ Free plan to test
- No creative
- No advice
:::

::: tool ryze
best: people who look after Meta for several small brands
Ryze AI's $89 plan has unlimited accounts and works in Claude. It checks for tired ads, double-counted purchases and money spent at useless times, and explains each point with an amount.

It covers Google, TikTok and LinkedIn as well, so it can answer "is it Meta or is it everyone?"
+ Unlimited accounts
+ Finds tracking problems
+ Approvals
- Credits
- Costs a lot for one tiny account
:::

::: tool atria
best: working out what to make next
Atria is a library of ads, with tools to make new ones and an AI strategist called Raya. You can save ads you like, ask what they have in common and create your own version. On the Core plan you can connect ad accounts and launch to Meta, and there's an allowance for using it from Claude.

It's about ideas. It won't keep an eye on your budget.
+ Huge source of ideas
+ Makes ads from what it finds
+ Its AI strategist reads your results
- Ad accounts start on the $129 plan
- Not a media buyer
:::

::: tool adkit
best: letting Claude prepare everything and publish nothing
With AdKit, Claude writes drafts and you publish them. You can upload fifty videos and have fifty ads built by the time you're back with a sandwich. It also tells you when a competitor launches something.

The Single Project plan suits one brand, at $29 a month if you pay for the year.
+ Drafts are the default
+ Bulk ad building
+ Competitor alerts
- You publish outside Claude
- Only a trial, no free plan
:::

::: tool omneky
best: brands that make a lot of ads and need them to match
Omneky runs inside Claude. Ask for three versions of your best ad, and it makes them with your colors, logo and fonts in every size Meta wants, then launches them if you say so.

A high quality image uses 7 credits, so the $29 plan is around 28 images a month.
+ Stays on brand
+ Images, video and avatars
+ Launches to Meta and eight others
- Video uses credits faster
- Less help with finding problems
:::

::: tool synter
best: letting Claude look without letting it touch
Synter has a free, read-only server and an official Claude plugin. It can report on Meta and more than 30 other platforms, and it can't change anything. If you're nervous about connecting AI to your ads, this is a sensible first week.

When you're ready for changes, plans start at $20 a month.
+ Free and read-only
+ Official Claude plugin
+ Looks at many platforms at once
- Many tools, so ask precisely
- Paid plan for changes
:::

::: tool paidsync
best: people who want proof that a change worked
PaidSync works in Claude and in its own app. After each change it compares seven days before with seven days after, so Sam would find out whether turning down that video helped. Many changes can be undone.

The free plan has 100 tasks a month, which is plenty for one shop.
+ Before and after for every change
+ Undo
+ A generous free plan
- $99 for the next step
- Doesn't make ads
:::

::: tool windsor
best: settling the argument between Meta and your shop
Meta says 52 sales and your shop says 34. Windsor.ai gives Claude both numbers, plus Google Analytics if you like, for $19 a month.

It can pause and change budgets too, but the comparison is the reason to get it.
+ Meta next to real orders
+ Cheap
+ A native Claude connector
- Three sources on the first plan
- No creative help
:::

## What It Costs

You can add a custom connector on Claude's free plan. Punchy Mango, Pipeboard, PaidSync and Synter all have a free way in, so your first audit costs nothing but time.

Sam spends about $2,400 a month on ads. Our Plus plan is $29, or a bit over 1%, and making pictures and videos uses credit on top. Plus comes with $5 of credit a month, and you can add more from $10.

## Run Meta Ads With Mango

In Punchy Mango, our own product, a week like Sam's goes the same way: ask why, look at the answer, make a new ad, turn something down, say yes. It works in Claude, ChatGPT and Cursor with the same account.

There are things it won't do. It won't change a budget overnight, promise you a lower cost per sale or guess why your customers stopped buying. If the numbers don't show a reason, it should tell you so, and you should believe it.

For the Google half of your budget, here's [how to run Google Ads with Claude](/blog/how-to-run-google-ads-with-claude).

## Conclusion

Most bad weeks on Meta have a boring explanation: people got tired of the ad, the page broke, or nothing happened at all. Claude is good at boring explanations, because it doesn't get bored and it doesn't need to look busy.

So ask why first. Fix one thing. Then give it four days, even if your fingers itch.

## FAQ

::: faq
Can Claude create Meta ads?
Yes. Claude can write the text by itself. With a connector such as Punchy Mango, AdKit or Meta's own server, it can also add the ad to your account. Ask for it to be made paused.

Is there an official Meta Ads connector for Claude?
Meta has an official Ads MCP server that works with Claude. It's being switched on for ad accounts gradually, so yours may not have it yet. Several other companies offer their own connectors in the meantime.

Can Claude change my budget without asking?
That depends on the connector. Punchy Mango always waits for your yes. With other tools, look for an approval setting, and use Meta's own rules to make the account read-only or approval-only for AI.

Does it work for Instagram?
Yes. Instagram ads are part of your Meta ad account, so the same connection covers them.

How often should I check my Meta ads with Claude?
Once or twice a week is enough for most small budgets. If you check every day you'll be tempted to change things every day, and that makes it harder for Meta to learn.
:::
