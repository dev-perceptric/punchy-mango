---
title: How to get a weekly ad report from ChatGPT
keyword: weekly ad report chatgpt
kind: How to
live: 2027-02-06T07:58:00Z
desc: Set up a weekly ad report in ChatGPT with a data plugin, a reusable prompt and a scheduled task, then compare 13 tools that supply the numbers.
---
ChatGPT can turn your advertising data into a short weekly report and run the task on a schedule. It needs access to your ad accounts first, because it can't see your campaign results on its own.

The setup has three parts: a plugin that provides the data, a prompt that defines the report, and a scheduled task. The order is important. If you schedule a vague request before you've checked the numbers, you may receive a report with the wrong dates or metrics every week.

This guide explains each step, contains a complete report prompt and shows how to check the results. The second part compares 13 tools that connect ad data with ChatGPT or send reports themselves. We used the vendors' product and price pages and OpenAI's help articles, as published in December 2026.

## What you need for a weekly ad report

- **A ChatGPT account.** Scheduled tasks are available on free and paid plans with different limits.
- **A plugin for your ad platforms.** ChatGPT used to call these connections apps or connectors.
- **Access to the ad accounts,** ideally with read permission only.
- **A defined conversion,** such as a purchase, new subscription or qualified lead.
- **About 40 minutes** for the first setup and test.

As an example, we use a small subscription business that spends $420 a week on Google and Meta. It gains about 16 new subscribers a week.

## Step 1: Decide who reads the report

A business owner needs different information from a media buyer. Write down the reader and the two or three questions the report must answer. Typical examples are:

- Did we reach our target for cost per new customer?
- What changed compared with the previous weeks?
- Is there anything we need to do?

Leave out metrics that don't help to answer these questions. Clicks and impressions are useful for a specialist but often only distract an owner.

## Step 2: Connect your ad accounts to ChatGPT

1. Open **Plugins** in the ChatGPT sidebar.
2. Search for a tool that supports your ad platforms.
3. Install the plugin, sign in and connect the ad accounts. With some providers, you do this on their website.
4. Open **Settings > Plugins**, select the plugin and set the permission to **Allow read-only tools**.

With this setting, ChatGPT can read data without asking each time but needs your permission for changes. It's important for scheduled reports, since a task that waits for approval doesn't finish. If "Always ask" is selected, the report may stop before it reads the first account.

For Google Ads, our guide to [connecting Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt) explains the connection in more detail.

## Step 3: Create the report in a normal chat

Run the report manually before you schedule it. This lets you correct the structure and metrics. Copy the prompt and replace the parts in brackets:

::: prompt Weekly ad report
Use @[plugin name] to read my [Google Ads and Meta Ads] accounts.

PERIOD
Use the last complete week, Monday to Sunday. Compare it with the week before and with the average of the four weeks before that. State the exact dates.

READER
Write for [the business owner], who doesn't use advertising terms. Maximum 200 words.

STRUCTURE
1. Summary: one sentence that rates the week as good, normal or weak compared with our target of [$30] per [new subscriber].
2. Results: a table with spend, [new subscribers] and cost per [new subscriber] for each platform and in total.
3. Changes: only mention a change if it's larger than 20% and based on at least [10] conversions. Otherwise write "No significant changes".
4. Next steps: a maximum of two actions with the person responsible. "No action needed" is a valid answer.

RULES
- If an account can't be read, say so in the first line and stop. Don't estimate or use old data.
- Use [purchases] as the conversion, not other actions.
- Add a note that Google and Meta may both count the same conversion.
- Don't change anything in the accounts.
:::

Two of these rules are especially important. The instruction to stop when data is missing prevents a report based on assumptions. The minimum number of conversions prevents normal variation from looking like a trend. With 16 subscribers a week, a decline to 13 doesn't have to mean anything.

## Step 4: Compare the numbers with the ad platforms

Open Google Ads and Meta Ads Manager, set the same dates and compare spend and conversions. If the numbers differ, check the following:

- **Period:** "last week" can begin on Sunday or Monday or refer to the last seven days.
- **Time zone:** the ad account may use another time zone.
- **Conversion:** Meta's Results column can show started checkouts instead of purchases.
- **Current day:** partial days shouldn't be included.
- **Delayed conversions:** a purchase on Wednesday may be assigned to an ad click on Sunday.

Suppose ChatGPT reports $57 per purchase on Meta, while Ads Manager shows $41. In one case, four purchases are divided into $228. In the other, the Results column counts six started checkouts for $246 and includes today. Both calculations are correct but measure different things. Add the exact conversion and "complete days only" to the prompt.

Because of delayed conversions, Tuesday is often a better reporting day than Monday.

## Step 5: Schedule the weekly report

When the report has been correct in two manual tests, create a task. You can ask for it in the chat with "Run this report every Tuesday at 8 a.m.", or set it up yourself:

1. Click **Scheduled** in the sidebar of the web version.
2. Select **New task**.
3. Paste the full prompt including the plugin name. Don't refer to "the prompt above".
4. Choose a weekly schedule, the day and the time.
5. Under **Settings > Notifications**, select push notification, email or both.

According to OpenAI's help page, these limits apply:

- **Number of active tasks:** three on Free and Go, five on Plus, ten on Business and 15 on Pro.
- **Start time:** free users select a part of the day. Paid users can set a time, but the task may start a few minutes earlier or later.
- **Usage:** every run counts toward the normal allowance of your plan.
- **Automatic pause:** a task can be paused if you don't view its results for a longer period. Archiving or deleting the chat can also stop it.
- **Project files:** scheduled tasks can't use them. Put your targets directly in the prompt.

### Test whether your plugin works in scheduled tasks

OpenAI states that tasks can use supported apps and names Gmail, Slack and GitHub as examples. It doesn't publish a list of supported advertising plugins. Schedule a test for ten minutes later, close the chat and check the result.

If ChatGPT can't access the account during the test, you have two alternatives. Send the saved prompt manually once a week, or use a reporting tool that sends scheduled reports without ChatGPT.

## Step 6: Record changes and check their effect

A report is more useful if it takes your decisions into account. Keep a short log in the same chat:

::: prompt Change log for the report
Add this entry to our change log with today's date:
[Platform, campaign, change and reason]

In each weekly report, check all entries that are 14 to 21 days old. For each one, show:
- the change
- spend, conversions and cost per conversion in the 14 days before
- the same metrics in the 14 days after
- your assessment: better, worse or not enough data

Use "not enough data" if either period has fewer than [20] conversions. Mention other changes that happened at the same time.
:::

When you create the scheduled task, choose to continue in the same chat if this option is available. Otherwise, add the current log to the prompt.

## Common problems and fixes

- **The report contains only general advice:** the plugin wasn't used. Put its name with the @ symbol in the first line.
- **The task didn't run:** open Scheduled and check whether it's paused or waiting for approval.
- **The dates are wrong:** specify the first and last day of the reporting week and the time zone.
- **The report gets longer:** repeat the word limit and define the exact sections.
- **Too many changes are reported:** raise the threshold from 20% to 30% or increase the minimum number of conversions.
- **An account is missing:** renew the sign-in at the plugin provider and repeat the manual test.

## 13 tools for weekly ad reports with ChatGPT

::: names
:::

| Tool | Best for | Starting price | Reporting method |
|---|---|---|---|
| Windsor.ai | One ad platform at no cost | Free, then $23 a month | ChatGPT plugin |
| HYPD | Market data next to results | Free, then $19.99 a month | ChatGPT connection |
| Supermetrics | Existing reporting teams | $44 a month, billed yearly | ChatGPT, dashboards, sheets |
| Data Bloo | Read-only access | Free, then $24.99 a month, billed yearly | ChatGPT, dashboards, slides |
| InsightfulPipe | Detailed AI permissions | $29.99 a month | ChatGPT connection |
| Punchy Mango | Results and simple account checks | Free, then $29 a month | Chat on request |
| PaidSync | Reports plus corrections | Free, then $25 a month | ChatGPT and own app |
| Adspirer | Reports plus new campaigns | Free, then $49 a month | ChatGPT plugin |
| Swydo | Scheduled client reports | $62 a month, billed yearly | Email, PDF, dashboard |
| Porter Metrics | Free dashboard for several platforms | Free, then $15 per account | Dashboard and chat |
| Two Minute Reports | Google Sheets | $97 a month | Sheets and dashboard |
| Coupler.io | Ads combined with sales data | Free, then $32 a month | Sheets, dashboards, chat |
| Adzooma | Finished reports without prompts | Free, weekly from $69 a month | Automatic report |

## Tools that supply data to ChatGPT

::: tool windsor
best: A free report for one ad platform
Windsor.ai connects more than 350 marketing and business data sources with ChatGPT, Claude and reporting tools. It was originally built for data analysis and can now also change campaigns on several ad platforms.
For this guide, it's a simple data source for the report prompt. After a 30-day trial, the free plan retains one source and one account, which is sufficient for a business that only uses Google or Meta. The example business needs two platforms and therefore Basic for $23 a month, or $19 billed yearly. Windsor.ai supplies the figures but few recommendations, so the prompt has to define targets and thresholds.
* **ChatGPT plugin:** reads connected sources in a chat.
* **Combined sources:** adds store, analytics or CRM data.
* **Scheduled synchronization:** updates dashboards and sheets.
+ **Permanent free plan:** practical for one weekly report.
+ **Many data sources:** the report can grow later.
+ **Inexpensive first paid plan:** includes three sources.
- **Limited guidance:** you need to interpret the figures.
- **Separate account setup:** sources are connected on its website.
overall: Windsor.ai is the best starting point if you know which numbers you need. For automatic recommendations, compare PaidSync.
:::

::: tool hypd
best: Explaining results with keyword and competitor data
HYPD connects ad accounts and marketing data with ChatGPT and Claude. It supports Google, Meta, Microsoft and LinkedIn Ads as well as Analytics and Search Console. The service is hosted in the EU and also serves agencies.
Accounts are read-only until the owner permits changes, which suits a recurring report. In addition to your own results, HYPD can provide search trends, keywords and competitor ads. This can help to explain why costs increased in a particular week. The free plan covers one account with limited use, while Starter includes three accounts for $19.99 a month. Check that all of your platforms are supported before you connect them.
* **Market information:** adds search and competitor data.
* **Client profiles:** save goals and context for each account.
* **Approval log:** documents permitted changes.
+ **Secure default setting:** new accounts start with read access.
+ **More context for changes:** goes beyond platform metrics.
+ **Suitable for several accounts:** plans extend to agencies.
- **One account for free:** two platforms require a paid plan.
- **Daily usage limits:** detailed research consumes the allowance faster.
overall: HYPD is a good choice if the report should also consider the market. For a simple list of spend and sales, Windsor.ai is enough.
:::

::: tool supermetrics
best: Companies that already use the same data in dashboards
Supermetrics transfers marketing data to spreadsheets, dashboards, data warehouses and AI assistants. Many companies use it for central reporting. Supermetrics Studio also creates dashboards from a description and can make selected campaign changes.
The advantage for a ChatGPT report is consistency. If the company has already defined revenue, new customers and conversions in Supermetrics, the chat can work with the same data. Starter costs from $44 a month with yearly billing and includes two sources and one user. Growth, with seven sources and two users, costs from $177. Keep the ChatGPT permission on read-only, since the connection can do more than report.
* **Data transformation:** standardizes names, currencies and metrics.
* **Many destinations:** supplies ChatGPT, sheets and dashboards.
* **Studio:** builds reports from a prompt.
+ **Consistent definitions:** reduces differences between departments.
+ **Established data connections:** covers major marketing platforms.
+ **Trial without a card:** 14 days for a comparison.
- **Small first plan:** only one user is included.
- **Price increases with sources:** expensive for a single weekly report.
overall: Supermetrics makes sense if your company already uses it or needs a shared data source. A small business will find cheaper alternatives.
:::

::: tool databloo
best: Reporting without permission to change campaigns
Data Bloo provides marketing connectors and templates for reports. It works with Claude and ChatGPT and can prepare dashboards, summaries and presentations. The connection only reads data.
This makes it suitable for a scheduled task or for team members who shouldn't edit campaigns. You can use the weekly prompt in ChatGPT and present the same data in a dashboard. You can use one account with one user free of charge. A plan for up to ten accounts costs $24.99 a month with yearly billing and can be tried for 14 days. For recommendations or repairs, you need to work directly in the ad platform.
* **Read-only connector:** no campaign can be changed.
* **AI presentations:** turn results into slides.
* **Report templates:** prepare common marketing dashboards.
+ **Low operational risk:** suitable for wider access.
+ **All connectors included:** paid plans don't separate sources.
+ **Clear account-based price:** easy to calculate.
- **Small free plan:** covers only one platform account.
- **No corrections:** the to-do list must be completed elsewhere.
overall: Data Bloo is suitable if access must remain strictly limited to reports. Choose PaidSync or Adspirer if you also want to implement recommendations.
:::

::: tool insightfulpipe
best: Setting permissions for every account and action
With InsightfulPipe, ChatGPT, Claude or Gemini can work with your marketing accounts. You decide which AI functions are available for each account and team member. It supports advertising, store, email and analytics platforms.
For the weekly report, you can switch off every write action. If the same connection is later used for optimization, individual actions can be enabled again. This is more precise than an instruction in the prompt. Starter costs $29.99 a month for one user and eight accounts, or $239.88 a year. The configuration takes longer than a simple reporting plugin because you have to review a larger list of actions.
* **Action permissions:** control what the AI can execute.
* **Account groups:** separate brands and team members.
* **Research functions:** add competitor and market information.
+ **Strong access control:** useful for sensitive accounts.
+ **Eight accounts on the first plan:** sufficient for many businesses.
+ **Same functions on every plan:** differences are mainly in limits.
- **No permanent free plan:** only a trial is available.
- **More configuration:** permissions need to be checked carefully.
overall: InsightfulPipe suits businesses that want detailed technical control over AI access. If you never need write access, Data Bloo is simpler.
:::

## Tools for reports and campaign changes

::: tool mango
best: Combining weekly results with a basic account check
Punchy Mango supports ten ad platforms, including Google, Meta, TikTok and LinkedIn. It works in ChatGPT, Claude and Cursor (now Grok Build), reports campaign results and can prepare corrections for your approval.
The chat shows spend, results and cost per result for periods of up to 90 days. You can also ask for rejected ads, faulty links or tracking problems. Data by age, location or keyword isn't available, and there's no email report or dashboard. To add the connection by link in ChatGPT, you need a Business, Enterprise or Edu plan. The free version covers one ad account and disconnects it after 14 days without use. The example business would need Plus for $29 a month.
* **Results across platforms:** uses the same basic metrics.
* **Problem check:** looks for technical and delivery errors.
* **Approved changes:** can pause ads or adjust budgets.
+ **Results and errors in one request:** useful for small teams.
+ **Unlimited tasks on Plus:** weekly questions don't use credits.
+ **Plain language:** no reporting interface has to be learned.
- **Limited report detail:** audience and keyword analysis is missing.
- **No own scheduler:** recurring delivery depends on the chat platform.
overall: Punchy Mango suits owners who want a short overview and a check for problems. For detailed or client-ready reports, choose Swydo.
:::

::: tool paidsync
best: Turning a report into prioritized corrections
PaidSync analyzes advertising accounts and ranks problems by their estimated effect on spend. It covers 14 ad platforms and works in its own app as well as in ChatGPT and Claude. The target group includes business owners, marketers and agencies.
After the report, you can review a suggestion and approve it in the same chat. PaidSync later compares results before and after the change, similar to Step 6. The free plan has 30 tasks a month and one brand. Reports for two platforms can use a large part of it, depending on the number of questions. Plus offers 150 tasks for $25 a month. Restrict the scheduled task to reading and make corrections in a separate chat.
* **Prioritized findings:** sorts problems by possible savings.
* **Approval cards:** show changes before they're made.
* **Result checks:** compare periods before and after an edit.
+ **Report and correction connected:** no manual transfer is required.
+ **Many platforms on every plan:** free users can also compare them.
+ **Low-cost Plus plan:** suited to one small brand.
- **Task limits:** complex reports can require several tasks.
- **Estimated savings:** treat them as an indication and not as a guarantee.
overall: PaidSync is a good choice for small businesses that want specific next steps. If you only need figures, Windsor.ai offers a simpler model.
:::

::: tool adspirer
best: Using the weekly report to plan the next campaign
Adspirer manages campaigns on Google, Meta, LinkedIn, TikTok, Amazon and ChatGPT Ads. You use it in assistants such as ChatGPT and Claude, and it can create, monitor and improve campaigns after approval.
A practical process is to run the report first and then ask for a draft of the agreed next steps. The connection covers more campaign creation functions than a pure data tool. Free users have 15 tasks a month. A report for two platforms every week uses at least eight, so little remains for other work. Plus includes 150 tasks for $49 a month, or $40 billed yearly. In the ChatGPT directory, select "Adspirer Advertising Agents".
* **Performance reports:** collect results from connected platforms.
* **Campaign creation:** develops keywords, ads and budgets.
* **Budget pacing:** checks spend during the month.
+ **Broad follow-up functions:** can implement new campaign ideas.
+ **Free test:** no credit card is needed.
+ **Approval for important changes:** campaigns don't start unexpectedly.
- **Small free allowance:** not enough for frequent analysis.
- **More than a reporting tool:** the functions exceed the needs of passive readers.
overall: Adspirer is worthwhile if reports regularly lead to new campaigns. For a weekly summary alone, the task-based price is less attractive.
:::

## Tools that send or display reports without ChatGPT

::: tool swydo
best: Reliable weekly reports for clients
Swydo is reporting and monitoring software for agencies. It combines data from more than 40 marketing sources in branded reports and dashboards. It can also make the data available in ChatGPT and Claude.
Reports are sent on a defined schedule as a dashboard or PDF. This avoids the question of whether a ChatGPT task supports your plugin. You can add your own summary before the client receives the report. Scheduled reporting is part of Pro, which costs from $62 a month with yearly billing for ten data sources. Connect starts at $26 but is intended only for AI access and doesn't include the reporting functions.
* **Report scheduling:** sends finished documents automatically.
* **Templates and branding:** adapt the report to your agency.
* **Goals and monitoring:** show deviations from targets.
+ **Independent of ChatGPT:** designed for recurring delivery.
+ **Professional presentation:** suitable for clients and management.
+ **Several sources in one document:** ads, analytics and social data.
- **High price for a small internal report:** many functions remain unused.
- **Two different plans:** Connect and Pro shouldn't be confused.
overall: Swydo is the best choice in this list for agencies with fixed reporting dates. A business owner with two ad accounts can start with ChatGPT or Porter.
:::

::: tool porter
best: A free dashboard with several ad platforms
Porter Metrics creates marketing reports in dashboards, Google Sheets and AI chats. It connects more than 40 sources and offers templates for common ad platforms. The product is useful for businesses that want to check results at any time.
The free plan includes three connected accounts, enough for Google Ads, Meta Ads and Analytics. It only stores 30 days of history, however. The prompt in Step 3 needs up to 42 days, so reduce the comparison to the previous two or three weeks. Paid use costs $15 per account a month, or $12.50 billed yearly, and removes the history limit.
* **Dashboard templates:** present the most important marketing data.
* **AI connection:** answers questions about the same accounts.
* **Data blending:** combines several sources in one table.
+ **Several platforms free of charge:** suitable for a small business.
+ **Permanent overview:** readers don't have to wait for a report.
+ **Simple price per account:** easy to expand.
- **Short free history:** longer comparisons need a paid account.
- **Costs per connection:** many accounts increase the total.
overall: Porter Metrics is a good alternative to a written weekly message. If your readers prefer a fixed document by email, compare Swydo.
:::

::: tool twominutereports
best: Teams that already report in Google Sheets
Two Minute Reports imports marketing data into Google Sheets and dashboards. It includes templates, automatic updates and an AI assistant and can also be connected with ChatGPT. Agencies are the main target group.
You can keep an existing weekly spreadsheet and only automate the data import. Your own formulas, targets and comments remain visible, which makes unusual results easier to explain. ChatGPT is optional for the written summary. The entry plan costs $97 a month, or $81 billed yearly, and includes up to three accounts for each connector. All users are included, but there's no free plan after the 14-day trial.
* **Scheduled updates:** refresh sheets without manual exports.
* **AI dashboards:** create a visual report from a description.
* **Report delivery:** sends results to selected recipients.
+ **Flexible calculations:** Google Sheets supports your own formulas.
+ **Unlimited users:** useful for larger teams.
+ **Existing reports can remain:** no new format is necessary.
- **High entry price:** not economical for one short report.
- **Requires spreadsheet maintenance:** formulas and structure remain your task.
overall: Two Minute Reports suits agencies with established Google Sheets reports. If you're starting from zero, a ChatGPT summary or Porter dashboard is quicker.
:::

::: tool coupler
best: Comparing ad spend with actual sales
Coupler.io connects more than 400 business applications with spreadsheets, dashboards, databases and AI assistants. Marketing data can be combined with orders, CRM contacts or invoices.
For the weekly report, this allows you to compare the conversions reported by Google and Meta with sales in your store. That addresses the double counting described in Step 3. The free plan covers one account and must be refreshed manually. Starter costs $32 a month and includes three accounts and one user. The first setup takes longer because you have to define how sales and advertising data are related.
* **Data blending:** connects campaigns with business results.
* **Automatic refresh:** keeps reports current on paid plans.
* **AI access:** lets ChatGPT analyze prepared datasets.
+ **Large choice of sources:** includes finance and sales software.
+ **Better control of ad data:** compares it with completed orders.
+ **Flexible output:** works with different reporting tools.
- **No automatic refresh for free:** the weekly process remains manual.
- **Careful preparation needed:** wrong links between data distort the result.
overall: Coupler.io is useful if reported conversions and actual sales often differ. For ad platform data alone, a simpler connector is sufficient.
:::

::: tool adzooma
best: Receiving a standard report without a prompt
Adzooma monitors Google, Microsoft and Facebook campaigns. It evaluates accounts, suggests improvements and creates performance reports. The product is aimed at small businesses and agencies that prefer a finished structure.
You connect the ad accounts and receive the report without defining sections or schedules in ChatGPT. The free plan allows unlimited ad accounts but only provides monthly reports and three alerts. Weekly reports begin with Silver for $69 a month, and Gold adds daily reports for $179. You have less influence on wording, thresholds and context than with the prompt in this guide.
* **Performance reports:** are generated automatically.
* **Opportunity list:** suggests possible account improvements.
* **PPC alerts:** report selected changes in performance.
+ **Very little preparation:** suitable for beginners.
+ **Many accounts for free:** useful for a monthly overview.
+ **Warnings between reports:** important changes are noticed sooner.
- **Expensive weekly plan:** monthly reporting is the only free frequency.
- **Limited individualization:** the report follows a standard format.
overall: Adzooma is practical if you want a finished overview and can accept a monthly schedule. For an individual weekly report, ChatGPT offers more control.
:::

## Which tool should you choose?

- **One ad account and no budget:** Windsor.ai.
- **Google and Meta at no cost:** PaidSync in ChatGPT, or Porter Metrics as a dashboard.
- **Strict read-only access:** Data Bloo. Choose InsightfulPipe if some actions may be needed later.
- **Reports with market data:** HYPD.
- **Client reports on a fixed date:** Swydo.
- **An existing Google Sheets process:** Two Minute Reports.
- **Ads and sales in one report:** Coupler.io.
- **Campaign changes after the report:** Adspirer or PaidSync.
- **Basic results and error checks:** Punchy Mango.

Start with the manual prompt and your most important platform. Add a second source only when the first report is correct.

## FAQ

### Can ChatGPT send me a weekly Google Ads report?

Yes, if a plugin gives it access to Google Ads and works in scheduled tasks. Test the plugin with a one-time task first. You can receive the result as a push notification or email.

### Do you need ChatGPT Plus for scheduled reports?

No. According to OpenAI, Free and Go users can have three active tasks. Plus increases the number to five and lets you choose an exact time. Some third-party plugins may require a paid ChatGPT plan.

### Which metrics belong in a weekly ad report?

For most small businesses, spend, conversions and cost per conversion are enough, compared with a target and previous weeks. Add revenue or return on ad spend for online stores. Other metrics should explain a relevant change.

### Can ChatGPT read a CSV file for the report?

Yes. You can export the data from the ad platform and upload it to a chat. This works without a plugin, but you need to export a new file every week, and a scheduled task can't do that for you.

### Is it safe to connect an ad account to ChatGPT?

Limit the connection to read access, use a reputable provider and only connect the accounts needed. Review who can use the ChatGPT account, and remove permissions that are no longer required. Company data may also be subject to internal privacy rules.
