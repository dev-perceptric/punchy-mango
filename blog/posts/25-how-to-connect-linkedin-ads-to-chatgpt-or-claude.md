---
title: How to connect LinkedIn Ads to ChatGPT or Claude
keyword: connect linkedin ads to chatgpt
kind: How to
live: 2027-01-02T08:11:00Z
desc: LinkedIn's own AI connection is a read-only beta in ChatGPT, so here's how to get more. Which two permissions you need, what the job title data hides, and 12 tools.
---
"Which job titles are we paying for that never fill in the form?"

If I could ask LinkedIn Ads only one question for the rest of my life, it'd be that one. Clicks on LinkedIn cost real money, and it's painful to find out that a chunk of it went to students and people who sell the same thing you do.

Campaign Manager can answer it, sort of, after a few menus and an export. ChatGPT or Claude can answer it in a sentence, once you've connected them. And connecting is where LinkedIn gets a bit weird, because there are two sets of permissions, and the ad account calls things by different names than the tools do.

So here's what I'll go through: whether there's an official connection, the permissions that trip people up, a quick setup, the limits in LinkedIn's data, and four questions I'd ask. Then 12 tools, grouped by the job you'd give them.

Let's start with the bad news.

## LinkedIn's own connection only gets you halfway

There is an official one, but only in ChatGPT. The plugin directory has a LinkedIn Ads plugin, still in beta. It can show your ad accounts, ad sets and results, and it can't change anything. If questions are all you have, try that first.

For Claude, or for making changes, you're on your own. Google, Meta and TikTok all have their own servers for AI apps. LinkedIn doesn't have one that's open to the public.

There's a rumor about a bigger one, and it's decent. PaidSync writes that somebody on LinkedIn's team posted in September about an early test for approved developers. PaidSync also couldn't find it in LinkedIn's docs on December 25. So something might be coming, but you can't plan around it.

You could build your own. For that you'd apply for LinkedIn's advertising API and wait for approval, and the first level only lets you edit up to five ad accounts. Unless you're a developer with a free month, I wouldn't.

That leaves the tools further down. They've already been through the approval, so you just sign in with LinkedIn and pick your account.

## You need two permissions, and people forget the second

This is the most useful part of this post, so stay with me.

**The first one is on the ad account.** Someone sets it in Campaign Manager, and it can be:

- **Viewer:** sees campaigns and reports
- **Creative manager:** edits the ads and nothing else
- **Campaign manager:** creates and edits campaigns and ads
- **Account manager:** the same, plus people and settings
- **Billing admin:** all of that and the payment method

**The second one is on your LinkedIn Page.** Ads on LinkedIn come from a company Page, so to create one or sponsor a post you also need to be a Super admin, Content admin or Sponsored Content poster on that Page.

Say marketing gave you Campaign manager, and the Page belongs to HR because of the job posts. Your tool connects, reads everything and looks great. Then you ask it to make an ad and LinkedIn says no. That's not a bug, it's HR.

Downloading leads from your forms needs a role on the Page as well. So ask for both on the same day.

For questions only, a Viewer login is enough. LinkedIn only gives a Viewer the reading permission, whatever the tool asks for.

## The names don't match

LinkedIn renamed things. What used to be a campaign group is now a **campaign**, and what used to be a campaign is now an **ad set**.

But a lot of tools still speak the old language. So "pause the campaign" can mean one ad set to you and something else to the tool. That's a bad kind of mix-up.

Put this at the top of your chat, or save it in your project:

::: prompt Clear up the names first
In this chat I use LinkedIn's new names. A campaign is the top level. An ad set is inside it, and ads are inside the ad set.

If your tool says "campaign group", that's my campaign. If your tool says "campaign", that's my ad set.

Before you change anything, tell me the level, the name and the ID, and wait for my yes.
:::

## Connecting it

It's quick once the permissions are right.

1. Make an account with one of the tools below and choose LinkedIn. You'll sign in on LinkedIn's own page.
2. Pick the ad account. If you're an agency, check the number and not just the name. Half of all companies seem to have an old one called "Test".
3. In **Claude**, open Connectors and look for the tool. If it isn't listed, add it as a custom connector with the address from its website. The free plan has room for one of those.
4. In **ChatGPT**, look in Plugins first, which works on every plan. Pasting an address by hand is for Business, Enterprise and Edu, says OpenAI.
5. Ask it to list your ad accounts, last week's spend, and what it's able to change.

I've got the longer version of the ChatGPT screens in [my Google Ads setup post](/blog/how-to-connect-google-ads-to-chatgpt), and they don't change much for LinkedIn.

## What the job title numbers don't show you

LinkedIn knows where people work and what they do there, and that's what you're paying for. But the data has some rules, and your AI won't always mention them.

- **It's late.** Job titles, companies and seniority show up 24 to 48 hours after the fact. So don't ask about yesterday.
- **Small numbers are hidden.** If a title or company had fewer than three clicks, leads or whatever you're counting, LinkedIn leaves it out. With a small budget that can be most of the list.
- **You only get the top 100.** That's per ad, per day.
- **Don't add up the days.** Because small numbers get dropped daily, the sum comes out too low. Ask for the whole month as one period.
- **Strangers will be in there.** You'll see companies you never picked. People change jobs, parent companies get mixed in, and audience expansion does its thing.

So if the job title table adds up to 40 leads and Campaign Manager says 61, nobody is lying. The other 21 are just hidden.

## Budgets, or why LinkedIn tests are never cheap

The lowest daily budget is **$10**, for any format. If you let LinkedIn share one budget between ad sets, the campaign needs at least $30 a day. Lifetime budgets start at $100.

Your audience has to have at least **300 people**, or the ads won't run. LinkedIn recommends more than 50,000.

And it's smart to have everything ready 48 hours before you need it, because ads get reviewed first.

Those are floors, not advice. With $10 a day and expensive clicks, you may wait a very long time to learn anything. I'd put the money in one audience and one offer for a few weeks, and tell the AI not to judge before it has enough leads.

## Four questions worth asking

::: prompt Who's clicking and never filling in the form
For [ad account], use the last 90 days as one single period. Don't add up daily rows.

1. By job title, show impressions, clicks, leads and cost per lead.
2. List the titles with a lot of spend and no leads.
3. Do the same by seniority and by company size.
4. Tell me how much of the total is missing from these tables because of LinkedIn's privacy limits.

Suggest exclusions, but don't apply them.
:::

The other three are shorter:

- **"How many people open the lead form and don't send it?"** If lots of people open it and few send it, your form may be too long. My first suspect is always the phone number field.
- **"Where in our document ad do people stop reading?"** If nobody reaches page five, put the good part on page two.
- **"Is our company list seeing the ads too often?"** A list of target accounts gets tired quickly.

The best question is one LinkedIn can't answer by itself, and it's which leads became customers. For that you need a tool that can see your CRM too, or you can paste in an export. A lead that costs $300 and signs is a lot cheaper than one at $60 that never picks up the phone.

::: chat Sample chat with made-up numbers
You: Cost per lead went up this month. What happened?
Claude: It went from $118 to $164. Most of that is one ad set, “Ops leaders, 50 to 200 people”. The form was opened about as often as before, but fewer people sent it.
You: We added a question about budget to that form on the 9th.
Claude: The drop starts on the 10th. I’d test the form without that question before changing the audience.
:::

## 12 tools that connect LinkedIn Ads

I read what each company says about LinkedIn in particular, since "we support LinkedIn" can mean anything from full campaigns to one lonely report. This is based on their own pages, and I haven't put a client's budget through any of them.

::: names
:::

## If you care about leads and forms

::: tool ryze
best: Bringing the leads themselves into the chat
how: "Show me this week's leads, with their job titles"
Ryze AI is an AI assistant for paid ads. On LinkedIn it can pull the answers from your Lead Gen Forms into the chat, so you're reading about real people and not a number that says 14.
You can sort results by job title, company, industry and seniority. Changes to budgets, bids and campaigns only happen after you approve them.
Do think about privacy for a second. Those are names and work emails, and you'd be sending them to an AI app. Ask whoever handles that at your company before you do it.
+ Reads the real form responses
+ No limit on ad accounts
+ Works in Claude and ChatGPT with one address
- $89 a month when the trial ends
- No free plan
overall: Overall, it's the one I'd pick when sales keeps asking "but who are they?"
:::

::: tool opusg
best: Checking the audience size before spending
how: Trying three audiences on paper first
Opus Growth is an ads connection that sets things up in the same order as LinkedIn does, with the new names. It starts everything as a draft, and tells you how big an audience is before you create the ad set.
You can download your form leads with it, if you have the role on the Page. It also shows the bid range LinkedIn suggests and the lowest budget it'll take for your audience.
Make sure you choose the right objective though. Once the ad set exists, you can't change it.
+ Uses LinkedIn's current names
+ Shows audience size and bids early
+ Budget jumps are capped
- You make the forms in Campaign Manager
- One ad account on the smallest plan
overall: Overall, it's great for a small team that wants to do this carefully.
:::

::: tool paidsync
best: Keeping LinkedIn's sneaky defaults switched off
how: Building new campaigns, then checking the draft
PaidSync is a connection with 37 LinkedIn tools. My favorite detail is that new campaigns have audience expansion and the Audience Network switched **off**, unless you ask for them. Both can send your money to people you didn't choose.
A new campaign starts as a draft, and creating it is a test run until you confirm.
It counts your leads and what they cost, but it won't open the names and emails. Depending on your company, that's either annoying or exactly right.
+ Safer settings from the start
+ Creates lead forms and company lists
+ 100 tasks free each month
- Won't show who the leads are
- Only one seat below $249 a month
overall: Overall, the defaults alone make me like it.
:::

## If you go after a list of companies

::: tool markifact
best: Building an audience from companies, titles and skills
how: Describing my ideal customer in one paragraph
Markifact is an AI connector for marketing data and campaigns. You tell it "heads of finance at logistics companies with 200 people or more", and it finds the matching options on LinkedIn and puts them together.
It can make image, video, carousel, text and Spotlight ads, or sponsor a post from your Page. If you've already got a lead form, it attaches that.
Everything waits for your approval. I'd still open the audience in Campaign Manager once, because job titles on LinkedIn are chaos.
+ Good at turning words into targeting
+ Can sponsor existing Page posts
+ In Claude's directory
- Runs on credits
- Starts at $79 a month
overall: Overall, it's my pick for hunting specific companies.
:::

::: tool synter
best: Uploading a company list from the chat
how: Giving it 50 domains and asking what matches
Synter is a connection for ads on more than 30 platforms, and its server is open source. You can hand it a list of company websites and it sends them to LinkedIn as an audience.
It also checks the 300-person minimum before you switch anything on. That sounds tiny, until you've waited three days for an ad set that was never going to run.
Reading your results is free. Uploading lists and making campaigns need the $20 plan.
+ Free to read your data
+ Warns you when a list is too small
+ The first paid plan is cheap
- It's written for technical people
- Uploads aren't in the free part
overall: Overall, good value if the word "endpoint" doesn't scare you.
:::

::: tool windsor
best: Swapping audiences on campaigns that already run
how: Adding this month's customer list as an exclusion
Windsor.ai is a data connector for hundreds of sources, and you can now make changes with it too. On LinkedIn it can upload a company list, and add or exclude audiences on an ad set while leaving the rest of the targeting alone.
Say you've signed 12 new customers and don't want to keep advertising to them. You add them to your customer list, and one message makes sure that list stays excluded.
It can create campaigns, but it's strongest at data. Building an ad means starting from a post you already have.
+ Free plan for one source
+ Changes audiences without touching the rest
+ Covers hundreds of other sources
- New ads need an existing post
- It still uses the older campaign names
overall: Overall, it's a practical one for people who live in reports.
:::

## If you build a lot of campaigns

::: tool adspirer
best: Launching in batches
how: One campaign, five audiences, all from one brief
Adspirer is an ads plugin with 55 tools for LinkedIn. It does image, video, text and carousel ads, forecasts the audience, and can roll things back if a launch goes wrong.
I like how it judges lead campaigns. It looks at cost per lead and ignores return on ad spend, since LinkedIn rarely knows what a deal was worth.
If a campaign shows no leads at all, it tells you to check the tracking first. That's what a sensible colleague would say.
+ Lots of LinkedIn tools
+ Judges B2B campaigns in a fair way
+ You can try it for free
- 15 free tasks isn't much
- Asks for admin access to the ad account
overall: Overall, it's a strong choice if you launch something every week.
:::

::: tool pipeboard
best: A cheap start with deep LinkedIn control
how: Running every change as a rehearsal first
Pipeboard has more than 50 tools for LinkedIn and gives each platform its own address. New ads start in draft, and it can do a rehearsal of a change so you see the result before it's real.
It reads lead form responses too, so you could use it like Ryze and pay less.
It's open about LinkedIn having no public server of its own, and keeps a date on that note. Small thing, but I trust pages with dates more.
+ $29.90 for the first paid plan
+ Drafts and rehearsals
+ Can read form responses
- The free plan is 30 runs a week
- You add other platforms one by one
overall: Overall, probably the best price for what it can do here.
:::

::: tool adkit
best: Cutting job titles that waste money
how: "Rank titles by cost per lead and draft the exclusions"
AdKit is a tool where your AI prepares and you approve. Ask for the job titles that click and never convert, and it drafts the exclusions for you to look at.
It also points out something I'd keep in mind. LinkedIn can spend up to 50% more than your daily budget on a day, so a $100 budget isn't a promise.
You can keep an account on read only for as long as you want, then open it up when you trust it.
+ Drafts you can check on a page
+ Tracks your competitors' LinkedIn ads
+ You choose the access level per account
- Priced per project
- The trial is 7 days, and LinkedIn is slow
overall: Overall, it's nice for people who optimize more than they launch.
:::

## If sales and the boss want answers

::: tool supermetrics
best: Connecting ad spend to closed deals
how: Asking which campaigns brought customers, not leads
Supermetrics is a marketing data tool, and it can see your CRM as well. So you can ask which LinkedIn campaigns led to deals that were won.
It can make changes if you turn that on, per account, with a budget cap for the team and a history of everything.
You'd need at least two sources for this to pay off, LinkedIn and the CRM. The smallest plan covers exactly two.
+ Sees LinkedIn and your CRM together
+ Making changes is off until you allow it
+ Good controls for bigger teams
- Gets expensive with more sources
- One user on the small plan
overall: Overall, it's for the question that really matters, which is money.
:::

::: tool swydo
best: Monthly LinkedIn updates for clients
how: Asking which job functions brought the cheapest leads
Swydo is a reporting tool for agencies. Its connection answers things like "which job functions gave us the cheapest leads" or "how many people opened the form and didn't send it".
If you keep a file with each client's targets, you can add it to the chat and ask who's behind. That's a Monday morning meeting, done.
It won't pause or build anything, so somebody still has to open Campaign Manager.
+ Built for having many clients
+ Reads what happens inside lead forms
+ Real people do the support
- Reading only
- You pay for 10 data sources from the start
overall: Overall, it's a comfy choice for account managers.
:::

## If LinkedIn is one of many

::: tool mango
best: Small companies trying LinkedIn next to other ads
how: Making the images and one paused campaign, then comparing with Google
Punchy Mango is a chat connection for ten ad platforms, with image and video making built in. You approve every change, and the account has a daily limit that begins at $50.
I'd put it here for the team of two that wants to try LinkedIn for a month without learning Campaign Manager. It can make the picture for you, and new campaigns come out paused.
But if company lists are your whole plan, choose something else. It can't do customer list audiences, and that's half the fun on LinkedIn. It also has no logins for teammates.
+ Creates the ad images too
+ A hard limit on daily spend
+ Free plan for one account
- No customer list audiences
- No teammate logins
overall: Overall, it's fine for a first try and not the one for serious account-based work.
:::

## Which one I'd start with

It depends on what you're stuck on:

- **You don't know who your leads are:** Ryze, or Pipeboard if you want to spend less.
- **You have a list of dream customers:** Markifact, or Synter on a small budget.
- **You launch all the time:** Adspirer.
- **You want careful first steps:** Opus Growth or PaidSync.
- **Your boss wants to see revenue:** Supermetrics.
- **You run several platforms with a tiny team:** Punchy Mango. There's also a longer list of [tools for several ad platforms](/blog/best-ai-tools-for-managing-ads-on-several-platforms).

My guess is that LinkedIn lets its own connection make changes at some point in 2027, because everybody else is doing it. When it does, I'd still check what it can do before you cancel anything.

Until then, go and ask about those job titles. Just be ready to find "Student" somewhere near the top.
