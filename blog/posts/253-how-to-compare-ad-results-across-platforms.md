---
title: How to compare ad results across platforms
keyword: compare ad results across platforms
kind: How to
live: 2027-03-21T13:13:00Z
desc: Compare ad results across platforms with one goal, matching dates, three views of the same month and a simple pause test. Includes 12 tools.
---
If you add up the sales that Google, Meta, TikTok and Pinterest report, the total is often higher than the number of orders in your store. Each platform counts by its own rules, and several of them can claim the same customer.

That makes a direct comparison unreliable. A platform may look better because it counts for a longer period, includes people who only saw an ad, or reports a different result altogether.

This guide shows how to bring the figures onto the same basis, how to check them against two other sources and how to test a platform when the sources disagree. It ends with 12 tools for collecting, combining and testing results. The tool information comes from each company's website, documentation and pricing page, read in December 2026.

## Why platforms report different numbers

- **Different results:** the "results" column can mean purchases, clicks or video views, depending on the campaign goal.
- **Different time windows:** Google Ads counts conversions for up to 30 days after a click by default. Meta's standard setting is 7 days after a click and 1 day after a view.
- **Double counting:** if a customer clicks a Meta ad and later a Google ad, both platforms can report the order.
- **Estimates:** platforms use modeling to fill gaps where people can't be tracked.
- **Different dates:** Google normally assigns a conversion to the day of the click, while your store records the day of the order.

You won't remove these differences entirely. The aim is to apply the same rules every month and to know which way each figure leans.

## What you need

- Access to each ad account and to your store or customer system
- Google Analytics or another tool that records where visitors come from
- UTM parameters on every ad link, so visits are assigned to the right platform
- The maximum you can pay for a sale, which is your margin per order before ads

The example in this guide is an online subscription business that spent $3,000 in a month and gained 100 new subscribers. A subscriber is worth $40 before ad costs.

## Step 1: Choose one result and find it in every account

Pick the action closest to revenue that every platform should lead to. For a store, that's a purchase. For a service business, it's a qualified inquiry. Then find that action in each account:

1. **Google Ads:** use the conversions column and check that it only includes your purchase action. Add the segment "Conversion action" to see what's counted.
2. **Meta Ads Manager:** use the purchases column, not "Results".
3. **TikTok and Pinterest:** use the purchase or checkout event.

Don't compare platforms by cost per click. A search click from somebody looking for your product has a different value than a click from a social feed. Also leave out campaigns that were never meant to sell, such as video view campaigns, and assess them separately.

## Step 2: Match dates, currency and counting rules

1. **Dates:** use the same full weeks everywhere, and leave out the most recent week because late orders are still missing.
2. **Time zone:** check it in each account's settings. A different time zone moves orders to another day.
3. **Currency and tax:** use one currency, and either include tax everywhere or nowhere.
4. **Counting window in Meta:** in Ads Manager, open the columns menu and choose **Compare attribution settings**. This shows click and view results separately.
5. **Counting window in Google Ads:** you can shorten it for each conversion action, but the change only applies to later data. To compare with store orders, use the columns labeled "by conv. time", which use the day of the conversion.

Write the settings next to your figures and keep them the same. Even an imperfect method shows a trend if it doesn't change.

## Step 3: Build three views of the same month

**View 1: what the platforms report.** This shows the detail within each account but tends to be too high.

**View 2: what your store or analytics records.** Assign each order to the last ad click before it, using the UTM parameters.

**View 3: what customers say.** Add one question after checkout: "Where did you first hear about us?" Spread the answers over all orders. In the example, 60 people answered, and 15 of them named TikTok. That's 25%, or 25 of the 100 orders.

This is the cost per subscriber in each view:

| Platform | Spend | Platform report | Last click | Customer survey |
|---|---|---|---|---|
| Google | $800 | $20.00 (40 orders) | $23.53 (34) | $34.29 (23) |
| Meta | $1,200 | $25.00 (48) | $40.00 (30) | $30.00 (40) |
| TikTok | $600 | $50.00 (12) | $120.00 (5) | $24.00 (25) |
| Pinterest | $400 | $25.00 (16) | $30.77 (13) | $34.29 (12) |

The platforms claim 116 subscribers, although there were only 100. Last click explains 82, and the rest arrived directly or without a known source.

## Step 4: Interpret the differences

Each view has a known bias:

- **Platform reports** favor the platform itself, especially if they include views.
- **Last click** favors search, because people often look up a brand just before they buy.
- **Surveys** favor memorable formats such as video. People rarely recall a search ad.

Compare each cost with your limit, in this case $40:

- **Below the limit in all views:** keep the platform. In the example, that applies to Google and Pinterest. Meta reaches exactly $40 in one view and is acceptable.
- **Above the limit in all views:** reduce or stop it.
- **Mixed results:** don't decide yet. TikTok looks expensive in two views and is the cheapest in the third, so it needs a test.

::: prompt Compare platforms in three views
Help me compare my ad platforms for [February 1 to 28]. The goal is [new subscribers], and I can pay up to [$40] for each.

View 1: list spend and [purchases] for each platform as reported there. State which counting window applies, or say that you don't know.
View 2: use these last-click orders from my store or analytics: [paste table].
View 3: use these survey answers and spread them over all [100] orders: [paste table].

Calculate the cost per order in each view and show the calculations.
Then group the platforms: below my limit in all views, above it in all views, or mixed.
For the mixed group, propose a pause test with dates and the number of orders I'd need to see.
:::

## Step 5: Run a pause test for unclear cases

A pause test measures what happens to total orders when one platform is switched off.

1. Choose two normal weeks without a sale, holiday or large email campaign.
2. Note the usual number of total orders in two weeks. In the example, it's 50.
3. Pause the one platform and leave everything else unchanged.
4. Wait a few extra days before you count, because earlier viewers may still buy.
5. Divide the money saved by the orders lost.

In the example, total orders fall from 50 to 44 while TikTok's $300 for the two weeks is saved. Each lost order therefore cost $50, which is above the $40 limit. The business could reduce TikTok's monthly budget from $600 to $200, test a different type of video and move $400 to Meta and Pinterest.

A difference of six orders can also be chance. With low volumes, run the test for four weeks or repeat it before you make a large change. Never pause two platforms at once, because you won't know which one caused the result.

## Step 6: Present the result on one page

Use one row for each platform, with the cost per order from all three views and a decision: keep, increase, reduce or test. Add the blended cost at the bottom, which is total ad spend divided by all new orders. In the example, it's $3,000 / 100 = $30.

The blended cost can't be inflated by double counting. If it rises while every platform reports better results, the platform figures are misleading.

## Common problems

- **Many orders appear as "direct" in analytics:** some links lack UTM parameters, or a redirect removes them. Test one ad link from each platform.
- **A platform shows far more sales than the store:** check for a purchase event that fires twice and compare results without view-through conversions.
- **Google's numbers for last month keep rising:** late conversions are added to the day of the click. Wait until the window has mostly passed.
- **Very few survey answers:** keep the question on the order confirmation page and use a short list of options.

## 12 tools for comparing ad results

The tools are grouped by the view they help with. For dedicated reporting products, see our list of [cross-platform ad reporting tools](/blog/best-cross-platform-ad-reporting-tools).

::: names
:::

## For the platforms' own figures

::: tool mango
best: Asking for results from several ad accounts in one chat
Punchy Mango is an AI agent for managing and creating ads. You use it inside ChatGPT, Claude or Cursor (now Grok Build), and it connects to ten ad platforms, among them Google, Meta, TikTok, Pinterest, LinkedIn and Microsoft.
For view 1, ask for spend, results and cost per result for the same number of days on every platform. It reads up to 90 days back, counted from today, so request the report soon after the month ends. It uses each platform's own counting and doesn't connect to your store, which means that views 2 and 3 have to come from elsewhere. If the comparison leads to a lower budget or a pause, it prepares that change and applies it after you agree.
* **Cross-platform results:** lists campaigns, ad sets and ads in one answer.
* **Account checks:** finds tracking problems and broken links that distort results.
* **Budget changes:** can carry out the decision from step 6 after approval.
+ **Ten platforms:** more ad networks than most reporting tools with write access.
+ **Plain-language requests:** no report has to be built first.
+ **Free plan for a trial:** one ad account and 15 tasks a month.
- **One view only:** store orders and survey answers aren't included.
- **Limited history:** comparing with last year isn't possible.
- **No dashboards:** results stay in the chat.
overall: Punchy Mango is practical if you want to collect platform figures and act on them in the same place. For a permanent report, choose Porter Metrics or Coupler.io.
:::

::: tool porter
best: A monthly report that updates itself
Porter Metrics is a marketing data connector for more than 40 sources, including ad platforms, Google Analytics and stores. It sends data to Google Sheets, Data Studio, Claude and ChatGPT, and it can also manage campaigns.
You build the comparison once in a sheet or dashboard, and new data arrives automatically. The free plan includes three accounts and all sources but only 30 days of history, which isn't enough for a month-to-month comparison. Paid use costs $15 per account a month, or $12.50 billed yearly, with unlimited history. Each ad account, store or analytics property counts as one account, so the four platforms in the example plus a store would need five.
* **Data blending:** joins several sources in one table.
* **Custom fields:** define cost per order in the same way for all platforms.
* **AI access:** lets you question the same data in Claude or ChatGPT.
+ **Free for three accounts:** suitable for testing the setup.
+ **Unlimited users and reports:** the price only depends on accounts.
+ **Several destinations:** use the format your team already knows.
- **Short free history:** 30 days doesn't show a trend.
- **Cost per account:** agencies need to calculate this carefully.
overall: Porter Metrics is a good fit for small teams that repeat the same comparison every month. For many accounts, compare the total with Windsor.ai.
:::

::: tool windsor
best: Many accounts at a low monthly price
Windsor.ai moves data from more than 350 sources into spreadsheets, dashboards, databases and AI assistants. It covers the major ad platforms along with store, CRM and analytics data.
Its plans are based on data sources and not on individual accounts. Basic costs $23 a month, or $19 billed yearly, for three sources and up to 75 accounts. Two ad platforms plus your store fit that plan. The four platforms in the example would require Standard at $99 with seven sources. Once the data is in a sheet, you can place platform-reported purchases next to store orders. You still need to choose comparable fields, since the connector doesn't align counting windows for you.
* **Field selection:** choose the metrics and dates for each source.
* **Scheduled updates:** refresh the comparison daily, or more often on higher plans.
* **Dashboard templates:** provide a starting point for cross-channel reports.
+ **75 accounts on Basic:** useful for several brands on few platforms.
+ **Store and ad data:** covers views 1 and 2.
+ **Unlimited users:** no extra charge for colleagues.
- **Source limits:** a fourth platform means a much higher plan.
- **Limited free plan:** one source and one account after the trial.
overall: Windsor.ai offers good value for up to three sources. Count your platforms first, because the next plan costs several times as much.
:::

::: tool coupler
best: Combining ad spend and store orders in one table
Coupler.io collects data from more than 400 apps, blends it and sends it to spreadsheets, BI tools, warehouses and AI assistants. It covers advertising, stores, CRMs and accounting software.
It suits this guide because it can join view 1 and view 2 in a single data set, for example by date and campaign name. You can filter, rename and calculate columns before the data reaches your report. Starter costs $32 a month for three accounts and one user, with a daily refresh. Extra accounts cost $5.99 a month each, so adding two is cheaper than moving to the $132 Active plan. The free plan allows one account with a manual refresh.
* **Data transformation:** combines and cleans data with filters, formulas or SQL.
* **Ready dashboards:** cover ads and ecommerce.
* **AI questions:** let ChatGPT or Claude use the prepared data.
+ **Revenue beside spend:** store and finance data are part of the same report.
+ **Every source on every plan:** no app is limited to higher tiers.
+ **Flexible account count:** single accounts can be added.
- **One user on Starter:** teams need a higher plan.
- **Row limit:** Starter handles 5,000 rows per run.
overall: Coupler.io is a strong option if you currently copy store and ad figures by hand. For quick questions without a report, it's more than you need.
:::

## For store and website figures

::: tool googleanalytics
best: Assigning orders to channels with one method
Google Analytics records visits and conversions on your website or app and shows where they came from. It's free for most companies and works with traffic from any ad platform.
It provides view 2. With UTM parameters on all ads, you can compare purchases by source and campaign under the same rules. The Advertising section also shows how credit changes between last click and data-driven attribution. A platform that gains a lot under the second model probably influences people earlier. Google Analytics can't see somebody who watched a video and visited later without clicking, so it tends to undervalue video platforms.
* **Traffic source reports:** show purchases by platform and campaign.
* **Attribution comparison:** contrasts two models for the same orders.
* **Path reports:** list the channels people used before a purchase.
+ **Same rules for all platforms:** no ad network counts its own sales.
+ **No license cost:** available to businesses of any size.
+ **Google Ads connection:** adds cost data for Google campaigns.
- **Click-based:** views without a visit aren't recorded.
- **Depends on tagging:** missing parameters lead to wrong sources.
overall: Google Analytics belongs in almost every comparison. Treat it as one of three views and not as the final answer.
:::

::: tool shopify
best: The confirmed number of orders
Shopify runs online stores and includes payments, order management and more than 200 reports in every plan. For merchants on the platform, it holds the definitive record of orders, refunds and new customers.
Start each comparison with Shopify's total, because this is the figure that the other views have to explain. The marketing reports then show which visits led to orders, based on the referring site and UTM parameters. You can also separate first-time and returning customers, which matters if one platform mainly reaches people who already know you. If you use another store system, take the same figures from its order export.
* **Order totals:** include refunds and discounts.
* **Marketing reports:** connect sessions and sales with campaigns.
* **Customer type:** separates new from returning buyers.
+ **No double counting:** every order appears once.
+ **Included in the store plan:** no separate analytics fee.
+ **New customer data:** improves the comparison of prospecting ads.
- **Incomplete sources:** direct visits don't reveal an earlier ad.
- **No ad spend overview:** cost has to be added from the platforms.
overall: Shopify should provide the baseline if your store runs on it. Combine it with ad spend to calculate the blended cost per order.
:::

::: tool lebesgue
best: Stores that want store and ad results prepared for them
Lebesgue is a marketing analytics service for ecommerce. It links a store with advertising accounts and shows revenue, profit, ad performance and repeat purchases. Its AI assistant Henri answers questions about the results.
It's the quickest way on this list to see ads and store data together, since there's no report to design. The free plan includes profit tracking, advertising analytics and automatic audits for Meta, Google and TikTok. If Pinterest is important to you, confirm that it's covered at the level you need. Customer-level attribution across channels requires Le Pixel for $749 a month, so on the lower plans you still work with the platforms' figures.
* **Combined store and ad view:** compares revenue and spend.
* **Automatic audits:** review three major ad platforms.
* **Competitor benchmarks:** available from the $79 plan.
+ **Little preparation:** connect the accounts and use the existing reports.
+ **Profit included:** results aren't limited to revenue.
+ **Free entry:** no time limit on the basic plan.
- **Stores only:** service businesses and lead generation aren't covered.
- **Costly attribution:** the pixel is priced for larger brands.
overall: Lebesgue suits small stores on two or three major platforms. If you need your own layout or other sources, use a connector and a spreadsheet.
:::

## For reports and shared definitions

::: tool googlesheets
best: Building the first three-view comparison
Google Sheets is Google's online spreadsheet, available free with a personal account. Several people can work in one file, and most reporting tools on this list can send data to it.
The table in step 3 needs one row for each platform and columns for spend, orders and cost per order. Add a tab for every month, plus a note on the counting windows used. After three months, you can see whether all views move in the same direction, which is more informative than a single month. Entering data by hand takes little time for four platforms, and you can add a connector later without changing the structure.
* **Formulas:** calculate cost and survey shares.
* **Comments:** record why a budget was changed.
* **Connector support:** works with Porter Metrics, Windsor.ai and Coupler.io.
+ **Full control:** you decide what counts as an order.
+ **Easy to verify:** each calculation is visible.
+ **Free sharing:** colleagues don't need a license.
- **Manual entry:** without a connector, numbers must be copied.
- **Error-prone:** changed formulas can remain unnoticed.
overall: Google Sheets is the best starting point for most small businesses. Consider automation after you've completed the comparison a few times.
:::

::: tool datastudio
best: Sharing the comparison as an online report
Data Studio, known as Looker Studio for several years, is Google's free reporting tool. It turns data from Google products, databases and partner connectors into interactive reports that can be shared by link.
Google Ads, Google Analytics and Google Sheets connect directly. Meta, TikTok and Pinterest need a partner connector, which often costs money. The simpler solution is to use your comparison sheet as the source and show blended cost, cost per view and decisions on one page. The report can only be as consistent as the data behind it, because Data Studio will place two differently counted columns next to each other without a warning.
* **Interactive reports:** include filters, date ranges and several pages.
* **Calculated fields:** apply one formula across a source.
* **Sharing options:** send a link or embed the report.
+ **Free for creators and viewers:** suitable for clients and managers.
+ **Uses your sheet:** no paid connector is needed at first.
+ **Clear presentation:** easier to read than a spreadsheet.
- **Partner connectors:** most non-Google platforms require one.
- **Setup time:** layout and data sources need planning.
overall: Data Studio is worthwhile if other people read your comparison regularly. If you're the only reader, the sheet is sufficient.
:::

::: tool metricool
best: Comparing paid and organic social results
Metricool helps social media teams plan posts, answer messages and measure results. It covers most social networks and shows results from Facebook, Google and TikTok ads.
Its strength in this context is the comparison between ads and regular posts. If a video performs well without a budget, it may be a good candidate for an ad. The figures for ads come from the platforms, so they carry the same differences as described above, and Pinterest ads aren't on its list. Free accounts are limited to one brand and 30 days of analytics. Starter costs from $25 a month, or $20 billed yearly, with unlimited history and limited access to campaign dashboards.
* **Organic and paid reports:** show both in one place.
* **PDF and PowerPoint exports:** available on paid plans.
* **Post planner:** schedules content for several networks.
+ **Wide social coverage:** useful if one person handles posts and ads.
+ **Free plan:** enough to assess the reports.
+ **Unlimited history on Starter:** supports longer comparisons.
- **Limited ad analysis:** there's no store data or cost per order in your own definition.
- **Three ad platforms:** other networks need a different tool.
overall: Metricool is a sensible choice for small social media teams. It isn't designed to decide how a budget is split between several ad channels.
:::

::: tool databox
best: Companies where teams use different definitions
Databox is a business analytics platform with dashboards, goals and an AI analyst called Genie. It combines marketing, sales and financial data and gives the whole company one version of each metric.
In larger teams, comparisons often fail because marketing counts leads, sales counts deals and finance counts paid invoices. Databox lets you define a metric once, assign an owner and mark it as verified. Dashboards and AI answers then use the same definition. You can also set targets and receive scheduled reports. The Business plan costs $399 a month billed yearly, or $499 monthly, and includes 10 users and 30 data sources. That's difficult to justify for a monthly table with four rows.
* **Metric definitions:** describe source, formula and owner.
* **Genie:** explains changes and builds reports from a question.
* **Goals:** compare actual results with a target.
+ **Consistent figures:** every report uses the same calculation.
+ **Broad business view:** goes beyond advertising data.
+ **14-day trial:** no credit card is required.
- **High price:** there's no low-cost plan for a single company.
- **AI credits:** Genie's use is limited by a monthly allowance.
overall: Databox fits companies with several departments and an established reporting process. Smaller businesses should begin with Sheets or Data Studio.
:::

## For testing

::: tool haus
best: Controlled experiments with larger budgets
Haus is a measurement platform that runs incrementality experiments. These tests show how many sales happened because of an ad and wouldn't have happened without it. It's used by consumer brands and large companies.
A simple pause test compares two periods, which may differ for reasons unrelated to ads. Haus compares regions during the same period: some see the ads and others don't. That removes much of the uncertainty from step 5 and also works for channels that are hard to track, such as television. The Basics plan is intended for US brands that sell through Shopify and Amazon. Prices aren't published, and small effects can only be detected with a sufficient number of orders.
* **Geo experiments:** compare sales in exposed and unexposed regions.
* **Retail and Amazon effects:** measure sales outside your own store.
* **Budget recommendations:** use the test results to suggest changes.
+ **Direct evidence:** doesn't rely on clicks or cookies.
+ **Expert support:** a team helps to design the tests.
+ **Comparable across channels:** the same method applies to each platform.
- **Requires volume:** 100 orders a month is too few for reliable regional results.
- **No public pricing:** you need to contact sales.
overall: Haus is intended for brands whose budget justifies formal experiments. Smaller businesses can use the pause test and repeat it.
:::

## FAQ

### Why does Meta report more sales than my store?

Meta counts purchases within 7 days of a click and, by default, within 1 day of a view. Some of those customers also used another channel. If the gap is very large, check whether the purchase event is sent twice.

### Which attribution model is best for comparing platforms?

No single model is right for every purpose. Last click is easy to apply, and data-driven attribution gives some credit to earlier clicks. Use one model consistently and check important decisions with a pause test.

### Can I compare ROAS across platforms?

Yes, if all platforms use the same revenue definition and similar counting windows. Calculate ROAS from store orders as well. A large difference between the two figures shows how much a platform's own report depends on its rules.

### How often should I compare ad platforms?

Once a month is enough for most small businesses. Weekly figures vary too much when order numbers are low. Check spend and tracking errors more often, but make budget decisions on a full month.

### What is blended cost per acquisition?

It's total ad spend on all platforms divided by all new customers in the same period. It doesn't show which platform worked, but it does show whether your advertising as a whole is affordable.
