---
title: How to run Google Ads with Claude
keyword: run google ads with claude
kind: How to
date: 2026-12-29
desc: Connect Claude to Google Ads, analyze search terms, audit 90 days of data and make approved changes. With step-by-step instructions, prompts and 12 tools.
---
Claude is well suited to the analytical side of Google Ads. It can work through long search term reports, compare campaigns against a target cost and explain its reasoning, tasks that take considerable time in the Google Ads interface.

There are several ways to give it the data. You can upload a report without any setup, add a hosted connector with a Google sign-in, or run Google's own server. The right choice depends on whether Claude should only analyze the account or also change it.

This guide starts with an analysis that needs no connection, then covers the connector, a full account audit and approved changes. The last part compares 12 tools for Claude, based on their public documentation and plans in December 2026.

## Three ways to use Claude with Google Ads

| Method | Setup | What Claude can do | Suitable for |
|---|---|---|---|
| Upload a report | None | Analyze the file you provide | A first test or a single question |
| Hosted connector | About five minutes | Read live data and, with many tools, make changes | Most businesses |
| Google's MCP server | Python and a Google Cloud project | Run detailed queries and make a few small changes | Developers |

An MCP server is the service that gives Claude access to outside software. "Connector" is the name Claude uses for this type of connection.

## What you need before starting

- **A Claude account.** One custom connector can be added on the free plan. Large reports reach its usage limit quickly, so regular work may need a paid plan.
- **Access to Google Ads.** Read-only access is sufficient for an audit. Changes require Standard or Admin access.
- **The value of a customer.** Estimate the profit from a typical customer and the most you're willing to pay to get one.
- **A list of what you don't sell.** Claude needs this to identify unsuitable search terms.

## Step 1: Analyze a search terms report without connecting anything

In Google Ads, open **Campaigns**, then **Insights and reports** and **Search terms**. Choose the last 90 days, add the cost and conversions columns and download the report as a CSV file. Upload it to Claude with this prompt:

::: prompt Analyze a search terms report
This is a Google Ads search terms report for [business]. We sell [what] in [where]. We don't sell [things people confuse you with].

Sort the search terms into three groups:
1. Clearly right for us
2. Clearly wrong for us
3. Not sure. Ask me about these.

For group 2, add up the cost, and suggest negative keywords. Prefer a few short ones that catch many bad searches. For each one, tell me if it could also block a good search.

Show the total I could have saved.
:::

The third group prevents wrong assumptions. A store that sells only new laptops can exclude "used", but a store that sells both can't, and the report doesn't show the difference. Answer Claude's questions before you add any negative keywords.

Google hides some search terms with little activity, so the costs in the report may be lower than the campaign total.

## Step 2: Connect Claude to Google Ads

If your tool appears in Claude's connector directory, select it there and sign in. For a tool with its own address, follow these steps. The example uses Punchy Mango:

1. Open claude.ai/customize/connectors.
2. Select **Add**, then **Add custom connector**.
3. Paste `https://punchymango.com/mcp` and select **Continue**.
4. Enter a name and choose OAuth as the sign-in method. You don't need to copy an API key.
5. Select **Connect** and sign in with your email address and the 6-digit code.
6. Start a new chat, select the plus button, open **Connectors** and switch the connector on.
7. Ask Claude to connect Google Ads. Open the link, sign in to Google and choose the account.

On a Team plan, an owner has to add the connector to the workspace before members can use it.

Finish with a check: ask for last week's spend by campaign and compare it with Google Ads for the same dates.

## Step 3: Audit the account

An audit should come before any change. This prompt gives Claude the business information that the account doesn't contain:

::: prompt Audit a Google Ads account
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

The amount per customer is the most important input. A cost of $45 per lead may be excellent for a law firm and too high for a cleaning service. Without this figure, Claude can only compare campaigns with each other.

Point 5 shows the limits of the connection. Depending on the tool, Claude may not see search terms, Quality Score, bid strategies or change history. Check those areas in Google Ads or use a tool that covers them.

## Step 4: Verify the main findings

Before you act on the audit, confirm three things:

1. **Volume:** ask how many clicks and conversions support each finding. Be careful with campaigns that have fewer than 100 clicks.
2. **Tracking:** check under **Goals** in Google Ads which conversion actions are primary. A newsletter signup shouldn't count the same as a purchase.
3. **Context:** consider sales by phone, repeat customers and seasonal changes that aren't in the data.

A direct follow-up question often helps: "Which campaign would you pause first at my target cost, and what evidence would change your mind?" It leads to a clear recommendation and names the uncertainty.

## Step 5: Approve specific changes

Give Claude the action, the campaign and the new value. If you agree with only part of a proposal, say so.

::: chat Sample chat with made-up numbers
You: Pause the campaign "Free lessons" and move its $12 a day to "Evening courses".
Mango: Two changes are ready. 1. Pause "Free lessons". 2. Raise "Evening courses" from $25 to $37 a day. This is within your daily limit. Nothing has been sent. Do you want to send both?
You: Send the first one. Change the second to $30, because the course has only six places left.
Mango: "Free lessons" is paused. The budget change to $30 a day is ready. Do you want to send it?
:::

In this example, the limited number of places is a fact only the business knows. Approval lets you add that information before a change goes live.

When Claude asks for permission to use a tool, choose the one-time option for anything that edits the account. Standing permission is reasonable for read-only actions.

## Step 6: Repeat the review

Use a fixed schedule, so results remain comparable:

- **Every week:** review spend, broken links, rejected ads and new search terms.
- **Every month:** compare campaigns with your target cost and decide on budgets.
- **Every quarter:** repeat the full audit from step 3 and review the conversion setup.

Keep a short list of approved changes with the date and reason. Paste it into the next session, or save it in a Claude project, so the assistant can relate a change in results to an earlier decision.

## Common problems and how to fix them

- **Claude says it can't access the account.** The connector isn't switched on in this chat. Open the plus menu and check **Connectors**.
- **The wrong account appears.** You signed in with another Google login, or a manager account contains several clients. Name the account in your request.
- **The answer is too long.** Ask for the five most important points in a table with cost, evidence and suggested action.
- **Claude expects exact match to show only identical searches.** Google also includes close variants with the same meaning, so exact match keywords need search term reviews too.
- **It can't explain a rise in click prices.** New competitors aren't visible in standard campaign data. Look at auction insights in Google Ads.

## Tools for running Google Ads with Claude

::: names
:::

### For editing and building campaigns

Each of these connects to Claude and can change campaigns.

::: tool mango
best: Small accounts that need clear approvals and advertise on other platforms too
Punchy Mango is a connector for Claude, ChatGPT and Cursor (now Grok Build) that manages ads on ten platforms. Small businesses can use it to review Google campaigns, change budgets and set up new search ads without working in Google Ads.
The connector has a simple approval process: Claude presents the change, and nothing is sent until you agree. It can carry out most of the audit in step 3, including campaign costs, rejected ads, broken links and tracking problems. It can't perform step 1, because it doesn't access search terms, and it can't add negative keywords. If search is your main channel, combine the CSV method with this connector or choose Opus Growth.
* **90-day reports:** compare spend, results and cost per result by campaign and ad.
* **Search campaign creation:** prepares keywords and ads in a paused campaign.
* **Budget and status changes:** apply after confirmation in the chat.
+ **Works on Claude Free:** it can be the one custom connector the plan allows.
+ **Daily cap outside Claude:** the limit can only be raised by you on the website.
+ **Same process on ten platforms:** useful if Google isn't your only channel.
- **No keyword analysis:** search terms, negatives and Quality Score aren't available.
- **No edits to live ad text on Google:** a new ad has to be created.
- **No automatic checks:** Claude has to be asked.
overall: Punchy Mango is a good fit for owners who want supervised changes and simple reports. Advertisers with large keyword accounts need a more specialized connector.
:::

::: tool adspirer
best: Building a complete campaign from a brief in Claude
Adspirer is an ads agent for Google, Meta, LinkedIn, TikTok, Amazon and ChatGPT Ads. It connects to Claude and ChatGPT and can also be reached by Slack and email. It's designed for marketers, agencies and owners who create campaigns regularly.
Its process has a fixed order: check the account, research keywords, write and validate the ads, then create the campaign. This makes it more reliable for new campaigns than asking Claude to invent keywords. Set limits in your brief, for example three ad groups and 20 keywords, because a small budget can't support a large structure. The free plan's 15 tasks cover about one campaign and a few reports.
* **Researched keyword lists:** include volume and click costs.
* **Validated ad copy:** checks length and format before creation.
* **Waste analysis:** finds costly search terms and adds negatives.
+ **Covers every major Google format:** from Search to Demand Gen.
+ **Saved preferences:** remembers targets and brand instructions.
+ **Paused campaigns:** give you time to check settings.
- **Counted usage:** audits with many reports can use the allowance quickly.
- **Monthly price is higher:** Plus costs $49 without a yearly commitment.
overall: Choose Adspirer if your main goal is launching new search campaigns with Claude. For frequent analysis, Opus Growth or Pipeboard is more economical.
:::

::: tool pipeboard
best: Specialists who want Claude to reach detailed account settings
Pipeboard is a hosted server that connects Claude to Google Ads and ten more platforms. Its functions include campaigns, bids, keywords, assets, schedules and reporting. Agencies, technical marketers and developers are the main users.
It works best with precise instructions. You name the account, the campaign and the intended result, and Claude selects the tool. For an audit, connect it with `?read_only=true` at the end of the address, then replace the connection when you're ready to edit. The free plan includes 30 runs a week. Since an audit requires several runs, it may take a large part of that allowance.
* **Broad settings access:** covers schedules, assets and bids.
* **Read-only connection:** prevents any change during an audit.
* **Google Analytics data:** can be added without an account slot.
+ **No run limit from Pro:** suitable for detailed, repeated analysis.
+ **Several accounts:** each request identifies the account it applies to.
+ **Read-only tokens:** let colleagues analyze without editing.
- **No optimization logic of its own:** Claude and you provide the judgment.
- **Higher plan for bulk edits:** Premium costs $99 a month.
overall: Pipeboard is a strong connector for people with solid Google Ads knowledge. It gives beginners too little direction.
:::

::: tool opusg
best: Search term reviews and negative keywords inside Claude
Opus Growth is listed in Claude's directory and connects Google Ads with Analytics, Search Console, Tag Manager and several other ad platforms. It's intended for smaller companies, consultants and agencies. One connection covers ten ad platforms, although this guide only needs its Google functions.
It performs step 1 with live data, so you don't have to export a report. Claude groups the terms, suggests negative keywords with reasons and lists uncertain cases separately. After your approval, they're added to the account. It can also read impression share, bid strategies and the last 29 days of change history, which fills most of the gaps from step 3. With a manager account, choose the specific client while you set it up.
* **Live search terms:** can be reviewed and excluded from the chat.
* **Change history:** helps relate a drop in results to an edit.
* **Experiments:** creates and evaluates Google Ads tests.
+ **Directory listing:** no server address is needed.
+ **Capped budget increases:** at most 50% in one step.
+ **Unlimited questions:** no credits or tasks for ad management.
- **Costs $49 after the trial:** there's no free version.
- **One Google account on Pro:** freelancers with several clients need Agency.
overall: Opus Growth is the most suitable option for search-focused accounts in this guide. Advertisers who also need images and videos will require another tool.
:::

::: tool ryze
best: Managing many Google accounts with regular audits
Ryze AI is an AI agent that audits and optimizes Google, Meta, TikTok, LinkedIn and Microsoft ads. It has its own app and a connector for Claude. Freelancers, agencies and companies with several accounts are its main audience.
The service examines accounts independently, so you can ask Claude about findings that already exist. Google audits include missing negative keywords, unsuitable placements, weak hours and Quality Scores, each with an estimated amount. Changes require approval. When you connect Claude, you choose which workspaces it can access, which keeps clients separate. The plan has a flat price, but the audits use its monthly credits.
* **Automatic Google audits:** run without a request in Claude.
* **Estimated impact:** ranks fixes by potential savings.
* **Workspace selection:** limits Claude to certain clients.
+ **Unlimited ad accounts:** included in the $89 plan.
+ **Before-and-after view:** makes proposals easier to assess.
+ **Reversible edits:** approved changes can be undone.
- **Subscription or trial required:** the Claude connector isn't free.
- **Limited workspaces:** the first plan has three.
overall: Ryze AI is a sensible choice if you manage several accounts and want recurring audits. For one account, the prompt in step 3 with a cheaper connector is enough.
:::

::: tool synter
best: Free analysis in Claude with the option to add more channels
Synter provides plugins for Claude, Grok and several coding tools and connects more than 30 ad platforms. An open source, read-only server is free. The paid product adds campaign creation and management and is aimed at technical marketers.
For Google Ads, the free version is sufficient for reports, waste analysis and conversion checks. Claude can plan a campaign with it, but you have to create the campaign yourself. Solo, at $20 a month, adds changes that you approve one at a time. Compared with Google's own server, Synter's plugin is easier to install and supports other platforms as well.
* **Read-only server:** 120 tools for reports and diagnostics.
* **Campaign drafts:** remain paused until approved on paid plans.
* **Conversion audit:** checks whether tracking is complete.
+ **Free without expiry:** useful for analysis on a small budget.
+ **Low price for editing:** the first paid plan costs less than most alternatives.
+ **Open source option:** its functions can be reviewed.
- **Paid trial requires a card:** cancel it if you only need reading.
- **Credits apply to additional work:** creatives and heavy use reduce the balance.
overall: Synter is a good free starting point for analysis and an inexpensive upgrade for changes. Non-technical users may prefer a connector with simpler documentation.
:::

::: tool markifact
best: Scheduled Google Ads audits with approval by message
Markifact is an automation platform for marketing with agents, workflows and an MCP connection for Claude. It works with 14 ad platforms and many business tools. Marketing teams and agencies use it to standardize recurring work.
You can explore the account in Claude and then build a workflow for the review in step 6. The Google Ads audit template contains more than 40 checks and can deliver its findings as slides or a message. In Claude, choose individual approval for write actions, because Markifact follows the permissions of the app. In its own workflows, approval can be sent to Slack, WhatsApp or email.
* **Audit template:** more than 40 checks for Google Ads.
* **Scheduled workflows:** run weekly or monthly without a prompt.
* **Report output:** creates slides, sheets and messages.
+ **Reusable process:** the same review works for many accounts.
+ **Paused creation:** new campaigns aren't active immediately.
+ **Read-only accounts:** can be defined in the connection.
- **Credit-based:** each report and change uses at least one.
- **Too extensive for occasional use:** Pro starts at $79 a month.
overall: Markifact is recommended when an audit should run regularly without manual work. A single owner with one account can use the prompts in this guide instead.
:::

### For audits and monitoring

These products check accounts with fixed rules, and Claude explains or processes the findings.

::: tool trueclicks
best: Free automated audits below $50,000 in monthly ad spend
TrueClicks monitors Google and Microsoft Ads accounts with more than 150 automated checks and also reads Meta performance data. It's listed in Claude's directory and used by agencies, freelancers and in-house teams. Its web app shows scores, alerts and budgets, and the Claude connection uses the same data.
The checks are carried out by code, and Claude interprets the results. This is more consistent than asking an assistant to look for every issue from the beginning. You can ask which search terms wasted the most or which landing pages have errors. Google Ads changes run as a test first and need approval. All functions are free as long as the connected accounts spend no more than $50,000 a month in total.
* **150+ checks:** cover settings, keywords, ads, budgets and landing pages.
* **Bulk fixes:** correct a repeated issue in several places.
* **Alerts and budget tracking:** report unusual developments.
+ **Full free plan:** unlimited Google and Microsoft accounts are included.
+ **Consistent results:** the same checks run every time.
+ **Claude directory listing:** installation takes a few steps.
- **Sharp price change above the limit:** the next level costs $249 a month.
- **Same email domain for a team:** external freelancers can't easily join.
- **No campaign building from a brief:** its focus is quality control.
overall: TrueClicks is the best free addition for Google Ads users of any skill level. For creating campaigns, combine it with Adspirer or another builder.
:::

::: tool adalysis
best: Agencies that need detailed search audits and ad testing
Adalysis is an optimization platform mainly for Google and Microsoft Ads, with support for Meta and LinkedIn added recently. It runs over 100 checks daily and includes ad tests, Quality Score tracking and budget tools. The typical user is an agency or an experienced PPC manager.
Claude can access Google Ads data through the Adalysis MCP server, while testing and automation take place in the platform. This is useful if you want to discuss a complex account but keep control in a professional interface. The rule engine can correct certain alerts automatically and logs each action. All plans include unlimited accounts and users, and the price depends on total ad spend.
* **Automated ad testing:** compares ads in every ad group.
* **Quality Score history:** shows how components develop over time.
* **Search term analysis:** uses n-grams to find recurring words.
+ **Every feature in every plan:** higher prices only reflect ad spend.
+ **Unlimited users and accounts:** practical for agencies.
+ **30-day trial:** long enough for a full monthly review.
- **AI connection limited to Google:** other platforms are managed in the app.
- **Starts at $149 a month:** too expensive for most small accounts.
overall: Adalysis suits professionals who need detailed control over search campaigns. Smaller advertisers should try TrueClicks first.
:::

### For data and technical setups

Use these if Claude should mainly read data, or if you prefer to run the connection yourself.

::: tool googlemcp
best: Claude Code and Claude Desktop users with technical experience
Google's MCP server for Google Ads is free and open source. It runs on your own computer or cloud service and gives Claude direct access through the Google Ads API. It's intended for developers and analysts.
For local use, you need Python 3.11 or later and a Google Cloud project with the Google Ads API and a suitable access level. Developer tokens are no longer required. Claude can then answer specific questions, such as which campaigns lost impressions to budget by week. The server can add negative keywords, labels and assets after confirmation, but no campaigns, budgets or bids. You can disable all edits in the configuration.
* **Detailed reporting:** queries almost all Google Ads fields.
* **Confirmed small changes:** include negatives and shared lists.
* **Keyword conflict warnings:** flag negatives that would block active keywords.
+ **Maintained by Google:** there's no additional ad software in between.
+ **Free of charge:** no accounts, tasks or seats are counted.
+ **Can run locally:** the server doesn't have to be public for desktop use.
- **Not available with a simple web sign-in:** you have to install and maintain it.
- **Limited editing:** campaign management isn't included.
overall: Google's server is the best choice for technical users who want precise data. Business owners without this background should use a hosted connector.
:::

::: tool windsor
best: Asking Claude about Google Ads and business data together
Windsor.ai connects over 350 data sources to Claude, spreadsheets and data warehouses. Its Claude connector is ready to use, and the company addresses analysts, agencies and small marketing teams. It can report on Google Ads alongside other channels, your store and your CRM.
It answers questions that Google Ads alone can't, for example how leads from each campaign developed in the CRM. Up to ten years of history make seasonal comparisons possible on suitable plans. Windsor.ai can also pause campaigns or change budgets, but some of these actions may run without another question if Claude has standing permission. Set the permission to ask each time.
* **Cross-source questions:** combine ads, CRM, store and analytics.
* **Long data history:** supports year-over-year analysis.
* **Other destinations:** send the same data to Google Sheets or BigQuery.
+ **Inexpensive for several accounts:** Basic allows 75.
+ **No limit on users:** analysts and managers can share access.
+ **Trial of 30 days:** covers a complete reporting period.
- **Three sources on Basic:** more connections raise the price to $99.
- **Limited campaign functions:** detailed Google settings aren't covered.
overall: Windsor.ai is the right choice when the question goes beyond ad metrics. It isn't the tool for detailed campaign editing.
:::

::: tool coupler
best: Reliable calculations with ad spend and revenue
Coupler.io combines data from more than 400 applications and makes it available to Claude, spreadsheets and dashboards. It's a no-code product for teams that need regular reports from advertising, CRM and accounting data. Data can be sent to a sheet, a dashboard or Claude from the same setup.
Claude turns your question into a query, and Coupler.io calculates the result from a stored data set. This suits step 4, where campaign figures need to be compared with real orders or deals. Since Claude reads a copy, it can't change a campaign. The company lists actions for Google Ads as coming soon. Answers are only as current as the last refresh, which is manual on the free plan.
* **Prepared data sets:** join Google Ads with CRM or accounting data.
* **Query-based answers:** reduce calculation errors by the assistant.
* **Automatic refresh:** available on paid plans.
+ **No risk to live campaigns:** the connection is for reading.
+ **Large app catalog:** includes QuickBooks, Xero and HubSpot.
+ **Unlimited users from Active:** suitable for larger teams.
- **Data can be outdated:** check the last refresh before making a decision.
- **Few accounts on Starter:** three for $32 a month.
overall: Coupler.io is worth considering if revenue data is spread over several systems. To act on findings, you need a second tool or Google Ads itself.
:::

## Which tool should you choose?

- **You only want an audit:** use TrueClicks, Synter's free server or the CSV method.
- **You want to block unsuitable searches:** choose Opus Growth.
- **You're building a first campaign:** use Adspirer.
- **You run small campaigns on several platforms:** Punchy Mango covers them in one connector.
- **You manage many clients:** compare Ryze AI, Adalysis and Markifact.
- **You're a developer:** Google's server gives you the most direct access.

For the equivalent process in OpenAI's assistant, read [how to run Google Ads from ChatGPT](/blog/how-to-run-google-ads-from-chatgpt).

## FAQ

### Can Claude access my Google Ads account directly?

Not by default. You add a connector and sign in with Google, or upload exported reports. The connector and your Google Ads role determine whether Claude can only read or also make changes.

### Does this work with Claude's free plan?

Yes. The free plan allows one custom connector, and file uploads are possible too. The message limit is the main restriction, particularly with long reports or several accounts.

### Is Claude better than ChatGPT for Google Ads?

Both can analyze reports and use connected tools. The connector, the quality of the data and your instructions have more influence than the assistant. Choose the one your team already uses and whose plan supports the connection you need.

### Can Claude add negative keywords?

Yes, with a connector that supports them. Opus Growth, Adspirer, PaidSync and Google's own server are examples. Review each suggestion for searches it might block unintentionally before you approve it.

### How do I disconnect Claude from Google Ads?

Remove the connector in Claude's settings, then disconnect the ad account in the tool itself. Finally, open the connections page of your Google Account and remove the tool's access. The first step alone doesn't always end the tool's connection to Google.
