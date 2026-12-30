---
title: How to connect Meta Ads to ChatGPT
keyword: connect meta ads to chatgpt
kind: How to
live: 2026-12-30T15:02:00Z
desc: Connect your Facebook and Instagram ad account to ChatGPT step by step: plans, access, permissions, common errors, and 12 tools that make the link.
---
ChatGPT can't open your Meta ad account by itself. It needs a connector: a tool that signs in to Facebook with your permission and passes campaign data, and sometimes changes, between the two.

Installing the connector takes a few minutes. Most problems come from the Facebook side, where the wrong profile, a missing role or an account that wasn't selected leaves ChatGPT with nothing to read.

This guide covers what to prepare, which ChatGPT plan you need, how to connect with a plugin or a custom server, which permission to change first, and how to fix and remove a connection. It then compares 12 tools. The reviews draw on each company's own documentation and pricing pages, as published in December 2026.

## What you need before you start

A connector uses your own Facebook access, so it can never see or change more than you can. Check these points in the browser you'll use for the setup:

- **The right Facebook profile:** the sign-in window uses the profile that's already logged in. Open Ads Manager in the same browser and confirm that your campaigns appear.
- **A role on the ad account:** viewing reports and editing campaigns are separate levels of access. With a view-only role, ChatGPT can only read.
- **A role on the Facebook Page:** ads run from a Page, so you need access to it to create them. The same applies to the Instagram account you advertise from.
- **Clear ownership:** if an agency or freelancer created the ad account under their own business, ask to be added before you continue.

You don't need a Meta developer account for the ready-made tools. You'll enter your password only in Facebook's own window. Don't give it to the tool or type it into the chat.

## Which ChatGPT plan do you need?

There are two ways to add a tool to ChatGPT, and your plan decides which ones you can use.

| Method | Who can use it | What you do |
|---|---|---|
| Plugin directory | Can be opened on every plan. Installing a specific plugin depends on your plan, region and admin | Search, install and sign in |
| Custom MCP server | Business, Enterprise and Edu workspaces, on the web | Paste the tool's address |

MCP (Model Context Protocol) is the standard that lets an AI app use outside tools. On Business, an admin or owner has to add a custom server. Some connector companies say that ChatGPT Pro can also add one with read-only access, but OpenAI's help page lists the workspace plans.

If you're on Free, Go or Plus, look for a tool in the directory. Older guides, including Meta's, mention a "Developer mode" switch. OpenAI's current steps go through Plugins, so follow those if your screen looks different from a guide.

## Step 1: Install a plugin or add a custom server

Use option A if your tool is in the directory, and option B if it only gives you a server address.

### Option A: a plugin from the directory

1. Open **Plugins** in the ChatGPT sidebar, or go to **Settings** and then **Plugins**.
2. Search for the tool and check the name of the company behind it. Several plugins have similar names.
3. Click **Install plugin**, then **Connect**. These are separate steps. An installed plugin has no data until it's connected.
4. Sign in to the tool, or create an account.

### Option B: a custom MCP server

1. Go to **Plugins**, click the plus sign and choose **Add custom MCP server**.
2. Enter a name and a short description, such as "Reads and edits our Meta ads".
3. Paste the server address, for example `https://punchymango.com/mcp`, and keep OAuth as the sign-in method.
4. Read the risk notice and tick the box to accept it.
5. Click **Create as a plugin**, review the list of actions the server offers, and install it.

## Step 2: Choose what Facebook shares

The tool now sends you to Facebook. This window decides what ChatGPT can reach, so read each screen before you click Continue.

1. Confirm that the profile shown is the one with access to your ads.
2. Select the business that owns the ad account.
3. Select the ad account, the Page and the Instagram account. Leave out client accounts you don't want to share.
4. Approve the permissions the tool asks for. If you remove one, the connection may fail or the tool may lose a function.

Some tools have an extra step. You may need to pick the ad account again on the tool's own website, or share it with the company in Meta's business settings.

## Step 3: Limit what ChatGPT may do without asking

ChatGPT has its own setting for when plugins may act. Go to **Settings**, **Plugins**, **Permissions**. There are four choices:

- **Always ask:** you confirm every use of the plugin, including simple questions.
- **Allow read-only tools:** reports run without a confirmation, and changes need one.
- **Allow low-risk tools:** actions that are classed as low risk also run without asking.
- **Allow everything:** available for single apps.

If you've never changed this, low-risk actions may already run without a confirmation. Choose **Allow read-only tools** for an ad account. You can ask questions without interruption, and ChatGPT has to stop before it edits anything.

You can also set this for each connected account. Open the plugin, find **Permission** and switch off **Use for all accounts**. This helps if one account is yours and another belongs to a client.

Then check the tool's own settings. Many have a read-only or drafts mode, which applies even if someone clicks "allow" in ChatGPT.

## Step 4: Test the connection with a number you can check

Open a new chat, type **@**, pick the tool and send a request that you can verify in Ads Manager. The @ mention applies to the message you're writing, so add it again when a follow-up question needs fresh data.

::: prompt First message after connecting
List every Meta ad account you can see, with its name, ID and currency.

Then take [account name] only. How much did it spend yesterday, and how many active campaigns does it have?

Don't change anything. If you can't see something, say so and don't guess.
:::

Set the date in Ads Manager to yesterday and compare. If the numbers differ, check the ad account's time zone first. If the account is set to London time and you're in Texas, its "yesterday" ended six hours before yours.

When the total matches, try a question that needs analysis:

::: prompt Second message, still read-only
For [account name], show each active campaign over the last 7 days with its spend, its results and its cost per result.

Compare that with the 7 days before. List the three campaigns where cost per result rose the most.

Use only numbers from the account, and say which attribution setting they're based on if you can see it.
:::

Only allow changes after a few days of correct answers. Start with a small one, such as a new name for a paused campaign, and confirm it in Ads Manager.

For what to do after the setup, see our guide to [running Facebook ads from ChatGPT](/blog/how-to-run-facebook-ads-from-chatgpt).

## Common problems and fixes

- **"You have no ad accounts":** you signed in with the wrong Facebook profile, or the account wasn't selected. Reconnect and check each screen.
- **"All permissions are required":** you removed a permission that the tool needs. Reconnect and approve the full list, or choose a tool that asks for less.
- **The connection stops after about two months:** Pipeboard's help pages explain that a Meta login lasts around 60 days and can't renew itself in the background. Sign in again, and set a calendar reminder for the next time.
- **ChatGPT reads but can't edit:** check your role on the ad account first, then the tool's read-only setting, then ChatGPT's permissions.
- **The plugin says "Disabled by admin":** your workspace admin has to allow it.
- **It worked in an earlier chat:** start a new one. Older chats can keep using an old connection.
- **A change returned an error:** look in Ads Manager before you repeat the request. The first attempt may have worked, and a second one would create a duplicate.

## How to disconnect Meta Ads from ChatGPT

There are three places to remove access. Do all of them if you no longer use the tool.

1. **In ChatGPT:** go to **Settings**, **Plugins**, open the plugin, find the connected account and choose **Disconnect**.
2. **In the tool:** sign in on its website, remove the Meta account and cancel any paid plan.
3. **In Facebook:** open your settings, go to **Your Activity**, then **Business Integrations**, select the tool and remove it. This ends its access from Meta's side.

Your chats stay in ChatGPT after you disconnect, including any figures in them. Delete them if they contain client data. On Free, Go, Plus and Pro, OpenAI says it may use information from apps for training when **Improve the model for everyone** is on, so check that setting too.

## 12 tools that connect Meta Ads to ChatGPT

The tools are grouped by how much they can change when you first connect them.

::: names
:::

## Tools that start read-only

These either can't edit Meta campaigns or keep that ability off until you enable it.

::: tool windsor
best: A free first connection for questions about one ad account
Windsor.ai is a data platform that connects more than 350 sources, including Meta, Google and TikTok ads, stores and analytics, to AI apps, spreadsheets and dashboards. It has a native ChatGPT app, so you can add it without a workspace plan or a server address.
You link Meta on Windsor's website, then ask questions in ChatGPT. Editing is a separate step: you have to enable write actions in your Windsor settings before ChatGPT can pause a campaign or change a budget. After a 30-day trial, the free plan keeps one source, one account and 30 days of history. That covers a single Meta account, but it's too short for a comparison with last quarter.
* **Write switch:** campaign changes stay unavailable until you enable them in Windsor.
* **Store data next to Meta:** compares the sales Meta reports with the orders in your shop.
* **Shared connections:** the same Meta data can feed Google Sheets or Data Studio.
+ **Low risk at the start:** a badly worded request can't change a campaign while writing is off.
+ **Room to grow:** Basic costs $19 a month and includes 75 accounts and unlimited users.
+ **Simple installation:** the official app avoids the custom server route.
- **Small free plan:** one source means you can't add your store to Meta without paying.
- **No creative tools:** it reports on ads but doesn't make them.
overall: Windsor.ai is a sensible first connection if you want answers and not automation. Choose another tool if you need new ads or detailed campaign building.
:::

::: tool coupler
best: Teams that want ChatGPT to work from a copy of the data
Coupler.io is a reporting and data integration platform for marketing teams. It collects data from more than 400 apps, including Meta, Google Ads, Shopify, HubSpot and QuickBooks, and sends it to spreadsheets, dashboards, warehouses and AI tools such as ChatGPT.
It doesn't open your Meta account from the chat. You build a data flow, choose the Meta columns you want, select ChatGPT as the destination and run it once. ChatGPT then queries that data set. This gives you control over what the assistant sees, but answers are only as recent as the last refresh. Refreshes are manual on the free plan and scheduled on paid ones.
* **Data flows:** choose accounts, columns and filters before anything reaches ChatGPT.
* **Blended data:** joins Meta spend with store, CRM or finance records.
* **Business context:** stores your definitions, such as what counts as revenue.
+ **No access to live campaigns:** ChatGPT can't change ads through this connection.
+ **Consistent figures:** dashboards and ChatGPT read the same data set.
- **Not live:** you may be reading yesterday's data, or older on the free plan.
- **More setup:** a data flow takes longer than a sign-in.
- **Account limits:** Starter costs $32 a month for three accounts.
overall: Coupler.io fits teams that want reporting with a clear barrier between AI and the ad account. It isn't an option for managing campaigns.
:::

::: tool trueclicks
best: Google advertisers who also want to read Meta results
TrueClicks is a PPC management tool for agencies and in-house teams. It audits, monitors and scores Google and Microsoft accounts, and paces budgets. Meta was added later and is available for reporting through its AI connection.
Once connected, ChatGPT can put Meta and Google performance side by side in one answer. The connector is included in every plan, and the free one covers up to $50,000 a month in ad spend. Meta access is read-only. The more than 150 automatic checks that TrueClicks is known for apply to search advertising, so they won't flag an expired Meta audience or a weak Reel.
* **Cross-platform questions:** compares Google and Meta spend and results.
* **Account checks for search:** audits structure, settings and landing pages on Google and Microsoft.
* **Budget pacing:** tracks spending against your monthly plan.
+ **Free for most advertisers:** all features are included below the spend limit.
+ **Safe for Meta:** no Meta edits are possible from ChatGPT.
+ **Unlimited users:** colleagues with the same email domain can join on the free plan.
- **Little Meta depth:** you get performance data without audits or recommendations.
- **Spend-based tiers:** above $50,000 the price starts at $249 a month.
overall: Choose TrueClicks if Google is your main channel and Meta the second one. Meta-only advertisers will find it too limited.
:::

::: tool groas
best: Occasional use, with read-only access as the default
groas is an AI marketing agent that works through ChatGPT, Claude and other assistants. It covers Google, Meta, Microsoft, Snapchat, LinkedIn and ChatGPT Ads, plus SEO and website work. It charges credits per job and has no monthly plan.
During sign-in, groas asks whether the assistant may make changes. If you leave the box empty, it can only read. You can't change this from the chat. To allow edits later, you remove the connection and add it again. You add groas as a custom server and also share the Meta ad account with the company in your business settings. The first sync takes a few minutes.
* **Read or edit choice:** access is set when you connect.
* **Competitor ad data:** collects rival Meta and Google ads and landing pages.
* **Autopilot:** can adjust campaigns within limits, such as a maximum cost per lead.
+ **No subscription:** you pay for jobs, starting at $10 for 100 credits.
+ **Visible costs:** the price of a job is shown before it runs.
- **Workspace plan needed:** the custom server route isn't open to every ChatGPT user.
- **No one-click undo for Meta:** you have to reverse changes yourself.
overall: groas suits advertisers who need help a few times a month. If you check results daily, a flat plan is easier to budget for.
:::

## Tools that edit with a confirmation step

These can manage Meta campaigns from the start. They differ in how a change is confirmed.

::: tool adsuploader
best: Launching large numbers of Meta ads from ChatGPT
Ads Uploader is a bulk launcher for Meta. You upload image and video files or import them from Google Drive, Dropbox or Frame.io, and it creates ads using the settings of one that already runs. It works in a web app and through ChatGPT, Claude or a command line.
Its permissions are the most detailed here. Viewing an account, reading it, launching in it and editing it are four settings, and each ad account has its own. Launches and edits can be sent to an inbox for approval. Launching is allowed by default, so change it to require approval before you connect a client account. The ChatGPT app also works on personal plans.
* **Bulk launch:** creates many ads in one run, including carousels and partnership ads.
* **Size matching:** assigns 1:1, 4:5 and 9:16 files to the right placements.
* **Agent Inbox:** holds the agent's launches and edits until you approve them.
+ **Permissions per account:** you can allow launches in one account and reading in another.
+ **Unlimited use:** ad accounts, spend and launches aren't capped.
+ **Works on ChatGPT Plus:** no workspace is needed.
- **Open default:** the agent may launch until you change the setting.
- **Meta only:** Google and TikTok need another tool.
- **No free plan:** Solo costs $59 a month after a 7-day trial.
overall: Ads Uploader is the best fit for teams that publish dozens of Meta ads a week. With a few ads a month, the subscription is hard to justify.
:::

::: tool adkit
best: One business that wants drafts from an approved plugin
AdKit connects nine ad platforms, including Meta, Google, TikTok and LinkedIn, to ChatGPT and other AI agents. It has an app in ChatGPT's directory, so setup means signing in and authorizing the connection on two screens.
You choose one of four access levels: off, read-only, drafts, or drafts and publishing. New projects start at the last one. If you set it to drafts, ChatGPT prepares the change and you publish it in AdKit, where the before and after values are shown. The Single Project plan includes one ad account per platform, which is enough for one brand. A connection that isn't used for 90 days expires automatically.
* **Draft review:** lists proposed changes outside the chat for approval.
* **Bulk uploads:** builds ads from a set of up to 50 creatives in one request.
* **Competitor tracking:** follows other brands' Meta ads and alerts you to new ones.
+ **Available in the directory:** no server address to paste.
+ **Automatic expiry:** old access doesn't stay open indefinitely.
+ **No seat fees:** team members are included in every plan.
- **Publishing on by default:** change the access level before the first request.
- **Trial only:** after 7 days, a plan costs $49 month to month.
overall: AdKit works well for a business that wants drafts reviewed in a separate screen. Agencies need the larger plan for several Meta accounts.
:::

::: tool opusg
best: Seeing a preview of every edit in the chat
Opus Growth is an MCP server that links ad accounts and marketing tools to ChatGPT and other AI apps. It covers ten ad platforms, including Meta, along with Google Analytics, Tag Manager, Search Console and WordPress.
For Meta, look for the "Meta Ads by Opus Growth" plugin. You mention it with @, ask to connect, sign in to Facebook and pick the ad account on a page from Opus Growth. When you ask for a change, ChatGPT shows a preview with the campaign, the action and the new value, and nothing happens until you confirm. New campaigns are created paused, and budget increases are capped in size.
* **Change previews:** displays the exact edit in the conversation.
* **Period comparisons:** shows how campaigns developed against an earlier date range.
* **Tracking tools:** checks Tag Manager and Analytics when Meta conversions look wrong.
+ **Budget protection:** a typing error can't multiply a daily budget.
+ **Trial without a card:** 7 days to test the connection.
- **One account per platform on Pro:** a second Meta account requires the $99 Agency plan.
- **No creative production:** you bring your own images and videos.
overall: Opus Growth is a good choice for managing existing campaigns carefully from the chat. It's less useful if your bottleneck is new creative.
:::

::: tool mango
best: Small advertisers who want new creative and campaign changes in one chat
Punchy Mango connects ChatGPT, Claude or Cursor (now Grok Build) to your ad accounts and acts as an AI agent for them. It supports Meta and nine other ad platforms, checks accounts for problems, edits campaigns and produces images, video and voice.
You sign in with your email and a six-digit code, ask it to connect Meta and choose the ad account from a link. Each change is prepared first and sent only after you say yes. New Meta campaigns start paused, with one ad set and one ad. Every ad account has a daily limit that begins at $50, and only you can raise it on the website. It's added by server address, so ChatGPT requires a Business, Enterprise or Edu workspace.
* **Account check:** looks for rejected ads, broken links, tracking problems and wasted spend.
* **Creative tools:** 29 AI models for images, video and voice, with the price shown first.
* **Lead forms:** creates them on Meta and shows who signed up.
+ **Built-in approval:** the confirmation doesn't depend on ChatGPT's settings.
+ **Spending limit outside the chat:** the assistant can't raise it.
+ **No-cost entry:** the free plan covers one ad account with 15 tasks a month.
- **Not for personal ChatGPT plans:** Free, Go and Plus users can't add it by address.
- **No catalogs or customer lists:** this excludes many larger stores.
overall: Punchy Mango fits small teams with a ChatGPT workspace that make their own ads. Stores that depend on catalog campaigns need a different connector.
:::

::: tool adspirer
best: Connecting Meta and other platforms through one plugin
Adspirer is an AI agent that plans, builds and monitors campaigns on Meta, Google, TikTok, LinkedIn, Amazon and ChatGPT Ads. It's listed in the ChatGPT directory and can also be used in Claude, Slack and by email.
You connect Meta on Adspirer's website and then link Adspirer to ChatGPT. Search for "Adspirer Advertising Agents", because the company says an older listing with a similar name no longer works. From a short brief, it builds a Meta campaign with audience, copy and budget and leaves it paused for review. Work is counted in tasks. A performance report uses one, while building a campaign uses several, so the 15 free tasks are mainly a trial.
* **Campaign building:** turns a written brief into a complete paused campaign.
* **Memory:** keeps your targets and brand rules for later requests.
* **Scheduled checks:** reviews pacing, tracking and performance.
+ **Quick to install:** available from the directory with a standard sign-in.
+ **Free plan with all six platforms:** no card required.
- **Task limits:** Plus includes 150 a month for $49, or $40 billed yearly.
- **Two similar listings:** installing the old one leads to a failed connection.
overall: Adspirer is a practical choice if you build campaigns on several platforms. For daily questions about Meta alone, the task limit can be restrictive.
:::

## Tools with extra requirements

These offer deep access or creative production, but check the conditions before you plan around them.

::: tool metamcp
best: A direct connection without a third company
Meta hosts its own ads MCP server at `https://mcp.facebook.com/ads`. It connects compatible AI agents to Facebook and Instagram advertising, and it's meant for advertisers who prefer a chat to Ads Manager as well as developers building their own workflows.
ChatGPT is one of the apps it's designed to work with, and no other company handles your data in between. You can manage what an AI may do in your business settings. The server is an open beta that Meta enables gradually. If you see a message that your account isn't enabled, no setting on your side will change that, and you'll have to try again later. Setup instructions are written for developers.
* **Seven groups of tools:** reporting, ads, catalogs, signals, help articles, tests and activity logs.
* **Experiments:** creates A/B tests and conversion lift studies.
* **Signal health:** reports on the quality of your tracking data.
+ **First-party access:** fewer companies hold a login to your account.
+ **Catalog support:** many of the other connectors here don't offer it.
+ **Controls inside Meta:** limits apply regardless of the AI app.
- **Gradual rollout:** your account may not be included yet.
- **Technical errors:** messages assume knowledge of Meta's developer platform.
- **No other platforms:** comparisons with Google need a second tool.
overall: Check whether your account has access before you pay for anything else. If it doesn't, or you need guidance during setup, use a ready-made connector.
:::

::: tool pipeboard
best: Read-only access that the assistant can't bypass
Pipeboard is a hosted MCP service that connects AI assistants to 11 ad platforms. Meta is its strongest area, with more than 130 tools, and it has a separate server for Meta alone.
In a ChatGPT workspace, you paste the server address, sign in and connect your Facebook login. If you add `?read_only=true` to the address, the tools that make changes aren't offered to ChatGPT at all. This is stricter than a confirmation prompt, which someone can click through. Pipeboard uses Meta's standard advertising connection, so you don't have to wait for Meta's own beta. Several Facebook logins can be connected.
* **Read-only address:** removes every editing tool from the connection.
* **Detailed Meta coverage:** campaigns, creatives, carousels and bulk edits, depending on the plan.
* **Scoped tokens:** limits access to chosen accounts and tools on supported plans.
+ **Clear troubleshooting pages:** they explain Meta's errors and login expiry in detail.
+ **Unlimited runs on paid plans:** frequent questions don't raise the cost.
- **Workspace needed:** you add it as a custom server.
- **Weekly limit on Free:** 30 tool runs, and one question can use several.
- **No suggestions:** you need to know what to ask for.
overall: Pipeboard is the right choice when you need to guarantee that ChatGPT can only read. Beginners may prefer a tool that recommends next steps.
:::

::: tool omneky
best: Producing on-brand Meta ads from a website
Omneky is a creative and advertising platform that generates image, video and avatar ads and launches them on nine channels, including Meta, Google and TikTok. It connects to ChatGPT, Claude and Slack.
From ChatGPT, it can read your website, save your logo, colors and fonts, create ads in that style and launch them on Meta after you confirm. During sign-in, you choose which brand ChatGPT may access, which helps agencies keep clients apart. Its setup page still describes the older developer mode route and lists ChatGPT Plus and Pro. That doesn't match OpenAI's current instructions, so ask support which plans work before you subscribe.
* **Brand system:** builds a visual style from your site and applies it to each ad.
* **14 image formats:** creates one ad in all the sizes you need.
* **Creative scoring:** ranks ads and gives each a score from 0 to 100.
+ **Creative and launch together:** finished ads go to Meta without a file export.
+ **Access per brand:** ChatGPT sees only the brand you select.
- **Unclear ChatGPT requirements:** the setup page isn't up to date.
- **Credits limit output:** Lite includes 200 a month, and one high-quality image uses 7.
overall: Omneky makes sense when you need a steady supply of branded creative. If you mainly want reports or budget changes, choose a management tool.
:::

## Which connector should you choose?

- **You use ChatGPT Free, Go or Plus:** choose Windsor.ai for reporting or Ads Uploader for launching ads.
- **You need proof that nothing can be changed:** use Pipeboard's read-only address, or Coupler.io if a copy of the data is enough.
- **You have a workspace and make your own creatives:** Punchy Mango or Omneky covers both jobs.
- **You want a colleague to approve changes:** AdKit and Ads Uploader hold them outside the chat.
- **You mainly advertise on Google:** TrueClicks adds Meta reports at no cost for most budgets.
- **You don't want a third party involved:** try Meta's own server first.

## FAQ

### Can I connect Meta Ads to ChatGPT for free?

Yes. Windsor.ai's free plan includes one source and one account, and it has an official ChatGPT app. Adspirer, Pipeboard and Punchy Mango also have free plans, but the last two are added as custom servers and need a ChatGPT workspace.

### Is it safe to give ChatGPT access to my ad account?

The access is limited to what your Facebook role allows and what the tool offers. Start with a read-only connection and set ChatGPT to allow only read-only tools. When you enable changes, choose a tool that creates campaigns paused and asks before it edits.

### Does this work with Instagram ads?

Yes. Instagram ads run through the same Meta ad account. Select the Instagram account in Facebook's window during setup so that the tool can use it for new ads.

### Can ChatGPT see several ad accounts at once?

It can if you share them and your plan with the connector includes them. Name the account in every request, especially before a change. If you manage clients, use a tool with permissions for each account.

### Can ChatGPT create a Meta campaign from scratch?

Yes, with a connector that has write access, such as Adspirer, AdKit, Pipeboard or Punchy Mango. You still need a Page, a payment method on the ad account and a tracking pixel for sales campaigns. Review the audience, budget and link in Ads Manager before you turn the campaign on.
