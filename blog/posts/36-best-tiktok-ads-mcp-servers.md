---
title: 13 best TikTok Ads MCP servers for ChatGPT and Claude
keyword: best tiktok ads mcp server
kind: Best tools
live: 2027-01-06T13:32:00Z
desc: Compare 13 TikTok Ads MCP servers by Smart+ support, Spark Ads, reporting, approval steps and price, including TikTok's own official server.
---
A TikTok Ads MCP server connects your TikTok ad account to an AI assistant such as ChatGPT or Claude. You can then ask which videos lose viewers early, compare ad groups or prepare a new campaign without opening TikTok Ads Manager.

The choice became more complicated on January 1, 2027. Since then, TikTok's Marketing API no longer accepts new or copied manual campaigns for sales, app promotion or lead generation, except Search campaigns. Outside tools have to create them as Smart+ campaigns, TikTok's automated campaign type, and not every tool documents support for it.

This guide compares 13 servers, including TikTok's own. For each one, you'll find what it can read and change, how it handles Smart+ and approvals, and where it stops. The information comes from the providers' websites, documentation and pricing pages as of December 2026.

## What is a TikTok Ads MCP server?

MCP (Model Context Protocol) is a standard that lets AI apps use outside software. A TikTok Ads MCP server gives the assistant a defined set of functions for TikTok, for example "get a report" or "create an ad group". The assistant chooses the function, the server calls TikTok's API, and the answer appears in your chat.

Hosted servers run on the provider's systems. You add a web address or a directory listing to your AI app and sign in with TikTok. Self-hosted servers are code that you run yourself, usually with your own TikTok developer app.

The servers on this list fall into two groups. Some only read data. Others can also create campaigns, change budgets and pause ads, which requires more care with permissions.

## What to look for

- **Smart+ support:** without it, a tool can't create new sales, app or lead campaigns, apart from Search. If those are your goals, check this first.
- **Spark Ads:** these promote an existing TikTok post, from your own profile or a creator's, and keep its likes and comments. Tools differ in whether they can find suitable posts, use a creator's code or both.
- **Video sources:** some tools need a video that's already in your TikTok library. Others import from a link, Google Drive or Dropbox, and a few can generate one.
- **Video metrics:** clicks alone don't explain a TikTok result. Look for 2-second and 6-second views, watch time and completion.
- **Approval and defaults:** check whether changes wait for confirmation in the tool itself or only through your AI app's settings, and whether new campaigns start paused.
- **Unit of pricing:** servers charge by ad account, task, credit or data source. Reports count toward the limit in several plans.

## 13 best TikTok Ads MCP servers

::: names
:::

| Server | Best for | Starting price | Smart+ campaigns |
|---|---|---|---|
| TikTok for Business | TikTok-only advertisers | No price listed | Yes |
| AdsMCP | Online stores on TikTok | $29 a month, read-only | On the $79 plan |
| Pipeboard | High creative volume | Free, then $29.90 a month | Yes |
| Markifact | Spark Ads from organic posts | $79 a month | Yes |
| Opus Growth | Limits on budget increases | $49 a month | Conversions, leads and apps |
| Punchy Mango | Advertisers without a video | Free, then $29 a month | Sales and leads |
| AdKit | Team review of drafts | $29 a month, billed yearly | Not documented |
| Adspirer | Video checks and fatigue | Free, then $49 a month | Not documented |
| NotFair | Testing on a free plan | Free, then $99 a month | Not documented |
| PaidSync | Existing campaigns | Free, then $25 a month | Not documented |
| Supermetrics | Governance and CRM reporting | $44 a month, billed yearly | Reports on them |
| Windsor.ai | Low-cost reporting | Free, then $23 a month | No new ones |
| TikTok Ads MCP by ysntony | Self-hosted, read-only access | Free | Read-only |

## Servers built only for TikTok

These two don't connect other ad platforms, but they cover TikTok's functions in the most detail.

::: tool tiktokmcp
best: Businesses that advertise mainly or only on TikTok
The TikTok for Business MCP server is TikTok's official connection for AI assistants. It covers campaign management, bidding, reports, audiences, creatives and catalogs, and it has a verified listing in Claude's marketplace. Other compatible apps can connect through a server address. You sign in with a TikTok for Business login and don't need a developer account.
TikTok offers two addresses. The layered version starts with about 40 tools and loads others when a request needs them, while the flat version provides around 400 at once. For most users, the layered one is easier for the assistant to work with. Smart+ is supported, and new TikTok features should reach this server early. We found no approval step or spending limit in its documentation, so set your AI app to ask before every tool that writes.
* **Campaign and bid management:** creates and edits campaigns, including Smart+ ads.
* **Catalog tools:** read and manage product feeds, product sets and catalog videos.
* **Integrated reports:** return results by campaign, audience and video.
* **Two server versions:** let you choose how many tools the assistant sees.
+ **Direct connection:** no additional company stores or processes your TikTok data.
+ **Widest function set:** around 400 tools, more than any other server listed here.
+ **Simple access:** no developer app or API key is required.
- **No built-in safeguards described:** approvals depend on your AI app.
- **TikTok only:** comparisons with Meta or Google need a second tool.
- **Authorization expires:** you have to sign in again every 30 days.
overall: Start with TikTok's server if it's your main channel and you're comfortable with setting permissions yourself. Teams that need drafts, spending limits or several platforms should choose another option.
:::

::: tool adsmcp
best: Online stores that spend most of their budget on TikTok
AdsMCP is a hosted server for TikTok Ads that works with Claude, ChatGPT and Codex. It provides 245 tools approved by TikTok for its app, of which 121 only read data. They cover campaigns, catalog ads, audiences, comment moderation, pixels, automated rules and offline events.
Its focus is on finding out why revenue changed. You can compare TikTok's reported purchases with Shopify orders and Google Analytics sessions that you provide, which helps to separate a tracking problem from a weak campaign. The plan determines what the assistant may do. The trial and the $29 Starter plan are read-only. The $79 Pro plan adds 124 writing tools for budgets, Smart+, GMV Max and audiences, and these stay off until the account owner enables them.
* **Attribution check:** compares TikTok purchases with store orders and sessions.
* **Catalog ads:** 42 tools for product feeds and dynamic ads.
* **Comment moderation:** reads and manages comments on ads.
* **GMV Max and Smart+:** campaign management for TikTok Shop and automated sales campaigns.
+ **Write access is opt-in:** you can evaluate the reports without risk of a change.
+ **Built for stores:** catalog, pixel and order questions are covered in one tool.
+ **Trial without a card:** 14 days on one ad account.
- **Starter can't edit:** managing campaigns costs $79 a month.
- **Daily limits:** 300 tool calls on Starter and 2,000 on Pro.
- **No other platforms:** Meta and Google data stay separate.
overall: AdsMCP is the best fit for stores that need TikTok detail and want to check attribution. A business with small TikTok budgets can get basic reports from TikTok's own server.
:::

## Servers for creating campaigns and ads

These tools cover several ad platforms and document support for Smart+, so they can build new sales or lead campaigns.

::: tool pipeboard
best: Teams that test many videos every week
Pipeboard is a hosted MCP service for 11 ad platforms, with 93 tools for TikTok. It works in Claude, ChatGPT, Cursor and other compatible apps. It's designed for people who already know how their campaigns should be structured and want to build and edit them faster.
For TikTok, it creates manual campaigns where the API allows them and Smart+ campaigns for the rest. A single Smart+ ad can hold up to 50 creatives, and videos can be imported from a link, Google Drive or Dropbox. If a creator sends 20 clips, you can share the folder and have the assistant build the ad from it. It also accepts Spark codes and can submit an appeal when a Smart+ ad is rejected. GMV Max campaigns can be read and edited but not created.
* **Folder import:** turns files in Google Drive or Dropbox into TikTok creatives.
* **Smart+ ads:** combine up to 50 videos in one ad.
* **Spark Ads:** use a creator's authorization code.
* **Ad appeals:** request another review after a rejection.
+ **Suited to volume:** creative testing needs fewer manual uploads.
+ **Unlimited runs on paid plans:** frequent reports don't raise the price.
+ **Read-only access available:** useful while you evaluate it.
- **No new GMV Max campaigns:** TikTok Shop sellers need Ads Manager or AdsMCP for that.
- **Small free allowance:** 30 tool runs a week and two ad accounts.
- **No creative guidance:** it won't suggest which idea to film next.
overall: Pipeboard is the strongest multi-platform choice for teams that produce a lot of video. Beginners who want recommendations should look at a more guided tool.
:::

::: tool markifact
best: Turning successful organic posts into Spark Ads
Markifact lets marketing teams run tasks through AI agents, saved workflows or an MCP connection. It covers 14 ad platforms, among them TikTok, and connects to analytics, spreadsheets and messaging apps. You can use it through ChatGPT, Claude, Slack or its own app.
Its TikTok functions go beyond campaign editing. The assistant can list the posts on a connected profile, identify the ones with the best results and set them up as Spark Ads in the same conversation. It can also search TikTok's ad library and commercial music, and create Smart+ and Search campaigns. Each change waits for your approval in the chat or in Slack. Reports, lists and changes cost one credit each, so a detailed weekly review uses more of the monthly allowance than a single budget change.
* **Organic post analysis:** finds posts that are suitable for promotion.
* **Ad library search:** shows what competitors run on TikTok.
* **Smart+ and Search campaigns:** created from a written request.
* **Scheduled workflows:** repeat reports or checks without a prompt.
+ **Efficient use of existing content:** no new video is needed for a first Spark Ad.
+ **Approval on every write action:** requests can be answered outside the chat.
+ **Unlimited ad accounts:** included in the Pro plan.
- **Single seat on Pro:** collaboration requires Team for $249 a month.
- **Credits limit heavy use:** Pro includes 3,000 a month.
- **Price:** $79 a month is high if you run one or two campaigns.
overall: Choose Markifact if you post on TikTok regularly and want to promote what already works. Advertisers without an active profile will use only part of it.
:::

::: tool opusg
best: Smart+ lead and conversion campaigns with budget safeguards
Opus Growth connects ten ad platforms, analytics and website tools to ChatGPT, Claude, Grok, Cursor and other AI apps. It's a hosted service with servers in Germany, aimed at businesses that manage their own ads and at agencies.
On TikTok, it supports Smart+ campaigns for website conversions, leads and app installs, along with standard campaigns for the goals TikTok still allows. Its documentation explains the 2027 rules clearly, which helps when a campaign request is refused. Changes appear as a preview before you confirm them. A budget can rise by no more than 50% in one step or double within a day, so a typing error has a limited effect. New ads are paused directly after creation, because TikTok activates them by default.
* **Smart+ setup:** covers conversions, leads and app promotion.
* **Increase limits:** restrict each budget change and the daily total.
* **Audience tools:** create custom and lookalike audiences.
* **Instant form leads:** retrieves submissions from TikTok forms.
+ **Protection against budget errors:** the limits apply to every request.
+ **Unlimited use:** the paid plans don't count tasks or reports.
+ **EU hosting:** relevant if your company has data location rules.
- **Product sales in Smart+:** its documentation doesn't mention catalog campaigns.
- **Trial only:** there's no free plan after the 7 days.
- **One account per platform on Pro:** several TikTok accounts need the $99 plan.
overall: Opus Growth suits small teams that run lead or conversion campaigns and want firm limits. Stores that depend on catalog ads should compare AdsMCP.
:::

::: tool mango
best: Advertisers who don't have a finished video
Punchy Mango manages ads on TikTok and nine other platforms from ChatGPT, Claude or Cursor (now Grok Build). It's an AI ad agent with a built-in studio that generates images, videos and voiceovers with 29 AI models.
Most servers on this list expect you to bring a video. Here, you can create a vertical clip in the chat, see the price before it's made and use it in a new campaign. Sales and lead campaigns are created as Smart+, and traffic and video view campaigns are available too. A new campaign contains one ad set with one ad and is always paused, and further ads are added individually. It has no function for finding organic posts, so Markifact is the better choice for Spark Ads.
* **Video creation:** produces 9:16 clips with optional voice.
* **Paused campaigns:** nothing starts until you approve it.
* **Account check:** looks for rejected TikTok ads, broken links and missing tracking.
* **Daily limit:** starts at $50 per ad account and can only be raised by the owner.
+ **Video and campaign in one tool:** a first test doesn't need a separate editor.
+ **Every change needs a yes:** the approval can't be turned off in the chat.
+ **Free plan:** 15 tasks a month and one ad account.
- **No app campaigns:** these need TikTok's server, Opus Growth or another tool.
- **No catalogs, customer lists or A/B tests:** this limits larger stores.
- **Basic results view:** it shows spend, results and clicks, without watch time.
overall: Punchy Mango fits small businesses that want to start on TikTok without existing videos. Teams that already have footage and need detailed video metrics should choose another server.
:::

## Servers for review, checks and account management

These tools can also make changes, but their TikTok pages leave questions about Smart+. They're most useful for drafts, analysis and work on campaigns that already exist.

::: tool adkit
best: Teams in which one person prepares ads and another publishes them
AdKit is an advertising workspace for nine platforms that you control from ChatGPT, Claude or another AI agent. It combines account management with an ad library, competitor tracking and a creative generator, and it's an approved TikTok partner.
The assistant doesn't write to TikTok directly. It creates a draft in AdKit, where a colleague can check the video, text and button before publishing. Ads can use a video from your TikTok library or an existing post. The assistant can also point out creative fatigue and draft the pauses. You choose read-only, drafts only or publishing rights for each ad account. New projects allow publishing at first, so change that setting before you invite your team. Its TikTok page doesn't mention Smart+.
* **Draft review:** shows the complete ad outside the chat.
* **Bulk upload:** builds ads from a set of up to 50 creatives.
* **Account permissions:** define what the assistant can do in each account.
+ **Clear separation of roles:** preparation and publication are two steps.
+ **No seat fees:** every plan includes unlimited team members.
+ **Unlimited use:** drafts and reports aren't counted.
- **Smart+ isn't documented:** ask support before you plan a sales campaign.
- **No TikTok competitor tracking:** that feature covers Meta, Google and LinkedIn.
- **Trial only:** after 7 days, you need a subscription.
overall: AdKit is a good option for teams that need a second person to approve ads. For one person with one account, the draft step adds little.
:::

::: tool adspirer
best: Finding out why a video is losing performance
Adspirer plans, builds and monitors campaigns on TikTok, Google, Meta, LinkedIn, Amazon and ChatGPT Ads. It's available in ChatGPT's and Claude's directories and can also be used through Slack or email.
Its 37 TikTok tools are strongest in diagnosis. They measure how many viewers stay past the opening, identify videos that are wearing out and judge wasted spend according to the campaign's goal, so an awareness campaign isn't rated on sales. Before creating an ad, Adspirer checks that the video is vertical and between 5 and 60 seconds long. New campaigns are paused. The TikTok documentation doesn't mention Smart+, which matters if you want to create sales, app or lead campaigns.
* **Hook and fatigue analysis:** shows where and when a video loses attention.
* **Waste analysis:** takes the campaign objective into account.
* **File validation:** detects format problems before the upload.
+ **Useful creative feedback:** helps you decide which video to replace first.
+ **Quick installation:** no server address is needed in ChatGPT or Claude.
+ **Free plan on all platforms:** no card is required.
- **Uncertain Smart+ support:** confirm it before you subscribe.
- **Video only on TikTok:** carousels and image ads aren't supported.
- **15 free tasks a month:** enough for a trial but not for weekly reviews.
overall: Adspirer is a good second opinion on existing videos. Choose a server with documented Smart+ support to build new conversion campaigns.
:::

::: tool notfair
best: Trying a TikTok connection over several weeks at no cost
NotFair connects eight ad platforms to Claude, ChatGPT, Codex and Cursor. It began with Google Ads and now includes TikTok, Meta, LinkedIn, Reddit, Microsoft, X and ChatGPT Ads, along with Google Analytics and Search Console.
There are 96 TikTok tools. The assistant stages each change with the account, the item and the new value, and it runs only after you approve it. New campaigns and ads are created switched off unless you ask otherwise. The free plan offers seven days without a limit and then 300 operations a month. It's therefore sensible to do the first full account review during that week. Two ad accounts are included, shared across all platforms, so one TikTok and one Google account use the allowance.
* **Staged changes:** list the exact edit before it runs.
* **Server-side limits:** reject bids and budgets outside an allowed range.
* **Batch operations:** combine several requests in one call.
* **Change record:** logs each edit with its time and result.
+ **Generous free plan:** 300 operations cover regular small checks.
+ **Unlimited operations on Growth:** the paid plan has no task counter.
+ **Approval by default:** proposals always show the new value.
- **Undo is limited:** the history and undo functions are described for Google Ads.
- **Few account spots:** two on Free and five on Growth, at $10 for each extra one.
overall: NotFair is a low-risk way to find out whether you'll use an AI connection. Its TikTok pages don't mention Smart+, so ask about it before you plan a sales campaign.
:::

::: tool paidsync
best: Adding TikTok to accounts already managed in PaidSync
PaidSync is an AI agent that reviews ad accounts, ranks problems by cost and prepares fixes. It covers 14 platforms and works in its own app, ChatGPT and Claude.
TikTok is one of its smaller integrations, with 30 tools for campaigns, ad groups, ads, budgets, bids and targeting. The assistant runs a check first, shows what would change and applies it after you confirm. New campaigns start paused. According to its TikTok documentation, there's no breakdown by age, gender or placement, and it can't create audiences. Smart+ isn't mentioned. Data can be one to two hours behind. A change uses one task, and four look-ups together also use one, which stretches the allowance for simple questions.
* **Dry run:** shows the planned change before it's applied.
* **Prioritized findings:** order problems by the money involved.
* **Slack alerts:** send daily reports and warnings.
+ **Efficient reporting allowance:** four look-ups count as one task.
+ **Affordable entry:** Plus costs $25 a month for 150 tasks.
+ **One list for all channels:** TikTok issues appear next to Google and Meta.
- **No audience creation or demographic split:** important for detailed testing.
- **Smart+ isn't documented:** new sales campaigns may not be possible.
- **30 free tasks a month:** limited for a first account review.
overall: PaidSync makes sense if you already use it for Google or Meta. It isn't the first choice for an account that spends mostly on TikTok.
:::

## Servers for reporting

::: tool supermetrics
best: Marketing teams that report TikTok results to management
Supermetrics is a marketing data platform that sends data to spreadsheets, dashboards, warehouses and AI assistants. Its TikTok source includes video metrics and separate reports for Smart+ and GMV Max campaigns.
The advantage over a simple connection is the ability to combine sources. You can match TikTok spend with CRM data and check whether clicks led to customers. It can also manage campaigns. An administrator has to enable changes for each ad account, decides which ones need sign-off and can cap budget moves. New campaigns start paused. Chatting through ChatGPT or Claude doesn't use the AI credits in the plan, but data sources, accounts and users are limited.
* **Video reporting:** covers watch metrics for each ad.
* **CRM matching:** relates ad spend to customers and deals.
* **Supermetrics Studio:** turns a request into a live dashboard.
* **Change controls:** sign-off rules, budget caps and a history.
+ **Reports beyond the platform:** shows more than TikTok's own conversions.
+ **Structured permissions:** suited to larger teams.
+ **Reusable data:** the same source feeds dashboards and spreadsheets.
- **Small Starter plan:** one user and two data sources from $44 a month, billed yearly.
- **Higher costs with growth:** the next plan starts at $177.
overall: Supermetrics is worth the price if reporting is a regular part of your job. For one campaign, it offers more than you need.
:::

::: tool windsor
best: Inexpensive TikTok reports with simple edits
Windsor.ai moves marketing data from more than 350 sources to AI assistants, spreadsheets, warehouses and BI tools. TikTok can be the single source included in its permanent free plan.
In ChatGPT or Claude, you can ask about TikTok results and compare them with other channels. It can also pause campaigns, adjust budgets, bids and targeting, and add video ads. Its documentation states that new sales, app and lead campaigns can't be created and refers users to TikTok Ads Manager. Writing is enabled at first for new users, so turn it off if you only want reports. The free plan looks back 30 days, while paid plans provide up to 10 years of history.
* **350+ sources:** place TikTok next to store, CRM and analytics data.
* **Scheduled exports:** update sheets and dashboards automatically.
* **Basic campaign edits:** budgets, status, bids and targeting.
+ **Free for one TikTok account:** no card is needed.
+ **Clear documentation:** states which campaign types aren't possible.
+ **Low paid price:** Basic costs $23 a month, or $19 billed yearly, for three sources and unlimited users.
- **No new conversion campaigns:** sales, apps and leads are excluded.
- **Write access is on by default:** review it during setup.
- **Short free history:** 30 days isn't enough for seasonal comparisons.
overall: Use Windsor.ai as a reporting tool that can also make small corrections. Choose Pipeboard or Markifact to build campaigns.
:::

::: tool ysntonymcp
best: Developers who need a small, read-only server
TikTok Ads MCP by ysntony is an open source project on GitHub under the MIT license. It has six tools, which retrieve business centers, ad accounts, campaigns, ad groups, ads and reports. It can't modify an account.
You download the code, install it with Python 3.10 or later and add it to an AI app that can run local servers, such as Claude Desktop or Cursor. You also need your own TikTok developer app with Marketing API access, including an app ID, a secret and an access token. TikTok has to approve the app first. In return, no third company handles your data, and the code is short enough for a security team to review.
* **Six read-only tools:** cover the account structure and reports.
* **Filters and pagination:** limit results by status, goal, date or placement.
* **Several advertisers per request:** useful for a small group of accounts.
+ **No risk of changes:** the server has no writing functions.
+ **Free of charge:** there's no subscription or usage limit from the project.
+ **Easy to inspect:** few functions and open code.
- **Technical setup:** it requires Python and an approved TikTok app.
- **No GMV Max reports:** the older report type isn't supported.
- **Small project:** maintenance depends on a few contributors.
overall: This server is suitable for developers who want full control over a reporting connection. Everyone else can get similar data from a hosted service with one sign-in.
:::

## How to choose a TikTok Ads MCP server

- **TikTok is your only channel:** start with TikTok's own server and restrict its writing tools in your AI app.
- **You run a store:** use the AdsMCP trial to compare TikTok purchases with your orders, then decide whether you need write access.
- **You produce many videos:** Pipeboard reduces the upload work. Markifact is better if your content is already on your profile.
- **You want leads or conversions with strict limits:** choose Opus Growth.
- **You have no video:** Punchy Mango can create one and prepare the campaign.
- **Several people approve ads:** compare AdKit's drafts with the sign-off rules in Supermetrics.
- **You mainly need reports:** Windsor.ai is the affordable option.

If TikTok is one of several channels, also read our comparison of [AI tools for managing ads on several platforms](/blog/best-ai-tools-for-managing-ads-on-several-platforms). The setup itself is described in the guide to [connecting TikTok Ads to ChatGPT or Claude](/blog/how-to-connect-tiktok-ads-to-chatgpt-or-claude).

Whichever server you select, connect it with read access first and ask for yesterday's spend. Compare the figure with TikTok Ads Manager in the same time zone before you allow any changes.

## FAQ

### Does TikTok have an official MCP server?

Yes. TikTok for Business offers a hosted MCP server that works with Claude, ChatGPT and other compatible apps. It covers reports, campaigns, creatives, audiences and catalogs. TikTok doesn't list a price for it.

### Can an MCP server create Smart+ campaigns?

Several can. TikTok's own server, AdsMCP on the Pro plan, Pipeboard, Markifact, Opus Growth and Punchy Mango document Smart+ support, although the goals differ. Windsor.ai can't create new sales, app or lead campaigns.

### Which TikTok Ads MCP server is free?

TikTok lists no fee for its server, and the ysntony project is open source. Pipeboard, Adspirer, NotFair, PaidSync, Windsor.ai and Punchy Mango have free plans with limits on tasks, accounts or history.

### Can I use Spark Ads through ChatGPT or Claude?

Yes, if the server supports them. Pipeboard accepts a creator's code, Markifact can find posts on your own profile, and AdKit can use an existing post. A creator has to authorize the video before you can promote it.

### Is it safe to give an AI access to my TikTok ad account?

It depends on the permissions. Connect a login with the Analyst role for reports, because TikTok then rejects any edit. If you allow changes, use a server or AI app setting that asks for confirmation, and check that new campaigns are created paused.
