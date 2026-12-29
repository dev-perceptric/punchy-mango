---
title: How to Run Google Ads With Claude
keyword: run google ads with claude
kind: How to
date: 2026-12-29
desc: Connect Claude to Google Ads, audit your account, fix waste and build campaigns with your approval. With prompts and 12 tools.
---
Claude is good at reading long, dull things carefully. A Google Ads account is a long, dull thing that costs you money.

That's a promising match. Give Claude a year of search terms and it'll go through all of them, including the ones on page nine, and explain what it found without rushing you. People who run ads for a living have started leaving it open next to the ads manager all day.

What confuses most people is the plumbing. There are connectors, MCP servers, plugins and something to do with Python, and half of the guides assume you're a developer. You don't have to be. The easy way takes about five minutes, and we'll go through that one first.

**To run Google Ads with Claude, add a connector for Google Ads in Claude's settings, sign in to your Google account, and ask Claude to audit your campaigns. Let it suggest changes, approve the ones you agree with, and have it build new campaigns paused.** You can add a custom connector on Claude's free plan.

- If you want to click and go, use a ready-made connector.
- If you write code, Google has a free server you can run yourself.
- Begin with an audit. It's useful even if you never let Claude change anything.

## Three Ways to Connect Claude to Google Ads

| Way | Good for | What to watch |
|---|---|---|
| Upload a report | Trying it out today | You do every change by hand |
| A ready-made connector | Most people | Which changes it can make, and who approves |
| Google's own server | Developers and larger teams | You set it up, and it can't build campaigns |

### 1. Upload a report

Download your search terms from Google Ads as a file, open Claude, and attach it. This needs no connection and no trust, and it often pays for an hour of your time.

::: prompt Prompt for reading a search terms report
This is a Google Ads search terms report for [business]. We sell [what] in [where]. We don't sell [things people confuse you with].

Sort the search terms into three groups:
1. Clearly right for us
2. Clearly wrong for us
3. Not sure. Ask me about these.

For group 2, add up the cost, and suggest negative keywords. Prefer a few short ones that catch many bad searches. For each one, tell me if it could also block a good search.

Show the total I could have saved.
:::

The third group is where it gets interesting. A shop that sells new laptops should block "used". A shop that sells both shouldn't. Claude can't know, and with this prompt it asks.

### 2. A ready-made connector

A connector lets Claude look at your account by itself, so there's nothing to download. It can also make changes, as far as you allow it. This is what we'd recommend for nearly everyone, and the steps are below.

### 3. Google's own server

Google publishes an MCP server for Google Ads. MCP is a standard way for AI apps to talk to other services. The server is free and open, and it runs on your own computer with Claude Code or Claude's desktop app.

You'll need Python, a Google Cloud project with the right access, and some patience for sign-in screens. It reads everything and writes a little: labels, assets and negative keywords, each one confirmed. It won't create a campaign or touch a budget.

## Connect Google Ads to Claude

These steps use Punchy Mango, our own connector. Others in the list further down work the same way with a different address.

1. **Open the connectors page.** In Claude, go to claude.ai/customize/connectors.
2. **Press Add, then "Add custom connector".** Paste `https://punchymango.com/mcp` and continue.
3. **Name it and choose OAuth.** Call it Punchy Mango. OAuth means you sign in on a page and never paste a secret key.
4. **Press Connect and sign in** with your email and the six numbers we send you.
5. **Turn it on in a chat.** Start a new chat, press the plus button, open Connectors and check that Punchy Mango is switched on. If Claude says it can't see your ads, this is nearly always why.
6. **Connect Google Ads.** Ask Claude to connect your account. Follow the link, sign in with Google and pick the account.

On a Team plan, an owner has to add the connector before anyone else can use it. Send them this section and save yourself a meeting.

## Audit Your Google Ads With Claude

Ask for an audit before you ask for changes. It shows you how Claude thinks about your account, and you get to correct it while nothing is at risk.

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

Question five is our favorite. A good answer will mention things like your auction competitors, the quality of your leads, or whether anyone picks up the phone at lunch.

## A Worked Example: A Language School in Porto

Let's take a made-up language school, Lingua Porto, that teaches Portuguese to people who've just moved there. It spends €50 a day on three search campaigns. Marta runs the school and does the ads on Fridays.

She runs the audit. Claude tells her that the "Evening courses" campaign brings students at €41 each, and "Online courses" at €190. The third campaign, "Learn Portuguese free", has brought 400 clicks and no students. When she reads that name aloud, she can hear the problem.

::: chat Sample chat with made-up numbers
You: Pause “Learn Portuguese free”. Move its €12 a day to “Evening courses”.
Mango: Two changes are ready. 1. Pause the campaign “Learn Portuguese free”. 2. Raise “Evening courses” from €25 to €37 a day. That’s inside your daily limit. Nothing is sent until you say yes. Shall I send both?
You: Send the first one. For the second, make it €30. I only have six places left.
Mango: I’ve paused “Learn Portuguese free”. The budget is now ready at €30 a day. Shall I send it?
:::

Six places left. That's a fact that lives in Marta's head and nowhere in Google Ads. The math said €37, and the math was right about the ads and wrong about the school.

She also asks Claude to write three new headlines for the evening campaign, using the words her students use when they sign up. "Finally talk to your neighbors" does better than "Certified language courses", or at least it's a lot more likely to.

## What Claude Gets Wrong With Google Ads

- **It's polite about bad news.** Ask directly: "Which campaign would you stop if this were your money?"
- **It writes long answers.** Ask for the top five with amounts, or you'll be reading until lunch.
- **It mixes up Google's match types.** Exact match isn't exactly exact any more, because Google includes close variations. If Claude promises that a keyword will only show for one search, don't count on it.
- **It can't see the auction.** It doesn't know that a new competitor arrived in May. You might.
- **It trusts the conversion column.** If you count newsletter signups as sales, it'll chase newsletter signups with great enthusiasm.

## The 12 Best Tools to Run Google Ads With Claude

Each of these connects Claude to Google Ads. We read their websites, help pages and prices in December 2026.

| If you want | Start with |
|---|---|
| Suggestions you approve, on Google and nine other platforms | Punchy Mango |
| Google's own server, for free | Google Ads MCP server |
| A flat price for many accounts | Ryze AI |
| New campaigns with keyword research | Adspirer |
| Free reading and audits across channels | Synter |
| Every setting available | Pipeboard |
| Workflows and Slack approvals | Markifact |
| Data questions for $19 a month | Windsor.ai |
| Negative keywords with a preview | Opus Growth |
| A free audit tool under $50,000 a month | TrueClicks |
| Careful Google and Microsoft work, for many accounts | Adalysis |
| Ad results next to CRM and sales data | Coupler.io |

::: tool mango
best: owners who want Claude to suggest and nothing more
Punchy Mango is our own connector, and it's the one in the steps above. It looks at up to 90 days, finds waste, broken links, rejected ads and tracking trouble, and prepares fixes for you to approve. It builds Google search campaigns with keywords, headlines and descriptions, and leaves them paused.

It can't add negative keywords, so for the search terms job, use the report prompt above or one of the tools below. And if Google is the only place you advertise, a Google specialist will take you further.
+ Asks before each change
+ A daily limit Claude can't raise
+ Same chat for Meta, TikTok and others
- No negative keywords
- Search campaigns only on Google
:::

::: tool googlemcp
best: people who already use Claude Code
Google's server answers very precise questions, because Claude can write the queries itself. "Show cost by hour for campaigns with a target CPA" is no trouble. It's free, and your data goes from Google to your computer without another company in between.

You do the setup, and it takes a while the first time. It's still a young project, at version 0.0.7 when we looked, so expect small changes. It doesn't create campaigns or change budgets.
+ Free, open and made by Google
+ Very precise questions
+ Negative keywords, with a confirmation
- Technical setup
- No campaign creation or budget changes
:::

::: tool ryze
best: people with several Google accounts and one bill
Ryze AI has a connector for Claude on every plan, and the $89 plan includes unlimited ad accounts. It's quick to point at junk placements, bad hours and searches like "jobs", and says what each one costs you.

It also has its own app, so Claude isn't the only way in. For a single small account, though, the free tools on this list can find the same leaks.
+ Unlimited accounts
+ Amounts next to every finding
+ You approve changes
- No free plan
- Credits
:::

::: tool adspirer
best: starting new search campaigns
Adspirer is in Claude's directory, so you can add it without pasting an address. It researches keywords with real data, writes the ads and builds the campaign paused.

If your account is empty, it's a very good place to begin. If it's old and messy, you'd get more from an audit tool first.
+ In Claude's directory
+ Keyword research included
+ 15 free tasks a month
- Limited tasks
- Yearly billing for the lower prices
:::

::: tool synter
best: looking at everything without paying
Synter has a Claude plugin and a free, read-only server with 120 tools. You can run reports, look for wasted spend and draft a media plan for nothing, on Google and more than 30 other platforms.

You pay when you want it to act. Solo is $20 a month. We'd use the free part as a second opinion even if you pay for something else.
+ Free audits and reports
+ Official Claude plugin
+ 30+ platforms
- So many tools that you need to be specific
- Making changes needs a paid plan
:::

::: tool pipeboard
best: Google Ads people who think in settings
Pipeboard hands Claude a long list of Google Ads actions. You can change bids, assets, keywords and schedules by describing them, and you can start with a read-only key.

It's a good partner for Claude, because Claude does the thinking and Pipeboard does the typing. If you don't know what to ask, it won't help you find out.
+ Deep control
+ Read-only keys
+ $29.90 for unlimited use
- No suggestions
- Free plan is small
:::

::: tool markifact
best: repeating the same Google Ads job every week
Markifact works inside Claude, and it can also run by itself on a schedule. It has a Google Ads audit with more than 40 checks and can add negative keywords. Changes can wait for your approval in Slack or in the chat.

Use Claude to work out what you want, and then turn it into a workflow so you never have to ask again.
+ Scheduled workflows
+ Ready-made audit
+ Approvals outside Claude
- $79 a month
- Takes an afternoon to learn
:::

::: tool windsor
best: cheap, clean data in Claude
Windsor.ai is a native Claude connector. Google Ads, Analytics and your shop fit in the $19 plan, and Claude can compare all three. It can also pause and change budgets.

It's the one we'd pick if your main question is "is this number true?"
+ Low price
+ Joins ads with analytics
+ Easy to connect
- Three sources on Basic
- Doesn't tell you what to fix
:::

::: tool opusg
best: weekly search term cleaning
Opus Growth reads your search terms in Claude, suggests what to block, explains what it left alone and waits for a yes. For most small Google accounts, that's the most valuable twenty minutes of the week.

It does campaigns, bids and budgets as well. It's $49 a month after a 7-day trial.
+ Handles negative keywords properly
+ Previews everything
+ Also connects Search Console and analytics
- No free plan
- One Google account on Pro
:::

::: tool trueclicks
best: a professional audit, free for most small accounts
TrueClicks checks Google and Microsoft accounts against more than 100 best practices and gives them a score. It has an MCP connection, so Claude can use what it finds. It's free if you spend up to $50,000 a month, and that covers nearly everybody reading this.

It's made for agencies, so expect professional words. Have Claude translate them.
+ Free up to $50,000 a month in spend
+ A score for each account
+ Fixes in bulk
- Made for professionals
- $249 a month above the free limit
:::

::: tool adalysis
best: agencies that only do Google and Microsoft
Adalysis has more than 100 automatic checks, budget forecasts and ad testing, along with an MCP server for Google Ads. It knows two platforms and knows them very well.

$149 a month includes unlimited accounts and people up to $50,000 in spend. For an agency that's cheap, and for Marta's school it would be a tenth of the ad budget.
+ Excellent checks and alerts
+ Unlimited accounts and users
+ 30-day trial
- Too much for one small account
- Nothing beyond Google and Microsoft
:::

::: tool coupler
best: finding out which clicks turned into customers
Coupler.io puts Google Ads data next to your CRM and invoices and keeps it fresh, and Claude can ask it questions. So you can find out that the campaign with cheap leads brings people who never pay.

Making changes was still marked as coming soon on its pricing page. For now, use it to decide, and make the change somewhere else.
+ 400+ apps
+ Ads next to real revenue
+ Free for one account
- Changes to ads aren't there yet
- 15 accounts cost $132 a month
:::

## What It Costs

Claude's free plan can use a custom connector, though you'll reach its message limit quickly with big reports, so a paid plan helps if you do this every week. The connector is separate. Punchy Mango, Adspirer, Pipeboard, TrueClicks, Synter and Google's server can all be used for free up to a point.

Marta would start at zero. If she used our Plus plan at $29 a month, she'd be paying about 2% of her ad budget, and the campaign she paused was wasting €12 a day.

## Run Google Ads With Mango

With Punchy Mango, our own product, Marta's Friday looks like this. She asks Claude for the audit, reads five lines, says yes to two of them and asks for a new headline. It takes about as long as a coffee.

It won't clean up her search terms, and it won't build Performance Max or Shopping campaigns. She'd do those in Google Ads or with another tool here. Any new campaign it makes is paused, so nothing is spent until she turns it on.

If you prefer ChatGPT, the steps are a little different. See [how to run Google Ads from ChatGPT](/blog/how-to-run-google-ads-from-chatgpt).

## Conclusion

Claude is a patient reader, and Google Ads rewards patience. It'll find the campaign that has cost too much since spring, tell you the amount and wait for you.

Try the search terms prompt today, with a file and no connection. If it finds more than a month's coffee money, connect the account and make it a Friday habit.

## FAQ

::: faq
Can Claude manage Google Ads?
Yes, with a connector. Claude can then read your campaigns and prepare changes, such as pausing ads or building a campaign. What it can change depends on the connector you pick.

Is there an official Google Ads connector for Claude?
Google offers an open-source MCP server that works with Claude if you set it up yourself. For a one-click option, tools such as Adspirer and Windsor.ai are available as Claude connectors.

Does this work on Claude's free plan?
Yes, you can add a custom connector on the free plan. Large audits use up your messages, so ask for a shorter period or a paid plan if you get stuck.

Can Claude create a Google Ads campaign?
Yes, through tools like Punchy Mango, Adspirer or Pipeboard. Google's own server can't create campaigns. Ask for the campaign to be made paused and check it in Google Ads first.

Is Claude or ChatGPT better for Google Ads?
They're both good enough that the connected tool matters more. Claude tends to do well with long reports, and ChatGPT has a bigger list of apps. Use the one you already have open.
:::
