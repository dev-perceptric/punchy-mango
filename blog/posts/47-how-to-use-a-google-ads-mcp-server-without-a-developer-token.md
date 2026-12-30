---
title: How to use a Google Ads MCP server without a developer token
keyword: google ads mcp without developer token
kind: How to
live: 2027-01-10T04:40:00Z
desc: Google Ads MCP servers no longer need a developer token. Learn how access works now, how to connect, which errors to expect and how 13 servers compare.
---
You no longer need a developer token to use a Google Ads MCP server. Google discontinued these tokens for the Google Ads API on September 9, 2026, but many setup guides still describe the old application process.

API access is now assigned to a Google Cloud project. If you choose a hosted MCP server, the provider uses its own approved project and you only sign in with Google. If you run Google's server or an open source project yourself, you need your own Cloud project with the correct access level.

This guide explains both methods, the four access levels and the most common errors. It also compares 13 servers. The information comes from Google's developer documentation and from the providers' setup and pricing pages, last reviewed in December 2026.

## What changed in September 2026

A developer token was a 22-character code that identified the software using the Google Ads API. You applied for it in a Google Ads manager account. Google now checks the Cloud project that owns the login credentials instead.

According to [Google's migration guide](https://developers.google.com/google-ads/api/docs/api-policy/developer-token), this has several consequences:

- **New users:** neither a developer token nor a manager account is required for API access.
- **Existing software:** requests that still include a token continue to work, but Google ignores the token.
- **Existing access:** the previous access level was transferred to Cloud projects that had used the API in the 90 days before the change.
- **Old applications:** requests submitted through the API Center are no longer processed.
- **One exception:** the separate App Conversion Tracking API still uses developer tokens. It isn't needed to analyze or manage campaigns through an MCP server.

## Which connection method do you need?

| | Hosted server | Your own Cloud project |
|---|---|---|
| Suitable for | Marketers, agencies and business owners | Developers and companies with technical teams |
| Google API approval | Handled by the provider | You apply for it |
| Setup | Google login and account selection | Cloud project, credentials and installation |
| Campaign management | Available from many providers | Limited in Google's official server |
| Data path | Through the provider's service | From Google to the server you operate |
| Support | Provided by the vendor | Your responsibility |

Choose a hosted server if you want to ask questions or change campaigns without maintaining software. Your own project is appropriate if company rules don't allow another provider or if you want to build custom functions.

## Method 1: Connect a hosted server

You need an account with the provider, an AI app that supports the connection and a Google login with access to the ad account. Read-only access in Google Ads is sufficient for reports. For campaign changes, your user normally needs Standard access.

### Step 1: Check the provider's requirements

Open the current setup page and look for instructions about Google Cloud or developer tokens. A hosted service shouldn't ask you to supply its API approval. If the page still requests a token, contact support before you continue. The instructions may not have been updated.

### Step 2: Add the server to your AI app

- **Claude:** open Customize, select Connectors and search for the provider. If it isn't listed, choose Add custom connector and paste the address from the provider's website.
- **ChatGPT:** open Plugins and look for the provider in the directory. On the web, Business, Enterprise and Edu workspaces can also add a custom MCP server.

The complete menus are described in our guides for [Claude](/blog/how-to-connect-google-ads-to-claude) and [ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt).

### Step 3: Sign in and choose an account

Sign in to the provider first, then authorize the Google user who has access to the ad account. If you use a manager account, select the specific client account below it. Review the permissions and disable write access if you only need reports.

### Step 4: Run a read-only test

Use the prompt in the testing section below before you allow changes. Compare the result with Google Ads for the same account, period and conversion columns.

## Method 2: Use your own Google Cloud project

This method is required for Google's official MCP server and for most self-hosted projects. You should be comfortable with a terminal and have an Owner or Editor role in the Cloud project.

### Step 1: Create or select a project

Open Google Cloud Console and create a project for the server. If your company already has an approved project, ask its administrator whether you can use it. A separate project makes access and usage easier to monitor.

### Step 2: Enable the Google Ads API

Search for "Google Ads API" in the API library and select Enable. The project receives Test access automatically. This level works only with test accounts and can't read a normal advertising account.

### Step 3: Apply for Explorer access

Open the Google Ads API Overview page in the same project. Expand "Upgrade access level", confirm that Explorer is the next level and select "Apply for access". Google states that the review is automated in most cases.

### Step 4: Create the login credentials

Set up an OAuth client or a service account in the approved project. This detail is important: Google uses the project that owns the credentials to determine your access. Credentials from a different project can cause an approval error even if the first project is configured correctly.

The Google user or service account must also have permission to open the ad account. API approval doesn't replace this permission.

### Step 5: Install and configure the server

Google's MCP server requires Python 3.11 or newer. The local installation uses pipx and the Google Cloud command line. Follow the [official setup guide](https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server) for the current version and command.

The configuration includes:

- **`GOOGLE_CLOUD_PROJECT`:** the ID of your Cloud project.
- **`GOOGLE_APPLICATION_CREDENTIALS`:** the location of the credentials file.
- **`GOOGLE_ADS_LOGIN_CUSTOMER_ID`:** the manager account ID, if you access a client through a manager account.

Keep the credentials file outside public folders and never paste its contents into a chat.

### Step 6: Restart the AI app and check the tools

After you save the configuration, restart the app and confirm that the Google Ads tools are available. Begin with a list of accessible accounts and a short campaign report.

## Which API access level is enough?

| Level | Accounts | Daily operations | Suitable for |
|---|---|---|---|
| Test | Test accounts only | 15,000 | Software development |
| Explorer | Normal and test accounts | 2,880 on normal accounts | Reports and basic management |
| Basic | Normal and test accounts | 15,000 | Keyword Planner and higher usage |
| Standard | Normal and test accounts | Unlimited | Large companies and software providers |

Explorer is a suitable starting point for one company that uses an AI assistant for reports. However, it blocks Keyword Planner, billing, user management and the creation of new accounts.

For search volume and forecasts through your own project, apply for Basic access. New applicants must complete Google's brand verification first. The subsequent Basic review usually takes minutes, while Standard access takes about ten business days.

These limits don't apply to your own project if you use a hosted server. The provider's plan may still restrict tasks, credits or accounts.

## Test the connection

::: prompt Google Ads access test
Use only the Google Ads connection and don't make changes.

1. List the accounts I can access with their IDs.
2. For [account], show clicks, cost and conversions for the last seven complete days.
3. Request the average monthly search volume for "[keyword]".
4. State whether each request worked. Include the complete error message if one failed.
5. List the available functions that can change the account.
:::

If the first two requests work but the keyword request returns an approval error, you're probably using a project with Explorer access. If the account isn't listed, check the Google user and manager account ID first.

## Common problems

**CLOUD_PROJECT_NOT_APPROVED_FOR_PRODUCTION.** The project has only Test access. Apply for Explorer on the Google Ads API Overview page. Versions 24 and earlier of the API show ACTION_NOT_PERMITTED for this problem.

**DEVELOPER_TOKEN_NOT_APPROVED.** Google still uses this name if Explorer access attempts a restricted function, such as Keyword Planner. You need Basic access, not a new token.

**The project is approved, but the error continues.** Check whether the OAuth client or service account belongs to another project. Create the credentials in the approved project and restart the server.

**A client account can't be opened.** Enter the manager account ID as the login customer ID. Confirm that the authorized user can open the client in Google Ads.

**The software refuses to start without a token.** The project may be outdated. Check for a newer release or an instruction in its repository. Avoid entering random text, because future API versions may reject requests that contain a token.

**An old application has received no answer.** Google closed pending Basic applications during the transition. Submit a new request in Google Cloud Console.

## 13 Google Ads MCP servers without a developer token

::: names
:::

| Server | Best for | Cloud project needed | Starting price |
|---|---|---|---|
| Pipeboard | Fast access with campaign controls | No | Free, then $29.90 a month |
| PaidSync | Extensive Google Ads management | No | Free, then $25 a month |
| Adspirer | Keyword research and new campaigns | No | Free, then $49 a month |
| Opus Growth | Frequent use at a fixed price | No | $49 a month |
| Porter Metrics | Reports for three accounts | No | Free, then $15 an account |
| groas | Individual projects | No | $10 for 100 credits |
| Ryze AI | Agencies with manager accounts | No | $89 a month |
| Superscale | Visual ads for Google and Meta | No | Free, then €49 a month plus VAT |
| Punchy Mango | Simple campaigns with a budget limit | No | Free, then $29 a month |
| Windsor.ai | Google Ads data with other sources | No | Free, then $23 a month |
| Supermetrics | Company reporting | No | $44 a month, billed yearly |
| Optmyzr | Professional reviews and rules | No | Based on ad spend |
| Google Ads MCP Server | Direct technical access | Yes | Free |

## Hosted servers for campaign management

::: tool pipeboard
best: Connecting Google Ads quickly without giving up detailed controls
Pipeboard is a hosted MCP service for Google Ads and ten other advertising platforms. It supports Claude, ChatGPT, Cursor and other AI clients and is aimed at people with campaign management experience.
Its Google Ads instructions explicitly state that you don't need a developer token or Cloud project. After the Google login, the assistant can analyze search terms and create or edit campaigns, bids and keywords. New campaigns start paused. This gives you more management options than Google's official server, which can't create campaigns. The free plan includes two account slots and 30 weekly runs. An extended audit can use several of these runs.
* **Campaign editing:** covers bids, budgets, ads and keywords.
* **Read-only access:** can be selected for reporting.
* **Several campaign types:** go beyond standard search campaigns.
+ **Quick setup:** Google API access is already prepared.
+ **Detailed functions:** suitable for active optimization.
+ **Low paid price:** Pro includes unlimited runs for one user.
- **Limited free usage:** 30 runs may not cover daily work.
- **Requires Google Ads knowledge:** there are few guided recommendations.
overall: Pipeboard is the best general choice for experienced advertisers who want to avoid the API setup. Beginners should consider a simpler service with fewer functions.
:::

::: tool paidsync
best: Replacing a planned custom Google Ads integration
PaidSync combines a marketing agent, a web app and an MCP server. It supports 14 platforms, with particularly broad functions for Google Ads, Analytics and Tag Manager.
If you wanted a developer token to build an internal tool, compare the existing PaidSync functions first. According to the company, its Google integration has Standard API access and about 200 tools. It can analyze search terms, manage several campaign types, update extensions and check conversion tracking. Changes are shown before they're applied, and many can be undone. You avoid API maintenance, but remain dependent on the provider's functions and task limits.
* **Broad Google Ads coverage:** supports routine and advanced changes.
* **Tracking review:** includes Analytics and Tag Manager information.
* **Change previews:** compare planned values before confirmation.
* **Undo:** restores supported campaign changes.
+ **Less development work:** many common requests are already available.
+ **Useful free allowance:** 30 tasks are available each month.
+ **Affordable next step:** Plus includes 150 tasks for $25.
- **Task-based plans:** large accounts may need the Pro plan.
- **No custom server code:** unusual requirements may still need development.
overall: PaidSync is a strong option for marketers who need more than reports. Developers with unusual internal data requirements should use their own project.
:::

::: tool adspirer
best: Using Keyword Planner data without applying for Basic access
Adspirer is an advertising agent for ChatGPT, Claude and other apps. It helps marketers to research keywords, prepare budgets and create campaigns on Google, Meta, LinkedIn, TikTok, Amazon and ChatGPT Ads.
Explorer access blocks Keyword Planner in a new Cloud project. Adspirer uses its own Google access, so you can request search volumes and click prices after a normal login. It then turns the selected keywords into a paused campaign with ad copy, targeting and a budget. Search, Performance Max, Display and YouTube campaigns are supported. Check the proposed keyword match types and landing page before activation.
* **Keyword research:** provides search volume and estimated costs.
* **Campaign creation:** turns research into a complete structure.
* **Search term reports:** help you find new negative keywords.
+ **No separate Basic application:** important for keyword planning.
+ **Complete planning process:** research and setup use the same chat.
+ **Several campaign types:** useful as an account grows.
- **Small free allowance:** 15 tasks may cover only one larger project.
- **Limited paid usage:** Plus includes 150 tasks for $49.
overall: Adspirer is the best choice if you needed API access for keyword data and new campaigns. For frequent account questions, Opus Growth has a more generous usage limit.
:::

::: tool opusg
best: Daily Google Ads work without counting requests
Opus Growth is a hosted AI connection for ad platforms, Google marketing products and websites. It works with ChatGPT, Claude and other compatible apps and includes unlimited requests on paid plans.
The service manages Google API access, so you need only a Google login and the correct role in the ad account. Its instructions explain when Read-only access is sufficient and when Standard access is required. You can review search terms, add negatives, edit campaigns and create paused drafts. Changes are previewed, and a budget can't increase by more than double in one day. Analytics, Tag Manager and Search Console can also be used in the same conversation.
* **Access guidance:** explains the required Google Ads role.
* **Search term review:** prepares negative keywords for confirmation.
* **Connected Google tools:** support analysis beyond the ad account.
+ **Predictable usage:** Pro has no credit or task limit.
+ **Budget protection:** limits the size of a daily increase.
+ **Unlimited members:** colleagues don't require paid seats.
- **No permanent free plan:** the test period is seven days.
- **One Google Ads account on Pro:** several clients require Agency for $99.
overall: Opus Growth is well suited to one company that uses the connection every day. For occasional questions, a free or prepaid tool is less expensive.
:::

::: tool groas
best: A single Google Ads project without a subscription
groas is an AI marketing agent for advertising, SEO, creatives and landing pages. It works in ChatGPT, Claude, Cursor and other AI tools and is paid with credits.
You can connect Google Ads through its hosted service instead of applying for your own API access. The connection is read-only until you explicitly enable changes. This is suitable for an initial audit of search terms and conversion tracking. If you want to continue, groas can create campaigns, update keywords or improve the landing page. It estimates the credit cost of a task before work begins, and supported changes can be reversed.
* **Account audit:** identifies wasted spend and tracking problems.
* **Landing page connection:** relates keywords to page content.
* **Optional write access:** is enabled during account setup.
+ **No fixed monthly payment:** useful for irregular work.
+ **Reads by default:** suitable for a new connection.
+ **Several marketing tasks:** goes beyond changes in Google Ads.
- **Payment method required:** you need a card before you use the service.
- **Less predictable at high volume:** frequent audits consume credits.
overall: groas is a sensible choice for a limited project or occasional review. Daily users should compare the fixed plans from Pipeboard and Opus Growth.
:::

::: tool ryze
best: Agencies that access clients through a manager account
Ryze AI is a marketing platform with paid ad management, reports and an MCP connection. Its $89 plan includes unlimited ad accounts and is intended for businesses and agencies with ongoing campaigns.
The hosted server supplies its own Google Ads API access. After the login, it recognizes manager accounts and their clients, so you can select each account without adding separate credentials. It supports keyword ideas, search volumes, reports and campaign edits with approval. The platform can also identify possible optimizations in the background. Its Google functions are less extensive than those of a specialized server, so check requirements such as shared budgets or detailed bid changes.
* **Manager account support:** connects clients through one login.
* **Keyword data:** includes ideas and search volumes.
* **Monitoring:** suggests changes outside the AI chat.
+ **Price independent of client number:** useful for growing agencies.
+ **Approval before edits:** gives account managers control.
+ **No API administration:** the agency doesn't maintain a Cloud project.
- **High price for one account:** the plan costs $89 a month.
- **Seven-day trial only:** no permanent free version is available.
overall: Ryze AI is a good replacement for an agency's former shared API setup. A company with one account will usually find a less expensive option in this list.
:::

::: tool superscale
best: Creating images and videos for Google and Meta campaigns
Superscale is an AI marketing agent for ad creatives and campaign management. It connects to Google, Meta, Shopify and Klaviyo and is primarily intended for online stores.
Its hosted MCP server doesn't require a token or Google Cloud project. The assistant can use product information to prepare images, videos and texts, then add approved ads to campaigns. This is useful for Performance Max and other formats that need several visual assets. It's less suitable for detailed keyword and bid management in search campaigns. The free plan offers three credits a day, while Pro includes 100 credits for €49 a month plus VAT.
* **Ad generation:** produces image and video variations.
* **Store data:** uses products and previous sales information.
* **Campaign publication:** shows an action card for approval.
+ **Assets and account access in one product:** saves several transfer steps.
+ **Free daily credits:** allow a small initial project.
+ **Useful for stores:** ads can be based on the product catalog.
- **Limited search functions:** not designed for detailed keyword work.
- **Credits for several task types:** monthly capacity depends on usage.
overall: Superscale is a good choice if missing creatives delay your Google campaigns. Search specialists should use Pipeboard, PaidSync or Optmyzr.
:::

::: tool mango
best: Small companies that want a clear daily spending limit
Punchy Mango connects Google Ads and nine other platforms with ChatGPT, Claude and Cursor (now Grok Build). This AI ad agent focuses on simple reports, campaign setup and ad creation.
You don't need to prepare Google API access. Add `https://punchymango.com/mcp`, sign in and choose an account. On Google, it creates paused search campaigns for sales, leads or website traffic. It also finds rejected ads, broken links, tracking problems and wasted spend. Each change waits for your approval, and a daily limit applies to the entire account. Search term reports, negative keywords, bid strategies and Performance Max aren't available, so it doesn't replace a specialized Google Ads tool.
* **Account check:** looks for common technical and budget problems.
* **Search campaign setup:** prepares a small campaign for review.
* **Spending limit:** begins at $50 a day and can be raised only by you.
+ **Easy for beginners:** campaign settings are limited to essential decisions.
+ **Several platforms:** supports a business that also advertises elsewhere.
+ **Free entry:** includes one ad account and 15 tasks each month.
- **No negative keyword management:** active search accounts need another tool.
- **No Performance Max creation:** stores have fewer Google options.
overall: Punchy Mango is suitable for owners and small teams with simple search campaigns. Advanced Google Ads users should choose PaidSync, Pipeboard or Optmyzr.
:::

::: tool optmyzr
best: Search teams that need rules, benchmarks and formal reviews
Optmyzr is PPC management software for agencies and professional advertisers. It supports Google, Microsoft, Amazon, Yahoo, Meta and LinkedIn Ads and provides a connection for Claude, ChatGPT and Gemini.
You connect the ad accounts in Optmyzr and don't need separate API access for the AI app. The assistant can use Optmyzr's reports, benchmarks, competitor information and rules. Proposed changes are collected as change requests, which a team member can edit, approve or reject. This is a better structure for large accounts than a series of confirmations in one person's chat. The Rule Engine can calculate consistent bid or keyword recommendations across clients.
* **Change requests:** separate preparation from approval.
* **Rule Engine:** applies the same criteria to many accounts.
* **Alerts:** identify budget and performance changes.
+ **Strong review process:** suitable for several employees.
+ **Mature PPC functions:** also available without an AI assistant.
+ **Broad search support:** includes Microsoft and Amazon.
- **Spend-based price:** the cost depends on your advertising volume.
- **Complex for a small account:** many functions may remain unused.
overall: Optmyzr is recommended for agencies and professional search teams. If you only want to connect one account to Claude, choose Pipeboard or PaidSync.
:::

## Hosted servers mainly for reports

::: tool porter
best: Free reports for freelancers with up to three accounts
Porter Metrics is a reporting platform that connects advertising and marketing data with AI assistants, Google Sheets and Looker Studio. It's intended for marketers and agencies with regular client reports.
The setup uses a normal Google login and no developer credentials. You can ask for campaign, keyword and conversion results, then turn the answer into a shared dashboard. Google Ads changes are also supported, although reporting remains the main purpose. The free plan includes three accounts and 30 days of history. This is sufficient for a recent performance review, but not for a comparison with the same month last year.
* **AI-generated dashboards:** present Google Ads results visually.
* **Reporting templates:** simplify recurring client updates.
* **Combined data:** adds other marketing platforms to a report.
+ **Three free accounts:** more than most hosted competitors.
+ **Unlimited users:** clients and colleagues can access reports.
+ **Flexible output:** use a chat, spreadsheet or dashboard.
- **Short free history:** a paid plan is needed for longer comparisons.
- **Less specialized for optimization:** search managers may need more functions.
overall: Porter Metrics is the best free option for simple client reporting. Compare a management server if your main goal is to improve bids and keywords.
:::

::: tool windsor
best: Google Ads reports with CRM or store data
Windsor.ai connects marketing, sales and commerce data with AI assistants and reporting tools. It supports more than 350 sources and doesn't require you to program an API integration.
For Google Ads, you authorize the account in Windsor.ai and use its connection in ChatGPT or Claude. The data can be combined with CRM revenue or store orders, so you can evaluate more than Google's conversion figures. It can also carry out selected campaign changes. If you want a reporting-only connection, disable the write actions in Windsor.ai and require approval in your AI app. The free plan covers one source, one account and 30 days.
* **Joined reports:** compare ad costs with customers and revenue.
* **Data destinations:** include spreadsheets, databases and dashboards.
* **Field selection:** provides detailed Google Ads metrics.
+ **No API development:** suitable if you only need data access.
+ **Broad source selection:** helps companies with several systems.
+ **Low entry price:** Basic is $23 a month, or $19 with annual billing.
- **Limited campaign functions:** not a full Google Ads manager.
- **Reports may use stored data:** check the refresh time before urgent decisions.
overall: Windsor.ai is a practical choice for reports that include sales information. For campaign creation and search optimization, use a dedicated server.
:::

::: tool supermetrics
best: Companies with standardized marketing reports
Supermetrics transfers advertising, analytics and sales data to AI apps, spreadsheets, dashboards and data warehouses. It's mainly used by agencies and marketing departments that require consistent reports.
Its Google Ads connection uses the provider's API access, so an IT team doesn't have to maintain a separate project. The assistant works with the same data sources as the company's regular reports. Supported campaign changes are disabled by default and can be controlled for each account. This is useful in organizations where analysts may read data but only selected managers can edit campaigns. The smaller plans limit users and sources.
* **Shared metrics:** keep AI answers and dashboards consistent.
* **Account controls:** separate reporting from write access.
* **Data exports:** support existing company systems.
+ **Suitable for formal IT requirements:** access can be managed centrally.
+ **Extensive reporting options:** not limited to an AI chat.
+ **No server maintenance:** updates are handled by Supermetrics.
- **Two sources on Starter:** larger teams soon need Growth.
- **Annual billing for the lowest price:** Starter is $44 a month under this condition.
overall: Supermetrics is a good option for companies with an established reporting process. For one Google Ads account, Porter or Windsor.ai is less expensive.
:::

## Server for your own Cloud project

::: tool googlemcp
best: Developers who want a direct connection to Google
Google Ads MCP Server is Google's official open source project for AI access to Google Ads. It can run on your computer or on Google Cloud and supports compatible AI clients.
This server doesn't require a developer token, but your Cloud project needs at least Explorer access for normal accounts. It creates detailed queries for campaigns, conversions, keywords and search terms. Supported changes include assets, labels and negative keywords. Each proposed change is validated and requires confirmation. The server can't edit campaigns, budgets or bids. It's therefore most useful for technical teams that need flexible reports and don't want another company to process the data.
* **Flexible queries:** support reports beyond fixed templates.
* **Negative keyword tools:** include campaign and shared lists.
* **Read-only mode:** removes access to supported edits.
+ **Official documentation:** Google describes the current access process.
+ **No software fee:** the source code is freely available.
+ **Direct data path:** you control the server and credentials.
- **Complete technical setup:** requires Python and Cloud administration.
- **Restricted management functions:** campaign optimization still needs Google Ads or another server.
overall: Google's server is the right choice for developers and companies with strict infrastructure rules. Most marketers will save time with a hosted service.
:::

## Which server should you choose?

- **For detailed campaign management:** Pipeboard at a low price, or PaidSync for broader Google functions.
- **For keyword data:** Adspirer. The self-hosted alternative requires Basic access.
- **For unlimited requests:** Opus Growth for one Google Ads account.
- **For free client reports:** Porter Metrics.
- **For agencies:** Optmyzr for structured approvals, Ryze AI for unlimited accounts.
- **For small search campaigns:** Punchy Mango if you want a fixed daily limit.
- **For combined business reports:** Windsor.ai, or Supermetrics for larger organizations.
- **For a one-time project:** groas for account and page work, Superscale for new creatives.
- **For full technical control:** Google's official server.

If you aren't sure, start with a hosted read-only connection. You can evaluate useful questions for a week and decide later whether your own server is worth the maintenance.

## FAQ

### Does the Google Ads API still require a developer token?

No. Tokens were discontinued for the Google Ads API on September 9, 2026. Access now depends on the Google Cloud project that owns the OAuth client or service account. The App Conversion Tracking API is an exception.

### Do I need a Google Cloud project for a hosted MCP server?

Usually not. The hosted provider uses its own project. You sign in with Google and authorize access to your ad account.

### Do I need a Google Ads manager account?

Not for new API access. You may still use a manager account to organize clients. In that case, a self-hosted server needs the manager account ID for the login.

### Can Explorer access use Keyword Planner?

No. Explorer blocks keyword planning and forecasts. Apply for Basic access or use a hosted server that includes keyword research.

### Will an old MCP server with a developer token stop working?

Not immediately. Google currently ignores the token and checks the Cloud project instead. Update the software when the developer releases a version without it, because a later API version may no longer accept the old header.
