---
title: 12 best Amazon Ads MCP servers in 2027
keyword: best amazon ads mcp server
kind: Best tools
live: 2027-01-07T18:23:00Z
desc: Compare 12 Amazon Ads MCP servers for Claude and ChatGPT by ad types, search term tools, seller data, editing controls and price.
---
An Amazon Ads MCP server lets an AI assistant such as Claude or ChatGPT work with your Amazon advertising data. You can ask which search terms spent money without producing an order, compare campaigns by ACOS or prepare a bid change without downloading a report first.

Amazon has an official server, but it's in open beta and intended for partners that already have Amazon Ads API credentials. Most sellers will find a hosted server from another provider easier, because they only need to sign in with their Amazon account.

This guide covers 12 options. Some work only with advertising data, while others also include fees, stock and orders from Seller Central. We compared their supported ad types, editing controls and costs using the product information published in December 2026.

## What is an Amazon Ads MCP server?

MCP, the Model Context Protocol, is a standard that connects AI apps to outside tools and data. An Amazon Ads server receives a request from the assistant, retrieves the information from Amazon's advertising API and sends the result back to the chat.

A read-only server can answer questions and create reports. A server with write access can also build campaigns, change bids and budgets or add negative keywords. Amazon creates many reports in the background, so a detailed question can take a few minutes to answer.

Advertising data and seller data come from two separate Amazon connections. A server that uses only the first can calculate ACOS, which is ad spend divided by ad sales. It can't determine whether an order was profitable after Amazon fees, refunds and product costs.

## What to look for

- **Ad types:** most servers support Sponsored Products, Sponsored Brands and Sponsored Display. Support for Sponsored TV and Amazon DSP is less common.
- **Search terms and negatives:** check that the server can both read the search term report and add negative keywords.
- **Seller data:** profit and stock questions require Seller Central access. Vendors need Vendor Central support.
- **Regions:** Amazon separates North America, Europe and the Far East. Check that one connection covers all your marketplaces.
- **History:** Amazon's API keeps report data for a limited time. Servers that store data themselves can offer longer comparisons.
- **Change controls:** new campaigns should start paused, and you should be able to review a bid change before it's sent.

## 12 best Amazon Ads MCP servers

::: names
:::

| Server | Best for | Starting price | Seller data | Can edit ads |
|---|---|---|---|---|
| WisePPC | Profit per product | $45 a month plus 1% of ad spend | Yes | Yes |
| DataDoe | Seller and Vendor Central | $97 a month | Yes | Yes |
| Marketplace Ad Pros | Short-term access | $10 a week | Yes | Yes |
| Amazon Ads MCP Server | Teams with API access | No price listed | No | Yes |
| Adspirer | Product launches | Free, then $49 a month | No | Yes |
| Pipeboard | Direct keyword and bid work | Free, then $29.90 a month | No | Yes |
| Markifact | Agency approvals | $79 a month | No | Yes |
| Punchy Mango | Amazon next to other ad platforms | Free, then $29 a month | No | Yes |
| Synter | Sponsored ads and DSP | Free reads, then $20 a month | No | Yes |
| Porter Metrics | Free reports | Free, then $15 an account | No | No |
| Two Minute Reports | Client reporting | $97 a month | Yes | No |
| Kuudo | Self-hosting | Free | Separate server | Yes |

## Servers with advertising and seller data

These tools are made for Amazon businesses. They're the best starting point if your main question is which products earn money.

::: tool wiseppc
best: Sellers who need profit and advertising data together
WisePPC is a platform for Amazon sellers that combines Amazon Ads with Seller Central. It calculates profit per product and includes tools for campaigns, listings and stock. You can use its data in Claude, ChatGPT and other MCP clients.
The connection can identify products that have an acceptable ACOS but lose money after fees, refunds and product costs. It stores about 24 months of daily advertising data and provides hourly data for analysis by time of day. Every type of action can be turned off, gated or allowed directly. Gated is the default, so a change waits in WisePPC until a person approves it, and the AI can't approve its own request. The ChatGPT app can read data and propose advertising changes. Other actions require a custom MCP connection.
* **Product profit and loss:** includes sales, fees, refunds, ad spend and product costs.
* **Search term analysis:** finds terms to add as keywords or negatives.
* **Hourly data:** shows when ads spend money and produce orders.
* **Brand Analytics:** adds search and purchase data for registered brands.
+ **Complete view of a product:** decisions aren't limited to ACOS.
+ **Clear permission levels:** each connection has its own settings.
+ **One plan for all features:** the 30-day trial doesn't need a card.
- **Price increases with spend:** the subscription includes 1% of your Amazon ad budget.
- **Approval in a second window:** gated changes are confirmed in WisePPC, not in the chat.
- **Marketplaces only:** Google, Meta and other ad platforms aren't included.
overall: WisePPC is the best choice for sellers with their own products who want to manage ads by profit. Calculate the 1% fee before you connect an account with a large budget.
:::

::: tool datadoe
best: Brands that need Seller, Vendor and Ads data in one place
DataDoe is a data platform for Amazon businesses. It combines Seller Central, Vendor Central and Amazon Ads in more than 130 tables, which Claude, ChatGPT, Gemini and other tools can use through MCP or an API.
It's useful for questions that normally require several exports. For example, you can request a list of advertised products with less than two weeks of stock, or calculate net profit after settlements and ad spend. DataDoe stores up to two years of history. The assistant can also change campaigns, bids, prices and listings. These actions are off by default, are enabled by type and can be tested in a dry run. The $97 plan includes one seat and 2,000 AI tokens a month, which are used for exports and changes.
* **Vendor Central support:** covers purchase orders and shipments.
* **Profit by SKU:** includes fees, refunds, ads and your unit costs.
* **Custom tools:** the API and BigQuery access support your own dashboards.
* **Alerts:** send a message when a metric such as ACOS changes.
+ **Unlimited Amazon accounts:** the price doesn't depend on the number of stores.
+ **Several safeguards:** actions, dry runs and a change log reduce mistakes.
+ **Personal onboarding:** an account manager is included.
- **No free version:** you have a 14-day trial.
- **Seats cost extra:** each additional user is $29 a month.
- **More setup than an ad tool:** you need time to understand the data model.
overall: DataDoe is worth its price for brands with many products, several marketplaces or a vendor account. A seller with a small catalog will usually need less.
:::

::: tool marketplaceadpros
best: Testing an Amazon specialist for one week
Marketplace Ad Pros, also called MAP, connects Amazon Ads, Seller Central and Vendor Central to AI assistants. It's used by sellers, consultants and agencies across 23 marketplaces.
Its AI Connect plan can be booked for a week at $10, which is practical for a single account review. You can check search terms, compare the last 90 days or find ads for products that are nearly out of stock. MAP covers Sponsored Products, Brands and Display and Amazon DSP. Access is read-only until you allow edits, and each change has to be reviewed. The separate Optimization Suite adds dashboards, alerts and daily recommendations. It's considerably more expensive, so check which product you're ordering.
* **Search term review:** lists spend without orders and suggests negatives.
* **Stock checks:** connect inventory with active ads.
* **Listing updates:** change titles, descriptions and images.
* **Keepa connection:** adds price history if you have your own Keepa API key.
+ **Low initial cost:** you can cancel after one week.
+ **Broad Amazon coverage:** includes DSP and both seller platforms.
+ **Complete change history:** records who made each edit.
- **Limits on the basic plan:** 500 AI queries a week and five brands.
- **Automation costs more:** the Optimization Suite starts at $179 month to month.
overall: Marketplace Ad Pros is a sensible way to test AI on an existing Amazon account. For long-term profit tracking, compare it with WisePPC.
:::

## Servers for campaign management

These servers focus on advertising. Several of them also support platforms outside Amazon.

::: tool amazonadsmcp
best: Agencies and software teams with Amazon Ads API credentials
Amazon Ads MCP Server is Amazon's own connection for AI assistants. It has been in open beta since February 2026 and supports campaign management, reports, account settings and billing information.
The server contains prepared tools for longer tasks. One creates a complete Sponsored Products campaign, and another transfers a campaign to additional countries. North America, Europe and the Far East have separate server addresses. A lite version with three tools reduces the amount of information the assistant has to load. To connect, you need an Amazon developer account and a Login with Amazon app that's approved for the Ads API. Because the server can delete campaigns, turn off the delete tools in your AI app before other people use it.
* **Campaign setup:** creates a Sponsored Products campaign from one request.
* **Country expansion:** copies an existing campaign to other marketplaces.
* **Billing access:** retrieves invoices and account information.
* **Tool selection:** lets you disable individual functions in the AI app.
+ **Direct connection:** no other provider processes the data.
+ **Broad API coverage:** goes beyond reports and bid changes.
+ **Works with several assistants:** Amazon names Claude, ChatGPT and Gemini.
- **Requires API approval:** most individual sellers don't have it.
- **Beta status:** functions may still change.
- **Advertising only:** stock, returns and product costs aren't included.
overall: Amazon's server is the first option to consider if your company already uses the Ads API. Other sellers should choose a hosted tool with a normal login.
:::

::: tool adspirer
best: Preparing campaigns for new products
Adspirer is an AI agent that creates and manages campaigns on Amazon, Google, Meta, LinkedIn and TikTok. It works in ChatGPT, Claude and Slack and offers 61 tools for Amazon.
You can provide a list of ASINs and request an automatic campaign plus a manual campaign for each product. Adspirer first checks whether a product can be advertised and explains why if it can't. Manual campaigns can target keywords, categories or competing products. Sponsored Products, Brands and Display are supported, and all new campaigns are created paused. The Amazon login includes the profiles in all three regions. Sponsored Brands requires Amazon Brand Registry, and we found no information about DSP.
* **Eligibility check:** identifies products that can't be advertised.
* **Automatic and manual campaigns:** can be created in one session.
* **Product targeting:** selects categories or individual ASINs.
* **Negative keywords:** exclude unsuitable searches from the beginning.
+ **Designed for launches:** covers research, setup and exclusions.
+ **One login for all regions:** useful for international sellers.
+ **Other sales channels:** can compare Amazon with Google and Meta.
- **Small free allowance:** a larger launch can use all 15 tasks.
- **Higher price than Pipeboard:** Plus costs $49 a month for 150 tasks.
overall: Adspirer is the strongest option for sellers that launch products regularly. If you mainly need long-term reports, choose WisePPC or DataDoe.
:::

::: tool pipeboard
best: Experienced advertisers who give exact instructions
Pipeboard connects ChatGPT, Claude, Cursor and other AI apps to 11 ad platforms. Its Amazon server has 39 tools for Sponsored Products, Brands and Display and doesn't require a developer account.
It's suited to daily keyword and bid work. You can request the search term report, select the unprofitable terms and add them as negative exact keywords in the same conversation. For Sponsored Products, it also provides bid and keyword suggestions. Budget rules can increase a budget for a fixed period, for example a four-day sale. Amazon DSP and Amazon Marketing Cloud are available through a second server with the same login. Archived Amazon campaigns can't be restored, so use a read-only token for people who only need reports.
* **Keyword management:** adds keywords, match types, bids and negatives.
* **Budget rules:** adjust spending for a defined period.
* **DSP and Marketing Cloud:** use a separate Pipeboard server.
* **Read-only tokens:** protect the account during reporting.
+ **Detailed control:** suitable for people who know Sponsored Products well.
+ **Included in the free plan:** you can test Amazon with 30 runs a week.
+ **Fixed monthly price:** Pro has no run limit.
- **No Amazon audience tools:** audience work has to be done elsewhere.
- **Little guidance:** you need to define the strategy and the rules.
- **Account slots:** Pro includes three, and each additional slot costs $10.
overall: Pipeboard is an efficient option for PPC specialists. Sellers without campaign experience will receive more help from Adspirer.
:::

::: tool markifact
best: Agencies that approve changes for several sellers
Markifact provides AI agents and workflows for 14 ad platforms, analytics tools and CRMs. For Amazon, it supports Sponsored Products, Brands, Display and TV.
It can prepare up to 100 bid or budget changes in one request. The changes appear as a list in Markifact and are carried out only after approval, which is easier to review than 100 separate edits. New campaigns are created paused or as drafts. Images and videos can be added from Google Drive or a link. An agency can store separate instructions for every seller account and run the same review for each client. Its Amazon documentation doesn't mention stock or profit data.
* **Bulk edits:** collect up to 100 changes for one review.
* **Sponsored TV:** supported in addition to the three common formats.
* **Creative import:** uses files from Google Drive.
* **Scheduled workflows:** create a weekly report for each account.
+ **Suitable approval process:** a second person can check all edits.
+ **No account limit:** agencies don't pay for each seller.
+ **Many destinations:** results can be sent to Sheets, Slides or Slack.
- **Credit-based pricing:** every report and change reduces the monthly allowance.
- **Limited seats:** Pro includes one user, while Team costs $249 a month.
overall: Markifact is a strong agency tool for controlled bulk edits. It's less useful for a single seller who wants to understand product profit.
:::

::: tool mango
best: Sellers who also advertise on Google, Meta or TikTok
Punchy Mango is an AI ad agent that works in Claude, ChatGPT and Cursor (now Grok Build). It connects Amazon and nine other ad platforms and can create images, videos and voiceovers.
For Amazon, it shows spend, results and cost per result for up to 90 days and can compare them with other platforms. It creates paused Sponsored Products campaigns with keywords, products or automatic targeting and one bid. It can also pause campaigns or change budgets after you agree. A daily limit applies to every connected ad account. It starts at $50, and only you can raise it on the website. There are important gaps for Amazon specialists: search term reports, negative keywords and seller data aren't available.
* **Cross-platform results:** place Amazon next to your other ad accounts.
* **Sponsored Products setup:** creates a paused campaign from selected products.
* **Account check:** looks for rejected ads, problems and wasted budget.
* **Product creatives:** generates images and videos for use on other platforms.
+ **Every change needs approval:** nothing is edited automatically.
+ **Fixed spending limit:** the AI can't increase it.
+ **Free plan available:** one ad account with 15 tasks a month.
- **No search term management:** you need Amazon's console for this work.
- **One ad type for new campaigns:** Sponsored Brands and Display can't be created.
- **No profit or stock data:** the assistant sees advertising results only.
overall: Punchy Mango is suitable if Amazon is one of several advertising channels. For a business that sells mainly on Amazon, WisePPC, Adspirer or Pipeboard is a better choice.
:::

::: tool synter
best: Comparing Sponsored Products with Amazon DSP
Synter supports more than 30 ad platforms through an MCP server and its own workspace. On Amazon, it covers Sponsored Products, Brands and Display as well as DSP.
Teams that use both sponsored ads and DSP can compare spend and reported orders for the same period without combining two exports. Remember that both reports may count the same customer. Synter also finds search terms without orders, changes bids and adds negative exact or phrase keywords. New campaigns are prepared in a paused state. It uses one profile for each marketplace, so include the country in your request. Reading your own account data is free, while changes require a paid plan.
* **DSP and sponsored ads:** available through the same connection.
* **Waste review:** identifies costly search terms and creates negatives.
* **Marketplace profiles:** separate results by country.
+ **Free account analysis:** reads don't use credits.
+ **Low price for editing:** Solo starts at $20 a month.
+ **Many other channels:** includes connected TV and programmatic platforms.
- **Main advantage needs DSP:** many small sellers don't use it.
- **No product profit:** fees and stock require another tool.
overall: Synter fits brands that combine Amazon sponsored ads with programmatic advertising. For Sponsored Products alone, Pipeboard provides more specific controls.
:::

## Servers for reports and self-hosting

::: tool porter
best: Free Sponsored Products reports
Porter Metrics connects more than 40 marketing sources with Claude, ChatGPT, Looker Studio and Google Sheets. It's a reporting tool with campaign functions for some platforms.
Its Amazon connection reads Sponsored Products data and can't change the account. This is sufficient for a weekly comparison of spend, sales and ACOS by campaign. The free plan includes three connected accounts and 30 days of history. A paid plan removes Porter's own history limit, but Amazon makes only about 95 days of this data available. A comparison with last year's sales event therefore isn't possible unless you stored the older reports. Porter is included in Claude's connector directory.
* **Campaign reports:** cover spend, sales, clicks and ACOS.
* **Scheduled messages:** send weekly results to your team.
* **Combined reports:** add Google Ads, Analytics or Shopify data.
+ **Free for small accounts:** three data sources and unlimited users.
+ **No risk of ad changes:** the Amazon connection only reads.
+ **Easy to connect:** suitable for people without technical knowledge.
- **Only one ad type:** Sponsored Brands and Display aren't covered.
- **Short history:** seasonal comparisons are limited.
overall: Porter Metrics is a good first test for sellers who want reports without a subscription. You'll need another server to manage campaigns.
:::

::: tool twominutereports
best: Agencies with regular Amazon reports
Two Minute Reports sends marketing data to Google Sheets, Looker Studio, dashboards and AI assistants. It supports more than 39 sources, including Amazon Ads, Seller Central and Vendor Central.
Its Amazon data goes down to search terms and advertised products. It also shows sales of other products after an ad click, which helps to identify ads that mainly sell a different color or size. Reports can display availability and best seller rank next to ad spend, so you can see whether lower sales were caused by missing stock. The connection is read-only. Agencies can use the same data for a client dashboard and for questions in Claude or ChatGPT.
* **Purchased product reports:** separate advertised items from other purchases.
* **Availability data:** explains sudden changes in campaign results.
* **Report templates:** reduce repeated work for monthly client reports.
+ **Detailed reporting:** covers sellers, vendors and three sponsored ad types.
+ **Unlimited users:** the complete team can access the reports.
+ **Familiar output:** results can be edited in Google Sheets.
- **High price for one seller:** plans start at $97 a month, or $81 billed yearly.
- **No campaign changes:** negatives and bids have to be edited elsewhere.
overall: Two Minute Reports is useful for agencies that deliver Amazon reports every month. A single seller should first test Porter's free plan.
:::

::: tool kuudo
best: Developers who need complete access to Amazon's Ads API
Kuudo's Amazon Ads MCP server is an open source project with an MIT license. It connects Claude, ChatGPT and Cursor to 711 API operations in 53 services.
The server covers Sponsored Products, Brands, Display and TV, Amazon DSP and Marketing Cloud. You run it with Docker or Python on your own computer or cloud account. You need your own Amazon Ads app or a partner token before installation. Load only the packages required for your task, such as reporting, because a very large list of tools makes it harder for the assistant to select the right one. Seller and Vendor Central use separate Kuudo servers. A hosted version is also available if you don't want to maintain the software.
* **Extensive API coverage:** includes campaigns, exports, DSP and Marketing Cloud.
* **Selectable packages:** limit the available functions for each task.
* **Region support:** routes requests to the correct Amazon region.
+ **Full hosting control:** data can stay in your own environment.
+ **No license fee:** the source code can be used and modified.
+ **Suitable for internal tools:** developers can build their own workflows on it.
- **API access required:** you still need Amazon's approval.
- **Technical maintenance:** updates, tokens and settings are your responsibility.
- **No profit calculation:** the ads server returns advertising data only.
overall: Kuudo is an excellent option for development teams with specific hosting requirements. Sellers without technical support should use a hosted service.
:::

## How to choose an Amazon Ads MCP server

Start with the decision you need to improve:

- **Which products are profitable:** WisePPC, or DataDoe if you also use Vendor Central.
- **How to launch new products:** Adspirer.
- **Which bids and keywords to change:** Pipeboard for one specialist, Markifact for a team with approvals.
- **How Amazon compares with other channels:** Punchy Mango for small teams, Synter if you use DSP.
- **How to provide regular reports:** Porter for a free start, Two Minute Reports for agencies.
- **How to use Amazon's complete API:** Amazon's own server or Kuudo.

Test the selected server with a read-only request and compare the totals with the Amazon Ads console. A search term review is a suitable first task because the result is easy to verify.

::: prompt Search terms without orders
Review my Sponsored Products campaigns for the last 30 days. List all search terms with at least 10 clicks and no orders. Include the campaign, match type, clicks and spend, and sort the list by spend. Mark any term that is closely related to the product. Don't change anything.
:::

Check the list before you add negative keywords. A relevant term may need more data, a lower bid or a better product page. The connection steps are described in [how to connect Amazon Ads to ChatGPT or Claude](/blog/how-to-connect-amazon-ads-to-chatgpt-or-claude). If you also advertise outside Amazon, compare these [AI tools for managing ads on several platforms](/blog/best-ai-tools-for-managing-ads-on-several-platforms).

## FAQ

### Does Amazon have an official Ads MCP server?

Yes. The Amazon Ads MCP Server has been in open beta since February 2026. It's available to partners with active Amazon Ads API credentials and can create, update and delete campaigns.

### Is there a free Amazon Ads MCP server?

Porter offers free Sponsored Products reports for up to three connected accounts, and Synter doesn't charge for reading your own data. Adspirer, Pipeboard and Punchy Mango have limited free plans. Kuudo is free to self-host but requires Amazon API access.

### Can ChatGPT or Claude change Amazon bids?

Yes, if the connected server has permission to edit campaigns. WisePPC, DataDoe, Adspirer, Pipeboard, Markifact and Synter support bid changes. Check whether the server creates a preview or whether you have to request one in the chat.

### Can an MCP server calculate Amazon profit?

Only if it also has seller data and your product costs. WisePPC and DataDoe combine ad spend with sales, fees and refunds. Tools that connect only to Amazon Ads can report ACOS and ROAS but not net profit.

### How much historical data is available?

It depends on whether the provider stores the reports. WisePPC keeps about 24 months of daily data, and DataDoe offers up to two years. Tools that request data directly from Amazon are usually limited to about 95 days for Sponsored Products.
