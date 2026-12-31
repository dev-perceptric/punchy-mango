---
title: How to connect Snapchat Ads to ChatGPT or Claude
keyword: connect snapchat ads to chatgpt
kind: How to
live: 2027-01-07T04:07:00Z
desc: Connect Snapchat Ads to ChatGPT or Claude with Snap's official server, use the right client ID, get admin approval and compare 11 connection tools.
---
Snap offers an official MCP server that lets ChatGPT, Claude and other AI apps read your Snapchat Ads data. You can ask about spend, purchases, ad squads or rejected ads without building a report in Ads Manager.

The setup differs from most other connections in two ways. You have to enter a client ID that Snap has registered for your AI app, and an administrator has to approve that app for your organization. If either is missing, the connection fails, often with the message `invalid_client`.

This guide covers the setup in both apps, the errors you may see, Snapchat's attribution rules and prompts for a first analysis. Since Snap's server is read-only, it also compares 11 tools, eight of which can change campaigns. The information is based on Snap's developer documentation and each provider's website, read in December 2026.

## What you need before you start

- **An administrator's approval:** an organization Admin or Business Admin has to approve each AI app once. Approval for Claude doesn't cover ChatGPT, because Snap treats them as separate agents.
- **Your own Snapchat business login:** every team member authorizes their own access and sees only the accounts their role allows.
- **A role on the ad account:** a Business Admin can manage the organization without having access to an ad account. Check this separately in Business Manager.
- **An AI plan that accepts custom servers:** in Claude, the free plan includes one custom connector. In ChatGPT, OpenAI offers custom MCP servers to Business, Enterprise and Edu customers on the web.

### Which Snapchat role should you use?

- **Data Analyst:** can view results. This is sufficient for Snap's own server.
- **Campaign Manager:** can create and edit campaigns. Use it with tools that make changes.
- **Data Manager:** works with audiences and doesn't show campaign results, so it isn't suitable for reports.

## Step 1: Have the AI app approved

If you're an administrator, you'll approve the app during your own sign-in. Snapchat shows the organizations you belong to and an approval option for those that haven't approved the agent yet.

If you aren't an administrator, an unapproved organization won't appear in the list at all. Ask an Admin or Business Admin to connect first. After that, you can sign in and authorize your own access.

## Step 2: Connect Snapchat Ads to Claude

1. Open **Customize** and then **Connectors**, and choose **Add custom connector**.
2. Enter a name and the server address `https://mcp.snapchat.com/ads`.
3. Open the advanced settings and enter the client ID `claude-snap-ads`. Leave the client secret empty.
4. Add the connector, click **Connect** and sign in with your Snapchat business login.
5. Select your organization and allow access.
6. Open a new chat and turn on the connector in the plus menu.

Many MCP servers register an AI app automatically. Snap's doesn't support that, so step 3 is required.

For Claude Code, use these two commands:

- `claude mcp add --transport http --client-id claude-snap-ads snap-ads https://mcp.snapchat.com/ads`
- `claude mcp login snap-ads`

## Step 3: Connect Snapchat Ads to ChatGPT

Use the ChatGPT website for the setup. Open **Plugins**, add a custom server and choose a **user-defined OAuth client**. Our guide to [connecting Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt) explains how to reach this page.

Copy these values:

| Field | Value |
|---|---|
| Server address | `https://mcp.snapchat.com/ads` |
| Client ID | `chatgpt-snap-ads` |
| Client secret | Leave empty |
| Token authentication | None |
| Scope | `snapads.read` |
| Authorization URL | `https://mcp.snapchat.com/authorize` |
| Token URL | `https://mcp.snapchat.com/token` |
| Resource | `https://mcp.snapchat.com/ads` |
| Registration URL | Leave empty |

Save the server, sign in with Snapchat and select your organization. Compare the values with Snap's documentation before you start, because the server is new and details can change.

Snap also lists client IDs for Codex (`codex-snap-ads`), Gemini (`gemini-snap-ads`) and Antigravity (`antigravity-snap-ads`). The ID depends on where you add the server. A connection created in the Codex command line remains a Codex connection, even if you use it in the ChatGPT desktop app.

## Step 4: Test the connection

Begin with a request that checks access, reporting and attribution at the same time:

::: prompt Snapchat connection test
Use only the Snapchat Ads connection.

1. List the organizations and ad accounts you can see, with currency and time zone.
2. For [ad account], show spend, swipe ups and purchases by ad squad for the last 7 complete days.
3. State the attribution window you used.
4. List ads that are in review or were rejected.

If any of this isn't available, tell me which part and why.
:::

Compare the spend with Ads Manager for the same dates. If the totals match, you can continue with analysis.

### Snapchat terms in the answers

- **Ad squad:** Snapchat's name for an ad set.
- **Swipe up:** a click on the ad.
- **eCPSU:** the effective cost per swipe up.
- **Story open and complete:** a person opened a Story ad, or viewed it to the end.

## Step 5: Check attribution before you judge results

By default, Snapchat counts a conversion within **28 days after a swipe** or **1 day after a view**. Many purchases can therefore come from people who saw an ad but didn't interact with it. Ask for both types separately.

Timing also matters. Results are updated about every 15 minutes, but a day is only final 48 hours after it ends. Leave out the last two days when you compare periods. Some breakdowns, such as region and device, show delivery data without conversions, so question any answer that lists purchases by region.

::: prompt Compare swipe and view conversions
For [ad account], analyze the last 30 days without the 2 most recent days.

For each ad squad, show spend, purchases after a swipe, purchases after a view and the cost per purchase for each type.

Repeat the comparison with a 1-day window after a swipe. Name the ad squads that perform well with 28 days but poorly with 1 day.

Recommend one ad squad to investigate first and explain why.
:::

Three more questions are useful once the basics work:

- "Which videos were shared or saved most often?" This indicates which topics to produce next.
- "Compare cost per install on iPhone and Android." Separate ad squads may be worthwhile if the difference is large.
- "How many people who opened our Story ad completed it?" A low rate suggests that the story is too long.

## Step 6: Plan changes with Snapchat's limits in mind

If you add a tool that can edit campaigns, these requirements help you avoid rejected requests:

- **Budget:** an ad squad needs at least $5 a day. Snapchat recommends $20 to $50 a day so delivery can stabilize. A spending cap for a whole campaign must be at least 20 in your currency.
- **Video:** use a vertical 9:16 file of at least 720 by 1280 pixels, between 3 and 180 seconds long.
- **Headline:** the limit is 34 characters.
- **Formats:** in addition to single images and videos, Snapchat offers Story ads, Collections, Commercials, AR Lenses, Filters and Sponsored Snaps.
- **Spotlight placement:** according to Opus Growth's Snapchat page, the separate Spotlight placement will be merged with another placement on February 15, 2027. Ad squads that use only Spotlight will stop delivering, so check your account for them.

::: prompt Find ad squads that need attention
For [ad account], list all active ad squads with their daily budget, placement and end date.

Mark those that use only the Spotlight placement, those with a budget below $20 a day and those without a conversion in the last 14 complete days.

Don't change anything. Give me a table I can review.
:::

## Common problems and fixes

- **`invalid_client`:** the client ID is missing, misspelled or belongs to another app. Use the exact ID for the app in which you add the server.
- **Your organization isn't listed:** it hasn't approved this AI app, and you don't have an administrator role.
- **The connection works but no ad account appears:** your Snapchat user has no role on the account.
- **The AI can't pause an ad:** Snap's server has read-only access. Snap says write access is planned but doesn't give a date.
- **ChatGPT desktop doesn't show the OAuth fields:** complete the setup on the website first.
- **Numbers differ from Ads Manager:** check the attribution window, the time zone and whether recent days are included.

To disconnect, remove Ads MCP at `accounts.snapchat.com/v2/manage-apps`. This ends access for every AI app you connected to it. An administrator can revoke a single app for the whole organization on the consent screen.

## 11 tools that connect Snapchat Ads to ChatGPT or Claude

::: names
:::

| Tool | Snapchat access | Starting price |
|---|---|---|
| Punchy Mango | Creates campaigns | Free, then $29 a month |
| Snapchat Ads MCP server | Read-only | No price listed |
| Two Minute Reports | Read-only | $81 a month, billed yearly |
| Swydo | Read-only | $26 a month, billed yearly |
| Windsor.ai | Status and budgets | Free, then $23 a month |
| PaidSync | Status and budgets | Free, then $25 a month |
| Opus Growth | Creates campaigns | $49 a month |
| Markifact | Creates campaigns | $79 a month |
| Pipeboard | Creates campaigns | Free, then $29.90 a month |
| Supermetrics | Creates campaigns | $44 a month, billed yearly |
| Synter | Creates campaigns on paid plans | Free, then $20 a month |

## Tools that create Snapchat campaigns

::: tool mango
best: Creating vertical videos and a first campaign
Punchy Mango is an AI ad agent for ten platforms that works in ChatGPT, Claude and Cursor (now Grok Build). It manages campaigns and produces images, videos and voiceovers.
Snapchat requires vertical material, which many small businesses don't have. You can generate a 9:16 video from product photos, review its price before production and place it in a new campaign. Snapchat campaigns can aim for sales, traffic or video views. Sales campaigns require a tracking tag on your website. Everything is created paused, with one ad set and one ad, and each change waits for your approval. For lookalikes or special formats, Pipeboard or Markifact is more suitable.
* **Vertical creatives:** made with a choice of 29 AI models.
* **Problem check:** finds rejected ads and broken links.
* **Daily limit:** starts at $50 and can be raised only on the website.
+ **No existing video needed:** production and setup share one chat.
+ **Mandatory approval:** applies to every edit.
+ **Free plan:** one ad account and 15 tasks a month.
- **No customer list audiences:** retargeting options are limited.
- **No Lenses or Collections:** it's intended for standard ads.
- **Short history:** results cover up to 90 days.
overall: Punchy Mango is useful for small businesses that want to test Snapchat without existing creatives. Experienced teams will need more targeting functions.
:::

::: tool opusg
best: A first Snapchat campaign with technical checks
Opus Growth is a hosted MCP server for ten ad platforms, analytics and website tools. It's available in ChatGPT and Claude and runs on servers in Germany.
Before it creates a Snapchat campaign, it checks the video format and whether your pixel has enough data for the selected goal. If it doesn't, it lists goals you can use instead. It also detects unusual bids, for example a missing decimal point. Campaigns, ad squads and ads are all created paused, so you have to activate each level. The pixel itself has to be set up in Ads Manager. Pro costs $49 a month with unlimited use and one Snapchat account.
* **Format and pixel checks:** run before anything is sent.
* **Lookalike audiences:** created from your customer lists.
* **Placement information:** identifies ad squads affected by the Spotlight change.
+ **Fewer rejected requests:** problems are explained in advance.
+ **Budget safeguards:** increases are limited per step and per day.
+ **No usage limit:** useful for detailed questions.
- **No permanent free plan:** the trial lasts 7 days.
- **No creative production:** you need finished images or videos.
overall: Opus Growth is a strong choice for advertisers who are new to Snapchat campaigns. If you lack video material, combine it with a creative tool.
:::

::: tool markifact
best: Story ads, Collections, Lenses and other special formats
Markifact is an AI and workflow platform for marketing teams that supports 14 ad platforms. Its Snapchat functions cover more formats than the other tools in this guide.
You can prepare image, video, Story, Collection, Lens, call, message and lead ads. You upload the files, Markifact builds the ad and every write action waits for approval in the chat or in Slack. It can also edit several ad squads together. Reports and changes cost one credit each, and Pro includes 3,000 credits for $79 a month. That's economical for several channels but expensive for a single Snapchat campaign.
* **Broad format support:** includes ads that many connections omit.
* **Bulk editing:** changes groups of ad squads after approval.
* **Workflows:** automate reports or budget checks.
+ **Approvals are part of the product:** they don't depend on the AI app.
+ **Unlimited ad accounts:** suitable for agencies.
+ **Listed in Claude:** the connection takes few steps.
- **Trial credits instead of a free plan:** continued use requires a subscription.
- **One user on Pro:** teams pay $249 a month.
overall: Choose Markifact if you use Snapchat's special formats or automate several channels. It's unnecessary for one standard video ad.
:::

::: tool pipeboard
best: Copying proven ads to many ad squads
Pipeboard connects 11 ad platforms to AI assistants and has more than 60 tools for Snapchat. They cover campaigns, creatives, audiences, pixels, custom conversions and reports.
Its main advantage is speed in larger accounts. You can copy one ad to several ad squads, change many budgets in one request and create lookalikes from a customer list. Several Snapchat logins can be connected at the same time. Since bulk edits can also spread a mistake, ask the assistant for a list of planned changes first and set a budget limit in Pipeboard's settings. Some functions delete items, so ask it to pause instead.
* **Ad duplication:** places a creative in several ad squads.
* **Audience tools:** manage customer lists and lookalikes.
* **Budget limits:** experimental, and set outside the chat.
+ **Detailed Snapchat coverage:** includes pixels and custom conversions.
+ **Unlimited runs from $29.90:** suited to frequent work.
+ **Several logins:** practical for client accounts.
- **No approval queue:** you rely on the confirmations in your AI app.
- **Limited free use:** 30 runs a week.
overall: Pipeboard is a good option for experienced Snapchat advertisers with many ad squads. Beginners get more guidance from Opus Growth.
:::

::: tool supermetrics
best: Larger teams with rules for campaign changes
Supermetrics is a marketing data platform that connects ad, analytics and CRM data with AI assistants, dashboards and warehouses. It can also create and edit Snapchat campaigns.
Editing is disabled until an administrator enables it for a specific account. The company can then define approvals, cap budget changes and review the history of all actions. Reports include swipe up rate, installs and story opens and can be combined with CRM data. The Starter plan begins at $44 a month, billed yearly, with one user and two data sources, so most teams with several channels need Growth from $177.
* **Account-level write access:** controlled by an administrator.
* **Approval rules:** define which changes need sign-off.
* **Live dashboards:** built in Supermetrics Studio.
+ **Traceable changes:** the team shares one record.
+ **Data beyond advertising:** connects installs or leads with later sales.
+ **24/7 support:** included in the packages.
- **Cost of additional sources:** a broad setup becomes expensive.
- **Complex for one advertiser:** many controls are designed for teams.
overall: Supermetrics is appropriate for companies with several users and formal approval rules. Small advertisers can manage Snapchat at lower cost.
:::

::: tool synter
best: Comparing Snapchat with many other channels
Synter is an AI media buying platform with connections to more than 30 ad platforms. It has plugins for Claude and Grok and works with ChatGPT, Cursor and other AI apps.
Reports are free through its open source server, so you can compare Snapchat with Meta, TikTok or connected TV without a subscription. Paid plans can create campaigns, which remain paused until you approve them, and change budgets. The selection of Snapchat actions is smaller than in Pipeboard or Markifact. Solo costs $20 a month for one person and requires approval for each action.
* **Cross-channel reports:** cover search, social, video and programmatic.
* **Waste and pixel audits:** included in the read-only version.
* **Campaign IDE:** plans campaigns from a website or brief.
+ **Free analysis:** no card is needed for the open source server.
+ **Low entry price for changes:** lower than the other tools that create campaigns.
+ **Wide platform choice:** new channels don't require a new product.
- **Fewer Snapchat functions:** special formats aren't its strength.
- **Technical language:** parts of the product are aimed at developers.
overall: Synter fits advertisers who are deciding whether Snapchat deserves more budget than other channels. For detailed Snapchat work, use a more specialized tool.
:::

## Read-only connections

::: tool snapmcp
best: Advertisers who only need answers from Snapchat
The Snapchat Ads MCP server is Snap's official connection for AI agents. It gives Claude, ChatGPT, Codex, Gemini and Antigravity structured access to the Snapchat Ads data that your own user is allowed to see.
Access is self-service. You don't need an account manager or a place on a waiting list, but each AI app requires an administrator's approval and each person signs in individually. Because the server can't create, edit or delete anything, it's a safe starting point for analysis. If you find a problem, you correct it in Ads Manager or with one of the other tools. Snap's terms also apply to how long you store the data and how you use it.
* **Account structure and setup:** reads campaigns, ad squads and ads.
* **Performance data:** answers questions about delivery and conversions.
* **Approval by organization:** administrators decide which AI apps are permitted.
+ **No third party:** the data comes directly from Snap.
+ **No risk of edits:** the current release has no write functions.
+ **No listed fee:** Snap doesn't mention a price.
- **More setup than usual:** client ID, OAuth fields and approval are all required.
- **Snapchat only:** comparisons with other channels need another source.
overall: Start with Snap's server if you mainly want reports. Add a second tool when you need to edit campaigns from the chat.
:::

::: tool twominutereports
best: Agencies that need detailed Snapchat reports
Two Minute Reports is a marketing reporting system with dashboards, client reports, goals and an AI assistant. It has more than 39 connectors, including Snapchat, and sends data to Google Sheets, Google Data Studio and AI tools.
For Snapchat, it includes story opens and completes, saves, shares and app installs by operating system. It also shows the review status of ads, which is helpful before a launch. You sign in without entering a client ID and can use the same data for questions in Claude or ChatGPT and for a scheduled report. All plans include every feature and unlimited seats. The price depends on the number of accounts, starting at three per connector.
* **Snapchat-specific metrics:** cover stories, saves, shares and installs.
* **Automated client reports:** combine figures with written commentary.
* **Watch Tower:** checks connected accounts every day.
+ **One source for several outputs:** chat, spreadsheet and dashboard use the same data.
+ **Unlimited team seats:** clients can also be invited.
+ **Trial without a card:** 14 days.
- **High price for one account:** $97 a month, or $81 with yearly billing.
- **Campaigns can't be edited:** changes stay in Ads Manager.
overall: Two Minute Reports is a good choice for agencies and app advertisers with regular reporting needs. A single small account is better served by Snap's server.
:::

::: tool swydo
best: Including Snapchat in client reports at a moderate price
Swydo is a reporting and monitoring platform for marketing agencies with more than 41 integrations. Its MCP connector makes the data of all clients available in ChatGPT and Claude.
Once a client's Snapchat account is connected in Swydo, you can compare months, break down purchases by age group or place the results next to other channels. There's no separate Snap approval for every AI app, because the assistant connects to Swydo. The Connect plan, from $26 a month with yearly billing, is intended for AI access and the API. Branded reports, dashboards and alerts belong to Pro, which starts at $62 for ten data sources.
* **Client-based structure:** separates data for each customer.
* **Cross-platform comparison:** combines Snapchat with search and social data.
* **Goals and alerts:** notify you by email or Slack on Pro.
+ **Unlimited clients and users:** the price is based on data sources.
+ **Affordable AI access:** Connect costs less than most reporting suites.
+ **Personal support:** available on both plans.
- **No campaign changes:** Swydo only reads ad data.
- **Agency focus:** a single advertiser won't need the client functions.
overall: Swydo suits agencies that want to discuss Snapchat results in the same place as other channels. Choose another tool if you also want to manage ads.
:::

## Tools that control status and budgets

These two can't create Snapchat campaigns, but they can correct existing ones.

::: tool windsor
best: Combining Snapchat reports with simple corrections
Windsor.ai is a data connector for more than 350 sources, including stores, CRMs and analytics. It provides 123 Snapchat fields and works in ChatGPT, Claude, spreadsheets and BI tools.
You can compare Snapchat spend with store orders and then pause or activate a campaign, ad squad or ad in the same conversation. Budgets can also be changed, and the tool observes the $5 minimum for ad squads. New campaigns have to be built in Ads Manager. Confirmation depends on the permission settings in your AI app, so set the writing functions to ask first. Basic costs $23 a month, or $19 billed yearly, for three data sources and 75 accounts.
* **Combined analysis:** relates ad data to orders and leads.
* **Status control:** works at campaign, ad squad and ad level.
* **Scheduled exports:** fill dashboards and spreadsheets.
+ **Low price:** paid plans include unlimited users.
+ **Limited write access:** reduces the consequences of a mistake.
+ **Permanent free plan:** one source and one account.
- **No campaign creation:** launches require another tool.
- **Short history on the free plan:** 30 days.
overall: Windsor.ai is a good fit if reports are the priority and you occasionally need to pause an ad. It isn't designed for launching Snapchat campaigns.
:::

::: tool paidsync
best: Careful budget changes on existing campaigns
PaidSync is an AI agent for 14 marketing platforms that works in ChatGPT, Claude and its own app. Its Snapchat integration contains 15 tools for reports, status changes and budgets.
Each change is first shown as a dry run and applied only after you confirm it. A budget change of more than 50% needs a second confirmation. The company states clearly what isn't possible on Snapchat: no new campaigns, no uploads and no targeting changes. The connection itself is simple, because you sign in with Snapchat and don't enter a client ID. One change uses one task, and four look-ups use one task.
* **Dry runs:** show the effect of an edit in advance.
* **Cost-ranked findings:** help you decide what to fix first.
* **Change log:** documents edits and offers undo for supported ones.
+ **Additional budget check:** reduces the risk of typing errors.
+ **Good value for analysis:** look-ups use only a quarter of a task.
+ **One view of all channels:** Snapchat appears next to Meta, Google and TikTok.
- **Existing campaigns only:** you create new ones in Ads Manager.
- **Small free plan:** 30 tasks a month.
overall: PaidSync is suitable for monitoring and adjusting active campaigns. To build ads in the chat, choose a tool that creates Snapchat campaigns.
:::

## Which Snapchat connection should you use?

- **Reports for your own account:** Snap's official server.
- **Client reports:** Swydo for a moderate budget, or Two Minute Reports for more Snapchat detail.
- **Pausing ads and changing budgets:** PaidSync or Windsor.ai.
- **Building a first campaign:** Opus Growth if you have a video, Punchy Mango if you need one.
- **Special formats:** Markifact.
- **Many ad squads:** Pipeboard.
- **Formal team approvals:** Supermetrics.

You can use Snap's server for analysis and a second tool for changes. In that case, name the connection in every request so the assistant doesn't choose the wrong one. If cost is your main concern, compare the options in our list of [AI ad tools with a free plan](/blog/best-ai-ad-tools-with-a-free-plan).

## FAQ

### Does Snapchat have an official MCP server?

Yes. It's available at `https://mcp.snapchat.com/ads` and supports Claude, ChatGPT, Codex, Gemini and Antigravity. The current version can only read data.

### What is the client ID for Snapchat Ads in Claude and ChatGPT?

Use `claude-snap-ads` in Claude and `chatgpt-snap-ads` in ChatGPT. Snap registered both IDs, so you don't need your own developer app. Leave the client secret empty.

### Can ChatGPT create Snapchat ads?

Not through Snap's own server. It's possible with a third-party tool that has write access, such as Opus Growth, Markifact, Pipeboard, Supermetrics or Punchy Mango. New campaigns should start paused so you can review them.

### Why do Snapchat's sales differ from my store?

Snapchat counts purchases up to 28 days after a swipe and one day after a view by default. Your store or analytics tool may credit another channel for the same order. Compare a shorter window and separate swipe from view conversions.

### Do I need an administrator to connect Snapchat Ads?

For Snap's server, yes. An Admin or Business Admin approves each AI app for the organization once. Third-party tools use their own sign-in process, but you still need a role on the ad account.
