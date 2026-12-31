---
title: How to run ads for a mobile app
keyword: run ads for a mobile app
kind: How to
live: 2027-03-24T21:15:00Z
desc: Learn how to run ads for a mobile app, from target cost and tracking to Apple Ads, Google App campaigns, a six-week test and the right tools.
---
App ads are often judged by cost per install. That number is easy to find, but it doesn't show whether people subscribe, buy something or delete the app after a day.

Measuring real results is more difficult than for a website. The install takes place in Apple's or Google's store, a free trial delays the first payment, and privacy rules limit the data you receive. These points need to be solved before you increase your budget.

This guide explains how to calculate a target cost, prepare the store page, connect ads with revenue and run a six-week test. The example is a small iPhone app for recording bird sightings that sells a yearly subscription. The steps also apply to other subscription apps.

## What you need

- **A published app:** with a clear store page and a stable onboarding process.
- **A monetization model:** a subscription, purchase or measurable in-app action.
- **Revenue tracking:** a subscription tool or your own system that records trials, payments and refunds.
- **An account with one ad platform:** Apple Ads for iPhone or Google Ads for Android.
- **A test budget:** the example uses $900 over six weeks.
- **A developer:** for software development kits (SDKs) and event tracking.

## Step 1: Calculate what an install may cost

Use your organic installs to estimate how many people start a trial and pay. The example app has these figures:

| Item | Value |
|---|---|
| Yearly subscription | $29.99 |
| Revenue after a 15% store fee | About $25.50 |
| Trials per 100 installs | 28 |
| Paying customers per 100 installs | 9 |
| Revenue per install in the first year | About $2.29 |

The calculation is 9 × $25.50 ÷ 100. An install can therefore cost up to $2.29 before the app loses money in the first year. A target of $1.80 leaves room for refunds and other costs. It corresponds to $20 per paying customer.

Use **cost per paying customer** as your main metric. Installs from different keywords can cost the same and still convert at different rates. Check your own store fee, since it depends on the program and subscription.

If only one or two of 100 people pay, improve the app, price or trial before you buy more traffic.

## Step 2: Prepare the store page and onboarding

Almost every app ad leads to the store page. Improve these elements first:

1. **First screenshot:** show the main function and explain it in a few words. "Record every bird you see" is clearer than a slogan.
2. **Subtitle and description:** use terms that people search for.
3. **Ratings:** reply to problems and fix frequent errors before you advertise.
4. **First session:** let people reach the main function quickly. Avoid a required account at the start if the app doesn't need it.
5. **Trial screen:** show the price, billing period and end of the trial clearly.

Watch three people who don't know the app install and use it. Don't explain anything. Note where they stop or ask a question, and correct those points before the campaign.

## Step 3: Set up tracking

You need to connect three events:

- **The ad:** campaign, ad group and keyword.
- **The install:** the platform that receives credit for it.
- **The revenue:** trial start, first payment, renewal and refund.

**For Apple Ads,** a subscription platform such as RevenueCat or Adapty can link attribution data with revenue. Apple can attribute an install within 30 days of a tap or one day after an ad view, so check which definition a report uses.

**For several ad networks,** use a mobile measurement partner (MMP) such as Singular. It applies the same attribution rules to all platforms. Meta, Google and TikTok may otherwise claim the same install.

**For iPhone privacy,** understand the limits of Apple's AdAttributionKit. It works without the tracking permission prompt, but reports arrive with a delay, usually 24 to 48 hours after the app is opened. Details can be missing when the number of installs is low.

Test the complete path before launch. Start a trial with a test account and check that it appears in your subscription tool. If you can't connect the ad and the payment, don't start with a large budget.

## Step 4: Decide where to advertise first

**Apple Ads** is a good first channel for an iPhone app. People search in the App Store and can install immediately. Keywords also show which need led to the install.

**Google App campaigns** are the main option for Android. They run across Search, Google Play, YouTube and partner apps. Google selects placements and combinations automatically. For install campaigns, it recommends a daily budget of at least 50 times the target cost per install. With a $1.80 target, that's $90 a day.

**Meta and TikTok** are suitable for apps that can be explained in a short video. They need regular new creatives and reliable event tracking. Add them after the first channel has shown what a paying customer costs.

From January 2027, new TikTok app promotion campaigns created through its marketing interface for external tools have to use the automated Smart+ type.

Our comparison of the [best ad platforms for mobile apps](/blog/best-ad-platforms-for-mobile-apps) describes more channels.

## Step 5: Set the budget and bids

Begin with the number of paying customers you want to observe. With 30 customers at $20 each, you need $600. Some keywords won't produce customers, so the example plans $900 over six weeks, or about $21 a day.

A smaller test of $300 can show which keywords generate installs. It usually doesn't provide enough payments for a reliable decision.

Calculate the maximum cost per tap from your store conversion rate:

- If 50% of taps lead to an install, a $0.90 tap results in a $1.80 install.
- If 25% lead to an install, the maximum tap price for the same target is $0.45.

Start with a cautious bid. Raise it only if a relevant keyword gets too few impressions and earlier installs convert into trials.

## Step 6: Build the Apple Ads structure

Use four search campaigns so that budgets and results remain easy to compare:

- **Brand:** your app name and close variations.
- **Category:** terms for the function, such as "bird log" or "birdwatching journal."
- **Competitors:** names of similar apps. These often have lower conversion rates, so limit the budget.
- **Discovery:** broad match and Search Match to find new terms.

Use exact match in the first three campaigns. When Discovery finds a useful search, add it as an exact keyword to the suitable campaign and as a negative keyword in Discovery. This prevents both campaigns from targeting it.

This prompt helps you collect ideas:

::: prompt Find keywords for App Store ads
My app is [name]. It helps [audience] to [main benefit]. It costs [price] after a [length] trial.

Suggest 40 searches people might enter in the App Store. Group them into function, problem, competitor and too broad. For each search, explain whether the person is likely to need this app and whether they may expect a free product. Don't estimate search volume. Mark the terms I should check first in a keyword tool.
:::

Check popularity and relevance in a keyword tool before you add the terms. A detailed setup is available in our guide on [how to set up Apple Search Ads with AI](/blog/how-to-set-up-apple-search-ads-with-ai).

## Step 7: Review the campaigns before launch

Check countries, budgets, maximum bids, match types and negative keywords while the campaigns are paused. With an AI tool that can read your Apple Ads account, use this prompt:

::: prompt Review paused Apple Ads campaigns
Review the paused Apple Ads campaigns for [app]. Don't make changes.

List the countries, daily budgets, highest bids, keywords and match types. Calculate the maximum spend for seven days. Show keywords that appear in more than one campaign and terms that don't fit the app. State which settings you can't access, so that I can check them in Apple Ads.
:::

Also open the product page in each country you target. A campaign for Germany, for example, needs a German page unless your audience expects English.

## Step 8: Run a six-week test

1. **Week 1:** start Brand and Category with about $15 a day. Confirm that installs and trials appear in your revenue tool.
2. **Week 2:** add Competitors and Discovery. Review search terms and exclude unsuitable ones.
3. **Week 3:** look at the first completed trials. There aren't enough payments for large changes yet.
4. **Week 4:** compare keywords by spend, installs, trials and payments. Pause terms with around 30 installs and no trial.
5. **Week 5:** test one new first screenshot or a custom product page. Leave the other settings unchanged.
6. **Week 6:** calculate the cost per paying customer and decide whether to continue.

Trials need special attention. If your trial lasts seven days, installs from the last eight days can't show their final payment rate. Exclude them from the comparison.

::: prompt Find keywords that bring paying customers
Here's my keyword data for the last [number] weeks: spend, taps, installs, trials and trials that became payments. [paste data]

A paying customer is worth [amount]. My target cost is [amount]. Ignore trials that started in the last [trial length + 1] days. Group the keywords into raise bid, keep, lower bid and pause. Explain the calculation and the amount of data for each group. Put uncertain keywords in keep.
:::

## Step 9: Decide whether to scale

Continue if the cost per paying customer stays below your target and the first refunds and cancellations are acceptable. Raise the budget of the strongest campaign by about 20%, wait several days and check the marginal cost. New customers often become more expensive when you've already reached the most relevant searches.

Pause and review the app in these cases:

- After 20 payments, one paying customer still costs more than $25.50.
- Trials are inexpensive, but few people continue to pay.
- $200 has been spent and no trials or payments appear in the tracking system.
- Many people tap the ad, but only a few install the app.

Add a second platform once the first one is profitable or reaches its search volume limit. Install an MMP before that point so that you can compare both channels.

## Common problems

- **Apple Ads shows more installs than your revenue tool:** the systems can use different attribution windows and time zones. Compare the definitions before you search for an error.
- **The campaign receives few impressions:** the bid may be too low, or the keyword has little volume. Check relevance as well, since a higher bid doesn't always solve it.
- **Many taps lead to few installs:** compare the search term with the first screenshot, price and ratings.
- **Trials don't become payments:** read cancellation reasons and check the reminder, price and onboarding.
- **Results change after you edit a campaign:** keep changes small. Google advises collecting about 100 conversions before major edits to App campaigns.
- **Meta and Google claim the same users:** use an MMP and compare total revenue with total ad spend.

## Tools for mobile app ads

A small iPhone app doesn't need all 13 tools. One revenue tracker, one keyword tool and Apple Ads are sufficient for the first test.

::: names
:::

### For research and store pages

::: tool claude
best: Turning app reviews into messages and keyword ideas
Claude is an AI assistant for text analysis, research and planning. Developers can use it to review feedback, prepare ad concepts and evaluate exported campaign data.
Paste 80 reviews of your app and similar products and ask which needs, problems and expressions occur most often. The results can become screenshot text, search terms or video ideas. For a birdwatching app, repeated complaints about lost records could lead to a message about backup. Claude doesn't have reliable App Store search volumes, so verify each keyword elsewhere.
* **Review analysis:** groups similar feedback.
* **Copy drafts:** creates variants for screenshots and ads.
* **Data evaluation:** compares keywords from an uploaded table.
+ **Uses customer language:** results relate to real needs.
+ **Free plan:** sufficient for occasional analysis.
+ **Flexible:** supports research, text and reporting.
- **No keyword data:** estimates shouldn't be used as facts.
- **Manual input:** reviews and revenue data have to be provided.
overall: Claude is useful for preparation and analysis. Combine it with Astro or AppTweak for search data.
:::

::: tool astro
best: Affordable App Store keyword research
Astro is an App Store optimization tool for independent developers and small studios. It shows keyword popularity, difficulty, rankings and suggestions for app listings.
Use the data to separate terms for organic search from terms for ads. Relevant keywords with low difficulty can be added to your title, subtitle or keyword field. Competitive terms with clear intent are candidates for Apple Ads. The popularity value is a score and doesn't represent the exact number of searches. The subscription costs $108 a year, or $9 a month, without limits on apps or keywords.
* **Keyword popularity:** compares demand between terms.
* **Ranking difficulty:** estimates organic competition.
* **Rank tracking:** monitors your position over time.
+ **Low annual price:** suitable for a first app.
+ **Clear focus:** easier than large market intelligence platforms.
+ **Unlimited keywords:** you can research several apps.
- **No campaign management:** bids are changed elsewhere.
- **Limited market data:** larger teams may need download and revenue estimates.
overall: Astro is the best low-cost research tool for a small iPhone app. AppTweak is more suitable for teams with several markets.
:::

::: tool pickfu
best: Comparing screenshots before you pay for traffic
PickFu collects opinions from a panel of real people. You can compare app icons, screenshots, names or ad images and receive votes with written explanations.
Show 50 participants two versions of the first screenshot and ask which app they'd rather install. Read what they believe the app does. If several people think it's a game or an identification tool, the message needs work. A simple survey costs $1 per person, while a narrower audience costs extra. The result shows preference and understanding, but an App Store test is needed to measure installs.
* **Image comparison:** tests several creative options.
* **Written responses:** explain the choice.
* **Target groups:** select participants by traits and interests.
+ **Results before launch:** no app traffic is necessary.
+ **Payment per survey:** suitable for occasional tests.
+ **Clear qualitative feedback:** reveals misunderstandings.
- **Not actual user behavior:** votes can differ from installs.
- **Audience cost:** specific groups increase the price.
overall: PickFu is a practical check before you change an important screenshot. Confirm the result with store data later.
:::

### For Apple campaigns

::: tool mango
best: Creating Apple search campaigns through a chat
Punchy Mango is an AI agent for paid ads in ChatGPT, Claude or Cursor (now Grok Build). It connects to ten platforms and can create new App Store search campaigns with an app, keywords and one bid.
Provide your researched keyword list, countries and budget. The agent shows the settings before it creates a paused campaign. It can later compare spend and results and prepare images or videos for other channels. It doesn't create app install campaigns for Google, Meta or TikTok. Negative keywords and revenue tracking also require other tools, so export subscription data if you want to compare it in the chat.
* **Campaign creation:** builds App Store search campaigns from instructions.
* **Performance reports:** summarize the last 90 days or less.
* **Creative generation:** produces images, videos and voiceovers.
+ **Simple first setup:** no knowledge of the Apple Ads menus is needed.
+ **Clear approval process:** you confirm each change.
+ **Spending limit:** new accounts start at $50 a day.
- **Apple app campaigns only:** installs on other networks aren't supported.
- **No revenue connection:** it can't recognize paying customers.
overall: Punchy Mango is suitable for developers who want assistance with a first Apple campaign. Use Adapty or AppTweak for detailed optimization.
:::

::: tool appleads
best: Reaching people who search in the App Store
Apple Ads is Apple's advertising platform for apps. It offers placements in search results, on the Search and Today tabs and on product pages.
Search results are the most useful starting point because keywords show clear intent. You set a maximum bid per tap, target countries and a daily budget. The ad uses your store page, and custom product pages can present suitable screenshots for different topics. Review search terms weekly and transfer good ones to exact match. Keep other placements separate, as they reach people at an earlier stage.
* **Keyword campaigns:** support exact and broad match.
* **Search Match:** finds additional searches automatically.
* **Custom product pages:** adapt screenshots to the ad group.
+ **High installation intent:** people are already in the App Store.
+ **Good keyword control:** bids and terms are transparent.
+ **No fixed fee:** you pay for the ads.
- **No Android reach:** you need a second channel for Google Play.
- **Limited revenue data:** subscriptions require external tracking.
overall: Apple Ads should be the first channel for most new iPhone apps. Focus on a small list of relevant keywords.
:::

::: tool apptweak
best: Automating bids and comparing organic results
AppTweak is a platform for app store optimization and Apple Ads. Its Campaign Manager supports reporting, bid rules, custom product page tests and keyword management.
Rules can lower a bid when the cost per install exceeds a limit. You can also check whether your app already ranks well for a keyword before you raise the ad bid. Campaign Manager is free up to $25,000 in monthly Apple Ads spend and includes 10 rules and one seat. The broader ASO tools cost extra, starting at $79 a month with annual billing.
* **Automation rules:** adjust campaigns based on results.
* **Organic comparison:** considers rankings and paid traffic.
* **AI agents:** answer questions on app pages and ads.
+ **High free spending limit:** covers most small developers.
+ **Less manual bidding:** useful for many keywords.
+ **Room for expansion:** includes extensive market data.
- **Separate subscriptions:** ads and ASO have different plans.
- **Sufficient data needed:** rules aren't useful in the first days.
overall: AppTweak is worthwhile after about a month of campaign data. Beginners should first understand their manual results.
:::

::: tool aisfapple
best: Developers who want open-source access to Apple Ads
The Apple Ads MCP by AI Shopping Feeds is a free server that connects Apple Ads with local AI applications such as Claude Desktop, Cursor or Codex. It contains 89 tools for reports and campaign changes.
You can request poor keywords, search terms and impression share or prepare new campaigns. Safety functions include dry runs, limits for bid increases, confirmation for major actions and an audit log. A read-only mode is useful for the first weeks. You need your own Apple Ads API credentials and have to maintain the server. The project uses Apple's current Platform API.
* **Broad API access:** covers campaigns, keywords, ads and reports.
* **Read-only mode:** prevents account changes.
* **Negative keywords:** can be managed directly.
+ **Free and open source:** no subscription is required.
+ **Detailed safety settings:** reduce the risk of incorrect actions.
+ **Suitable for automation:** works with developer tools.
- **Local setup only:** it isn't ready for ChatGPT or the Claude website.
- **No commercial support:** you handle updates and errors.
overall: This server is a strong option for technical teams. Developers who don't want to maintain software should use Apple Ads or a hosted tool.
:::

### For revenue and attribution

::: tool revenuecat
best: Connecting subscriptions with their source
RevenueCat provides the infrastructure for in-app purchases and subscriptions on iOS, Android and the web. It records trials, payments, renewals and cancellations in one system.
Connect Apple Ads attribution to see revenue by campaign and other acquisition data. In the example, this reveals whether "bird log" brings more yearly subscribers than a cheaper general keyword. Integrate the SDK before you start ads, because missing attribution can't be fully added later. RevenueCat is free up to $2,500 in monthly tracked revenue and then charges 1% of the revenue it tracks.
* **Subscription management:** handles purchases across platforms.
* **Revenue charts:** show trials, conversions and retention.
* **Paywall tests:** compare offers and prices.
* **Integrations:** send events to analytics and ad platforms.
+ **Free for small apps:** fees depend on revenue.
+ **Less backend work:** covers store changes and purchase validation.
+ **Reliable basis for ad decisions:** includes later payments.
- **No ad management:** campaigns are changed in another tool.
- **Developer work required:** the SDK has to be integrated.
overall: RevenueCat is a strong standard choice for subscription apps. Set it up before the first paid install.
:::

::: tool adapty
best: Managing subscriptions and Apple Ads together
Adapty combines subscription infrastructure, paywalls, analytics and A/B tests. It also has an Ads Manager for Apple Ads that connects spend with app revenue.
This lets you evaluate a keyword by paying customers and adjust its bid in the same system. The function is particularly useful for apps that use Apple as their main channel. Adapty and RevenueCat cover the same basic area, so choose one. Compare the migration effort if your app already has active subscriptions. The service is free below $5,000 in monthly revenue and then charges 1%. The Ads Manager is an add-on for 3.5% of ad spend, free under the same limit.
* **Apple Ads Manager:** displays keyword cost and revenue.
* **Paywall Builder:** changes offers without an app update.
* **Predicted value:** estimates future customer revenue.
+ **Shorter path to decisions:** ad and payment data are together.
+ **Higher free limit:** suitable for early growth.
+ **Integrated tests:** improve trials and prices.
- **Complex migration:** switching affects active purchases.
- **Focus on Apple Ads:** other networks need separate management.
overall: Adapty is the better choice if Apple Ads will remain your most important channel. RevenueCat is suitable if you want ad-independent infrastructure.
:::

::: tool singular
best: Comparing several ad networks fairly
Singular is a mobile measurement and marketing analytics platform. It attributes installs, combines cost data from many sources and connects them with in-app events and revenue.
You need it when more than one network contributes to installs. The platform applies consistent rules, removes duplicate claims and shows return by channel. It also processes Apple's privacy-based reports. Integrate it before the second channel begins to retain a comparable period. The free plan includes 15,000 paid conversions, which is far more than the example app needs, and Growth costs $0.05 per conversion.
* **Attribution:** assigns installs to campaigns.
* **Cost aggregation:** collects spend from connected networks.
* **Fraud prevention:** identifies suspicious activity.
* **Creative reports:** compare ads across platforms.
+ **Neutral comparison:** independent of individual ad networks.
+ **Extensive free plan:** enough for many small apps.
+ **Prepared for growth:** supports complex channel mixes.
- **Technical setup:** the SDK and events need planning.
- **Unnecessary for one channel:** a subscription tool may be enough.
overall: Singular becomes important when you add Meta, Google or TikTok to Apple Ads. Prepare the integration a few weeks earlier.
:::

### For other channels and creatives

::: tool googleappcampaigns
best: Growing an Android app across Google's network
Google App campaigns promote apps on Search, Google Play, YouTube, Discover and partner websites and apps. Google combines your texts, images and videos and selects placements automatically.
You choose installs or in-app actions as the goal and set a target cost and budget. Begin with installs only if you still need event data, then test an action such as starting a trial. Connect the app through Google's analytics or a measurement partner. Avoid frequent changes during the learning phase, and upload several clear screen recordings to give the system enough material.
* **Automated placement:** reaches several Google services.
* **Action-based bidding:** optimizes for events inside the app.
* **Asset reports:** compare texts, images and videos.
+ **Large Android reach:** includes Google Play.
+ **Low creative production effort:** Google assembles the formats.
+ **Different goals:** supports installs, actions and pre-registration.
- **High recommended budget:** small tests may not learn enough.
- **Little placement control:** detailed keyword targeting isn't available.
overall: Google App campaigns are the logical first option for Android. For an iPhone app, consider them after Apple Ads.
:::

::: tool metaads
best: Apps with a benefit that is visible in a short video
Meta Ads Manager promotes apps on Facebook, Instagram and Audience Network. It uses app events and creative performance to find people who are likely to install or purchase.
Integrate the Meta SDK or an MMP before launch and send trial and purchase events. Then test several videos that show one action in the app. For the example app, a clip could show how a sighting is saved in five seconds. Meta creates interest among people who aren't searching, so expect a different conversion rate from Apple Ads. Some iPhone results are modeled.
* **App promotion campaigns:** optimize for installs or events.
* **Video testing:** compares several openings and messages.
* **Broad audiences:** use event data to find suitable people.
+ **Large reach:** goes beyond existing search demand.
+ **Many formats:** supports Reels, Stories and feed ads.
+ **Optimization for purchases:** possible with sufficient event data.
- **Continuous creative work:** ads need regular updates.
- **Less precise iPhone data:** privacy rules affect reporting.
overall: Meta is a useful second channel after you know your cost per paying customer. Don't use it to repair a weak trial or paywall.
:::

::: tool capcut
best: Editing screen recordings into app ads
CapCut edits short videos on a phone, on a computer or in a browser. It provides captions, templates, voiceovers, translation and AI tools for creating short videos.
Record the app on your phone and cut the clip to one task. Show the result first, then the steps, and add captions for people who watch without sound. An eight-second recording often explains a function better than a complex brand video. Make sure that the interface matches the current version. Music, templates and effects need a license for commercial use. The free plan covers basic editing.
* **Automatic captions:** transcribe speech and style the text.
* **Aspect ratios:** prepare vertical, square and wide videos.
* **Voiceovers:** create narration in more than 40 languages.
+ **Quick production:** suitable for frequent creative tests.
+ **Works on a phone:** record and edit in the same place.
+ **Basic functions are free:** no subscription is needed at first.
- **Recognizable templates:** ads can look similar to others.
- **License differences:** not every asset is approved for ads.
overall: CapCut is sufficient for most screen-recording ads. Use your real app and avoid effects that hide the function.
:::

## FAQ

### How much does it cost to advertise an app?

You choose the budget, but it should produce enough paying customers for a decision. The example uses $900 to aim for at least 30 payments at $20 each. Costs per install vary by country, category and platform.

### Where should I advertise a new app first?

For iPhone, start with search campaigns in Apple Ads. For Android, use Google App campaigns if you can fund the recommended daily budget. Social platforms are more suitable after tracking and conversion rates are stable.

### What is a good cost per install?

It's below the revenue you earn from an average install. Multiply the share of installers who pay by the revenue per customer after store fees. A $4 install can be profitable for one app, while $1 is too expensive for another.

### When does an app need a measurement partner?

A first test with Apple Ads usually works without one if your subscription tool records attribution. An MMP becomes important when you use several networks and need to prevent double counting.

### How long should I test app ads?

Plan about six weeks for an app with a seven-day trial. This allows time for trials to end, small adjustments and a comparison of paying customers. Longer trials require a longer test.
