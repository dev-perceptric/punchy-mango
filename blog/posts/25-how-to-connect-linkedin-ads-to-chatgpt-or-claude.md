---
title: How to connect LinkedIn Ads to ChatGPT or Claude
keyword: connect linkedin ads to chatgpt
kind: How to
live: 2027-01-02T08:11:00Z
desc: Connect LinkedIn Ads to ChatGPT or Claude step by step: the two permissions you need, prompts to start with, LinkedIn's data limits and 12 tools compared.
---
LinkedIn clicks are expensive, so it matters which job titles, companies and forms your budget goes to. Campaign Manager holds that information, but getting it out often means several reports and an export. Once your account is connected to ChatGPT or Claude, you can ask for it in a sentence.

LinkedIn makes the connection slightly harder than Google or Meta does. Its official integration is read-only and exists only in ChatGPT, creating ads requires two separate permissions, and its demographic reports leave out small numbers.

This guide covers the official option, the setup, a first report and change, and the most common errors. It then compares 12 tools that connect LinkedIn Ads to an AI assistant.

## Which connection options does LinkedIn offer?

- **LinkedIn's own plugin:** ChatGPT's plugin directory includes a LinkedIn Ads plugin in beta. It shows your ad accounts, ad sets and results. It can't change anything, and there's no equivalent for Claude.
- **A third-party tool:** the products in this guide already have access to LinkedIn's advertising API. You sign in with LinkedIn, choose an ad account and use the tool from Claude or ChatGPT.
- **Your own integration:** you can apply for LinkedIn's advertising API. Approval takes time, and the first access level only allows editing on up to five ad accounts.

LinkedIn doesn't have a public MCP server, which is what Google, Meta and TikTok use to connect to several AI apps. PaidSync has reported an early test for approved developers but found nothing about it in LinkedIn's documentation as of December 25, 2026.

If you use ChatGPT and only need answers, start with the official plugin. For Claude, or for any kind of change, you need a third-party tool.

## What you need before you start

- **A role on the ad account:** Viewer is enough for reports. Creating and editing campaigns requires Campaign Manager or higher.
- **A role on the LinkedIn Page:** needed to create ads, sponsor posts and download leads.
- **An account with a connection tool:** most tools below have a free plan or a trial.
- **An AI app:** Claude's free plan allows one custom connector. In ChatGPT, the plugin directory is available on every plan.

## Step 1: Check both LinkedIn permissions

The first permission belongs to the **ad account** and is assigned in Campaign Manager:

- **Viewer:** sees campaigns and reports
- **Creative manager:** edits ads only
- **Campaign manager:** creates and edits campaigns and ads
- **Account manager:** does the same and also manages people and settings
- **Billing admin:** has all of these rights and controls the payment method

The second belongs to your **LinkedIn Page**. Ads are published in the name of a Page, so the person who connects the tool also needs to be a Super admin, Content admin or Sponsored Content poster there. Downloading leads from forms requires a Page role as well.

The two are often managed by different departments. If marketing controls the ad account and HR controls the Page, request both at the same time. Otherwise reports will work and the first attempt to create an ad will fail.

## Step 2: Connect LinkedIn to the tool

1. Create an account with the tool you've chosen.
2. Select LinkedIn Ads from its list of platforms.
3. Sign in on LinkedIn's own page and accept the requested access.
4. Choose the ad account. Compare the account number and not only the name, especially if your company or agency has several accounts with similar names.

If you only plan to read reports, connect a LinkedIn user with the Viewer role. LinkedIn then grants reading rights only, whatever the tool asks for.

## Step 3: Add the tool to Claude or ChatGPT

**In Claude:**

1. Open Customize, then Connectors.
2. Search for the tool by name and connect it.
3. If it isn't listed, choose Add custom connector and paste the address from the tool's website.
4. Sign in to the tool when Claude asks you to.

**In ChatGPT:**

1. Open Plugins and search for the tool.
2. Install it and sign in.
3. If it isn't listed, click the plus button and choose Add custom MCP server. According to OpenAI, this option is available on the web for Business, Enterprise and Edu workspaces.

The ChatGPT screens are the same for every ad platform. Our guide to [connecting Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt) describes them in more detail.

## Step 4: Agree on names and check the connection

LinkedIn renamed its campaign levels. The former campaign group is now a **campaign**, and the former campaign is now an **ad set**. Many tools still use the older terms, so a request to pause "the campaign" can affect the wrong level.

Start the conversation with this prompt, or save it in your project instructions:

::: prompt Check the account and the naming
Use LinkedIn's current names in this chat. A campaign is the top level, an ad set sits inside a campaign, and ads sit inside an ad set. If your tool returns "campaign group", call it a campaign. If it returns "campaign", call it an ad set.

List the LinkedIn ad accounts you can access with their ID, currency and spend for the last 7 days. Then tell me which kinds of changes you're able to make.

Before any change, show me the level, the name, the ID, the current value and the new value, and wait for my approval.
:::

Compare the spend figure with Campaign Manager. If it matches, the right account is connected.

## Step 5: Ask for a first report

A useful first report shows which professional groups generate cost without leads:

::: prompt Spend without leads by job title
For [ad account], use the last 90 days as one period. Don't add up daily rows.

1. Show impressions, clicks, leads and cost per lead by job title.
2. List the titles with the highest spend and no leads.
3. Repeat the analysis by seniority and company size.
4. State how much of the total spend and leads is missing from these tables because of LinkedIn's privacy thresholds.

Suggest exclusions with a reason for each. Don't apply them.
:::

Other questions that suit LinkedIn data:

- **Form completion:** how many people opened the lead form without submitting it, by ad set?
- **Frequency:** how often has each target company list seen the ads this month?
- **Lead quality:** which campaigns produced leads that became customers? This requires a tool that also reads your CRM, or an export you add to the chat.

## Step 6: Make a small, reversible change

Begin with one change you can easily check, such as pausing a single ad or lowering one budget. Ask the assistant to state the current and the new value, approve it, and then open Campaign Manager to confirm that only the intended item changed. Keep approval required in your AI app until you've done this for each type of change you plan to delegate.

## How to read LinkedIn's demographic data

Reports by job title, company or seniority follow rules that an AI assistant won't always mention:

- **Delay:** the data appears after 24 to 48 hours, so yesterday's figures are incomplete.
- **Minimum of three:** values with fewer than three events are left out.
- **Top 100 only:** LinkedIn returns up to 100 values per ad and day.
- **Daily rows don't add up:** small values are removed each day, so a sum of days is too low. Request the full period instead.

If a job title report shows 40 leads and the campaign shows 61, the difference is usually explained by these rules and not by a tracking error.

## Budget and audience minimums

- **Daily budget:** at least $10 per ad set, or $30 per campaign if LinkedIn shares one budget between ad sets.
- **Lifetime budget:** at least $100.
- **Audience size:** at least 300 people. LinkedIn recommends more than 50,000.
- **Review time:** submit ads about 48 hours before you need them.

These are technical minimums. With $10 a day, it can take weeks to collect enough leads for a decision, so it's usually better to concentrate the budget on one audience and one offer first.

## Common problems and fixes

- **Reports work, but creating an ad fails:** the connected user has no role on the LinkedIn Page. Add one and reconnect.
- **The ad account isn't listed:** the user you signed in with has no access to it, or you signed in with a different LinkedIn profile.
- **Leads are counted, but names are missing:** either the Page role is missing or the tool deliberately doesn't show personal data.
- **Spend is higher than the daily budget:** LinkedIn can spend up to 50% more than the daily budget on a single day.

## 12 tools that connect LinkedIn Ads to ChatGPT or Claude

The reviews are based on what each company publishes about its LinkedIn features, read in December 2026.

::: names
:::

| Tool | Best for on LinkedIn | Creates campaigns | Shows individual leads |
|---|---|---|---|
| Punchy Mango | Small teams that need ads made | Yes, paused | Yes |
| Ryze AI | Reviewing form responses | Yes | Yes |
| Opus Growth | Planning audiences and bids | Yes, as drafts | Yes |
| PaidSync | Conservative campaign settings | Yes, as drafts | No, totals only |
| Markifact | Building audiences from a description | Yes | Not stated |
| Synter | Company lists | Paid plans | Not stated |
| Windsor.ai | Updating audiences | From existing posts | Not stated |
| Adspirer | Frequent launches | Yes, paused | Not stated |
| Pipeboard | Detailed control at a low price | Yes, as drafts | Yes |
| AdKit | Reviewing exclusions | Yes, as drafts | Not stated |
| Supermetrics | Linking spend to deals | If enabled | Through your CRM |
| Swydo | Client reporting | No | Not stated |

## A tool for LinkedIn alongside other channels

::: tool mango
best: Small companies testing LinkedIn next to Google or Meta
Punchy Mango is an AI agent for paid ads that works in ChatGPT, Claude and Cursor (now Grok Build). It connects LinkedIn and nine other ad platforms and can also produce images, videos and voiceovers for ads.
For LinkedIn, it creates campaigns for leads, sales, traffic or video views with one ad set and one ad. They're always paused, and further ads are added one at a time. It can build a lead form and show who submitted it, but members have to type their details because these forms don't prefill them. Daily spending is limited to $50 per ad account until you raise the limit on the website, which is worth doing in advance given LinkedIn's costs.
* **Campaign and lead form setup:** creates both from one conversation.
* **Account check:** finds rejected ads, broken links and tracking problems.
* **Cross-platform results:** compares cost per result with your other channels.
+ **Approval for every change:** nothing is sent to LinkedIn without your confirmation.
+ **Creative included:** useful for teams without a designer.
+ **Free plan:** one ad account and 15 tasks a month.
- **No company or customer lists:** this excludes most account-based marketing.
- **No job title reports:** demographic analysis stays in Campaign Manager.
- **Forms without prefill:** completion rates may be lower than with LinkedIn's standard forms.
overall: Punchy Mango is suitable for a first LinkedIn test by a small team that also advertises elsewhere. It isn't the right tool for account-based campaigns or detailed audience analysis.
:::

## Tools for lead generation

::: tool ryze
best: Teams that want to review lead form responses in the chat
Ryze AI is an AI marketer for paid ads on Google, Meta, TikTok, LinkedIn and Microsoft. It has its own app, connects to Claude and ChatGPT, and suits agencies as well as single companies.
On LinkedIn, Ryze reads the responses from your Lead Gen Forms, so the assistant can sort leads by role or company and compare quality between campaigns. Changes to budgets, bids and campaigns require approval. Form responses contain names and work email addresses, so agree internally who may send them to an AI app before you use this feature.
* **Lead Gen Form access:** retrieves the submitted answers and not only the lead count.
* **Demographic breakdowns:** reports by title, company, industry and seniority.
* **Continuous account audits:** checks for wasted spend and tracking problems.
+ **Lead quality in view:** you can compare who responded, not just how many people did.
+ **Unlimited ad accounts:** the $89 price doesn't rise with clients or ad spend.
+ **Approval on every change:** included in all plans.
- **No free plan:** the trial lasts 7 days, which is short for LinkedIn volumes.
- **Privacy work:** using lead data in a chat requires a clear internal policy.
overall: Ryze AI suits teams that judge LinkedIn by the quality of its leads. If you only need form access for one or two accounts, Pipeboard costs less.
:::

::: tool opusg
best: Careful planning of audience size and bids before launch
Opus Growth is an MCP server that connects ten ad platforms and tools such as Google Analytics and Tag Manager to ChatGPT, Claude, Grok, Cursor and other AI apps.
Its LinkedIn tools follow the platform's current structure of campaign, ad set and ad, which avoids the naming problem described above. Before an ad set is created, you can check the audience size, the bid range LinkedIn suggests and the lowest budget it accepts. New items are saved as drafts. Choose the objective carefully, because LinkedIn doesn't allow you to change it once the ad set exists.
* **Audience forecast:** counts the people in a target group before you commit to it.
* **Page post data:** reads up to 12 months of organic results, so you can find posts worth sponsoring.
* **Lead download:** exports form leads if you hold the right Page role.
+ **Current terminology:** campaign and ad set mean the same as in Campaign Manager.
+ **Budget protection:** the size of a single increase is capped.
+ **Unlimited use:** requests aren't counted.
- **No form creation:** lead forms and new audiences have to be made in Campaign Manager.
- **One account per platform on Pro:** several clients require the $99 Agency plan.
overall: Opus Growth is a good fit for smaller teams that want to plan before spending. Teams that need to create forms from the chat should look at PaidSync.
:::

::: tool paidsync
best: Launching with LinkedIn's broader delivery options switched off
PaidSync is an AI agent for paid media that covers 14 platforms and works in its own app as well as in Claude and ChatGPT. For LinkedIn, it offers 37 tools for reporting, campaigns, lead forms and company lists.
New campaigns are created with audience expansion and the LinkedIn Audience Network turned off unless you request them. Both options can move budget outside your chosen target group, so this default helps B2B teams with narrow audiences. A campaign begins as a dry run and is then saved as a draft. Uploaded images are sent to LinkedIn immediately, without a draft stage.
* **Lead form builder:** creates forms from the chat.
* **Demographic reports:** shows results by title, company, seniority and industry.
* **Change log:** records edits and offers undo where the platform allows it.
+ **Safe launch defaults:** delivery stays within the audience you defined.
+ **Privacy by design:** lead names and email addresses aren't passed to the assistant.
+ **Free plan:** covers every supported platform.
- **No individual leads:** you need another way to review who responded.
- **Limited audience types:** contact lists and website audiences aren't included.
overall: PaidSync is a good choice for precise targeting and cautious launches. It's less suitable if sales wants to discuss individual leads in the chat.
:::

## Tools for account-based marketing

::: tool markifact
best: Turning a customer profile into LinkedIn targeting
Markifact is a marketing automation platform with AI agents, workflows and an MCP connection for Claude, ChatGPT, Gemini and Grok. It supports 14 ad platforms and more than 50 integrations in total.
You describe the audience, for example finance leaders at logistics companies with more than 200 employees, and Markifact looks up the matching titles, skills, industries and companies on LinkedIn. It can then create a campaign with image, video, carousel, text or Spotlight ads, or sponsor an existing Page post. Each write action waits for approval. Review the finished audience in Campaign Manager as well, since LinkedIn job titles vary widely between companies.
* **Targeting search:** finds LinkedIn's own options for a written description.
* **Five ad formats:** single image, video, carousel, text and Spotlight.
* **Multi-account comparison:** reports on several LinkedIn accounts in one answer.
+ **Faster audience setup:** you don't have to search each targeting category by hand.
+ **Approval outside the AI app:** confirmations are part of Markifact and can also arrive in Slack.
+ **Unlimited ad accounts:** from the Pro plan.
- **Credit-based:** each report, list or change uses at least one credit.
- **One seat on Pro:** the Team plan costs $249 a month.
overall: Markifact is the most practical option here for building detailed B2B audiences. Occasional advertisers may find $79 a month too much.
:::

::: tool synter
best: Technical teams that target a list of companies
Synter connects AI assistants and coding agents to more than 30 ad platforms. Its MCP server is open source, and it offers one-click plugins for Claude and Grok. They include connected TV and programmatic as well as LinkedIn.
You can give Synter a list of company domains and send it to LinkedIn as an audience. It checks the 300-member minimum before launch, which prevents an ad set from sitting inactive. It also retrieves the company engagement report, so you can see which target accounts viewed or reacted to your ads and pass that to sales. Reports are free, while uploads and campaign changes require a paid plan.
* **Company list upload:** creates an account-based audience from domains.
* **Company engagement report:** shows which accounts saw and interacted with ads.
* **Paused drafts:** campaigns don't deliver until you approve them.
+ **Useful for sales:** engagement by company goes beyond clicks and leads.
+ **Free reporting:** reading your own account doesn't use credits.
+ **Affordable changes:** Solo costs $20 a month.
- **Technical documentation:** much of it assumes experience with developer tools.
- **Controls depend on the plan:** Solo approvals are handled one at a time, and more seats start at $149.
overall: Synter works well for account-based campaigns on a modest budget, provided someone on the team is comfortable with technical tools.
:::

::: tool windsor
best: Updating audiences on campaigns that are already running
Windsor.ai is a data integration service with more than 350 sources. It delivers marketing data to Claude, ChatGPT, spreadsheets, dashboards and data warehouses, and it can also change campaigns on several ad platforms, including LinkedIn.
Its LinkedIn functions are most useful for maintenance. You can upload a company list and add or exclude an audience on an ad set without altering the rest of the targeting. You could, for example, exclude new customers each month. Windsor can also create campaigns, but a new ad has to be based on an existing LinkedIn post, so it's weaker for launches than Markifact or Adspirer.
* **Audience edits:** adds and excludes audiences on existing ad sets.
* **Company list upload:** sends account lists to LinkedIn.
* **Cross-source analysis:** compares LinkedIn with your CRM, web analytics and other ad platforms.
+ **Targeted edits:** other audience settings remain unchanged.
+ **Unlimited users on paid plans:** starting at $19 a month, billed yearly.
+ **Free plan:** one source and one account after the trial.
- **Ads need an existing post:** creative has to be published first.
- **Older campaign names:** what LinkedIn calls an ad set is still called a campaign.
overall: Windsor.ai is a good choice for analysis with occasional audience updates. For regular campaign creation, choose a tool with full ad building.
:::

## Tools for building and optimizing campaigns

::: tool adspirer
best: B2B teams that launch LinkedIn campaigns regularly
Adspirer is an AI agent that plans, builds and monitors campaigns on Google, Meta, TikTok, LinkedIn, Amazon and ChatGPT Ads. You brief it from ChatGPT, Claude, Slack or email. It has 55 tools for LinkedIn.
The process starts with planning. Adspirer can suggest an audience from a website, estimate its size and forecast clicks for a given budget. It then builds image, video, text or carousel campaigns and leaves them paused. When it evaluates lead campaigns, it uses cost per lead instead of return on ad spend, which fits longer B2B sales cycles. If no leads are recorded, it recommends checking the tracking before pausing ads.
* **Performance forecast:** estimates reach and clicks before launch.
* **Rollback:** reverses steps if a launch fails partway.
* **Scheduled checks:** reviews pacing, tracking and results without a prompt.
+ **Extensive LinkedIn coverage:** planning, creation and analysis are all included.
+ **Appropriate B2B metrics:** lead campaigns aren't rejected for missing revenue data.
+ **Free plan:** 15 tasks a month without a card.
- **Task limits:** one planning session can use a large share of the free allowance.
- **Broad access:** it asks for admin rights on the ad account.
overall: Adspirer is a strong option for teams that launch new LinkedIn campaigns every few weeks. If you mainly need reports, a data tool will cost less per question.
:::

::: tool pipeboard
best: Experienced advertisers who want detailed control at a low price
Pipeboard is a hosted MCP service for 11 ad platforms that works with Claude, ChatGPT, Cursor and other AI apps. It provides more than 50 LinkedIn tools and leaves strategy to you and your assistant.
You can create single image, carousel and dynamic ads, manage retargeting and conversions, and read lead form responses. New LinkedIn ads start as drafts, and a dry run shows the effect of a change before it's sent. Compared with Ryze AI, you get access to individual leads for $29.90 instead of $89 a month, but fewer recommendations. Spend limits can be set on Pipeboard's website, although the company describes them as experimental.
* **Lead form responses:** retrieves answers for analysis in the chat.
* **Dry runs:** previews a change before it reaches LinkedIn.
* **Budget limits:** restricts the budget the assistant may set per campaign.
+ **Good value:** three ad accounts with unlimited use on Pro.
+ **Clear documentation:** each platform's tools are listed publicly.
+ **Enforced limits:** permissions are checked on Pipeboard's servers.
- **Little guidance:** you need to know which question to ask.
- **Small free plan:** 30 tool runs a week.
- **No approval queue:** confirmation depends on your AI app.
overall: Pipeboard offers the best combination of LinkedIn depth and price for people who know the platform. Beginners will benefit from a tool with more guidance.
:::

::: tool adkit
best: Reducing spend on job titles that don't convert
AdKit lets AI agents manage ads on nine platforms, including LinkedIn, and holds their changes as drafts. It also has an ad library, competitor tracking and an image ad generator.
For LinkedIn, the most relevant use is optimization. The assistant can rank job titles by cost per lead and draft exclusions, which a colleague then reviews and publishes in AdKit. This suits accounts where one person analyzes and another holds responsibility for spend. Set new projects to drafts only, because publishing is allowed by default.
* **Exclusion drafts:** proposes audience changes based on job title results.
* **Access levels:** read-only, drafts only or full access for each ad account.
* **LinkedIn competitor ads:** tracks advertisers and reports new ads.
+ **Shared review:** drafts can be approved by someone who wasn't in the chat.
+ **Research included:** competitor ads and an ad library are part of both plans.
+ **No seat fees:** you can invite the whole team on either plan.
- **Short trial:** 7 days, while LinkedIn data often needs weeks.
- **One account per platform on the smaller plan:** agencies need Multiple Projects.
overall: AdKit fits teams that improve existing campaigns and want a second person to approve changes. It offers less for audience planning than Adspirer.
:::

## Tools for revenue analysis and client reports

::: tool supermetrics
best: Connecting LinkedIn spend with closed deals
Supermetrics is a marketing data platform used with spreadsheets, dashboards, data warehouses and AI assistants. It includes LinkedIn Ads and CRM sources such as HubSpot, and it can manage campaigns if an administrator allows it.
Its advantage on LinkedIn is that analysis doesn't end with the lead. With your CRM connected, you can ask which campaigns contributed to won deals and compare that with cost per lead. The campaign with the cheapest leads isn't always the one that brings customers. Starter includes two data sources, so LinkedIn and one CRM use the full allowance.
* **CRM matching:** compares campaign spend with pipeline and closed revenue.
* **Audience breakdowns:** covers title, seniority, industry, company and company size.
* **Write permissions per account:** campaign changes are off until enabled.
+ **Revenue view:** supports budget decisions that lead numbers alone can't.
+ **Strong controls:** budget caps, approval levels and a change history.
+ **Reusable data:** the same connection feeds spreadsheets and dashboards.
- **Limited Starter plan:** one user, two sources and two accounts per source.
- **Cost rises with sources:** Growth begins at $177 a month, billed yearly.
overall: Supermetrics is worth the price for B2B companies with a maintained CRM. Without one, a simpler LinkedIn connection is sufficient.
:::

::: tool swydo
best: Agencies that report on LinkedIn for many clients
Swydo is a reporting and monitoring platform for marketing agencies. Its MCP connector gives Claude and ChatGPT access to client data from more than 40 integrations, including LinkedIn Ads and LinkedIn Pages.
You can ask which job functions produced the lowest cost per lead or how many people opened a form without submitting it, and do so for every client. The Connect plan, from $26 a month billed yearly, covers questions in your AI app. The Pro plan adds branded reports, scheduled delivery, goals and alerts.
* **Client data in the chat:** queries one client or compares several.
* **Lead form metrics:** includes opens and submissions.
* **Performance alerts:** sends email or Slack messages when a goal needs attention, on Pro.
+ **No limit on clients or users:** pricing depends on data sources.
+ **Complete reporting workflow:** analysis, dashboards and delivery in one product.
+ **Human support:** available by chat and email on weekdays.
- **Read-only:** campaigns can't be created or paused.
- **Reports cost extra:** Connect alone doesn't include branded reports.
overall: Swydo is a sensible choice for account managers whose main task is reporting. Teams that want to act on the results need a second tool.
:::

## How to choose a LinkedIn Ads connection

- **You want to assess lead quality:** use Ryze AI, or Pipeboard at a lower price. Supermetrics goes further if your CRM records closed deals.
- **You target named companies:** choose Synter for uploading lists and engagement reports, or Markifact for building audiences from criteria.
- **You launch frequently:** Adspirer offers the most planning support.
- **You're concerned about wasted spend:** PaidSync has cautious defaults, and AdKit prepares exclusions.
- **You run several channels with a small team:** see our comparison of [AI tools for managing ads on several platforms](/blog/best-ai-tools-for-managing-ads-on-several-platforms).

Use the trial to run the job title prompt above and compare the result with Campaign Manager. Then test whether the tool shows the level, name and current value before it changes anything.

## FAQ

### Does LinkedIn have an official MCP server?

There's no public one as of December 2026. LinkedIn offers a read-only LinkedIn Ads plugin in ChatGPT, which is still in beta. Other AI apps, including Claude, need a third-party connection.

### Can I connect LinkedIn Ads to Claude for free?

Yes. Claude's free plan allows one custom connector, and Pipeboard, PaidSync, Adspirer, Windsor.ai and Punchy Mango have free plans with usage limits. Synter's open source server is free for reports.

### Can ChatGPT create LinkedIn campaigns?

Not with LinkedIn's own plugin, which only reads data. With a third-party tool, ChatGPT can prepare campaigns, usually as drafts or in a paused state. The connected user needs campaign rights on the ad account and a role on the LinkedIn Page.

### Is it safe to share lead data with an AI assistant?

Lead form responses are personal data, so the same privacy rules apply as for any other processor. Check your AI provider's data settings and your own policy first. If you only need totals, choose a tool that doesn't pass on names, such as PaidSync.
