---
title: How to connect Amazon Ads to ChatGPT or Claude
keyword: connect amazon ads to chatgpt
kind: How to
live: 2027-01-03T00:36:00Z
desc: Connect Amazon Ads to ChatGPT or Claude with Amazon's own MCP server or a ready-made tool. Includes roles, setup steps, prompts, fixes and 12 tools.
---
Amazon Ads provides detailed data on search terms, products and placements, but most of it arrives as reports you have to request, download and sort. With your account connected to ChatGPT or Claude, you can ask which search terms spent money without an order and get a list in the chat.

There are two ways to connect. Amazon runs its own MCP server in open beta, which requires approved API access. The alternative is a third-party tool that already has this access, so you only sign in and select your accounts.

This guide explains the permissions, both setup methods, the first prompts to use and the most common data problems. It also compares 12 tools, from specialists for Amazon sellers to general advertising and reporting products.

## Which method should you choose?

| | Amazon's own server | Third-party tool |
|---|---|---|
| Requirements | Developer account and approved Ads API access | Account with the tool |
| Setup | App registration, credentials and one connection per region | Sign in with Amazon |
| Scope | Campaigns, reports, account settings and billing data | Depends on the product |
| Seller data such as stock and orders | No | With some tools |
| Best for | Agencies, developers and larger teams | Most sellers and small teams |

MCP, or Model Context Protocol, is the standard that AI apps use to connect to other software. Both methods rely on it.

## What you need before you start

- **Access to the Amazon Ads account:** a connected tool receives the same rights as the user who signs in.
- **The right role:** Viewer can read data, Editor can change campaigns, and Admin can also manage users. On vendor accounts, Admin includes payment settings. Sellers manage users and permissions in Seller Central.
- **A list of your profiles:** Amazon keeps a separate advertising profile for each marketplace, with its own currency. Amazon.com and Amazon.de are two profiles.
- **An AI app:** Claude's free plan supports one custom connector. ChatGPT offers its plugin directory on all plans and custom servers on Business, Enterprise and Edu.

For the first connection, use a Viewer login if possible. You can evaluate the answers without any risk to running campaigns.

## Method 1: Connect through a third-party tool

This is the faster route for most advertisers.

### Step 1: Create an account and connect Amazon

Choose a tool from the comparison below, create an account and select Amazon Ads. You'll be sent to Amazon's sign-in page. Amazon asks whether the tool may see all current and future accounts or only selected ones. Choose selected accounts, especially if you manage ads for clients.

### Step 2: Add the tool to your AI app

- **Claude:** open Customize, then Connectors. Search for the tool, or choose Add custom connector and paste the address from its website.
- **ChatGPT:** open Plugins and search for the tool. If it isn't listed, use the plus button and Add custom MCP server, if your plan includes it. The screens are described in our [ChatGPT guide for Google Ads](/blog/how-to-connect-google-ads-to-chatgpt).

### Step 3: Verify the accounts

Ask the assistant to list every account, marketplace and currency it can see. Then compare the last seven days of spend with the Amazon Ads console.

To remove access later, open Access and settings in Amazon Ads, find the third-party applications and remove the tool.

## Method 2: Connect Amazon's own MCP server

Amazon opened the beta on February 2, 2026. The server can run reports, create, update and delete campaigns, and copy campaigns to other countries. It's available to partners with active API credentials, and advertisers can apply for these directly.

### Step 1: Register an application

Create an Amazon Developer account and add a Login with Amazon security profile, which acts as your app.

### Step 2: Request Ads API access

Apply for access for this app. Amazon states that the review can take up to one business day. Select the app carefully, because you can't replace it with another one later.

### Step 3: Add the callback address

Add the address of your AI app to the allowed return URLs. For Claude, use `https://claude.ai/api/mcp/auth_callback`. ChatGPT displays its own address during setup.

### Step 4: Add the server

Create a custom connector with the address for your region and enter the client ID and client secret in the advanced settings:

- **North America:** `https://advertising-ai.amazon.com/mcp`
- **Europe:** `https://advertising-ai-eu.amazon.com/mcp`
- **Far East:** `https://advertising-ai-fe.amazon.com/mcp`

If you advertise in the US and Germany, you need two connections. Include the client secret, because the session otherwise expires after an hour. The standard server has more than 100 tools. If that slows down your assistant, add `/lite` to the address for a version that uses three.

### Step 5: Sign in and restrict actions

Sign in with Amazon and approve the access. Because the server can delete campaigns, block that tool or set it to always ask in your AI app before you work with an Editor login.

## Prompts to start with

Begin with a read-only request that confirms the account and produces a useful result:

::: prompt First Amazon Ads review
Only read data. Don't change anything.

1. List every Amazon Ads account and marketplace you can access, with its currency.
2. For [marketplace], show spend, ad sales and ACOS for the last 14 complete days. State the attribution window.
3. List search terms with at least 15 clicks and no orders in this period, with campaign, ad group and spend.
4. Sort them into relevant, partly relevant and irrelevant for these products: [products].
5. State which data you couldn't access.
:::

Once these figures match the console, use follow-up questions such as:

- **Search term harvesting:** which converting search terms from automatic campaigns don't have their own exact match keyword yet?
- **Brand share:** how much of the budget goes to searches for our own brand?
- **Placements:** how does ACOS at the top of search compare with other placements?
- **Stock:** which advertised products have less than two weeks of inventory? This requires access to Seller Central data.
- **Marketplaces:** how do the US and Germany compare when both are converted to dollars?

When you're ready to make a change, ask for a preview first:

::: prompt Negative keyword proposal
Based on the irrelevant search terms above, propose negative exact keywords. For each one, show the campaign, ad group, clicks, spend and reason. Exclude anything that contains [brand and product names]. Wait for my approval before you add them.
:::

## Common problems

- **The report isn't ready:** Amazon generates many reports in the background. Depending on the size, this takes from seconds to a few hours. Repeat the request later.
- **Sales don't match the console:** Amazon can attribute sales within 7, 14 or 30 days of a click. Make sure both sides use the same window.
- **Recent ACOS looks too high:** customers often order days after the click. Avoid bid changes based on the last few days alone.
- **An account is missing:** it wasn't selected during sign-in, or the connection points to a different region.
- **Archived items can't be restored:** archiving is permanent on Amazon. Ask for a pause instead.
- **A trial campaign is live:** Amazon has no test environment for this. Request new campaigns in a paused state and check them in the console.

## 12 tools that connect Amazon Ads to ChatGPT or Claude

We compared the documentation, Amazon-specific pages and prices of each product in December 2026.

::: names
:::

| Tool | Amazon ad types | Seller data | Changes campaigns |
|---|---|---|---|
| Marketplace Ad Pros | Products, Brands, Display, DSP | Yes | After opt-in |
| Helium 10 | Sponsored ads | Yes | With approval |
| Pipeboard | Products, Brands, Display; DSP on a second server | No | Yes |
| Adspirer | Products, Brands, Display | No | Yes, new campaigns paused |
| Markifact | Products, Brands, Display, TV | No | With approval |
| Synter | Sponsored ads and DSP | No | From $20 a month |
| Punchy Mango | New Sponsored Products campaigns | No | With approval |
| Optmyzr | Sponsored ads | No | Through reviewed requests |
| Windsor.ai | Reports; edits for Sponsored Products | Separate source | Limited |
| Coupler.io | Reports for sponsored ads, DSP and TV | Separate source | Not yet |
| Supermetrics | Reports | Separate source | No |
| Amazon's MCP server | Full Ads API scope | No | Yes |

## Specialists for Amazon sellers

These two combine advertising with product, stock and sales data.

::: tool marketplaceadpros
best: Sellers and vendors who want ads, listings and inventory in one connection
Marketplace Ad Pros connects Amazon Ads and Seller or Vendor Central to Claude, ChatGPT and other MCP clients. It covers 23 marketplaces and groups several accounts under one brand, which helps companies that sell in more than one country.
Because the connection includes orders and stock, the assistant can check whether a product is available before it recommends a higher bid. Access is read-only at first. After you enable editing, it can change bids, budgets, keywords, targeting and negatives, and you review each change. The AI Connect plan can be booked by the week for $10, which allows a proper evaluation. It includes 500 AI queries a week, and one question may use several of them.
* **Seller Central access:** reads listings, orders, FBA and FBM stock.
* **DSP support:** includes Amazon's programmatic campaigns.
* **Change history:** records what was changed, when and by whom.
* **Listing edits:** updates titles, bullets and descriptions after review.
+ **Broad Amazon context:** explains results that ad data alone can't.
+ **Weekly billing:** no long commitment for a first test.
+ **Unlimited seats:** colleagues and agencies can share access.
- **Weekly query limit:** detailed analysis can use the allowance quickly.
- **Amazon focus:** Google and Meta campaigns need another product.
- **Automation costs more:** dashboards and daily recommendations start at $149 a month, billed yearly.
overall: Marketplace Ad Pros is the best starting point for businesses that sell mainly on Amazon. Multi-channel advertisers may prefer a broader connection.
:::

::: tool helium10
best: Existing Diamond customers who need market data and ads together
Helium 10 is a software suite for marketplace sellers with keyword research, product research, listing tools, profit tracking and advertising. Its MCP connector makes much of this data available in Claude, ChatGPT and other AI tools across 24 marketplaces.
Its value lies in finding causes. If sales fall, the assistant can compare ad performance with keyword rankings, competitor activity and margins instead of looking only at ACOS. With your approval, it can also adjust bids and budgets. The connector is part of the Diamond plan, which costs $359 a month at the regular price and includes up to 1,000 connector calls. The Platinum plan doesn't include it.
* **Keyword database:** search volume, trends and competitor rankings.
* **Profit analysis:** reports margins by account and product.
* **Brand Analytics:** uses Amazon's click and conversion data.
* **Ad management:** applies approved bid and budget changes.
+ **Explains organic changes:** separates ranking losses from ad problems.
+ **More than 40 connected tools:** research and advertising use one connection.
+ **Several marketplaces:** also includes Walmart and TikTok Shop data.
- **High price for ads alone:** most of the value comes from the full suite.
- **Call limit:** automated workflows can reach the monthly allowance.
overall: Activate the connector if you already pay for Diamond. For advertising questions only, Marketplace Ad Pros is considerably cheaper.
:::

## Tools for managing campaigns

These products aren't built only for Amazon, but they can edit campaigns from the chat.

::: tool pipeboard
best: Straightforward campaign access without a developer application
Pipeboard is an MCP service for 11 ad platforms. It provides a dedicated Amazon Ads server with 39 tools for Sponsored Products, Brands and Display, and a separate server for Amazon DSP and Marketing Cloud.
You sign in with Amazon and add the address `https://amazon-ads.mcp.pipeboard.co/` to your AI app. After that, you can request reports, add negative keywords, check bid suggestions and set budget rules for events such as Prime Day. Pipeboard executes instructions but offers little advice, so you should know which optimization you want. Start with read-only access, because some actions, such as archiving, can't be reversed.
* **Sponsored Products suggestions:** retrieves Amazon's bid and keyword recommendations.
* **Budget rules:** raises budgets for a defined period.
* **DSP connection:** uses the same login on a second server.
* **Scoped tokens:** limits access by tool or account, depending on the plan.
+ **Quick setup:** no Amazon app or regional address is needed.
+ **Free entry:** two account slots and 30 tool runs a week.
+ **Unlimited paid use:** Pro doesn't charge per report.
- **No Amazon audience tools:** remarketing audiences have to be managed elsewhere.
- **No seller data:** stock and profit aren't available.
- **No built-in approval queue:** use the confirmation settings in your AI app.
overall: Pipeboard is a good first connection for advertisers who know Amazon Ads. Beginners who need recommendations should compare Marketplace Ad Pros.
:::

::: tool adspirer
best: Creating new sponsored campaigns from a written brief
Adspirer is an advertising agent for six platforms, including Amazon. Its 61 Amazon tools cover Sponsored Products, Sponsored Brands and Sponsored Display, and it detects your profiles in all three Amazon regions after one sign-in.
Before it creates a campaign, Adspirer checks whether the product is eligible for advertising and reports the reason if it isn't. You can then target keywords, categories or specific competitor products and add negatives. New campaigns are always paused. Sponsored Brands also requires enrollment in Amazon Brand Registry. A campaign launch uses several of the monthly tasks, so the free plan is suitable for a test but not for regular work.
* **Eligibility check:** identifies products that can't be advertised.
* **Product targeting:** selects categories or competing ASINs.
* **Negative keywords:** adds exclusions to campaigns and ad groups.
* **Scheduled reviews:** checks accounts without a new prompt.
+ **Fewer setup errors:** problems appear before the campaign is built.
+ **One login for all regions:** no separate connection for Europe or Asia.
+ **Paused launches:** you can review bids in the console first.
- **No stock or profit data:** check availability yourself before raising budgets.
- **No DSP support documented:** the tools focus on sponsored ads.
- **Task allowance:** Plus includes 150 a month.
overall: Adspirer is the strongest option here for building campaigns in the chat. If you mainly need analysis, a reporting tool offers more questions for the price.
:::

::: tool markifact
best: Large batches of bid and budget changes with approval
Markifact provides AI agents, automated workflows and an MCP connection for marketing teams. It's one of the few tools in this comparison that supports Sponsored TV in addition to Sponsored Products, Brands and Display.
You can change up to 100 bids or budgets in one request. Markifact lists them for approval before anything is sent, which is practical for accounts with hundreds of targets. A workflow can also prepare a weekly search term review and send it to Slack or email. Creative files for Sponsored Brands can be taken from Google Drive or a link. Pro includes 3,000 credits and one user.
* **Batch edits:** processes up to 100 changes per request.
* **Approval requests:** arrive in the chat or in Slack.
* **Workflows:** repeats reports and checks on a schedule.
* **Sponsored TV:** creates and manages TV campaigns.
+ **Efficient for large accounts:** one review covers many keywords.
+ **No account limit:** useful for agencies with several sellers.
+ **Four ad formats:** more than most campaign tools here.
- **No free plan:** you receive trial credits only.
- **Single user on Pro:** teams need the $249 plan.
- **No marketplace data:** inventory and margins aren't part of its Amazon connection.
overall: Markifact suits specialists who know which bids to change and want to save manual work. It's less attractive for a seller with a handful of campaigns.
:::

::: tool synter
best: Brands that use both sponsored ads and Amazon DSP
Synter is an AI media buying product with more than 30 ad platforms. For Amazon, it combines sponsored ads and DSP and treats each marketplace as a separate profile, as Amazon does.
This makes it possible to compare retargeting through DSP with Sponsored Products without two exports. Synter also identifies search terms with spend and no orders and can add them as negative exact or phrase keywords. Reporting is free with the open source server. Changes require Solo, from $20 a month, and new campaigns are prepared in a paused state. Note that both ad types may claim the same sale, so don't add their results together.
* **Combined reporting:** sponsored ads and DSP in one conversation.
* **Search term analysis:** proposes negative keywords from wasted spend.
* **Bid management:** changes bids on existing campaigns.
* **Cross-channel comparison:** includes Google, Meta, retail media and connected TV.
+ **DSP at a low price:** specialist tools often reserve it for higher plans.
+ **Free analysis:** reading your account doesn't use credits.
+ **Room to expand:** other channels can be added later.
- **No inventory or order data:** product context is missing.
- **Broad interface:** it takes time to find the relevant functions.
overall: Synter makes sense if DSP is part of your budget. Sellers who only use Sponsored Products will get more from a marketplace specialist.
:::

::: tool mango
best: Sellers who also advertise on Meta, Google or TikTok
Punchy Mango connects ten ad platforms, including Amazon, to ChatGPT, Claude and Cursor (now Grok Build). It's intended for small teams that manage several channels and want one place to compare them.
On Amazon, it reads up to 90 days of spend, clicks and results by campaign, finds rejected ads and suggests pauses or budget changes. It can create paused Sponsored Products campaigns with selected products, automatic targeting or keywords, and a single bid. Every change requires your approval, and a daily limit of $50 per ad account applies until you raise it. Search term reports and negative keywords aren't available, which is a significant gap for ongoing Amazon optimization.
* **Channel comparison:** shows Amazon next to nine other ad platforms.
* **Basic Sponsored Products setup:** creates automatic and keyword campaigns.
* **Spending limit:** can't be raised by the AI assistant.
* **Creative production:** generates product images and videos at a displayed price.
+ **Approval built in:** it doesn't depend on settings in the AI app.
+ **Good for mixed budgets:** compare sending traffic to Amazon or to your own store.
+ **Free plan:** one ad account with 15 tasks a month.
- **No search term management:** use the console or another tool.
- **One campaign type:** Sponsored Brands and Display can't be created.
- **No seller data:** stock, fees and profit aren't included.
overall: Punchy Mango is useful when Amazon is one of several channels. It shouldn't be the only tool for a business that depends on Amazon keywords.
:::

::: tool optmyzr
best: Agencies that manage Amazon accounts with rules and approvals
Optmyzr is a PPC management platform for Google, Microsoft, Amazon, Meta, LinkedIn and Yahoo Japan. Its MCP connection gives Claude and ChatGPT access to account analysis and to the Rule Engine.
You can describe a rule in plain language, for example to find targets with more than 20 clicks and an ACOS above 40%. Optmyzr builds the logic, shows which items match and prepares the changes. They're then reviewed in Optmyzr, which creates a clear record for agencies. Creating complete campaigns from the chat isn't available for Amazon. The subscription price depends on monthly ad spend.
* **Rule Engine:** applies reusable conditions to bids and targets.
* **Staged changes:** collects proposals for review.
* **Portfolio view:** compares several accounts and platforms.
* **Scheduled automation:** runs checks daily, weekly or monthly, depending on the plan.
+ **Repeatable process:** the same rule works for all clients.
+ **Documented approvals:** decisions are recorded outside the chat.
+ **Search platforms combined:** Google and Microsoft are strong points.
- **No Amazon campaign creation by chat:** use the console for launches.
- **Spend-based price:** costs rise with your clients' budgets.
overall: Optmyzr is a sound choice for agencies that already work with rules. Individual sellers will rarely use enough of it to justify the cost.
:::

## Tools for reports and profitability

::: tool windsor
best: Low-cost search term analysis
Windsor.ai sends data from more than 350 sources to AI assistants, spreadsheets and databases. Its app for ChatGPT also works with the free ChatGPT plan, according to the company, and there's a native connector for Claude.
For Amazon, you can retrieve campaign results and the search term report and ask the assistant to group irrelevant terms. Limited edits are possible for Sponsored Products, including bids, budgets, keywords and negatives. The permanent free plan covers one source, one account and 30 days of history. Orders from Seller Central count as a separate source, so a profit analysis usually needs the Basic plan.
* **Search term data:** available for analysis in the chat.
* **Sponsored Products edits:** changes bids, budgets and negative keywords.
* **Data blending:** combines Amazon with store or analytics data.
* **Exports:** sends the same data to Google Sheets or a dashboard.
+ **Low cost:** paid plans start at $19 a month, billed yearly.
+ **Broad AI support:** works with Claude, ChatGPT and other assistants.
+ **Long history on paid plans:** up to 10 years.
- **Limited campaign management:** Brands and Display can't be edited.
- **Setup of permissions:** configure approval in your AI app before you allow changes.
overall: Windsor.ai is a suitable first test for a small account. Growing sellers may soon need the inventory data and broader edits of a specialist.
:::

::: tool coupler
best: Measuring profit and TACOS across ads and orders
Coupler.io is a data platform that combines more than 400 business apps and makes the result available in dashboards, spreadsheets, data warehouses and AI tools. Amazon Ads can be joined with Seller Central, Shopify or a sheet containing product costs.
This allows the assistant to calculate TACOS, which is ad spend divided by total sales, including organic sales. It's a better indicator of overall dependence on ads than ACOS. You first create a data flow and define metrics, then ask questions about the finished dataset. Coupler.io performs the calculation itself, so answers match your dashboard. Editing Amazon campaigns is announced on its website as coming soon.
* **Blended datasets:** joins ad spend, orders and unit costs.
* **Metric definitions:** saves your rules for revenue and profit.
* **Scheduled refresh:** updates daily or hourly on paid plans.
* **Report coverage:** includes sponsored ads, DSP and Sponsored TV.
+ **Consistent calculations:** the chat and dashboard use the same numbers.
+ **Unlimited questions in outside AI apps:** they aren't billed individually.
+ **Business view:** connects finance and advertising data.
- **Preparation required:** the data flow has to be built first.
- **Small free plan:** one account with manual refresh.
- **Read-only for now:** campaign changes take place in Amazon Ads.
overall: Coupler.io is the right tool for understanding whether advertising is profitable. It's unsuitable if you want to edit campaigns today.
:::

::: tool supermetrics
best: Companies that already use Supermetrics for reporting
Supermetrics connects marketing and sales sources to spreadsheets, dashboards, warehouses and AI assistants. For Amazon Ads, it provides read access. Campaign changes are limited to other platforms.
The benefit is consistency. Marketing teams can ask Claude or ChatGPT about the same data that feeds their existing reports. Each request uses one Amazon report type and needs a date range, so a question about campaigns and search terms takes two steps. Agency profiles aren't supported. Check in your account that Amazon Ads is available for the AI destination before you buy a plan for this purpose.
* **Shared data source:** the chat and existing dashboards use one connection.
* **Data transformation:** creates custom metrics and currency conversions.
* **Many destinations:** includes Excel, Power BI and BigQuery.
+ **No risk of campaign edits:** Amazon access is read-only.
+ **Established reporting options:** useful for monthly management reports.
+ **Cross-channel sources:** Amazon can be compared with other ad platforms.
- **Restricted queries:** one report type per question.
- **No agency profiles:** this affects many service providers.
- **Expensive for one source:** Starter begins at $44 a month, billed yearly.
overall: Supermetrics is worthwhile if your company already pays for it. For a new Amazon-only connection, there are cheaper and more specialized products.
:::

## Amazon's official server

::: tool amazonadsmcp
best: Technical teams with approved API access
The Amazon Ads MCP Server is Amazon's own connection for Claude, ChatGPT, Gemini and custom agents. It translates requests into Ads API calls and includes complete workflows for common tasks. It's in open beta, and Amazon doesn't list a price.
A single request can create a full Sponsored Products campaign with ad group and ads or extend an existing campaign to another country. The server also reaches account settings and billing data, which third-party tools rarely offer. In return, you manage the application, credentials and regional connections yourself. It provides functions and data but no optimization advice, so the quality of the result depends on your prompts.
* **Campaign workflows:** combines several setup steps into one action.
* **Country expansion:** copies campaigns to additional marketplaces.
* **Reporting:** runs performance queries through the Ads API.
* **Lite version:** reduces the number of tools the assistant has to load.
+ **Direct connection:** no additional company processes your ad data.
+ **Widest advertising scope:** new API functions can be added by Amazon itself.
+ **No tool subscription listed:** you only need the AI app and API access.
- **Approval process:** credentials are required before you can begin.
- **Beta status:** features and setup may change.
- **Separate regions:** Europe and North America need their own connections.
overall: Amazon's server is the best option for teams with technical resources and API access. Most small sellers will be operational sooner with a third-party tool.
:::

## Which Amazon Ads connection should you choose?

- **Amazon is your main sales channel:** Marketplace Ad Pros, or Helium 10 if you already have Diamond.
- **You want to edit campaigns at a low cost:** Pipeboard.
- **You create campaigns often:** Adspirer.
- **You manage many keywords or accounts:** Markifact for batches and Optmyzr for rules.
- **You need to know the profit after ads:** Coupler.io.
- **You run several ad channels:** Punchy Mango for basic management, or Synter if you use DSP.
- **You have developers:** Amazon's own server.

Before you grant editing rights, run the first review prompt with a read-only login for a week. This shows whether the tool reports the correct marketplace, currency and attribution window.

## FAQ

### Is Amazon's MCP server free?

Amazon doesn't list a separate price for it. You need an Amazon Developer account, approved Ads API access and an AI app that supports custom connectors. Your ad spend and AI subscription are billed as usual.

### Can ChatGPT create Amazon ads?

Yes, if the connected tool supports it. Adspirer, Pipeboard, Markifact, Synter and Amazon's own server can create sponsored campaigns. Always ask for a paused campaign and check the bid, budget and products in Amazon Ads.

### Can Claude see my inventory and orders?

Not through Amazon Ads alone. You need a tool that also connects to Seller or Vendor Central, such as Marketplace Ad Pros or Helium 10. Coupler.io can combine both data sources after setup.

### What is the difference between ACOS and TACOS?

ACOS divides ad spend by the sales attributed to ads. TACOS divides ad spend by all sales, including organic ones. If ACOS is stable but TACOS rises, ads account for a growing share of your costs relative to total sales.

### Is it safe to give an AI tool access to Amazon Ads?

You can limit the risk with a Viewer role, selected accounts and confirmation for every change. Be particularly careful with delete and archive actions, because they can't be undone. Remove access in Amazon Ads as soon as you stop using a tool.
