---
title: How to connect Amazon Ads to ChatGPT or Claude
keyword: connect amazon ads to chatgpt
kind: How to
live: 2027-01-03T00:36:00Z
desc: How to give ChatGPT or Claude access to your Amazon Ads, which role you need, how Amazon's own server works, what to ask first, and 12 tools that connect the two.
---
Amazon knows which search terms ate your money last month. It'll happily tell you, too. You just have to request a report, wait, download it, open it, sort it and then remember what you were looking for.

That's why I think Amazon Ads is one of the best accounts to connect to ChatGPT or Claude. The answers are all in there. They're just buried under a pile of downloads.

And Amazon has its own official server for this now, which sounds like the end of the story. It isn't quite. It's an open beta for people with approved API access, and getting that is a small project of its own. Most sellers will be happier with one of the tools that did that part already.

So in this post I'll explain what Amazon's roles let you share, how the official server works, the easy way around it, the first questions I'd ask, and why your numbers might look wrong on day one (they're probably fine). At the end you'll find 12 tools, sorted by how much they know about Amazon.

Okay, sharpen your ACOS, here we go.

## Check your Amazon access first

Any tool you connect gets the access that you have, and nothing more. Amazon has three basic levels:

- **Viewer** can look at everything and change nothing.
- **Editor** can change campaigns.
- **Admin** can also manage who else gets in. On vendor accounts, that includes payments too.

Amazon also lets you switch on narrower permissions, like only the advertising reports. If you're a seller, the people and their permissions are managed in Seller Central, so that's where to look when a colleague can't connect.

My suggestion is to make the first connection with a Viewer login if you have one spare. You'll get every answer you want, and the worst thing the AI can do is be wrong in a chat.

Then there's the part that's really specific to Amazon: **profiles**. You don't have one ad account with countries inside. You have a profile for each marketplace, so amazon.com, amazon.de and amazon.co.uk each have their own, with their own currency. When you ask "how did we do last week?", the tool needs to know which one you mean.

During the sign-in, Amazon asks if the tool can see all your current and future accounts or only the ones you select. Pick the selected ones, especially if you run ads for clients. Just remember that you did it, because an account you left out doesn't give you an error later. It simply isn't there.

## The official way: Amazon's own server

Amazon opened the beta of its Ads MCP server in February 2026. (MCP is the standard way for AI apps to plug into other software. Amazon's server is the socket.) It can read reports and create, change and delete campaigns, and it comes with ready-made jobs, like copying a campaign to another country.

It's for partners with active API credentials, but you don't have to be an agency. Advertisers can apply directly. Here's roughly how it goes:

1. **Make an Amazon Developer account** and create a "Login with Amazon" app in it.
2. **Apply for Ads API access** for that app. Amazon says the review can take up to one business day. Choose the app carefully, because you can't swap it for another one later.
3. **Add your AI app's callback address** to the app's allowed return URLs. For Claude that's `https://claude.ai/api/mcp/auth_callback`. ChatGPT shows you its own when you set it up.
4. **Add the server in Claude or ChatGPT** as a custom connector, with your app's client ID and secret in the advanced settings.
5. **Sign in with Amazon** and approve the access.

There are three server addresses, and you need the one for your region: `https://advertising-ai.amazon.com/mcp` for North America, `advertising-ai-eu.amazon.com/mcp` for Europe and `advertising-ai-fe.amazon.com/mcp` for the Far East. If you sell in the US and Germany, that's two connections.

Two small tips from Amazon's docs that will save you some swearing. Add the client secret, because without it the sign-in runs out after an hour. And if the full server feels slow or heavy (it has over 100 tools), there's a lite version with `/mcp/lite` at the end that does the same through just three.

If you've made it through that list without sighing, go for it. Everyone else, keep reading.

## The easy way: use a tool that already has access

This is what I'd do. The company behind the tool already went through Amazon's approval, so you only do the signing in:

1. Make an account with the tool.
2. In Claude, open **Customize**, then **Connectors**, and either find the tool in the directory or add its address as a custom connector.
3. In ChatGPT, look for it under **Plugins**. If it's not there, you'd need the option for adding a custom server, and that depends on your plan. I went through it click by click in [the guide for Google Ads](/blog/how-to-connect-google-ads-to-chatgpt), and the ChatGPT half is the same here.
4. Sign in with Amazon when it sends you there, choose your ad accounts and come back.

If you want to undo it one day, open Amazon Ads and look under **Access and settings** for the third-party applications. Remove the tool there, and it's out, whatever happens in ChatGPT or Claude.

## What I'd ask it first

Start with a question that proves it's looking at the right shop. Then get to the money.

::: prompt First questions for an Amazon Ads account
Only read, don't change anything.

1. List every Amazon Ads account and marketplace you can see, with its currency.
2. For [marketplace], show spend, sales and ACOS for the last 14 days.
3. List the search terms that got at least 15 clicks and no orders in that time, with the campaign they came from.
4. Tell me which of those are close to what I sell and which clearly aren't.
5. Tell me what you couldn't see.
:::

Number three is the classic Amazon question, and it's the reason a lot of people do this at all. Number four is where the AI earns its keep. A spreadsheet can find the terms with no orders. It can't tell you that "yoga mat bag" is a near miss for your yoga mat while "gym flooring" is a lost cause.

Once that works, keep a few of these in your notes:

- "Which auto campaigns found search terms that sell, and which of those don't have their own exact match keyword yet?"
- "How much of my spend is on my own brand name?"
- "Which products spend on ads while they're almost out of stock?" (You'll need a tool that also reads Seller Central.)
- "What's my ACOS at the top of search compared with everywhere else?"
- "Put the US and Germany next to each other, in dollars."

## When the numbers look wrong

They'll look wrong at some point, and there are usually boring reasons for that.

**Reports take a while.** Amazon builds many reports in the background, and Pipeboard's docs say it can take anywhere from seconds to a few hours. If the AI says that the report isn't ready, it's not broken. Ask again after lunch.

**You're comparing different windows.** Amazon can count sales within 7, 14 or 30 days of the click. If Campaign Manager uses one and the tool uses another, both are right and they won't match. Ask which window it used.

**Yesterday isn't finished.** People click on Monday and buy on Thursday, so the last few days always look worse than they are. I wouldn't cut a bid because of a bad yesterday.

**An account is missing.** Check that you picked it in the sign-in, and that you're connected to the right region.

One more warning. There's no practice mode here. Adspirer's docs point out that Amazon has no sandbox for this, so a campaign you create from a chat is a real campaign. Ask for it paused.

## 12 tools that connect Amazon Ads to ChatGPT or Claude

I put this list together from each company's docs, help pages and price list. I didn't hook them all up to a live seller account, so start with the free plans and trials.

::: names
:::

## They live and breathe Amazon

These know about listings, stock and orders as well as ads.

::: tool marketplaceadpros
best: Sellers who want ads and Seller Central in one chat
how: The weekly plan for a month, to see if I'd miss it
Marketplace Ad Pros is made for one thing, and it's this. It connects Amazon Ads and Seller or Vendor Central to ChatGPT and Claude, so the AI can see your campaigns, orders, listings and stock together.
It's read-only until you switch editing on. After that it can work on bids, budgets, keywords and negatives across Sponsored Products, Brands, Display and DSP.
I like the weekly price, by the way. Ten dollars to find out if a tool is for you is very fair. The catch is the limit of 500 AI questions a week, which sounds like a lot until a chatty AI starts breaking your one question into nine.
+ Reads your orders and stock too
+ Editing is off until you turn it on
+ You can pay by the week
- Only useful for Amazon
- There's a weekly limit on questions
overall: Overall, it's the most Amazon-shaped option for a normal seller.
:::

::: tool helium10
best: Finding out why sales dropped, beyond the ads
how: "My sales are down 20%. Was it ads, ranking or price?"
A lot of sellers already pay for Helium 10, and its connector is included in the Diamond plan. That means keyword volumes, competitor rankings, profit and ad data can all answer the same question.
That's bigger than ads, and I think it's how Amazon works in real life. Sometimes your campaign is fine and a competitor just took your organic spot.
It can also change bids and budgets with your approval. Diamond comes with up to 1,000 connector calls. If you don't use the rest of Helium 10, it's a very expensive way to ask questions.
+ Knows rankings, competitors and profit
+ Included if you're on Diamond already
+ Also covers Walmart and TikTok Shop data
- Diamond is $359 a month at full price
- The cheaper Platinum plan doesn't have it
overall: Overall, switch it on today if you have Diamond. I wouldn't sign up just for this.
:::

## They read and change campaigns

Broader ad tools with proper Amazon support.

::: tool pipeboard
best: Most people who want to start this weekend
how: Read-only for a week, then one small budget change
Pipeboard has a separate server just for Amazon at `https://amazon-ads.mcp.pipeboard.co/`. It covers the sponsored ads, with 39 tools for reading and editing, and you don't need a developer app or a region address.
It works on the free plan. You can limit which accounts it may touch, and there's a read-only option for when you're lending the connection to someone who gets excited easily.
Be careful with archiving. On Amazon, archived means gone for good, and the docs say so clearly.
+ No Amazon developer setup
+ Free plan covers two ad accounts
+ Access per account
- Doesn't manage audiences
- 30 runs a week go quickly on free
overall: Overall, it's where I'd begin if I only wanted Amazon in my chat and nothing fancy.
:::

::: tool adspirer
best: Building Sponsored Products campaigns by talking
how: One new campaign for one product, created paused
Adspirer lists 61 tools for Amazon, across Sponsored Products, Brands and Display. It finds your region by itself, checks if a product is allowed to advertise before it builds anything, and makes every new campaign paused.
That eligibility check sounds small. If you've ever spent half an hour on a campaign for a product that turned out to be suppressed, you know it isn't.
For Sponsored Brands you need Brand Registry. That's Amazon's rule, so no tool gets you around it.
+ New campaigns start paused
+ Checks that the product can run ads
+ Handles negative keywords
- 15 free tasks a month won't cover a big account
- No view of your stock or orders
overall: Overall, this is the one for making campaigns, where most others are better at reading them.
:::

::: tool markifact
best: Changing lots of bids with a last look first
how: A list of 40 bid changes, approved in one go
Markifact covers Sponsored Products, Brands, Display and even Sponsored TV. It can change up to 100 bids or budgets in one go, and each write needs your approval.
Bulk plus approval is a nice mix for Amazon, because nobody has three keywords here. You have 900, and they all want attention.
You pay with credits, and there's no lasting free plan. So figure out what you want from it before you start the trial.
+ Up to 100 changes at once
+ You approve every write
+ Includes Sponsored TV
- $79 a month after the trial credits
- Watching credits is a chore
overall: Overall, it's good for people who already know what to change and hate the clicking.
:::

::: tool synter
best: Brands that also buy through Amazon DSP
how: Reports for free, and Solo only when I want to edit
Synter connects sponsored ads and the DSP (that's Amazon's system for display and video ads on and off Amazon). Each marketplace is its own profile, which matches how Amazon thinks about it.
Reading doesn't use credits, and changing things starts with the $20 Solo plan. That's cheap for a tool that touches DSP.
It's more of a do-everything ad agent than an Amazon specialist, though. It won't notice that your main image is the actual problem.
+ DSP and sponsored ads together
+ Reports don't cost credits
+ Low first paid plan
- No Seller Central data that I could find
- The product does so much that it takes a while to learn
overall: Overall, it's worth a look if DSP is a real part of your budget.
:::

::: tool mango
best: Sellers who also advertise away from Amazon
how: "Where did I waste money this month, on Amazon and on Meta?"
Punchy Mango connects Amazon and nine other ad platforms to ChatGPT, Claude or Cursor through one address, `https://punchymango.com/mcp`. If you send people to your listing from Meta or TikTok, you can ask about both sides at once.
It reads up to 90 days, looks for waste and rejected ads, and shows you each change before it happens. Each ad account also has a spending cap per day, $50 to begin with, and the AI has no way to lift it.
New Amazon campaigns are the basic kind: Sponsored Products, with your products, some keywords and one bid. Now for the big gap. It can't read search term reports or add negative keywords. On Amazon that's half the job, so I wouldn't pick it as the only tool for a keyword-heavy account.
+ Amazon next to nine other platforms
+ You set the daily limit
+ Free plan for one ad account
- Only Sponsored Products for new campaigns
- No search terms or negative keywords
overall: Overall, go for it if Amazon is one of several places you advertise. If Amazon is the whole business, take a specialist.
:::

::: tool optmyzr
best: Agencies that want rules more than chats
how: Describing a rule in plain words and previewing what it catches
Optmyzr is a big PPC tool that supports Amazon next to Google and Microsoft. Through its connector, Claude or ChatGPT can look at your accounts and set up its rule engine, for example "show me targets above 40% ACOS with 20 clicks".
Every change becomes a request that somebody has to review in Optmyzr. For an agency that's really good, because there's a record of who said yes.
Building new campaigns from the chat is only for Google, Microsoft and Meta. On Amazon you'll use it for analysis, rules and roll-ups across accounts.
+ Rules you can use again and again
+ Someone reviews each change
+ Good across many accounts
- Can't build Amazon campaigns from the chat
- Costs more as your ad spend grows
overall: Overall, it's a serious tool for people with more than one account to look after.
:::

## They're mostly for answers

Pick one of these if you're happy to make the changes yourself.

::: tool windsor
best: Asking Amazon questions on ChatGPT's free plan
how: The free plan, one marketplace, search terms only
Windsor.ai has a ChatGPT plugin that it says works even on ChatGPT Free, and it can pull the search term report. So you could be sorting wasted search terms tonight without paying anybody.
The free plan covers one source, one account and the last 30 days. For Amazon it can also make a few changes, like bids, budgets, keywords and negatives. That's only for Sponsored Products.
+ Cheapest way to your search terms
+ Works with ChatGPT Free
+ Can add negative keywords
- Edits are for Sponsored Products only
- One account on the free plan
overall: Overall, it's a great first test, and for a small shop it could be all you need.
:::

::: tool coupler
best: Finding out what you earn after ads
how: Ad spend next to orders and product costs, once a week
Coupler.io puts your Amazon Ads data next to Seller Central, Shopify or a sheet with your unit costs. Then the AI can work out TACOS (ad spend against all your sales, and not only the ones from ads).
That's the number I'd watch. ACOS can look lovely while the business as a whole pays more every month for the same sales.
It takes some setup, because you're building a small data flow first. It's not something you do while the kettle boils.
+ Mixes ads with orders and costs
+ Goes back up to 24 months
+ Covers DSP and Sponsored TV
- You build the flow before you can ask
- The free plan has to be refreshed by hand
overall: Overall, it answers "are we making money?" better than anything else in this group.
:::

::: tool supermetrics
best: Teams that already report with it
how: One question per report, always with dates
Supermetrics can bring Amazon Ads into ChatGPT and Claude, and for Amazon it only reads. If your company already uses it for dashboards, you'd be asking about the same numbers everyone sees in the Monday meeting.
It's picky about how you ask. Each question uses one type of report and needs a date range, and agency profiles aren't supported. Check in your Supermetrics account that Amazon is available for AI chats before you promise it to anyone.
+ Can't change your campaigns
+ Same numbers as your dashboards
+ Lots of other sources
- One report type per question
- Agency profiles don't work
overall: Overall, it's sensible if you have it already, and a lot of money if you don't.
:::

## Straight from Amazon

::: tool amazonadsmcp
best: Teams with API access and someone technical
how: The lite address, with a login that can only view
We covered the setup above, so here's my opinion of it. Amazon's own server reaches further than anyone else's, including account settings and billing, and new features will probably show up here first.
It also makes you do the work: the app, the approval, one connection per region. And it's a beta, so things can move.
If you run ads for a living and you've already got API access, I'd set it up tomorrow. Give it a Viewer login for the first week, because "delete campaign" is on the list of things it can do.
+ Made by Amazon, with the most tools
+ No other company gets your data
+ Can copy campaigns to other countries
- You need approved API access
- One connection for each region
overall: Overall, it's the best one on paper, and the wrong one for most people with a shop to run.
:::

## Which one should you connect?

- **If you've never done this before,** go with **Pipeboard** or **Windsor.ai**. Both cost nothing to try.
- **If you sell on Amazon full time,** take **Marketplace Ad Pros**, or turn on **Helium 10**'s connector if you're paying for Diamond.
- **If you want campaigns built for you,** use **Adspirer**. For big batches of edits, **Markifact**.
- **If you care about profit after ads,** set up **Coupler.io**.
- **If Amazon is only one of your channels,** **Punchy Mango** keeps them in one chat, or **Synter** if you buy DSP.
- **If you have a developer and API access,** go straight to **Amazon's server**.

Amazon keeps adding to its own server, and I'd guess that the setup gets shorter. The day it's a normal "Sign in with Amazon" button, half of this list has a problem.

Until then, connect one, ask about those search terms with 15 clicks and no orders, and see what comes back. I have a feeling you'll be a bit annoyed, and then you'll save some money.
