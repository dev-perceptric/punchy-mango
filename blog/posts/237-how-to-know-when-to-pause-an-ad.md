---
title: How to know when to pause an ad
keyword: when to pause an ad
kind: How to
live: 2027-03-14T21:41:00Z
desc: Decide when to pause an ad with a clear spending rule, check other causes first, and see how pausing works on Meta, Google and TikTok, plus 12 tools.
---
Many ads are paused too early. An ad spends a little more than one sale is worth, brings no sale and is switched off, although the result may only be chance. Others run too long because nobody has defined when an ad has failed.

A fixed rule solves both problems. It states how much an ad must spend before you judge it, which cost per sale is still acceptable and what you check before you act. The decision then no longer depends on one bad day.

This guide explains how to set that rule, how to evaluate ads with few sales and what pausing does on Meta, Google and TikTok. It also includes two prompts and compares 12 tools. Platform details come from official help pages, and product details from the providers' websites, read in December 2026.

## What you need before you start

- **Your break-even cost per sale:** the amount left after product, shipping, payment and return costs.
- **Your target cost per sale:** lower than break-even, so that you make a profit.
- **Spend and results per ad:** at least the last 14 days, including the start date.
- **Working conversion tracking:** otherwise you may pause ads that sell.

This guide uses an example product with a price of $34. After all variable costs, $19 remains, so $19 is the break-even point. The target is $15 per sale.

## Step 1: Decide how much an ad may spend without a sale

Sales don't arrive at regular intervals. An ad with an average cost of $15 per sale can spend $30 without one and then bring two in a day. Probability shows how often a good ad has no result by chance:

| Spend without a sale | Example at a $15 target | Chance that a good ad has no sale yet |
|---|---|---|
| 1 times the target | $15 | About 37% |
| 2 times the target | $30 | About 14% |
| 3 times the target | $45 | About 5% |
| 4 times the target | $60 | About 2% |

The calculation uses the Poisson distribution, a standard model for independent, infrequent events. Real campaigns vary, but it's a useful guide.

If you pause after spending the target once, you'll stop more than one in three good ads. After three times the target, the figure is about one in twenty. **A practical rule is to allow three times the target cost per sale before you pause an ad with no sales.**

For expensive products, this can become too costly. With a target of $200, each ad would need $600. In that case, use an earlier event such as a started checkout or qualified lead, and test fewer ads at the same time.

## Step 2: Evaluate ads that already have sales

One or two sales aren't a reliable average either. Use these ranges:

- **At or below the target:** keep the ad running.
- **Between target and break-even:** observe it for another week. It still contributes a small profit.
- **Above break-even with less than three times the target spent:** wait for more data.
- **Above break-even with at least three times the target spent:** pause it or reduce its budget.

Applied to five example ads, the decision looks like this:

| Ad | Spend | Sales | Cost per sale | Decision |
|---|---|---|---|---|
| Demonstration video | $96 | 8 | $12 | Keep |
| Customer video | $88 | 5 | $17.60 | Observe |
| Two-product offer | $51 | 1 | $51 | Pause |
| Product photo | $48 | 0 | None | Pause |
| Founder video | $16 | 0 | None | Too early |

The founder video and the product photo both have no sales. Only the photo has spent enough for a decision.

::: prompt Apply my pause rule
My product costs [price]. After variable costs, [amount] remains.
My target cost per sale is [target].

These are my ads from the last 14 days: [paste name, start date, spend, sales and cost per sale].

1. State my break-even cost and three times my target.
2. Assign each ad to "keep", "observe", "pause" or "too early".
   Without sales, use "pause" only after three times my target.
   With sales, use "pause" only if the cost is above break-even and spend is at least three times my target.
3. For each ad marked "too early", calculate the remaining test budget.
4. Show how last week's spend was divided between the groups.

Use only the data provided and don't make any changes.
:::

## Step 3: Rule out other causes

Before you pause an ad, check whether the problem lies elsewhere.

- **Delayed conversions:** some people buy several days after the click. The most recent two or three days often look worse than they'll be later. Evaluate completed days and consider your usual purchase delay.
- **Website or offer:** if all ads became worse on the same day, look at stock, price, checkout, page speed and tracking.
- **Recent edits:** a new audience, bid or budget can cause temporary fluctuations. Note the date of each major change.
- **Seasonal effects:** compare the result with the total store and the same weekdays.
- **Attribution:** the ad platform and your store may assign sales differently. Use the same source for all ads.

If one of these explains the change, correct it first. Pausing ads won't repair a broken checkout.

## Step 4: Understand what pausing does on each platform

### Meta

When you pause one ad, the ad set distributes the budget among the others. If you pause a complete ad set for seven days or more, it can enter the learning phase again after reactivation. An ad set usually needs about 50 results within a week to leave that phase, so avoid replacing many ads every week.

### Google Ads

You can pause a single ad if another suitable ad remains in the ad group. For campaigns with automated bidding, Google recommends lowering budgets or adjusting targets when possible. A long pause can require a new adjustment period.

### TikTok

TikTok advises leaving an ad group unchanged until it has learned, usually after about 25 results or seven days. After that, leave at least two days between significant edits.

As a general principle, a single ad can be paused quickly after it meets your rule. Take more time with an ad set, ad group or campaign.

## Step 5: Choose between pausing, reducing and replacing

- **The ad never worked and has spent enough:** pause it.
- **The ad worked earlier but costs keep rising:** prepare a new version. Meta may show "Creative limited" or "Creative fatigue" in the Delivery column.
- **The cost is slightly too high:** reduce the budget if the ad set or campaign can be controlled separately.
- **Many clicks but no sales:** review the landing page, price and offer.
- **It's your only active ad:** launch a replacement before you pause it.

Don't assume that a large number of failed ads means the platform is wrong. If eight ads fail at once, they may share the same offer, audience or tracking problem.

## Step 6: Record every decision

Keep a table with the date, ad, spend, sales, cost per sale and reason. Add a short description of the creative. After 20 entries, you'll be able to see whether certain images, claims or offers fail repeatedly.

Set one fixed time each week for the review:

::: prompt Weekly ad review
Use my ad data for the last full week and the week before: [paste data or name the connected account].
Exclude the most recent [number] days because sales are still arriving.

Target cost per sale: [amount]
Break-even cost per sale: [amount]

First, tell me whether all ads declined on the same date. If so, list possible causes outside the ads and stop.

Otherwise, suggest up to three ads to pause. For each one, show:
- spend, sales and cost per sale in both weeks
- spend as a multiple of my target
- which ads would remain in the ad set or ad group
- a one-sentence entry for my log

Don't pause anything without my confirmation.
:::

## Common mistakes

- **Judging by click rate alone:** an ad with fewer clicks can bring more valuable customers.
- **Checking several times a day:** small changes lead to unnecessary edits.
- **Using one rule for every product:** a $20 product and a $300 product need different limits.
- **Restarting an old ad without a new reason:** define what has changed before you test it again.
- **Letting a rule act immediately:** begin with notifications, compare them with your own decisions for two weeks and then allow automatic pauses.

## 12 tools for deciding when to pause ads

Rules act continuously, assistants help with a review, and analytics tools explain the reason. The best choice depends on which of these you need.

::: names
:::

| Tool | Best for | Starting price | Can it pause ads? |
|---|---|---|---|
| Meta automated rules | Facebook and Instagram | Free | Automatically |
| Google Ads | Google campaigns | Free | Manually or by rule |
| Birch | Rules on four platforms | $99 a month for rules | Automatically |
| TheOptimizer | Rules based on tracker profit | $111 a month, billed yearly | Automatically |
| Punchy Mango | Weekly review across ten platforms | Free, then $29 a month | After approval |
| Claude | Evaluating pasted data | Free, then $20 a month | With a connector |
| NotFair | Changes with an undo option | Free, then $99 a month | After a request |
| Motion | Creative analysis | By quote | No |
| Adalysis | Statistical ad testing in search | $149 a month | After review or by automation |
| Opteo | Google Ads suggestions | $129 a month | After review |
| Google Sheets | Rule calculation and log | Free | No |
| Shopify | Calculating break-even | $29 a month, billed yearly | No |

## For automatic rules

::: tool metarules
best: Applying the three-times rule on Meta for free
Meta automated rules are part of Ads Manager. They check campaigns, ad sets and ads and can notify you, pause items or change budgets and bids.
Create one rule for ads without a purchase and spend of at least three times your target. Create a second one for ads above break-even after sufficient spend. Set the period to match your purchase delay, and choose notification only during the first two weeks. Rules apply conditions exactly as entered, so a tracking failure can look like a group of poor ads. The limit is 250 rules per account, which is more than most advertisers need.
* **Condition builder:** combines spend, results, cost and other metrics.
* **Actions:** pauses items, changes budgets or sends notices.
* **Schedule:** defines how often the rule is checked.
+ **Built into the platform:** no external access or subscription is needed.
+ **Runs without a manual review:** suitable for nights and weekends.
+ **Flexible scope:** applies to ads, ad sets or campaigns.
- **Meta data only:** store margin and stock aren't included.
- **No assessment of the cause:** a website error can trigger many pauses.
overall: This is the first choice for advertisers who only use Meta. More complex conditions or additional platforms may require Birch.
:::

::: tool googleads
best: Reviewing conversion delay and pausing Google ads
Google Ads provides campaign reports, automated rules and recommendations for Search, Shopping, YouTube and other campaign types. It's the original source for decisions about Google ads.
Before you evaluate recent days, check how much time passes between click and conversion. Exclude the period in which many sales are still missing. Automated rules can pause ads or send an email, but thresholds must include enough spend. With responsive search ads, also review search terms and individual assets, because pausing the full ad may remove combinations that work.
* **Conversion delay report:** shows the time until customers convert.
* **Automated rules:** applies scheduled actions and notices.
* **Asset report:** helps improve parts of a responsive ad.
+ **Complete campaign context:** searches, bids and ads can be reviewed together.
+ **No additional price:** all basic functions are included.
- **Easy to misread recent data:** the interface can show incomplete days.
- **Limited profit information:** you need to provide values and targets.
overall: Google's own functions are enough for smaller accounts. Consider Adalysis or Opteo when many ad groups require regular decisions.
:::

::: tool birch
best: Combining several pause conditions on social platforms
Birch, known as Revealbot in the past, automates ads on Meta, Google, TikTok and Snapchat. It's made for performance teams that want to manage many campaigns by rule.
You can express the full decision, for example "no purchase, spend above $45 and older than four days". Nested conditions also allow comparisons with an earlier week or the account average. Birch checks rules every 15 minutes and records the actions. The Pro plan with automated rules costs $99 a month for up to $10,000 in monthly ad spend. Test each rule before you allow it to change live campaigns.
* **Nested conditions:** combines several requirements in one rule.
* **Custom metrics:** includes store or attribution data.
* **Rule history:** explains when and why an action was taken.
+ **More precise than simple rules:** age, spend and trends can be combined.
+ **Several platforms:** the same logic can be reused.
+ **Free trial period:** 14 days to compare rules with your own decisions.
- **Too extensive for a few ads:** a spreadsheet costs less.
- **Automation remains literal:** outages and stock problems need their own conditions.
overall: Birch suits active accounts with clear thresholds. New advertisers should first test their rule by hand.
:::

::: tool theoptimizer
best: Pausing ads based on revenue from an external tracker
TheOptimizer automates campaigns on social, native and search networks. It's mainly used by affiliate marketers and media buyers who measure profit outside the ad platform.
Its rules can combine ad cost with revenue from a tracker. This is helpful when the platform doesn't know the final payout or counts conversions differently. You define the period and threshold, and the tool pauses campaigns, ads or placements. Solo costs $159 a month, or $111 billed yearly, with five active rules and up to $20,000 in monthly ad spend.
* **Tracker connections:** imports revenue and conversion data.
* **Rule-based actions:** pauses, blocks and adjusts budgets.
* **Native ad support:** includes networks outside the major social platforms.
+ **Uses business data:** decisions can be based on actual margin.
+ **Wide network choice:** suitable for diverse traffic sources.
- **Five rules on Solo:** complex accounts need the Team plan.
- **Requires a reliable tracker:** incorrect revenue leads to incorrect pauses.
overall: TheOptimizer is useful for experienced media buyers with external tracking. A small store on Meta doesn't need this complexity.
:::

## For a review with confirmation

::: tool mango
best: Reviewing ads from several platforms in one conversation
Punchy Mango is an AI agent for ad accounts that you use through ChatGPT, Claude or Cursor (now Grok Build). It covers ten platforms and can read results for up to the last 90 days.
You provide the target, break-even cost and minimum spend, and the assistant lists suitable candidates. It can then prepare a pause, which is sent only after your approval. You can ask for the reason or for the result of another period first. It doesn't monitor ads in the background, so an expensive ad keeps running until you check. The daily account limit applies to budgets set through Punchy Mango and doesn't stop a running ad. Reports include spend, results, cost, return and clicks, but not frequency or impressions.
* **Cross-platform list:** applies one decision rule to several accounts.
* **Approval step:** displays the change before it's sent.
* **Account check:** also looks for broken links and tracking problems.
+ **Explains the decision:** useful before you pause a borderline ad.
+ **Low-risk process:** nothing is paused without a yes.
+ **Free for one account:** 15 tasks a month cover a weekly review.
- **No automatic action:** use platform rules for immediate protection.
- **Limited fatigue data:** ad frequency has to be checked in the platform.
overall: Punchy Mango suits a weekly review by a small team. Add an automated rule if ads can lose substantial amounts overnight.
:::

::: tool claude
best: Testing your reasoning with exported data
Claude is an AI assistant that can analyze a table, calculate thresholds and explain a decision. You can use it without connecting an ad account.
Paste the export and the rule from this guide. Ask Claude to separate insufficient data from poor performance and to give one argument against each proposed pause. This helps you notice missing context. The free plan has usage limits, and Pro costs $20 a month. Actions in ad accounts require a connector, and its permissions should be set to ask first.
* **Table analysis:** calculates cost, margin and spend multiples.
* **Counterarguments:** checks whether another explanation is possible.
* **Reusable instructions:** saves the rule in a project.
+ **No account access required:** suitable for confidential or simple reviews.
+ **Easy to adapt:** products can have different limits.
- **Input-dependent:** missing days or incorrect exports affect the answer.
- **Calculations need a check:** compare important figures with your spreadsheet.
overall: Claude is a good option for structured thinking. It isn't an alert system and doesn't update pasted data.
:::

::: tool notfair
best: Google advertisers who want to review and undo changes
NotFair connects AI assistants to Google, Microsoft, ChatGPT, Meta, X, LinkedIn, Reddit and TikTok Ads. It's designed for marketers who want to analyze accounts and make changes from a chat.
It keeps a history of changes. On Google Ads, you can undo a pause, and later analysis can compare what happened after a change. This makes it easier to learn from borderline decisions. An undo restores the setting but not the traffic lost in the meantime. The free plan has unlimited use for 7 days and then 300 operations a month for two accounts.
* **Change history:** documents actions made through NotFair.
* **Undo function:** reverses supported changes.
* **Impact review:** compares performance after an action.
+ **Useful for learning:** you can check whether a pause improved results.
+ **Large free allowance:** suitable for a small account.
- **Best developed for Google:** functions differ by platform.
- **AI confirmation settings matter:** configure when changes are allowed.
overall: NotFair is a sensible choice for teams that value traceability. Use a rule-based tool if pauses should happen automatically.
:::

## For understanding ad performance

::: tool motion
best: Finding patterns among many social ads
Motion is a creative analytics platform for Meta, TikTok, YouTube and LinkedIn. It displays ads next to their results and groups them by hook, format, angle or other characteristics.
The product helps you understand why several ads failed. For example, you may discover that product photos attract clicks but don't sell, while demonstrations convert. It also shows whether a former top ad is losing momentum. The decision to pause is made in the ad platform. Prices are given on request, which makes Motion more relevant for teams with substantial creative production.
* **Visual reports:** combines creative and performance data.
* **Automatic tags:** groups ads by content and format.
* **Trend reports:** identifies increasing and declining ads.
+ **Improves the next creative:** goes beyond a list of poor ads.
+ **Suitable for team meetings:** results can be viewed together.
- **No direct pause function:** changes need another product.
- **No public price for paid plans:** small advertisers can't compare costs easily.
overall: Motion is helpful with dozens of active ads. With five ads, a manual log provides enough insight.
:::

::: tool adalysis
best: Comparing many search ads with sufficient data
Adalysis is an audit and optimization platform for paid search. It covers Google and Microsoft Ads and also connects Meta and LinkedIn according to its help center.
Its ad testing evaluates whether the difference between ads is statistically meaningful. This prevents decisions based on a few conversions and reduces manual work in accounts with many ad groups. You choose the metric and the minimum amount of data. Plans start at $149 a month for up to $50,000 in ad spend and include unlimited users and accounts.
* **Automated ad tests:** compares ads across ad groups.
* **Statistical thresholds:** marks results only after sufficient data.
* **Account alerts:** reports performance changes and errors.
+ **Efficient for large structures:** many tests can be managed together.
+ **All features on every plan:** no separate purchase for ad testing.
- **High cost for small accounts:** few ad groups don't justify it.
- **Margin must be considered separately:** a statistical winner can still be unprofitable.
overall: Adalysis is suited to agencies and larger search accounts. For visual ads on social media, Motion provides more relevant information.
:::

::: tool opteo
best: Regular Google Ads suggestions for agencies
Opteo reviews accounts and presents possible improvements with supporting data. It works with Google, Microsoft, Meta, LinkedIn and TikTok Ads and has a long focus on Google Ads.
For ad decisions, it can suggest pausing weaker ads when others in the same group perform better. You review the numbers and apply or reject the change. Thresholds and time periods can be adjusted, which is important for accounts with different purchase values. Basic costs $129 a month for 10 accounts and up to $25,000 in ad spend.
* **Improvements:** creates a list of possible account changes.
* **Adjustable thresholds:** sets the amount of evidence required.
* **Performance monitoring:** shows changes against targets.
+ **Clear basis for decisions:** relevant metrics are displayed with the suggestion.
+ **Convenient for several clients:** accounts are managed in one workspace.
- **Subscription is significant for one account:** compare it with free rules.
- **Suggestions need business context:** new products may require more patience.
overall: Opteo is a good fit for consultants and agencies. A single store with a few ads can use Google's own reports.
:::

## For the calculation

::: tool googlesheets
best: Keeping the rule and decision log in one place
Google Sheets can calculate the spend limit, cost per sale and status of every ad. It's free, easy to share and independent of the ad platform.
Create cells for price, variable cost, break-even and target. Add a formula that labels an ad only after it reaches the spend limit, and use conditional formatting for the status. A second tab records the date and reason of each pause. You can paste weekly exports or automate the import with a connector. The spreadsheet makes the rule visible to everyone involved.
* **Formulas:** applies the same thresholds to every row.
* **Conditional formatting:** highlights ads that need a decision.
* **Shared log:** documents previous pauses.
+ **Transparent logic:** every calculation can be checked.
+ **Adaptable:** products can have separate targets.
- **Manual updates without a connector:** old data can lead to wrong decisions.
- **No action in the ad account:** pauses must be made elsewhere.
overall: A sheet is the simplest way to introduce a consistent rule. Automate only after the calculation has proved useful.
:::

::: tool shopify
best: Finding the actual profit available for advertising
Shopify is an ecommerce platform that contains orders, discounts, returns and optional product costs. This data is needed for a realistic break-even point.
Calculate the average order value after discounts and include returned goods and shipping. If 10% of orders are returned, the original $19 margin in the example will be lower. Shopify can also show whether total sales declined on the same day as the ads, which helps you identify a store-wide cause. Channel reports may use a different attribution method than Meta or Google.
* **Profit reports:** uses entered product costs.
* **Discount and return data:** shows effects on net sales.
* **Sales by time:** helps detect outages or seasonal changes.
+ **Close to business results:** includes all store orders.
+ **Useful for comparison:** reveals changes outside advertising.
- **Costs need maintenance:** missing product costs produce an incomplete margin.
- **No individual ad decision:** detailed ad data comes from the platforms.
overall: Shopify provides the financial basis for the pause rule. It should be combined with ad data and not used alone.
:::

## FAQ

### How long should an ad run before you pause it?

Use spend and results, not only days. A practical limit for an ad without sales is three times your target cost per sale. Also let it run for several complete days, unless there's an error or an unusually high cost.

### Should I pause an ad with clicks but no sales?

Not immediately. Check the landing page, offer, tracking and normal purchase delay. If these are correct and the ad has spent three times your target, pausing is reasonable.

### Does pausing an ad reset the learning phase?

Pausing one ad normally has less effect than changing a complete ad set. On Meta, an ad set that is paused for seven days or more can start learning again. Frequent creative changes can also cause a new learning phase.

### Is it better to pause an ad or lower the budget?

Pause it if the ad has clearly failed after a fair test. Lower the budget if results are slightly above target or if an automated campaign still brings useful sales. Avoid large changes several days in a row.

### Can a paused ad be turned back on?

Yes, but previous performance isn't guaranteed. Check the link, offer, tracking and policy status first. Our guide on [how to check a campaign before it goes live](/blog/how-to-check-a-campaign-before-it-goes-live) provides a complete list.
