---
title: How to set up Amazon Ads with AI
keyword: set up amazon ads with ai
kind: How to
live: 2027-01-21T21:58:00Z
desc: Set up Amazon Sponsored Products with AI: check the listing, calculate your maximum bid, create two campaigns and review search terms, plus 12 tools.
---
Amazon Sponsored Products ads use your existing product listing. You choose the product, targeting, bids and budget, and Amazon shows the listing in search results or on product pages.

This makes setup relatively quick, but it also means that a weak listing or an incorrect bid can cost money from the first day. AI is most useful for checking the listing, calculating profitable bids, preparing keywords and analyzing the results.

This guide explains how to create an automatic and a manual campaign for one product. It includes prompts, a sample calculation, a weekly optimization process and 12 suitable tools. The product information is based on company websites, documentation and pricing as of December 2026.

## What you need

- **A professional seller account:** it's required for Sponsored Products as a third-party seller.
- **An eligible product:** the item must be in stock and belong to a permitted category.
- **The Featured Offer:** your offer should be able to appear in the box with the Buy Now button. Otherwise your ad may not run.
- **Your profit per sale:** calculate it after product cost, Amazon fees, shipping and returns, but before advertising.
- **Your conversion rate:** Seller Central shows the share of visitors who buy.
- **An AI assistant:** a general chat is enough for planning. You need a connected tool only if it should read your account or create campaigns.

You don't have to install a tracking tag, because Amazon records sales on its own site.

### Example used in this guide

The calculations use a magnetic spice rack for refrigerators with a selling price of $29.99. After all costs except advertising, $9 remains per sale. The product has 23 reviews and an average rating of 4.3 stars. The test runs for 21 days with a budget of about $315.

Replace these example numbers with your own before you set a bid.

## Step 1: Check the product listing

Before you advertise, compare the page with these recommendations from Amazon:

- at least five reviews and an average rating of 3.5 stars or higher
- a clear title with about 60 characters
- at least four images with a minimum size of 1,000 pixels for the zoom function
- at least three bullet points

Then ask an AI assistant to assess the listing from the customer's point of view.

::: prompt Review my Amazon listing
You're a customer looking for a magnetic spice rack for a refrigerator.
Here is my listing: [paste title, bullets, price and reviews]
Here are three competing listings: [paste them]

1. Which product would you buy, and why?
2. Which questions does my listing leave unanswered?
3. What do the negative reviews have in common?
4. Rewrite the title in about 60 characters and improve the first three bullets.

Use only facts from my listing. Mark missing information instead of guessing.
:::

For the example product, the weight capacity and compatibility with stainless steel refrigerators would be important. Not every stainless steel surface is magnetic. Clear information can improve the conversion rate and prevent returns.

Correct these points first. If the product has almost no reviews or a poor rating, delay the campaign until the offer is more convincing.

## Step 2: Calculate your maximum cost per click

Your bid should reflect profit and conversion rate. The basic formula is:

**Break-even cost per click = profit per sale before ads × conversion rate**

In the example, $9 × 10% results in **$0.90**. At this cost, ten clicks cost $9 and produce one sale on average. The advertising uses the complete profit, so the actual bid should be lower.

The second value is ACOS, or advertising cost of sales. It shows ad spend as a percentage of ad revenue:

**Break-even ACOS = profit per sale before ads ÷ selling price**

For the spice rack, $9 ÷ $29.99 equals about **30%**. An ACOS above 30% means a loss on the individual order.

| Scenario | Profit before ads | Conversion rate | Break-even cost per click |
|---|---|---|---|
| Base case | $9 | 10% | $0.90 |
| Lower conversion rate | $9 | 7% | $0.63 |
| Costs rise by $1 | $8 | 10% | $0.80 |

An initial bid of **$0.60 to $0.70** leaves some room in the base case. Amazon's suggested bid can be higher because it reflects competition for the placement and not your product margin.

::: prompt Calculate my bid limits
Selling price: $29.99
Profit after product cost, fees, shipping and returns, before ads: $9
Conversion rate: 10%

Calculate:
1. my break-even cost per click
2. my break-even ACOS
3. both values with a 7% conversion rate
4. both values if costs increase by $1

Show each calculation. Then suggest a cautious starting bid and explain it.
:::

## Step 3: Plan the campaigns and budget

Use two campaigns with different purposes. The automatic campaign discovers relevant searches, while the manual campaign targets terms you already know.

| Setting | Automatic campaign | Manual campaign |
|---|---|---|
| Purpose | Discover searches and products | Target known buying intent |
| Daily budget | $9 | $6 |
| Starting bid | $0.65 | $0.65 |
| Targeting | Selected by Amazon | 10 to 15 keywords |
| Bidding strategy | Dynamic bids, down only | Dynamic bids, down only |
| End date | None | None |

The total is $15 a day, or **$315 over 21 days**. At $0.65 per click, this buys around 480 clicks. A 10% conversion rate would produce about 48 sales and $432 in profit before ads, leaving $117 after ad spend. At 7%, about 34 sales would result in a small loss of around $10.

Amazon recommends a daily budget of at least $10 per campaign to collect data faster. The lower amounts here are possible, but they make the test slower. If you want to follow the recommendation without raising the total, start with only the automatic campaign.

### Understand automatic targeting

Amazon uses four targeting groups:

- **Close match:** searches that are closely related to the product, such as "magnetic spice rack".
- **Loose match:** broader searches, such as "kitchen organizer".
- **Substitutes:** visitors who view comparable products.
- **Complements:** visitors who view related items, such as empty spice jars.

You can check the results of each group and adjust its bid later.

## Step 4: Prepare keywords and negative keywords

A manual campaign can use broad, phrase or exact match. Broad match covers related searches, phrase match requires your words in the same order, and exact match is the most restricted.

Start with 10 to 15 terms that describe your product precisely. A small list is easier to evaluate than hundreds of vague keywords.

::: prompt Create an Amazon keyword list
Here is my product listing: [paste it]

Create two lists:
1. 15 searches by people who want exactly this product. Suggest phrase or exact match and give one reason for each.
2. 15 related searches that don't fit, such as racks that need screws, drawer inserts or spice sets that include spices.

Mark competitor brand names separately. Don't invent search volumes. Check whether a negative keyword would block one of the terms in list 1.
:::

Check the negative list manually. For example, a negative phrase match for "spice rack" would also block the useful search "magnetic spice rack". A more specific phrase such as "wall mounted spice rack" is safer if your product can't be mounted on a wall.

A general AI model doesn't know current Amazon search volumes. Verify the terms with Amazon's keyword suggestions or a research tool such as Helium 10.

## Step 5: Create the campaigns

You can enter the settings in Amazon's ad console or let a connected AI tool create them. The console process is:

1. Open campaign creation and select **Sponsored Products**.
2. Select one product.
3. Choose **Automatic targeting** and enter a bid of $0.65.
4. Enter a clear campaign name, such as "Spice rack - Auto".
5. Set a daily budget of $9 and leave the end date open.
6. Select **Dynamic bids - down only**.
7. Add negative keywords under the ad group's negative targeting settings.
8. Repeat the process with **Manual targeting** and the prepared keywords.

With "down only", Amazon can reduce a bid when a conversion appears less likely. "Up and down" can also increase it, so it's better for a later phase with reliable results.

If you use a connected tool, give it all settings in one request and ask for a review before it writes to the account.

::: prompt Create two paused Sponsored Products campaigns
Create two Sponsored Products campaigns for ASIN [your ASIN]. Keep both paused.

Campaign 1: "Spice rack - Auto"
Automatic targeting, $9 a day, bid $0.65, dynamic bids down only, no end date.

Campaign 2: "Spice rack - Manual"
Keywords: [list with match types]
$6 a day, bid $0.65, dynamic bids down only, no end date.

Negative keywords for both: [list]
Don't add placement adjustments.

First check whether the product is eligible and has the Featured Offer. Also check for conflicts between keywords and negative keywords. Show all settings in a table and wait for my approval. After creation, read the settings back from Amazon.
:::

Not every AI tool supports negative keywords. If yours doesn't, add them in the Amazon console before you activate the campaign.

## Step 6: Review the settings before launch

Check these points in Amazon's console:

- **Daily budget:** it's an average over the calendar month. Amazon can spend more on an individual day.
- **Placement adjustment:** leave it at 0% for the first test. An increase of 900% can raise a $0.65 bid to $6.50.
- **Product selection:** advertise only one product per campaign at first. Otherwise a stronger product may receive most of the budget.
- **End date:** without an end date, the campaign continues until you pause it. Set a reminder for the planned end of the test.
- **Stock:** make sure enough units are available for the expected number of sales.

Activate the campaigns only after you've compared the values with your plan.

## Step 7: Optimize the campaigns every week

Check the status at least twice in the first week. Look for rejected products, missing impressions or unexpected spend, but avoid large bid changes. Amazon recommends collecting data for two to three weeks before you evaluate performance.

Then use the **search term report**. It shows what shoppers entered before they clicked. Export the report or connect a tool that can read it.

::: prompt Analyze my search term report
Analyze this Amazon search term report: [paste or attach it]
My break-even ACOS is 30%. My current bid is $0.65.

Create a table with these groups:
1. terms with at least two sales that should be added to the manual campaign as exact match
2. terms with at least 15 clicks and no sale
3. terms with an ACOS clearly below 30%
4. product pages with clicks but no sales

Show clicks, spend, sales and ACOS for each item. Suggest an action, but don't change anything. Mark cases with too little data.
:::

Use the result for a weekly routine:

1. **Transfer successful terms:** add searches with two or more sales to the manual campaign.
2. **Exclude expensive terms:** review searches with 15 clicks and no sale. At $0.65 per click, they have already cost about $9.75, which is more than the profit from one order.
3. **Raise selected bids:** increase profitable keywords in small steps, for example by $0.10.
4. **Exclude unsuitable products:** add negative product targets if they receive clicks without sales.
5. **Check stock:** reduce ads if the product may sell out before the next delivery.

If a campaign is no longer useful, pause it. Archiving can't be reversed on Amazon.

## Troubleshooting Sponsored Products campaigns

- **The campaign has no impressions:** check eligibility, stock and the Featured Offer. If these are correct, the bid may be too low or a negative keyword may be too broad.
- **There are clicks but no sales:** compare search terms with the listing. Then check price, reviews, images and delivery time.
- **The budget is used early in the day:** identify the terms with the highest spend. Reduce unsuitable traffic before you increase the budget.
- **ACOS is above the limit:** lower the bids for terms with enough data.
- **Total profit is lower than expected:** include returns, storage costs and discounts. ACOS doesn't consider these expenses.

## 12 tools to set up and run Amazon Ads

::: names
:::

| Tool | Best for | Starting price | Role in Amazon Ads |
|---|---|---|---|
| Amazon Ads | First campaigns | No fee, you pay for ads | Complete campaign management |
| Windsor.ai | Reading reports in a chat | Free, then $19 a month | Data access |
| Kuudo | Developers | Free and open source | Amazon Ads API |
| Adspirer | Building campaigns by chat | Free, then $49 a month | Setup and search terms |
| Pipeboard | Budget rules | Free, then $29.90 a month | Campaign actions |
| Punchy Mango | Sellers with other ad channels | Free, then $29 a month | New Sponsored Products campaigns |
| Markifact | Bulk changes | $79 a month | Operations across ad types |
| WisePPC | Profit by product | $45 a month plus 1% of ad spend | Ads and Seller Central |
| Marketplace Ad Pros | Ads and inventory | $10 a week or $39 a month | Marketplace data in AI chats |
| DataDoe | Larger product ranges | $97 a month | Sales database |
| Helium 10 | Keyword research | $129 a month, ads from $359 | Research and optimization |
| Adspert | Automatic bids | €99 a month plus a share of ad sales | Bidding |

## For basic setup and reporting

::: tool amazonads
best: Creating and controlling your first campaign
Amazon Ads is the official advertising platform for Sponsored Products and other Amazon formats. It's available to sellers and brands, provides targeting and bid suggestions and doesn't charge a software fee.
For the setup described here, it includes every necessary option: automatic targeting, manual keywords, negative targets and dynamic bids. After launch, you can export the search term report. New sellers in selected markets may receive up to $1,000 in ad credits, depending on spend and eligibility. Compare bid suggestions with your own limit, because the platform doesn't include your complete product costs.
* **Automatic targeting:** matches products with searches and product pages.
* **Search term report:** provides the basis for weekly changes.
* **Budget rules:** adjust budgets for selected conditions.
+ **Full functionality:** no feature depends on an external connection.
+ **No subscription:** the available budget can be used for ads.
+ **Transparent setup:** you see every setting and its effect.
- **No complete profit calculation:** product costs must be considered separately.
- **Manual evaluation:** reports have to be opened or scheduled.
overall: Amazon's platform is the best starting point for one or two products. Add another tool when analysis or frequent changes take too much time.
:::

::: tool windsor
best: Free access to Amazon Ads data in Claude or ChatGPT
Windsor.ai connects marketing and sales data with AI assistants, spreadsheets and reporting software. It's suitable for sellers who want to ask questions about performance without exporting a file each time.
You can request search terms with many clicks and no orders or compare the two campaigns from this guide. Windsor can also change selected parts of Sponsored Products, including bids, budgets, keywords and negatives. It's less suitable for creating an entire campaign structure. The free plan includes one account and 30 days of data, while Basic costs $19 a month.
* **Search term access:** makes the most important report available in a chat.
* **Data export:** transfers results to Sheets, Excel or BI software.
* **Selected edits:** update bids, budgets and keywords.
+ **Free test option:** covers the 21-day period in this example.
+ **Flexible destinations:** the same data can support regular reports.
+ **Low effort:** no developer access is required.
- **Limited free history:** older periods aren't available.
- **No profit management:** Amazon fees and product costs aren't the focus.
overall: Windsor.ai is a good addition to Amazon's console for weekly analysis. Choose Adspirer if the assistant should also build campaigns.
:::

::: tool kuudo
best: Technical teams that want to host the connection themselves
Kuudo offers an open source MCP server for the Amazon Ads API. It's intended for developers and agencies and covers Sponsored Products, Sponsored Brands, Sponsored Display, TV ads, DSP and Amazon Marketing Cloud.
The catalog contains more than 700 operations. For the campaigns in this guide, load only the package for Sponsored Products so the AI model has fewer tools to choose from. You run the server with Docker or Python and need approved access to the Amazon Ads API. Data remains in your own environment, although the connected AI service still processes the information you send it.
* **Broad API coverage:** supports campaigns, reports and advanced ad products.
* **Package selection:** limits the functions visible to the assistant.
* **Self-hosting:** provides control over credentials and infrastructure.
+ **Open source license:** the software has no subscription fee.
+ **Extensive functions:** suitable for custom workflows.
+ **Hosted version available:** can be considered if operation becomes too demanding.
- **Technical requirements:** setup needs API credentials and server knowledge.
- **Few guided processes:** the user has to know Amazon's campaign structure.
overall: Kuudo is worthwhile for technical teams with specific requirements. Individual sellers should select a hosted product.
:::

## For creating and editing campaigns with AI

::: tool adspirer
best: Creating both campaigns in one conversation
Adspirer is an AI advertising tool for ChatGPT, Claude and other assistants. It supports Amazon together with Google, Meta, TikTok, LinkedIn and ChatGPT Ads. It's aimed at marketers who want to plan and execute campaigns in a chat.
Before it creates a Sponsored Products campaign, it checks whether the item can be advertised. You can transfer the automatic and manual setup from this guide, including keywords, bids and negative keywords. New campaigns are paused. Search terms can be evaluated later in the same conversation. Complete the calculations and lists beforehand to save tasks, because the free plan includes only 15 a month. Plus costs $49 with monthly billing.
* **Eligibility check:** detects product problems before setup.
* **Automatic and manual targeting:** supports both campaign types.
* **Negative keywords:** can be added and reviewed.
* **Search term analysis:** identifies terms for the next optimization.
+ **Complete process for beginners:** covers planning, setup and review.
+ **Paused creation:** you can check the result in Amazon first.
+ **Other channels included:** useful for products promoted outside Amazon.
- **Small free allowance:** regular optimization uses it quickly.
- **No full margin calculation:** you have to provide your profit data.
overall: Adspirer is the best match for sellers who want to create the setup in this guide by chat. WisePPC is stronger if profitability is the main question.
:::

::: tool pipeboard
best: Controlling Amazon budgets with rules
Pipeboard is a hosted MCP service for managing ads through AI assistants. It supports Amazon and several other platforms and provides a large selection of individual operations. The product is mainly suitable for experienced advertisers.
You can create Sponsored Products campaigns, update bids and define budget rules for certain periods. A preview mode shows an action before execution, and experimental spending limits provide an additional control. State campaign IDs and values precisely in the chat. Free includes 30 weekly runs, while Pro starts at $29.90 a month.
* **Budget rules:** increase budgets for selected dates or conditions.
* **Dry run:** checks a change before it's applied.
* **Spending limits:** restrict changes to campaign budgets.
+ **Detailed control:** useful for advertisers who know Amazon's settings.
+ **Low paid entry price:** less expensive than Markifact.
+ **Free test volume:** sufficient for a small number of requests.
- **Requires subject knowledge:** beginners receive less guidance.
- **Separate profit analysis necessary:** Seller Central data isn't the main focus.
overall: Pipeboard is a good choice for specialists who need flexible actions and rules. Beginners will find Adspirer easier for the first setup.
:::

::: tool mango
best: Adding an Amazon campaign to other advertising channels
Punchy Mango is an AI ad agent that runs in ChatGPT, Claude and Cursor (now Grok Build). It manages ten advertising platforms and is suitable for small sellers who also promote products on channels such as Google or Meta.
On Amazon, it creates new Sponsored Products campaigns with selected products and either automatic targeting or keywords. One bid applies to the complete campaign. You approve the plan, and the campaign starts paused. The software can't add negative keywords or read search term reports, so Steps 4 and 7 of this guide have to be completed in Amazon's console.
* **Sponsored Products setup:** prepares targeting, budget and bid.
* **Cross-channel results:** compares Amazon with other platforms.
* **Spending ceiling:** the agent can't exceed the daily amount you allow.
+ **Simple automatic campaign:** few settings are necessary.
+ **Consistent approval process:** every change is confirmed.
+ **Free entry:** 15 tasks and one ad account.
- **No search term optimization:** an essential Amazon function is missing.
- **Limited bid control:** no individual keyword bids during creation.
overall: Punchy Mango is suitable for a simple start when Amazon is only one channel. For regular optimization, choose Adspirer or an Amazon specialist.
:::

::: tool markifact
best: Editing many bids with one approval
Markifact is an AI marketing platform with connections to major ad networks and analytics tools. For Amazon, it supports Sponsored Products, Sponsored Brands and Sponsored Display. It's intended for professionals who carry out many operations.
You can filter keywords by ACOS, prepare changes and update up to 100 bids together. The assistant shows the list before you approve it. This becomes useful when your account contains numerous products or campaigns. For the 15 keywords in this guide, manual editing is sufficient. The $79 plan includes one user and 3,000 credits a month.
* **Bulk bid updates:** process up to 100 keywords.
* **Several Amazon formats:** not limited to Sponsored Products.
* **Workflow automation:** can repeat reports and checks.
+ **Efficient for large accounts:** fewer individual changes are necessary.
+ **Approval step:** all values can be checked in advance.
+ **Broad marketing coverage:** combines Amazon with other data sources.
- **High price for a first test:** the subscription equals several days of ad spend.
- **Usage is measured in credits:** extensive reports reduce the allowance.
overall: Markifact is useful for established advertisers with many changes. New sellers don't need this capacity.
:::

## For profit, research and automated bidding

::: tool wiseppc
best: Comparing advertising with actual product profit
WisePPC is a management tool for Amazon sellers. It combines Amazon Ads and Seller Central data and calculates profit after fees, returns, product costs and advertising. It works in its own app and through AI assistants.
That helps verify the most important assumption in Step 2. If returns or fees are higher than expected, you can reduce bids before the campaign becomes unprofitable. WisePPC can also create campaigns and prepare negative keywords. Relevant changes wait for approval. The price is $45 a month plus 1% of ad spend, with a free 30-day trial.
* **Product profitability:** includes fees, refunds and recorded costs.
* **Campaign suggestions:** identify unprofitable search terms.
* **Inventory data:** connects advertising with available stock.
* **Permission controls:** determine what an agent may change.
+ **Relevant decision data:** profit is more meaningful than ACOS alone.
+ **Ads and sales combined:** no separate spreadsheet is needed.
+ **Trial without a card:** covers the first test period.
- **Additional fee on ad spend:** the price increases with your budget.
- **Accurate costs required:** missing product costs distort the result.
overall: WisePPC is the strongest option here for sellers who want to optimize for profit. For a single test campaign, the free trial may be enough.
:::

::: tool marketplaceadpros
best: Including stock and orders in advertising decisions
Marketplace Ad Pros connects Amazon Ads, DSP, Seller Central and Vendor Central to Claude, ChatGPT and other AI clients. It's intended for Amazon sellers, vendors and agencies that want to analyze several data types in a chat.
You can ask which advertised products may sell out soon or why sales fell although clicks remained stable. After you activate editing, the assistant can prepare campaign, listing and inventory changes for approval. AI Connect costs $10 a week or $39 a month, which makes a limited test possible.
* **Seller and vendor data:** combines orders, listings and stock with ads.
* **Campaign editing:** covers bids, budgets and keywords.
* **Change log:** documents approved actions.
+ **Weekly payment:** suitable for a short project.
+ **Broad Amazon coverage:** includes DSP and 23 marketplaces.
+ **Editing is initially disabled:** you decide when to allow changes.
- **Usage limit:** up to 500 questions a week.
- **Marketplace focus:** not suitable for general advertising.
overall: Marketplace Ad Pros suits sellers who need answers from several Amazon systems. For detailed product profitability, compare it with WisePPC.
:::

::: tool datadoe
best: Selecting products for advertising in a large catalog
DataDoe combines Amazon sales, fees, inventory, listings and advertising in one database. AI assistants can query this data and carry out permitted actions. The product is aimed at established sellers and agencies.
Before campaign setup, you can compare margin, stock and reviews to decide which products should be advertised. Later, you can identify products whose ad costs exceed their contribution. The setup itself still needs a clear targeting and bid strategy. One plan costs $97 a month with one user, unlimited Amazon accounts and 2,000 AI tokens. Promotions are common.
* **Unified database:** contains order, payout and inventory information.
* **Prepared analysis skills:** calculate metrics such as net profit.
* **Custom tools:** use the data for dashboards or automations.
+ **Useful for many products:** supports prioritization.
+ **Unlimited accounts:** suitable for several marketplaces.
+ **Detailed financial data:** includes settlements and Amazon fees.
- **Only one user included:** teams need to check additional costs.
- **Too extensive for one product:** manual analysis is faster at that size.
overall: DataDoe is appropriate for sellers with many products and data questions. It's not necessary for the first campaign.
:::

::: tool helium10
best: Finding keywords from competing Amazon products
Helium 10 is a software suite for Amazon product research, listing optimization, rank tracking and advertising. It's designed for sellers who need market data beyond their own account.
For Step 4, enter the ASINs of comparable products and check which searches they rank for. This provides stronger evidence than keyword suggestions from a general AI chat. You can also use the terms to improve the listing. Platinum costs $129 a month. Advertising automation and the AI connector require Diamond at $359 a month, so consider using Helium 10 only for research.
* **Competitor keywords:** show organic and paid search visibility.
* **Search volume data:** helps prioritize terms.
* **Listing tools:** integrate relevant keywords.
* **Advertising module:** automates bids and rules on Diamond.
+ **Extensive market data:** useful before a product launch.
+ **Benefits beyond ads:** also supports organic visibility.
+ **Several research methods:** products and keywords can be compared.
- **Expensive ad functions:** they aren't included in Platinum.
- **Broad interface:** new users need time to find the relevant tools.
overall: Helium 10 is a good temporary investment for keyword research. Its complete plan is worthwhile only if you use several modules.
:::

::: tool adspert
best: Automatic bid changes after sufficient sales data
Adspert is bid management software for marketplaces and search platforms. It supports Amazon, eBay and Walmart in the basic marketplace plan and adjusts campaigns toward goals such as ACOS or profit.
It becomes relevant after the initial test, when the campaigns have enough clicks and orders for automated decisions. You define the target, and the software changes bids and suggests keywords or ASINs. Individual changes don't require approval, so the target and product costs must be correct. Essential costs €99 a month plus a percentage of ad sales. A 30-day trial is available without a card.
* **Goal-based bidding:** optimizes toward cost, return or profit.
* **Target discovery:** proposes keywords and products.
* **Scenario forecasts:** compare possible outcomes.
+ **Less routine work:** bids are adjusted continuously.
+ **Several marketplaces:** suitable for sellers outside Amazon as well.
+ **Long trial:** allows a comparison with manual bids.
- **Limited individual control:** changes happen automatically.
- **Not economical for small budgets:** the base fee applies in addition to the share.
overall: Adspert is suitable for growing sellers with stable campaign data. Begin with manual bids until you know your profitable terms.
:::

## Which tool should you choose?

- **One product and a small budget:** Amazon Ads for setup and Windsor.ai for reading search terms.
- **Campaign creation by chat:** Adspirer.
- **Uncertain product margins:** WisePPC.
- **Stock is a frequent problem:** Marketplace Ad Pros.
- **A large catalog:** DataDoe for selection and Markifact for bulk changes.
- **Several ad platforms:** Punchy Mango for simple campaigns, combined with Amazon's search term report.
- **Large marketplace budgets:** Adspert after the first campaigns have delivered enough data.

For more detail on connected tools, see the comparison of [Amazon Ads MCP servers](/blog/best-amazon-ads-mcp-servers).

## FAQ

### Can ChatGPT or Claude create Amazon Ads campaigns?

Yes, if you connect a tool with write access to Amazon Ads. Without a connection, the assistant can prepare keywords, bids and settings, which you enter in the console. Always check the created campaign before activation.

### How much should I spend on Amazon Ads at the beginning?

Amazon suggests about $10 a day per campaign. For a two- to three-week test, plan enough money to receive several hundred clicks at your expected bid. Set the total according to the loss you can accept during the test.

### What is a good ACOS?

It depends on your margin. If you keep 30% of the selling price before advertising, an ACOS below 30% leaves a profit on the order. A general benchmark without product costs isn't reliable.

### Should I use automatic or manual targeting?

Use automatic targeting to discover searches and manual targeting for terms you want to control. If your budget is very limited, start with automatic targeting. After several weeks, transfer successful search terms to a manual campaign.

