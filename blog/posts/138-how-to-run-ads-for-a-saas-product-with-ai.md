---
title: How to run ads for a SaaS product with AI
keyword: run saas ads with ai
kind: How to
live: 2027-02-09T06:33:00Z
desc: Learn how to run SaaS ads with AI, from customer payback and search keywords to tracking paid users and a six-week test plan, with 13 useful tools.
---
Ads for a SaaS product are harder to judge than ads for an online store. A visitor starts a trial today, but you may not know for two or three weeks whether that person becomes a paying customer.

AI can help with keyword research, ad copy, campaign setup and analysis. It can't decide what a customer is worth to you, and it will optimize for the wrong users if the ad platform only sees trial sign-ups.

This guide shows how to calculate an acceptable customer cost, choose the first channel, measure activated and paid users and run a six-week test. At the end, you'll find 13 tools for the individual steps.

## What you need before you start

- **A working product with paying customers.** With fewer than about ten, interviews and direct outreach usually teach you more than ads.
- **Your trial figures.** You need the share of trials that become paying customers and the average time they stay.
- **A landing page** that shows the product, the price and the next step.
- **Conversion tracking** and access to your billing data.
- **A test budget for at least six weeks.** The example below uses $60 a day.

Paid ads are often a poor fit for products that cost less than about $10 a month, because the click price leaves little room. They're also difficult if your category has no name yet and nobody searches for it. Enterprise software with yearly contracts needs a different plan with target accounts and sales calls. Our list of [Metadata.io alternatives](/blog/best-metadata-io-alternatives) covers tools for that case.

## Step 1: Calculate what a customer may cost

Use the payback period: the number of months until a customer's margin has covered the cost of winning them.

The examples in this guide use scheduling software for restaurants. It costs $59 a month and has a 14-day trial without a credit card. After hosting, support and payment fees, $47 a month remains.

| Step | Assumption | Cost |
|---|---|---|
| Click on a search ad | $3.50 | $3.50 |
| Trial | 8% of visitors sign up | About $44 |
| Paying customer | 10% of trials convert | About $437 |
| Payback | $47 margin a month | About 9 months |

The click price and sign-up rate are within the ranges the agency WebFX gives for 2026: $2 to $4 for an average Google search click and 5% to 10% for B2B service conversions. For trials without a credit card, ChartMogul's analysis of 200 B2B products from January 2026 calls 4% to 6% good and 10% to 15% great. Replace all of these with your own numbers as soon as you can.

As a general guide:

- **3 to 6 months:** strong, there's room to increase the budget.
- **Around 12 months:** acceptable if customers stay and you can finance the wait.
- **More than 18 months:** too long for most small companies.

The table also shows where improvements matter. If the click becomes $0.50 cheaper, the customer costs about $62 less. If the trial conversion rate falls from 10% to 5%, the customer cost doubles to about $875. Better onboarding can therefore help more than better ads.

::: prompt Calculate my payback period
I sell software by subscription. Ask me for these figures one at a time and don't estimate any without telling me:

- price per month and the margin after hosting, support and fees
- share of trials that became paying customers in the last six months
- average time a customer stays
- share of visitors who start a trial
- cost per click in my market, if known

Calculate the cost per trial, the cost per customer and the payback in months. Show the result for my real trial conversion rate, half of it and double. Then explain which figure has the largest effect and which ones are assumptions.
:::

## Step 2: Choose the first channel

For most SaaS products with an established category, begin with Google Search. It reaches people who are already looking for a solution.

- **LinkedIn:** suitable if the buyer has a clear job title and the contract value is high. WebFX gives $5 to $10 as a typical click price, which is too expensive for the $59 product in our example.
- **Reddit:** suitable if your buyers discuss their work in specific communities. It's usually a second channel.
- **Meta:** useful for retargeting and for products with a broad audience, such as tools for freelancers.

Run one channel until you can assess it. Splitting a small budget over three platforms gives each too little data.

## Step 3: Select keywords by intent

Group searches by what the person wants. Start with the first two groups:

1. **Category searches:** "restaurant scheduling app" or "staff rota software". These people are looking for a product.
2. **Competitor searches:** "[competitor] alternative" or "[competitor] pricing". Volume is low, but many of these users want to switch. Send them to a fair comparison page.
3. **Problem searches:** "how to make a staff schedule". Clicks are cheaper, but many people want a free template. Blog articles are often a better way to reach them.

Use phrase and exact match at the beginning. Typical negative keywords for SaaS are `free`, `template`, `excel`, `jobs`, `login`, `tutorial` and `support`. "Login" matters in particular, because these users already have an account somewhere. Think before you block `free` if you offer a free plan.

::: prompt Find keywords for my software
I want to run a Google Search campaign for [product and link]. It's for [type of company] and costs [price].

Read the website and suggest keywords in two groups: people looking for this type of software, and people looking for an alternative to [competitors]. Use only phrase and exact match, with no more than 10 keywords per group.

Then list negative keywords for existing users, job seekers, students and people looking for templates. Mark any negative that could block a real customer. State clearly which volumes and click prices are estimates. Don't change anything in my account.
:::

Compare the suggestions with Google Keyword Planner. If your main search terms have only 40 searches a month together, a budget of $1,800 can't be spent sensibly.

## Step 4: Track activation and payment

This is the most important step. If trials are your only conversion, Google looks for people who start trials. That includes students, competitors and users who never return.

Measure three events:

1. **Trial started.** Mark the event as a key event in Google Analytics and import it into Google Ads. According to Google, you need Admin access in Google Ads and Edit access in Analytics. The import can take 24 to 48 hours to appear.
2. **Product activated.** Choose the action that shows a user has understood the value. In the scheduling example, it's publishing the first schedule. It usually happens in the first two days, so the signal arrives quickly.
3. **Subscription paid.** Save the Google click ID with the sign-up and send it back when the customer pays. Google's method is called **enhanced conversions for leads** and can also match hashed email addresses. The click ID must be less than 90 days old.

If your developer built an upload in the past, check that it still works. Since June 15, 2026, Google requires these uploads to go through its Data Manager API. Older scripts for the Google Ads API may have stopped.

Set activation as the primary conversion once it happens often enough. Use paid subscriptions to judge the campaign. This table shows why cost per trial alone can mislead:

| Keyword | Trials | Cost per trial | Activated | Cost per activated user |
|---|---|---|---|---|
| Scheduling template | 14 | $19 | 1 | $266 |
| Restaurant scheduling app | 13 | $51 | 9 | About $74 |

The first keyword looks cheaper but brings hardly any real users.

## Step 5: Write ads and landing pages

Create one landing page for each keyword group. A person who compares products needs different information from someone who sees your category for the first time.

Place these elements at the top of the page:

- what the software does and for whom
- a screenshot of the actual product
- the price, or at least the starting price
- the trial terms, such as "14 days, no card required"

Support tickets, cancellation reasons and sales calls are good sources for ad copy, since they contain the words your customers use. Remove names and personal data before you give them to an AI app.

::: prompt Write SaaS search ads from customer language
Here are [number] support messages and cancellation reasons without personal data: [text]

Find the problems customers mention most often and quote their typical wording. Then write 15 headlines of up to 30 characters and 4 descriptions of up to 90 characters for the keyword group [group].

Use only features and prices from this page: [link]. Mention the trial terms in at least two lines. Show character counts and mark every claim you can't verify.
:::

## Step 6: Set the budget and launch

At $60 a day, Google can charge up to 30.4 times the daily budget per month, or $1,824. Based on the assumptions in Step 1, this buys about 520 clicks, 42 trials and four customers.

Four customers aren't enough to compare keywords. If half of the trials activate the product, you get about 21 activated users, which is a much better basis. With less than $30 a day, choose a narrower market, such as scheduling software for one type of restaurant.

Before you switch the campaign on:

1. Create one campaign with two ad groups: category and competitor searches.
2. Turn off the Display Network and decide whether you want search partners.
3. Keep the campaign paused and complete a trial sign-up through your own tagged link.
4. Check that the trial appears in your database with its source and click ID.

For the campaign settings in detail, see [how to build a Google search campaign with AI](/blog/how-to-build-a-google-search-campaign-with-ai).

## Step 7: Review the campaign for six weeks

With a 14-day trial, someone who clicks on day 28 can't become a customer before day 42. A decision after 30 days would ignore nearly half of the users.

- **Week 1:** read the search terms every day and exclude unsuitable ones. Don't change anything else.
- **Week 2:** check the landing page. If fewer than 3% of visitors start a trial, compare the page with the search terms.
- **Weeks 3 and 4:** the first trials end. Ask users who left what they expected from the product.
- **Week 5:** pause keywords that bring trials but no activation, and move their budget.
- **Week 6:** count paying customers and calculate the payback again with real figures.

::: prompt Review my SaaS campaign
Compare all keywords of the last [number] days by spend, trials, activated users and paying customers. I'm attaching the activation and payment data from our system: [data]

Calculate the cost per activated user for each keyword. Ignore users whose 14-day trial hasn't ended when you calculate paid conversion. Point out where the data is too small for a decision.

Suggest up to three changes and explain the reason for each. Don't apply them until I agree.
:::

## Common problems with SaaS campaigns

- **$500 spent and fewer than five trials:** the searches don't match the offer, or the page is unclear. Pause and review both.
- **Twenty trials and no activation:** stop the ads and watch several new users try the product. The onboarding needs work.
- **Many trials from students or competitors:** optimize for activation and exclude more search terms.
- **Payback above 18 months after six weeks:** test a higher price, a yearly plan or a trial with a credit card. In ChartMogul's data, trials with a card converted more than five times as often, but expect fewer sign-ups.
- **Payback below nine months:** raise the budget by about 20% every two weeks while the result holds.

## 13 tools for running SaaS ads

You don't need all of these. The selection is grouped by task and based on each company's website, documentation and pricing page, read in December 2026.

::: names
:::

## Tools for managing campaigns

::: tool mango
best: Founders who want to create campaigns from an AI app
Punchy Mango connects ChatGPT, Claude or Cursor (now Grok Build) to ten ad platforms. It's meant for small teams that manage ads alongside other work.
For this guide, it can create a paused Google Search campaign from your product details, check for broken landing pages and tracking errors and compare results by campaign and ad. It can also prepare images and campaigns for LinkedIn, Meta or Reddit if you add a channel later. Two parts of Step 3 and Step 7 aren't covered: it doesn't show search terms and can't add negative keywords. Use Google Ads or Opus Growth for those.
* **Campaign setup:** drafts keywords, ads and budget for your approval.
* **Account check:** finds rejected ads, dead links and missing tracking.
* **Creative tools:** makes images and videos for social campaigns.
* **Spending limit:** restricts the daily budget per ad account.
+ **Approval before changes:** new campaigns stay paused until you decide.
+ **Several channels:** one connection for search and social ads.
+ **Free to test:** up to 15 tasks a month for one ad account.
- **No search term management:** a second tool is necessary for Google.
- **No upload of paying customers:** payment data must reach Google another way.
overall: Punchy Mango is helpful for setup and for later tests on social platforms. It shouldn't be the only tool for a Google Search campaign.
:::

::: tool googleads
best: Reaching people who are searching for your type of software
Google Ads is the platform where the search campaign runs. You need it regardless of which AI tool you add.
For SaaS, check the list of conversions first. Only trials or, better, activated users should be marked as primary. If a page view counts as a conversion, automatic bidding optimizes for the wrong goal. Google's AI features can suggest keywords and texts and answer questions about the account. Review recommendations to raise the budget or expand keywords carefully, since you have little data in the first weeks.
* **Search campaigns:** show ads for selected terms.
* **Conversion import:** accepts Analytics events and offline payments.
* **Search terms report:** lists actual searches.
* **Ask Advisor:** explains results and settings in supported accounts.
+ **High intent:** reaches people at the time of research.
+ **Complete control:** all settings and reports are available.
- **Complex interface:** wrong defaults are easy to overlook.
- **Competitive prices:** established software categories can be expensive.
overall: Google Ads is the right first channel for most SaaS products with existing demand. Use the other tools to set it up and review it.
:::

::: tool opusg
best: Reviewing search terms from an AI chat
Opus Growth is an MCP server that connects advertising, analytics and SEO accounts to ChatGPT, Claude, Cursor and other AI apps.
It covers the most frequent task of the first week. You can ask which searches cost money without a trial, and it prepares negative keywords for your approval. Because Google Analytics and Search Console can be connected too, you can also compare paid and organic results for the same term. That helps software companies avoid paying for searches they already win. It costs $49 a month for one ad account per platform.
* **Search term analysis:** finds irrelevant queries and their cost.
* **Change preview:** shows negatives and match types before applying them.
* **Analytics data:** adds behavior after the click.
* **Several ad platforms:** can include Meta, LinkedIn or Reddit later.
+ **Negative keywords in chat:** not every ad connector offers this.
+ **Trial without a card:** seven days with your own account.
- **No free plan:** you pay from the second week.
- **No image or video creation:** creatives need another tool.
overall: Opus Growth is a strong choice if Google Search is your main channel. For a single small campaign, the reports in Google Ads may be enough.
:::

::: tool trueclicks
best: A free technical check of the search account
TrueClicks is audit and management software for Google and Microsoft Ads. It compares an account with more than 100 best practices and gives it a score.
Connect it before launch and again after a few weeks. It can find broken links, conflicting settings, budget limits and structural errors that a founder may overlook. The free plan covers ad spend of up to $50,000 a month, far above the budget in our example. Findings still need context. The tool can't know that trials from last week may turn into customers later.
* **Account score:** summarizes the state of the account.
* **Prioritized findings:** explain issues and possible effects.
* **Bulk fixes:** correct similar errors together.
* **AI access:** answers questions through an MCP connection.
+ **Free for small budgets:** all important checks are included.
+ **Independent view:** complements Google's own recommendations.
- **Technical language:** some findings require PPC knowledge.
- **Only search platforms:** it doesn't audit LinkedIn or Reddit.
overall: TrueClicks is worth connecting for any SaaS company with a Google Ads account. Work on errors first and don't chase the score itself.
:::

::: tool notfair
best: Measuring the effect of a campaign change
NotFair connects Claude, ChatGPT and other AI agents to Google Ads, Meta, LinkedIn, Reddit and further platforms. It's especially detailed for Google Ads.
It records changes and compares results before and after. In a SaaS account, where the effect appears with a delay, that log prevents wrong conclusions. If you paused a keyword two weeks ago, you can ask what happened to trials since then. Many Google changes can be undone. With only a few trials a week, a difference may still be coincidence, so look at clicks and activation as well.
* **Change history:** keeps a record of decisions and results.
* **Search term tools:** finds and applies negative keywords.
* **Batch changes:** handles several edits in one approval.
* **Undo:** reverses supported Google Ads changes.
+ **Good fit for long sales cycles:** past changes remain traceable.
+ **Free plan:** 300 operations a month after an unlimited first week.
- **High next price:** Growth costs $99 a month, or $950 a year.
- **Technical answers:** results are easier to use with some PPC knowledge.
overall: NotFair is a good alternative to Opus Growth if a change history matters to you. The free plan is enough to test one small account.
:::

## Tools for research, pages and copy

::: tool keywordplanner
best: Checking demand before you spend money
Keyword Planner belongs to Google Ads and is used for keyword research. It suggests related searches and shows estimated volumes and click prices for a country or region.
Use it in Step 1 for a realistic click price and in Step 3 to see whether people search for your category at all. Enter your own keywords as well as the website of a competitor. In accounts with little spend, volumes may appear only as broad ranges. The tool doesn't know your product, so sort the suggestions by intent yourself or with an AI assistant.
* **Search volume:** estimates monthly demand by location.
* **Bid ranges:** show typical prices for the top of the page.
* **Website input:** suggests keywords from any URL.
* **Forecast:** estimates clicks and costs for a list.
+ **Free:** you need only a Google Ads account.
+ **Data from Google:** covers the channel you plan to use.
- **Billing setup required:** you have to complete the account first.
- **Broad estimates:** don't treat forecasts as targets.
overall: Keyword Planner should be the first tool for every new SaaS search campaign. It also shows early whether a market is too small.
:::

::: tool semrush
best: Researching competitors' paid keywords
Semrush collects data on search visibility and on competitors' marketing. Its Advertising Toolkit is a separate product for Google and Meta ads.
For SaaS companies, it's most useful in established categories. You can look up which keywords a competitor buys, how its ads are written and which terms it has used for a long time. A keyword that several rivals pay for over months is worth testing, although it doesn't prove a profit. The toolkit can also draft campaigns with negative keywords. It costs $99 a month, so a single month of research may be enough.
* **Competitor keywords:** shows estimated paid search terms.
* **Ad examples:** collects current and past text ads.
* **Campaign assistant:** creates a draft from your website.
* **Negative suggestions:** finds terms to exclude.
+ **Useful for competitor campaigns:** shows how others position themselves.
+ **Trial available:** seven days to test the toolkit.
- **Separate price:** SEO plans don't replace the Advertising Toolkit.
- **Estimated data:** small competitors may be missing.
overall: Semrush is a good short-term purchase before launch. A continuous subscription is worthwhile only if you check competitors regularly.
:::

::: tool webflow
best: Building landing pages without a developer
Webflow is a visual website builder and content management system. Marketing teams can create, duplicate and publish pages without using engineering time.
That's valuable in Step 5, where each keyword group needs its own page. Build one good page with screenshot, price and trial form, then copy it for competitor searches and adjust the text. Webflow also connects to Claude, so an AI assistant can prepare a first version. If your current website already lets you duplicate pages, stay with it. A complete website move would only delay the campaign.
* **Visual editor:** controls layout and content in the browser.
* **Reusable components:** keep prices and forms consistent.
* **AI connection:** creates and edits content by instruction.
* **Hosting:** publishes pages directly.
+ **Independent of releases:** pages don't wait for product development.
+ **Affordable start:** a free plan, and Basic from $15 a month billed yearly.
- **Learning effort:** the editor has many options.
- **Limited use without a Webflow site:** separate domains complicate tracking.
overall: Webflow suits SaaS teams that publish pages often. For a single test page, use the system you already have.
:::

::: tool claude
best: Analyzing customer feedback and preparing ad copy
Claude is an AI assistant that works with long documents and can connect to other software. It's useful for the text and analysis work around a campaign.
You can provide support messages, reviews and call notes and ask for repeated problems and wording. Claude can then write headlines, compare a landing page with the ad and calculate payback scenarios. To see live campaign figures, it needs a connection to your ad account, for example through one of the tools below. Always check features and prices in the copy, because the assistant may describe functions you don't offer.
* **Long inputs:** processes many tickets or documents together.
* **Files and tables:** calculates results from an export.
* **Connectors:** link ad accounts, CRM or website tools.
* **Projects:** keep product facts and rules in one place.
+ **Versatile:** helps in almost every step of this guide.
+ **Free version:** sufficient for a first plan, with usage limits.
- **No own market data:** search volumes need another source.
- **Verification needed:** claims and calculations must be reviewed.
overall: Claude is a good general assistant for a small SaaS team. ChatGPT can do the same work if you already use it.
:::

## Tools for measuring trials and customers

::: tool googleanalytics
best: Counting trials and activated users for free
Google Analytics measures visits and actions on a website or in an app. For a SaaS campaign, it's the simplest way to record the first two events in Step 4.
Define one event for a started trial and one for activation, mark them as key events and import them into Google Ads. Then create a funnel with visit, trial and activation. It shows at which step users leave and whether paid visitors behave differently from organic ones. Subscriptions that are charged later on your server aren't recorded automatically. Your developer has to send them or compare them in the billing system.
* **Key events:** mark the actions that matter.
* **Funnel exploration:** shows losses between steps.
* **Traffic sources:** compare campaigns and channels.
* **Google Ads link:** shares conversions and audiences.
+ **No cost:** the standard version is free.
+ **Direct import:** no additional tool between Analytics and Google Ads.
- **Setup errors are common:** test each event yourself.
- **Payment data is missing:** server events need development work.
overall: Google Analytics is sufficient for a first campaign. Keep the setup limited to the few events you use for decisions.
:::

::: tool clarity
best: Seeing why visitors don't start a trial
Microsoft Clarity records website sessions and creates heatmaps. It helps you understand a low sign-up rate that Analytics can only report as a number.
In week 2, filter for visitors from the campaign and watch ten to twenty sessions. Look for people who search for the price, abandon the form or don't scroll to the product screenshot. Clarity's AI can summarize several sessions. Be careful inside your application, because screens may contain customer data. Limit recording to the public website or mask sensitive fields, and mention the tool in your privacy notice.
* **Session recordings:** show clicks, scrolling and pauses.
* **Heatmaps:** reveal which parts receive attention.
* **Filters:** separate paid visitors from other traffic.
* **AI summaries:** describe repeated behavior.
+ **Free without a paid tier:** suitable for every budget.
+ **Quick to install:** one tag on the website.
- **Privacy work:** masking and consent need to be checked.
- **Time for review:** individual recordings can be misleading.
overall: Use Clarity if visitors arrive but don't sign up. It's one of the best free additions to a SaaS landing page.
:::

::: tool hubspot
best: Products sold through a demo or sales call
HubSpot is a CRM with marketing and sales tools. It stores contacts, their source and the deals that follow.
If your sales process includes a demo, activation in the product isn't the only important step. HubSpot can show which campaign brought a contact and whether the deal was won. The free tools for up to two users are enough to begin. Starter costs from $20 a month per seat, while Professional starts at $800 a month billed yearly plus a $3,000 setup fee. For a pure self-service product, billing data and a spreadsheet usually do the same job.
* **Contact source:** records the ad or channel.
* **Deal stages:** show progress from demo to contract.
* **Ad connections:** link Google, Meta, LinkedIn and other accounts.
* **Email follow-up:** contacts users during the trial.
+ **Ads and sales together:** no manual matching of leads and deals.
+ **Free entry:** suitable for the first campaigns.
- **Expensive automation:** important functions require Professional.
- **Maintenance:** sales has to keep deal stages current.
overall: HubSpot makes sense for SaaS with personal sales contact. Self-service products can wait until the number of leads requires a CRM.
:::

::: tool redditads
best: A second channel for products with active communities
Reddit Ads Manager lets you advertise in selected communities and to people with certain interests. The software is free, and you pay for the ads.
It can suit developer tools, software for specific professions and products people compare in forums. For our restaurant example, communities for owners and managers would be the starting point. Describe the product plainly and answer questions in the comments, because users react critically to generic advertising. Reddit usually brings fewer direct trials than search. Test it after you know your activation rate from Google.
* **Community targeting:** selects relevant subreddits.
* **Keyword and interest targeting:** reaches related discussions.
* **Conversion tracking:** measures sign-ups through a pixel.
* **Max campaigns:** automate targeting and creative where available.
+ **Specific audiences:** many professions have active communities.
+ **Direct feedback:** comments reveal objections and missing features.
- **Lower purchase intent:** people aren't searching for software at that moment.
- **Active support needed:** unanswered criticism remains visible below the ad.
overall: Reddit Ads is a reasonable second test after search. LinkedIn is the better option if job titles matter more than interests.
:::

## Which tools should you start with?

- **Without a tool budget:** Google Ads, Keyword Planner, Google Analytics, Clarity and TrueClicks. A free AI assistant can help with copy.
- **For regular search term work:** add Opus Growth, or NotFair if you want a history of changes.
- **For setup across search and social:** Punchy Mango, combined with search term reviews in Google Ads.
- **If sales calls are part of the process:** HubSpot's free tools.
- **If trials don't activate:** pause new tools and ads and improve the onboarding first.

## FAQ

### How much should a SaaS company spend on ads?

Plan enough for about 20 activated users in the test period. In the example above, that means around $1,800 a month at $3.50 per click. Your amount depends on click price, sign-up rate and activation rate.

### Which ad platform is best for SaaS?

Google Search is usually the best start if people already search for your category. LinkedIn suits expensive products for clear job titles. Reddit and Meta can add demand once your tracking works.

### What is a good cost per trial?

There's no general value. A trial for $50 can be better than one for $20 if more users activate and pay. Compare cost per activated user and payback period.

### Should I ask for a credit card before the trial?

A card requirement normally reduces sign-ups and increases the share of trials that become paying customers. Compare the final cost per customer and not only the conversion rate.

### Can AI manage SaaS ads on its own?

It can handle research, drafts, routine checks and approved changes. You still need to define the target cost, provide activation and payment data and review the claims. Without these inputs, automated decisions rely on trial numbers alone.
