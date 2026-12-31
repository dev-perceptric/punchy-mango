---
title: How to get a Facebook ads report in plain words
keyword: facebook ads report with ai
kind: How to
live: 2027-02-07T19:54:00Z
desc: Turn a Meta Ads Manager export into a short report anyone can read, with each metric explained, prompts to copy, and 13 tools compared.
---
A Facebook ads report is often a screenshot of Ads Manager with abbreviations such as CPM, CTR and ROAS. People who work with ads every day can read it. A business owner, a client or a colleague from finance usually can't, so the report gets acknowledged and not understood.

A useful report answers three questions in ordinary language: what was spent, what came back, and whether anyone needs to do something. AI is well suited to this translation. It also tends to present weak results in a positive tone, so it needs clear instructions and a check.

This guide explains the main metrics, shows how to export them from Meta, and provides prompts that turn the table into about ten sentences. The final part compares 13 tools, based on each company's website, documentation and pricing page, read in December 2026.

## What you need before you start

- **Access to the ad account:** permission to view results in Ads Manager is enough.
- **A defined reader:** write down who the report is for and what that person decides. An owner needs different details from a designer.
- **One number from your own records:** bookings, orders or leads for the same period. It shows whether Meta's figures are plausible.
- **An AI assistant:** Claude, ChatGPT or a similar tool. A free plan is enough for one report a month.

## What each Facebook ads metric means

The example is a small venue that advertises birthday parties for $180 each. The figures are made up, and the calculations are correct.

| Metric in Meta | Example | In plain words |
|---|---|---|
| Amount spent | $310 | What the ads cost |
| Reach | 12,400 | About how many different people saw an ad (an estimate) |
| Impressions | 41,000 | How many times the ads were shown |
| Frequency | 3.31 | How often the average person saw them |
| CPM | $7.56 | The cost of showing the ads 1,000 times |
| Link clicks | 490 | Taps that lead to the website |
| CTR | 1.20% | About one tap for every 83 views |
| Landing page views | 372 | How often the page actually opened |
| Purchases | 11 | Bookings that Meta connects to the ads |
| Cost per purchase | $28.18 | Ad cost for each booking |
| ROAS | 6.39 | Revenue for each dollar spent on ads, before other costs |

Most readers need only four of these: amount spent, purchases, cost per purchase and landing page views. Two others are often misread:

- **Clicks (all) and link clicks are different.** Clicks (all) includes likes, taps on the page name and opened photos. Use link clicks in the report.
- **Purchases are attributed by Meta.** They include people who saw or clicked an ad and booked within a set period. Some would have booked anyway. Write "Meta reports 11 bookings" and not "the ads brought 11 bookings".

## Step 1: Export the data from Ads Manager

A table gives an AI more reliable input than a screenshot.

1. Open **Ads Manager** and set the date range. Use complete weeks or a complete month, and leave out today.
2. Choose the level. **Campaigns** is enough for an owner. Use **Ads** if you want to say which image or video worked.
3. Click **Columns** and keep only what the report needs: amount spent, reach, link clicks, landing page views, purchases and cost per purchase.
4. Use **Breakdown** only for a specific question. "By time" splits the results into weeks, and "By delivery" splits them by age, place or platform.
5. Click **Export** and save a CSV or Excel file.
6. Repeat the export for the previous period. A cost of $28 per booking means little without a comparison.

Delete columns that you don't recognize before you upload the file. Otherwise the AI will explain them in the report.

You can skip the export if you connect the ad account to your assistant. Our guide to [running Meta ads with Claude](/blog/how-to-run-meta-ads-with-claude) describes that setup. For one report a month, two files are sufficient.

## Step 2: Turn the export into a short report

Give the AI a reader, a length, an order and a list of words to avoid.

::: prompt Report for a business owner
Here are two exports from Meta Ads Manager: [last month] and [the month before].
Write a report for [the owner of the business], who knows the business well but has never used Ads Manager.

Ten sentences at most, in this order:
1. What we paid and what we got for it, in one sentence.
2. Whether that's better or worse than the month before, in whole numbers.
3. Which ad did the most work. Describe what it shows, don't use its name.
4. What didn't work.
5. What we'll do next month, or "no change".

Rules:
- No abbreviations. Avoid "engagement", "performance", "optimize", "leverage" and "insights".
- Write "Meta reports" in front of the number of sales.
- Use whole dollars.
- If a number is too small to mean something, say so.
- If the month was bad, say that in the first sentence.
:::

A finished report for the example could look like this:

*"In June, we paid $310 for Facebook ads, and Meta reports 11 birthday party bookings from them. That's about $28 for each party, and a party costs $180. In May, it was 9 bookings for $300, so June was slightly better, although two more bookings could be chance. The photo of children on the course led to most of the bookings. The video of the empty course cost $70 and led to none. We'll switch the video off and keep everything else as it is."*

## Step 3: Check the report before you send it

First, compare two figures with the export by hand, for example total spend and cost per purchase. AI assistants can present a wrong calculation convincingly.

Then have the AI read the report from the recipient's point of view.

::: prompt Questions the reader will ask
Read the report below as [the business owner] would. You have little time and want a clear picture.

[paste the report]

1. Which three questions would you ask?
2. Which sentence seems to avoid a problem?
3. Which word would you have to look up?

Then tell me which of these questions the export can answer, answer those, and list what I need to find out elsewhere.
:::

A common question is whether the bookings would have happened without the ads. The export can't answer that, but your own records can help. If you had 17 bookings last June and 25 this June, a fair statement is: "We had 8 more bookings than last June. Meta reports 11 from the ads, so the true number is probably close to that."

Finally, replace phrases that hide a result:

- **"Strong engagement"** usually means likes without sales. State the sales.
- **"Brand awareness"** is often used when no result was measured. Say what is known.
- **"In the learning phase"** means that it's too early to judge. Write that.
- **"Up 100%"** can mean an increase from one to two. Give both numbers.

## Step 4: Send the numbers on a schedule

Meta can deliver the raw table automatically. In **Ads Reporting**, save a report and use the schedule setting under its name to email it. You choose the recipients.

There are two limits. Only people with permission for the ad account can open the report, and each report covers one account. It therefore works best as a reminder for you: receive the table, run the prompt from step 2 and send the ten sentences to your reader.

## Common problems

- **The AI's totals don't match Ads Manager:** the export probably includes a totals row that was counted twice. Delete it, or tell the AI to ignore it.
- **Purchases differ between two reports:** check that both use the same attribution setting and date range. Meta can also add late conversions to past days.
- **Many link clicks but few landing page views:** the page may load slowly, or your pixel may not fire on it.
- **No purchases are shown at all:** the campaign may count another action, such as leads or messages. Choose the matching column.

## 13 tools for clear Facebook ads reports

The tools are grouped by how you get from the numbers to the text.

::: names
:::

## For writing the report from an export

::: tool metaads
best: The original data behind every report
Meta Ads Manager is Meta's free tool for running and measuring ads on Facebook, Instagram, Messenger and Audience Network. Its reporting section contains every metric Meta offers, for campaigns, ad sets and single ads.
For this guide, it supplies the export and serves as the reference when you check an AI's figures. You can save a set of columns and use it again next month, and Ads Reporting can email a saved report. The interface is written for advertisers, so it isn't suitable for readers without experience. Unlike the dashboards further down, it also shows Meta's results alone.
* **Custom columns:** save the metrics that belong in your report.
* **Breakdowns:** split results by time, age, place or platform.
* **Scheduled reports:** send a saved table by email.
+ **Free and complete:** no other tool has more Meta data.
+ **Reliable for checks:** the figures come from the source.
+ **Flexible export:** CSV and Excel work with any AI assistant.
- **Specialist language:** most column names need an explanation.
- **Restricted sharing:** recipients need access to the ad account.
overall: You'll need Ads Manager in every case. Use it to collect and verify the numbers, and send something else to your reader.
:::

::: tool claude
best: Writing a clear summary from two files
Claude is an AI assistant from Anthropic for writing, analysis and work with files. It runs in the browser, on the desktop and on phones, and it can connect to other services.
Upload both exports, paste the prompt from step 2 and ask for a shorter or more critical version if needed. Claude can calculate the changes between two months and describe them in the tone you set. It can also take the reader's role in step 3 within the same conversation. The free plan has usage limits, but a monthly report stays well below them. If you report every week, a connector saves you the export.
* **File analysis:** reads CSV and Excel files and compares periods.
* **Projects:** keep your instructions and earlier reports together.
* **Connectors:** link Claude to an ad account or a reporting tool.
+ **Good control over style:** it follows detailed rules on length and wording.
+ **No extra software:** the export and one prompt are enough.
+ **Free for this purpose:** Pro at $20 a month is only needed for more use.
- **Calculations need checking:** compare at least two figures with the export.
- **Manual work:** without a connector, you upload new files each month.
overall: Claude is the simplest solution for one business with one reader. For a report that updates itself, use Porter Metrics or Data Bloo.
:::

::: tool notebooklm
best: Asking questions about a year of reports
Gemini Notebook, formerly NotebookLM, is Google's research assistant. It answers questions only from the documents you add and shows the source of each answer.
Its strength here is the archive. Put your monthly reports into one notebook and ask when the cost per booking rose, or what was planned after a weak month. The free version accepts up to 50 sources per notebook, so monthly reports for four years fit. It has no connection to Meta, and long tables are harder for it than text. Add the finished reports as well as the exports.
* **Source references:** link each answer to the original document.
* **Audio Overviews:** summarize the documents as a spoken discussion.
* **Slides and reports:** create new formats from the same sources.
+ **Traceable answers:** you can check where a figure comes from.
+ **Useful for reviews:** compares many months in one question.
+ **Free plan is sufficient:** no upgrade is needed for one business.
- **No live data:** every period has to be added by hand.
- **Weaker with tables:** verify figures that come from a CSV.
overall: Gemini Notebook is a good archive for reports you've already written. Use another assistant for the monthly text itself.
:::

::: tool hemingway
best: Finding sentences that are hard to read
Hemingway Editor is a writing tool that highlights long sentences, passive voice and complicated words, and it shows a reading level for the text. The basic editor is free in the browser.
Paste the report after step 3 and rewrite whatever is highlighted. Text from an AI often contains long sentences with several figures, and those are the ones a busy reader skips. The editor evaluates only style. It can't tell whether a number is right or whether an important result is missing. That's why it comes last, after the content has been checked.
* **Color highlights:** mark difficult sentences and unnecessary adverbs.
* **Reading level:** estimates the education needed to understand the text.
* **Editor Plus:** the paid version, which adds AI suggestions.
+ **Immediate feedback:** works without an account.
+ **Keeps your wording:** the free version doesn't rewrite the text.
- **No understanding of ads:** a simple sentence can still be misleading.
- **Limited to style:** it doesn't replace any other step.
overall: Hemingway is a useful final check that takes a minute. It isn't needed if your AI already writes short sentences.
:::

## For asking the ad account directly

::: tool mango
best: A plain summary combined with a check for problems
Punchy Mango is an AI agent for paid ads on Meta and nine other platforms. You use it in ChatGPT, Claude or Cursor (now Grok Build), and it reads up to 90 days of results.
Ask it to explain the last 30 days in five sentences and to list anything that's broken. It reports spend, results, cost per result, return and clicks, and it also finds rejected ads, faulty links and tracking problems. If you want something fixed, it prepares the change and waits for your approval. It doesn't produce a document, a dashboard or a scheduled email. You copy the text from the chat and send it yourself.
* **Results by level:** compares campaigns, ad sets and single ads.
* **Error check:** covers rejections, links and tracking.
* **Prepared fixes:** are applied only after you agree.
+ **Explanation and action together:** a problem in the report can be solved in the same chat.
+ **Free plan:** 15 tasks a month cover a monthly report.
+ **Ten platforms:** the same question works for Google or TikTok.
- **No shareable report:** clients can't open a page or a chart.
- **Limited metrics:** no reach, frequency, or breakdown by age and place.
overall: Punchy Mango suits owners who want to understand and fix their own account. For regular reports to other people, choose Data Bloo or Porter Metrics.
:::

::: tool metamcp
best: Reports without an export or a third company
Meta's ads MCP server is a hosted connection between Meta ads and AI agents. Once it's added to an assistant that supports it, such as Claude, you can ask for results in the chat.
This removes step 1. You can ask for last month's spend and bookings and give the writing rules from step 2 in the same message. The server also reads tracking quality and the activity log, so it can show whether a change in the account explains a change in results. It can edit campaigns too. If you only want reports, block the editing functions in your assistant and in Meta's Business Settings.
* **Reporting tools:** retrieve results for campaigns, ad sets and ads.
* **Activity log:** lists changes made in the account.
* **Signal checks:** show the condition of your tracking data.
+ **Direct connection:** data goes from Meta to your assistant.
+ **More context than a CSV:** settings and history are included.
- **Not available everywhere:** Meta is adding ad accounts gradually.
- **Technical documentation:** the guides address developers.
- **Meta data only:** you can't add Google or your booking system.
overall: Try Meta's server if your account has access and you report regularly. Otherwise, the export gives you the same main figures.
:::

::: tool metaanalyzer
best: More accurate explanations of why results changed
Meta Ads Analyzer is a free, open source project for Claude Code. It adds nine reference guides based on Meta's documentation, so the AI can explain results with knowledge of how Meta delivers ads.
This prevents a common error. If Stories shows a higher cost per sale than the feed, an AI may recommend turning Stories off. Meta often spends there because further sales in the feed would have cost even more. The project calls this the breakdown effect and explains it. You can use it with a CSV or a screenshot. Live data requires your own Meta developer app and a token that has to be renewed about every 60 days.
* **Reference guides:** cover pacing, auctions, the learning phase and bidding.
* **Diagnosis:** looks for creative fatigue and overlapping audiences.
* **Optional live connection:** retrieves data through Meta's API.
+ **Better reasoning:** advice takes Meta's system into account.
+ **Works with exports:** no developer app is needed for files.
- **Claude Code required:** it isn't made for the normal chat.
- **Setup by command line:** unsuitable for most business owners.
overall: This project fits technical users who write reports for others. Everyone else can read its guides and keep the simpler workflow.
:::

::: tool databloo
best: One-page summaries for a reader who asks follow-up questions
Data Bloo is a reporting tool for marketing data with more than 20 sources, including Meta Ads, Google Ads and Google Analytics. It creates AI dashboards, summaries and slide decks and also works inside Claude and ChatGPT.
Its executive summary is close to the goal of this guide: one page in plain English on what changed, why, and what to do next. Reports are shared through a link that shows current figures. The connection is always read-only, so you can let the owner ask questions without risk to the account. After a 14-day trial, one account and one user are free. Up to 10 accounts cost $24.99 a month with yearly billing.
* **Executive summary:** explains the period on a single page.
* **AI dashboards:** add a written explanation to each number.
* **Branding:** applies your logo and colors.
* **Share links:** can be protected with a password.
+ **Closest to a finished report:** text and charts come together.
+ **No risk to campaigns:** it can't change or delete anything.
+ **Low entry cost:** free for a single ad account.
- **Credits for text:** each summary uses 10 of the 150 monthly credits on the smallest paid plan.
- **One user on Free:** the owner and the advertiser can't both have a login.
overall: Data Bloo is the best fit if someone else reads your report every month. It isn't meant for managing ads.
:::

## For dashboards and visual reports

::: tool porter
best: A live page with a few key figures
Porter Metrics brings marketing data from more than 40 sources into Looker Studio, Google Sheets, Claude and ChatGPT. It's used by marketing teams and agencies for recurring reports.
You build the page once, and it stays current. For a non-specialist, limit it to spend, bookings, cost per booking and the best ad, and add your short text above the figures. More charts bring back the original problem. The free plan covers three connected accounts and 30 days of history, which is enough for the current month. A comparison with last year requires a paid account at $15 a month, or $12.50 billed yearly.
* **Templates:** 175 reports and dashboards to start from.
* **Combined sources:** shows ads next to Google Analytics or Shopify.
* **Scheduled emails:** deliver the report every week.
+ **Always available:** the reader doesn't have to ask for an update.
+ **Free for one business:** three accounts are included.
+ **Several formats:** use a dashboard, a sheet or a chat.
- **Charts without explanation:** you still need to add the text.
- **Little history on Free:** 30 days don't allow a monthly comparison.
overall: Porter Metrics is a good choice if your reader wants to look things up. Combine it with the ten-sentence report.
:::

::: tool metricool
best: Showing ads next to regular social media posts
Metricool is a social media management tool for planning posts, answering messages and measuring results. It also includes Facebook, Google and TikTok ads.
It's useful when the same person posts and advertises. A report can show how many people a normal post reached and how a paid ad compared with it, which most owners understand quickly. The free plan covers one brand with 30 days of analytics. Reports can be generated automatically on paid plans, starting at $25 a month for up to five brands. The ad data stays fairly general, so use Ads Manager when a figure needs an explanation.
* **Combined analytics:** paid and unpaid results in one tool.
* **Automatic reports:** create a document from your social data.
* **Content planner:** schedules posts on several networks.
+ **Easy to read:** designed for social media managers and not for analysts.
+ **Several jobs in one:** planning, inbox and reporting.
- **Limited ad detail:** it's less precise than Meta's own reports.
- **Custom templates cost more:** they're part of the Advanced plan from $67.
overall: Metricool suits small businesses where social posts matter as much as ads. For ad reports alone, it offers less than Data Bloo.
:::

::: tool motion
best: Reports for designers and creative teams
Motion analyzes ad creatives from Meta, TikTok, YouTube and LinkedIn. It places images and videos next to their results and groups them by features such as hook, format or message.
People who don't read tables can see at once which ads worked. AI tags each ad automatically, and a one-click analysis writes a summary of what to keep and what to stop. Shared reports use live data, and you can hide sensitive figures from freelancers. Motion is made for teams that test many ads. The Professional plan has no public price, and the free Community plan is still a waitlist.
* **Visual reports:** show the ad and its metrics side by side.
* **AI tagging:** sorts ads by hook, format and angle.
* **Frame analysis:** shows where viewers stop watching a video.
+ **Clear for non-specialists:** results are linked to pictures.
+ **Useful for the next ad:** patterns become visible across many creatives.
+ **No limit on colleagues:** Professional includes any number of seats.
- **No public price:** you have to speak to sales.
- **Too extensive for small accounts:** a few ads don't show a pattern.
overall: Motion is worth a trial if your team produces new ads every week. With three or four ads, screenshots do the same job.
:::

::: tool piktochart
best: A designed summary for a yearly or seasonal review
Piktochart creates infographics, reports, presentations and social graphics from text, documents or templates. It's aimed at people without design experience.
It fits an occasional report that many people will see, such as a season summary for staff or partners. Paste your finished text and four or five figures, let the AI create a layout and correct it by hand. There's no connection to Meta, so each number is entered manually. On the free plan, you can download two PNG files. Pro costs $15 a month, or $10 with yearly billing, and allows unlimited PNG downloads.
* **AI generator:** turns a prompt or document into a visual.
* **Templates:** cover infographics, one-page reports and slides.
* **Brand kit:** stores logos, colors and fonts on the Business plan.
+ **Attractive result:** no design software is required.
+ **Editable layout:** you can correct every element.
- **Manual data entry:** unsuitable for weekly reports.
- **PDF and PowerPoint cost more:** they require Business at $20 a month.
overall: Piktochart is a good addition once or twice a year. For monthly reports, the design work takes longer than the text.
:::

::: tool gomarble
best: Written explanations whenever results change
GoMarble provides AI agents that monitor ad accounts, explain changes and prepare actions. It connects to Meta, Google and other platforms and is used by agencies and in-house teams.
Its agents check performance daily and describe the cause of a change, for example an ad that lost effect while spend stayed the same. Weekly reports can go to Slack or Gmail automatically. The Copilot plan costs $139 a month, reads up to five ad accounts and can't edit campaigns. Making changes requires Operator at $399. For the example account with $310 in monthly spend, that's out of proportion.
* **Root cause analysis:** estimates which campaign caused a decline.
* **Scheduled reports:** arrive weekly with results and next steps.
* **Anomaly alerts:** compare today with recent days.
+ **Reasons are included:** the report explains the figures.
+ **Runs without a request:** monitoring continues on its own.
+ **Suitable for client work:** white-label reports from Operator.
- **High price for small budgets:** the first plan costs more than many accounts can justify.
- **One seat on Copilot:** teams need the larger plan.
overall: GoMarble fits teams that have to explain changes in several accounts every week. A single small business doesn't need it.
:::

## Which reporting method should you choose?

- **One reader, once a month:** export the data and write the report with Claude.
- **A reader who asks many questions:** Data Bloo, because access is read-only.
- **A page that's always current:** Porter Metrics with four figures at most.
- **You also want to fix problems:** Punchy Mango or Meta's own server.
- **Reports for a creative team:** Motion.
- **Several accounts with frequent changes:** GoMarble.

## FAQ

### Can ChatGPT or Claude create a Facebook ads report?

Yes. Both can read an export from Ads Manager and write a summary. With a connector, they can also retrieve the figures directly. Check the totals against Ads Manager before you send the report.

### What should a simple Facebook ads report include?

Include the amount spent, the result, the cost per result, a comparison with the previous period, the best and weakest ad, and the next step. Leave out metrics that the reader can't act on.

### How often should I send a Facebook ads report?

Monthly is enough for most small businesses, since weekly results vary a lot at low budgets. Weekly reports make sense when someone decides on budgets or new ads every week.

### What is a good ROAS for Facebook ads?

It depends on your margin. If you keep 40% of the price after product costs, you break even at a ROAS of 2.5. State this break-even figure in the report, so the reader can interpret the number.

### Why does Meta show more sales than my own system?

Meta also counts people who saw or clicked an ad and then bought through another route. It may count a sale that another platform claims too. Use your own system for the total and Meta's figure to compare ads.
