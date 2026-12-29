---
title: How to Run Facebook Ads From ChatGPT
keyword: run facebook ads from chatgpt
kind: How to
date: 2026-12-29
desc: Make, launch and check Facebook ads from ChatGPT without handing over the keys. With prompts, a worked example and 11 tools.
---
The hard part of Facebook ads used to be the settings. Now it's the ads.

A few years ago you could win by picking a clever audience. Meta does most of that by itself today, and it decides who to show your ad to by looking at the ad. So the shop with twelve different ads usually has a better month than the shop with one ad and a very detailed audience.

ChatGPT is well suited to this. It can write twelve different angles before your coffee cools. It can also, if you connect it to your account, put them into a campaign and tell you on Thursday which ones are working. You only have to be the person who says no to the bad ones.

**To run Facebook ads from ChatGPT, connect your Meta ad account through an app, make a few different ads in the chat, and have ChatGPT build the campaign paused. Look it over in Ads Manager, switch it on, and ask for a check after a few days.** Approve every change yourself, especially budgets.

- Use ChatGPT for ideas and wording even if you never connect it.
- Give it real customer words. It writes much better with them.
- Leave a new ad alone for a few days before you judge it.

## Three Ways to Use ChatGPT for Facebook Ads

| Way | Good for | What to watch |
|---|---|---|
| ChatGPT for words and pictures | Ideas, text, simple images | You still build everything in Ads Manager |
| ChatGPT plus an exported report | Finding which ads are tired | It's a snapshot, and exports are fiddly |
| ChatGPT connected to Meta | Building, checking and changing | Approvals, budgets and who has access |

Instagram comes along for free in all of this. Facebook and Instagram ads are bought in the same place, from the same ad account, so anything that runs one runs both.

### 1. Words and pictures

Most AI ads sound the same because people give the AI the same thing: a product name. Give it reviews. Paste twenty of them in, and ask what people were worried about before they bought.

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

Six ads from six different worries will teach you something. Six versions of "Discover the difference" won't.

### 2. An exported report

In Ads Manager you can export a table of your ads with spend, results and frequency, which is the average number of times one person has seen your ad. Drop it into ChatGPT and ask which ads are getting more expensive each week and which are seen too often.

It works, and it's a good way to learn what the columns mean. By the third week you'll be tired of exporting.

### 3. A connected account

An app sits between ChatGPT and Meta. You sign in on Meta's own page and choose the ad account to share. From then on, ChatGPT can read results and prepare changes. Since 2026, Meta also runs its own connection for AI apps, which we cover in the list further down.

## Connect Facebook Ads to ChatGPT

These are the steps for Punchy Mango, which is our own app.

1. **Check your Facebook access.** You need to be able to manage ads in the right ad account. If a freelancer set it up for you, find out who owns it. This is the step where people get stuck, and no app can fix it.
2. **Open chatgpt.com/plugins on a computer.** Press the plus button and choose "Add custom MCP server".
3. **Fill in two boxes.** The name is Punchy Mango and the server URL is `https://punchymango.com/mcp`. Keep OAuth, tick the box that says you understand, and create it.
4. **Install it and sign in** with your email and the 6-digit code we send.
5. **Ask it to connect Meta.** You'll get a link to sign in with Facebook, where you choose which ad account to share. Share one to begin with.
6. **Ask a question you can check,** like "which ads ran yesterday?"

## A Worked Example: Six Ads for One Backpack

Here's a made-up shop called Fernway that sells one very good hiking backpack for $140. Its owner, Priya, has $30 a day and has been running the same ad since June.

She pastes in 24 reviews. ChatGPT finds that people worried about three things: whether it hurts after a few hours, whether it's really waterproof, and whether it fits under a plane seat. Nobody mentioned "premium materials", which is what her June ad was about.

So she makes six ads, two for each worry. Then she asks for the campaign.

::: chat Sample chat with made-up numbers
You: @mango make a paused Meta campaign for the backpack. Sales, US only, age 25 to 60, $30 a day. Use the plane seat picture and this text first.
Mango: It’s ready to look at. Campaign “Backpack, plane seat”, sales, United States, age 25 to 60, $30 a day, one ad, link fernway.example/backpack. It’ll be made paused. Shall I send it?
You: Yes. Then add the other five ads to the same ad set.
Mango: The campaign is made and paused. The five ads are ready, and they’re paused too. Shall I send them?
:::

Priya opens Ads Manager, looks at how each ad appears on a phone, fixes one where the text covered the backpack, and switches the campaign on.

Then she does the difficult part, which is nothing. Meta needs about 50 results a week in an ad set to settle down, and at $30 a day she won't get there quickly. If she changes something every morning, it keeps starting over. She writes "Thursday" on a sticky note and closes the laptop.

On Thursday she asks which ads have spent the most and what they sold. The two plane seat ads are ahead. She pauses the two waterproof ones and asks for three new ideas about planes.

## Check Your Facebook Ads Once a Week

This is the prompt worth keeping, because launching is a one-time job and checking isn't.

::: prompt Prompt for a weekly Facebook ads check
Check my Meta ads for the last 7 days and compare them with the 7 days before.

Tell me:
1. What I spent, what I sold and the cost per sale
2. Which 3 ads did best and what they have in common
3. Which ads spent more than [your target cost] without a sale
4. Any rejected ads, broken links or tracking problems

Then suggest no more than 3 changes, with the reason for each. If there isn't enough data to be sure, say so and suggest nothing. Don't change anything until I say yes.
:::

The line that allows it to suggest nothing is important. AI likes to be helpful, and "leave it alone" is often the most helpful answer there is.

## What ChatGPT Gets Wrong With Facebook Ads

- **It makes things up when it writes.** "Loved by thousands" is an easy sentence to write and a hard one to prove. Check every claim, because Meta checks too.
- **It says "you" in ways Meta doesn't allow.** An ad can't suggest you know something personal about the reader, such as their health or their debts. "Struggling with your weight?" can get an ad rejected.
- **It picks winners after two sales.** Ask how many sales each ad has before you pause its neighbor.
- **It wants to narrow the audience.** That was good advice in 2019. Broad audiences usually do well now, because the ad does the sorting.
- **It can't see how the ad looks.** Always check it on a phone.

## The 11 Best Tools to Run Facebook Ads From ChatGPT

Each of these connects ChatGPT to Meta. We read their websites, help pages and prices in December 2026.

| If you want | Start with |
|---|---|
| Ads made and launched in one chat, with your approval | Punchy Mango |
| Meta's own connection | Meta Ads MCP server |
| A campaign built from a short brief | Adspirer |
| Full control and many accounts | Pipeboard |
| Drafts and competitors' ads | AdKit |
| A steady supply of new ads | Superscale |
| Facebook and Google at one price per month | Opus Growth |
| Ad results next to store data | Windsor.ai |
| On-brand pictures and video in every size | Omneky |
| Rules that watch your ads at night | Birch |
| A flat price for many accounts | Ryze AI |

::: tool mango
best: people who want to make the ad and launch it in the same place
Punchy Mango is our own app. You can ask for a picture or a video, see the price, put it in a new Meta campaign and leave it paused, all in one chat. It can also change the words or the link on an ad that's already running, and it spots rejected ads and tracking problems.

It targets by country, age and interests. It can't build an audience from your customer list, so if you rely on those, make them in Ads Manager or use Meta's own connection.
+ Makes pictures, video and voice
+ Changes words and links on live ads
+ A daily limit only you can change
- No audiences from customer lists
- A new campaign starts with one ad, then you add more
:::

::: tool metamcp
best: people who want to deal with Meta directly
Meta now runs its own connection for AI apps. It can report, create and edit campaigns, ad sets and ads, and work with audiences and catalogs. You can also set rules on your side, so an account is read-only or needs approval.

It's the deepest option for Meta, and the least finished. Meta is switching it on account by account, so yours may not have it yet. Meta says you don't need your own Meta app to connect, but the developer guide for ChatGPT asks for an app ID, and that's a confusing afternoon if you've never made one.
+ Made by Meta
+ Covers audiences, catalogs and tests
+ Account rules for read-only or approval
- Not available on every account yet
- Setup can be technical
- Only does Meta
:::

::: tool adspirer
best: getting from a short brief to a finished campaign
Adspirer is in ChatGPT's app store, so installing it takes a minute. Tell it what you're selling and to whom, and it drafts the Meta campaign and leaves it paused for you.

It keeps your targets and brand rules for next time, which saves you repeating yourself. The free plan has 15 tasks a month, enough for one campaign and a few check-ins.
+ Easy to install
+ Remembers your rules
+ Paused by default
- Task limits
- You bring your own pictures for the best results
:::

::: tool pipeboard
best: agencies that build a lot of Meta campaigns
Pipeboard is a Meta Business Partner and started with Meta ads, and you notice it in the details. Almost anything Ads Manager does, you can ask for. New campaigns are paused by default and you can set spending caps.

For one shop with one account it's a lot of machine. For someone with twenty clients, the bulk edits on the $99 plan can save whole days.
+ Meta Business Partner
+ Bulk edits on Premium
+ Spending caps
- Doesn't make creative
- You need to know what to ask for
:::

::: tool adkit
best: people who like to see what competitors are running
AdKit pairs its ChatGPT connection with a library of ads from Meta, Google and LinkedIn. You can follow a competitor, get told when they launch something, and ask ChatGPT what their ads have in common.

Then you make your own and publish it from a draft. It can upload a pile of videos and build an ad for each one, which is the most boring job in Ads Manager.
+ Competitor alerts
+ Bulk uploads
+ Drafts by default
- Publishing happens in AdKit
- 7-day trial only
:::

::: tool superscale
best: brands that need ten new ads and have one idea
Superscale looks at your reviews, your shop and Meta's Ad Library before it suggests what to make. Priya's plane seat discovery is the kind of thing it's built to find.

It then makes the ads and can handle the media buying too. Pro costs €49 a month plus VAT, and the free credits are enough to see if you like its taste.
+ Finds the angle first
+ Image and video ads
+ Nothing is live until you publish
- Meta and Google only
- Its style may need a few rounds
:::

::: tool opusg
best: shops that split their money between Facebook and Google
Opus Growth gives ChatGPT access to Meta, Google and several others, and it previews each change. You can ask it where the next $500 should go and get an answer that looks at both.

It's $49 a month for one account on each platform. It doesn't make pictures for you, so for Facebook you'll want something else for that half of the job.
+ Compares platforms in one answer
+ Preview, then confirm
+ Trial without a card
- No image or video making
- No free plan
:::

::: tool windsor
best: comparing what Meta says with what your shop says
Meta counts sales its own way, and it's generous to itself. Windsor.ai connects your ads and your shop or analytics to ChatGPT, so you can ask for both numbers side by side.

It can also pause campaigns and change budgets now. We'd still choose it for the questions first.
+ Ads and shop data together
+ From $19 a month
+ Official app in ChatGPT
- Doesn't make ads
- Little advice about creative
:::

::: tool omneky
best: brands with strict rules about how things look
Omneky makes image, video and avatar ads from a link and your brand files, in 14 shapes, and launches them on nine channels. It runs inside ChatGPT and Claude, so you can ask for three new versions of your best ad and send them to Meta.

They published a test in which their own ads scored highest out of seven apps. It's their test, so make a few of your own during the 7-day trial, which adds a watermark.
+ Keeps to your logo, colors and fonts
+ Every size at once
+ Launches on nine channels
- 200 credits on Lite go quickly
- Trial ads have a watermark
:::

::: tool birch
best: advertisers who want ChatGPT to write rules that then run alone
Birch connects to ChatGPT in an unusual way. You describe a rule, ChatGPT writes it, and Birch runs it on Meta every 15 minutes or so. It can test the rule first and tell you how many ads it would pause right now.

It's a nice split: the AI does the setup once, and a plain rule does the watching. Rules need the $99 plan.
+ Works while ChatGPT is closed
+ Shows what a rule would do first
+ Official partner of the platforms
- $99 to get rules
- No help with making ads
:::

::: tool ryze
best: freelancers with several small clients
Ryze AI charges $89 a month for unlimited ad accounts, and it connects to ChatGPT on every plan. It checks Meta for tired ads, bad placements and tracking that counts things twice, and explains each suggestion.

One client could never justify it. Six clients make it about $15 each.
+ Flat price
+ Good explanations
+ Approve every change
- No free plan
- More than one small shop needs
:::

## What It Costs

Your ad budget goes to Meta as usual. On top of that, there's the app. You can start for nothing with Punchy Mango, Adspirer or Pipeboard, and paid plans in this list mostly sit between $19 and $99 a month.

Priya spends about $900 a month on ads. At $29 for an app, she's adding 3%. If two better ads bring her one more backpack sale a month, it's paid for.

## Run Facebook Ads With Mango

In Punchy Mango, our own product, the worked example above is what a normal week looks like. You ask for a check, look at the suggestions and say yes or no to each one. When you need a new ad, you ask for that in the same chat and see the price before anything is made.

What it won't do is raise your budget because it had a good feeling. Every budget change needs your yes, and there's a daily limit on the account that the AI has no way to change. It also won't build lookalike audiences or run a formal A/B test.

If you'd rather work in Claude, we have a guide for that too: [how to run Meta ads with Claude](/blog/how-to-run-meta-ads-with-claude).

## Conclusion

ChatGPT won't find you customers by magic. It'll read twenty-four reviews without getting bored, notice that everybody worries about plane seats, and turn that into ads the same afternoon. That's most of the work in Facebook ads now.

Start with the reviews prompt, even before you connect anything. If the ideas are good, connect one account and launch one campaign, paused. And pick your Thursday.

## FAQ

::: faq
Can ChatGPT create Facebook ads?
Yes. It can write the text and make images on its own. With a connected app, it can also put the ad into your account and build the campaign around it.

Can ChatGPT post ads directly to Facebook?
Only through a connection to your Meta ad account, such as Punchy Mango, Adspirer or Meta's own server. Good ones make the campaign paused, so you can look before anyone else does.

Does this work for Instagram ads too?
Yes. Facebook and Instagram ads run from the same Meta ad account, so the same connection covers both.

How much should I spend to test a Facebook ad?
A common starting point is two or three times what you can afford to pay for one sale, for each ad. If a sale is worth $25 to you, give an ad $50 to $75 before you decide.

Will Meta ban my account for using ChatGPT?
Using an app that signs in on Meta's page is fine. Accounts usually get in trouble for the ads, such as false claims, banned products or a landing page that doesn't match. Go through the text yourself before it runs.
:::
