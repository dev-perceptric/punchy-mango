---
title: How to set up an ads MCP server without code
keyword: set up ads mcp server
kind: How to
live: 2027-01-08T16:30:00Z
desc: Connect ads to ChatGPT or Claude without code: find a hosted MCP server, set it up safely, test it and compare 13 options for beginners and teams.
---
You can connect an ad account to ChatGPT or Claude without writing code. The key is to choose a hosted MCP server. The provider runs the software, and you only need to select the tool or paste a web address, sign in and choose an ad account.

Many setup guides are written for developers and describe servers that run on your own computer. Those require a terminal, configuration files and sometimes an API application. They're useful for technical teams but unnecessary for most marketers.

This guide explains how to recognize a no-code server, connect it to Claude or ChatGPT and check that it works safely. It also compares 13 hosted options. We based the steps on the setup documentation and plan information the companies provided in December 2026.

## What is a hosted ads MCP server?

An MCP server connects an AI app with another service. If you ask for last week's ad spend, the app sends the request to the server. The server retrieves the figures from the ad platform and returns them to the chat.

The difference between hosted and local servers determines how much technical work is required.

| | Hosted server | Local server |
|---|---|---|
| Where it runs | On the provider's systems | On your computer or cloud account |
| Setup | Directory listing or web address | Terminal, software and settings file |
| Updates | Made by the provider | Your responsibility |
| Availability | Works on any computer | Only while the server is running |
| Typical user | Marketer, business owner, agency | Developer or technical analyst |

Look for the words **remote**, **hosted**, **connector** or **plugin**. Instructions that mention `npx`, `pip`, "clone the repository" or environment variables usually refer to a local version.

### Official servers aren't always no-code

| Ad platform | Official option | Technical work required |
|---|---|---|
| TikTok | Hosted | None in supported AI apps |
| Meta | Hosted | None in Claude, a Meta app ID for ChatGPT |
| Microsoft | Hosted | Azure app registration for ChatGPT and Claude |
| Amazon | Hosted | Approved Amazon Ads API access and your own app |
| Google | Self-hosted | Python, Google Cloud project and API access |

If the official server is too technical, choose a hosted service that already has the required platform approval.

## What you need

- **An AI app:** Claude accepts custom connectors on all plans, with one on the free plan. ChatGPT's plugin directory is available on every plan. Custom MCP servers in ChatGPT are limited to Business, Enterprise and Edu workspaces on the web.
- **An ad account:** your user needs permission to connect external tools. For Meta, this may require access to the business portfolio.
- **A desktop browser:** use the browser profile in which you're signed in to the correct ad account.
- **A clear first task:** begin with one platform and a report you can verify.

## Step 1: Choose a suitable server

Before you create an account, check these five points on the provider's website:

1. The server supports your ad platform and AI app.
2. The setup doesn't require a terminal or your own API key.
3. The plan includes the actions you need. Some tools only read data.
4. You can restrict access or preview changes.
5. The price is clear for your number of accounts, users and requests.

If the tool is listed in Claude's or ChatGPT's directory, use that listing. This usually removes one setup step.

## Step 2: Connect the server to Claude

1. Open **Customize** and then **Connectors**.
2. Search the directory. If your tool appears, click **Connect** and continue with step 5.
3. If it doesn't appear, choose **Add custom connector**.
4. Enter a name and the server address from the provider's setup page. Keep the default advanced settings unless the provider gives you other values.
5. Sign in, review the permissions and connect the ad account.
6. Start a new chat. Open the plus menu and check that the connector is active.

In Claude Team and Enterprise, an owner has to add a custom connector for the organization first. To use a different server address later, remove the connector and create it again.

## Step 3: Connect the server to ChatGPT

1. Open **Plugins** and search for the server or provider.
2. If it's listed, install it and sign in.
3. If it isn't listed, click the plus button and select **Add custom MCP server**. This option depends on your ChatGPT plan and workspace permissions.
4. Paste the address, keep OAuth as the authentication method and create the plugin.
5. Sign in and approve access.
6. In a new chat, type **@** and select the plugin.

Our guide to [connecting Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt) contains more details about plans, developer mode and login errors.

## Step 4: Limit access before the first change

A simple setup can still give an AI app extensive permissions. Review these settings before you ask it to change anything:

- **Ad accounts:** select only the accounts you need now.
- **Read-only mode:** use it for the first week if the tool offers it.
- **Tool permissions:** require approval for every action that creates, changes or deletes something.
- **Spending limit:** set a daily limit in the tool or in the ad platform.
- **Default campaign status:** confirm that new campaigns are created paused or as drafts.

Enter your Google, Meta or Microsoft password only on that company's own login page. A chat assistant doesn't need the password.

## Step 5: Test the connection

::: prompt Connection test
Use only [name of the server] and don't change anything.

1. List the connected ad platforms and account names.
2. Show the spend of [account] for yesterday and the last 7 complete days.
3. State the currency, time zone and attribution setting if they're available.
4. Tell me whether you have read-only or edit access.

If something fails, show the exact error message. Don't estimate missing data.
:::

Compare the spend with the ad platform. A difference can result from the time zone, the current day or delayed reporting. If the numbers still don't match, contact the provider before you use the data for decisions.

## Step 6: Start with a practical weekly task

After the test, use a report that leads to a decision:

::: prompt Weekly account check
Review [ad account] for the last 7 complete days and compare it with the previous 7 days.

Show spend, conversions and cost per conversion by campaign. Identify the three most important changes and explain which data supports each point.

Recommend up to three actions. Include the expected benefit and risk, but don't change the account until I approve an action.
:::

Use the same format for several weeks before you allow edits. You'll learn which data is available and how the assistant interprets your account.

## Common problems

- **The server can't be added:** check whether the address belongs to a hosted server and whether your plan supports custom connections.
- **No ad accounts are listed:** you may have signed in with the wrong browser profile. Disconnect the account and repeat the login with the correct user.
- **The assistant gives general advice:** mention the server's name and ask for a specific account and date range.
- **A new function is missing:** start a new chat after you connect or update the server.
- **Changes are refused:** check your role in the ad account, the permission granted during login and the limits of your plan.
- **The connection expires:** some platforms require a new login. TikTok, for example, ends this access after 30 days.

To disconnect a server, remove it from Claude or ChatGPT. Then revoke the ad account's access on the provider's website or in the ad platform's settings.

## 13 ads MCP servers you can set up without code

All servers in this list have a hosted version. "Directory" means that the provider describes a listing in at least one of the two AI apps.

::: names
:::

| Server | Best for | Setup | Starting price |
|---|---|---|---|
| Punchy Mango | Ten platforms with one connection | Address | Free, then $29 a month |
| TikTok Ads MCP Server | TikTok advertisers | Directory or address | Free |
| TrueClicks | Google Ads checks | Directory | Free up to $50,000 ad spend |
| Windsor.ai | Reports from many sources | Directory | Free, then $23 a month |
| Opus Growth | Guided setup for ten platforms | Directory | $49 a month |
| Adspirer | First campaigns | Directory | Free, then $49 a month |
| PaidSync | Frequent account questions | Directory or address | Free, then $25 a month |
| AdKit | Draft-only work | Directory | $29 a month, billed yearly |
| Pipeboard | Read-only access | Address | Free, then $29.90 a month |
| Superscale | Creating ads | Address | Free, then €49 a month |
| Ryze AI | Several client accounts | Address | $89 a month |
| Markifact | Recurring workflows | Address | $79 a month |
| Meta Ads MCP | Meta ads in Claude | Address | No price listed |

## Servers you add with a web address

::: tool mango
best: Connecting several ad platforms through one address
Punchy Mango is an AI ad agent for small businesses and marketers who work in Claude, ChatGPT or Cursor (now Grok Build). It supports ten ad platforms and includes image, video and voice generation.
Add `https://punchymango.com/mcp`, sign in with an email code and select your ad accounts. The same connection covers every supported platform, which is practical on Claude Free. The assistant can review results, find tracking problems and prepare simple campaigns. Every change waits for approval. Each account also has a daily spending limit, which starts at $50 and can't be increased by the AI. It provides basic results only, so you won't see keywords, audiences or impressions.
* **Account review:** checks ads, links, tracking and spend.
* **Creative tools:** produce images, videos and voiceovers.
* **Lead access:** displays signups from Meta and LinkedIn forms.
+ **Short setup:** one server for all ad accounts.
+ **Clear budget protection:** the AI can't change the account limit.
+ **Free without a card:** includes one account and 15 tasks a month.
- **Limited reports:** detailed optimization requires another tool.
- **Custom plugin in ChatGPT:** check that your workspace supports it.
- **No team logins:** everyone would have to share one account.
overall: Punchy Mango is suitable for one person who manages several small ad accounts. Agencies and search specialists should compare Ryze AI, Pipeboard or TrueClicks.
:::

::: tool pipeboard
best: Preventing changes through a read-only connection
Pipeboard provides hosted MCP servers for major search and social ad platforms. It serves marketers and agencies that want detailed access without a developer application.
You add a separate address for each ad platform. If you place `?read_only=true` at the end, the assistant receives only functions for viewing data. This is stronger than telling the AI not to change the account, because the write functions aren't available. A separate connection can be created later for editing. Claude Free supports one custom connector, so you'll have to choose one Pipeboard platform or use an AI plan with more connections.
* **Technical read-only mode:** removes edit functions.
* **Separate platform connections:** keep the available tools relevant.
* **Detailed reports:** provide data for campaigns, ads and audiences.
+ **Strong protection for reports:** no campaign can be changed by mistake.
+ **No API application:** Pipeboard manages the platform access.
+ **Free test:** includes 30 runs a week and two account slots.
- **Several connections for several platforms:** setup takes longer.
- **Requires advertising knowledge:** the tool doesn't guide every decision.
overall: Pipeboard is the best option for a secure read-only connection. Beginners who want campaign advice should choose Adspirer or TrueClicks.
:::

::: tool superscale
best: Creating the first ads for a business
Superscale is an AI marketing platform that develops ad ideas, images and videos. It connects with Google and Meta campaigns and can be used in Claude, ChatGPT and other MCP clients.
Enter `https://mcp.superscale.ai/mcp` and connect your account. Superscale begins with your website and products and creates a brand profile. It can then suggest several creative concepts and prepare ads from them. In supported chat apps, changes and creatives appear as cards with buttons, which makes the review easier. The free plan provides three credits a day. Longer videos and frequent variations require more credits, so check the displayed cost before generation.
* **Brand profile:** stores product details, tone and visual style.
* **Creative concepts:** develop different messages from the same offer.
* **Performance analysis:** uses previous results for new variations.
+ **Starts with your website:** a finished design isn't required.
+ **Visual approval:** you can compare assets directly.
+ **Daily free credits:** allow a small test over several days.
- **Creation consumes credits:** Pro includes 100 a month.
- **Not specialized in reports:** detailed account analysis is limited.
overall: Superscale is the right starting point if you need ad creatives before you need campaign optimization. For existing campaigns, choose another server from this list.
:::

::: tool ryze
best: Freelancers and agencies with many ad accounts
Ryze AI is an AI marketing platform for ads, SEO and websites. Its Paid Ads plan covers Google, Meta, TikTok, LinkedIn and other connected services.
One hosted address gives Claude or ChatGPT access to the connected accounts. The assistant can run the same audit for several clients and compare changes in spend and conversions. Edits require approval, and Ryze also has its own interface for ongoing work. The $89 plan includes unlimited ad accounts, so it becomes more economical as the number of clients grows. White labeling and separate client workspaces are part of the Agency plan at $279.
* **Multi-client audits:** find similar problems across accounts.
* **Store and analytics data:** adds revenue and website behavior.
* **Automated monitoring:** runs in Ryze outside the AI chat.
+ **No account limit:** useful for freelancers and media buyers.
+ **Fixed monthly fee:** independent of ad spend.
+ **Approval for changes:** supports client control.
- **Expensive for one account:** simpler tools cost much less.
- **Trial only:** you have seven days to test the service.
overall: Ryze AI is a practical option for people who manage several clients. A business with one ad account should start elsewhere.
:::

::: tool markifact
best: Automating a report after testing it in a chat
Markifact connects marketing platforms with AI agents, reports and visual workflows. It's designed for agencies and larger teams that repeat the same tasks.
The setup begins with its hosted address and a browser login. You can test a report in Claude or ChatGPT and later rebuild it as a scheduled workflow. The visual editor lets you select a data source, add an AI step and send the result to Slack, email or a presentation. Write actions request approval. The initial connection is easy, but workflows, credits and separate agents take more time to learn than a basic chat connector.
* **Visual workflow editor:** creates automations without code.
* **Scheduled delivery:** sends reports at fixed times.
* **Approval steps:** ask a selected person before a change.
+ **Suitable for recurring work:** reduces repeated prompts.
+ **Many destinations:** supports messages, sheets and presentations.
+ **Unlimited accounts:** pricing isn't based on client numbers.
- **More to learn:** the platform is larger than a simple connector.
- **Paid after the trial credits:** Pro starts at $79 a month.
overall: Markifact is a good second step for teams that already know which reports they need. First-time users should begin with a simpler server.
:::

::: tool metamcp
best: Claude users who advertise only on Meta
Meta Ads MCP is Meta's official hosted server for Facebook and Instagram advertising. It supports reports, campaigns, product catalogs, tests and tracking checks.
In Claude, you can add `https://mcp.facebook.com/ads`, sign in with Facebook and select a business portfolio. You don't need your own developer app. ChatGPT is different: Meta's documentation describes a setup with an app ID, which isn't suitable for a no-code connection. The initial permissions can be broad, so review the MCP settings in Business Settings immediately after connecting. Restrict write actions for each ad account if you only want reports.
* **Direct Meta data:** doesn't pass through another marketing provider.
* **Catalog tools:** support product-based campaigns.
* **Account-level controls:** managed in Business Settings.
+ **Broad Meta coverage:** includes functions many other tools don't offer.
+ **Easy connection in Claude:** requires only the address and a login.
+ **Permissions outside the chat:** administrators can restrict access.
- **Technical ChatGPT setup:** most users will need an alternative.
- **Beta service:** features and availability can change.
overall: Meta's server is a strong option for Claude users who need only Facebook and Instagram. For ChatGPT or other ad platforms, use a hosted third-party tool.
:::

## Servers with a directory listing

::: tool tiktokmcp
best: TikTok advertisers who want an official connection
TikTok Ads MCP Server is TikTok's own hosted connection for AI assistants. It provides access to reports, campaigns, creatives and audiences in TikTok Ads Manager.
It has one of the simplest official setups. You select the listing in Claude or enter the address from TikTok's help page in another supported app, and then sign in to TikTok for Business. There's no developer application. Two versions are available: a flat server with around 400 tools and a layered version with about 40. The layered version loads additional tools when required and is the better option for most users. It can publish changes, so set your AI app to ask before every write action.
* **Performance reports:** retrieve results directly from TikTok.
* **Campaign management:** creates and edits campaign components.
* **Audience functions:** support custom and lookalike audiences.
* **Creative access:** works with videos in the ad account.
+ **No code or API key:** the login takes place in the browser.
+ **Complete TikTok coverage:** supports more functions than most outside tools.
+ **No additional provider:** TikTok manages the connection.
- **One ad platform:** you can't compare TikTok with Google or Meta.
- **Limited built-in safeguards:** approvals depend mainly on your AI app.
overall: TikTok's server is the best starting point if TikTok is your main channel. Choose a multi-platform tool if you need shared reports.
:::

::: tool trueclicks
best: Finding problems in Google Ads without detailed prompts
TrueClicks is PPC management software for agencies and advertisers. Its MCP connection gives Claude, ChatGPT and Copilot the results of its account checks as well as live data from Google, Microsoft and Meta Ads.
Most connections provide raw campaign data and expect you to ask the right question. TrueClicks starts with more than 150 completed checks, so you can simply request the most important problems. You first create an account and connect your ad platforms on its website. Then you add the listing to your AI app. Google Ads changes need your approval, while access to the other platforms is read-only. The service focuses on search advertising and doesn't create ad images.
* **Automated audits:** check settings, keywords, ads and budgets.
* **Budget pacing:** compares current spend with the target.
* **Practical fixes:** prepare supported Google Ads changes.
+ **Useful for beginners:** recommendations don't depend on expert prompts.
+ **Large free plan:** available up to $50,000 of monthly ad spend.
+ **Consistent checks:** every account is reviewed with the same rules.
- **Two-stage setup:** you need a TrueClicks account before the AI connection.
- **Search focus:** offers less help with social campaigns.
overall: TrueClicks is the best no-code option for Google Ads users who don't know where to begin. It isn't intended for creating a complete social campaign.
:::

::: tool windsor
best: Testing AI reports with a free ChatGPT or Claude account
Windsor.ai connects marketing, sales and analytics data from more than 350 sources. It provides a native Claude connector and a ChatGPT app and is mainly used for reports.
After you connect a source on its website, you can ask questions about results in normal language. The free plan is limited to one source, one account and 30 days of history, which is sufficient for a first test. Choose the ad platform with the highest spend. On a paid plan, you can add an online store or analytics account and compare ad costs with revenue. Windsor.ai also supports some campaign changes, but its main strength is data access.
* **Reporting across sources:** combines several marketing systems.
* **Prepared templates:** support common questions and dashboards.
* **Data export:** transfers results to spreadsheets and databases.
+ **Simple connection:** no server address is needed for the listed apps.
+ **Free basic plan:** suitable for one regular report.
+ **Room to expand:** Basic includes three sources for $23 a month, or $19 billed yearly.
- **Small free scope:** cross-platform analysis requires an upgrade.
- **Little campaign guidance:** you have to decide what the results mean.
overall: Windsor.ai is a good choice for a low-risk reporting test. For recommendations or campaign creation, choose TrueClicks or Adspirer.
:::

::: tool opusg
best: A guided setup for several ad platforms
Opus Growth is a hosted MCP server that connects ten ad platforms, analytics accounts and websites to AI apps. It's intended for business owners, marketers and agencies.
Each platform has its own setup page with written instructions. You can also ask the assistant to connect an account, open the link it provides and complete the login. Changes are shown before they're made, and new campaign items start paused. The service includes Microsoft and Apple, two platforms with a technical direct setup. The trial lasts seven days and doesn't require a card. After that, the Pro plan includes one account per platform for $49 a month.
* **Platform guides:** explain the login and required permissions.
* **Change previews:** show the planned action in the chat.
* **Organic and website data:** adds context to paid results.
+ **Easy access to difficult platforms:** no Azure app or Apple key is needed.
+ **Unlimited requests:** you don't have to count tasks or credits.
+ **Available in both main AI apps:** a custom plan isn't required.
- **Subscription after one week:** there's no permanent free version.
- **One account per platform on Pro:** agencies need a higher plan.
overall: Opus Growth is a strong option for businesses that want guided setup and regular campaign work. For occasional reports, a free plan is sufficient.
:::

::: tool adspirer
best: Creating a first campaign from a website
Adspirer is an AI agent for paid advertising that works in ChatGPT, Claude, Slack and other tools. It supports Google, Meta, TikTok, LinkedIn, Amazon and ChatGPT Ads.
You can give it your website and explain the goal, location and budget. It then researches suitable targeting and prepares a paused campaign. This guided process is easier than building the same campaign from an empty form. The setup uses a normal account login, without API credentials. In ChatGPT's directory, select "Adspirer Advertising Agents", because an older entry has a similar name. The free plan includes 15 tasks, which is enough to test a connection and prepare one small campaign.
* **Campaign research:** develops keywords, audiences and estimates.
* **Paused creation:** lets you inspect all settings first.
* **Regular monitoring:** scheduled reviews can report changes.
+ **Suitable for beginners:** guides you through the campaign information.
+ **Listed in both apps:** avoids manual server setup.
+ **All platforms on the free plan:** you can choose the most relevant one.
- **Limited task allowance:** regular questions require Plus.
- **Not a pure reporting tool:** advanced dashboards need another product.
overall: Adspirer is the recommended choice for people who want to launch their first search or social campaign. For daily reports, choose a plan without task limits.
:::

::: tool paidsync
best: Asking questions about several accounts at low cost
PaidSync is an AI agent for 14 advertising, analytics and commerce platforms. It works in its own web app and is listed in ChatGPT's directory. Claude users can add its server address.
You can use 30 tasks each month without paying. Because four look-ups count as one task, simple reports use less of the allowance than changes. This gives you enough capacity to test several questions. New campaigns are paused, and changes use a preview by default. PaidSync also connects Google Analytics and other Google services, which helps to check conversions. Plus increases the allowance to 150 tasks for $25 a month but remains limited to one user.
* **Account findings:** highlight problems and wasted spend.
* **Preview mode:** displays changes before they're submitted.
* **Analytics connections:** add website data to campaign reports.
+ **Affordable upgrade:** costs less than most campaign tools.
+ **Efficient reporting allowance:** several look-ups share one task.
+ **Broad platform choice:** suitable for a growing media mix.
- **Limited free use:** campaign work can consume tasks quickly.
- **Many functions:** a small account may need only a few.
overall: PaidSync is a good first tool for individual marketers with several accounts. If your main concern is strict read-only access, choose Pipeboard.
:::

::: tool adkit
best: Allowing an AI to prepare drafts without publishing them
AdKit is a workspace where people and AI agents prepare, review and publish ads. It supports nine advertising platforms and offers unlimited project members.
Its access settings are easy to understand. You can choose no access, read-only, drafts or publishing for the AI. With the draft setting, the assistant can prepare a campaign or text change, but a person has to publish it in AdKit. New projects start with publishing enabled, so change this setting immediately after setup. The visual workspace is also helpful for colleagues who don't use ChatGPT or Claude. The trial lasts seven days.
* **Four access levels:** define what the AI may do.
* **Visual drafts:** show ads before publication.
* **Competitor research:** adds examples and alerts.
+ **Clear separation of tasks:** the AI prepares, and a person publishes.
+ **Shared access:** members don't cost extra.
+ **No request limit:** suitable for repeated revisions.
- **Safe mode isn't the default:** you have to select it yourself.
- **Lower price requires annual payment:** the monthly plan starts at $49.
overall: AdKit is a good solution for small teams that want visible approvals. If you only need performance data, it offers more functions than necessary.
:::

## Which server should you choose?

- **You use only TikTok:** TikTok Ads MCP Server.
- **You use only Meta in Claude:** Meta Ads MCP.
- **You need help with an existing Google Ads account:** TrueClicks.
- **You want to create your first campaign:** Adspirer, or Superscale if you also need creatives.
- **You want reports without the risk of changes:** Pipeboard in read-only mode or Windsor.ai.
- **You use several ad platforms:** Punchy Mango for simple work, PaidSync for more frequent analysis and Opus Growth for a guided setup without request limits.
- **You manage clients:** Ryze AI, or Markifact for automated workflows.

Connect one server and use it for a few weeks before you add another. If you only need a free option, compare the limits in our list of [AI ad tools with a free plan](/blog/best-ai-ad-tools-with-a-free-plan).

## FAQ

### Do I need programming knowledge to use an MCP server?

No, not for a hosted server. You select it from a directory or paste its address, then sign in through your browser. A local server usually requires technical knowledge.

### Can I use an MCP server with free ChatGPT?

You can use plugins from ChatGPT's directory on the free plan. Adding your own server address requires a supported Business, Enterprise or Edu workspace on the web.

### Is it safe to connect an ad account?

Use a known provider, sign in only on the ad platform's official page and grant the lowest access level you need. Require confirmation for changes and set a spending limit before you use write access.

### Can I connect several ad platforms at once?

Yes. Some servers cover several platforms with one address, while others use a separate connection for each. Claude Free allows only one custom connector, so this difference is important.

### Do hosted MCP servers cost extra?

Many have a free plan or trial. Paid versions in this guide start between about $23 and $89 a month when billed monthly. Your AI app and ad spend are separate costs.
