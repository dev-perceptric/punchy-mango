---
title: How to set up Apple Search Ads with AI
keyword: set up apple search ads with ai
kind: How to
live: 2027-01-22T23:55:00Z
desc: Set up Apple Search Ads with AI: calculate your maximum bid, organize keywords, launch paused campaigns and review search terms, plus 12 tools.
---
Apple Search Ads place your app at the top of relevant App Store searches. The platform is now officially called Apple Ads, although the previous name is still widely used.

The ad is based on your App Store page, so you spend little time on design. The important decisions concern keywords, bids, campaign structure and the quality of the page. AI can support all four tasks if you provide accurate figures and verify its suggestions.

This guide explains how to calculate a bid, prepare keywords, create paused campaigns and optimize them every week. It also compares 12 tools, based on their websites, documentation and pricing as of December 2026.

## What you need

- **A published app:** it must be available in the App Store and eligible for Apple Ads.
- **An Apple Ads account:** you use it for campaigns, billing and access rights.
- **Your revenue per customer:** calculate the amount after Apple's commission.
- **Conversion data:** you need the share of store visitors who download and the share of downloads that lead to payment.
- **An AI assistant:** a general chat can prepare keywords and text. For direct changes, you need a compatible Apple Ads tool.

### Example used in this guide

The example is an app that helps parents track their baby's naps. It's free to download and offers an annual subscription for $29.99. About $25 remains after Apple's commission. One in ten downloads leads to a subscription, and half of the people who tap the ad download the app. The first monthly budget is $600, or about $20 a day.

Replace these assumptions with your own App Store and subscription data.

## Step 1: Calculate the value of a download and a tap

A general bid recommendation doesn't consider your revenue. Calculate the limit in two steps:

1. **Value per download:** $25 × 10% = **$2.50**
2. **Value per tap:** $2.50 × 50% = **$1.25**

At $1.25 per tap, first-year revenue covers the advertising cost without leaving a profit. Apple calls your bid limit the maximum cost per tap, or **max CPT**. The actual price is usually lower but can approach this limit.

If only 5% of downloads lead to a subscription, the value per tap falls to about $0.63. A starting bid of **$0.80** is therefore a compromise that you should check after the first results. Choose a lower bid if you want to avoid losses in the weaker scenario.

::: prompt Calculate an Apple Ads bid
My app: [short description]
Price: [subscription or purchase]
Revenue after Apple's commission: [amount]
Share of downloads that lead to payment: [x]%
Share of ad taps that lead to a download: [y]%

Calculate the first-year value of a download and a tap. Show each step.
Repeat the calculation with half the payment rate.
Suggest a cautious starting bid. Explain which assumption has the greatest effect.
:::

If data isn't available yet, use a cautious estimate and mark it as an assumption. Replace it when you've collected enough downloads and purchases.

## Step 2: Improve the App Store page

Apple creates a search ad from the app name, icon, subtitle and screenshots. The first images must therefore explain the benefit without additional text.

::: prompt Review an App Store page
App name: [name]
Subtitle: [text]
First three screenshots: [attach or describe]
Search term: [keyword]

Assess the page from the perspective of someone who enters this search:
1. What does the app appear to do?
2. Which important information is missing?
3. Suggest 5 subtitles with up to 30 characters.
4. Suggest a caption of up to 6 words for each screenshot.

Focus on the user's benefit. Use only confirmed product features.
:::

For the example, "Know when the next nap is due" is more specific than "Smart insights". It has 29 characters and describes a clear result.

**Custom product pages** let you adapt screenshots and text to individual topics. You create them in App Store Connect and can use them for ads. For instance, a page about twins could match the search "twin baby tracker". Begin with the standard page and add a custom version when a keyword group has enough traffic.

## Step 3: Choose a campaign structure

You can manage keywords yourself or let Apple automate more of the process.

### Option A: Maximize Conversions

With Maximize Conversions, you define a target cost per install. Apple uses automated bidding and Search Match to find suitable searches. This option is useful for a small account with little management time.

Apple recommends a daily budget that allows at least five conversions. With a target of $2.50, that equals $12.50 a day. Let the campaign run for at least two weeks before you evaluate it. Costs on individual days can be above or below the target.

The system optimizes for downloads. It doesn't automatically know which users later pay for a subscription.

### Option B: Four manual campaign types

If you want to compare keyword groups in detail, use Apple's recommended structure:

| Campaign | Content | Match type | Search Match |
|---|---|---|---|
| Brand | Your app and company name | Exact | Off |
| Category | Function and category terms | Exact | Off |
| Competitor | Names of similar apps | Exact | Off |
| Discovery | New related searches | Broad or no keyword | Separate ad group with Search Match on |

The Discovery campaign needs two ad groups:

- one with broad match keywords and Search Match turned off
- one without keywords and with Search Match turned on

Add all exact match keywords from the other campaigns as negative keywords in Discovery. This prevents duplicate targeting and helps identify new terms.

With a $20 daily budget, four campaigns can spread the data too thinly. Start with this allocation:

| Campaign | Daily budget | Starting bid |
|---|---|---|
| Brand | $2 | $0.80 |
| Category | $12 | $0.80, up to $1.10 for highly relevant terms |
| Discovery | $6 | $0.60 |

Add a Competitor campaign later. Limit the first test to one country so budget, language and App Store page remain comparable.

## Step 4: Prepare the keywords

App Store searches are often short. Ask AI for terms with one to four words and sort them by purpose.

::: prompt Create Apple Ads keyword lists
App Store text: [paste it]
Similar apps: [names]

Create these lists:
- brand: up to 5 terms
- category: up to 25 terms
- competitor: up to 10 terms

Use one to four words per term and include common spelling variants. For category terms, rate the match with my app as high, medium or low.
Then create the Discovery lists: the same terms as broad match and all exact terms as exact negatives.
Suggest negative keywords for unsuitable functions, such as white noise, sleep music or baby monitor.

Don't invent popularity data. Mark terms that require verification.
:::

Check the results in Apple Ads. The platform displays keyword suggestions and popularity, while a general AI model can't provide reliable current values. Remove terms that describe a function your app doesn't have.

For the first campaign, about 15 category keywords are enough. More terms divide the budget and make the results harder to evaluate.

## Step 5: Create the campaigns and keep them paused

In Apple Ads, the setup follows this order:

1. Select your app.
2. Choose **Search Results** as the placement.
3. Select the country or region.
4. Enter the campaign name and daily budget.
5. Create an ad group and set the default bid.
6. Turn Search Match on or off according to the plan.
7. Add keywords, match types and negative keywords.
8. Check the audience settings and the ad.
9. Set the campaign status to paused until all details are complete.

Leave the audience broad at the beginning. Apple notes that narrow customer settings reduce the number of people who can see the ad.

There is another important billing detail. If you create a campaign before you add a payment method, it can start automatically after the card is added. An explicit pause prevents this.

A compatible AI tool can perform the setup from one structured instruction.

::: prompt Create paused Apple Ads campaigns
Create three Search Results campaigns for my app [name] in the United States. Keep every campaign paused.

Brand: $2 a day. Exact match, Search Match off. Keywords and bids: [list]

Category: $12 a day. Exact match, Search Match off. Keywords and bids: [list]

Discovery: $6 a day, two ad groups:
- "Broad": broad match keywords, Search Match off, bid $0.60
- "Search Match": no keywords, Search Match on, bid $0.60
Add all exact keywords from the other campaigns as exact negatives.

Audience: all eligible users. No end date.
Before creation, list settings you can't change and show the complete plan. Wait for my approval.
Afterward, read back the status, budget, countries, Search Match setting and number of keywords for each campaign.
:::

Check Search Match in particular. If it's active in the Brand campaign, unrelated searches can distort the results.

## Step 6: Check budget and tracking before launch

Apple treats the daily budget as an average. Spend can be higher on days with more opportunities, but the monthly limit is the daily budget multiplied by 30.4. A total of $20 a day can therefore reach **$608 a month**.

Apple reports downloads. To evaluate subscriptions, connect a subscription platform or an attribution service that assigns revenue to campaigns or keywords. Adapty and RevenueCat are common options for subscription data.

Before activation, confirm that:

- all campaigns use the correct app and country
- budgets and bids match the calculation
- Search Match is active only in the intended Discovery ad group
- negative keywords are complete
- the App Store page is available in the campaign language
- subscription data can be compared with Apple Ads

Then activate the campaigns in Apple Ads or give the connected tool explicit approval.

## Step 7: Optimize once a week

Avoid major changes in the first week unless there is a clear error. Afterward, use the search terms report.

::: prompt Review Apple Ads search terms
Analyze this Apple Ads report from the last 7 days: [attach it]
My maximum value per download is $2.50. My bid limit is $1.25.

Create four groups:
1. successful Discovery terms to add as exact keywords
2. terms with spend and taps but no downloads
3. relevant keywords with few impressions
4. keywords with downloads but no subscriptions, if subscription data is available

Suggest one action for each term and show the supporting figures. Mark small samples. Don't make changes.
:::

Use this routine:

1. **Transfer successful terms:** add good searches to Category as exact match and exclude them from Discovery.
2. **Exclude unsuitable searches:** for example, "white noise" with 14 taps and no download would be a candidate for a negative keyword.
3. **Check reach:** if a relevant term has few impressions, raise the bid by $0.10 to $0.15, provided it stays within your limit.
4. **Compare revenue:** a keyword with six downloads and several subscriptions can be more valuable than one with many inexpensive downloads.

Pause a campaign instead of removing it, because a removed campaign can't be restored in Apple Ads.

## Troubleshooting Apple Ads campaigns

- **Campaign has no impressions:** check status, payment method, eligibility and countries. Then review the bid and keyword popularity.
- **Many taps but few downloads:** compare the search intent with the first screenshots. A custom product page may improve relevance.
- **Downloads are too expensive:** reduce bids for weak terms and exclude unsuitable searches. Don't change all keywords at once.
- **Discovery repeats known terms:** complete the list of exact negatives.
- **Brand results look unusually weak:** check whether Search Match is active.
- **There are downloads but no revenue:** verify subscription tracking and examine what users do after installation.

## Check API compatibility before connecting a tool

External tools need Apple's new **Apple Ads Platform API**. The older Campaign Management API is scheduled to close on **January 26, 2027**, and tools that haven't migrated may lose access to reports and campaign functions.

Ask the provider whether both reading and writing already use the Platform API. Also check how you sign in. Some services support Sign in with Apple, while others require an API user and a key pair.

## 12 tools to set up and manage Apple Search Ads

::: names
:::

| Tool | Best for | Starting price | Apple Ads functions |
|---|---|---|---|
| Apple Ads | First campaigns | No fee, you pay for ads | Complete setup |
| Opus Growth | Setup without an API key | $49 a month | Campaigns, keywords and reports |
| Hermoso | Long keyword lists | Free, then $29 a month | 44 functions, including bulk edits |
| Sprites | Editable approval cards | $29 to $99 a month | Bids, budgets and keywords |
| Punchy Mango | One simple campaign | Free, then $29 a month | New search campaigns |
| Synter | Planning across channels | $20 a month for changes | Confirm availability first |
| Adapty | Subscription-based optimization | Free up to $5,000 in monthly app revenue | Campaigns, revenue and rules |
| AdPilot | RevenueCat users | Free, then $29 a month | Analysis and changes |
| Apple Ads MCP by AI Shopping Feeds | Developers | Free and open source | 89 tools |
| Apple Ads MCP by zelentsov-dev | Cautious technical users | Free and open source | Research and approved changes |
| Porter Metrics | Regular reports | Free for 3 accounts | Reports and selected changes |
| Markifact | Cross-platform analysis | $79 a month | Reports only |

## Official platform

::: tool appleads
best: Your first campaign and automated bidding
Apple Ads is the official platform for App Store advertising. It supports search results and other placements such as the Search tab, Today tab and product pages. It's suitable for independent developers and larger app companies.
All settings in this guide can be entered directly, including Search Match, keywords, negatives and custom product pages. Maximize Conversions reduces the work if you mainly want downloads at a defined target cost. Apple also provides keyword suggestions, popularity values and optimization recommendations. New accounts may be eligible for a $100 credit. Subscription revenue requires additional measurement.
* **Search campaigns:** match ads with App Store queries.
* **Maximize Conversions:** adjusts bids and searches to a target cost.
* **Keyword suggestions:** show relevant terms and their popularity.
* **Custom product pages:** adapt the advertised content.
+ **Complete range of functions:** settings aren't limited by an external API tool.
+ **No software cost:** suitable for small budgets.
+ **Direct data:** current status and changes appear in one place.
- **Manual keyword transfers:** repeated work increases with more campaigns.
- **No complete subscription analysis:** the standard result is a download.
overall: Apple Ads is the best starting point for nearly every app. Additional software becomes useful for frequent keyword work or revenue analysis.
:::

## Tools for creating campaigns

::: tool opusg
best: Creating campaigns with Sign in with Apple
Opus Growth combines advertising, SEO and analytics functions in an AI assistant. It supports ten ad platforms and works with ChatGPT, Claude and other clients. Small app teams and agencies can use it for several marketing channels.
For Apple, it uses the Platform API and supports Sign in with Apple, so you don't need to create a certificate. It can create campaigns, ad groups, keywords, negatives and bids and retrieve Apple's keyword recommendations. Each new level starts paused. This covers the manual structure in this guide. Growth costs $49 a month after a seven-day trial.
* **Complete campaign setup:** includes Discovery and negative keywords.
* **Keyword recommendations:** use data from Apple.
* **Impression share:** shows visibility for important searches.
* **Custom product pages:** can be connected with ads.
+ **Simple sign-in:** no manual API key is necessary.
+ **Migration completed:** the provider states that it uses the new API.
+ **Suitable for beginners:** setup can be directed in normal language.
- **Relatively expensive for one app:** consider the fee in a $600 budget.
- **Short trial:** optimization results take longer than seven days.
overall: Opus Growth is the best option for users who want a complete setup without technical configuration. Developers can use a free open source server instead.
:::

::: tool hermoso
best: Adding numerous keywords and negatives
Hermoso is an AI marketing platform for creative production, social media, email and advertising. It connects 16 ad platforms and can be used in ChatGPT, Claude and other assistants.
Its Apple connection includes 44 functions for campaigns, bulk keywords, negatives, search popularity and rejection details. You can prepare the lists from Step 4 and transfer them together. An API key is required, and the documentation explains the setup. Campaign management doesn't use credits, which are mainly consumed by creative generation. The free plan is suitable for a test, while Starter costs $29 a month.
* **Bulk keyword management:** adds several terms and match types.
* **Popularity check:** evaluates suggestions before use.
* **Suggested targets:** provide starting values based on Apple data.
+ **Extensive Apple support:** covers setup and optimization.
+ **Free entry:** no card is required.
+ **Creative tools included:** useful for app videos and other channels.
- **Technical connection:** you have to create and store a key.
- **Broad product:** many functions aren't relevant to Apple Ads.
overall: Hermoso offers good value for app teams that also produce marketing content. For the easiest login, choose Opus Growth.
:::

::: tool sprites
best: Reviewing and editing bids before approval
Sprites is an AI advertising platform with separate agents for research, creative production and campaign management. It's designed for startups, app companies and marketing teams and connects with ChatGPT and Claude.
Its Apple connection covers search terms, budgets, bids, keywords and negatives. A proposed change appears on a card with the old and new value. You can correct the number before approval, which is practical for small bid adjustments. Sprites also supports the creation of the necessary key pair. Build costs $29 to $99 a month depending on the business, so confirm the final price and Apple support during registration.
* **Editable approvals:** change values without another prompt.
* **Search term review:** identifies terms for expansion or exclusion.
* **Guided key setup:** generates the required technical file.
+ **Clear before-and-after view:** helps prevent incorrect amounts.
+ **Optimization functions:** suitable after the initial launch.
+ **Low trial price:** $1 for seven days.
- **Individual plan price:** costs aren't clear from the start.
- **Less information about setup:** new campaign functions should be verified.
overall: Sprites is a good choice for teams that want precise control over ongoing changes. For the initial structure, Opus Growth is better documented.
:::

::: tool mango
best: A simple search campaign alongside other channels
Punchy Mango is an advertising agent with connections to ten platforms, including Apple Ads. It runs in ChatGPT, Claude and Cursor (now Grok Build) and is designed for small teams without a dedicated media buyer.
For Apple, it can create a new App Store search campaign with one app, selected keywords and one bid. This is sufficient for a basic Category campaign. It can't create the Discovery structure described here because negative keywords aren't supported. Different starting bids per keyword and search term reports are also unavailable. You approve the proposed campaign, which remains paused until you activate it.
* **Basic campaign setup:** uses one keyword list and bid.
* **Account overview:** compares campaign results across platforms.
* **Spending protection:** applies a daily limit to each account.
+ **Few setup decisions:** suitable for an initial category test.
+ **Free plan:** covers one ad account and 15 monthly tasks.
+ **Visible approval:** no campaign is created without confirmation.
- **No Discovery management:** important weekly tasks remain manual.
- **Limited bid structure:** all starting keywords receive the same value.
overall: Punchy Mango is suitable for a basic Apple campaign if you already use it elsewhere. Choose Opus Growth or Hermoso for the complete structure.
:::

::: tool synter
best: Preparing an Apple campaign plan with other channels
Synter is an AI media buying platform for marketers and developers. It connects a broad range of advertising channels with assistants such as Claude and is particularly useful for coordinated B2B and performance campaigns.
It can prepare keyword groups, a Discovery structure and screenshot requirements for Apple. However, its published information on live access is inconsistent: one page lists reporting and write actions, while a prompt guide describes Apple as planned. The integration page also names the old Campaign Management API. Ask for written confirmation before you pay. Reading supported platforms is free, and write access starts at $20 a month.
* **Campaign planning:** develops keyword and test structures.
* **Channel comparison:** combines data from supported platforms.
* **Approval workflow:** keeps proposed campaigns paused.
+ **Low monthly price:** useful if several channels are supported.
+ **Extensive planning guides:** prepare a manual Apple setup.
+ **Free data access:** lets you check the connection first.
- **Unclear Apple availability:** company pages contain different statements.
- **API migration must be confirmed:** this is essential after January 26.
overall: Synter can help with planning, but it's not the first choice for direct Apple management. Opus Growth provides clearer information on compatibility.
:::

## Tools that include subscription revenue

::: tool adapty
best: Changing bids according to subscription revenue
Adapty is a platform for in-app subscriptions, paywalls and revenue analysis. Its Ads Manager connects Apple Ads campaigns with trials, subscriptions and income. The product is intended for mobile app companies.
This closes the measurement gap described in Step 6. You can compare keyword costs with revenue and create rules, for example to reduce a bid after $25 of spend without a subscription. The app has to use Adapty's subscription infrastructure, which requires development work. It's free while monthly app revenue is below $5,000. After that, the fee is 1% of tracked revenue.
* **Keyword revenue:** connects advertising with subscription events.
* **Automation rules:** adjust bids according to costs and results.
* **Lifetime value forecasts:** estimate later customer revenue.
+ **Meaningful optimization target:** paying users matter more than downloads.
+ **Free for small apps:** no initial platform fee.
+ **Ads and subscriptions together:** fewer data exports are needed.
- **Integration into the app:** a developer must implement the SDK.
- **Revenue-based price:** the fee increases with success.
overall: Adapty is an excellent option for new subscription apps or a planned platform change. Existing RevenueCat users should compare AdPilot first.
:::

::: tool adpilot
best: Analyzing Apple Ads together with RevenueCat
AdPilot is a specialized MCP service for Apple Ads. It connects campaign data with RevenueCat and makes it available in ChatGPT, Claude and other assistants. It's aimed at independent developers and small app teams.
You can ask which searches cause waste, why a campaign has low delivery or how revenue changed after an adjustment. The free plan provides read-only access for one app and 30 days of history. Write access is part of Solo at $29 a month. Changes are executed immediately within your limits, without a separate approval, so define the maximum bid and budget before you connect it.
* **Revenue comparison:** combines Apple spend with RevenueCat income.
* **Delivery diagnosis:** examines bids, budgets and Search Match.
* **Change evaluation:** compares results before and after an action.
* **Action history:** records edits and supports many reversals.
+ **Clear specialization:** functions match typical Apple Ads tasks.
+ **Useful free plan:** allows analysis without write access.
+ **Defined operating limits:** restrict budgets, bids and countries.
- **Direct execution:** an unclear request can create an unwanted change.
- **RevenueCat required for full value:** other subscription systems need checking.
overall: AdPilot is the best match for small apps that already use RevenueCat. Teams without a subscription platform should consider Adapty.
:::

## Free tools for technical users

::: tool aisfapple
best: Developers who want extensive control over Apple Ads
Apple Ads MCP by AI Shopping Feeds is an open source server for the new Platform API. It provides 89 tools for campaigns, keywords, reports, custom product pages and Apple Maps ads. It's designed for technically experienced users.
The complete setup in this guide can be executed after a dry run. New campaigns are paused, and budget or bid increases above 20% require an additional confirmation. The server runs locally in Claude Desktop, Claude Code, Cursor (now Grok Build) and other compatible clients. It doesn't work directly in ChatGPT or on the Claude website, because the server has no public sign-in process.
* **Broad API access:** covers almost every Platform API function.
* **Dry run:** displays changes without executing them.
* **Read-only mode:** hides functions that can edit the account.
+ **Free software:** no subscription or usage limit from the provider.
+ **Current Apple connection:** built for the Platform API.
+ **Local credentials:** the key remains on your computer.
- **Technical installation:** requires configuration files and an API user.
- **Community support:** there is no guaranteed service.
overall: This server is the most extensive free choice for developers. Users without technical experience should select Opus Growth.
:::

::: tool zelentsov
best: Technical users who require strict confirmation
Apple Ads MCP by zelentsov-dev is an open source server for local AI clients such as Codex and Claude Code. It focuses on research, account analysis and controlled changes and uses Apple's Platform API.
By default, it can only read data. If you enable write access, every action needs a preview and a confirmation receipt that can be used once and expires after a short time. This is suitable for reviewing keyword opportunities before you allow changes. Installation is available through Homebrew. You still need your own Apple Ads credentials and basic command-line knowledge.
* **Read-only default:** prevents unintended edits after installation.
* **Single-use receipts:** connect an approval with one specific change.
* **Keyword research:** separates Apple data from AI assumptions.
+ **High level of control:** outdated approvals can't be reused.
+ **Free and local:** credentials aren't sent to a hosted provider.
+ **No background optimization:** changes happen only after a request.
- **Slow for bulk work:** confirmations require additional steps.
- **Small project:** long-term maintenance depends mainly on one developer.
overall: This server is suitable for technical users who value control over speed. For large keyword lists, the server from AI Shopping Feeds is more practical.
:::

## Tools for reports and comparisons

::: tool porter
best: Free weekly reports on search terms and downloads
Porter Metrics is a marketing reporting tool with connections to AI assistants, Google Sheets and other destinations. It provides more than 120 Apple Ads fields and is suitable for marketers and small agencies.
You can request a weekly list of search terms with cost and downloads and add keywords or campaign negatives. Porter can also create a paused campaign and change budgets or default bids. It can't edit individual keyword bids or custom product pages. The company's current reference still names the old Campaign Management API and acknowledges the shutdown date, so confirm the migration before use.
* **Search term reporting:** supports the routine in Step 7.
* **Cross-channel comparison:** combines Apple with other ad data.
* **Selected write actions:** cover campaigns, budgets and negatives.
+ **Permanent free plan:** three accounts and 30 days of history.
+ **Flexible reporting:** results can be used outside the chat.
+ **Simple connection to Claude:** available as a plugin.
- **API status needs checking:** the previous connection closes in January.
- **No individual keyword bids:** a key optimization function is missing.
overall: Porter is useful for free reports if the API migration is complete. For active bid management, choose Hermoso or an open source server.
:::

::: tool markifact
best: Comparing Apple downloads with Meta and TikTok results
Markifact is an AI platform for marketing reports, automation and campaign work. It connects more than 50 services and is intended for agencies and teams with several channels.
For Apple Ads, it currently provides reports on campaigns, ad groups and keywords, but no write functions. You can compare cost per download with Meta or TikTok and include the result in a scheduled report. The provider states that the Apple connection already accounts for the API change. At $79 a month for one user and 3,000 credits, it isn't economical for a single Apple campaign.
* **Cross-platform reports:** compare spend and results.
* **Scheduled workflows:** send summaries to Slack or email.
* **No separate Apple key:** simplifies the connection.
+ **Useful for channel decisions:** places Apple results in context.
+ **Changes on other platforms:** supports broader campaign processes.
+ **Automation:** reduces repeated exports.
- **Read-only for Apple:** the setup has to happen elsewhere.
- **High price for one channel:** designed for larger marketing processes.
overall: Markifact is suitable when Apple Ads is part of a larger advertising program. Porter is less expensive for simple reports.
:::

## Which tool should you choose?

- **You're new to Apple Ads and have little time:** use Maximize Conversions in Apple Ads.
- **You want the manual structure without an API key:** choose Opus Growth.
- **You need bulk keyword changes:** choose Hermoso.
- **You use RevenueCat:** test AdPilot's free plan.
- **You're still selecting a subscription platform:** consider Adapty.
- **You're a developer:** use the AI Shopping Feeds server for broad functionality or the zelentsov-dev server for strict confirmations.
- **You need one basic campaign in addition to other channels:** Punchy Mango is sufficient.

For a more detailed comparison of connections, see [the best Apple Search Ads MCP servers](/blog/best-apple-search-ads-mcp-servers).

## FAQ


### How much budget do I need for Apple Search Ads?

There is no fixed minimum for a basic campaign. For Maximize Conversions, Apple recommends enough daily budget for at least five downloads. Multiply your target cost per download by five to calculate this amount.

### Can AI choose Apple Search Ads keywords?

AI can suggest and group keywords, but a general assistant doesn't know their current popularity. Verify the list with Apple's suggestions or a connected tool. After launch, search term data is a better basis for decisions.

### Should I use Search Match?

Use it to find additional searches, preferably in a separate Discovery ad group. Turn it off in Brand, Category and Competitor campaigns if you want to control the exact terms. Add known keywords as negatives in Discovery.

### Does Apple Ads show subscription revenue?

Its standard campaign results focus on downloads. Connect a subscription or attribution platform to compare ad spend with purchases and renewals. This is especially important if low-cost downloads rarely lead to payment.
