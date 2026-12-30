---
title: How to run Meta ads with Claude
keyword: run meta ads with claude
kind: How to
date: 2026-12-29
desc: Connect Claude to Facebook and Instagram ads, diagnose a drop in results and launch new ads with approval. Includes prompts, fixes and 12 tools.
---
When the cost per sale on Meta rises, the cause isn't always visible in Ads Manager. It may be ad fatigue, higher auction prices, a tracking error, a problem on the website or normal variation. Each requires a different response.

Claude can compare periods, examine every ad and test each explanation against the data. With a connector, it works with live figures and can prepare the fix as well.

This guide shows how to connect Claude to Facebook and Instagram ads, how to diagnose a decline step by step and how to launch a replacement ad. The tool section compares 12 products by what they add to Claude, using their documentation, websites and prices from December 2026.

## What you need before starting

- **A Claude account.** The free plan supports one custom connector. Larger analyses may reach its message limit.
- **Permission to manage the ad account.** Check your role in Meta's business settings. If an agency owns the account, request access early, since a transfer can take days.
- **Order figures from your store.** They're the independent reference you need to detect tracking errors.
- **Your target cost per sale.** Calculate it from your margin. A $37 cost per sale can work for a $140 product and isn't viable for a $29 one.

## Step 1: Choose how Claude gets the data

You have three options:

- **Export from Ads Manager:** download a report with a breakdown by day and upload the file. It requires no setup, includes any metric you select and is sufficient for a single diagnosis.
- **Meta's own MCP server:** the official connection at `https://mcp.facebook.com/ads`. It provides detailed account data, but Meta is enabling it gradually.
- **A hosted connector:** a third-party service with a sign-in through Facebook. It's the simplest option for ongoing work.

MCP (Model Context Protocol) is the technical standard behind all connectors in Claude.

## Step 2: Connect Claude to Meta

These steps use Punchy Mango as an example of a hosted connector:

1. Go to claude.ai/customize/connectors and select **Add**, then **Add custom connector**.
2. Paste `https://punchymango.com/mcp`, select **Continue**, enter a name and keep OAuth.
3. Select **Connect**, enter your email address and confirm with the 6-digit code.
4. Open a new chat, select the plus button and switch the connector on under **Connectors**.
5. Ask Claude to connect Meta. Sign in with Facebook and select a single ad account.
6. Ask for yesterday's spend and compare it with Ads Manager.

For Meta's server in Claude Code with your own Meta app, the documentation gives this command:

`claude mcp add --transport http --client-id <META_APP_ID> meta-ads https://mcp.facebook.com/ads`

If Meta reports that your account isn't enabled, the rollout hasn't reached it. A hosted connector works in the meantime, because it uses Meta's regular advertising access.

## Step 3: Rule out tracking and normal variation

Before you analyze ads, compare Meta's purchases with the orders in your store for the same dates:

- **Orders are stable, Meta reports fewer purchases:** the ads may be working and tracking is the likely problem. Check the pixel and Conversions API in Events Manager.
- **Both decreased:** continue with step 4.
- **The change is small or based on few sales:** wait. An account with ten sales a week can vary by 20% or more without a specific cause.

This comparison takes a few minutes and prevents you from replacing good ads because of a measurement error.

## Step 4: Diagnose the decline

Use this prompt with an export or a connector:

::: prompt Find out why Meta results dropped
My Meta cost per sale went from [amount] to [amount]. Compare the last 7 days with the 7 days before. Don't change anything.

Check these causes in order and say if the numbers support each one:
1. Tracking: did sales in my shop drop too, or only in Meta? (My shop had [number] orders last week and [number] the week before.)
2. Delivery: did the cost to show ads go up (CPM)?
3. The ads: did fewer people click? Did people see the same ad more often (frequency)?
4. The page: did clicks stay the same while sales dropped?
5. Changes: was anything paused, added or edited?

Tell me the most likely cause, how sure you are, and one thing I could do this week. If it's probably normal ups and downs, say that.
:::

Not every connector provides all of these metrics. Punchy Mango reports spend, results, cost per result, return and clicks, but no CPM, frequency or click-through rate. For points 2 and 3, add an Ads Manager export with those columns, or use a connector that includes them, such as Meta's server or Pipeboard.

## Step 5: Interpret the result

The pattern in the data usually indicates where to act:

| Pattern | Likely cause | First action |
|---|---|---|
| CPM up, click rate stable | More competition or a seasonal effect | Keep the ads, review the budget |
| Frequency up, click rate down | Ad fatigue | Prepare a new version of the ad |
| Clicks stable, sales down | Website, price or stock problem | Test the page and checkout on a phone |
| Meta sales down, store sales stable | Tracking fault | Check events and attribution settings |
| Results changed after an edit | New learning phase | Avoid further changes for several days |

As an example, a skincare store spends $80 a day, and its cost per sale rises from $24 to $37. Store orders fell as well, so tracking is unlikely to be the cause. CPM increased by only 6%. The main video now has a frequency of 4.8, and its click rate fell by a third. The evidence points to ad fatigue.

## Step 6: Prepare and launch the replacement

Don't pause a tired ad immediately if it still produces sales at an acceptable cost. Reduce its budget if necessary, prepare a new version and compare both.

::: chat Sample chat with made-up numbers
You: The export shows that the main video has a frequency of 4.8. Create a new opening for it, with the same product and the empty bottle in the first shot.
Mango: I can make a 9:16 video for this. Here are the available models with their prices. Once you approve the result, I can add it to the same ad set as a new, paused ad.
You: Use the first model. Also lower the ad set "Routines" to $30 a day until the new ad is live.
Mango: The budget change is ready: "Routines" from $50 to $30 a day. It hasn't been sent. Do you want to apply it?
:::

Change one element at a time, for example the opening scene. If you replace the video, the text and the offer together, you won't know which one made the difference.

Check every claim before launch. Statements about health results, before-and-after images and wording that refers to a person's condition can violate Meta's advertising standards.

## Step 7: Wait, then compare

Leave the ad set unchanged for at least four to seven days. Meta aims for roughly 50 optimization events a week per ad set, and substantial edits can restart learning.

Then ask Claude to compare the new ad with the old one over the same days: spend, clicks, purchases and cost per purchase. Request the number of purchases for each. With fewer than about 20, treat the result as preliminary.

## Common problems and how to fix them

- **Claude doesn't use the connector.** Switch it on in the current chat, and mention the ad account in your request.
- **The explanation sounds certain but the data is thin.** Ask for evidence for and against each cause. Claude tends to offer a reason even when the change is random.
- **It recommends merging ad sets.** This can help small budgets, but it also restarts learning. Do it only if the ad sets clearly receive too few conversions.
- **It overlooks the content of a video.** Campaign data shows how a video performed, not what a viewer noticed. Watch the first three seconds yourself.
- **Purchases differ from Ads Manager.** Compare attribution windows, time zones and the exact dates.

## Tools for running Meta ads with Claude

::: names
:::

### For managing Meta campaigns

These connectors let Claude read the account and make changes after approval.

::: tool mango
best: Diagnosing a problem, making the new ad and launching it in one place
Punchy Mango connects Claude, ChatGPT and Cursor (now Grok Build) with Meta and nine other ad platforms. It includes models for images, video and voice and is intended for small advertisers who create their own ads.
For this guide, its strength is the transition from finding to action. After you've identified a tired ad, it can generate a new version, show the price first and add it to the existing ad set as a paused ad. It can also change the text of a live Meta ad. The diagnosis itself needs additional data, because CPM and frequency aren't available. Uploading an Ads Manager export to the same chat fills that gap.
* **New ads for existing ad sets:** are added individually after approval.
* **Video and image models:** create vertical, square and portrait formats.
* **Fault detection:** finds rejected ads, broken links and tracking problems.
+ **No separate design tool:** a new version can be produced in the same chat.
+ **Free for one ad account:** includes 15 tasks a month and $1 of credit.
+ **Daily limit:** prevents spending above the amount set on the website.
- **Incomplete diagnostic data:** no CPM, frequency or click-through rate.
- **No split-test setup:** A/B tests must be created in Ads Manager.
- **No background checks:** it doesn't report a decline by itself.
overall: Punchy Mango is a good match for small teams that need to replace ads as well as analyze them. For detailed diagnosis, combine it with exports or choose Meta's server.
:::

::: tool metamcp
best: The most complete Meta data directly from the source
Meta's MCP server gives Claude official access to ad accounts. It supports reporting, campaign management, catalogs, signal diagnostics and experiments. It's designed for developers and advertisers with technical knowledge. It works for both Facebook and Instagram, and can be used in Claude or Claude Code.
It's particularly useful for steps 3 to 5. Claude can check event quality, read the activity log to see recent edits and compare the usual delivery metrics. It can also set up an A/B test for the replacement ad, a function the hosted connectors here rarely offer. Access depends on Meta's gradual rollout, and account-level rules for AI agents aren't available to everyone. Limit permissions in Meta's business settings before you begin.
* **Event diagnostics:** examine the pixel and other signals.
* **Activity log:** lists changes to the account.
* **A/B tests and lift studies:** can be managed through the connection.
+ **Official access:** no other company processes the account data.
+ **Meta help search:** Claude can look up current platform guidance.
+ **Catalog functions:** support stores with many products.
- **Limited availability:** some accounts still have to wait.
- **Developer-oriented instructions:** setup is harder than with a standard connector.
- **One platform:** Google or TikTok need a separate connection.
overall: Meta's server should be the first choice for Meta-only advertisers who have access and can handle the setup. Others can start with a hosted connector.
:::

::: tool madgicx
best: Claude access combined with a specialized Meta platform
Madgicx is a management platform for Facebook and Instagram ads. It offers audits, automation, creative generation and reporting for online stores and agencies. An MCP connection makes part of the platform available in Claude.
In Claude, you can review campaigns, creatives, change history and event quality, pause ads and adjust budgets or bids after confirmation. New campaigns are created in the Madgicx app. The app also detects creative fatigue and compares Meta's sales with Shopify, two checks that relate directly to this guide. It's more useful as a combination of app and chat than as a connector alone.
* **Fatigue detection:** highlights ads whose performance is falling.
* **Budget and bid edits:** can be confirmed in Claude.
* **Ad generation:** creates new images from successful examples in the app.
+ **Meta-specific recommendations:** go beyond the raw account data.
+ **Shopify comparison:** helps distinguish tracking errors from lost sales.
+ **Automation available:** suitable actions can run without a prompt.
- **No campaign creation in Claude:** switch to the app for new campaigns.
- **Spend-based subscription:** starts at $45 and increases with ad spend.
overall: Madgicx is worth considering if you want a full Meta platform and use Claude as an additional interface. It's too extensive if you only need a connector.
:::

::: tool pipeboard
best: Detailed Meta analysis and editing through Claude
Pipeboard offers more than 130 Meta tools for Claude and other assistants and supports ten additional ad platforms. Its users include performance marketers, agencies and developers. Pipeboard is a Meta Business Partner. You use it entirely through the assistant, with a web account for connections and settings.
Claude can retrieve performance by ad, placement and age group, copy a campaign, change targeting and upload creatives. This covers the full diagnosis, provided you ask for the right breakdowns. For an analysis without risk, use the read-only version of the address. Pipeboard identifies ad accounts by ID, which is reliable for agencies but less convenient for a single business. It doesn't produce images or videos.
* **Detailed breakdowns:** show delivery and results by segment.
* **Creative library:** connects files with their performance.
* **Paused campaigns:** are the default for new Meta campaigns.
+ **Extensive control:** covers most functions of Ads Manager.
+ **Read-only address:** blocks changes at the server.
+ **Multiple Facebook logins:** support separate client access.
- **No prepared diagnosis:** the method and prompts have to come from you.
- **Weekly limit on Free:** 30 tool runs may not cover a complete analysis.
overall: Pipeboard is recommended for experienced Meta advertisers who want Claude to work in detail. Less experienced users benefit more from Madgicx or Ryze AI.
:::

::: tool ryze
best: Recurring diagnosis for several Meta accounts
Ryze AI monitors Meta, Google, TikTok, LinkedIn and Microsoft accounts and proposes corrections. It provides its own app and a Claude connector. Freelancers and agencies can connect an unlimited number of ad accounts. It's a finished product with its own recommendations and not only a data connection.
Instead of waiting for you to notice a decline, it checks accounts throughout the day. Meta findings include weak placements, tired ads and purchases that are counted twice. In Claude, you can ask about the reasoning and discuss which proposal to approve. The estimated savings help with prioritizing but remain forecasts. Compare them with the actual result after a change.
* **Regular account scans:** detect unusual changes without a prompt.
* **Duplicate conversion checks:** reveal inflated results.
* **Creative suggestions:** use findings from the account and the Ad Library.
+ **Flat price for many clients:** ad accounts aren't counted.
+ **Workspace control in Claude:** access can be limited to selected clients.
+ **Documented proposals:** each shows the old and new state.
- **No free connector:** a trial or subscription is necessary.
- **Shared monthly credits:** scans and creative work use the same amount.
overall: Ryze AI suits professionals who need a similar diagnosis for many accounts every week. A single advertiser can use this guide with a less expensive connector.
:::

::: tool adkit
best: Preparing replacement ads as drafts for a colleague
AdKit connects Claude with Meta and eight other ad platforms. Its app includes drafts, an ad library, competitor alerts and a creative studio. Brands and agencies use it when several people work on ads.
After the diagnosis, Claude can prepare several new versions and save them in AdKit. A colleague then checks the preview, text and link without having to follow the chat. Set the account to drafts only if Claude shouldn't be able to publish. The ad library helps to find different concepts for the replacement, for example by showing which formats a competitor has been running recently.
* **Draft workflow:** separates preparation and publication.
* **Bulk creation:** prepares up to 50 creatives.
* **Competitor alerts:** report new Meta ads from selected companies.
+ **Easy collaboration:** members are unlimited on both plans.
+ **Creative studio included:** ads can be generated from existing examples.
+ **Fixed price:** use isn't measured in tasks or credits.
- **Analysis is less developed:** creative reports are still announced as coming soon.
- **No free plan:** a card is needed for the 7-day trial.
overall: AdKit is the best choice when ads need a formal review. For a deeper analysis of delivery problems, Pipeboard or Meta's server is stronger.
:::

::: tool paidsync
best: Checking whether a correction improved results
PaidSync connects Claude to 14 advertising and measurement platforms. It audits accounts, prepares corrections and records changes. It's intended for marketers who optimize existing campaigns. You can use the same account in Claude and in PaidSync's own app, which also shows approval cards.
It supports the beginning and end of this guide. For step 3, it can read Google Analytics and Tag Manager as well as Meta, which helps to locate a tracking fault. For step 7, it compares the seven days before and after a change. In Claude, edits run as a test first and require confirmation. Agencies can connect Meta through a system user, so access doesn't depend on an employee's personal profile.
* **Audit by financial impact:** places the costliest issue first.
* **Before-and-after comparison:** evaluates the effect of an edit.
* **System user connection:** links agency access to the business.
+ **Tracking tools included:** measurement can be examined with the ads.
+ **Preview by default:** changes aren't applied immediately.
+ **Entry plan for $25:** listed by the company with 150 tasks.
- **No creative tools:** replacement ads must be made elsewhere.
- **Limited free allowance:** 30 tasks a month according to the company's site.
overall: PaidSync is a good choice for advertisers who want a documented optimization process. It needs to be combined with a creative tool to handle ad fatigue.
:::

::: tool synter
best: A free, read-only start with Claude
Synter offers a Claude plugin and an open source server for more than 30 ad platforms, including Meta. Reading is free, while creating and editing campaigns requires a subscription. Its users are mainly technical marketing teams.
The free version covers reports and conversion checks, so it can support steps 3 to 5 without any possibility of changing the account. You can apply the findings manually in Ads Manager. If you later want Claude to prepare campaigns, Solo adds drafts and individual approvals for $20 a month. State the platform and account in every request, because the large number of available tools can otherwise lead to unnecessary queries.
* **120 read-only tools:** provide reports and account checks.
* **Tracking audit:** looks for incomplete conversion measurement.
* **Paid campaign drafts:** stay inactive until approved.
+ **No cost for analysis:** the free server has no time limit.
+ **No editing risk:** the free version can't change campaigns.
+ **More channels available:** useful if you plan to expand beyond Meta.
- **Manual implementation on Free:** fixes have to be made in Ads Manager.
- **Technical documentation:** setup may take longer for beginners.
overall: Synter is a good first step if you want to test Claude's analysis without giving it write access. It offers fewer Meta-specific functions than Madgicx.
:::

### For creative ideas and new ads

If the diagnosis points to ad fatigue, these products help to develop the next version.

::: tool atria
best: Researching concepts and planning the next ads
Atria combines an ad library, creative analysis and production tools. Its AI strategist, Raya, evaluates ads and suggests new concepts. It's designed for creative teams and performance marketers and can be connected to Claude.
You can search for ads in your category, analyze why they work and turn the findings into a brief or a new image. When your Meta account is connected, Raya also uses your own results. That requires Core, at $129 a month with yearly billing, because the $39 Maker plan has no ad account connection. Core includes 25 Meta launches a month and lets you follow 50 brands. Budget management isn't part of the product.
* **Inspiration library:** searches ads by brand, format and category.
* **Raya:** suggests concepts based on ads and account data.
* **Ad Maker:** creates variations for image and video.
+ **Research and production connected:** a saved ad can become the basis for a brief.
+ **Five seats on Core:** suitable for a small creative team.
+ **Tracks competitors:** new ads from followed brands are collected.
- **Account data costs extra:** the entry plan is for creation only.
- **Limited MCP calls:** the number depends on the plan.
- **Not a media buying tool:** budgets and bids are managed elsewhere.
overall: Atria is suitable for teams that need new concepts every week. If you only replace an ad occasionally, the subscription is too large.
:::

::: tool omneky
best: Producing on-brand variations of a successful ad
Omneky creates image and video ads based on a stored brand profile. It connects to Claude, ChatGPT and Slack and can publish to nine channels, including Meta. Marketing teams use it to produce many consistent variations.
In Claude, you can request new openings, backgrounds or formats for an existing concept. The brand profile keeps colors, fonts and tone consistent, and a creative score helps with preselection. Treat this score as an estimate, not as a replacement for a test. With 200 credits on Lite and 7 credits per HD image, plan the number of versions before you start. Avatar videos require Standard for $99.
* **Brand system:** stores logo, colors, fonts and tone.
* **14 image formats:** include the common Meta placements.
* **Creative ranking:** compares versions before launch.
+ **Variation without a new brief:** a proven ad can be adapted quickly.
+ **Direct publication:** approved ads can be sent to Meta.
+ **Transparent image costs:** credits per format are published.
- **Little support for diagnosis:** the cause of a decline should be clear first.
- **Trial images carry a watermark:** they aren't suitable for live ads.
overall: Omneky is a good addition if consistent design is a priority. It doesn't replace a connector that analyzes and manages campaigns.
:::

### For monitoring and data checks

Both products work alongside the chat: one reacts by rule, the other verifies the numbers.

::: tool birch
best: Reacting to problems between two conversations
Birch, formerly Revealbot, automates Meta, Google, TikTok and Snapchat campaigns with rules. Performance teams and agencies use it to pause ads, move budgets and launch creatives. It also offers an MCP connection for AI assistants.
Claude can explain a decline after you ask, while Birch detects defined conditions as often as every 15 minutes. For the example in step 5, a rule could notify you when frequency exceeds 4 and the cost per purchase is above target. Combine at least two conditions, because a single metric can lead to unnecessary changes. You can test a rule with a dry run before it affects live ads.
* **Combined conditions:** use metrics, periods and logical operators.
* **Notifications and actions:** inform you, pause ads or change budgets.
* **Creative launcher:** uploads ads in bulk from Drive and Sheets.
+ **Detects issues early:** doesn't depend on a weekly review.
+ **Same reaction every time:** rules don't interpret instructions differently.
+ **External data supported:** includes tools such as AppsFlyer and Hyros.
- **Rules start at $99:** Essential excludes them.
- **Doesn't explain causes:** a rule reacts to a number, not to its reason.
overall: Birch is a useful complement to Claude for accounts with daily spend and clear targets. Small accounts with few conversions will trigger rules too often.
:::

::: tool windsor
best: Comparing Meta's numbers with store and CRM data
Windsor.ai connects Meta and more than 350 other sources to Claude, spreadsheets and data warehouses. It has a native Claude connector and is used for reporting by small businesses, analysts and agencies. Data arrives from both the ad platform and the store, so Claude can compare them.
It simplifies step 3, because Claude can compare Meta purchases with orders from a connected store by day. You can also include Google Analytics to see whether sessions or conversion rates changed. Write actions allow basic edits after activation. Check Claude's permissions first, since the approval process depends on them. The free plan covers a single source, so this comparison needs the trial or Basic.
* **Daily comparison:** combines reported purchases and store orders.
* **Source variety:** covers analytics, stores and CRM systems.
* **Historical data:** helps to identify seasonal patterns.
+ **Affordable:** Basic costs $19 a month with yearly billing.
+ **Unlimited users:** colleagues can verify the same numbers.
+ **Editing is optional:** the connection can remain a reporting tool.
- **No creative or fatigue tools:** the interpretation is left to Claude.
- **Source limit:** Basic allows three.
overall: Windsor.ai is the best low-cost choice when Meta and your store don't agree. For launching ads, use one of the campaign connectors.
:::

## Which tool should you choose?

- **You only advertise on Meta and have access to its server:** begin there.
- **You want to replace ads as well as find problems:** Punchy Mango combines both for small accounts.
- **You want recommendations from a Meta specialist:** choose Madgicx.
- **You manage clients:** compare Pipeboard for control with Ryze AI for regular audits.
- **You need concepts:** Atria supports research, and Omneky supports production.
- **You need continuous monitoring:** add Birch.

If a large share of your budget goes to search, continue with [how to run Google Ads with Claude](/blog/how-to-run-google-ads-with-claude), which includes a search term analysis and an account audit.

## FAQ

### Can Claude create and publish Meta ads?

Yes, with a connector that has write access. Claude can write the text and prepare the campaign, while the images or videos come from you or a creative tool. Keep new ads paused until you've checked the preview in Ads Manager.

### Does Meta have an official Claude connector?

Meta offers an ads MCP server that works with compatible AI apps, including Claude. It's being enabled gradually and is documented mainly for developers. Hosted connectors from other companies are available without waiting for that rollout.

### What is a good frequency for Meta ads?

There's no universal limit. It depends on audience size, period and type of campaign. Watch the trend: if frequency rises while the click rate falls and the cost per sale increases, prepare a new ad.

### Why does Claude report different results from Ads Manager?

The usual reasons are different dates, time zones or attribution settings. A connector may also use another conversion event. Ask Claude to state all four before you compare the totals.

### Should Claude manage Meta ads automatically?

For most small accounts, approval is the better setting. Conversion numbers are low, and a single misleading week can cause unnecessary changes. Automation is more useful for clear rules, such as stopping an ad above a fixed cost.
