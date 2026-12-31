---
title: 13 best Google Ads MCP servers, free and paid
keyword: best google ads mcp server
kind: Best tools
live: 2027-01-05T08:50:00Z
desc: Compare 13 Google Ads MCP servers, including Google's official version, by search term analysis, campaign creation, approvals, undo, setup and price.
---
A Google Ads MCP server connects your account to an AI assistant such as ChatGPT, Claude or Cursor. You can use it to analyze search terms, explain changes in cost or prepare campaign edits in plain language.

Google provides an official open source server, and it's an excellent source for detailed reports. It can't create campaigns or change bids and budgets, however. Advertisers who want to manage an account from the chat need one of the independent servers.

Below, we compare 13 options for reporting, audits, daily optimization and campaign creation. The assessment draws on Google's developer guide, public repositories, product documentation and current pricing pages from December 2026.

## What does a Google Ads MCP server do?

The Model Context Protocol, or MCP, gives AI apps a standard way to use external tools. A Google Ads server offers functions such as retrieving a search term report, checking keyword ideas or updating a daily budget. The assistant selects the function and explains the result.

The server defines the limits. Google's version concentrates on reports and a small number of additions, while other products can manage Search, Shopping, Performance Max and Demand Gen campaigns. The AI model alone can't perform a task that the server doesn't provide.

If you have already selected a product and need setup instructions, see our guide on [connecting Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt).

## What to look for

- **Search term access:** you should be able to see which searches triggered your ads, what they cost and whether they converted.
- **Validation before changes:** the best servers test a request with Google or show a before-and-after comparison.
- **Undo and change history:** these functions make it easier to correct an unsuitable bid or budget change.
- **Campaign types:** Search is widely supported. Check Performance Max, Shopping and Demand Gen separately.
- **Tracking analysis:** performance advice is unreliable if conversions are missing or counted twice.
- **Setup effort:** hosted services use a Google sign-in. Self-hosted servers require a Google Cloud project and Python.

Some older tutorials still ask for a developer token. Google discontinued these tokens on September 9, 2026. API access now depends on the Google Cloud project.

## 13 best Google Ads MCP servers

::: names
:::

| Server | Campaign creation | Main strength | Free option |
|---|---|---|---|
| Punchy Mango | Search only | Simple management for beginners | 15 tasks a month |
| Google Ads MCP server | No | Flexible official reports | Open source |
| mcp-google-ads by cohnen | No | Simple read-only code | Open source |
| TrueClicks | No | Automated audits | Up to $50,000 monthly spend |
| NotFair | Yes | Measuring and undoing changes | 300 operations a month |
| AdLoop | Yes | Conversion tracking checks | One account per platform |
| Optmyzr | Through its platform | Rules and agency approvals | 14-day trial |
| PaidSync | Yes | Broad range of actions | 30 tasks a month |
| Pipeboard | Yes | Detailed bidding options | 30 runs a week |
| Adspirer | Yes | Keyword research and campaign setup | 15 tasks a month |
| groas | Yes | Prepaid use and undo | No |
| Opus Growth | Yes | Search term reviews | 7-day trial |
| Superscale | Not a focus | Google and Meta for stores | 3 credits a day |

## Servers for small businesses and online stores

::: tool mango
best: Beginners with one or two simple search campaigns
Punchy Mango connects Google Ads and nine other ad platforms to ChatGPT, Claude and Cursor (now Grok Build). It uses plain requests and a limited set of actions for owners of small businesses.
On Google, it can create paused search campaigns, compare spend and results for up to 90 days, and check for rejected ads, broken links and tracking problems. All changes need approval, and the daily limit for an account starts at $50. The main limitation is keyword optimization: search term reports, negative keywords and bid strategies aren't available. The words in an existing live Google ad can't be edited either.
* **Search campaign setup:** prepares keywords, ads and a daily budget.
* **Problem detection:** highlights issues that stop ads from running.
* **Cross-channel comparison:** adds results from Meta, TikTok and other platforms.
+ **Simple for beginners:** no knowledge of Google Ads Query Language is needed.
+ **Protected budget:** only the owner can increase the daily limit on the website.
+ **Free account available:** useful for checking one small campaign.
- **No search term management:** irrelevant traffic must be handled in Google Ads.
- **Search only:** Shopping, Performance Max and Display campaigns can't be created.
- **Personal login only:** a colleague can't approve changes separately.
overall: Punchy Mango can cover the basics for a small advertiser with several channels. If Google Search is your main source of customers, choose Opus Growth or NotFair.
:::

::: tool superscale
best: Ecommerce teams that advertise on Google and Meta
Superscale is an ecommerce advertising platform with creative production, analytics and campaign actions. It connects with Claude, ChatGPT and Grok.
For Google Ads, it reads keywords, search terms and impression share and suggests changes to bids, budgets, keywords or negatives. Each suggestion appears as a card and is published only after confirmation. You can also compare Google and Meta results with store revenue. Superscale isn't as specialized in Google Ads as PaidSync or Optmyzr. Its value is greatest when the same team also produces ads for Meta.
* **Search performance:** checks keywords, terms and lost impression share.
* **Publishing cards:** displays a proposed edit for confirmation.
* **Creative production:** develops static and video ads.
+ **Two key channels for stores:** compares search demand and paid social.
+ **Free drafts:** preparing an account change doesn't use credits.
+ **Unlimited people:** team size doesn't affect the price.
- **Less detailed Google controls:** complex accounts need a specialist.
- **Credits for creative work:** generation uses the monthly allowance.
overall: Superscale is practical for stores with Google and Meta campaigns. A business that only uses Google Search should choose a dedicated PPC tool.
:::

## Official and open source servers

::: tool googlemcp
best: Technical teams that need flexible reports from an official source
The Google Ads MCP server is an open source project maintained by Google. It runs locally or on Google Cloud and connects MCP-compatible AI apps to the Google Ads API.
The assistant can write detailed queries across campaigns, search terms, conversions and other account data. Changes are limited to assets, video uploads, labels, negative keywords and shared negative lists. The server first validates a proposed change and applies it only after confirmation. A read-only mode is also available. For installation, you need Python 3.11 or later and a Google Cloud project. Production accounts require Explorer, Basic or Standard API access.
* **Custom reports:** retrieves combinations that aren't available in standard tables.
* **Propose-and-confirm process:** checks supported edits in two steps.
* **Audit log:** records tool calls when configured.
* **Remote deployment:** can be shared through Google Cloud Run.
+ **No license fee:** the source code is available free of charge.
+ **Direct data processing:** no separate ads platform receives the account data.
+ **Active documentation:** Google describes setup and permissions in detail.
- **No core campaign edits:** budgets, bids and status can't be changed.
- **Developer setup:** maintenance is your responsibility.
overall: Google's server is the best option for analysts who want control over data access. Choose NotFair, AdLoop or PaidSync if you also need to manage campaigns.
:::

::: tool cohnenmcp
best: Developers who want a small codebase to study or adapt
The mcp-google-ads project by cohnen is an independent open source server written in Python. It became popular before Google released its own version and has more than 700 stars on GitHub.
Its scope is intentionally simple. The server lists accounts, runs Google Ads queries and returns campaign or keyword data without editing functions. The documentation includes useful prompt examples. The project hasn't been updated recently, though, and its setup guide still refers to the discontinued developer token. Review current issues and authentication requirements before you rely on it. Google's server covers the same reporting purpose with active maintenance.
* **Query tool:** accepts requests in Google Ads Query Language.
* **Account overview:** lists the accounts available to your credentials.
* **Prompt examples:** demonstrates common reporting questions.
+ **Read-only design:** it can't change the ad account.
+ **Compact source code:** easier to understand than a large platform.
+ **Free use:** suitable for experiments and training.
- **Outdated instructions:** token information no longer reflects Google's process.
- **Uncertain maintenance:** new API versions may cause problems.
overall: This project remains useful as a technical reference. For a new production setup, use Google's official server.
:::

## Servers for audits and performance improvement

::: tool trueclicks
best: Consistent Google Ads audits with a generous free plan
TrueClicks is an audit and budget monitoring platform for PPC teams. Its MCP server connects the results of more than 150 checks with ChatGPT, Claude and Copilot.
A general AI model may set different thresholds each time you request an audit. TrueClicks uses predefined checks and gives the assistant the finished findings. It covers landing page errors, conflicting negatives, search term waste and budget pacing. In Google Ads, supported changes can be made after approval. This makes it a useful starting point before you select a more extensive management tool, especially since it's free up to $50,000 in monthly spend.
* **Landing page monitoring:** detects unavailable destination pages.
* **N-gram analysis:** groups costly words across many search terms.
* **Budget forecasts:** compares expected and planned spend.
* **Account score:** documents progress over several months.
+ **Repeatable audits:** the same rules are applied to every account.
+ **Unlimited users and accounts:** the limit is based on ad spend.
+ **Live data included:** findings can be checked against current results.
- **Not a campaign builder:** new structures have to be created elsewhere.
- **High first paid tier:** pricing starts at $249 above the free spend limit.
overall: TrueClicks is the best first tool for an account with unclear problems. Teams that need frequent edits can add PaidSync or Pipeboard.
:::

::: tool notfair
best: Tracking whether an optimization improved performance
NotFair is an ads agent and MCP server for several platforms, with particularly strong Google Ads support. It provides 121 Google Ads tools for analysis, campaign creation, keywords, bids and budgets.
The review doesn't end when a change is applied. NotFair records the previous value and later compares results before and after. Supported Google Ads changes can also be reversed. For example, you can check two weeks after a bid reduction whether cost per lead improved or conversion volume fell. This is more informative than a simple activity log, but small accounts need enough data for a meaningful comparison.
* **Impact measurement:** evaluates performance after an edit.
* **Undo function:** restores common bid, budget, keyword and status changes.
* **Change comparison:** shows current and proposed values before approval.
* **Search term review:** identifies irrelevant queries and prepares negatives.
+ **Encourages systematic work:** decisions can be reviewed later.
+ **Free plan for two accounts:** 300 operations a month after the first week.
+ **Unlimited operations on Growth:** suitable for regular optimization.
- **Large step to the paid plan:** Growth costs $99 with monthly billing.
- **Results need interpretation:** seasonality can influence before-and-after comparisons.
overall: NotFair is our recommendation for businesses that optimize Google Ads every week. Occasional users may prefer groas because it has no subscription.
:::

::: tool adloop
best: Finding conversion tracking problems before changing campaigns
AdLoop connects Google Ads with Analytics, Tag Manager, Search Console and Merchant Center. It's available as a hosted service in Germany and as an open source server.
The assistant can use several sources to investigate a sudden fall in conversions. It can check whether the campaign lost traffic, the website stopped receiving visits or a tag no longer works. AdLoop also creates Search, Shopping, Performance Max and Demand Gen campaigns. Proposed changes are validated and then approved through a separate card, so a reply in the chat isn't sufficient. This additional step makes frequent small edits slower but improves control.
* **Tracking diagnosis:** compares ads, analytics and tag information.
* **Campaign creation:** prepares paused campaigns for several Google networks.
* **Negative keyword conflicts:** warns if an exclusion would block an active keyword.
* **Budget limits:** defines a maximum for account changes.
+ **Approval outside the AI response:** the assistant can't confirm its own proposal.
+ **Hosted or self-hosted:** teams can choose the operating model.
+ **Permanent free plan:** includes one account per supported platform.
- **Limits on Free:** 250 ad operations a month and a daily maximum apply.
- **No Meta or TikTok campaigns:** social teams need another connection.
overall: AdLoop is an excellent choice if you doubt the conversion data. Teams that mainly want fast bulk edits should consider PaidSync or Optmyzr.
:::

## Servers for campaign management

::: tool paidsync
best: Extensive Google Ads management in ChatGPT or Claude
PaidSync is an AI platform for ads, analytics and related marketing data. It lists 198 tools for Google Ads, including 121 with write access.
The functions cover Search, Shopping, Performance Max, Display and Demand Gen. A new campaign is first submitted as a test request, which helps detect invalid settings. Budget changes above 50% need an additional confirmation. PaidSync supports manager accounts and several Google logins, so agencies can work across clients. The assistant offers fewer fixed recommendations than TrueClicks, but it can carry out more of the resulting work.
* **Campaign editing:** manages structure, targeting, bids and assets.
* **Validation requests:** checks a new campaign before creation.
* **Merchant Center tools:** investigates product feed errors.
* **Manager account support:** accesses linked client accounts.
+ **Large range of actions:** reduces the need to switch to Google Ads.
+ **Additional check for large budgets:** protects against significant input errors.
+ **Moderate entry price:** Plus costs $25 for 150 tasks a month.
- **Task allowance:** detailed analysis and many edits can use it quickly.
- **AI app settings matter:** configure approvals in ChatGPT or Claude as well.
overall: PaidSync is a strong solution for advertisers who want to do most Google Ads work by chat. TrueClicks is sufficient if you only need an audit.
:::

::: tool pipeboard
best: Specialists who want direct control over bidding
Pipeboard provides an MCP connection for Google Ads and ten other ad platforms. The Google server contains 74 tools and is intended for users who already know how campaigns should be structured.
It supports all common bid strategies, Keyword Planner, custom queries and several campaign types. You can, for example, switch selected campaigns to a target CPA or retrieve impression share by week. New campaigns are paused, while changes to active campaigns take effect after execution. A read-only token is therefore useful during the first evaluation. Compared with Adspirer, Pipeboard offers less preparation but no monthly task limit on paid plans.
* **Bid strategies:** changes target CPA, target ROAS and other settings.
* **Custom queries:** creates reports with selected fields.
* **Keyword Planner:** provides search volume and bid estimates.
+ **Direct and flexible:** works well with precise instructions.
+ **Unlimited runs from Pro:** detailed research doesn't increase the cost.
+ **Microsoft Ads available:** search teams can manage both networks.
- **Limited guidance:** it doesn't provide a fixed optimization process.
- **Free usage is restricted:** complex analysis can use several of the 30 weekly runs.
overall: Pipeboard is suited to experienced Google Ads managers. Less experienced users should consider Adspirer or Opus Growth.
:::

::: tool adspirer
best: Researching and building new Google Ads campaigns
Adspirer is an advertising agent available in ChatGPT, Claude and other apps. It combines Google Ads management with a structured process for planning campaigns.
Before it creates a Search campaign, it retrieves keyword volume and bid estimates and develops ad groups and copy. It also supports Performance Max, Display, YouTube, Demand Gen and Shopping. For regional businesses with low search volume, the documentation says it provides the best available keywords and marks the limited data. The finished campaign remains paused. Since one build uses 8 to 12 tasks, Plus is more suitable for several launches a month than for constant reporting.
* **Keyword research:** uses Google's search volume and cost data.
* **Campaign structure:** creates ad groups based on search intent.
* **Performance Max search terms:** makes more search data available for review.
* **Scheduled monitoring:** checks results without a new request.
+ **Helpful for new campaigns:** covers research, copy and settings.
+ **Several Google networks:** goes beyond Search.
+ **Easy to add:** official listings are available in major AI apps.
- **Small free allowance:** 15 tasks usually cover one campaign build.
- **Active account limits:** check the plan before managing several clients.
overall: Adspirer is the best server here for turning a business brief into a campaign. For continuing analysis without task limits, Pipeboard is more economical.
:::

::: tool groas
best: Paying for individual Google Ads projects
groas connects Google Ads and other marketing accounts to AI assistants without a monthly subscription. You buy credits and see the expected number before a job starts.
The server is read-only by default. After you allow changes, it can manage keywords, bids, budgets, negatives and ads and create Search, Performance Max, Demand Gen and Shopping campaigns. Many supported Google Ads edits can be undone in one step. An optional autopilot can work continuously within defined limits, but it isn't required. Images and videos for visual campaign types have to be provided by you.
* **Permission option:** separates analysis from account changes.
* **Campaign creation:** covers the main Google Ads formats.
* **Change log:** documents automated actions and reasons.
+ **No subscription:** inactive periods don't create a fixed cost.
+ **Undo support:** common edits can be reversed.
+ **Unlimited accounts:** agencies can use one credit balance.
- **Payment card required:** there's no unlimited free test.
- **Changing monthly costs:** frequent tasks require close monitoring.
overall: groas is a good option for occasional optimization projects. Businesses with weekly activity can plan costs more easily with NotFair or AdLoop.
:::

::: tool optmyzr
best: Agencies with documented Google Ads processes
Optmyzr is a professional PPC platform with automation, audits, reporting and budget tools. Its MCP server makes these functions available to ChatGPT, Claude and other assistants.
The assistant can explain performance changes using the change log, benchmark data and competitor information. It can also read a prepared list of edits, such as several hundred negative keywords, and assign them to the correct campaigns. Every proposed change remains subject to Optmyzr's review and policy settings. This process is valuable for agencies in which one person prepares changes and another approves them, but it's extensive for a small account.
* **Cause analysis:** connects account changes with results.
* **Industry benchmarks:** places performance in context.
* **Bulk preparation:** converts spreadsheets into proposed edits.
* **Rule Engine:** automates recurring conditions and actions.
+ **Strong approval process:** proposals can be edited before they're applied.
+ **Suitable for large accounts:** handles detailed search structures.
+ **Reporting included:** agencies can use fewer separate products.
- **Price depends on spend:** the subscription becomes more expensive with growth.
- **Training required:** rules and policies need careful setup.
overall: Optmyzr is the most suitable option for established PPC agencies. A single small business can meet its needs with a simpler server.
:::

::: tool opusg
best: Reviewing search terms with careful recommendations
Opus Growth provides AI access to Google Ads, analytics, tag management and website tools. It's designed for marketers who want help with optimization but still want to confirm each change.
For search campaigns, it separates clearly irrelevant terms from terms that require a decision. If you sell used products, for example, the word "used" shouldn't be excluded automatically. The assistant also checks conversion tracking before it describes spend as wasted. You can add up to 5,000 negative keywords in one request, create experiments and download lead form submissions. Pro supports one Google Ads account, so agencies need the higher plan.
* **Search term categories:** distinguishes clear exclusions from uncertain ones.
* **Experiments:** tests campaign changes against a control version.
* **PDF reports:** summarizes results for managers or clients.
+ **Considers tracking quality:** avoids conclusions from incomplete conversion data.
+ **Large negative keyword updates:** helpful for accounts with a long history.
+ **European hosting:** relevant for companies with data location requirements.
- **One account on Pro:** additional Google Ads accounts require Agency.
- **No free plan:** you have seven days to evaluate it.
overall: Opus Growth is recommended for marketers who want to improve existing search campaigns with guidance. For detailed control of every setting, choose PaidSync.
:::

## How to choose a Google Ads MCP server

Start with the problem you want to solve:

- **You need detailed reports and have technical support:** Google's official server.
- **You don't know why performance is weak:** TrueClicks.
- **You want to measure the effect of changes:** NotFair.
- **You suspect missing or duplicate conversions:** AdLoop.
- **You launch new campaigns regularly:** Adspirer.
- **You want extensive control from the chat:** PaidSync or Pipeboard.
- **You manage many clients with an approval process:** Optmyzr.
- **You work on Google Ads only occasionally:** groas.
- **You run a simple campaign and several other channels:** Punchy Mango.

Before you grant write access, ask for spend, conversions and search terms for the last 30 days and compare them with Google Ads. Then test one reversible change, such as adding a negative keyword to a small campaign. Check the change history to confirm that only the approved action was completed.

You can combine a read-only audit server with a management server. Avoid two servers with write access, because responsibilities and change records become unclear. For products that work outside AI chats, see our comparison of [AI PPC management tools](/blog/best-ai-ppc-management-tools).

## FAQ

### Is there an official Google Ads MCP server?

Yes. Google maintains an open source server and provides documentation for local and Google Cloud installations. It focuses on reports, assets, labels and negative keywords.

### Do I still need a Google Ads developer token?

No. Google discontinued developer tokens on September 9, 2026. For a self-hosted server, you need a Google Cloud project with the correct Google Ads API access level. Hosted services handle this for you.

### Can Claude or ChatGPT change my Google Ads budget?

Yes, if the connected server supports budget changes. Google's official server doesn't. Require confirmation and check whether the proposed amount is daily, monthly or shared by several campaigns.

### What is the best free Google Ads MCP server?

For technical reporting, use Google's server. For hosted audits, TrueClicks has the most generous free plan based on spend. NotFair and AdLoop also offer free plans that include account changes.

### Can an MCP server find wasted ad spend?

It can identify search terms with high costs and no conversions, unavailable landing pages and budget problems. These results still need review, since a search term may have too little data or contribute to later sales. Check conversion tracking before you exclude it.
