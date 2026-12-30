---
title: 13 best LinkedIn Ads MCP servers for Claude and ChatGPT
keyword: best linkedin ads mcp server
kind: Best tools
live: 2027-01-07T09:57:00Z
desc: Compare 13 LinkedIn Ads MCP servers by B2B targeting, lead form access, drafts, reporting and price, and see which one suits your team.
---
A LinkedIn Ads MCP server gives an AI assistant such as Claude or ChatGPT access to your LinkedIn ad account. You can ask which job titles clicked, compare the cost per lead of two campaigns or draft a new ad set without exporting reports from Campaign Manager.

Unlike Google, Meta and TikTok, LinkedIn doesn't offer a public server for this. Its only official integration is a read-only LinkedIn Ads plugin in ChatGPT's directory, which is in beta. If you use Claude, or if you want to change campaigns, you need a server from another provider.

This guide compares 13 of them. It looks at the points that matter most on LinkedIn: professional targeting, lead forms, drafts and the handling of personal data. The information comes from product pages, documentation and price lists available in December 2026.

## What does a LinkedIn Ads MCP server do?

MCP stands for Model Context Protocol, a standard for connecting AI apps to other software. The server translates your request into calls to LinkedIn's advertising API and returns the result to the chat.

There are two types:

- **Hosted servers** are operated by the provider. You sign in with LinkedIn and can usually start within a few minutes.
- **Self-hosted servers** run on your own computer. You need a LinkedIn Page, your own developer app and LinkedIn's approval for the Advertising API. A new app can read any number of accounts but edit only five.

Most servers report results by company, job title, industry and seniority. The more extensive ones also create ads, build audiences and retrieve leads.

## What to look for

- **Audience size checks:** LinkedIn doesn't deliver ads to audiences with fewer than 300 members. A server that counts the audience first prevents a campaign that never runs.
- **Drafts and paused campaigns:** clicks on LinkedIn are expensive, so an unreviewed launch costs more than on most platforms.
- **Handling of leads:** some servers pass names and email addresses from lead forms to the AI app, while others show only the number of leads. Decide which one your privacy rules allow.
- **Company lists:** account-based campaigns depend on uploading a list of target companies or contacts.
- **Demographic limits:** LinkedIn leaves out values with fewer than three events and rounds the rest. No server can provide exact figures for small segments.
- **Pricing model:** compare requests, tasks, credits and account limits using your real number of accounts.

## 13 best LinkedIn Ads MCP servers

::: names
:::

| Server | Best for | Starting price | Individual leads |
|---|---|---|---|
| AdPlug | B2B reporting with safe drafts | Free, then $29 a month | Check with the provider |
| Adspirer | Planning and forecasts | Free, then $49 a month | Check with the provider |
| Adwarp | Account-based marketing | Free | No lead form functions listed |
| LinkedIn Ads MCP Server | Self-hosted access | Free | No lead form functions listed |
| Pipeboard | Lead form analysis | Free, then $29.90 a month | Yes |
| Opus Growth | Sponsoring Page posts | $49 a month | Yes, with a Page role |
| Markifact | Agencies with B2B clients | $79 a month | Check with the provider |
| Supermetrics | Revenue reporting | $44 a month, billed yearly | Through your CRM |
| PaidSync | LinkedIn next to Google | Free, then $25 a month | No, count only |
| AdKit | Optimizing job titles | $29 a month, billed yearly | Check with the provider |
| Synter | Company engagement data | Free, then $20 a month | Check with the provider |
| NotFair | A free account review | Free, then $99 a month | Check with the provider |
| Punchy Mango | Small teams on several platforms | Free, then $29 a month | Yes |

## Servers with a B2B focus

::: tool adplug
best: B2B marketers who want detailed reports and controlled edits
AdPlug is a hosted connection for paid search and B2B advertising. It covers LinkedIn, Google, Meta, Microsoft and Reddit Ads, along with Search Console, Analytics, Merchant Center and HubSpot. It works with Claude, ChatGPT and other MCP clients and was founded by a performance marketing consultant.
On LinkedIn, it offers eight demographic breakdowns and can search LinkedIn's Ad Library for competitors' ads. All connections start in view-only mode. After you enable edits for LinkedIn, every change is previewed, and new campaigns are created step by step as drafts. Supported formats include document ads and Thought Leader Ads. The free plan is limited to one platform and drops to 30 requests a month after five days, so continued use realistically requires Pro.
* **Demographic reports:** break results down by professional attributes.
* **Ad Library research:** shows what other companies advertise.
* **HubSpot data:** connects campaigns with deals, from the Pro plan.
* **User logs:** record what each person's assistant did.
+ **Safe starting point:** nothing can be edited until you allow it.
+ **Unlimited ad accounts:** included on every plan.
+ **Fair price for one specialist:** Pro costs $29 for 5,000 requests a month.
- **Edit limit on Pro:** 200 changes a month.
- **Team access costs more:** three members require Max at $89.
- **No TikTok or Amazon:** the focus is on B2B channels.
overall: AdPlug is the most complete choice for teams that treat LinkedIn as a main channel. If you need Page post data or lead downloads, compare Opus Growth.
:::

::: tool adspirer
best: Estimating results before you commit a budget
Adspirer is an AI agent for planning, building and monitoring campaigns on six platforms, among them LinkedIn, Google and Meta. You can use it in ChatGPT, Claude and Slack or by email.
It has 55 LinkedIn tools and is particularly helpful before a launch. You can enter a company's website, receive a suggested target group and see its size. The forecast then estimates clicks and spend for different budgets, for example $50, $100 and $200 a day. Image, video, text and carousel campaigns are created paused. When it reviews lead campaigns, it uses the cost per lead and advises you to check tracking if no leads are recorded.
* **Budget forecasts:** compare expected results at several spending levels.
* **Audience suggestions:** derive targeting from a website.
* **Four ad formats:** image, video, text and carousel.
* **Scheduled reviews:** check active campaigns without a new prompt.
+ **Better planning data:** you can reject an unrealistic campaign early.
+ **Suitable evaluation:** long sales cycles aren't treated as failures.
+ **No card for the free plan:** all platforms are included.
- **Limited free use:** 15 tasks cover roughly one planning session.
- **Counted tasks on paid plans:** Plus includes 150 a month.
overall: Adspirer suits companies that are considering LinkedIn or launch campaigns there regularly. For daily reports, a server without task limits is more practical.
:::

::: tool adwarp
best: Account-based campaigns run by a technical team
Adwarp is an open source MCP server and command-line tool for LinkedIn and Google Ads. It works with Claude Code, Claude Desktop, Codex and Cursor and provides 38 tools, 29 of them for LinkedIn.
Its main use is reaching a defined list of companies. It creates audiences from Salesforce, HubSpot or a spreadsheet and hashes contact data on your computer before the upload. It checks the size of each audience and can create a separate ad set for every account or persona. LinkedIn campaigns are saved as drafts and go live only when you explicitly request it. A local journal records each change and its reason. You need your own LinkedIn developer app, and most setup steps take place in a terminal.
* **CRM audiences:** turn a query or list into a matched audience.
* **Matrix launch:** drafts many audience and ad combinations in one request.
* **Audience sizing:** narrows a target group before you spend money.
* **Change journal:** compares results before and after an edit.
+ **Local control:** credentials stay on your computer or in your own hosting project.
+ **No subscription:** the project is MIT licensed.
+ **Scheduled scripts:** reports and rules can run through cron.
- **Requires approval from LinkedIn:** you have to create and register an app.
- **Not suited to ChatGPT on the web:** its documentation covers developer clients.
- **Two platforms:** only LinkedIn and Google are supported.
overall: Adwarp is an excellent choice for technical teams with an account-based strategy. Marketers without developer support should use a hosted server.
:::

::: tool linkedinadsmcp
best: Developers who want to host and modify their own server
LinkedIn Ads MCP Server is an open source project by Daniel Popa, who also created AdPlug. It has 25 tools for campaigns, creatives, audiences, conversions and reports, and it's licensed under MIT.
The server runs on your computer with Node.js 18 or higher. Before you can use it, you need a LinkedIn Page, a developer app and access to the Advertising API, which usually takes one to five business days. The project includes prompts that guide Claude through the installation. It reports 15 standard metrics, including audience penetration and dwell time. It can also create, update and delete campaigns, and its instructions don't describe a preview, so configure your AI app to ask before each write action.
* **Detailed metrics:** cover reach, frequency, engagement and conversions.
* **Readable demographics:** show names instead of LinkedIn's internal IDs.
* **Campaign management:** creates, changes and deletes campaigns.
+ **Full access to the code:** you can review or extend it.
+ **No additional company:** data moves between LinkedIn and your computer.
+ **Automatic token renewal:** you don't have to sign in every time.
- **No documented approval step:** a mistaken delete request is a real risk.
- **Limited project activity:** updates depend on one maintainer.
- **Restricted editing at first:** new LinkedIn apps can change five accounts.
overall: This project suits developers with a test account and a clear reason to self-host. Everyone else will reach the same goal faster with AdPlug.
:::

## Servers for campaigns and lead generation

These hosted tools cover several ad platforms and can create LinkedIn campaigns.

::: tool pipeboard
best: Analyzing lead form responses in the chat
Pipeboard connects AI assistants to 11 ad platforms and provides more than 50 tools for LinkedIn. It's aimed at experienced advertisers and agencies that want extensive control.
In addition to lead numbers, it can retrieve the answers from LinkedIn lead forms. The assistant could, for example, sort 80 leads by company type or show which industry provides the most suitable contacts. Because the responses contain personal data, define who may use this function. Pipeboard supports single image, carousel and dynamic ads, retargeting and conversions. Ads are created as drafts, and a dry run shows a change before it's sent.
* **Lead retrieval:** reads the submitted form answers.
* **Audience management:** includes retargeting and matched audiences.
* **Conversion tools:** connect campaigns with tracked actions.
* **Read-only tokens:** limit access for reporting, from the Pro plan.
+ **Lead quality analysis:** goes beyond the cost per lead.
+ **Unlimited runs:** included from $29.90 a month.
+ **Many other platforms:** the same account works for Google, Meta and Reddit.
- **Personal data in the chat:** requires an internal rule.
- **Three account slots on Pro:** each additional one costs $10.
- **No strategic recommendations:** you decide what to analyze.
overall: Pipeboard is a strong option for lead generation teams with LinkedIn experience. Choose PaidSync if individual contact details shouldn't reach the AI.
:::

::: tool opusg
best: Turning successful Page posts into ads
Opus Growth is a hosted MCP server for ten ad platforms, analytics tools and websites. It's used by businesses and agencies in ChatGPT, Claude, Grok and other AI apps.
Its LinkedIn functions include organic Page data for the past 12 months. You can identify the posts with the best engagement and sponsor one of them. It also creates text ads, counts the audience and displays LinkedIn's suggested bid range. New items are saved as drafts and activated individually. If you have the required Page role, you can download leads with their contact details. Audiences and lead forms have to be created in Campaign Manager.
* **Organic post analysis:** finds content that has already received attention.
* **Bid guidance:** shows the range LinkedIn recommends.
* **Lead download:** exports submissions from existing forms.
+ **Uses existing content:** reduces the need for new creatives.
+ **Unlimited requests:** suitable for frequent analysis.
+ **Team permissions:** included on all paid plans.
- **No new audiences or forms:** part of the setup remains manual.
- **Three activation steps:** campaign, ad set and ad are launched separately.
- **Subscription required:** there's a 7-day trial but no free version.
overall: Opus Growth is a good fit for companies that publish regularly on LinkedIn. For complex targeting, use AdPlug, Adwarp or Markifact.
:::

::: tool markifact
best: Agencies that compare several B2B clients
Markifact is a platform for AI agents and automated marketing workflows. It supports 14 ad platforms and connects to CRMs, analytics, spreadsheets and Slack.
You can compare LinkedIn accounts in one request, for example to find the client whose cost per lead increased most during the last week. It creates single image, video, carousel, text and Spotlight ads and can attach an existing lead form. Changes wait for your approval in the chat or in Slack. Workflows can repeat the comparison every Monday and save the result to a spreadsheet or presentation. The Pro plan includes 3,000 credits, and each report or change uses one.
* **Multi-account reports:** show several clients in one answer.
* **Five ad formats:** cover the most common campaign types.
* **Client agents:** store separate instructions and account access.
* **Google Slides reports:** create a presentation from current data.
+ **Automation included:** recurring work doesn't depend on a prompt.
+ **Approval by a manager:** requests can be answered in Slack.
+ **Unlimited ad accounts:** costs don't rise with each client.
- **Lead forms must already exist:** we found no function for creating them.
- **One seat on Pro:** the plan with ten seats costs $249 a month.
overall: Markifact is a good investment for agencies with recurring LinkedIn work. A company with one account rarely needs this scope.
:::

::: tool mango
best: Small teams that use LinkedIn alongside other platforms
Punchy Mango supports LinkedIn and nine other ad platforms from ChatGPT, Claude or Cursor (now Grok Build). In addition to managing campaigns, the AI agent can generate images, videos and voiceovers.
It isn't a B2B specialist. For LinkedIn, it creates campaigns for sales, leads, traffic and video views, always paused, and shows basic results for the last 90 days. It can create a lead form and list the people who submitted it, but LinkedIn doesn't allow outside tools to prefill those forms. Its account check is useful for a small team without daily monitoring. It finds rejected ads, broken landing page links and tracking problems. Note the daily limit of $50 at the start, which may be low for LinkedIn. The owner can raise it on the website.
* **Account check:** examines ads, links and tracking.
* **Lead forms:** creates forms and displays submissions.
* **Image generation:** produces ad visuals in the chat.
+ **Approval for every change:** prevents unreviewed spending.
+ **One tool for ten platforms:** useful with limited time.
+ **Free entry:** 15 tasks a month are enough to check one account.
- **No company or customer lists:** it isn't suitable for account-based marketing.
- **No demographic reports:** results aren't split by job title or company.
- **No A/B tests or team logins:** larger teams need another tool.
overall: Punchy Mango is suitable for small businesses that test LinkedIn next to other channels. Teams with a serious B2B program should choose a specialist.
:::

## Servers for reporting and optimization

::: tool supermetrics
best: Showing which campaigns contributed to closed deals
Supermetrics connects marketing and sales data with AI assistants, dashboards, spreadsheets and warehouses. LinkedIn Ads, HubSpot and other CRM systems are among its sources.
It can compare LinkedIn campaigns with won deals in your CRM. This changes the evaluation if one campaign produces 60 leads without a customer and another produces 11 leads with three customers. Reports can be broken down by title, seniority, industry, company and company size. Changes are also possible once an administrator enables them for an account, with approval levels and caps on budget moves. LinkedIn and one CRM already use both data sources of the Starter plan.
* **Revenue analysis:** connects spend with pipeline and deals.
* **Professional breakdowns:** cover five types of company and role data.
* **Supermetrics Studio:** creates dashboards that sales and marketing can share.
+ **Meaningful B2B metrics:** supports decisions beyond the lead stage.
+ **Controlled changes:** permissions, limits and history are included.
+ **AI chats don't use credits:** questions in Claude or ChatGPT are free of that limit.
- **Restricted entry plan:** one user and two accounts per source.
- **Depends on CRM quality:** incomplete deal data limits the analysis.
overall: Supermetrics is the right choice if you have to justify LinkedIn spending with revenue. It offers little advantage without a CRM.
:::

::: tool paidsync
best: Comparing LinkedIn and Google leads without sharing contact data
PaidSync is an AI agent for 14 marketing platforms. It works in its own app, Claude and ChatGPT and has 37 tools for LinkedIn.
You can compare the cost per lead on LinkedIn and Google in one report and break LinkedIn results down by title, company, seniority and industry. It creates drafts for campaigns, lead forms and company lists. The assistant receives the number of leads but not names or email addresses, which simplifies privacy decisions. Media uploads are sent to LinkedIn immediately, without a draft stage, and nothing can be deleted. The free plan includes 30 tasks a month, and Plus includes 150 for $25.
* **Lead form creation:** prepares new forms from the chat.
* **Company list upload:** supports account-based targeting.
* **Findings by cost:** rank problems across connected platforms.
+ **Contact data stays out of the chat:** only totals are displayed.
+ **Inexpensive paid plan:** lower than most tools with write access.
+ **Efficient task model:** four look-ups count as one task.
- **No contact or website audiences:** only company lists are available.
- **Single user up to Pro:** teams need the $249 plan.
overall: PaidSync is a good fit for smaller B2B teams that use Google and LinkedIn. Choose Pipeboard if you want to evaluate individual leads.
:::

::: tool adkit
best: Excluding job titles that cost money without producing leads
AdKit is an ad management workspace for nine platforms with an MCP connection for AI agents. It includes draft review, competitor tracking and a library of ads.
A practical LinkedIn use is a monthly review of job titles. The assistant lists titles with clicks but no leads and drafts the exclusions, which you review in AdKit. It can also monitor pacing. LinkedIn may spend up to 50% more than your daily budget on a single day, and campaigns stop when a lifetime budget is used. For both cases, AdKit can prepare a pause or a restart. New projects allow publishing, so choose drafts only if a person should have the final decision.
* **Title-level analysis:** compares spend, clicks and leads.
* **Draft exclusions:** collect targeting changes for review.
* **Competitor alerts:** cover new LinkedIn ads.
+ **Visible review step:** colleagues can check changes outside the chat.
+ **Unlimited members:** reviewers don't need paid seats.
+ **No task limit:** reports and drafts are included.
- **Paid after 7 days:** both plans start with a trial.
- **Default needs changing:** publishing is enabled at first.
overall: AdKit is well suited to improving active campaigns as a team. It provides less support for audience planning than Adspirer.
:::

::: tool synter
best: Sharing company engagement data with sales
Synter gives AI assistants access to more than 30 ad platforms. It offers an open source MCP server, plugins for Claude and Grok and its own campaign workspace.
It can retrieve LinkedIn's company engagement report, which shows the companies that saw your ads and how they reacted. Sales teams can compare it with their target accounts and prioritize outreach. Reading data from your own accounts is free. Creating paused campaigns, syncing audiences and changing budgets require Solo at $20 a month. Synter has fewer LinkedIn-specific functions than Adspirer or Pipeboard.
* **Company engagement report:** identifies interested organizations.
* **Audience sync:** transfers lists from HubSpot or Attio.
* **Paused campaigns:** remain inactive until approval.
+ **Free reporting:** the open source version has no subscription.
+ **Affordable write access:** the lowest paid price among the hosted servers here.
+ **Many additional channels:** includes connected TV and programmatic advertising.
- **Smaller LinkedIn toolset:** less choice in formats and analysis.
- **More seats cost more:** the Team plan is $149 a month.
overall: Synter is useful if sales and marketing work from the same account list. For detailed campaign creation, choose Adspirer or Pipeboard.
:::

::: tool notfair
best: Reviewing an account within a free trial week
NotFair is an ad connector for Claude, ChatGPT, Codex and Cursor that covers eight platforms. It has 43 tools for LinkedIn and also supports Google Analytics and Search Console.
The first seven days have no usage limit, which is sufficient for a full review of an account you've recently taken over. You can analyze results by company and industry and prepare changes as drafts. NotFair stages each edit for approval and records it afterwards. After the first week, the free plan includes 300 operations a month and two ad accounts shared across platforms. The undo function is described for supported Google Ads changes, so don't rely on it for LinkedIn.
* **Company and industry reports:** show who responds to your ads.
* **Staged edits:** display the account, item and new value.
* **Server-side checks:** reject bids and budgets outside the limits.
+ **Extensive trial:** all functions are available without a card.
+ **Ongoing free allowance:** higher than most free plans here.
+ **No developer app:** you sign in on LinkedIn's page.
- **Google receives more features:** change analysis and undo aren't documented for LinkedIn.
- **Higher paid price:** Growth costs $99 a month, or $950 a year.
overall: NotFair is a sensible starting point for an account review at no cost. For continuous LinkedIn work, compare the price with AdPlug and Pipeboard.
:::

## How to choose a LinkedIn Ads MCP server

- **Reports and careful edits:** AdPlug.
- **Budget planning:** Adspirer.
- **A defined list of target companies:** Adwarp for technical teams, PaidSync or Synter without your own developer app.
- **Lead evaluation:** Pipeboard for individual responses, Supermetrics for a comparison with CRM deals.
- **Organic content:** Opus Growth.
- **Several clients:** Markifact for automation or AdKit for shared drafts.
- **LinkedIn as one of several channels:** Punchy Mango for creatives and simple campaigns, PaidSync for analysis.
- **Read-only answers in ChatGPT:** start with LinkedIn's own plugin.

Connect a LinkedIn user with the Viewer role first and test two or three typical questions. If you later allow changes, compare the safeguards in our guide to [AI ad tools with human approval](/blog/best-ai-ad-tools-with-human-approval-built-in). The permissions and setup steps are explained in [how to connect LinkedIn Ads to ChatGPT or Claude](/blog/how-to-connect-linkedin-ads-to-chatgpt-or-claude).

## FAQ

### Is there an official LinkedIn Ads MCP server?

LinkedIn doesn't offer a public one. It has a read-only LinkedIn Ads plugin in ChatGPT's directory. PaidSync has reported a limited beta for approved developers, but LinkedIn's public documentation doesn't mention it.

### Is there a free LinkedIn Ads MCP server?

Yes. Adwarp and the LinkedIn Ads MCP Server project are open source, but both require your own LinkedIn developer app. Synter offers free reporting, and AdPlug, Adspirer, Pipeboard, PaidSync, NotFair and Punchy Mango have limited free plans.

### Can Claude create LinkedIn ads?

Yes, with a server that has write access. Most tools in this list save new campaigns as drafts or in a paused state. You also need the Campaign Manager role on the ad account and a suitable role on the LinkedIn Page.

### Can an AI assistant read my LinkedIn leads?

Pipeboard, Opus Growth and Punchy Mango can show individual lead form submissions, provided you have the required permissions. PaidSync shows only the number of leads. Check your company's privacy rules before you send contact details to an AI app.

### How accurate are job title reports?

They're useful for larger trends but not for individual clicks. LinkedIn omits segments with fewer than three events and approximates the remaining values. Combine several weeks of data before you exclude a title.
