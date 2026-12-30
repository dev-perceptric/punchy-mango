---
title: How to lower your ACoS on Amazon Ads
keyword: lower acos amazon ads
kind: How to
live: 2027-03-08T23:59:00Z
desc: Lower your ACoS on Amazon Ads in seven steps. Calculate your break-even ACoS, sort search terms, set bids with a formula and compare 13 tools for the work.
---
ACoS (advertising cost of sales) shows how much you spend on Amazon ads for each dollar of ad sales. If you spend $1,440 and the ads generate $3,000 in sales, your ACoS is 48%.

Reducing that percentage is easy if you stop most of your ads, but you'd lose sales as well. The aim is to remove wasted spend and pay less for clicks that rarely convert, while protecting the searches that bring profitable orders.

This guide shows how to calculate your break-even ACoS, evaluate search terms, set better bids and check the product page. It includes prompts for ChatGPT or Claude and compares 13 tools. The information comes from Amazon's own guides and each company's website, read in December 2026.

## What is a good ACoS?

There isn't one figure that suits every product. An ACoS of 22% loses money on a product with a 15% margin. An ACoS of 48% can be profitable if 60% of the price is left after costs.

A suitable target depends on three things:

- **Margin:** what remains after production, shipping and Amazon's fees.
- **Goal:** a new product may need a higher ACoS for a while to win its first sales. Amazon says that new campaigns often start with a high ACoS.
- **Total sales:** ads can support your organic ranking, so look at all sales and not only those attributed to ads.

## What you need before you start

- Access to the Amazon Ads console and Seller Central
- The product's price, production cost, shipping cost and Amazon fees
- A Sponsored Products search term report for at least 30 days
- Your total sales for the same period

Leave the most recent days out of the report. Some orders are attributed after the click, so the newest figures look worse than they are.

## Step 1: Calculate your break-even ACoS

Subtract all costs except advertising from the price. This example is used throughout the guide:

| Item | Amount |
|---|---|
| Price | $24.00 |
| Production and inbound shipping | $5.20 |
| Amazon fees | $8.80 |
| Left before advertising | $10.00 |

Divide $10 by $24. The break-even ACoS is 41.7%. Amazon's [guide to ACoS](https://advertising.amazon.com/library/guides/acos-advertising-cost-of-sales) gives the same rule: stay below your profit margin to make money on ad sales.

At an ACoS of 48%, advertising costs $11.52 per $24 sale, and the seller loses about $1.50. At a target of 30%, roughly $2.80 remains.

Also calculate your **TACoS**, the total advertising cost of sales: ad spend divided by all sales. With $1,440 in ad spend and $9,600 in total sales, it's 15%. If your ACoS falls while your TACoS rises, you've probably cut ads that supported your overall sales.

## Step 2: Group your search terms

In the Amazon Ads console, download the **search term report** for Sponsored Products. It lists what shoppers typed before they clicked. Your keyword list only shows what you bid on.

Group the terms by what the shopper wanted. For a set of silicone bowl lids, the result could look like this:

| Search group | Spend | Orders | ACoS |
|---|---|---|---|
| Silicone lids, stretch lids, bowl lids | $520 | 78 | 28% |
| Food covers, bowl covers | $310 | 28 | 46% |
| Pot lids, glass lids, pan lids | $240 | 3 | 333% |
| The brand name | $70 | 16 | 18% |
| About 150 rare searches | $300 | 0 | None |

The account average of 48% describes none of these groups. Each needs a different decision.

::: prompt Group my search terms
Attached is my Amazon search term report for [dates]. The price is [$24], [$10] is left before advertising, and my target ACoS is [30%].

1. Group the searches by what the shopper wanted. Use no more than 8 groups.
2. For each group, show clicks, spend, orders, sales, ACoS and orders per click.
3. Mark groups that describe a different product.
4. List every search with at least 20 clicks and no order.
5. Put searches with fewer than 20 clicks in a separate group called "not enough data".

Add up all groups and compare the total with the file. Tell me if they don't match.
:::

## Step 3: Decide what to do with each group

**Wrong product: add negative keywords.** Somebody who searches for a glass pot lid won't buy a silicone bowl lid. Open the campaign, go to **Negative keywords** and exclude the terms. Amazon recommends at least 20 clicks before you judge a term. After adding negatives, wait two weeks or more before you review them.

In the example, removing the pot lid group would leave $1,200 in spend and $2,928 in sales. The ACoS falls to 41% without a single bid change.

**Relevant but too expensive: reduce the bid.** "Food covers" sells the product, although each order costs too much. Don't exclude it.

**Relevant and profitable: create an exact match campaign.** Move the best searches from the automatic campaign to a manual one, with a separate bid for each. Add them as negative exact terms in the automatic campaign, so both don't compete for the same searches.

**Not enough data: wait.** A search with two clicks and no order tells you very little. If this group costs too much in total, lower the bid or budget of the automatic campaign.

## Step 4: Calculate the maximum bid

Use this formula for each search with enough data:

**Orders per click × price × target ACoS = maximum cost per click**

- **"Silicone lids":** 12% × $24 × 30% = $0.86
- **"Food covers":** 7.2% × $24 × 30% = $0.52

If you currently pay $0.80 for both, one bid is too high and the other has some room. Lowering all bids by 20% would weaken your best keyword.

Change bids in small steps. For the second search, go from $0.80 to $0.68, wait one or two weeks and check again. A lower bid can move the ad to a different position, which changes its click and conversion rates.

::: prompt Calculate new bids
Use the search groups from my report. For each search with at least 20 clicks and 3 orders, calculate:

- orders per click
- maximum cost per click at my target ACoS of [30%]
- maximum cost per click at break-even [41.7%]
- current cost per click

Suggest a new bid, but don't move any bid by more than [15%] in one step. Sort the list by the amount of spend affected.
Show the full calculation for the first three searches so I can check it.
Don't change anything in my account.
:::

## Step 5: Check bidding strategy and placements

Amazon can adjust the bid you entered. Two settings control this:

- **Bidding strategy:** with "Dynamic bids, up and down", Amazon can raise a bid by up to 100% when a sale appears likely. "Down only" can reduce it but never raise it. Amazon recommends the second option if you focus on return.
- **Placement adjustments:** you can raise bids by up to 900% for positions such as the top of search results.

Together they can turn a moderate bid into an expensive one. Open the placement report and compare ACoS and orders for each position. Remove an adjustment that was added for a launch and no longer pays off.

## Step 6: Improve the product page

A higher conversion rate lowers ACoS with the same bids. If 7% of visitors buy and a better page raises that to 9%, each order needs fewer clicks. Check these points:

- **Main image:** it should show the product, size and quantity clearly.
- **Title and bullets:** the main search terms and most common questions should be covered.
- **Price and delivery:** compare them with the products shown next to yours.
- **Reviews:** look for repeated complaints that the page could address.
- **Stock and Featured Offer:** Amazon doesn't show Sponsored Products ads if you aren't eligible for the Featured Offer or the item is out of stock.

## Step 7: Make changes in a fixed order

1. **Week 1:** calculate break-even and exclude irrelevant searches.
2. **Week 2:** adjust bids for the five searches with the highest spend.
3. **Week 3:** move profitable searches to an exact match campaign.
4. **Week 4:** improve the image or page, then download a new report.

If you do everything on one day, you won't know which change made the difference.

## Common problems

- **ACoS falls and total sales fall too:** you may have reduced bids on searches that support organic ranking. Compare TACoS and restore the affected bids step by step.
- **An ad no longer gets impressions:** the bid is too low, the product has lost the Featured Offer, or a negative keyword blocks a relevant term.
- **ACoS changes strongly from day to day:** use at least two weeks. Single days contain few orders and delayed attribution.
- **Automatic campaigns keep finding irrelevant searches:** review the report monthly and exclude by theme, not only by individual term.

## 13 tools for lowering ACoS

You can complete all seven steps with Amazon's console and a spreadsheet. The following tools save time or add data that Amazon doesn't show.

::: names
:::

## Measuring profit and finding keywords

::: tool amazonads
best: Completing every campaign step without extra software
The Amazon Ads console is where you create and manage Sponsored Products, Sponsored Brands and Sponsored Display. Amazon now also uses the name Amazon Ads Agent, because it's combining the console with its other buying tools.
You'll find the search term and placement reports, negative keywords, bids and bidding strategies here. Schedule the search term report once a month, so the data is ready for your review. Amazon's recommendations can be useful for ideas, but check suggested budgets and bids against your own break-even figure. The console doesn't include your production cost, so it can't tell you whether a sale was profitable.
* **Search term report:** shows actual shopper searches with orders.
* **Negative targeting:** excludes searches and products.
* **Placement report:** compares results by position.
+ **Original data:** no delay or conversion by another tool.
+ **No software fee:** you pay only for the advertising.
- **No real profit calculation:** margin has to be added separately.
- **Manual work:** monthly reviews take time in larger accounts.
overall: Every seller should learn the main reports here first. Add software when the number of campaigns makes manual reviews impractical.
:::

::: tool sellerboard
best: Calculating real margin for each product
sellerboard is a profit analytics tool for Amazon sellers. It combines sales with product costs, advertising, refunds, storage and more than 100 types of Amazon fees.
This gives you a reliable basis for step 1. Enter the production cost of each product, then compare net profit with and without advertising. Products with different margins need different target ACoS values, even if they share a category. The Standard plan costs $15 a month on yearly billing and includes 3,000 orders. Review product costs whenever a supplier or shipping rate changes, because outdated figures lead to a wrong target.
* **Live profit dashboard:** shows sales, fees, ad costs and net profit.
* **Product-level results:** identify items that lose money.
* **Stock alerts:** help you reorder before ads stop.
+ **Complete cost view:** includes fees that are easy to miss.
+ **Low price:** affordable for sellers with a small catalog.
+ **Long trial:** one month without a credit card.
- **Depends on your input:** product costs must be accurate.
- **Not a specialist for ads:** advanced bid automation is better in other tools.
overall: sellerboard is the best first purchase if you don't know your margin. If you already have reliable costs, invest in keyword or bid work instead.
:::

::: tool helium10
best: Finding relevant keywords that competitors already use
Helium 10 is a software suite for Amazon, Walmart and TikTok sellers. It covers keyword and product research, listing content, rank tracking, inventory and advertising.
After you exclude weak searches, use its research tools to find better ones. Enter several comparable products and look for searches where they rank and you don't. Specific phrases with clear intent often convert better than broad, expensive terms. Platinum costs $129 a month. If you want to request the same data from Claude or ChatGPT, the connector requires Diamond at $359. For a one-time review, a month of Platinum may be enough.
* **Competitor keyword research:** compares searches for several products.
* **Search volume and trends:** help you prioritize terms.
* **Listing tools:** support product text and ranking work.
+ **Broad keyword data:** useful for ads and organic search.
+ **More than advertising:** also covers inventory and profit.
- **High monthly cost:** difficult to justify for a small catalog.
- **AI connector on the higher plan:** Platinum doesn't include it.
overall: Helium 10 is suitable for sellers who need growth after removing waste. It's more than you need for a simple search term cleanup.
:::

## Analyzing and changing campaigns in a chat

::: tool marketplaceadpros
best: A one-time search term review with ChatGPT or Claude
Marketplace Ad Pros connects Amazon Ads, Seller Central and Vendor Central to Claude, ChatGPT and other AI clients. It works across 23 marketplaces and focuses on Amazon.
You can ask which searches used money without producing an order and have the results prepared as negative keywords. The connection starts with read access, and you have to enable editing. Proposed changes still need your approval. A weekly plan for $10 is practical if you want to complete one thorough review, while continuous use costs $39 a month. The more expensive Optimization Suite adds dashboards, experiments and daily recommendations.
* **Search term analysis:** finds clicks and spend without orders.
* **Seller Central data:** adds inventory, listings and orders.
* **Change log:** records edits to bids, budgets and keywords.
+ **Short-term plan:** no need to commit for a year.
+ **Controlled editing:** read access is the default.
+ **Amazon-specific data:** more detailed than general ad connectors.
- **You lead the analysis:** results depend on clear questions.
- **Two different products:** automated recommendations require the Suite from $149 a month, billed yearly.
overall: Marketplace Ad Pros is a good option for sellers who already use an AI app. If you want unattended bid changes, choose m19 or Ad Badger.
:::

::: tool mango
best: Reviewing Amazon campaigns together with other ad channels
Punchy Mango is an AI agent for Amazon and nine other ad platforms. It works in ChatGPT, Claude and Cursor (now Grok Build) and also creates images, video and audio.
Ask for campaigns above your break-even ACoS over the last 60 or 90 days. It shows spend and results and prepares changes that you approve individually. It can also create a paused Sponsored Products campaign for selected products or keywords with one bid. Steps 2 and 3 have to be completed in Amazon, because Punchy Mango doesn't read search term reports or add negative keywords. That makes it an additional overview and not a complete Amazon optimization tool.
* **Campaign overview:** compares spend, sales and return.
* **Waste check:** identifies campaigns that spend without results.
* **New campaigns:** supports products, keywords or automatic targeting.
+ **Several channels together:** Amazon can be compared with Google and Meta.
+ **Approval required:** no bid or budget changes without your consent.
- **No search term report:** the main ACoS analysis isn't possible.
- **One bid per new campaign:** detailed keyword bidding needs another tool.
- **No negative keywords:** irrelevant searches must be excluded in Amazon.
overall: Punchy Mango suits sellers who advertise on several platforms. If Amazon is your only channel, use a specialist.
:::

::: tool wiseppc
best: Small sellers who want profit and ad data in one place
WisePPC combines Seller Central and Amazon Ads data. It shows profit, inventory, settlements and advertising, and can be used in its own app or through Claude, ChatGPT and Grok.
It includes your break-even ACoS and the amount lost above it, so the calculation from step 1 is linked to live campaigns. The assistant can propose negative keywords, bid changes or new campaigns, and protected changes wait for approval. The price is $45 a month plus 1% of ad spend. With the $1,440 from our example, that's $59.40. Because the second part grows with your budget, compare it with fixed-price tools before you scale.
* **Break-even tracking:** shows spend above the profitable level.
* **Search terms and placements:** support steps 2 to 5.
* **Long history:** includes about 24 months of daily ad data.
+ **Profit and advertising together:** easier to set realistic targets.
+ **Reviewable changes:** proposals and a history are available.
+ **Trial without a card:** 30 days.
- **Variable cost:** the fee rises with ad spend.
- **Permissions need attention:** decide which actions each AI agent may take.
overall: WisePPC is a good all-round choice for a small number of products. High-spend accounts should calculate the 1% fee carefully.
:::

## Automating bids and negative keywords

::: tool scaleinsights
best: Applying your own bid formula automatically
Scale Insights is a rule-based automation tool for Amazon Ads. It adjusts bids, budgets and placements, collects profitable searches and adds negative keywords for Sponsored Products, Brands and Display.
You can recreate the steps in this guide as rules. For example, exclude a search with more than 20 clicks and no sale, or set a bid for a 30% ACoS with a maximum amount. The tool shows upcoming changes and each calculation. Pricing depends on the number of products you automate, and Scale 5 covers five for $78 a month. Products that aren't automated don't add to the cost.
* **Custom rules:** combine conditions, periods and limits.
* **Search term harvesting:** moves successful searches into campaigns.
* **Preview:** displays planned changes and calculations.
+ **Transparent logic:** you can check why a bid changed.
+ **Price independent of spend:** useful as budgets increase.
+ **Trial without a card:** 30 days to build the first rules.
- **Requires knowledge:** poor rules make poor decisions quickly.
- **Counts marketplaces separately:** one product in two countries uses two slots.
overall: Scale Insights suits sellers who understand their numbers and want exact control. Beginners will find m19 easier.
:::

::: tool m19
best: Automatic Sponsored Products management with little setup
m19 uses machine learning to manage Amazon campaigns. Autopilot is designed for sellers who spend less than €5,000 a month, while Professional covers more ad types and larger accounts.
You connect one account and set a target. Autopilot then creates campaigns, finds keywords and changes bids. Calculate your break-even ACoS before you begin, because the software follows the target you provide. It costs €49 a month and only supports Sponsored Products. Judge the result after several weeks, since the system needs data and constant target changes make it harder to evaluate.
* **Automatic structure:** creates and organizes campaigns.
* **Keyword discovery:** adds new search terms.
* **Bid optimization:** works toward the selected ACoS.
+ **Low maintenance:** suitable for sellers without time for weekly reviews.
+ **Fixed entry price:** no percentage of spend on Autopilot.
- **Limited manual control:** you can't define every rule.
- **Large step to Professional:** €400 a month plus 3% of managed spend.
overall: m19 Autopilot is a practical choice for small accounts with a clear target. Sellers who want to check every bid should use Scale Insights.
:::

::: tool adbadger
best: Accounts with a high level of wasted clicks
Ad Badger is an Amazon advertising tool for bids, keywords and negative targeting. It adjusts bids daily and can also be connected to Claude and ChatGPT.
Its functions correspond closely to steps 2 to 4. It checks searches over several months, excludes those that don't convert, moves successful ones into their own campaigns and calculates bids for your target ACoS. The price depends on your ad spend but isn't a percentage of it. For up to $5,000 a month, it's $275. A free audit can show whether the possible savings are large enough to cover that amount.
* **Daily bid changes:** respond to conversion data.
* **Negative keyword automation:** finds inefficient searches.
* **Keyword harvesting:** transfers converting terms.
+ **Focused on waste:** useful for accounts with many campaigns.
+ **Predictable fee:** it stays the same within your spending level.
- **Too expensive for small accounts:** $275 is 19% of a $1,440 budget.
- **Card needed for the trial:** cancel in time if it doesn't suit you.
overall: Ad Badger is worth considering when wasted spend clearly exceeds $275 a month. Smaller sellers should start with Amazon's reports.
:::

::: tool sellerapp
best: Learning from recommendations before turning on automation
SellerApp provides analytics and advertising automation for Amazon, Walmart and Flipkart. It also covers keyword tracking, listings, profitability and competitor data.
It presents individual problems, such as a search with clicks and no sales, and suggests a correction that you can accept. Later, you can automate the process and choose an aggressive, balanced or conservative approach. The free plan gives you a campaign overview. Ad automation belongs to the Smart plan, which starts at $149 a month and rises to $250 after three months. Use the regular price when you calculate the return.
* **AI Copilot:** answers questions and suggests next steps.
* **Optimization modes:** adapt automation to growth or efficiency.
* **Search term actions:** exclude weak terms and collect good ones.
+ **Easy to understand:** each recommendation explains the issue.
+ **Free starting point:** you can examine your account first.
- **Higher price after three months:** plan for $250.
- **Pro excludes automation:** the middle plan is mainly for analysis.
overall: SellerApp suits sellers who want guidance first and automation later. If you only need fixed rules, Scale Insights costs less.
:::

::: tool atom11
best: Stopping ads when stock, price or Featured Offer changes
Atom11 is an Amazon advertising platform for established brands and agencies. It combines campaign automation with retail data from Seller Central or Vendor Central.
Its main advantage relates to step 6. It can pause or adjust ads when inventory is low, the Featured Offer is lost or a competitor changes its price. This avoids paying for clicks that are unlikely to become your sale. It also handles bids, budgets, placements and search terms. Beginner costs $499 a month for up to $50,000 in ad spend with unlimited seats, so it's aimed at large catalogs.
* **Retail rules:** use stock, price and Featured Offer data.
* **Hourly information:** supports changes by time of day.
* **Before-and-after reports:** measure the effect of automation.
+ **Goes beyond bids:** considers the reason a product can't sell.
+ **Unlimited users:** useful for brands and agencies.
- **High entry price:** not suitable for a few products.
- **Setup needed:** the company lists four weeks of guided onboarding.
overall: Atom11 is a strong option for brands with changing stock and prices. Small sellers can check these points manually.
:::

## Increasing the conversion rate

::: tool pickfu
best: Testing product images before changing the listing
PickFu runs surveys with real people. You can compare images, titles, packaging or product ideas and receive votes with written explanations.
Upload two or three versions of the main image and ask which product respondents would choose in search results. The comments often reveal missing information, such as an unclear size or number of pieces. A basic question costs $1 per person, so 50 answers cost about $50. Targeting specific groups costs more. Change the listing based on repeated comments, then compare its conversion rate for several weeks.
* **Image comparison:** shows which option people prefer.
* **Written reasons:** explain each choice.
* **Audience targeting:** offers more than 100 characteristics.
+ **Fast answers:** many surveys finish within hours.
+ **No subscription:** you pay for each survey.
- **Preference isn't a purchase:** confirm the result with sales data.
- **Extra targeting fees:** narrow audiences increase the price.
overall: PickFu is useful when ads bring relevant visitors who don't buy. It doesn't help with bids or search terms.
:::

::: tool zonguru
best: Rewriting an incomplete Amazon listing
ZonGuru Helix scores and optimizes product listings for Amazon search and its shopping assistant. It covers titles, bullet points, descriptions and common shopper questions in the US, UK, Canada and Australia.
Start with the free score and compare the problems it finds with your search term report. If converting searches don't appear in the listing, include them where they describe the product accurately. A single rebuild costs $49, while monitoring plans start at $149 a month. Check every claim, measurement and material before you publish the new text. A better listing should answer the shopper's questions and not only include more keywords.
* **Listing score:** ranks missing information and other issues.
* **Complete rewrite:** creates title, bullets and description together.
* **Change monitoring:** reports edits, score drops and lost offers on plans.
+ **Single purchase possible:** no subscription for one product.
+ **Free evaluation:** see the score before paying.
- **Four countries only:** other Amazon marketplaces aren't supported.
- **No guaranteed effect:** a higher score doesn't always increase sales.
overall: ZonGuru is a reasonable choice for important products with weak text. If the photo is the problem, start with PickFu.
:::

## Which tool should you use first?

- **You don't know your margin:** sellerboard.
- **You want to complete one large search term review:** Marketplace Ad Pros on the weekly plan.
- **You want to define your own bid rules:** Scale Insights.
- **You want automation for a small account:** m19 Autopilot.
- **You waste several hundred dollars a month:** Ad Badger or SellerApp.
- **You have many products with changing stock:** Atom11.
- **You also advertise outside Amazon:** Punchy Mango for the overview, with Amazon's console for search terms.
- **You get relevant clicks but few orders:** PickFu for images or ZonGuru for text.

If you want to work with Amazon data in an AI app, compare the options in our guide to [Amazon Ads MCP servers](/blog/best-amazon-ads-mcp-servers).

## FAQ

### What's the difference between ACoS and ROAS?

They express the same relationship in opposite ways. ACoS is ad spend divided by ad sales, and ROAS is ad sales divided by ad spend. An ACoS of 25% equals a ROAS of 4.

### How long does it take to lower ACoS?

Negative keywords can reduce waste as soon as they're active. Bid changes and new exact match campaigns need at least one or two weeks of data. Plan about a month for the complete process in this guide.

### Should I pause keywords with a high ACoS?

Pause or exclude them if they're irrelevant and have enough clicks. If they describe your product and generate orders, lower the bid first. They may become profitable at a lower cost per click.

### Why is my ACoS high for a new product?

New products have few reviews, little sales history and untested keywords, so conversion rates are often lower. Set a temporary limit for launch spending and a date when you'll return to your normal target.
