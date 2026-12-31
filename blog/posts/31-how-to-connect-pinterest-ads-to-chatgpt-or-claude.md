---
title: How to connect Pinterest Ads to ChatGPT or Claude
keyword: connect pinterest ads to chatgpt
kind: How to
live: 2027-01-04T17:24:00Z
desc: Connect Pinterest Ads to ChatGPT or Claude step by step. Learn which permissions you need, how attribution affects reports, and compare 12 tools.
---
Pinterest users often plan purchases weeks or months in advance. They save a Pin, compare ideas and return later to buy. A short performance report can therefore undervalue a campaign, even if all the figures are correct.

ChatGPT and Claude can help you analyze this longer buying process. With access to your ad account, they can compare saves, outbound clicks and conversions, review keywords and prepare campaigns. Pinterest's own AI connection is still limited to selected participants, so most advertisers need a third-party tool.

This guide describes the required permissions, the connection process, the reporting settings to check and useful prompts. The second part compares 12 tools by what they can do with Pins, campaigns and reports.

## Does Pinterest have an official MCP server?

Yes, but it isn't publicly available to all advertisers. Pinterest announced the Pinterest MCP Server in June 2026 with several agency partners. Since November, developers have been able to apply through a survey in the Pinterest community forum. According to the announcement, it covers ads as well as Pins, boards, trends and audience information.

You can apply if you have a technical team, but Pinterest hasn't published a general release date. The rest of this guide uses tools that are available today.

## What you need before you start

You need a Pinterest business account, access to the ad account and an account with a connection tool. If you work for an agency, the client should add your company as a Partner instead of creating an employee login.

Pinterest divides ad account permissions into several roles:

- **Analyst:** views reports but can't edit campaigns.
- **Campaigns:** creates and edits campaigns, but doesn't create audiences.
- **Audience:** creates and manages audiences.
- **Catalogs:** manages product feeds and product groups.
- **Finance:** has separate options for viewing and editing billing information.
- **Admin:** has full access.

Analyst is sufficient for reports. To build campaigns with new audiences, you need both Campaigns and Audience. Publishing new Pins requires additional permission for the Pinterest profile, because the profile and the ad account are managed separately.

## Step 1: Choose a connection tool

Decide which task is most important. Some tools only read reports. Others use existing Pins, and a smaller group can publish new Pins as part of a campaign. The comparison table below shows these differences.

If you're unsure, begin with reporting. You can add write access later.

## Step 2: Connect your Pinterest account

Create an account with the tool, open its connections or data sources and select Pinterest Ads. Pinterest then displays the requested permissions. Check that you're signed in to the correct business profile before you approve.

If the tool lets you choose individual ad accounts, select only the ones you want to analyze.

## Step 3: Link the tool with your AI app

- **Claude:** go to Customize, then Connectors, and search for the tool. If it isn't listed, choose Add custom connector and enter the server address from its documentation.
- **ChatGPT:** search for the tool in Plugins. If you have to enter an address, your plan must support custom MCP servers. The [Google Ads connection guide](/blog/how-to-connect-google-ads-to-chatgpt) describes this process and the plan requirements.

Set actions that publish, edit or delete to ask for confirmation.

## Step 4: Verify the first report

Start a new conversation and use this prompt:

::: prompt Pinterest connection check
Only read data. Don't change anything.

1. List every Pinterest ad account you can access, with country and currency.
2. For [ad account], show spend, impressions, saves, outbound clicks and conversions for the last seven complete days.
3. State the attribution window for clicks, engagements and views.
4. Tell me whether you can create Pins, use existing Pins, or only read reports.
5. State which requested data isn't available.
:::

Compare the result with Pinterest Ads Manager. Use the same dates and attribution settings.

## Step 5: Set the right reporting rules

Three Pinterest settings are important for later prompts.

**Attribution window.** By default, Pinterest reports conversions up to 30 days after a click and one day after a view. You can use shorter windows, such as seven days. Name the window in every request, because reports with different settings can lead to opposite conclusions.

**Available history.** Standard reports for connected tools normally go back 90 days. Some products can request longer reports. If you need year-over-year comparisons, check this before you subscribe or export your results each month.

**Budget period.** For Performance+ campaigns, a daily budget is an average from Sunday to Saturday. With $100 a day, Pinterest aims not to exceed $125 on a single day and balances this later. Ask the assistant to evaluate budgets by week.

Pinterest recommends a daily Performance+ budget of at least five times your target cost per result. With a target of $12 per sale, this would be $60. If your budget is lower, consider an event that occurs more often, such as adding a product to the cart.

## Prompts for Pinterest campaigns

Pinterest is also a search platform. Ads can target broad, phrase and exact match keywords and exclude negative keywords. Pinterest suggests at least 25 keywords per ad group. An AI assistant can use your product information to prepare this list.

::: prompt Seasonal Pinterest plan
I sell [products] in [country]. Prepare a plan for [season or event].

1. State when interest usually begins and peaks. Use Pinterest trend data if you can access it.
2. Suggest dates for finishing the Pins, starting the campaign and reviewing results.
3. Propose 25 keywords per ad group with match types.
4. Propose 10 negative keywords.
5. Mark every estimate that isn't based on Pinterest data.
:::

Prepare seasonal campaigns early. Opus Growth's Pinterest guide passes on the recommendation to start about two months before the event, and Markifact notes that searches for the end-of-year holidays begin to rise in September.

For regular analysis, ask questions that reflect how people use the platform:

- **Saves and clicks:** which Pins have many saves but a low outbound click rate? The image may be appealing while the product, price or next step remains unclear.
- **Earned reach:** how many impressions and clicks came from people who saved an ad to their boards?
- **Devices:** do users discover products on mobile and buy on desktop? Review this before you reduce mobile spend.
- **Organic Pins:** which published Pins have strong engagement and could be used in a campaign?
- **Attribution:** how does the return change between a 7-day and a 30-day click window?

## Common problems

- **The ad account isn't listed:** sign in with the correct business profile and check that you were added to the ad account.
- **Campaigns work, but audiences fail:** the Audience permission is missing.
- **A new Pin can't be published:** the login has no publishing rights for the profile, or the tool only supports existing Pins.
- **Older data is empty:** the standard reporting period may be exceeded.
- **Results differ from Ads Manager:** compare the attribution window, conversion date and time zone.
- **A Pin is public although the campaign is paused:** publishing a Pin and activating an ad are separate actions. Approve the image and text before the Pin is created.

## 12 tools that connect Pinterest Ads to ChatGPT or Claude

We reviewed each company's Pinterest pages, product documentation and plans in December 2026. The tools are grouped by their role in the workflow.

::: names
:::

| Tool | Creates new Pins | Uses existing Pins in ads | Main purpose |
|---|---|---|---|
| Punchy Mango | Yes, as part of an ad | Not listed | Creatives and simple campaigns |
| Porter Metrics | Yes | Yes | Reporting and campaign creation |
| Pipeboard | Yes | Yes | Detailed management and catalogs |
| Markifact | Image Pin ads | Yes | Approved ads and workflows |
| Opus Growth | No | Yes | Trends, keywords and search |
| Composio | No | Yes | Batch ad creation and experiments |
| AdKit | No | Already advertised Pins | Drafts and campaign copies |
| PaidSync | No | No | Editing existing campaigns |
| Synter | No | No | Reports and basic campaign structure |
| Windsor.ai | No | No | Data analysis and budget changes |
| Two Minute Reports | No | No | Detailed reporting |
| Swydo | No | No | Agency reporting |

## Tools that can create Pinterest ads

::: tool mango
best: Small brands without finished Pinterest images
Punchy Mango combines ad management on ten platforms with AI image and video generation. It works in ChatGPT, Claude and Cursor (now Grok Build), so you can prepare the creative and campaign in one conversation.
For Pinterest, you can turn a product photo into a lifestyle image, for example a chair in a furnished room. The cost is shown before generation. After approval, the image can be used in a paused campaign for traffic, awareness or engagement. Campaigns optimized for sales or leads aren't available, nor are catalogs and negative keywords. Reports go back up to 90 days, which limits seasonal comparisons.
* **Lifestyle creatives:** produces images in 1:1, 4:5, 9:16 and 16:9.
* **Link checks:** finds ads with unavailable destination pages.
* **Account spending limit:** restricts the daily amount the AI can use.
+ **Creative and campaign in one process:** no separate design tool is required.
+ **Mandatory approval:** new Pins and ads aren't created without consent.
+ **No cost for a first check:** the free version covers a single ad account and 15 tasks each month.
- **No 2:3 image format:** Pinterest's common vertical ratio has to be prepared separately.
- **No shopping campaigns:** product feeds can't be used.
- **Basic metrics:** saves and device data aren't included.
overall: Punchy Mango is useful for a small product range and simple traffic campaigns. Established stores should select a tool with catalog and conversion support.
:::

::: tool porter
best: Publishing Pins and reporting in one affordable tool
Porter Metrics is a marketing reporting platform that connects data with Claude, ChatGPT, Google Sheets and Looker Studio. For Pinterest, it also provides campaign management, which makes it more versatile than a pure reporting connector.
It can publish image, carousel and video Pins, create a paused campaign and add keywords or audiences after approval. Reports offer 376 Pinterest fields, including saves and outbound clicks. Remember that a new Pin becomes visible on the board as soon as it's published, even if the related campaign is paused. The free plan is suitable for a small business, but its 30-day history is short for seasonal analysis.
* **Pin publishing:** adds images and videos to selected boards.
* **Keyword targeting:** creates keyword-based ad groups.
* **AI dashboards:** turns results into shareable reports.
+ **Full process:** covers the Pin, the campaign and the evaluation.
+ **Useful free plan:** includes three accounts and unlimited users.
+ **Transparent publishing:** documentation explains when Pins become public.
- **Limited free history:** longer comparisons require a paid account.
- **Price per account:** costs rise with each ad account or data source.
overall: Porter Metrics is the best starting point for most small Pinterest advertisers. Stores with large product catalogs should compare Pipeboard.
:::

::: tool pipeboard
best: Online stores that use product catalogs
Pipeboard is an MCP service for 11 ad platforms, with more than 40 tools for Pinterest. It supports campaign management, Pins, keywords, audiences, conversion tracking and product groups.
Catalog access is the decisive difference. The assistant can select a group of products, build a shopping campaign and retrieve an ad preview before activation. Pipeboard can also send conversion events from a server, which may help when browser tracking is incomplete. You need to give precise instructions about products, targeting and budgets. Porter Metrics provides a simpler reporting interface, but Pipeboard offers deeper campaign control.
* **Product groups:** segments a catalog for shopping ads.
* **Ad previews:** displays the creative before activation.
* **Customer lists:** supports audience creation from existing data.
+ **Broad Pinterest coverage:** includes areas that basic connectors omit.
+ **Free access for evaluation:** 30 runs a week and two slots.
+ **Additional ad platforms:** the same account can manage Meta or Google.
- **Requires platform knowledge:** strategy isn't provided automatically.
- **Few reporting visuals:** dashboards have to be created elsewhere.
overall: Pipeboard is the preferred option for stores with catalogs and experienced marketers. For a few individual Pins, Porter Metrics is easier to use.
:::

::: tool markifact
best: Approved image ads as part of a wider marketing workflow
Markifact connects AI assistants with 14 ad platforms and other marketing applications. For Pinterest, it supports performance reports and ads based on a single image.
The assistant prepares the title, image and destination link and requests approval before creation. This is practical for agencies that produce many simple variations and need a consistent review. A workflow can also collect weekly results and send them to a team. The Pinterest page doesn't describe carousel or video creation, so check your formats first. Compared with Porter Metrics, the starting price is higher, but more platforms can be automated.
* **Image Pin ads:** prepares title, description and link.
* **Performance fields:** reports saves, Pin clicks and conversions.
* **Scheduled workflows:** repeats Pinterest reviews automatically.
+ **Approval for write actions:** reduces the risk of accidental publication.
+ **Unlimited ad accounts:** suitable for agencies.
+ **Links to other systems:** uses files from Drive or data from Sheets.
- **Restricted formats:** not suitable for a video-focused strategy.
- **High cost for one platform:** Pro is $79 a month.
overall: Markifact is appropriate for agencies with several channels and recurring processes. A company that only uses Pinterest will find better value elsewhere.
:::

## Tools that work with existing Pins and campaigns

::: tool opusg
best: Seasonal planning with Pinterest trend data
Opus Growth is an AI connection for ten ad platforms and several website and analytics tools. For Pinterest, it combines trend information, keyword research, campaign management and longer reports.
You can check when interest in a topic begins and use this information to schedule a campaign. Existing Pins can then be promoted with suitable keywords and negative terms. New Pins must first be published on Pinterest. Opus Growth can request reports for about two and a half years, much more than the usual 90 days. This makes it particularly useful for comparing the same season across years.
* **Trend research:** shows demand for selected topics over time.
* **Keyword proposals:** supports broad, phrase and exact match.
* **Extended reports:** retrieves results from earlier seasons.
+ **Useful for planning:** connects trends directly with campaign setup.
+ **Long comparison period:** reduces the need for manual exports.
+ **Unlimited teammates:** marketing and content teams can share access.
- **No Pin creation:** content has to be uploaded separately.
- **No permanent free plan:** a subscription is required after seven days.
overall: Opus Growth is the best choice for established accounts with seasonal products. If you still need to publish the Pins, consider Porter Metrics.
:::

::: tool composio
best: Technical users who want to promote many existing Pins
Composio is a connection platform for more than 2,000 apps. Developers and AI users can combine Pinterest Ads with other business systems through individual, documented actions.
One Pinterest action can create up to 30 ads from existing Pins. Others provide previews or set up experiments. This is efficient when your team has already selected the content and campaign settings. Composio doesn't evaluate the Pins or recommend a strategy, so you may need another source for performance analysis. The free plan includes 10,000 calls a month and up to three members, while the paid Standard plan is still marked as coming soon.
* **Batch ad creation:** promotes up to 30 Pins in one action.
* **Experiments:** sets up controlled Pinterest tests.
* **App connections:** transfers data from other business tools.
+ **High free allowance:** enough for extensive evaluation.
+ **Flexible automation:** technical teams can build their own process.
+ **Previews available:** ads can be checked before publication.
- **No marketing guidance:** targeting and creative decisions are up to you.
- **Limited controls on Free:** the policy firewall isn't included.
overall: Composio is suitable for technical teams with a clear process. Marketers who want recommendations should choose Opus Growth.
:::

::: tool adkit
best: Testing new audiences with successful Pins
AdKit manages campaigns on nine ad platforms through a web app and AI assistants. Its Pinterest support is in beta and must be activated with Advanced Platform Access in the project settings.
You can copy a campaign or ad group, change its audience or budget and save the new version as a draft. Ads can use Pins that are already being advertised. New Pins can't yet be created. This is useful for expanding a successful campaign to another country or age group, but less suitable for an advertiser who has only just started with Pinterest.
* **Campaign copies:** transfers an existing structure to a new test.
* **Draft review:** lets colleagues inspect changes in the web app.
* **Budget updates:** adjusts active campaigns after review.
+ **Controlled expansion:** successful ads can be reused systematically.
+ **Unlimited members:** designers and managers can join.
+ **Documented limitations:** missing Pinterest functions are listed clearly.
- **Beta support:** functions may change.
- **No new Pins:** creative publishing happens elsewhere.
overall: AdKit is a reasonable option for teams that already use it on other channels. For a new Pinterest account, Porter Metrics provides a more complete start.
:::

::: tool paidsync
best: Budget and bid adjustments on active campaigns
PaidSync provides AI access to 14 ad platforms and several Google marketing services. Its Pinterest functions focus on campaigns that already exist.
The assistant can pause or activate campaigns, change budgets and adjust ad group bids. A preview shows important changes before confirmation. PaidSync states that it doesn't create Pinterest campaigns, publish Pins or manage catalogs. It's therefore suited to a team in which a designer or media buyer builds the campaigns and another person monitors costs. The free plan includes 30 tasks per month, shared by all connected platforms.
* **Status changes:** pauses and activates campaigns.
* **Budget control:** adjusts spending from the chat.
* **Bid updates:** changes values at the ad group level.
+ **Clear scope:** the documented limits prevent wrong expectations.
+ **Low-cost paid plan:** Plus starts at $25 for 150 tasks.
+ **Analytics included:** campaign data can be checked against website visits.
- **No campaign creation:** the initial setup requires Ads Manager.
- **No content or catalog tools:** store advertisers need another solution.
overall: PaidSync is practical for maintaining Pinterest alongside other channels. It isn't enough if you want to launch new Pins through ChatGPT.
:::

::: tool synter
best: Inexpensive access to reports and paused campaign structures
Synter supports more than 30 ad networks and offers both an open source server and a hosted version. The free server can read Pinterest results, while paid plans add campaign and budget management.
For Pinterest, Synter can create a paused campaign and ad group. We didn't find documentation for creating the Pin or the final ad, so you should expect to complete this step in Ads Manager. The connection remains useful for monitoring outbound clicks and conversions across several channels. Pipeboard offers a more complete Pinterest process, but Synter has a lower monthly entry price.
* **Outbound click reports:** measures visits instead of all Pin interactions.
* **Campaign framework:** sets up campaign and ad group settings.
* **Multi-channel reporting:** includes social, search and programmatic networks.
+ **Free analysis:** technical users can run the open source version.
+ **Low paid price:** Solo costs $20 a month.
+ **Paused setup:** you can finish and check the campaign manually.
- **Incomplete ad creation:** Pins and ads aren't covered in the documentation.
- **Technical installation for the free version:** command-line knowledge is needed.
overall: Synter is a good secondary connection for advertisers on many channels. It's not the first choice for Pinterest campaign creation.
:::

## Tools for Pinterest reporting

::: tool windsor
best: Comparing Pinterest results with store or analytics data
Windsor.ai supplies marketing teams with data from over 350 sources. It provides 199 Pinterest fields to AI assistants, spreadsheets, databases and reporting tools.
You can combine Pinterest with Shopify or Google Analytics and compare reported conversions with completed orders. This is useful because a 30-day attribution window may assign more sales to Pinterest than your analytics tool. Windsor.ai can also pause campaigns and change budgets, but it doesn't build new ones. The free plan supports one source and 30 days of history, so a comparison across sources normally requires the Basic plan.
* **Data blending:** joins ads, analytics and store information.
* **Scheduled exports:** updates tables and dashboards automatically.
* **Simple edits:** changes campaign status and budgets.
+ **Affordable entry:** Basic starts at $19 a month, billed yearly.
+ **Many destinations:** data can also be used outside ChatGPT or Claude.
+ **Unlimited users on Basic:** reports are easy to share.
- **No Pinterest campaign setup:** another tool is needed for launches.
- **Analysis depends on your prompt:** the connector doesn't provide a fixed audit.
overall: Windsor.ai is a good choice for checking the business value of Pinterest. If you need saves, earned reach and device paths in detail, compare Two Minute Reports.
:::

::: tool twominutereports
best: Detailed analysis of saves, earned results and devices
Two Minute Reports is a reporting platform for marketing teams and agencies. It connects Pinterest data with ChatGPT, Claude, Google Sheets and Looker Studio.
More than 500 Pinterest fields are available. They separate paid from earned results, show video completion and include conversion paths between devices. This can show, for example, that a user saw an ad on mobile and bought on desktop. Such detail is valuable when last-click reports underestimate Pinterest. The product doesn't edit campaigns, and its lowest plan includes three accounts per connector.
* **Earned metrics:** measures activity after users save an ad.
* **Cross-device conversions:** compares discovery and purchase devices.
* **Video analysis:** shows how much of a video people watch.
+ **Extensive Pinterest data:** more fields than the other reporting tools here.
+ **Unlimited seats:** agencies can involve the whole team.
+ **All features in each plan:** price depends on the number of accounts.
- **Relatively expensive:** plans start at $81 a month with yearly billing.
- **Read-only:** recommendations have to be implemented separately.
overall: Two Minute Reports is recommended for advertisers who need to explain Pinterest's contribution in detail. Smaller accounts can begin with Porter's free plan.
:::

::: tool swydo
best: Agencies that report Pinterest results to clients
Swydo is a client reporting platform with more than 41 integrations. Its Connect product makes marketing data available in Claude and ChatGPT, while Pro adds reports and dashboards.
Agencies can use the same Pinterest prompts for each client and summarize saves, checkouts and earned reach in a consistent format. The assistant can then prepare a short explanation for the monthly report. Connect starts at $26 a month and Pro at $62, both with yearly billing. Pro includes ten data sources. Swydo doesn't manage campaigns, so it should be combined with Ads Manager or a tool such as Pipeboard.
* **Client reports:** combines Pinterest with other marketing channels.
* **AI access:** answers questions about connected client accounts.
* **Scheduled delivery:** sends finished reports automatically on Pro.
+ **Made for agencies:** supports repeatable reporting processes.
+ **Separate product for AI use:** you don't have to buy the full reporting suite.
+ **Trial without a card:** you can check the Pinterest fields for 14 days.
- **No campaign changes:** the tool is for reporting only.
- **Limited benefit for one brand:** many functions are designed for client work.
overall: Swydo is a good option if you prepare regular reports for several clients. Individual companies will be better served by Porter Metrics or Windsor.ai.
:::

## Which Pinterest tool should you choose?

- **Create Pins and measure results:** Porter Metrics.
- **Promote a product catalog:** Pipeboard.
- **Produce images for a small product range:** Punchy Mango.
- **Plan seasonal campaigns with existing Pins:** Opus Growth.
- **Create many ads from published Pins:** Composio.
- **Copy campaigns with a review step:** AdKit.
- **Manage existing budgets:** PaidSync.
- **Compare Pinterest with orders:** Windsor.ai.
- **Report detailed Pinterest performance:** Two Minute Reports, or Swydo for client reports.

Connect one account with read access and run the connection check first. If the figures match, analyze a full season or at least several weeks before you change budgets. For a broader comparison, see our guide to [AI tools for paid social](/blog/best-ai-paid-social-tools).

## FAQ

### Can ChatGPT access Pinterest Ads directly?

Not without a connection. You need a plugin or MCP server from a tool that supports Pinterest. Pinterest's own MCP server is currently available only to selected partners and approved applicants.

### Can Claude create Pinterest Pins?

Yes, if the connected tool supports publishing and your login has rights for the profile. Porter Metrics and Pipeboard are two options. Review the Pin before approval, because it may be public immediately.

### Which Pinterest permission do I need for reporting?

Analyst is sufficient for ad reports. Campaigns is needed to edit campaigns, and Audience is needed to create audiences. Avoid Admin unless the task requires full access.

### Why does Pinterest show more sales than Google Analytics?

The platforms use different attribution rules. Pinterest can count conversions after a click or view, while Google Analytics often credits another later channel. Compare the same dates and conversion events, and use both reports to assess trends.

### How much history can I analyze?

Standard reports for tools usually cover 90 days. Opus Growth can request longer reports, and the limit in other products depends on the connection and plan. Regular exports are useful if seasonal comparisons are important to you.
