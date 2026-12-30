---
title: How to create Microsoft Ads with AI
keyword: create microsoft ads with ai
kind: How to
live: 2027-01-22T06:32:00Z
desc: Create a Microsoft Ads search campaign with AI: Google import, keywords, headlines, location, tracking, budget and launch checks, plus 12 tools.
---
Microsoft Ads can reach people who search on Bing, including many who use Edge and Windows at work. This makes the platform particularly relevant for business services, professional products and local companies with commercial customers.

There are two ways to begin. If you already have a successful Google Ads campaign, you can import and check it. If you don't, AI can help you prepare a new search campaign with suitable keywords, ads and settings.

This guide covers both options and explains each step up to the first optimization. It also compares 12 tools, based on their websites, documentation and pricing pages as of December 2026.

## What you need

- **A Microsoft Advertising account:** it's free to create, and you pay for ad clicks.
- **A relevant landing page:** it should describe one service or product and include a clear contact or purchase option.
- **Access to your website:** you need it to install Microsoft's tracking tag.
- **Basic business figures:** determine your average order value, margin and conversion rate.
- **An AI assistant:** ChatGPT or Claude is sufficient for keywords and text. A connected tool can also create the campaign.

### Example used in this guide

The example is a small company near Minneapolis that repairs and calibrates scales for laboratories and pharmacies. An average order brings in $420, of which $170 remains before advertising. One in three quotes becomes an order. The first monthly budget is $600.

At least four orders are needed to cover that budget ($600 ÷ $170 = 3.5). This requires about 12 quote requests, so one request may cost up to **$50**.

## Step 1: Decide between an import and a new campaign

Use Microsoft's import if a comparable Google campaign already produces good results. It transfers campaigns, ad groups, keywords and ads.

1. Open the import function in Microsoft Advertising and select Google Ads.
2. Sign in to the Google account and choose the campaigns.
3. Use the customized options to check bids, budgets and other settings.
4. Select a single import or a daily, weekly or monthly schedule.
5. Review the imported campaign before you activate it.

A single import is usually suitable if you want to optimize Microsoft independently. A recurring import can overwrite changes you make in the Microsoft account.

::: prompt Check a Google Ads import
I imported these campaigns from Google Ads to Microsoft Ads: [names].

Compare both versions and list all differences in:
- daily budgets
- bids and bid strategies
- locations and location intent
- negative keywords
- tracking links, especially links that still contain "google"
- the import schedule and next run

Don't make changes. Mark settings you can't access and tell me where to check them.
:::

Tracking links deserve particular attention. If imported links contain `utm_source=google`, your analytics tool may assign Microsoft visitors to Google. Change the source to `bing` or use another consistent name.

If you don't have a suitable Google campaign, continue with the next step.

## Step 2: Find keywords with a clear intent

Similar searches can have very different purposes. For the calibration company, these examples show the difference:

| Search | Intent | Use |
|---|---|---|
| scale calibration service minneapolis | Wants to hire a company | Keyword |
| how to calibrate a lab scale | Wants instructions | Negative keyword |
| lab scale 0.1 mg | Wants to buy equipment | Usually negative |
| scale calibration jobs | Wants employment | Negative keyword |

Ask AI to classify searches instead of producing one long list.

::: prompt Classify searches by intent
We offer [service] for [customer group] in [area]. We don't offer: [list].

List 40 possible searches and assign them to these groups:
A: wants to hire a provider now
B: wants to do it without a provider
C: wants to buy a product
D: is looking for a job, course or definition

Create phrase and exact match keywords from group A. Organize them so one ad fits every keyword in an ad group.
Suggest negative keywords from groups B, C and D. Check whether they would block a keyword from group A.
Don't invent search volumes.
:::

For the example, two ad groups are sufficient:

- **Calibration:** scale calibration service, balance calibration near me, lab balance calibration, pharmacy scale calibration
- **Repair:** lab scale repair, analytical balance repair, industrial scale repair

Negative keywords can include *how to, DIY, jobs, course, free, bathroom, kitchen* and *jewelry*. Review every term, because a broad negative keyword can exclude relevant searches.

Use Microsoft's Keyword Planner to check search volume. A specialized local service may have few searches. This isn't a problem if one order has sufficient value, but it takes longer to collect reliable data.

## Step 3: Write responsive search ads

A responsive search ad combines several headlines and descriptions. Microsoft's specifications are:

- **Headlines:** 3 to 15, with a maximum of 30 characters each
- **Descriptions:** 2 to 4, with a maximum of 90 characters each
- **Recommended variety:** at least 8 to 10 different headlines

Each headline should add information. Cover the service, location, response time, evidence and next step instead of repeating the same keyword in slightly different forms.

::: prompt Write a responsive search ad
Create an ad for this ad group: [keywords]
Landing page: [URL or text]
Verified facts: [list]

Write 12 headlines with up to 30 characters. Cover:
- service
- location
- response time
- evidence
- price or quote
- reason to act

Write 4 descriptions with up to 90 characters. Each must make sense on its own.
Show the character count. Avoid repeated statements and check different combinations.
Don't add facts. Ask me if important information is missing.
:::

Possible headlines for the example are:

| Headline | Characters | Purpose |
|---|---|---|
| Lab Scale Calibration | 21 | Service |
| Twin Cities, On Site | 20 | Location |
| We Come to Your Lab | 19 | Process |
| Certificate the Same Day | 24 | Benefit |
| Audit Coming Up? Call Us | 24 | Reason to act |
| Quote Within One Workday | 24 | Response time |

Use claims such as "same day" only if you can fulfill them. Then add assets such as sitelinks, callouts and a phone number. They provide useful information and can increase the space your ad occupies.

## Step 4: Set the location, language and schedule

For local services, location is one of the most important settings. In the example, the campaign covers Minneapolis and St. Paul plus 40 miles.

Microsoft also asks who should be included:

- **People in your targeted locations:** suitable for companies that visit customers in a defined area.
- **People in, searching for or viewing pages about your locations:** suitable for hotels, tourism or relocation services.

The calibration company should choose the first option. Otherwise its ads may appear to someone in another state who only researches Minneapolis.

Select the language used in the ad and on the landing page. If you can answer inquiries only during business hours, set an ad schedule. For the example, this could be Monday to Friday from 7 am to 6 pm.

## Step 5: Install conversion tracking

Microsoft uses the **Universal Event Tracking tag**, or UET tag. It connects website actions with ad clicks.

1. Create the UET tag in Microsoft Advertising.
2. Add it to every page of the website, either in the head section, through a tag manager or with your website builder's integration.
3. Create a conversion goal for the most important action, such as a submitted form.
4. Add another goal for phone clicks if calls are relevant.
5. Submit a test inquiry and check whether it's recorded.

Complete this step before launch. Without conversions, you can measure clicks but not their business value. Check which consent requirements apply in your target region as well.

## Step 6: Calculate the budget and maximum bid

The example budget of $600 for 30 days equals **$20 a day**. A maximum cost per click can be calculated from the target cost per inquiry:

**Maximum cost per click = target cost per inquiry × conversion rate**

If one in 12 visitors requests a quote, the calculation is $50 ÷ 12 = **about $4.17**. A limit of $4 is therefore reasonable at the beginning.

Use manual bidding or a click-based strategy with a maximum cost per click if the account has no conversion data. Conversion-based bidding becomes more useful when enough results have been recorded. For this small campaign, review the change after approximately 15 conversions.

If the ads receive hardly any impressions, compare the bid with Microsoft's estimates. A higher bid is justified only if a better conversion rate or a higher order value supports it.

## Step 7: Create the campaign in a paused state

You can enter the prepared information in Microsoft Advertising or use a connected AI tool. Functions differ considerably between providers, so ask about unsupported settings first.

::: prompt Create a paused Microsoft search campaign
Create a search campaign in Microsoft Ads and keep it paused.

Name: Search - Calibration - Twin Cities
Budget: $20 a day
Maximum cost per click: $4
Locations: Minneapolis and St. Paul plus 40 miles, only people in the area
Schedule: Monday to Friday, 7:00 to 18:00
Ad groups and keywords: [lists]
Negative keywords: [list]
Ads: [headlines, descriptions and landing page]
Tracking: ?utm_source=bing&utm_medium=cpc&utm_campaign=calibration

First list every setting you can't create. Show a complete preview and wait for my approval.
After creation, read the campaign back and compare it with this plan.
:::

If a tool can't set the location intent, schedule or negative keywords, add them directly in Microsoft Advertising. Don't activate the campaign until all missing points are complete.

Use this checklist before launch:

- The campaign uses the correct daily budget and bid limit.
- Location includes only the intended customers.
- Keywords and negative keywords don't conflict.
- Landing pages work on desktop and mobile devices.
- The UET tag records a test conversion.
- Links contain the correct source and campaign name.
- No recurring import can overwrite the settings.

After activation, Microsoft reviews the ads. The company states that most reviews are completed within 48 hours. Contact support if an ad is still pending after two business days.

## Step 8: Review the first results

Check delivery and tracking during the first days, but wait about two weeks before you evaluate a small campaign. Then analyze the search terms.

::: prompt Analyze Microsoft Ads search terms
Analyze this search term report from the last 14 days: [attach or paste it]
Our target cost per inquiry is $50. We offer [services] in [area].

Create these groups:
1. relevant terms to add as keywords
2. irrelevant terms to exclude
3. terms with too little data
4. phrases that should be mentioned in an ad

Show clicks, cost and conversions. Explain each suggestion briefly and check negative keywords for conflicts. Don't change the account.
:::

Look for the terminology customers use. In the example, a phrase such as "balance out of tolerance" could be more relevant than a general marketing term.

Also compare results from Bing with those from search partners. If partner sites generate cost without inquiries over a sufficient period, adjust the network selection. Avoid decisions based on only one or two conversions.

## Common problems and how to fix them

- **Ads aren't shown:** check approval, campaign status, bid, budget and keyword volume. Very specific exact match keywords may have insufficient searches.
- **Ads reach the wrong region:** check the location intent setting, not just the selected cities.
- **Conversions remain at zero:** complete a test form and verify the UET tag and conversion goal.
- **Settings change unexpectedly:** look for an active Google import or automatically applied recommendations.
- **Google appears as the traffic source:** correct old UTM parameters in the final URL or tracking template.
- **Many clicks are irrelevant:** review search terms, match types and negative keywords.

## 12 AI tools for creating and managing Microsoft Ads

::: names
:::

| Tool | Best for | Starting price | Microsoft functions |
|---|---|---|---|
| Microsoft Advertising | Import and complete setup | No fee, you pay for ads | All |
| Microsoft Advertising MCP | Official data access | No price listed | Reports and analysis |
| PaidSync | Extensive campaign work by chat | Free, then $25 a month | Search and Performance Max |
| AdLoop | Local search campaigns | Free, then $39 a month | Search and tracking checks |
| Synter | Paid search with audiences | $20 a month for changes | Campaigns, keywords and audiences |
| Pipeboard | Managing Google imports | Free, then $29.90 a month | Search and import jobs |
| Jumon | Comparing Google and Microsoft | Free, then $79 a month, billed yearly | Reports and changes |
| Punchy Mango | A simple traffic campaign | Free, then $29 a month | Search campaigns for traffic |
| InsightfulPipe | Detailed permissions | $29.99 a month | 103 read and write actions |
| AdKit | Reviewing ads as drafts | $49 a month | Beta |
| Opus Growth | Search terms and rejected ads | $49 a month | Reports and approved changes |
| Opteo | Several client accounts | $129 a month | Recommendations and changes |

## Official Microsoft tools

::: tool microsoftads
best: Complete control over setup and imports
Microsoft Advertising is the central interface for all Microsoft campaigns. It includes the Google import, Keyword Planner, conversion tracking and Copilot. It's suitable for every advertiser and remains necessary even if you use external software.
You can complete all eight steps in this guide here. Copilot can suggest campaign text and answer questions, while the interface provides access to location intent, ad schedule, assets and import settings. Website-based suggestions can accelerate preparation, but check keywords and claims before use. This is the most direct option for a single campaign.
* **Google import:** transfers existing campaign structures.
* **Keyword Planner:** provides search estimates and ideas.
* **Copilot:** assists with text and setup.
* **UET management:** creates tags and conversion goals.
+ **No missing campaign settings:** external tools often have gaps.
+ **Free software:** the budget can go directly to ads.
+ **Reliable final check:** displays what's actually stored in the account.
- **Many options:** new users need time to find relevant settings.
- **Budget suggestions require review:** more spend isn't always profitable.
overall: Microsoft Advertising is the best choice for the first campaign and for imports. An additional tool is optional.
:::

::: tool microsoftadsmcp
best: Asking questions about Microsoft Ads data with official access
Microsoft Advertising MCP server connects account data with Copilot, Claude, ChatGPT and other compatible assistants. It's intended for companies and agencies that want to include Microsoft Ads in AI workflows.
After setup, you can ask about campaign performance, Performance Max or account changes. The published examples focus on analysis, so use the normal interface for the campaign creation described in Step 7. Authentication requires an app registration and technical configuration. Because the product is new, functions and setup may change. Microsoft doesn't list a separate price.
* **Conversational reports:** answer questions with current account data.
* **Account audit:** checks results and possible problems.
* **Assistant compatibility:** works with several MCP clients.
+ **Direct Microsoft connection:** no external ad platform is needed.
+ **Suitable for enterprise workflows:** can be integrated with Microsoft 365 Copilot.
+ **Low change risk:** documented use is mainly reporting.
- **Technical setup:** an administrator may be required.
- **Not intended for this guide's setup process:** campaigns need another tool.
overall: Microsoft's MCP server is useful for technical teams that need reports. Small companies should use Microsoft Advertising or a simpler connection.
:::

## Tools for building search campaigns

::: tool paidsync
best: Creating and optimizing a campaign largely in the chat
PaidSync is an AI advertising agent for several platforms. It works in its own application and in assistants such as Claude and ChatGPT. The Microsoft connection contains 173 tools, including 82 that can make changes.
It supports search and Performance Max campaigns, ads, keywords, budgets and negative keywords. That covers most of the plan in this guide. Changes are displayed before approval, and new campaigns are paused. Later, the audit ranks search terms and settings by potential savings. Free includes 30 tasks a month, and Plus costs $25 for 150 tasks.
* **Campaign creation:** covers structure, ads and keywords.
* **Ranked audit:** orders problems by financial effect.
* **Change history:** documents edits and supports undo in some cases.
* **Ad appeals:** can respond to rejected ads.
+ **Extensive Microsoft support:** one of the broadest options in this list.
+ **Affordable Plus plan:** suitable for one brand.
+ **Clear approval process:** changes are visible before execution.
- **No Shopping campaign creation:** stores have to use Microsoft directly.
- **Small free allowance:** setup and later checks can exceed it.
overall: PaidSync is the strongest choice if you want to complete most of the setup in a conversation. For local traffic analysis, compare AdLoop.
:::

::: tool adloop
best: Service companies that work in a defined area
AdLoop connects AI assistants with Google Ads, Microsoft Advertising, Reddit Ads and analytics tools. It concentrates on search advertising, tracking and controlled changes and suits freelancers, local companies and PPC managers.
It can separate clicks from people in the target area and people who only searched for it. This makes errors in Step 4 visible. AdLoop also checks the UET tag and warns if a negative keyword would block one of your own terms. It creates search campaigns only, which is sufficient for the example. Free includes one account per platform and 250 operations a month.
* **Location analysis:** distinguishes presence from interest.
* **Keyword conflict check:** prevents harmful negatives.
* **Tracking diagnosis:** combines ads and website data.
* **Budget ceiling:** restricts the values an assistant can enter.
+ **Relevant local functions:** addresses common setup errors.
+ **Strict confirmation:** changes require a click in supported apps.
+ **Free use for small accounts:** enough for a first campaign.
- **Search campaigns only:** no Performance Max creation on Microsoft.
- **Few ad platforms:** not a complete paid social solution.
overall: AdLoop is the best match for local search campaigns like the example. Choose PaidSync if you need more Microsoft campaign types.
:::

::: tool synter
best: Adding audiences to a Microsoft search campaign
Synter is an AI media buying platform with connections to more than 30 ad channels. It works through its own interface and assistants such as Claude. Its functions are aimed at marketers, developers and B2B teams.
It can create paused Microsoft campaigns, manage keywords and synchronize audiences. An audience can be used for observation first, which shows how certain groups perform without excluding others. The open source connection reads data without a fee, while write access starts at $20 a month. Prepare the campaign plan in advance and check which settings are supported.
* **Search setup:** creates campaigns, ads and keywords.
* **Audience synchronization:** transfers company or contact lists.
* **Tracking check:** reviews conversion setup before launch.
+ **Low price for write access:** suitable for one user.
+ **B2B connections:** can include CRM information.
+ **Free data access:** allows an evaluation before payment.
- **Technical presentation:** documentation requires some experience.
- **Functions vary by platform:** test the required Microsoft actions.
overall: Synter is a good option for B2B marketers who work with audience lists. For a simple local campaign, AdLoop offers clearer checks.
:::

::: tool mango
best: Launching a basic campaign without the Microsoft interface
Punchy Mango supports paid advertising on ten platforms through ChatGPT, Claude and Cursor (now Grok Build). It's designed for small companies that need campaign creation, account checks and approval in one conversation.
For Microsoft, it prepares a paused search campaign with keywords, one ad group and one ad. Further ads can be added. The available goal is traffic, so conversion-focused bidding isn't possible. Location details and negative keywords from Steps 2 and 4 should be checked in Microsoft Advertising. The tool also doesn't provide the search term report needed for Step 8.
* **Campaign proposal:** shows the main settings before creation.
* **Error check:** detects rejected ads and broken links.
* **Cross-platform overview:** compares spend and results by campaign.
+ **Simple first launch:** suitable for users without Microsoft experience.
+ **Free plan:** 15 tasks a month for one ad account.
+ **Spending limit:** initially restricts the daily amount to $50.
- **Traffic campaigns only:** less suitable for lead optimization.
- **Missing search functions:** no negatives, search terms or bid strategies.
overall: Punchy Mango is useful for a limited first test. PaidSync or AdLoop is more suitable if you want to optimize for inquiries.
:::

::: tool adkit
best: Preparing ads that colleagues need to review
AdKit manages ads on nine platforms through AI assistants. It saves proposed changes as drafts and lets teams set permissions for each ad account. It's suitable for marketers and agencies with an internal review process.
For Step 3, you can prepare responsive search ads and ask a subject specialist to check the wording. The Microsoft connection is in beta and requires Advanced Platform Access in the project settings. Image uploads aren't available for Microsoft yet, but they aren't necessary for text search ads. Single Project costs $49 a month with monthly billing.
* **Draft review:** displays proposed ads before publication.
* **Access levels:** separate reading, drafting and publishing.
* **Competitor research:** follows ads from other companies.
+ **Suitable for approvals:** colleagues can comment on the content.
+ **Several platforms included:** the same process works outside Microsoft.
+ **No charge per team member:** useful for small teams.
- **Beta status:** availability and functions may change.
- **Additional activation:** campaign work requires a project setting.
overall: AdKit is helpful if ad approval is the main difficulty. For complete Microsoft management, a mature search tool is safer.
:::

## Tools for imports, reports and optimization

::: tool pipeboard
best: Monitoring recurring imports from Google Ads
Pipeboard connects AI assistants with advertising platforms through MCP. It supports Microsoft reports and changes and provides separate controls for spending and access. Experienced advertisers and agencies are its main target group.
One important difference is access to Microsoft's import jobs. You can start an import, check its schedule and verify the result in a chat. This helps identify when a recurring job will overwrite bids or budgets. Pipeboard also creates new search campaigns. The free plan allows 30 runs a week, and Pro starts at $29.90 a month.
* **Import management:** shows and controls Google import tasks.
* **Search campaigns:** creates ads, keywords and ad groups.
* **Multiple logins:** supports more than one Microsoft connection.
+ **Specialized import support:** rarely available in comparable tools.
+ **Extensive edits:** covers creation and ongoing management.
+ **Spending restrictions:** can block changes above a defined budget.
- **Platform knowledge required:** requests should use precise terms.
- **Run limit on Free:** frequent audits require a paid plan.
overall: Pipeboard is the best option if Microsoft remains connected to a Google campaign. For an independent new campaign, compare it with PaidSync.
:::

::: tool jumon
best: Comparing Microsoft inquiries with Google inquiries
Jumon connects LinkedIn, Google, Reddit, Meta, Microsoft and Google Analytics with AI assistants. It focuses on B2B advertising and lets several people work with their existing platform permissions.
For the example company, it could compare cost per quote on Google and Microsoft over the same period. The assistant can also examine search terms and prepare changes. Users with a Viewer role can only read data. Free includes one account per platform and five users, with 50 changes in the first week and 15 in each following week. Paid plans start at $79 a month, billed yearly.
* **Platform comparison:** displays metrics in the same currency and period.
* **Role inheritance:** follows permissions from Microsoft Ads.
* **Scheduled checks:** report anomalies without changing them.
+ **Free comparison:** Google and Microsoft can be connected.
+ **Suitable for several users:** no additional account sharing is necessary.
+ **Either login method:** Microsoft or Google sign-in works.
- **Restricted write actions:** Free isn't suitable for frequent changes.
- **Large price step:** the first paid plan is billed yearly.
overall: Jumon is well suited to deciding whether Microsoft adds value to existing Google Ads. PaidSync covers more detailed Microsoft tasks.
:::

::: tool insightfulpipe
best: Restricting an AI assistant to selected Microsoft actions
InsightfulPipe connects marketing accounts with ChatGPT, Claude and Gemini. It provides reports, campaign functions and detailed access controls for teams and agencies.
There are 103 Microsoft actions, and each can be allowed or blocked. During setup, you could permit campaign creation and reports but disable functions that remove items. New campaigns are paused and are activated in Microsoft. The reports include search queries, devices, locations and change history, so the tool is also useful for Step 8. Starter costs $29.99 a month for eight accounts and one person.
* **Action controls:** define permissions by account and function.
* **Detailed reports:** cover search terms, locations and changes.
* **Campaign building:** supports search and Performance Max elements.
+ **Precise access management:** reduces unintended actions.
+ **Read and write functions:** setup and analysis use one connection.
+ **Eight accounts included:** suitable for a small agency.
- **Permission setup takes time:** many options have to be reviewed.
- **Little strategic guidance:** you provide the campaign plan.
overall: InsightfulPipe is suitable if control over permissions is a priority. Beginners who need recommendations should choose PaidSync.
:::

::: tool opusg
best: Checking search terms and rejected ads after launch
Opus Growth is a marketing assistant with connections to advertising, analytics and SEO platforms. It works in Claude, ChatGPT and other clients and is aimed at small businesses and agencies.
It supports Microsoft accounts with either a Microsoft or Google sign-in. You can ask for irrelevant search terms, find rejected ads and compare cost per conversion with other channels. Proposed changes require approval, and new campaigns are paused until you activate them. Growth costs $49 a month and includes one account per ad platform. Agency costs $99.
* **Search term review:** identifies queries for exclusion.
* **Rejection check:** lists ads with approval problems.
* **Channel comparison:** includes Google, Meta and further platforms.
+ **Flexible sign-in:** helpful if Microsoft uses a Google login.
+ **Marketing context:** ads can be analyzed with SEO and website data.
+ **Seven-day trial:** sufficient for an initial account check.
- **No permanent free plan:** costs begin after the trial.
- **One account per platform on Growth:** multiple clients need Agency.
overall: Opus Growth is a good choice if Microsoft is one part of your marketing. For Microsoft alone, AdLoop costs less.
:::

::: tool opteo
best: Regular improvements across several client accounts
Opteo is optimization software for agencies and PPC specialists. It connects Google, Microsoft, Meta, LinkedIn and TikTok accounts and generates change suggestions from performance data.
It becomes useful after Step 8, when enough data is available. You receive recommendations for bids, budgets, search terms and settings, which you can apply individually. It also detects automatic expansion and text settings that Microsoft may have enabled. Basic costs $129 a month for ten accounts and up to $25,000 in ad spend, so it exceeds the needs of the example company.
* **Prepared changes:** include data and a clear action.
* **Agent:** can prepare larger edits for review.
* **Automatic setting detection:** finds unwanted expansion.
+ **Efficient for many accounts:** important tasks appear in one queue.
+ **Adjustable optimization logic:** thresholds can be changed.
+ **Several platforms:** the same workflow applies across channels.
- **High price for one campaign:** not suitable for a $600 test budget.
- **Existing data necessary:** it provides less value at launch.
overall: Opteo is appropriate for agencies with ongoing optimization work. A single small company can use Microsoft's reports or AdLoop.
:::

## Which tool should you choose?

- **You have a successful Google campaign:** use Microsoft's import. Add Pipeboard if the import repeats regularly.
- **You need a new local campaign:** choose AdLoop for its location, tracking and keyword checks.
- **You want broad Microsoft functions in a chat:** choose PaidSync.
- **You want to compare Google and Microsoft for free:** use Jumon.
- **You only need a small traffic campaign:** Punchy Mango is sufficient.
- **You manage many client accounts:** compare Opteo and InsightfulPipe according to recommendations and permissions.

For connection instructions, see our guide to [connecting Microsoft Ads to ChatGPT or Claude](/blog/how-to-connect-microsoft-ads-to-chatgpt-or-claude).

## FAQ

### Can AI create a complete Microsoft Ads campaign?

Yes, connected tools can create campaigns, ad groups, keywords and ads. Some settings may still have to be added manually, particularly location intent, schedules or audience options. Review the campaign in Microsoft Advertising before you activate it.

### Should I import my Google Ads campaigns?

An import is useful if the Google campaign performs well and the same offer is relevant on Microsoft. Check budgets, tracking, locations and negative keywords afterward. A single import is preferable if you want to optimize both accounts separately.

### How much should I spend on Microsoft Ads?

Start with an amount that allows enough clicks for a basic evaluation. In this example, $600 at a maximum of $4 per click pays for at least 150 clicks. Your suitable budget depends on conversion rate, order value and available searches.

### How long does Microsoft take to approve an ad?

Microsoft states that most ads are reviewed within 48 hours. Check the policy message if an ad is rejected. If the review isn't finished after two business days, contact support.
