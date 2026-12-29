---
title: 13 best Google Ads MCP servers, free and paid
keyword: best google ads mcp server
kind: Best tools
live: 2027-01-05T08:50:00Z
desc: Google's own Google Ads MCP server is free but can't pause a campaign. Here's what it can do, and 12 others for reports, keywords, budgets and new campaigns.
---
Google gives away its own Google Ads MCP server for free. So this post could've been one line long.

But then you read the guide, and it turns out Google's server can't pause a campaign. It also can't change a budget, touch a bid or write an ad. It's really good at answering questions, it can add negative keywords, and that's more or less where it stops.

Maybe that's all you need! A lot of people don't want an AI changing their bids. But if you had pictured yourself typing "pause everything that's losing money" and going to lunch, you'll want one of the others.

I spent a good while in the docs of these 13, and I'll tell you which is which. I'm going by what each company writes down, not by results from live accounts, so check the important bits yourself before you hand over a login.

Here we go.

## What is a Google Ads MCP server?

Think of your AI app as a smart coworker who has never been given a login. It knows a lot about Google Ads in general and nothing about yours.

An MCP server gives it the login, in a controlled way. It hands ChatGPT, Claude or Cursor a set of things it may do: get the search terms, look up a keyword, lower a budget. Your AI picks the right one while you talk.

Every server has a different set, and that's basically the whole comparison. Google's has nine. PaidSync's has 198.

(If you've already picked ChatGPT and only want the steps, I wrote down [how to connect Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt).)

## What separates a good one from a scary one

Google Ads is the platform where these servers are the most mature, so I'd be picky.

- **Search terms.** If it can't show you what people actually typed, skip it. That's where most of the wasted money hides.
- **A look before the leap.** Some do a test run at Google first and show you what would happen. That's miles better than "Done!"
- **Undo.** Surprisingly few have it. The ones that do say so loudly.
- **Performance Max.** Plenty of servers handle search and go quiet when you mention it.
- **The setup.** Is it a login, or a Google Cloud project with an API application? One takes two minutes, and the other takes an afternoon and some patience.

Careful with older guides, by the way. Google retired developer tokens on September 9, 2026, and access now belongs to your Cloud project. If a tutorial tells you to go apply for a token, it's out of date.

## 13 best Google Ads MCP servers

Alright, the list:

::: names
:::

::: tool notfair
best: Learning from what you changed last month
how: Making one change a week and checking back on it two weeks later
NotFair does the thing I wish every ad tool did. After you change something, it compares before and after and tells you how it went.
Suppose you cut a bid by 20% in the first week of the month. By the third week you've forgotten, and conversions are down. NotFair still knows, and on Google it can undo it.
It has 121 tools for Google Ads. You see the difference before you approve it, and nothing gets applied without that approval.
The free plan is unlimited for a week and then 300 operations a month, for two ad accounts. For one business that's decent.
+ Shows the effect of past changes
+ Can undo changes in Google Ads
+ No card needed to start
- 300 operations goes fast if you like to chat
- Growth jumps to $99 if you pay monthly
overall: Overall, my first choice for one business on Google. Learning from your own changes is worth more than any audit.
:::

::: tool googlemcp
best: Reports, if you've got a developer around
how: Asking it the weird questions that no dashboard answers
This is the official one. It's free, open source, and it can pull pretty much any number out of your account, because the AI writes the query for you.
It has nine tools. Three of them read. The other six handle small things like images, labels and negative keywords, and it does a test run and waits for you to confirm before anything happens.
It won't create, change or pause campaigns, ad groups, ads, budgets or bids. That's in Google's own guide, so no need to go hunting for a hidden setting.
You also have to run it yourself, with Python and a Google Cloud project. And turning on the API isn't enough at first. You start with test access, and you need to be granted more before it'll read a real account.
+ Free, and straight from Google
+ Very flexible reporting
+ Each change is tested, then confirmed by you
- Can't pause a campaign or edit a budget
- Not for people who don't know what Python is
- Real accounts need approved API access
overall: Overall, the safest option here, mostly because it can't do much damage. Good for analysts.
:::

::: tool optmyzr
best: Agencies with a lot of accounts and a few opinions about process
how: Asking what changed last month, and which of those changes moved the cost per sale
Optmyzr has been doing PPC for ages, and the MCP server gives your AI access to all of that. It can read Google's change log and line it up with what happened to your results. It compares you with other companies in your industry. It'll even tell you which competitor started bidding against you and on which keywords.
Whenever your AI wants to change something, it becomes a request inside Optmyzr. You can edit it, approve it or bin it.
You can also throw a spreadsheet with 800 negative keywords into the chat and it'll sort them into the right campaigns. I got a little emotional reading that one.
The price depends on your ad spend, so it's not for a $500 account.
+ Explains what caused a jump or a drop
+ Turns spreadsheets into changes
+ Compares you with your industry
- Costs more the more you spend on ads
- Takes time to learn everything it does
overall: Overall, for an agency that manages Google seriously, it's hard to beat.
:::

::: tool adloop
best: People who don't trust their conversion numbers
how: Running the tracking check before letting it touch a single bid
AdLoop covers Google Ads together with Analytics and Tag Manager, and it uses all three to answer a question most people skip: are your conversions even counted right?
Here's when that matters. You see 40 clicks and zero sales on Tuesday. Is your landing page bad, or did someone break the tracking on Monday night? Most AI apps would guess. This one can look at both sides.
It builds Search, Shopping, Performance Max and Demand Gen campaigns, always paused. The approval is a card with a button, and the AI can't press it. You can add a budget cap on top.
There's an open source version you run yourself, and a hosted one in Germany.
+ Checks your tracking in Analytics and Tag Manager
+ The AI can't approve its own changes
+ Free for one account, forever
- No Meta or TikTok ads
- 250 operations a month on Free, 100 a day at most
- Smaller company than most here
overall: Overall, the careful person's pick. Try it if your numbers have ever felt a little off.
:::

::: tool paidsync
best: Doing nearly everything from the chat
how: Letting it run the dry run, reading that slowly, then saying yes
PaidSync has 198 tools for Google Ads, and 121 of them can change something. If you're the kind of person who wants to leave the Google Ads website for good, this gets you the closest.
New campaigns run as a test first. Pausing or changing a budget needs a clear yes, and moving a campaign's budget by more than half needs a second one. That's a good rule. My worst budget ideas have all been bigger than 50%.
It works through manager accounts and several Google logins, so it's not only for small teams.
+ Covers Search, Shopping, PMax, Display and Demand Gen
+ Asks twice about big budget moves
+ 100 tasks a month for free
- There's a big gap between free and $99
- In ChatGPT or Claude, the approval question depends on your settings there
overall: Overall, the most complete one if you like to keep your hands on the wheel.
:::

::: tool pipeboard
best: Experienced people who want every bidding option
how: Read-only access for the first week, then changes
Pipeboard's Google server has 74 tools. It covers all the bid strategies, Keyword Planner, Performance Max, and your own custom queries if the normal reports don't cut it.
There's no built-in opinion on what's good or bad. If you ask "how are my campaigns?", you'll get numbers and whatever your AI makes of them. If you ask "switch these four to target CPA at $38", it just does it.
I'd turn on read-only access while you get to know it. New campaigns start paused, but changes to campaigns that are already running are real changes.
+ All bid strategies
+ A read-only option
+ Also runs Microsoft Ads, if you're there too
- Expects you to know what you're doing
- Weekly limit of 30 runs on Free
overall: Overall, a great set of tools for someone who already has the skills.
:::

::: tool trueclicks
best: Getting the same answer twice
how: Asking which failed checks cost me the most money, once a month
Ask an AI to "audit my account" on Monday and again on Thursday, and you might get two different audits. It makes up its own idea of what's bad each time.
TrueClicks fixes that by doing the checks itself, on a schedule, before you even ask. There are more than 150. It looks for broken landing pages, negative keywords that block your good ones, budgets that run dry, and words that waste money across all your search terms. Your AI then explains the results.
In Google Ads you can let it make changes, with a test run and your approval. On Microsoft and Meta it only reads.
And it's free up to $50,000 a month in ad spend, which I had to read twice.
+ More than 150 checks, always done the same way
+ Visits your landing pages to see if they work
+ Free for most small and medium accounts
- Changes only work in Google Ads
- Doesn't make ads
overall: Overall, I'd connect this one no matter what else you use. Free audits that don't change their mind are rare.
:::

::: tool groas
best: Paying only in the months you use it
how: Read-only first, then ticking the box for changes when I'm ready to build
groas has no subscription. You buy credits, and $10 gets you 100 of them.
When you connect it, it can only read, unless you tick a box that says "Also allow changes". I like that it's a box and not a page of settings. After that it can work on keywords, budgets, bids, negatives and ad text, and build Search, Performance Max, Demand Gen and Shopping campaigns.
Did something you regret? Most changes can be undone in one step.
It doesn't make images or video for Google, so have those ready for Performance Max.
+ Read-only until you tick a box
+ One-step undo for most changes
+ No monthly fee
- You won't know the bill until you've used it
- You bring your own images and video
overall: Overall, great if you only do big Google Ads sessions every few weeks.
:::

::: tool adspirer
best: Going from "we sell this" to a full keyword list
how: A new campaign from scratch, with keyword research first
Adspirer has more than 150 tools for Google Ads, and what I'd use it for is building. It pulls real search volumes and bid estimates from Keyword Planner before it writes a thing.
Say you're a locksmith in one mid-sized city. Search volumes there are tiny, and a lot of tools would just shrug. Adspirer's docs say it'll still give you the top 20 and tell you that the numbers are low. That's helpful, and it's honest.
It also covers Performance Max, Display, YouTube and Demand Gen, and reads the search terms behind Performance Max.
+ Keyword Planner data before it builds
+ Works for small local markets
+ Shows Performance Max search terms
- 15 free tasks is one build, maybe two
- Several Google logins need one of the top plans for now
overall: Overall, the one I'd use to launch something new.
:::

::: tool mango
best: Search ads for people who'd rather not learn Google Ads
how: Asking which ads got rejected and why, then fixing those first
Let me start with what's missing, because on Google it matters. Punchy Mango can't add negative keywords, show you a search term report or change a bid strategy. If those words mean something to you, pick another one from this list.
If they don't, keep reading. It makes search campaigns and only those. It checks for rejected ads, broken links, tracking problems and wasted money over the last 90 days. You say what you want in normal words, look at what it's going to do, and say yes or no.
A dog groomer with one search campaign and a $15 daily budget doesn't need 198 tools. She needs someone to notice that the booking link stopped working.
There's a daily limit of $50 to begin with, and the AI can't raise it. Only you can, on the website.
+ Easy to understand for beginners
+ New campaigns start paused, inside a daily limit
+ Free for one ad account
- No search terms report or negative keywords
- Only makes search campaigns on Google
- 15 tasks a month on Free
overall: Overall, good for beginners with small accounts. You'll outgrow it on Google if you get serious.
:::

::: tool superscale
best: Shops that run Google and Facebook together
how: Asking which of the two deserves the next $40 a day
Superscale reads your keywords, search terms and impression share, and suggests edits as cards in the chat. Nothing happens until you press Publish, and working on a draft is free.
Two brands are included, even if you're not on a big plan. So if you run a candle store and a side project with, I don't know, hot sauce, you're covered.
It's not as deep on Google as the specialists. For the day-to-day stuff like budgets, bids, keywords and negatives, it's got what you need.
+ A Publish button on each change
+ Google and Meta in one conversation
+ Drafting an edit costs nothing
- Prices are in euros, plus VAT
- Only 3 credits a day on Free
overall: Overall, a comfortable middle ground for small online stores.
:::

::: tool opusg
best: Cleaning up a messy search campaign
how: A negative keyword session on the first of every month
Opus Growth looks at the search terms that cost money without a conversion and splits them into "clearly wrong" and "not sure". In their example, it leaves "used" and "wholesale" alone, since you might actually sell those. I like that it doesn't just delete everything.
If your tracking isn't confirmed, it won't call that money wasted. It tells you to fix the tracking first.
You can add up to 5,000 negatives in one go, run experiments, export a PDF report, and download leads from your lead forms (Google only keeps those for 60 days, so don't wait).
+ Thinks before it suggests a negative keyword
+ Can set up experiments
+ Data stays in the EU
- One account per platform on Pro
- You pay from day eight
overall: Overall, excellent for search campaigns that nobody has cleaned up in a year.
:::

::: tool cohnenmcp
best: Developers who like the popular open source project
how: As a starting point for something of my own
Before Google released its server, this was the one people shared. It has 731 stars on GitHub, it only reads, and it's easy to follow if you know a little Python.
I'm putting it last because it's getting old. The most recent work on it is from October 2025, and the instructions still have you applying for a developer token, which Google doesn't use anymore.
So check the open issues before you start. For most people, Google's own server does the same job and is still being updated.
+ Free and simple
+ Can't change anything in your account
+ Lots of example questions in the instructions
- No update in over a year
- The setup steps mention developer tokens
overall: Overall, a nice piece of history and an okay base for your own project. I wouldn't start fresh with it today.
:::

## Which one would I pick?

Depends on what annoys you about Google Ads right now.

"I don't know what's wrong." **TrueClicks**, and it's probably free for you.

"I don't know if what I'm doing works." **NotFair**.

"I don't trust the numbers." **AdLoop**.

"I hate building campaigns." **Adspirer** for research and building, **PaidSync** if you want the most control.

"I have 30 clients." **Optmyzr**.

"I just want reports, and I'm technical." **Google's own server**.

"I've never done this before." **Punchy Mango**, and when you start asking about negative keywords, move up to something bigger.

You can also use two. A read-only one for questions and another one for changes is a pretty nice combo, and there's no rule against it. For tools that go beyond the chat, there's my list of [AI PPC management tools](/blog/best-ai-ppc-management-tools).

My guess is that Google will slowly let its own server do more. It started with nearly just reading, and now it can add negatives. When it can pause a campaign too, a lot of the tools above will need a better answer than "we can edit". The ones that check, explain and undo already have one.

Start with one question about last week's search terms. Some of them will be funny. The ones you paid $9 a click for, a little less.
