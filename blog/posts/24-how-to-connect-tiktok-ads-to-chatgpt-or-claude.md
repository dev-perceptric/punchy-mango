---
title: How to connect TikTok Ads to ChatGPT or Claude
keyword: connect tiktok ads to chatgpt
kind: How to
live: 2027-01-02T06:21:00Z
desc: Connect TikTok Ads to ChatGPT or Claude with TikTok's official server, choose the right role, avoid campaign errors and compare 11 connection tools.
---
TikTok offers an official connection for AI assistants. With it, ChatGPT or Claude can read reports, analyze videos and create campaigns in your TikTok ad account.

The basic setup is quick, but TikTok has requirements that can cause errors later. The authorization expires after 30 days, budgets have minimums, and new sales, app and lead campaigns made through outside tools now have to use Smart+.

This guide covers the setup in both apps, the access levels, the campaign rules and useful prompts. It then compares 11 ways to connect TikTok Ads. The information is based on TikTok's documentation and each provider's TikTok page, read in the final days of 2026.

## What you need before you start

- **A TikTok for Business login:** it must have access to the ad account. You don't need a developer account for TikTok's official connection.
- **An AI plan that supports it:** TikTok's guide lists Claude Pro or Max, and ChatGPT Plus, Pro, Business, Enterprise or Edu. OpenAI's help page is stricter about adding servers manually and limits it to workspace plans.
- **A suitable role:** Analyst for reports or Operator for changes.
- **Ready videos:** you need them if you want to create ads.

TikTok notes that some functions depend on your region.

## Step 1: Choose your TikTok role

The AI receives the rights of the login you connect. TikTok ad accounts have three roles:

- **Analyst:** views campaigns and reports without editing them.
- **Operator:** creates and edits campaigns, ads and audiences.
- **Admin:** also manages settings, payments and users.

Connect an Analyst login if you only need analysis. TikTok will reject every change, whatever you ask the AI to do. Use Operator to create ads, and avoid Admin.

If your ad account belongs to a Business Center, check both levels of access. Membership in the Business Center doesn't automatically include the ad account. This is a common reason why a connection works but shows no accounts.

## Step 2: Connect TikTok Ads to Claude

1. Go to **Customize** in Claude and select **Connectors**.
2. Search for **TikTok for Business**.
3. Click **Connect** and sign in with TikTok for Business.
4. Review the permissions and select the ad account if asked.
5. Open the connector's settings and have Claude ask before it uses any tool that writes.
6. Start a new chat and turn the connector on in the plus menu.

The directory version leaves out some functions, mainly those related to transactions and the budget change log. If you need them, add one of the server addresses below as a custom connector.

## Step 3: Connect TikTok Ads to ChatGPT

Use ChatGPT in a browser for the setup:

1. Open **Settings** and then **Security and login**, and turn on **Developer mode**.
2. Open **Plugins** and click the plus sign.
3. Enter a name and paste the server address.
4. Confirm the notice about custom servers and create the plugin.
5. Sign in with TikTok for Business and approve the access.
6. Keep the setting that asks for confirmation before changes.

If you don't see the plus sign, your plan or workspace settings don't allow custom servers. Workspace members may need to ask an administrator. The same menus are explained in more detail in our guide to [connecting Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt).

### Which server address should you use?

| Version | Address | Tools at the start |
|---|---|---|
| Layered | `https://business-api.tiktok.com/open_mcp/tt-ads-mcp-layer` | About 40 |
| Flat | `https://business-api.tiktok.com/open_mcp/tt-ads-mcp-flat` | About 400 |

Choose the layered version in most cases. It loads additional tools when they're needed, which makes it easier for the AI to select the right one. The flat version is intended for setups that require the complete list from the beginning.

## Step 4: Test the connection

Start with a request that only reads data:

::: prompt TikTok connection test
List the TikTok ad accounts you can access, with their ID, currency and time zone.

For [ad account], show yesterday's spend, impressions, clicks and conversions, and name the active campaigns.

Tell me whether you can edit this account or only read it. Don't change anything.
:::

Compare the numbers with TikTok Ads Manager and use the same date and time zone. Then add a reminder to sign in again before the 30 days end. This is particularly important for scheduled reports, because they stop when the authorization expires.

## TikTok campaign rules to know in 2027

### Smart+ is required for some goals

TikTok has manual campaigns, in which you choose most settings, and Smart+ campaigns, which automate targeting, placements and creative selection.

Since January 1, 2027, TikTok's Marketing API doesn't accept new or copied manual campaigns for **sales, app promotion or lead generation**. Search campaigns are an exception. Traffic, reach and video view campaigns can still be created manually.

The rule affects all outside tools, because they use the same API. TikTok's own server, Pipeboard, Markifact, Opus Growth, Composio and Punchy Mango state that they support Smart+. We found no mention of it on the TikTok pages of Adspirer, AdKit and PaidSync, so ask these providers if you plan a sales, app or lead campaign.

### Minimum budgets

- A campaign budget must be more than **$50**.
- An ad group needs at least **$20 a day**.
- A lifetime budget must equal at least $20 for each day. A 31-day ad group needs $620.
- You can't change an active ad group from a daily to a lifetime budget, or the reverse.

With $600 for one month, you can fund one ad group for 30 days. A test with five audiences at $10 a day each would be rejected.

### Permission for Spark Ads

Spark Ads promote an existing TikTok post and keep its likes and comments. If the video belongs to a creator, you need a video code. The creator generates it in the post's settings for 7, 30, 60 or 365 days. Agree on the period before the campaign begins, because the ad depends on this permission. You can link your own TikTok account instead of using a code.

## Step 5: Use prompts designed for TikTok

This request compares videos and separates different types of conversions:

::: prompt Weekly TikTok review
For [ad account], compare the last 7 complete days with the 7 days before.

1. Rank the videos by spend. Show the 2-second view rate, 6-second view rate, click rate and cost per purchase.
2. Mark videos where frequency increased and the click rate fell.
3. Separate purchases after a click from purchases after a view.
4. Show spend and purchases by placement, with Pangle listed separately.

Name the video I should replace first and explain why. Don't change anything.
:::

A low 2-second view rate points to a weak opening. If people leave between two and six seconds, the opening works but the next part needs editing. Pangle is TikTok's network of external apps, so its results can differ from ads shown in TikTok.

You can also search your organic posts for possible Spark Ads:

::: prompt Find posts for Spark Ads
Review the organic posts on the TikTok account linked to [ad account] from the last 60 days.

List the five with the best watch time and share rate. For each one, tell me what happens in the first two seconds, whether we have permission to use it as a Spark Ad and which product it fits.

Don't create an ad yet.
:::

TikTok assigns a conversion to the day of the ad interaction and not the day of the purchase. Yesterday's results can therefore improve during the following days. Use complete periods and don't pause an ad because of a single day.

## Common problems and fixes

- **No ad accounts appear:** check your role in the ad account as well as in the Business Center.
- **The connection stops after a month:** sign in again with the same TikTok login.
- **A manual sales campaign fails:** create a Smart+ campaign, or choose a goal that still allows manual setup.
- **The budget is rejected:** compare it with the campaign and ad group minimums.
- **A Spark Ad can't be created:** ask the creator for a new code and check its expiry date.
- **ChatGPT has no option to add the server:** use a workspace plan or a tool from ChatGPT's plugin directory.
- **The AI selects unsuitable functions:** change from the flat to the layered address, and describe the task more precisely.
- **Changes happen without a question:** review the permissions in ChatGPT or Claude. TikTok's documentation doesn't mention a separate approval step in its server. For tools with their own controls, see our list of [AI ad tools with human approval](/blog/best-ai-ad-tools-with-human-approval-built-in).

## 11 ways to connect TikTok Ads to ChatGPT or Claude

::: names
:::

## TikTok's official connection

::: tool tiktokmcp
best: Businesses that only advertise on TikTok
The TikTok for Business MCP server connects TikTok's advertising functions directly to AI assistants. It covers campaigns, Smart+, creatives, audiences, catalogs, reports and Business Center, and has a verified listing in Claude's directory.
You sign in with your TikTok login and don't need another provider. New functions usually reach the official server first, and it offers the largest set of TikTok tools in this comparison. There's no draft area or spending limit of its own, so the confirmation settings in your AI app are important. The authorization has to be renewed every 30 days, and other ad platforms aren't included.
* **Complete campaign access:** supports manual, Smart+ and Spark campaigns.
* **Detailed reporting:** includes video, audience and placement data.
* **Two server versions:** adjust how many tools the AI loads.
+ **Direct connection:** no additional company has access to the account.
+ **No price listed:** TikTok doesn't mention a fee.
- **Monthly sign-in:** interrupts scheduled reports if you forget it.
- **No guidance:** you need to know TikTok's campaign structure.
overall: Start with the official server if TikTok is your main channel. Consider another tool if you need drafts, spending limits or several platforms.
:::

## Tools for creating TikTok campaigns

::: tool markifact
best: Turning organic posts into Spark Ads
Markifact is an automation and MCP platform for marketing teams. It connects TikTok with other ad channels, analytics, spreadsheets and messaging tools, and works in ChatGPT, Claude and its own agents.
It can list the organic posts on a connected account, so you can choose one and promote it from the chat. It also searches TikTok's ad library and commercial music, and creates Smart+ and Search campaigns. Actions that write data wait for approval. The Pro plan costs $79 a month and includes 3,000 credits, which is more than a small TikTok account usually needs.
* **Spark Ads workflow:** connects organic posts with paid campaigns.
* **Ad library research:** finds competitors' TikTok ads.
* **Scheduled workflows:** send results to email, Slack or a spreadsheet.
+ **Broad TikTok functions:** covers research, creation and reports.
+ **Approval for changes:** reduces accidental launches.
- **High entry price:** less suitable for occasional campaigns.
- **Credit system:** each report or change uses at least one.
overall: Markifact is the strongest option here for regular Spark Ads. If you only need basic reports, the official server is sufficient.
:::

::: tool adspirer
best: Checking videos before campaign creation
Adspirer is an AI agent for advertising that works in ChatGPT, Claude and Slack. It supports TikTok along with Google, Meta, LinkedIn, Amazon and ChatGPT Ads.
Before it creates a TikTok ad, it checks whether the video is vertical, between 5 and 60 seconds long and saved as MP4 or MOV. It also monitors the hook rate, which shows how many people continue watching after the opening. If campaign creation fails partway through, it removes the incomplete elements. Its TikTok page doesn't mention Smart+, so confirm that your campaign goal is supported.
* **Video validation:** finds format problems before upload.
* **Creative fatigue analysis:** uses hook rate and performance trends.
* **Automatic cleanup:** removes parts of failed campaigns.
+ **Fewer technical errors:** useful if you produce your own videos.
+ **Available in ChatGPT's directory:** avoids a manual server setup.
- **Few free tasks:** 15 a month allow only limited testing.
- **Unclear Smart+ support:** ask before planning a sales campaign.
overall: Adspirer is useful for advertisers who want technical checks and guided campaign creation. Clarify the Smart+ question before you pay.
:::

::: tool opusg
best: Limiting budget increases by the AI
Opus Growth is a hosted connection for ten ad platforms, analytics and website tools. For TikTok, it provides reports, campaign creation and access to leads from instant forms.
New campaigns and ads are created in a paused state. TikTok activates new ads by default, so Opus Growth pauses each ad immediately after creating it. A budget can't rise by more than 50% in one step or 100% in a day, which limits the effect of a misunderstood instruction. It supports Spark Ads, videos, carousels and Smart+. Pro costs $49 a month and includes one TikTok account.
* **Budget safeguards:** restrict single and daily increases.
* **Smart+ campaigns:** support goals that require automation.
* **Lead access:** retrieves submissions from TikTok forms.
+ **Protection against early delivery:** ads stay paused until you activate them.
+ **EU hosting:** relevant for companies with European data requirements.
- **Trial only:** after 7 days, you need a subscription.
- **One account on Pro:** agencies need a higher plan.
overall: Opus Growth is a good choice for one business that wants sales campaigns with firm budget controls. It doesn't create videos.
:::

::: tool adkit
best: Reviewing TikTok ads in a separate draft area
AdKit is an advertising workspace with connections to nine platforms and to AI assistants such as ChatGPT and Claude. It also provides competitor tracking and a creative library.
For TikTok, you can use a library video or an existing post and add the text, button and landing page. The result appears as a draft in AdKit, where you can see the full ad before publication. Set each account to drafts only if the AI shouldn't publish. The TikTok page doesn't describe Smart+ campaigns, so confirm support for sales, apps and leads.
* **Visual drafts:** show the video, text and link together.
* **Permissions by account:** offer read-only, draft and publishing access.
* **Existing TikTok posts:** can be selected for ads.
+ **Clear review process:** helpful when another person approves ads.
+ **Simple sign-in:** no API keys are needed.
- **Smart+ isn't documented:** this may exclude common campaign goals.
- **Publishing enabled at first:** adjust the permission after setup.
overall: AdKit fits teams that want to review complete ads outside the chat. For Smart+ sales campaigns, verify its functions or use another tool.
:::

::: tool mango
best: Creating the video and campaign together
Punchy Mango is an AI agent for ads on TikTok and nine other platforms. It works in ChatGPT, Claude and Cursor (now Grok Build), and includes AI image, video and voice generation.
You can start with product photos or a website, create a vertical video in the chat and prepare a paused campaign with it. The generation price appears before you confirm. Sales and lead campaigns use Smart+, while traffic and video view campaigns are also available. Sales campaigns need a TikTok tag that already records purchases, and the tool tells you if it's missing. App campaigns aren't supported.
* **Video generation:** offers product clips, voice and AI presenters.
* **Smart+ campaigns:** cover sales and lead goals.
* **Daily limit:** begins at $50 per ad account and can only be raised by you.
+ **No finished video required:** reduces the work before a first campaign.
+ **Approval for each action:** new campaigns also remain paused.
- **No customer lists or A/B tests:** limited for advanced TikTok teams.
- **No Spark Ad research:** Markifact is better for organic posts.
overall: Punchy Mango suits small businesses that need a video as well as a campaign. Teams that already have many videos should choose a tool with better testing functions.
:::

## A connection for technical and administrative tasks

::: tool composio
best: Ad appeals and actions across many apps
Composio gives AI assistants access to more than 2,000 applications, including TikTok Ads. It's a general connection platform and isn't designed specifically for marketers.
Its TikTok functions include campaign and Smart+ actions, appeals for rejected ads, Spark code authorization and checks of music rights. You can combine these with other apps, for example to report a rejected ad in Slack. You choose which actions the AI may use in each app. Since it offers little advertising advice, you need to know which TikTok function solves your problem.
* **Appeal requests:** submit rejected ads for another review.
* **Spark authorization:** applies a creator's code.
* **Links between apps:** supports processes with email, chat or spreadsheets.
+ **Large free plan:** includes 10,000 tool calls a month.
+ **Specialized actions:** covers tasks that other tools often omit.
- **No campaign guidance:** it doesn't recommend a strategy.
- **Careful permissions required:** each connected app adds access.
overall: Composio is a useful addition for technical users who want to automate administrative work. It isn't the easiest first connection for campaign analysis.
:::

## Reporting-only connections

::: tool twominutereports
best: Detailed TikTok video analysis
Two Minute Reports is a marketing reporting platform for agencies and brands. It connects data to dashboards, Google Sheets, Google's reporting tool and AI assistants.
Its TikTok connection includes more than 460 fields, such as video watch time, conversions after a view or click, Pangle results and app installs. ChatGPT or Claude can answer questions with this data but can't edit campaigns. You can turn the same data into a recurring report. Prices start at $97 a month, or $81 a month with yearly billing, with three accounts per connector.
* **Video metrics:** show where viewers stop watching.
* **Conversion details:** separate view-based and click-based results.
* **Automated reports:** update dashboards, spreadsheets and presentations.
+ **Read-only by design:** no risk of accidental campaign changes.
+ **Unlimited seats:** suitable for teams and clients.
- **Expensive for one account:** the official server provides basic reports.
- **No optimization actions:** changes require another tool.
overall: Two Minute Reports fits teams that regularly analyze video performance in depth. A single advertiser should first check whether TikTok's own reports are enough.
:::

::: tool swydo
best: Agency reports for several clients
Swydo helps marketing agencies create client reports and monitor results. It combines more than 41 integrations, including TikTok, Meta, Google Ads and Analytics.
With its MCP connector, ChatGPT or Claude can answer questions about any client you've added to Swydo. You can compare TikTok with other channels and turn the answer into a client summary. The connection only reads campaign data. The Connect plan starts at $26 a month with yearly billing and focuses on AI access. Pro adds branded reports, dashboards, goals and alerts from $62 a month.
* **Client structure:** keeps accounts and results organized.
* **Cross-channel questions:** compare TikTok with search and social ads.
* **Reports and alerts:** available on the Pro plan.
+ **Unlimited clients and users:** you pay by data source.
+ **Lower price for AI access:** Connect doesn't require the full reporting suite.
- **No campaign editing:** changes are made elsewhere.
- **Little benefit for one account:** its strengths are in client reporting.
overall: Swydo is a practical choice for agencies that discuss TikTok results with clients. Use a separate tool for campaign work.
:::

## Connections for TikTok and other ad platforms

::: tool pipeboard
best: Experienced advertisers with several channels
Pipeboard connects AI assistants to 11 ad platforms. Its TikTok server has 93 tools for reports, campaigns, Smart+, Spark Ads and TikTok Shop.
Pipeboard maintains the connection without the official server's fixed 30-day renewal, which helps with recurring analysis. It imports videos from Google Drive and Dropbox. You can add a separate address for TikTok or use the combined one for all platforms. Its own comparison recommends TikTok's server for advertisers who use no other channel. The free plan includes two ad accounts and 30 runs a week.
* **TikTok campaign tools:** cover Smart+, Spark Ads and Shop campaigns.
* **Cloud video import:** avoids manual uploads.
* **Read-only address:** removes editing functions for analysis.
+ **No fixed monthly sign-in:** more suitable for automated work.
+ **Consistent use across channels:** compare TikTok with Meta or Google.
- **Technical requests:** you need to describe the campaign structure.
- **Small free allowance:** detailed questions can use several runs.
overall: Pipeboard is the best general option for advertisers who manage TikTok with other platforms. Beginners may prefer Opus Growth or Punchy Mango.
:::

::: tool paidsync
best: Previewing TikTok changes before they happen
PaidSync is an AI agent for analyzing and managing 14 marketing platforms. It's available in its own app, ChatGPT and Claude.
When you ask it to create a TikTok campaign, it first runs a check without making changes and shows the planned result. After you confirm, the campaign is created paused. Activating, pausing and changing budgets also require confirmation. A log records completed changes. At no cost, you can use 30 tasks a month. Its TikTok page doesn't mention Smart+, so ask about sales, app and lead campaigns.
* **Test run:** identifies missing or invalid settings.
* **Prioritized analysis:** ranks problems by their possible savings.
* **Change log:** documents what was changed and when.
+ **Careful editing process:** each important action is confirmed.
+ **Useful across channels:** compares TikTok with other platforms.
- **Smart+ support isn't stated:** this limits certainty for sales campaigns.
- **Task limits:** Plus includes 150 tasks for $25 a month.
overall: PaidSync is suitable for users who want recommendations and a clear preview. If you need confirmed Smart+ support, choose Pipeboard, Markifact or Opus Growth.
:::

## Which TikTok connection should you choose?

- **TikTok is your only ad platform:** use the official server.
- **You manage several platforms:** choose Pipeboard.
- **You promote organic or creator posts:** choose Markifact.
- **You want limits on budget increases:** choose Opus Growth.
- **You need a video and a campaign:** choose Punchy Mango.
- **You want a visual draft:** choose AdKit after confirming your campaign type.
- **You only need reports:** choose Two Minute Reports for detailed video data or Swydo for client accounts.
- **You need appeals or links to other apps:** choose Composio.

Begin with an Analyst login and one ad account. After you've compared several reports with TikTok Ads Manager, decide whether the AI needs permission to make changes.

## FAQ

### Does TikTok have an official connection for ChatGPT and Claude?

Yes. TikTok announced its MCP server for businesses in May 2026. Claude lists it in its directory, and ChatGPT users with a suitable plan can add the server address manually.

### Is TikTok's MCP server free?

TikTok doesn't list a price for it. You still pay for your ads and, if needed, your ChatGPT or Claude plan.

### Can ChatGPT create TikTok ads?

It can if you connect a tool with writing access and use a login with the Operator role. For sales, app promotion and lead generation, the tool must support Smart+. ChatGPT also needs a finished video or a tool that creates one.

### Why does my TikTok connection stop working?

Authorization for the official server expires after 30 days. Sign in again to restore it. If that doesn't help, check whether your role or access to the ad account has changed.

### Can I keep using manual TikTok campaigns?

Yes, for goals such as traffic, reach and video views. Through the API, new manual campaigns for sales, app promotion and leads are limited to Search campaigns. Check TikTok's current rules in Ads Manager before you plan a launch.
