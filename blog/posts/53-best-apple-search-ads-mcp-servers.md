---
title: 12 best Apple Search Ads MCP servers in 2027
keyword: best apple search ads mcp server
kind: Best tools
live: 2027-01-13T05:03:00Z
desc: Compare 12 Apple Search Ads MCP servers by search terms, keyword and bid changes, subscription revenue, sign-in, safety controls and price.
---
Apple Search Ads accounts grow quickly. A campaign that starts with your app name and ten keywords can have several hundred keywords a few months later, each with its own bid, cost per install and list of search terms.

An MCP server lets ChatGPT, Claude or another AI app read this data. You can ask which keywords spent money without producing installs, and with some servers you can also change the bid or add a negative keyword in the same conversation.

Fewer products support Apple than Google or Meta, and their functions differ considerably. We compared 12 options by reading their documentation, repositories and prices in December 2026. Apple now calls the platform Apple Ads, but many people still search for the former name, so this guide uses both.

## What is an Apple Search Ads MCP server?

It's a connection between your Apple Ads account and an AI app. MCP, the Model Context Protocol, defines how the AI app requests a report or carries out an action. The server decides which requests are available and sends them to Apple's API.

We didn't find an official MCP server from Apple. The options in this guide come from software companies and independent developers, so you should review their access to your account carefully.

### Check support for Apple's new API

Apple is replacing its Campaign Management API with the Apple Ads Platform API. The old API closes on **January 26, 2027**. A tool that still depends on it will stop working with Apple Ads.

Opus Growth, Markifact and the two open source projects in this guide state that they support the new API or have handled the change. For every other product, ask the provider for confirmation before you buy a subscription. We left out older open source servers that only support the previous API.

## What to look for

- **Search term reports:** these show what people typed. Keyword reports alone don't reveal irrelevant searches.
- **Editing:** check for bids, budgets, keywords, negative keywords and campaign creation.
- **Results after the install:** apps with subscriptions need to know which keywords bring paying users.
- **Sign-in:** some products use Sign in with Apple. Others need an API user, a key pair and three IDs.
- **Change control:** look for previews, paused campaigns and limits on bid or budget increases.
- **Apple Ads features:** impression share, Search Match, custom product pages and Apple Maps aren't supported everywhere.

## 12 best MCP servers for Apple Search Ads

::: names
:::

| Tool | Best for | Starting price | Apple Ads access |
|---|---|---|---|
| Opus Growth | Complete campaign management | $49 a month | Reports and changes |
| AdPilot | Subscription apps with RevenueCat | Free, then $29 a month | Changes on paid plans |
| Adapty | Keyword revenue | Free under $5,000 in monthly app revenue | Reports, changes and rules |
| Sprites | Approving individual changes | $1 trial, then $29 to $99 a month | Reports and changes |
| Hermoso | Large keyword lists | Free, then $29 a month | Reports and changes |
| Punchy Mango | Advertising beyond the App Store | Free, then $29 a month | Results, budgets and simple campaigns |
| Porter Metrics | Free search term reports | Free, then $15 per account a month | Reports and changes |
| Markifact | Comparing ad channels | $79 a month | Reports only |
| Supermetrics | Existing dashboards | $44 a month, billed yearly | Reports only |
| Two Minute Reports | Scheduled client reports | $97 a month | Reports only |
| AI Shopping Feeds | Broad open source access | Free | Reports and changes |
| zelentsov-dev | Cautious local use | Free | Read-only by default |

## For managing Apple Ads campaigns

The first five products support daily campaign work, including keywords and bids.

::: tool opusg
best: Managing keywords, campaigns and ad placements in one connection
Opus Growth connects AI apps such as ChatGPT, Claude, Grok and Cursor to ten ad platforms, analytics services and SEO tools. It suits app companies that advertise on several channels but still need detailed Apple Ads functions.
Its Apple connection covers search terms, search popularity, impression share, keyword suggestions, negatives, Search Match and custom product pages. It also supports Search results, the Search tab, the Today tab, product pages and Apple Maps in supported countries. You connect with Sign in with Apple. New campaigns start paused, and a single budget increase can't exceed 50%. Pro includes one Apple account for $49 a month.
* **Search term management:** find unsuitable searches and add them as negatives.
* **Placement control:** prepare campaigns for all App Store placements.
* **Impression share:** compare your visibility with the available demand.
+ **Current API:** the documentation names the Apple Ads Platform API.
+ **No key setup:** authorization works through your Apple login.
+ **Conservative launch process:** each new campaign level remains paused.
- **No subscription revenue:** you can't see which users continued after a trial.
- **Paid after seven days:** there's no permanent free plan.
overall: Opus Growth offers the most complete range for active Apple Ads management. If keyword revenue matters more than placement coverage, look at AdPilot or Adapty.
:::

::: tool adpilot
best: Small subscription apps that use RevenueCat
AdPilot is a hosted MCP server made specifically for Apple Ads. It works with ChatGPT, Claude, Cursor, GitHub Copilot, Codex and Grok and connects campaign data with subscription results from RevenueCat.
You can compare keyword costs with proceeds, find wasted spend and investigate campaigns that aren't delivering. After a change, AdPilot compares equal periods and classifies the effect as helpful, harmful or inconclusive. Paid plans can create campaigns and change keywords or bids directly within limits you define. Because a valid change isn't held for another approval, set your monthly ceiling, maximum bid adjustment and protected keywords before you begin.
* **Profitability analysis:** combines Apple costs with RevenueCat proceeds.
* **Ready-made workflows:** guide audits, bid reviews and keyword selection.
* **Account limits:** control countries, bids and projected spending.
+ **Apple Ads focus:** the functions match the work of app marketers.
+ **Follow-up included:** changes are evaluated after an observation period.
+ **Free analysis:** one app can use the read-only plan.
- **Direct execution:** you rely on limits instead of a separate approval screen.
- **API key required:** setup takes longer than Sign in with Apple.
overall: AdPilot is the best fit for small teams with a RevenueCat app. A company with several ad channels will need another tool as well.
:::

::: tool adapty
best: Connecting keywords, subscriptions and revenue
Adapty manages subscriptions, paywalls and experiments for mobile apps. It also has an Ads Manager for Apple Ads, so product and marketing teams can use the same revenue data.
From an AI app, you can review campaigns, ad groups and keywords along with trials and subscriptions. Bids and rules can also be managed. For example, a rule can lower a bid when the cost passes a set value. Autopilot suggests bids and budgets for review before activation. Requests can affect live campaigns, so configure confirmation in your AI app. The platform is free while your app earns less than $5,000 a month.
* **Revenue by keyword:** compare acquisition cost with subscriber income.
* **Automation rules:** adjust Apple bids under defined conditions.
* **Paywall matching:** adapt the app experience to a campaign or keyword.
+ **Good basis for bids:** revenue is more informative than install volume.
+ **One platform:** subscriptions, tests and ads share data.
+ **No charge at low revenue:** useful for a new app.
- **Large migration:** replacing an existing subscription system takes work.
- **Revenue-based fee:** Adapty charges 1% after the free threshold.
overall: Adapty is the obvious choice for its existing customers. Don't move your whole subscription setup to it only for an MCP connection.
:::

::: tool sprites
best: Reviewing and editing each proposed change in the chat
Sprites is an AI ads agent for research, creatives and media buying. It's available in its own app and through an MCP server for ChatGPT, Claude, Gemini, Grok, Cursor and Codex.
Its Apple Ads documentation describes six reading and 14 change functions for search terms, keywords, negatives, bids and budgets. Claude and ChatGPT show proposed changes as cards with the current and new value. You can correct a number on the card before approval, which is practical for bids. Apple isn't named on the general pricing page, however. Ask Sprites which plan includes it before the $1 trial begins.
* **Approval cards:** compare values and adjust the proposal.
* **Key generation:** Sprites creates the key pair for Apple Ads.
* **Competitor research:** find long-running ads on other channels.
+ **Clear confirmation:** the numbers are visible before a change.
+ **Good for small corrections:** you don't need another prompt to edit a bid.
+ **Other platforms included:** manage Google, Meta and TikTok as well.
- **Unclear plan information:** confirm Apple support in writing.
- **Individual pricing:** Build costs between $29 and $99, depending on your business.
overall: Sprites is suitable if you want to inspect every bid change. The provider should clarify Apple access and your final price first.
:::

::: tool hermoso
best: Adding and organizing many keywords
Hermoso is a marketing platform with functions for 16 ad platforms, creative production and social posts. It connects to Claude, ChatGPT and other AI apps and has a free plan.
For Apple Ads, it lists 44 functions, including bulk keyword creation, negatives, search popularity, suggestions, impression share and ad rejection reasons. You can provide a keyword list and ask the AI to divide it by brand, category and competitor terms before anything is added. Budget orders and Apple Maps are also covered. Managing ads doesn't consume credits, while image and video creation does.
* **Bulk keyword work:** add many targeting or negative keywords in one request.
* **Rejection details:** see why Apple didn't approve an ad.
* **Budget orders:** manage them for accounts that pay by invoice.
+ **Broad Apple functions:** covers more than basic campaign reports.
+ **Affordable management:** credits aren't used for keyword changes.
+ **Up to 15 accounts free:** enough for a small portfolio.
- **Manual authorization:** you need an Apple API user and key.
- **Wide product scope:** app teams may not need the social media functions.
overall: Hermoso is a good value option for large keyword lists. If you want the easiest sign-in, choose Opus Growth.
:::

## For extending campaigns beyond Apple

::: tool mango
best: Combining basic Apple campaigns with ads on other platforms
Punchy Mango is an MCP connection for ChatGPT, Claude and Cursor (now Grok Build). It works with ten ad platforms and also creates images, videos and voiceovers for ads.
On Apple Ads, it shows campaign results for up to 90 days, changes budgets and status and creates a paused search campaign with an app, keywords and one bid. It can't read search terms or manage negative keywords. The product becomes more useful when you want to reach people outside App Store search, for example with a traffic campaign on Meta or TikTok. It doesn't create app install campaigns on those platforms.
* **Basic Apple campaign:** set the app, keywords, bid and daily budget.
* **Creative production:** generate ads for visual channels after a price preview.
* **Change approval:** confirm budgets and status updates first.
+ **One tool for ten channels:** useful for small marketing teams.
+ **Spending limit:** begins at $50 a day for each ad account.
+ **Free entry:** connect one account and use 15 monthly tasks.
- **No search term data:** ongoing keyword optimization needs another tool.
- **No app promotion elsewhere:** other channels can only send traffic or support general goals.
overall: Punchy Mango fits app owners who need simple campaigns and new ad creative. It isn't suitable as the only tool for a keyword-heavy Apple account.
:::

## For reports and channel comparisons

These products are more suitable when Apple Ads is part of a regular marketing report. Porter is the only one of the four that also changes Apple campaigns.

::: tool porter
best: Search term reports for up to three accounts without a subscription
Porter Metrics sends marketing data to AI apps, spreadsheets, Looker Studio and other reporting tools. It has added campaign actions, so it can also help with simple optimization.
You can review Apple search terms, add keywords or campaign negatives and change budgets and default bids. The bid of an individual keyword has to be edited in Apple Ads. New campaigns start paused. The free plan covers three accounts but only 30 days of history, which can be too short for keywords with few installs. Porter's documentation doesn't include impression share or results by country and age. It also described the old Apple API for changes when it was reviewed, so confirm the migration.
* **Search term report:** compare actual searches with spend and installs.
* **Keyword actions:** add selected terms or exclude them.
* **Report destinations:** continue the analysis in Sheets or Looker Studio.
+ **Useful free plan:** reports and actions are included.
+ **Unlimited users:** marketing and product teams can share data.
+ **Simple account pricing:** each paid account costs $15 a month.
- **API migration unclear:** request a written answer before relying on edits.
- **No country breakdown:** international campaigns are harder to assess.
overall: Porter is the best free hosted option for a small account, provided it supports Apple's new API. Global app teams need more detailed segmentation.
:::

::: tool markifact
best: Comparing the cost of installs across several channels
Markifact connects AI agents and AI apps with 14 ad platforms and many other marketing services. Teams can use it in a chat or build scheduled workflows.
Its Apple connection is limited to reporting. It provides campaign, ad group and keyword results such as spend, taps and installs. You can compare them with Google, Meta or TikTok and send a regular report to Slack. Attribution methods differ, so don't treat each platform's install figure as directly equal. Markifact supports the new Apple API and has a sign-in option without a manual key.
* **Cross-channel report:** place Apple costs beside other campaigns.
* **Scheduled delivery:** send results to a spreadsheet or Slack.
* **Reusable workflows:** repeat the same analysis every week.
+ **Current Apple connection:** the provider has addressed the API change.
+ **Simple authorization:** no key file is necessary.
+ **No accidental Apple edits:** bids and budgets aren't available.
- **No Apple optimization:** make every change in Apple Ads.
- **High cost for one channel:** Pro is $79 a month.
overall: Markifact is appropriate for app marketers who automate reports across channels. For Apple alone, AdPilot is less expensive and more specialized.
:::

::: tool supermetrics
best: Adding Apple Ads to an established reporting system
Supermetrics transfers marketing data to spreadsheets, BI tools, data warehouses and AI apps. It's mainly intended for marketing departments and agencies that already combine many sources.
Apple Search Ads is a read-only source with 17 metrics and more than 100 dimensions or breakdowns. You can use the same data in Claude and in an existing dashboard, which reduces differences between reports. The Starter plan includes two sources, one user and two accounts per source at $44 a month with yearly billing. Campaign changes have to be made in Apple Ads.
* **Detailed breakdowns:** analyze results by several campaign dimensions.
* **Shared data:** use one source for chat, sheets and dashboards.
* **Flexible sign-in:** supports more than one Apple authorization method.
+ **Suitable for finance reports:** costs can appear beside other business data.
+ **Wide choice of destinations:** existing reports don't need to be replaced.
+ **Two-week trial:** check the available fields before buying.
- **No Apple actions:** the AI can only analyze results.
- **Limited Starter plan:** a third source requires a higher tier.
overall: Supermetrics makes sense when Apple data belongs in a wider reporting process. A single app doesn't need this much infrastructure.
:::

::: tool twominutereports
best: Agencies that send the same keyword report each week
Two Minute Reports is reporting software for Google Sheets, Looker Studio and its own dashboards. It connects more than 39 marketing sources and can also provide data to ChatGPT and Claude.
The Apple source has over 82 fields and includes search terms. An agency can create a report template for several apps, schedule delivery and use the AI connection for follow-up questions. The entry plan includes three accounts per connector and unlimited teammates. At $97 a month, or $81 with yearly billing, it costs more than several products that also edit campaigns.
* **Search term fields:** include actual queries in client reports.
* **Automatic refresh:** update a sheet or dashboard on schedule.
* **Report sharing:** deliver recurring results to clients.
+ **Efficient routine reports:** the same structure can be reused.
+ **No user fee:** colleagues can access the reports.
+ **Trial without a card:** evaluate it for 14 days.
- **Read-only:** optimization happens elsewhere.
- **Few entry-level accounts:** larger agencies need a higher plan.
overall: Two Minute Reports suits agencies whose main task is recurring reporting. If you want to act on search terms, choose Porter or Hermoso.
:::

## Open source servers

Both projects run on your own computer and use the new API. They're free but require some technical knowledge.

::: tool aisfapple
best: Developers who need the widest access to Apple's API
AI Shopping Feeds maintains an open source Apple Ads server with 89 tools. It runs with Claude Desktop, Claude Code, Cursor, VS Code, Codex and other local MCP clients.
The server covers nearly every Platform API endpoint, including search terms, recommendations, budget orders, change history and Apple Maps. Safety settings are detailed. New campaigns start paused, deletions need an explicit confirmation word and budget or bid increases above 20% require extra approval. A dry-run mode logs proposed changes without sending them. The web versions of ChatGPT and Claude aren't supported because the server has no remote sign-in.
* **Read-only option:** hides all functions that can change the account.
* **Dry run:** check a planned action without applying it.
* **Audit log:** store writes and their previous values locally.
+ **Extensive Apple coverage:** more functions than most hosted products.
+ **Local credentials:** your private key remains on your computer.
+ **Adjustable safeguards:** change the increase limit to suit your account.
- **Technical setup:** you need Python, `uv`, an API user and a key.
- **New project:** it has little public usage history so far.
overall: This server is a strong option for technical app teams that want broad control. If you use an AI app in the browser, choose a hosted product.
:::

::: tool zelentsov
best: Local analysis with strict protection against changes
The developer zelentsov-dev offers an open source Apple Ads server for macOS and Linux. It works with Codex, Claude and other MCP clients and can be installed with Homebrew.
It starts in read-only mode and requires an explicit profile, ad account and app for account requests. If you enable changes, each one needs a preview and a short-lived receipt that can be used once. The server then checks the current account state before it applies the plan. Reports include keywords, search terms and impression share. It covers the four App Store placements but not Apple Maps.
* **Account audit:** reviews structure and campaign status.
* **Keyword research:** combines Apple's suggestions with search popularity.
* **Change verification:** reads affected items after an operation.
+ **Read-only by default:** installation doesn't enable campaign changes.
+ **Single-use approval:** an old confirmation can't authorize a new edit.
+ **Simple package installation:** Homebrew avoids a manual Python setup.
- **Command-line configuration:** a non-technical user may need help.
- **Small maintenance team:** support depends on the project's GitHub activity.
overall: This is the best open source choice for cautious analysis. Use the AI Shopping Feeds server if you need Apple Maps or wider API access.
:::

## How to choose the right server

- **You need full campaign management:** begin with Opus Growth.
- **You sell app subscriptions:** use Adapty if you already have it, or AdPilot with RevenueCat.
- **You want to review every value:** Sprites provides editable approval cards.
- **You work with long keyword lists:** Hermoso supports bulk operations.
- **You have a small budget:** Porter offers a hosted free plan, and the open source servers have no subscription.
- **You only need reports:** compare Markifact, Supermetrics and Two Minute Reports by destination and price.
- **You want to grow outside the App Store:** Punchy Mango combines several channels and creative work.

Start with a read-only role in Apple Ads. Our guide on [connecting Apple Search Ads to ChatGPT or Claude](/blog/how-to-connect-apple-search-ads-to-chatgpt-or-claude) explains the roles, the key setup and the sign-in options.

### Three reports to request first

1. Show keywords that spent money in the last 90 days but had no installs. Include their search terms.
2. Compare campaigns for my brand name with campaigns for general keywords. Show spend, installs and cost per install for each group.
3. List search terms found through Search Match that produced installs but aren't exact match keywords yet.

These reports help you separate wasted spend from new keyword opportunities. Check small numbers carefully. One or two installs aren't enough for a reliable bid decision.

## FAQ

### Does Apple have an official Ads MCP server?

We didn't find one in December 2026. Apple provides an API that software companies and developers use for their own servers. Check Apple's developer documentation for later announcements.

### What happens on January 26, 2027?

Apple closes the old Campaign Management API. Tools need to use the Apple Ads Platform API to keep working. Ask your provider whether both reports and changes have been moved, because these functions may use separate connections.

### Can AI change my Apple Search Ads bids?

Yes, if the server supports it and your Apple Ads role allows changes. Opus Growth, AdPilot, Adapty, Sprites and Hermoso are examples. Set limits first and review the current bid, new bid and reason for each change.

### Which server shows revenue by keyword?

AdPilot connects Apple Ads with RevenueCat, while Adapty uses its own subscription data. Both allow a more useful comparison than cost per install alone. Subscription results need time to develop, so avoid judging new users too early.

### Do I need a developer account or API key?

You don't need to write code for a hosted server, but some products ask you to create an Apple Ads API user and upload a public key. Products with Sign in with Apple avoid this step. The open source servers require API credentials and local configuration.
