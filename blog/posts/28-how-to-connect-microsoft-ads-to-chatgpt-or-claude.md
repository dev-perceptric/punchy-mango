---
title: How to connect Microsoft Ads to ChatGPT or Claude
keyword: connect microsoft ads to chatgpt
kind: How to
live: 2027-01-03T14:12:00Z
desc: Connect Microsoft Ads to ChatGPT or Claude with Microsoft's free read-only server or a third-party tool. Includes setup, Google Import, prompts and 13 tools.
---
Microsoft Advertising, still widely known as Bing Ads, often receives less attention than Google Ads. Many accounts were created by importing Google campaigns and are reviewed only occasionally, even though they continue to spend every day.

An AI connection makes these reviews faster. ChatGPT or Claude can retrieve costs, conversions, disapproved ads and recent changes in one conversation. With a tool that has write access, it can also add negative keywords or adjust budgets after you confirm.

This guide covers account roles, Microsoft's own MCP server, the setup through third-party tools and the Google Import settings that can overwrite your changes. It then compares 13 tools for Microsoft Ads.

## Which connection method is right for you?

- **Microsoft's MCP server:** free and read-only. It requires an app registration with Azure command-line tools, so it's best for technical users.
- **A third-party tool:** you sign in with Microsoft and select your accounts. Many of these tools can also edit campaigns, usually for a monthly fee.

If you only need a monthly review and are comfortable with a terminal, Microsoft's server is sufficient. Choose a third-party tool if you want to make changes or avoid the registration.

## What you need before you start

- **The correct login:** Microsoft Ads accepts work or school accounts and personal Microsoft accounts. If you sign in with Google, check that the tool supports it. Opus Growth does.
- **A suitable role:** Viewer can only read. Advertiser Campaign Manager can edit campaigns in assigned accounts. Standard can manage campaigns but not payment methods. Super Admin has full access.
- **Your account numbers:** the customer is the company level, and one customer can contain several ad accounts. Each has a separate ID, and some tools request both. They appear in the browser address when an account is open.
- **An AI app:** Claude supports custom connectors, including one on the free plan. ChatGPT provides its plugin directory on every plan, while custom servers depend on the plan.

For analysis, connect a user with the Viewer role. This prevents changes regardless of the tool's own permissions.

## Method 1: Connect Microsoft's MCP server

Microsoft opened a pilot of this server in June 2026. It reads campaigns, ads, keywords, disapproval reasons, conversion goals, UET tags and up to 180 days of change history. According to the documentation, none of its tools modify account data.

### Step 1: Sign in to the Azure CLI

Install the Azure CLI and run the command below. An Azure subscription isn't required.

`az login --allow-no-subscription`

### Step 2: Create an app registration

Run this command and save the app ID it returns:

`az ad app create --display-name "Ads MCP App" --sign-in-audience AzureADandPersonalMicrosoftAccount`

### Step 3: Add the callback address

Your AI app needs a return address for the sign-in. ChatGPT displays one when you create the connection. Microsoft's setup guide contains the command for adding it to your app registration.

### Step 4: Add the server to ChatGPT or Claude

Use the address `https://partner.api.bingads.microsoft.com/ext/mcp/vnext`.

- **Claude:** open Customize, then Connectors, and choose Add custom connector. Select the option for your own OAuth client and enter the app ID.
- **ChatGPT:** open Plugins and choose Add custom MCP server. Microsoft's guide lists Plus, Pro, Business, Enterprise and Edu as supported plans. OpenAI's help page lists only Business, Enterprise and Edu, so check whether the option appears in your account.

### Step 5: Sign in and test

Sign in with the Microsoft account that has access to your ads, then ask for a list of accounts. If your team uses GitHub Copilot in Visual Studio Code, Microsoft has already registered that app, and you can skip the first three steps.

## Method 2: Connect through a third-party tool

### Step 1: Connect your ad account

Create an account with one of the tools below, choose Microsoft Ads and sign in. Select only the ad accounts you need.

### Step 2: Add the tool to your AI app

Search for the tool in ChatGPT's plugin directory or Claude's connector directory. If it isn't available there, add its server address as a custom connection. Our guide to [connecting Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt) explains the same screens in detail.

### Step 3: Set permissions

Set all editing actions to ask for confirmation in your AI app. Then compare the spend for the last 30 days with Microsoft Ads before you request any changes.

## Check Google Import before you make changes

If your campaigns come from Google Ads, the import may be scheduled. Each run can replace bids, budgets and other settings with the values from Google. A change made through ChatGPT or Claude could therefore be reversed a few days later.

Open the import schedule in Microsoft Ads and choose one of three approaches:

1. **Stop the schedule** and manage Microsoft campaigns separately.
2. **Keep the import but exclude bids and budgets**, so new ads and keywords are still transferred.
3. **Keep the full import** and make all changes in Google Ads.

The change history shows whether past budget changes came from a person or an import. Check it first if a setting has changed unexpectedly.

## Prompts for Microsoft Ads

::: prompt Monthly Microsoft Ads review
Only read data. Don't change anything.

1. List the accounts you can access with customer ID, account ID and currency.
2. Show spend, conversions and cost per conversion by campaign for the last 30 days, compared with the previous 30 days.
3. Summarize the change history. State the date, the change and whether a person or an import made it.
4. List all disapproved ads with the reason.
5. Check whether the UET tag is active and whether each conversion goal recorded a conversion this month.
6. Name the three most important issues and the data behind each one.
:::

Some follow-up questions are specific to Microsoft:

- **LinkedIn profile data:** which industries, companies or job functions have the lowest cost per conversion? Microsoft lets advertisers target and adjust bids for these groups in search campaigns.
- **Search partners:** how do conversions and costs on partner websites compare with Bing itself?
- **Imported campaigns:** which campaigns have a higher cost per conversion here than in Google Ads? The tool needs access to both accounts.
- **Additional demand:** which converting search terms appear on Microsoft but not on Google?

## Common problems

- **No accounts are listed:** you may have signed in with a different Microsoft login. Compare the email address with the user list in Microsoft Ads.
- **The tool asks for two IDs:** enter the customer ID for the company and the account ID for the individual ad account.
- **A change isn't visible:** Optmyzr's help page describes delays between 20 minutes and 6 hours before new Microsoft data is available. Check the platform before you repeat the request.
- **A change was reversed:** review the import schedule described above.
- **Keywords are missing from a report:** many reports omit keywords without activity. Ask for the complete keyword list instead of the performance report.
- **Conversions differ:** confirm the date range, conversion goals and time zone. Microsoft's reports also distinguish between older conversion columns and qualified conversions.

## 13 tools that connect Microsoft Ads to ChatGPT or Claude

This selection is based on each provider's Microsoft Ads documentation, permission details and published prices in December 2026.

::: names
:::

| Tool | Microsoft Ads access | Main strength | Free option |
|---|---|---|---|
| Microsoft Advertising MCP | Read-only | Official change and policy data | Yes |
| TrueClicks | Read-only in the chat | Automated audits | Up to $50,000 monthly spend |
| Coupler.io | Reports | Google and Microsoft in one dataset | One account |
| Pipeboard | Read and write | Import job management | 30 runs a week |
| PaidSync | Read and write | Broad campaign control | 30 tasks a month |
| Opus Growth | Read and write | Simple sign-in and previews | 7-day trial |
| Opteo | Read and write | Search optimization | Trial |
| Markifact | Read and write | Approved batch edits and workflows | Trial credits |
| AdKit | Read and write, beta | Drafts | 7-day trial |
| Synter | Read and write | Audience sync | Read-only server |
| Punchy Mango | Read and write | Ten ad platforms | 15 tasks a month |
| Windsor.ai | Reports and selected edits | Low-cost reporting | One account |
| Supermetrics | Read and write | Permissions and CRM reporting | 14-day trial |

## Tools for audits and analysis

::: tool microsoftadsmcp
best: Technical users who want free, official read access
Microsoft Advertising MCP is Microsoft's pilot server for AI assistants. It works with ChatGPT, Claude, GitHub Copilot and other compatible apps, and it's intended for analysis and troubleshooting.
The change history is its most useful function for accounts with several users. It covers 180 days and shows who made each change, which can explain a sudden increase in cost. The assistant can also check disapprovals, conversion goals and UET tags. Because the server can't edit anything, a person has to complete the recommended work in Microsoft Ads. The pilot status also means that commands or access rules may change.
* **Policy details:** shows why an ad was disapproved and whether an appeal is possible.
* **Conversion checks:** retrieves goals and UET tag status.
* **Performance trends:** compares campaigns, ads and keywords over time.
+ **No subscription:** Microsoft doesn't charge for the server.
+ **No risk of edits:** all documented tools are read-only.
+ **Longer history than most tools here:** useful for investigating older changes.
- **Technical registration:** ChatGPT and Claude users need the Azure CLI.
- **Microsoft only:** Google comparisons require another connection.
overall: Microsoft's server is the best free source for account reviews if you can complete the registration. Choose another product if you want the AI to apply fixes.
:::

::: tool trueclicks
best: Search advertisers who want automated audits at no cost
TrueClicks monitors Google and Microsoft Ads accounts against more than 100 best practices and calculates a score. Its Claude and ChatGPT connection gives the assistant access to these findings as well as performance data.
This helps if you don't know what to ask. TrueClicks identifies issues such as conflicting settings or budget risks, and the assistant can explain them and set priorities. In the chat, Microsoft accounts are read-only, so the corrections take place in Microsoft Ads. All features are free up to $50,000 in monthly ad spend, and there's no limit on users or accounts. Pricing then starts at $249 a month.
* **Best practice checks:** reviews settings and campaigns continuously.
* **Budget monitoring:** tracks spend against monthly targets.
* **Account score:** shows changes in quality over time.
+ **Findings are prepared in advance:** you don't depend on the assistant's own audit.
+ **Generous free limit:** sufficient for most Microsoft-only accounts.
+ **Google in the same system:** both search accounts can be compared.
- **No Microsoft edits by chat:** fixes require manual work.
- **Search focus:** it isn't designed for social campaigns.
overall: TrueClicks is a strong first choice for diagnosing a neglected account. Pair it with your normal editor, or choose Pipeboard if you also want write access.
:::

::: tool coupler
best: Reporting on Google and Microsoft as one search budget
Coupler.io imports data from more than 400 business apps into spreadsheets, dashboards, warehouses and AI assistants. It offers more than 40 types of Microsoft Ads reports.
You can combine Microsoft and Google campaigns in one dataset and add sales from a CRM. The assistant can then answer how much each search engine costs per customer, not just per tracked conversion. The combined dataset has to be prepared in Coupler.io first. The free plan includes only one connected account, so a Google comparison requires a paid plan. Direct editing of Microsoft campaigns is listed as coming soon.
* **Data blending:** aligns columns from several ad platforms.
* **Scheduled updates:** refreshes reports automatically on paid plans.
* **Dashboard templates:** shows the same data outside the chat.
+ **Reliable calculations:** totals are computed before the AI answers.
+ **Suitable for management reports:** data can also go to Sheets or Looker Studio.
+ **Long comparison periods:** useful for seasonal search demand.
- **Not a campaign editor yet:** bids and keywords have to be changed elsewhere.
- **More preparation than a direct connector:** you select reports and columns yourself.
overall: Coupler.io is the right choice for deciding how to split a search budget. For disapprovals and daily campaign work, use a direct connection.
:::

::: tool windsor
best: A low-cost reporting connection for a small account
Windsor.ai connects more than 350 marketing and sales sources to AI tools, spreadsheets and databases. For Microsoft Ads, it provides around 150 dimensions and also works in ChatGPT, Claude and Copilot.
Its focus is reporting, but a limited set of actions is available, such as pausing items, editing daily budgets and adding negative keywords. It can't create Microsoft campaigns, add keywords or change keyword bids. For that work, use Microsoft Ads or a dedicated campaign tool. Use the qualified conversions field in your prompts, because the documentation describes the older conversion field as outdated. Data may be several hours old, so Windsor.ai is less suitable for checking a change you've just made.
* **Detailed reports:** covers devices, locations, search terms and audiences.
* **Cross-channel data:** adds Google Ads, analytics or CRM results.
* **Selected actions:** pauses items, updates daily budgets and adds negative keywords.
+ **Permanent free plan:** one source and one account with 30 days of history.
+ **Fast to connect:** native apps are available for major AI assistants.
+ **Many users on paid plans:** Basic doesn't charge per seat.
- **Incomplete campaign tools:** complex builds need another product.
- **Delayed data:** it isn't intended for real-time checks.
overall: Windsor.ai works well for a small account that needs regular questions answered. Advertisers who edit keywords every week should consider PaidSync or Opteo.
:::

## Tools for managing Microsoft campaigns

::: tool pipeboard
best: Accounts that rely on Google Import
Pipeboard connects 11 ad platforms to AI apps through MCP. Its Microsoft server supports several logins and covers search campaigns, extensions, keywords and reports.
It's the only tool in this list for which we found documented control of import jobs. The assistant can list them, pause or reschedule them, and restrict what they overwrite. This addresses the main reason why edits disappear in imported accounts. Pipeboard can create Search campaigns and read data from Shopping, Audience and Performance Max campaigns. Use a separate read-only connection for reviews, since deletion requests are carried out on the live account.
* **Import management:** displays and adjusts scheduled Google imports.
* **Search campaign creation:** includes ads, keywords and extensions.
* **Several Microsoft logins:** useful for agencies.
+ **Direct setup:** use the address `https://microsoft-ads.mcp.pipeboard.co/`.
+ **Low entry price:** paid plans start at $29.90 with unlimited runs.
+ **Other platforms included:** Google Ads uses the same account.
- **Creation is limited to Search:** other campaign types need Microsoft Ads.
- **Little strategic guidance:** you have to decide which changes make sense.
overall: Pipeboard should be the first option for imported accounts. If you need detailed recommendations, combine it with TrueClicks.
:::

::: tool paidsync
best: Broad campaign control from the chat
PaidSync is an AI advertising platform with connections to 14 ad networks. It lists 173 tools for Microsoft Ads, 82 of which can change data.
The assistant can create Search and Performance Max campaigns, manage keywords, run experiments and submit appeals for disapproved ads. Changes are previewed, and new campaigns start paused. This depth reduces the need to switch between the chat and the platform. The free plan includes 30 tasks a month. In an AI app, one change counts as one task and four look-ups count as one, so a complete cleanup will probably require the Plus plan at $25.
* **Campaign experiments:** compares changes with an existing campaign.
* **Policy appeals:** submits an appeal from the chat.
* **Performance Max:** creates and manages asset-based campaigns.
+ **Extensive write access:** more documented actions than other tools here.
+ **Preview before changes:** shows what will be modified.
+ **All networks on the free plan:** you can also connect Google.
- **Monthly task limits:** large edits can use the allowance quickly.
- **Some gaps:** labels and new Shopping campaigns aren't supported.
overall: PaidSync is a good fit for active Microsoft accounts that need more than bid changes. For occasional audits, a free read-only tool is simpler.
:::

::: tool opusg
best: A guided connection with Microsoft or Google sign-in
Opus Growth is a marketing assistant for ten ad platforms and several Google services. It's available in the ChatGPT and Claude directories, which removes the need to enter a server address.
Both Microsoft and Google logins are accepted for Microsoft Ads. The assistant can analyze search terms, disapproved ads and recent changes, then prepare negative keywords or budget edits for confirmation. It's suitable for marketers who want more guidance than Pipeboard provides. Pro costs $49 and includes one account per platform, while agencies with several Microsoft accounts need the $99 plan.
* **Search term review:** finds irrelevant queries and proposes negatives.
* **Change previews:** displays edits before they're applied.
* **Google services:** includes Analytics and Search Console.
+ **Simple login:** useful for accounts created with Google.
+ **Unlimited team members:** colleagues don't increase the price.
+ **Search and website data together:** helps explain weak conversion rates.
- **No free plan:** the trial ends after seven days.
- **One account per platform on Pro:** a second Microsoft account requires an upgrade.
overall: Opus Growth is an accessible option for marketers without technical experience. Specialists may prefer the deeper Microsoft controls in PaidSync.
:::

::: tool opteo
best: Search agencies that optimize several accounts
Opteo analyzes search accounts and proposes improvements to bids, keywords, budgets and ads. Its MCP connection is included in the plans and also allows ChatGPT and Claude to work with Microsoft Ads.
The assistant can prepare large changes through bulk uploads. Opteo compares the before and after values with the live account, which helps detect changes made in the meantime by a colleague or an import. It also identifies broken links, disapproved ads and automatically applied recommendations. The connection has no separate approval step, so enable confirmation in the AI app. There's no general undo function.
* **Bulk edits:** applies many changes in one upload.
* **Live validation:** checks current values before an update.
* **Optimization suggestions:** finds waste and missing keywords.
+ **Specialized in search:** recommendations go beyond simple reporting.
+ **Ten accounts on the entry plan:** practical for freelancers and agencies.
+ **Detects unwanted automation:** identifies recommendations that were applied automatically.
- **Price:** plans start at $129 a month.
- **No undo:** export important settings before a bulk change.
overall: Opteo is worthwhile if you manage several search accounts. It's too expensive for one small Microsoft account.
:::

::: tool markifact
best: Recurring optimization with documented approvals
Markifact offers AI agents and automated workflows for 14 ad platforms. Its Microsoft connection covers Search and Performance Max campaigns, exclusions, shared negative lists and change history.
A workflow can check search terms every week and send a list of proposed negatives to Slack or email. After approval, Markifact applies the accepted changes. This regular process is well suited to accounts that nobody opens every day. It requires some setup, and each operation uses credits. The Pro plan contains 3,000 credits and one user, so agencies should estimate their usage in advance.
* **Weekly workflows:** repeats an audit without a new prompt.
* **Shared negative lists:** applies exclusions to several campaigns.
* **Approval channels:** works in the chat, Slack or email.
+ **Consistent reviews:** scheduled checks reduce forgotten accounts.
+ **Confirmation for write actions:** edits aren't applied automatically.
+ **Unlimited ad accounts:** Google and Microsoft can be managed together.
- **Credit-based usage:** costs are harder to estimate.
- **Higher entry price:** Pro costs $79 a month.
overall: Markifact is useful if you want a fixed review process. For a one-time cleanup, a tool with a free plan is more economical.
:::

::: tool adkit
best: Preparing new campaigns as drafts
AdKit is an ad management platform for nine networks with a web app and an MCP connection. Microsoft Ads support is in beta.
Its main advantage is the draft process. The assistant prepares a campaign, and your team can review it in AdKit before publishing. To create Microsoft campaigns, first enable Advanced Platform Access in the project settings. Images can't be uploaded through the Microsoft connection yet, and very large reports may be rejected. It's therefore better for preparing a manageable search campaign than for analyzing a large account.
* **Campaign drafts:** separates preparation from publishing.
* **Project permissions:** controls what the AI can do in each account.
* **Competitor ad library:** supports research for new messages.
+ **Clear review step:** colleagues can check ads outside the chat.
+ **Unlimited members:** no additional charge for reviewers.
+ **Fixed subscription:** work isn't billed by task.
- **Beta limitations:** image uploads and large reports are affected.
- **Extra configuration:** campaign access has to be enabled manually.
overall: AdKit suits small teams that want a second person to check new campaigns. For keyword maintenance in an established account, choose Opteo or Pipeboard.
:::

::: tool synter
best: Using customer lists in Microsoft campaigns
Synter connects AI assistants to more than 30 ad platforms and CRM systems such as HubSpot. For Microsoft Ads, it supports reports, search campaigns, keywords, negatives and audiences.
The audience sync is the main difference from other low-cost options. You can transfer a customer segment and use it to exclude existing buyers or adjust a campaign for them. Make sure you have permission to use this data for advertising. New campaigns are paused for review. The open source server is free for reading, while the $20 Solo plan adds changes for one user.
* **Audience sync:** sends customer segments to Microsoft Ads.
* **Negative keywords:** adds exclusions based on search terms.
* **CRM data:** compares campaigns with leads and deals.
+ **Affordable write access:** the lowest paid monthly price among the management tools here.
+ **Paused campaign creation:** settings can be verified first.
+ **Broad platform coverage:** useful for multi-channel campaigns.
- **One user on Solo:** teams need a higher plan.
- **More complex product:** many functions aren't relevant to search-only advertisers.
overall: Synter is a good option if customer data plays a role in your search strategy. For import problems, Pipeboard is more suitable.
:::

::: tool mango
best: Including Microsoft in reviews of all ad channels
Punchy Mango connects ChatGPT, Claude and Cursor (now Grok Build) with ten ad platforms. It's aimed at small businesses that manage several channels and don't want to review each platform separately.
For Microsoft, it reports spend, results and cost per result, and it finds disapproved ads, broken links and tracking problems. It can pause ads, adjust budgets and create a paused search campaign for website traffic. Each change needs approval, and a daily spending limit applies per ad account. It can't show search terms, add negative keywords or change bid strategies, so it covers monitoring better than detailed search optimization.
* **Account checks:** looks for rejected ads and broken destination links.
* **Channel overview:** compares Microsoft with Google, Meta and other platforms.
* **Budget protection:** the daily limit can only be raised by the account owner.
+ **One review for several channels:** smaller accounts aren't overlooked.
+ **Approval for each change:** Microsoft bids and budgets stay as they are until you agree.
+ **Free plan:** enough for a weekly review of one Microsoft account.
- **No search term tools:** keyword cleanup requires another product.
- **Traffic campaigns only:** new Microsoft campaigns can't optimize for sales or leads.
- **One login:** there are no separate accounts for teammates.
overall: Punchy Mango is suitable for a small company with ads on several platforms. If Microsoft search is a major channel, use a specialist.
:::

::: tool supermetrics
best: Companies with strict permissions and CRM reporting
Supermetrics is an established marketing data platform with connections to ad networks, CRM systems, dashboards and AI assistants. It supports both Microsoft Ads reporting and campaign management.
Write access is disabled by default and has to be enabled for individual accounts. Administrators can also set budget limits, and new campaigns are created in a paused state. These controls are useful in companies where analysts and campaign managers have different responsibilities. On the reporting side, impression share and CRM data can show whether more budget would reach relevant demand.
* **Impression share:** identifies visibility lost to budget or ranking.
* **CRM connection:** compares ad costs with qualified leads and revenue.
* **Account-level permissions:** keeps analysis and editing separate.
+ **Conservative defaults:** the AI can't edit until an administrator allows it.
+ **Many reporting destinations:** supports existing dashboards and warehouses.
+ **Budget limits:** reduce the effect of an incorrect request.
- **Limited Starter plan:** two data sources and one user.
- **Cost:** difficult to justify for a small Microsoft budget.
overall: Supermetrics is a good choice for larger marketing teams. Small businesses can answer the same basic questions with Windsor.ai or Microsoft's server.
:::

## Which Microsoft Ads connection should you choose?

- **For a free audit:** TrueClicks, or Microsoft's server if you can register an app.
- **For imported Google campaigns:** Pipeboard.
- **For regular campaign management:** PaidSync, or Opteo for several client accounts.
- **For scheduled reviews:** Markifact.
- **For new campaigns with a review process:** AdKit.
- **For several ad channels:** Punchy Mango or Synter.
- **For reporting:** Windsor.ai for small accounts, Coupler.io for combined data and Supermetrics for larger teams.

Begin with the monthly review prompt. If the results match Microsoft Ads and your import settings are clear, enable a small number of approved changes. Advertisers who also sell on Amazon can continue with our [Amazon Ads guide](/blog/how-to-connect-amazon-ads-to-chatgpt-or-claude).

## FAQ

### Is Microsoft's MCP server free?

Yes, Microsoft doesn't charge for the pilot. You need access to a Microsoft Ads account, an app registration and an AI app that supports the connection. An Azure subscription isn't necessary for the registration.

### Can ChatGPT change Microsoft Ads campaigns?

Not through Microsoft's own server, which is read-only. Tools such as Pipeboard, PaidSync, Opteo and Markifact can make changes. Keep confirmation enabled in ChatGPT, even if the tool has its own review step.

### Why did my Microsoft Ads budget change by itself?

A scheduled Google Import is a common cause. Automatically applied recommendations or another user are also possible. The change history shows the date and the source.

### Can I compare Google Ads and Microsoft Ads in one chat?

Yes, if both accounts are connected to the same tool or you add two connectors. Use the same date range, currency and conversion definition. Compare cost per conversion and conversion volume together, because Microsoft usually has fewer searches.

### Are Bing Ads and Microsoft Advertising the same?

Yes. Microsoft renamed Bing Ads in 2019, but the old name is still common. The platform includes ads on Bing and other Microsoft services as well as partner websites.
