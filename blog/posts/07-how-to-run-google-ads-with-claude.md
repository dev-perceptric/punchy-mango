---
title: How to run Google Ads with Claude
keyword: run google ads with claude
kind: How to
date: 2026-12-29
desc: How to connect Claude to Google Ads, audit your account and fix what's wasting money, plus the 12 best tools for it.
---
Claude is really good at reading long, boring things. And a Google Ads account is about as long and boring as it gets.

You can hand it a year of search terms and it'll go through every single one, even the ones on page nine that no human has ever looked at. Then it tells you what you've been paying for, and that's usually when it gets interesting.

A lot of people get stuck on the setup though. You look it up and suddenly you're reading about MCP servers, Python and API tokens, and you just wanted to know why your ads got expensive.

You don't need any of that. There's an easy way that takes about five minutes, and I'll go over it here. I'll also give you a prompt for auditing your account, show you what Claude gets wrong, and go over 12 tools you can use.

Okay, let's dive in.

## Can Claude run Google Ads?

Yes, once you connect it. Claude can't see your account by default. You add a connector, sign in with Google, and then it can read your campaigns and (depending on the tool) make changes.

There are three ways to do it:

- **Upload a file:** Download a report from Google Ads and drop it in the chat. No setup at all, but you have to make the changes yourself.
- **Use a ready-made connector:** You paste a link in Claude and sign in. This is what I'd recommend for most people.
- **Use Google's own server:** It's free, but you have to run it yourself with Python and a Google Cloud project.

You can add a custom connector on Claude's free plan, so you can try all of this without paying. You'll hit the message limit pretty fast with big reports, though.

## Try this before you connect anything

Go to Google Ads, download your search terms report, and give it to Claude with this prompt:

::: prompt Prompt for reading a search terms report
This is a Google Ads search terms report for [business]. We sell [what] in [where]. We don't sell [things people confuse you with].

Sort the search terms into three groups:
1. Clearly right for us
2. Clearly wrong for us
3. Not sure. Ask me about these.

For group 2, add up the cost, and suggest negative keywords. Prefer a few short ones that catch many bad searches. For each one, tell me if it could also block a good search.

Show the total I could have saved.
:::

I love the third group. If you sell new laptops, you should block the word "used". If you sell both, you really shouldn't. Claude has no way of knowing that, so make it ask you.

## How to connect Google Ads to Claude

I'll show you with Punchy Mango. The other connectors on the list work the same way, just with a different link.

1. **Go to claude.ai/customize/connectors.**
2. **Click Add, then "Add custom connector".** Paste `https://punchymango.com/mcp` and continue.
3. **Give it a name and pick OAuth.** That just means you sign in on a page and don't have to copy any secret keys.
4. **Click Connect** and sign in with your email and the six numbers you get.
5. **Turn it on in your chat.** Start a new chat, click the plus button, open Connectors and make sure it's switched on. If Claude says it can't see your ads, it's almost always this.
6. **Ask Claude to connect Google Ads.** Click the link, sign in with Google and pick your account.

If you're on a Team plan, an owner has to add the connector first.

## How to audit your Google Ads with Claude

Now for the good part. Before you let it change anything, ask for an audit:

::: prompt Prompt for a Google Ads audit
Look at my Google Ads account for the last 90 days. Don't change anything.

About us: we sell [what] to [whom]. A new customer is worth about [amount]. I'm happy to pay up to [amount] for one.

Tell me:
1. Which campaigns make money at that price, and which don't
2. Where money went without a result
3. Ads that are rejected, or that lead to broken pages
4. Anything about the conversion tracking that looks wrong
5. What you can't see from here that I should check myself

Put the five most expensive problems first, with the amount next to each. Say how sure you are.
:::

Tell it what a customer is worth. Without that, Claude has no idea if €41 is a great price or a disaster.

Let's say you run a language school in Porto. You spend €50 a day on three campaigns. The audit says "Evening courses" brings in students for €41 each, and "Online courses" costs €190 each. Your third campaign, "Learn Portuguese free", got 400 clicks and zero students. (When you say the name out loud, you can kind of see why.)

So you'd go:

::: chat Sample chat with made-up numbers
You: Pause “Learn Portuguese free”. Move its €12 a day to “Evening courses”.
Mango: Two changes are ready. 1. Pause the campaign “Learn Portuguese free”. 2. Raise “Evening courses” from €25 to €37 a day. That’s inside your daily limit. Nothing is sent until you say yes. Shall I send both?
You: Send the first one. For the second, make it €30. I only have six places left.
Mango: I’ve paused “Learn Portuguese free”. The budget is now ready at €30 a day. Shall I send it?
:::

You know there are only six places left in the class. Claude doesn't. This is why I'd always want a tool that asks first.

## What Claude gets wrong

It's great at this, but keep a few things in mind:

- **It's too polite.** Ask it "which campaign would you kill if this was your money?" and you'll get a much better answer.
- **It writes a lot.** Ask for the top five.
- **It can be too confident about exact match.** Google shows your ads for close variations too, so exact isn't really exact anymore.
- **It can't see your competitors.** If someone new showed up in May and doubled the price of your clicks, it won't know.
- **It believes your tracking.** If you count newsletter signups as sales, it'll get you a lot of newsletter signups.

Alright, let's get into the tools.

## 12 best tools for running Google Ads with Claude

Here are the best tools that connect Claude to Google Ads. I went through their docs, features and prices, and I haven't tested all 12 on a live account:

::: names
:::

::: tool mango
best: Letting Claude suggest while you decide
how: The audit prompt every Friday, then yes or no to each fix
Punchy Mango connects Claude to Google and nine other ad platforms. It looks at up to 90 days, finds waste, broken links, rejected ads and tracking problems, and gets the fixes ready for you.
It can also build a search campaign with keywords and ads, and it leaves it paused. And there's a daily limit on your account that Claude can't change, no matter how nicely it asks.
It doesn't do negative keywords, so use the search terms prompt from earlier for that. If Google is the only place you advertise, one of the Google specialists below will probably take you further.
+ Asks before every change
+ Daily limit Claude can't raise
+ Also works with Meta, TikTok and others
- No negative keywords
- Only search campaigns on Google
overall: Overall, it's a really good fit if you run ads in more than one place and want to stay in control.
:::

::: tool googlemcp
best: People who already use Claude Code
how: Asking weirdly specific questions about my data
This is Google's own MCP server. It's free, and since Claude writes the queries, you can ask stuff like "show me cost by hour for campaigns with a target CPA" and get a real answer.
You run it on your own computer, so your data goes from Google to you with no other company in between. But you need Python and a Google Cloud project, and it's still early (it was on version 0.0.7 when I checked).
It can add negative keywords but it can't create campaigns or change budgets.
+ Free and official
+ Super precise answers
+ Can add negative keywords
- Technical setup
- Can't touch budgets or build campaigns
overall: Overall, if you already live in a terminal, this is a no-brainer.
:::

::: tool ryze
best: Running lots of Google accounts for one price
how: Asking which client is wasting the most this week
Ryze AI has a Claude connector on every plan, and $89 a month covers unlimited ad accounts. It's quick at spotting junk websites, bad hours and searches like "jobs", and it puts a dollar amount on each one.
If you only have one small account, the free tools here can find a lot of the same things.
+ Unlimited accounts
+ Shows what each problem costs
+ You approve the changes
- No free plan
- Runs on credits
overall: Overall, great for freelancers and a bit much for one account.
:::

::: tool adspirer
best: Building new search campaigns
how: Starting from a blank account
Adspirer is in Claude's directory, so you don't even have to paste a link. It looks up real keyword data, writes the ads and builds the campaign for you, paused.
If your account is old and messy, I'd get an audit first and use Adspirer after.
+ Really easy to add
+ Keyword research included
+ 15 free tasks a month
- Tasks run out
- Lower prices need yearly billing
overall: Overall, it's the best starting point if you're new to Google Ads.
:::

::: tool synter
best: Free audits
how: Getting a second opinion before I change anything big
Synter has an official Claude plugin and a free read-only server with 120 tools. You can run reports, find wasted spend and plan campaigns on Google and 30+ other platforms, and you don't pay for any of it.
You only pay when you want it to make changes, and that starts at $20 a month.
+ Free reports and audits
+ Official Claude plugin
+ 30+ platforms
- So many tools that you have to be specific
- Changes need a paid plan
overall: Overall, there's no reason not to have this one connected.
:::

::: tool pipeboard
best: Google Ads nerds
how: Changing ad schedules by typing one sentence
Pipeboard gives Claude a huge list of things it can do in Google Ads. Bids, assets, keywords, schedules, all of it.
It works really well with Claude, because Claude does the thinking and Pipeboard does the clicking. You can start with a read-only key if you're nervous.
+ Deep access to Google Ads
+ Read-only option
+ Unlimited use on paid plans
- Doesn't give you suggestions
- Small free plan
overall: Overall, I'd pick it if you know exactly what you want to change.
:::

::: tool markifact
best: Automating the same Google Ads job every week
how: Turning my Friday audit into something that runs itself
Markifact works inside Claude and also by itself on a schedule. It has a ready-made Google Ads audit with more than 40 checks, it can add negative keywords, and it'll ask for your approval in Slack.
So you can figure out what you want with Claude, then turn it into a workflow and stop thinking about it.
+ Runs on a schedule
+ Audit template included
+ Approvals in Slack
- $79 a month
- Takes an afternoon to learn
overall: Overall, it's the next step once you're doing the same thing in Claude every week.
:::

::: tool windsor
best: Cheap and clean data
how: Comparing Google's conversions with my store's orders
Windsor.ai is a native Claude connector. For $19 a month you can plug in Google Ads, Analytics and your store and ask Claude about all three.
It can pause campaigns and change budgets now too. But it won't tell you what's wrong unless you ask the right question.
+ Low price
+ Combines ads and analytics
+ Easy to connect
- Three sources on Basic
- No suggestions
overall: Overall, it's the one I'd get if I didn't trust my numbers.
:::

::: tool opusg
best: Cleaning up search terms every week
how: The search terms prompt, but without downloading anything
Opus Growth reads your search terms right in Claude, suggests what to block, tells you what it left alone, and waits for you.
For a small Google account, I think this is the most valuable thing AI can do. It handles campaigns, bids and budgets as well.
+ Really good at negative keywords
+ Previews everything
+ Connects to Search Console and analytics
- No free plan after the 7-day trial
- One Google account on the $49 plan
overall: Overall, if Google is most of your budget, start here.
:::

::: tool trueclicks
best: A professional audit for free
how: Running it once a month and having Claude explain the results
TrueClicks checks your Google and Microsoft accounts against more than 100 best practices and gives you a score. And it's free if you spend less than $50,000 a month. Yes, fifty thousand. I had to read that twice.
It's made for agencies, so it uses a lot of PPC words. But it has an MCP connection, so you can just ask Claude what they mean.
+ Free for most people reading this
+ Scores every account
+ Can fix things in bulk
- Made for professionals
- $249 a month if you go over the limit
overall: Overall, it's kind of crazy that this is free.
:::

::: tool adalysis
best: Agencies that only do Google and Microsoft
how: Letting it watch for problems and asking Claude about the alerts
Adalysis runs more than 100 checks on your account all day, forecasts budgets and helps you test ads against each other. It has an MCP server for Google Ads too.
It's $149 a month with unlimited accounts and users. For an agency that's cheap. For a language school spending €50 a day, it'd be about a tenth of the ad budget.
+ Great alerts and ad testing
+ Unlimited accounts and users
+ 30-day trial
- Too much for one small account
- Only Google and Microsoft
overall: Overall, this is a serious tool for people who take search seriously.
:::

::: tool coupler
best: Finding out which clicks became customers
how: Matching campaigns with deals in the CRM
Coupler.io puts your Google Ads data next to your CRM and your invoices, and lets Claude ask questions about it. So you might find out that the campaign with the cheapest leads brings in people who never buy.
It can't make changes to your ads yet (it said coming soon when I looked). So you find the problem here and fix it somewhere else.
+ 400+ apps
+ Ads next to real revenue
+ Free for one account
- Can't change ads yet
- 15 accounts is $132 a month
overall: Overall, it's really useful if your sales take weeks to close.
:::

## Which tool should you use?

Here's how I'd break it down:

- Go with **Punchy Mango** if you want Claude to suggest things and wait for you, on Google and other platforms.
- **Google's own server** if you use Claude Code.
- **Adspirer** if you're building your first campaign.
- **Opus Growth** if you want to stop paying for bad searches.
- **TrueClicks** and **Synter** if you want to spend nothing.
- **Ryze AI** if you have a bunch of accounts.
- **Markifact** if you want to automate it.
- **Adalysis** if you're an agency.
- **Windsor.ai** or **Coupler.io** if you need better numbers.
- **Pipeboard** if you want every setting.

But try the search terms prompt first. It's free, there's nothing to connect, and you'll know in about ten minutes if you've been paying for people looking for free stuff.

I also wrote about [how to run Google Ads from ChatGPT](/blog/how-to-run-google-ads-from-chatgpt) if that's what you use. The steps are a bit different.

Good luck, and don't be too hard on yourself when you see page nine.
