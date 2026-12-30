---
title: How to run Google Ads from ChatGPT
keyword: run google ads from chatgpt
kind: How to
date: 2026-12-29
desc: Connect Google Ads to ChatGPT, review wasted spend, make changes safely and build a search campaign. Includes prompts and 12 tools compared.
---
ChatGPT can work with a live Google Ads account once you connect the two. It can report on spend, find ads with broken links, pause campaigns, change budgets and prepare a new search campaign, all from a conversation.

By default it has no access to your account, so its advice stays general until you add a connection. The connection also decides what's possible: some tools only read data, while others can edit bids, keywords and ads.

This guide covers the setup, a first review, safe changes and building a campaign, with prompts you can copy. It then compares 12 tools that connect Google Ads to ChatGPT, using the companies' own documentation and price lists from December 2026.

## What you need before starting

- **A ChatGPT plan that supports your connection.** Plugins from ChatGPT's directory can be opened on every plan. Adding your own MCP server with full access is meant for Business, Enterprise and Edu on the web, and a workspace admin may have to allow it.
- **The right role in Google Ads.** Standard or Admin access lets a connected tool make changes. With read-only access, you can only get reports.
- **Conversion tracking you trust.** ChatGPT judges campaigns by the conversions Google records. If one form submission is counted twice, every cost per lead will be wrong.
- **Two numbers.** Write down your daily budget and the most you can pay for a lead or sale. Without them, ChatGPT can't tell whether a result is good.

MCP stands for Model Context Protocol. It's the standard that lets an AI app read data from other software and take actions in it.

## Step 1: Connect Google Ads to ChatGPT

There are two ways to do this. The tools below state which one they use.

### Option A: install a plugin from the directory

Open **Plugins** in ChatGPT's sidebar, search for the tool, open its page and select **Install plugin**. Sign in to the tool, connect Google Ads through Google's own sign-in page and choose the account. Then start a new chat, type `@` and select the plugin.

### Option B: add a custom MCP server

This example uses Punchy Mango, which isn't in the directory. The process is nearly the same for any other server.

1. On a computer, open chatgpt.com/plugins.
2. Select the plus button, then **Add custom MCP server**.
3. Enter "Punchy Mango" as the name and `https://punchymango.com/mcp` as the server URL. Keep the authentication set to OAuth.
4. Read the notice, check **I understand and want to continue**, and select **Create as a plugin**.
5. Install the plugin. This is a separate step after creating it.
6. Sign in with your email address and the 6-digit code you receive.
7. Ask ChatGPT to connect your Google Ads. Open the link it gives you, sign in on Google's page and pick the account.

If **Add custom MCP server** doesn't appear, your plan or admin settings don't allow it. You can add the same address in Claude instead, where the free plan includes one custom connector.

## Step 2: Confirm that the data is correct

Ask a question you can check yourself:

::: prompt First question after connecting
Show my Google Ads spend and results for the last 7 days, by campaign. State the account name, the currency and the exact dates you used. Don't change anything.
:::

Open Google Ads, set the same dates and compare. Small differences on the most recent day are normal because conversions can arrive late. If the totals differ clearly, check the account, the time zone and whether both sides count the same conversion actions.

## Step 3: Review the account before changing it

Spend the first week on reports only. This tells you how reliable the answers are and gives you a baseline to compare later changes against. Start with four questions:

1. Which campaigns and ad groups spent the most without a conversion in the last 30 days?
2. Are any ads rejected, or do any lead to a page that doesn't open?
3. Which campaigns are limited by their budget, and which of those reach the target cost?
4. Which search terms used budget but don't match the products or services on offer?

The last question requires a tool that reads search terms, such as Opus Growth, Adspirer or Superscale. Punchy Mango can answer the first two, but it doesn't have access to search terms or keyword data.

Always ask for the number of clicks behind a statement. An ad group with 12 clicks and no conversion hasn't shown anything yet, while 300 clicks without a conversion is a reason to act.

## Step 4: Make small changes with approval

Once the reports match, move on to edits. Good first changes are a repaired link, a paused ad group with clear waste and new negative keywords. Make one type of change at a time, so you can see its effect.

::: chat Sample chat with made-up numbers
You: Check my Google Ads for the last 30 days. Which ad groups cost money without bringing calls?
Mango: The campaign "Boiler repair" spent $1,190 and brought 31 calls, about $38 each. Its ad group "Boiler installation" spent $310 of that and brought 1 call. One ad also leads to a page that no longer opens.
You: Pause that ad group and tell me which ad has the broken page.
Mango: The pause is ready and hasn't been sent. The ad is "Boiler broken today?" and it links to /emergency-repairs. Reply yes to send it.
:::

Before you approve, add what the account can't show. In this example, one installation job may be worth more than ten repairs, so a single call for $310 could still be profitable.

Use these rules for every change:

- **Ask for the old and new value.** "Lower the budget" isn't enough. The proposal should say "from $40 to $30 a day".
- **Keep confirmations switched on.** Don't choose an "always allow" option for actions that edit your account.
- **Raise budgets gradually.** Increases of 10% to 20% are easier to evaluate than a doubled budget.
- **Keep a record.** Google Ads shows edits under **Change history**, including those made through connected apps.

## Step 5: Build a search campaign

Write the ads first and the campaign second. The following prompt works even without a connection:

::: prompt Write Google search ads
You write Google search ads for [business], which sells [product or service] in [place].

Use only these facts:
[prices, delivery times, guarantees, opening hours]

People will see this ad when they search for: [3 to 5 searches]

Write 15 headlines of 30 characters or fewer and 4 descriptions of 90 characters or fewer.
- Include the search words in at least 4 headlines.
- Include a real fact or number in at least 5 headlines.
- Every headline must make sense next to any other one, because Google combines them.
- Show the character count after each line.
If you need a fact I haven't given you, write [CHECK: what's missing].
:::

Specific facts make the difference here. If you leave that field empty, the headlines will be general statements that any competitor could use.

With a tool that can create campaigns, continue with this prompt:

::: prompt Build a Google search campaign
Build a Google search campaign for [business]. Keep it paused.

Selling: [one product or service]
Where: [city, region or country]
Landing page: [link]
Budget: [amount] a day
Success means: [a call, a form, a sale]

Before you build it, show me:
1. The keywords you'd use, and which searches each one should catch
2. The headlines and descriptions
3. Anything you had to guess
Wait for my yes before you make anything.
:::

Read the assumptions first. Typical ones are opening hours, the service area and the value of a lead. For a small budget, limit the first campaign to 10 to 20 closely related keywords.

Then open the paused campaign in Google Ads and check the locations, the networks, the bidding strategy, the final URL and the daily budget before you enable it.

## Step 6: Set a weekly routine

A 15-minute check once a week is enough for most small accounts:

1. Compare spend, conversions and cost per conversion with the previous four weeks.
2. Review search terms and add negative keywords.
3. Check for rejected ads and broken links.
4. Approve no more than three changes, and note why you made them.

Unless a tool runs on a schedule, ChatGPT only looks at the account when you ask. Keep Google's own email notifications switched on for billing problems and policy issues.

## Common problems and how to fix them

- **ChatGPT gives general advice.** The plugin isn't active in this chat. Start a new chat, type `@` and select it.
- **No ad accounts appear.** You probably signed in with a different Google login. Disconnect and use the one that opens your Google Ads.
- **It can read but not edit.** Check your access level in Google Ads, the permission level in the tool and your ChatGPT plan.
- **Spend is above the daily budget.** Google can spend up to twice the average daily budget on a single day and balances this over the month.
- **Recommendations change every few days.** The period is too short. Use at least 30 days, and exclude the last few if conversions usually arrive late.

## Tools for running Google Ads from ChatGPT

All 12 work with ChatGPT, either as a plugin or as a custom server.

::: names
:::

### For building and managing campaigns

These tools can create campaigns as well as report on them.

::: tool mango
best: Owners who run simple search campaigns next to ads on other platforms
Punchy Mango adds ad management to ChatGPT, Claude and Cursor (now Grok Build). It supports ten ad platforms, including Google, Meta, TikTok and LinkedIn. It's intended for small businesses that want one place to check results and prepare new ads.
On Google, it reports on spend and results for up to 90 days, finds rejected ads and broken links, and builds search campaigns with your keywords. You add it as a custom server, so it needs a ChatGPT plan that allows this. Each edit waits for your yes. It doesn't read search terms, which means the weekly review in step 6 requires Google Ads itself or a second tool such as Opus Growth.
* **Search campaign setup:** creates a paused campaign with an ad group, keywords and ad text.
* **Problem check:** reports rejected ads, broken links, tracking faults and spend without results.
* **Spending limit:** caps the daily total per ad account at $50 until you raise it on the website.
+ **Several platforms in one chat:** Google results can be compared with Meta or Microsoft.
+ **Usable free plan:** one ad account and 15 tasks a month cover a weekly check.
+ **Limit outside the chat:** ChatGPT can't change the daily cap.
- **No keyword management:** negative keywords, search terms and bid strategies aren't available.
- **Search only:** it can't create Performance Max, Shopping or YouTube campaigns.
- **Live ads can't be rewritten:** a new text requires a new ad.
overall: Punchy Mango is suitable for a small account where Google is one of several channels. It isn't enough for an account that depends on search term management.
:::

::: tool adspirer
best: Starting a new Google campaign with keyword research
Adspirer is a campaign agent with 39 tools for Google Ads and further coverage of Meta, LinkedIn, TikTok, Amazon and ChatGPT Ads. It's listed in ChatGPT's directory and works on every plan, so you don't need to add a server address. Its users are mainly marketers, agencies and business owners.
In ChatGPT, you describe the offer, the location and the budget. Adspirer then researches keywords with cost-per-click data, groups them, writes the ads and creates the campaign paused. This replaces most of step 5. It also handles Performance Max, Shopping, Display, YouTube and Demand Gen, which Punchy Mango can't build. One campaign uses 8 to 12 tasks, so the free plan is enough for a single launch each month.
* **Keyword Planner data:** adds volume and cost estimates to the plan.
* **Search term review:** identifies waste and adds negative keywords.
* **Campaign types:** supports all major Google formats.
+ **Short installation:** search for "Adspirer Advertising Agents" and sign in.
+ **Research before launch:** keywords are based on data instead of the model's assumptions.
+ **Paused by default:** you review the campaign before it spends.
- **Tasks run out:** 15 on the free plan and 150 on Plus.
- **Lower price only yearly:** Plus is $40 a month with annual billing and $49 without it.
overall: Adspirer is the most complete option for launching Google campaigns from ChatGPT. For daily questions about running campaigns, a tool without task limits is better.
:::

::: tool pipeboard
best: Google Ads specialists who want access to detailed settings
Pipeboard is an MCP service that opens 11 ad platforms to ChatGPT and other assistants. Its Google tools cover campaigns, bids, assets, schedules and reports. The product is made for people who already manage accounts professionally.
You add it as a custom server and then name the account and the exact action. For example, you can change ad schedules in several campaigns or copy a structure without opening each settings page. Pipeboard doesn't tell you what to improve, so the review in step 3 depends on your own questions. For that first week, add `?read_only=true` to the server address. ChatGPT will then have no editing tools at all.
* **Detailed editing:** reaches settings that simpler connections leave out.
* **Read-only address:** removes every action that changes the account.
* **Activity log:** records the actions performed through the connection.
+ **Unlimited runs on paid plans:** detailed analysis doesn't use up an allowance.
+ **Account selection by ID:** requests name the account, which prevents mix-ups between clients.
+ **Low price for a few accounts:** Pro costs $29.90 a month for three.
- **No recommendations:** it assumes knowledge of Google Ads.
- **Restricted free plan:** 30 runs a week, and one question can use several.
overall: Pipeboard is a good match for experienced users who want to save time on editing. Beginners should start with a tool that guides the process.
:::

::: tool adkit
best: Teams that want each Google Ads change saved as a draft first
AdKit combines an ads workspace with a connection for ChatGPT and Claude. It manages Google plus eight other platforms and includes a creative studio, competitor alerts and keyword data. It's available as a ChatGPT plugin.
When ChatGPT proposes a change, AdKit saves it as a draft that you can open and publish in its app. That's helpful for negative keywords and new ads, because you see the full list instead of a summary in the chat. Set the permission to drafts only during installation, since new projects also allow publishing. AdKit can check ideas against Keyword Planner and Search Console before it creates anything.
* **Draft page:** shows prepared campaigns and edits outside the conversation.
* **Keyword Planner access:** supplies search volumes for new keyword ideas.
* **Search Console data:** shows which searches already bring organic visits.
+ **Clear separation:** ChatGPT prepares and a person publishes.
+ **No usage limit:** paid plans don't count tasks.
+ **Setting per account:** a sensitive account can remain read-only.
- **No free plan:** the 7-day trial requires a card.
- **Unused connections expire:** you have to sign in again after 90 days without use.
overall: AdKit is worth choosing if more than one person is responsible for the account. For a single owner with one campaign, the draft step may add little.
:::

::: tool groas
best: One-off jobs and search campaigns that may later run on autopilot
groas is an AI agent for search advertising that also supports Microsoft, Meta, Snapchat, LinkedIn and ChatGPT Ads. You use it through ChatGPT or Claude and pay for individual jobs with credits instead of a subscription.
It suits a review of an account that hasn't been checked for some time. You ask for the audit, see the price in credits, approve it and receive the findings. If you later grant write access, it can adjust bids, keywords and budgets, or manage a campaign automatically within your target cost. In ChatGPT, those changes need a Business, Enterprise or Edu plan. Personal plans are limited to reading.
* **Search audits:** analyze queries, bids, budgets and landing pages.
* **Autopilot:** manages selected campaigns according to written rules.
* **Undo:** reverses most Google Ads changes from the history.
+ **No subscription:** you only pay for the work you request.
+ **Cost shown first:** each job displays its credits before it runs.
+ **Read-only at the start:** editing needs a separate permission.
- **Card needed:** you can't connect without a payment method.
- **Total cost varies:** long sessions are difficult to budget for.
overall: Choose groas for occasional audits or for controlled automation of search campaigns. With daily use, a flat subscription is easier to plan.
:::

::: tool superscale
best: Google campaigns that need image and video assets
Superscale is a creative and media buying agent for Google and Meta that works in ChatGPT, Claude and Grok. It studies your website, reviews and competitors, then produces image and video ads that you can publish from the chat.
For text-only search campaigns, its main function isn't necessary. It becomes useful with Performance Max or Demand Gen, which need pictures and videos that many small businesses don't have. It can also read search terms and impression share and suggest negative keywords, with a Publish button for each change. All work uses credits: an image costs one, a data question about 0.05.
* **Asset creation:** produces images and videos for visual Google campaigns.
* **Search term suggestions:** prepares negative keywords for approval.
* **Publish button:** applies a change only after you press it.
+ **Free credits every day:** three a day, without a payment card.
+ **Creative and campaign in one place:** assets don't have to be downloaded and uploaded.
+ **New campaigns start paused:** you can check them in Google Ads first.
- **Credits cover everything:** questions and videos use the same balance.
- **Full ChatGPT use needs a workspace plan:** Business, Enterprise or Edu.
overall: Superscale helps when missing images or videos hold back your Google campaigns. Search-only advertisers should choose a tool centered on keywords.
:::

### For finding waste

These two are most useful for the review in step 3 and the weekly routine.

::: tool opusg
best: Regular search term reviews
Opus Growth connects Google Ads and other ad platforms with Google Analytics, Search Console and Tag Manager. It's available as a ChatGPT plugin and targets small businesses, consultants and agencies. Nine other ad platforms are included, so the same plugin can report on Meta or Microsoft.
Its search term review follows a clear process. It groups terms that don't match your offer, proposes negative keywords, explains which ones it excluded from the list and shows a preview before adding them. You can also ask about impression share, the change history of the last 29 days and conversion tracking. Compared with Adspirer, it's less focused on campaign creation and doesn't count usage.
* **Negative keywords:** proposes terms with reasons and a preview.
* **Tracking diagnosis:** checks conversion actions and Tag Manager.
* **Impression share reports:** show whether budget or ad rank limits a campaign.
+ **Unlimited use:** weekly reviews don't reduce an allowance.
+ **Budget protection:** a single step can't raise a budget by more than 50%.
+ **Trial without a card:** all functions are open for seven days.
- **One Google account on Pro:** several accounts need the $99 Agency plan.
- **No free plan:** Pro costs $49 a month after the trial.
overall: Opus Growth is the strongest choice here if irrelevant searches are your main cost. It's hard to justify for an account that spends only a few dollars a day.
:::

::: tool paidsync
best: A prioritized list of problems in a Google account
PaidSync is an agent for advertising and measurement data on 14 platforms. For Google Ads alone, it has close to 200 tools, and it connects through more than one Google login or a manager account. It works in ChatGPT and in its own app.
Ask for an audit and you get problems sorted by the money involved, such as wasted searches, limited budgets and weak ads. In ChatGPT, each fix runs as a test first and is applied after you confirm. The PaidSync app shows the same fixes as cards with an undo button, so you may prefer it for approvals. The company lists 30 free tasks a month and 150 on the $25 Plus plan.
* **Ranked audit:** sorts findings by cost.
* **Dry run:** shows the expected change before it's applied.
* **Merchant Center access:** includes product data for Shopping advertisers.
+ **Very complete Google coverage:** most settings can be read and changed.
+ **Double confirmation:** large budget moves need a second approval.
+ **Works with manager accounts:** useful for freelancers with several clients.
- **Best approval view is outside ChatGPT:** cards and undo are in its own app.
- **Tasks can limit cleanup:** each change uses one.
overall: PaidSync is useful when you know the account wastes money but not where. If you only want occasional reports, a data connector is cheaper.
:::

### For reporting and professional management

The first two bring data into ChatGPT, Optmyzr is a full PPC suite, and Google's server is the official developer option.

::: tool windsor
best: Low-cost reporting that combines Google Ads with other data
Windsor.ai is a data connector for more than 350 marketing, sales and analytics sources. It has its own ChatGPT app and also sends data to spreadsheets, warehouses and dashboards. It's used by analysts, agencies and small teams.
It's well suited to step 2 and to questions across sources, for example whether days with higher Google spend also had more store orders. You can enable write actions to pause campaigns, set budgets and create paused campaigns, but this is a separate setting that's off at first. When you create a campaign this way, set the locations in Google Ads before enabling it.
* **350+ sources:** combines ads with store, CRM and analytics data.
* **Optional write actions:** budgets, status and basic campaign creation.
* **Long history:** paid plans can access data from previous years.
+ **Low price:** $19 a month, billed yearly, for three sources and 75 accounts.
+ **Unlimited users:** the whole team can ask questions.
+ **Editing is off by default:** the first weeks stay read-only without extra setup.
- **No guidance:** it returns data and leaves the conclusions to ChatGPT and you.
- **Three sources on Basic:** the next plan with seven costs $99.
overall: Windsor.ai is a cost-effective choice for reporting and cross-checking data. It isn't designed for building or optimizing Google campaigns in depth.
:::

::: tool supermetrics
best: Companies that already use Supermetrics for reports
Supermetrics collects marketing data for spreadsheets, dashboards and data warehouses. Its ChatGPT connection lets you ask questions about the same data, and it can manage campaigns on Google, Meta, LinkedIn, Microsoft, TikTok, Snapchat and ChatGPT Ads.
The benefit is consistency. ChatGPT uses the source your existing reports use, so there's no second version of the numbers. Editing is switched off until an administrator enables it, and larger teams can set rules for who must sign off. The Starter plan covers two sources and one user, which is a tight limit for a company that isn't already a customer.
* **Shared data source:** the same figures in reports and in ChatGPT.
* **Campaign management:** budget and status changes after activation.
* **Sign-off rules:** define which changes need approval and record them.
+ **Easy addition for customers:** existing connections can be reused.
+ **14-day trial:** no card is required.
+ **Governance:** permissions and a shared log support larger teams.
- **Small Starter plan:** one user and two accounts per source.
- **Higher cost than Windsor.ai:** from $44 a month with yearly billing.
overall: Supermetrics is a logical addition if your reports already depend on it. New customers who only need Google Ads in ChatGPT will find less expensive options.
:::

::: tool optmyzr
best: PPC professionals who manage many accounts with fixed rules
Optmyzr is a management suite for Google, Microsoft, Amazon, Meta, LinkedIn and Yahoo Japan ads. It includes audits, budget pacing, reports and its Rule Engine. ChatGPT can connect to it, and it's listed in the directory.
In ChatGPT, you can investigate a change in performance and compare it with the account's change history. Edits are submitted as change requests that someone approves, so the AI doesn't modify the account directly. Recurring work belongs in the Rule Engine, where you define conditions such as "pause keywords that spent $80 without a conversion" and run them on a schedule. Prices depend on ad spend.
* **Rule Engine:** runs your own optimization logic on a schedule.
* **PPC Investigator:** identifies the factors behind a change in results.
* **Change requests:** hold edits from ChatGPT for approval.
+ **Repeatable processes:** one rule can be used for many accounts.
+ **14-day trial:** you can test it without a card.
+ **Extensive Google features:** covers search, Shopping and Performance Max.
- **Learning curve:** rules and reports take time to set up.
- **Cost:** the subscription is high for a single small account.
overall: Optmyzr is intended for agencies and in-house specialists. If you run one or two campaigns, use a simpler connection.
:::

::: tool googlemcp
best: Developers who want the free official server
Google publishes an open source MCP server for Google Ads. It answers very specific queries about campaigns, keywords and search terms and can make a small number of changes. It's free, but you host and maintain it yourself.
To use it with ChatGPT, you need a Google Cloud project with Google Ads API access, Python 3.11 or later and a public address, for example on Cloud Run. It can add negative keywords, labels and assets after a proposal and confirmation. It can't create campaigns or change budgets and bids, so step 5 isn't possible with it. A configuration option disables editing completely.
* **Detailed queries:** reads almost all reporting data in the account.
* **Negative keywords:** adds them after you confirm the proposal.
* **Read-only configuration:** switches off all changes.
+ **No subscription or task limits:** the software is free, though hosting may cost something.
+ **No additional provider:** your data isn't passed through another ad tool.
+ **Open code:** technical teams can inspect how it works.
- **Technical setup:** hosting and sign-in for ChatGPT have to be configured.
- **Early version:** it's at 0.0.7, so changes should be expected.
overall: Google's server is a good reporting tool for developers. Everyone else will save time with a hosted service.
:::

## Which tool should you start with?

- **You want to launch your first search campaign:** Adspirer, because it includes research and a free plan.
- **You want to reduce wasted searches:** Opus Growth, or groas for a single audit.
- **You advertise on several platforms:** Punchy Mango for small accounts, Pipeboard for detailed control.
- **You mainly need reports:** Windsor.ai, or Supermetrics if your company already uses it.
- **You manage client accounts:** Optmyzr for rules, or AdKit for drafts.

If you also advertise on Facebook and Instagram, see the guide on [how to run Facebook ads from ChatGPT](/blog/how-to-run-facebook-ads-from-chatgpt). The setup is similar, but creatives play a much larger role there.

## FAQ

### Can ChatGPT manage Google Ads for free?

Yes, within limits. Adspirer, PaidSync, Pipeboard and Punchy Mango have free plans with a monthly or weekly allowance, and Google's server is free if you host it. Whether you can use them also depends on your ChatGPT plan, because custom servers aren't available everywhere.

### Will ChatGPT change my campaigns without asking?

That depends on the tool and on ChatGPT's permission settings. Punchy Mango waits for a yes, and AdKit can be limited to drafts. With other connections, keep ChatGPT's confirmation for write actions switched on and avoid permanent approvals.

### Can ChatGPT create Performance Max campaigns?

Yes, with a tool that supports them, such as Adspirer. You still need images, a logo, text and ideally a video. Check the final URL settings and the locations before enabling the campaign.

### Is a Google Ads developer token required?

Not for hosted tools, because the provider handles API access. If you run Google's server yourself, you need a Google Cloud project with the right access level. Google ended developer tokens in September 2026.

### Does this work in the ChatGPT mobile app?

Set up a custom server on a computer, because the option isn't in the mobile app. Review larger changes on a computer as well, where you can compare them with Google Ads in a second window.
