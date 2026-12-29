---
title: How to use a Google Ads MCP server without a developer token
keyword: google ads mcp without developer token
kind: How to
live: 2027-01-10T04:40:00Z
desc: Google sunset developer tokens in September 2026, so you don't need one for a Google Ads MCP server. Here's what replaced them, two ways to connect, and 13 tools.
---
You can stop looking for the developer token. It's gone.

Google sunset it on September 9, 2026. There's no token form to fill in, no manager account to open just for that, and no waiting to hear if you're worthy. If you were stuck on that step of some guide, you weren't doing it wrong. The guide is old.

I'm writing this because so many pages still send people there. Setup guides, forum answers, even the docs of a few ad tools. I get why. For years, the token was the first thing you needed, and everybody hated it.

But "you don't need a token" isn't quite the same as "you don't need anything". Google moved the check somewhere else. So let me show you what's asked for now, which two ways you have to connect, what those new access levels mean, how to decode the errors, and how to tell if a guide is out of date. Then there are 13 Google Ads MCP servers that work without a token, Google's own included.

Good news first, details second. Let's go.

## What Google changed

The developer token was a code that every piece of software had to send along when it talked to Google Ads. You got it through a manager account, and it had its own approval.

Now the approval belongs to a **Google Cloud project**. That's the thing in Google's developer console that a program signs in with. Google looks at which project is calling, and what that project is allowed to do. That's all.

Here's what it means in practice, from [Google's own page about it](https://developers.google.com/google-ads/api/docs/api-policy/developer-token):

- **New users don't need a token,** and they don't need a manager account either.
- **Old software that still sends one keeps working.** Google ignores it. In some future version, sending one will cause an error, so developers should take it out at some point.
- **Existing access moved over by itself** to the Cloud projects that had been using the token in the 90 days before.
- **There's one exception.** Google's App Conversion Tracking API still uses a developer token. If you're here to ask ChatGPT about your campaigns, that's not you.

So the question isn't "how do I get a token?" any more. It's **"whose Cloud project am I using?"** And there are only two answers: somebody else's, or your own.

## Way 1: Use a tool that brings its own access

This is the right one for nearly everyone. A company runs the MCP server, its project has Google's approval, and you just sign in. (An MCP server is what lets ChatGPT or Claude get to your ad account.)

You need three things, and none of them are technical:

- A Google login that can open the ad account. **Read-only** is enough for questions, and you'll want **Standard** for changes.
- An account with the tool.
- ChatGPT, Claude, or another AI app that can connect to it.

Then:

1. Find the tool in your AI app's directory, or paste the address that the company gives you.
2. Sign in to the tool.
3. Sign in with Google in the window that opens, and approve the access.
4. Choose the ad account. If you use a manager account, choose the client below it.
5. Ask it to list your accounts.

At no point should it ask you for a developer token. If a hosted tool does, its setup page probably hasn't been updated, and I'd wonder what else hasn't.

For screenshots-level detail on the ChatGPT side, there's [my guide to connecting Google Ads](/blog/how-to-connect-google-ads-to-chatgpt). If you're on Claude, take [this one](/blog/how-to-connect-google-ads-to-claude).

## Way 2: Use your own Cloud project

You'd do this for Google's own MCP server, for something from GitHub, or for something you built. It's for people who are okay with a terminal.

1. **Make a Google Cloud project,** or use one that you have.
2. **Turn on the Google Ads API** in it.
3. **Open the API's overview page** in the Cloud Console and apply for **Explorer** access. Don't skip this one. Without it, you can only reach test accounts.
4. **Set up the sign-in,** either an OAuth client or a service account, in that same project.
5. **Install the server** and give it the project and the sign-in. For Google's that means Python, pipx and gcloud.

If you work under a manager account, you'll also have to tell the server which one, with its login customer ID.

Google says that Explorer is approved automatically in most cases. So this went from "wait and hope" to "click and check". It's a real improvement, and I don't say that about Google consoles very often.

You need the right role on the project to apply. If you're the Owner or an Editor, you're fine. If somebody at work owns it, send them this section.

## Which access level do you need?

There are four now, and each one is a daily limit more than anything else:

- **Test:** you get it when you turn on the API. 15,000 operations a day, but only on test accounts, so it's no use for real campaigns.
- **Explorer:** 2,880 a day on real accounts. For one business asking questions in a chat, I'd expect that to be plenty.
- **Basic:** 15,000 a day. Google says the review is automatic and usually takes minutes, but new applicants have to verify their brand first.
- **Standard:** no daily limit. People at Google look at it, and it takes about 10 business days.

There's one catch with Explorer that you should know. **It can't use Keyword Planner.** It also can't do things like creating accounts, managing users or billing. So if you want your AI to look up search volumes with your own project, plan for Basic.

And use it now and then. If you leave the access unused for 90 days, Google takes it away.

## What the errors really mean

The funny part is that some errors still talk about the token. Don't fall for it.

- **CLOUD_PROJECT_NOT_APPROVED_FOR_PRODUCTION.** Your project only has Test access. Apply for Explorer. On older versions of the API, the same problem is called **ACTION_NOT_PERMITTED**.
- **DEVELOPER_TOKEN_NOT_APPROVED.** This looks like proof that I'm wrong, but no. Google still shows it when Explorer tries something it isn't allowed to do, like Keyword Planner. You need Basic. You don't need a token.
- **It worked for months and then stopped.** Your access may have been removed after 90 quiet days. Look at the API's overview page and apply again.
- **You applied through the API Center** in your manager account and heard nothing. Applications there aren't processed any more. Do it in the Cloud Console.

If you use a hosted tool and see one of these, it's not yours to fix. Send it to their support.

## Is your guide out of date?

You can check in half a minute. If it tells you to do one of these, it was written before September 2026:

- "Apply for a developer token in the API Center"
- "Create a manager account first so you can get a token"
- "Paste your token into `GOOGLE_ADS_DEVELOPER_TOKEN`"
- "Wait for Basic access before you begin"

It doesn't mean that the tool is bad. AdKit's setup guide still mentioned a token when I read it, and there are open-source servers whose files still have a spot for one. If a server refuses to start without that line, look for a newer version. I'd rather not type in fake text to keep old software happy.

## Test it with one question

::: prompt Check the connection, and whose access you're on
Use the Google Ads connection only, and don't change anything.

1. List the Google Ads accounts you can reach, with their IDs.
2. For [account], show clicks, cost and conversions for the last 7 days.
3. Try to get search volume for "[one of your keywords]".
4. Tell me which of these three worked. For the ones that didn't, show me the full error text.
:::

The third question is there on purpose. If one and two work and three gives you an error about approval, you're on your own project with Explorer. And now you know why.

## 13 Google Ads MCP servers that don't need a token

For each one I checked what the company says about tokens and Cloud projects. That's reading, not running, so give your favorite a small job before you trust it with a big one.

::: names
:::

## You just sign in

Their project, their approval, your Google login.

::: tool pipeboard
best: Getting going today, with changes if you want them
how: Free plan, one account, everything paused
Pipeboard's guide says it in so many words: no token and no Cloud project. You add the address, sign in with Google and it works.
There are 74 tools for Google Ads, and what it makes is paused by default. It covers a lot more than Google's own server, which can't build campaigns at all.
The free plan gives you 30 runs a week. A good question can use several of them, so be specific.
+ Setup without any Google paperwork
+ Builds campaigns, paused
+ Free for two ad accounts
- 30 runs a week go fast
- Another company sits between you and Google
overall: Overall, it's the quickest cure for token trouble that I found.
:::

::: tool paidsync
best: Replacing a half-finished API project
how: Everything I wanted to build myself, in one evening
Did you want the token because you were going to build something? Look at PaidSync before you do. It has 198 tools just for Google, and it says that it has Google's approval for Standard access, the highest level.
So there's a good chance your idea already exists in there. You get 100 tasks a month to find out.
+ Google-approved access, no daily limit to manage
+ Covers analytics and Tag Manager as well
+ A decent free plan
- Next step is $99 a month
- You depend on their server and their prices
overall: Overall, it might save you a weekend of coding. Or ruin one, if you were looking forward to it.
:::

::: tool adspirer
best: Keyword research without fighting for Basic access
how: Search volumes for ten ideas before I pay for one click
Remember that Explorer can't open Keyword Planner? With Adspirer that isn't your problem, since it uses its own access and has keyword research built in. It never asks for a token.
From there it goes on to write the ads and set up a paused search campaign. That's a natural order, and it's what I'd use it for.
+ Keyword data without your own approval
+ From keywords to campaign in one chat
+ Works on any ChatGPT plan, it says
- 15 tasks a month for free
- For Claude, it says you need a paid plan
overall: Overall, it's the one to pick if keyword ideas were the reason you wanted a token.
:::

::: tool opusg
best: Changes with a preview, on a clear price
how: Read-only for reports, Standard when I'm ready to edit
"No developer token and no code" is on their Google Ads page, more or less word for word. You sign in with Google, and it reminds you that you need Standard access in the ad account if you'd like to change something.
(Not to be confused with Google's "Standard" API level. Yes, they really gave two different things the same name.)
Each change is shown to you before it's made. It's $49 a month after the trial.
+ Explains Google's access levels well
+ Search terms and negatives
+ Shows changes before they happen
- Paid after a week
- One Google Ads account on Pro
overall: Overall, it's a good fit for one business that wants things to be simple and doesn't mind paying.
:::

::: tool porter
best: A free start with your reports, and room for edits
how: Three accounts, last 30 days, one weekly question
Porter's page lists what you don't need: a token, a project or any keys. You connect Google Ads with a normal sign-in, and the free plan covers three accounts.
It's a reporting company at heart, so you can also get live dashboards out of the chat. Changes are included on free, which isn't common.
+ Three accounts for free
+ Dashboards you can share
+ Edits aren't locked behind a paid plan
- Only 30 days of history on free
- Costs add up per account later
overall: Overall, it's great for a freelancer with three clients. Client number four is where you start paying.
:::

::: tool groas
best: Asking for one job without signing up for months
how: A single check of last month's search terms
groas has its own approved access, so there's no project for you to create. It starts read-only. You have to tick a box to allow changes when you connect it.
You top up credits and pay per job, with no subscription. It also explains Google's server and its own next to each other on its site, and it's fairer about it than I expected.
+ Read-only unless you say otherwise
+ No monthly payment
+ Can build several campaign types
- You need a card before you begin
- Costs are hard to guess in a busy month
overall: Overall, it's nice if you need this three times a year.
:::

::: tool ryze
best: Agencies that used to share one token between clients
how: Mapping the manager account, then asking about each client
In the old days, an agency got one token and put everything behind it. Ryze AI is a simple replacement. Its page says the hosted server brings its own access, and it understands manager accounts and the clients below them.
There are 14 tools for Google Ads: eight that read and six that write, and those wait for your approval. It has keyword ideas and search volumes too.
+ Knows its way around manager accounts
+ Unlimited accounts for one price
+ Can do test runs of some changes
- $89 a month after the trial
- Fewer Google tools than others
overall: Overall, it makes sense from about your fourth client.
:::

::: tool superscale
best: Performance Max, where you need pictures too
how: Making the missing images, then publishing from the card
Superscale's guide says you don't need a Cloud project or a token. You add its address and sign in.
It makes image and video ads and can send them to Google and Meta. For plain text ads on search it's more than you need. For Performance Max, which always wants one more picture, it's handy.
+ Creative and campaigns in one place
+ Free credits each day
+ Changes wait for a button
- Credits for questions too
- Not much for keyword people
overall: Overall, choose it for the visuals. The missing token is a bonus.
:::

::: tool mango
best: Small budgets that need a firm limit
how: One search campaign, paused, with $50 a day as the most it can spend
Punchy Mango handles the Google part itself, so you sign in and choose an ad account, and that's all. Its address is `https://punchymango.com/mcp`.
On Google it makes search campaigns, finds rejected ads and broken links, and asks you before each change. There's a daily limit on every ad account that the AI can't lift.
But let's be fair. If you were chasing a developer token, you're probably a bit of a power user. This one doesn't do search term reports, negative keywords or bid strategies, and it won't make Performance Max campaigns. You might bump your head on the ceiling pretty soon.
+ Setup in a couple of minutes
+ Daily limit on each account
+ Covers nine other ad platforms
- Search campaigns only on Google
- No search terms or negatives
overall: Overall, it's for owners and small teams. Power users will be happier with PaidSync or Google's own server.
:::

## You sign in, and mostly get answers

::: tool windsor
best: Reading your data without giving anyone the keys to your bids
how: Leaving write actions off
Windsor.ai says you don't need a Cloud project. It pulls your Google Ads data, and changing things is a separate setting, so it can stay a pure question machine for as long as you like.
If you wanted the API just to get your numbers out, this does it without any code.
+ Free with one account
+ Changes are off until you want them
+ Same setup for lots of other sources
- 30 days of data on free
- You have to ask good questions to get good answers
overall: Overall, it's the simple answer to "I just want my data in ChatGPT".
:::

::: tool supermetrics
best: Companies where IT has to sign off
how: The same Google Ads numbers that are in our reports
Supermetrics has been getting data out of Google Ads for years, and it says that its connection needs no Cloud project of yours. That's a much shorter talk with IT than "I'd like to run a Python server".
It costs money after two weeks, and the smallest plan only has two data sources.
+ A known name for IT and legal
+ Feeds your dashboards too
+ No project or token to manage
- No free plan
- Small plans are quite limited
overall: Overall, it's for bigger teams, and I'd say overkill for one account.
:::

::: tool optmyzr
best: Search pros who want rules and reviews
how: Preparing negatives in Claude and approving them in Optmyzr
Optmyzr wrote about the end of the token on its own blog, so they've been paying attention. You connect your accounts in Optmyzr and then add it to Claude or ChatGPT.
Whatever the AI wants to change lands in a list, and someone on your team checks it first. And its rule engine does the heavy sorting, so your AI isn't guessing its way through 4,000 keywords.
+ Every change goes through a review
+ Rules do the math, not the AI
+ Good with many accounts
- Priced by ad spend
- More than a small account needs
overall: Overall, it's a strong choice if Google Ads is your job.
:::

## You bring your own project

::: tool googlemcp
best: Developers, and companies that don't want anyone in between
how: Explorer access first, and Basic if I miss Keyword Planner
This is Google's official server, and it's the one people usually needed a token for. Its setup doesn't ask for one any more. You bring a Cloud project with at least Explorer access.
It answers very precise questions. It can also add assets, labels and negative keywords, and it shows you the change before it's made. It doesn't touch campaigns, budgets or bids.
It's at version 0.0.7, so expect it to change. And you're the support team.
+ Free, official and open source
+ Your data goes from Google to you
+ Asks before it changes something
- You need Python and a Cloud project
- Can't edit campaigns, budgets or bids
overall: Overall, with the token gone, it's easier to recommend than ever. Only to people who like this sort of thing, though.
:::

## So, what should you use now?

- **You only wanted ChatGPT or Claude to see your ads:** **Pipeboard** or **Porter**. Both are free to start.
- **You wanted keyword data:** **Adspirer**, or your own project with Basic access.
- **You were going to build your own tool:** try **PaidSync** first, then **Google's server** if you still feel like it.
- **You run an agency:** **Ryze AI** for one flat price, **Optmyzr** for reviews.
- **You run a small business:** **Punchy Mango** for the spending limit, **Opus Growth** for more Google features.
- **You need it once:** **groas**.

I think killing the token was one of the better things Google did for normal people in 2026. It was a gate that made sense for software companies and made no sense for a bakery that wanted to ask one question about its ads.

What I'd watch now is the other side. When it's this easy to connect, it's also easy to connect something you know nothing about. So check who's behind a tool before you press "Allow". You don't need a token for that, only two minutes and a bit of suspicion.

Now go close that old guide. You've got campaigns to talk to.
