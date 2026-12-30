---
title: 12 best Claude prompts for media buyers in 2027
keyword: claude prompts for media buyers
kind: Best tools
live: 2027-03-10T23:41:00Z
desc: Use 12 Claude prompts for budget pacing, launch checks, creative analysis, attribution and client communication, plus 12 tools that supply data or act on it.
---
Claude is useful for media buyers when a task needs careful comparison. It can check a media plan against campaign settings, calculate budget pacing, group creative results and prepare information for a client call.

General prompts such as "optimize my campaigns" don't give it enough context. Claude needs a target, reporting period, trusted data source and clear limits on what it may change.

This guide contains 12 prompts for people who already manage ad accounts. Each one has a specific output and a control step. You'll also find 12 tools that connect data, manage campaigns or help with creative and client work. Their functions and prices were compared on the providers' websites in December 2026.

## How to set up Claude for media buying

### Create one project per client

A Claude project stores instructions and files for related conversations. Create one for each client so that targets, naming rules and previous decisions don't get mixed. The free plan supports up to five projects.

Projects organize information, but they don't automatically restrict account access. Check which advertising connections are active and limit permissions with the connected tool.

### Save recurring prompts as skills

A skill contains instructions that Claude can use for a certain task. Budget pacing and launch checks are suitable because the process stays the same. Skills are available on every plan when code execution is active in the settings.

### Schedule read-only tasks

Paid Claude plans support recurring tasks. Use them for reports or anomaly checks. Don't allow a scheduled task to change budgets without a person reviewing the result.

### Give Claude reliable data

You can upload a CSV, connect a reporting tool or use an advertising MCP server. For every analysis, include the time zone, currency, attribution setting and refresh time. If current-day data is incomplete, exclude it.

## 12 best Claude prompts for media buyers

### 1. Create a client brief

Save this information in the project before you use the other prompts.

::: prompt Prompt 1: Client and account brief
Client: [name]
Accounts: [platform, account name and ID]
Definition of a result: [purchase, qualified lead or other event]
Primary data source: [store, CRM or spreadsheet]
Target: [CPA or ROAS], measured over [period] in [source]
Monthly budget: [amount by platform]
Approval: [person responsible]
Restrictions: [campaigns, brand terms or active tests that must not change]
Communication style: [preferences]
Previous problems and decisions: [summary]

Rules: Use only the listed accounts. State the source, time zone and date range for every number. Show conflicting data separately. Ask if information is missing. Don't change an account until I approve the exact action.
:::

**What to check:** update targets and restrictions whenever they change. Previous problems are important because they prevent Claude from suggesting an action that was already unsuccessful.

### 2. Find urgent account problems

::: prompt Prompt 2: Daily account check
Review all accounts in this project. Compare yesterday and the last 3 complete days with the previous 14 days.
Report only issues that need action today: stopped delivery, rejected ads, spending more than [30]% from plan, missing conversions or broken links.
Return no more than five items, ordered by financial impact.
For each, state the account, problem, start date, amount affected and next check.
If there are no urgent issues, write "No action needed".
Don't make changes.
:::

**What to check:** compare the thresholds with normal daily variation. If Claude reports minor changes every morning, increase the percentage or minimum spend.

### 3. Calculate budget pacing

::: prompt Prompt 3: Monthly budget pacing
Today is [date and time zone]. Use complete days until yesterday.
For each platform, show monthly budget, spend to date, remaining budget and remaining days.
Calculate projected month-end spend from the last 7-day average and the daily spend needed to reach the budget.
Mark projected results that are more than 5% above or below budget.
Write out the formula for one row and list assumptions.
Don't recommend budget moves in this step.
:::

**What to check:** confirm the number of remaining days. Including an incomplete current day is a common reason for incorrect pacing.

### 4. Compare the media plan with campaign settings

::: prompt Prompt 4: Campaign launch check
Compare the attached media plan with these campaigns: [names].
Check the name, objective, countries, age range, budget, budget type, dates, time zone, conversion event, placements, destination URL, tracking parameters and status.
Create a table with setting, planned value, current value and required correction.
Show only differences.
Add a separate list of settings you couldn't access.
Don't assume that missing data is correct.
:::

**What to check:** inspect country, budget type, conversion event and final URL yourself before you activate the campaign.

### 5. Test the reason for a change

::: prompt Prompt 5: Review a proposed change
I plan to [change] in [campaign] because [reason].
Use the account data to present the strongest evidence for and against this decision.
State which assumption is most important, what could cause a wrong conclusion and the least expensive way to test it.
Consider conversion delay, sample size, budget changes and recent edits.
Give one recommendation: proceed, wait or test first. If the plan is reasonable, don't create additional objections.
:::

**What to check:** ask for the evidence behind every objection. Claude can also follow your opinion too easily, so don't include your preferred answer in the question.

### 6. Analyze creative patterns

::: prompt Prompt 6: Creative performance analysis
Analyze these ads from the last [60] days with spend, results, cost per result, text and creative description: [data].
Exclude ads with less than [amount] in spend.
Tag each ad by hook, person, promise, proof, format and duration.
Compare results by tag and show the number of ads, spend and results behind each finding.
Repeat the analysis without the ad that has the highest spend.
Call a finding a hypothesis if the sample is small.
Recommend two creative tests based on the evidence.
:::

**What to check:** make sure that one high-spend ad doesn't determine the entire result. Tags also need a consistent definition.

### 7. Write a creator brief

::: prompt Prompt 7: Creator video brief
Create a one-page brief from this creative finding: [paste].
Product facts: [list]
Approved claims: [list]
Prohibited claims: [list]
Include the target viewer, situation, first three seconds, main statement, product demonstration, duration, format and required files.
Give two opening examples and identify them as examples, not mandatory text.
Use direct language and leave room for the creator's delivery.
:::

**What to check:** compare each claim with approved information. Confirm usage rights, disclosure and delivery dates in the creator agreement.

### 8. Reconcile platform and business results

::: prompt Prompt 8: Attribution comparison
For [period], compare daily results reported by each ad platform with actual results from [store or CRM].
State the attribution window, time zone and conversion definition for every source.
Show the combined platform total, actual total and difference by day and week.
Identify days when the difference changed significantly.
Explain which source is suitable for campaign optimization, budget planning and client reporting.
Don't average conflicting numbers or assume that all differences are duplicate conversions.
:::

**What to check:** align time zones and exclude canceled or refunded orders consistently. Platform totals can include the same sale more than once.

### 9. Correct campaign names

::: prompt Prompt 9: Naming audit
Apply this naming convention: [rule].
Here are the current campaign, ad set and ad names: [paste].
Create a table with current name, suggested name, missing information and confidence.
Use [?] when a country, audience, date or other element can't be verified.
List reports, filters and automated rules that may depend on the existing names.
Don't rename anything.
:::

**What to check:** test important reports and rules before you apply the changes. Rename a small group first.

### 10. Explain a problem to a client

::: prompt Prompt 10: Client problem update
Write a short update to [client] about this issue: [facts, time and financial effect].
State what happened, the known cause, action already taken, open questions and time of the next update.
Use a professional and direct tone. Separate confirmed facts from assumptions.
If we caused the problem, say so clearly.
Then list three likely client questions with short factual answers.
:::

**What to check:** verify every date and amount before you send the message. For a serious financial error, call the client first and use the text as a summary.

### 11. Prepare for a client call

::: prompt Prompt 11: Client call summary
Prepare a one-page summary for a call with [client] about [topic].
Use the project files and account data to list:
- the three most relevant results with sources
- actions promised in the previous call and their status
- one positive development and its evidence
- one risk
- one decision the client needs to make
State which previous notes or promises you couldn't find.
:::

**What to check:** compare promised actions with your own meeting notes. An incomplete project can't provide a complete history.

### 12. Record what the team learned

::: prompt Prompt 12: Monthly learning review
Review this month's changes, tests and results.
Write up to five findings that weren't in the client brief at the beginning of the month.
For each, show the evidence, confidence level and effect on the next decision.
Remove findings that are based only on expected seasonal changes or too little data.
Suggest an update for "Previous problems and decisions" in the client brief and show the old and new text.
:::

**What to check:** approve the wording before you add it to the brief. An uncertain finding can otherwise become a permanent rule.

## 12 best tools to use with Claude

::: names
:::

## Tools for analysis and data

::: tool claude
best: Storing client context and running all 12 prompts
Claude is an AI assistant for text, documents, images, data and connected applications. Projects, skills and connectors make it suitable for repeated media buying tasks.
Create the client brief as project instructions and upload the current media plan. Use a separate conversation for each task to keep the result easy to review. Free includes usage limits every five hours and every week. Pro costs $20 a month and is more practical for daily work across several accounts. Claude can calculate with uploaded data, but you should ask it to show formulas and missing rows.
* **Projects:** store files and instructions by client.
* **Skills:** repeat a defined process.
* **Connectors:** retrieve data or work in external tools.
+ **Strong document comparison:** suitable for plans, policies and settings.
+ **Flexible inputs:** you can begin with a CSV file.
- **Usage limits:** large files and long conversations use them faster.
- **Answers need verification:** a plausible explanation may still be wrong.
overall: Claude is the central tool for this process. Add data connections only when manual uploads take too much time.
:::

::: tool supermetrics
best: Detailed historical data from advertising platforms
Supermetrics collects marketing data for spreadsheets, dashboards, warehouses and AI chats. It connects advertising, analytics and other marketing sources to Claude.
Use it for creative analysis or attribution reviews that cover a complete quarter. You can request specific dimensions and periods instead of exporting several files. Supermetrics also offers actions in supported ad platforms, so separate analysis permission from campaign changes. Starter costs from $44 a month with yearly billing and includes two sources, two accounts per source and one user. Growth starts at $177 a month and is more suitable for several clients.
* **Marketing connectors:** retrieve campaign and analytics data.
* **Historical reporting:** supports longer comparisons.
* **Claude connection:** answers questions from connected sources.
+ **Works with existing reports:** the same data can also go to Sheets or a dashboard.
+ **Broad source selection:** helpful for cross-channel accounts.
- **Starter is limited:** two sources aren't enough for many media buyers.
- **Costs increase with scope:** users, sources and accounts affect the price.
overall: Supermetrics is a good choice for agencies that need detailed marketing data. If ad and order data must be combined, compare it with Coupler.io.
:::

::: tool coupler
best: Combining advertising, store and CRM results
Coupler.io transfers and combines data from more than 400 applications. It supports ad platforms, stores, CRM and finance systems and can provide the prepared data to Claude.
For prompt 8, create a dataset with ad spend, platform conversions and actual orders. Define the time zone and refund rules before you schedule it. Claude then works with the same prepared numbers each week. The $32 Starter plan has one user and three connected accounts. Active costs $132 and raises the limit to 15 accounts and unlimited users. Check whether an additional account is more economical than moving to the next plan.
* **Data blending:** joins ad costs, orders and deals.
* **Scheduled refresh:** updates data without a manual export.
* **AI integration:** makes the dataset available to Claude.
+ **Connects revenue with spend:** useful for client reporting.
+ **Consistent calculations:** formulas remain part of the data process.
- **Preparation required:** incorrect joins produce incorrect results.
- **Limited Starter plan:** one client may already use three accounts.
overall: Coupler.io is the strongest option here for comparing platform and business data. For a single ad platform, a CSV is sufficient.
:::

## Tools for campaign management

::: tool markifact
best: Agencies that need separate access and approvals
Markifact connects marketing platforms with AI assistants and workflows. It supports reports, campaign creation, changes and approvals across more than 50 integrations.
Create separate connections for clients and limit each one to the required accounts. You can use read access for prompts 2 to 6 and add write functions only where necessary. Approvals can arrive in the chat or Slack, which is practical when another person is responsible. Pro costs $79 a month with 3,000 credits and one seat. Team costs $249 with ten seats, so compare expected reports and changes before you choose.
* **Account restrictions:** define what a connection can access.
* **Approval workflows:** request confirmation before an action.
* **Execution log:** records completed steps.
+ **Clear client separation:** more reliable than an instruction in a prompt.
+ **Many marketing functions:** covers ads, analytics and tagging.
- **Credit-based usage:** detailed analysis consumes several actions.
- **One user on Pro:** collaborative approval may require Team.
overall: Markifact suits agencies with several clients and defined responsibilities. Individual buyers may prefer a simpler connection.
:::

::: tool adkit
best: Preparing campaign changes as drafts
AdKit connects Claude and other AI assistants to nine advertising platforms. It focuses on creating and managing ads with controls for each project and account.
Choose "Draft only" when Claude should prepare a campaign but not publish it. Then compare the draft with your media plan through prompt 4 and release it in AdKit. This creates two separate review steps. New projects can allow publishing, so check the setting before the first task. Single Project costs $49 a month with monthly billing or $29 with yearly billing. Multiple Projects is more suitable for agencies.
* **Draft mode:** requires a person to publish the result.
* **Access by account:** supports read-only, draft or full permissions.
* **Bulk creation:** prepares several ads from media files.
+ **Technical publishing control:** doesn't depend only on Claude's instruction.
+ **Several ad platforms:** useful for multi-channel launches.
- **Default access needs review:** draft-only mode has to be selected.
- **No permanent free plan:** a seven-day trial is available.
overall: AdKit suits buyers who use AI to create campaigns but want to publish them personally. For reports only, a data tool is sufficient.
:::

::: tool tiktokmcp
best: Detailed TikTok account management in Claude
TikTok's official MCP server connects TikTok for Business with Claude. It provides functions for campaigns, reports, audiences, creative and commerce features.
Use it when TikTok is a major part of the account and a general advertising tool doesn't expose the necessary settings. Start with analysis prompts and leave Claude's approval request active for every write function. Give the exact account ID, since media buyers often have access to several advertisers. For new sales, lead or app campaigns from 2027, include the Smart+ requirement in the instruction. Search campaigns are an exception.
* **Campaign tools:** create, update and analyze TikTok ads.
* **Creative functions:** work with videos and ad variations.
* **Commerce data:** supports accounts that sell through TikTok.
+ **Official integration:** uses TikTok's own functions.
+ **Detailed platform coverage:** useful for specialists.
- **Powerful write access:** check every proposed change.
- **TikTok only:** cross-channel pacing needs other data.
overall: TikTok's MCP server is the best choice for TikTok specialists. Generalists with small accounts should consider a multi-platform tool.
:::

::: tool birch
best: Turning repeated decisions into automated rules
Birch is an automation platform for Meta, TikTok, Snapchat and other paid social channels. It provides campaign launching, reports and rules based on performance conditions.
If prompt 2 finds the same issue every week, define a rule. For example, pause an ad after it spends twice the target cost without a sale, and set a minimum time to account for delayed conversions. Rules can run every 15 minutes and don't require Claude to be active. Automated rules start with Pro at $99 a month for up to $10,000 in ad spend. Essential doesn't include them.
* **Rule builder:** combines metrics, conditions and actions.
* **Bulk launching:** creates ads across several accounts.
* **Rule history:** documents when an action ran.
+ **Consistent execution:** the same threshold applies every time.
+ **Continuous operation:** reacts outside office hours.
- **Rules need maintenance:** a changed target can make an old rule harmful.
- **Price depends on spend:** larger accounts cost more.
overall: Use Birch for repeated decisions with clear conditions. Keep Claude for tasks that require interpretation or comparison.
:::

::: tool mango
best: Managing small client accounts across several platforms
Punchy Mango gives Claude access to advertising accounts on ten platforms, including Meta, Google, TikTok and LinkedIn. It also provides creative generation and checks for rejected ads, broken links, tracking and wasted spend.
Use it for the daily account check, simple launch reviews and changes that need approval. Campaigns are created paused, and a daily limit applies to each ad account. Agency costs $199 a month for 25 ad accounts. The tool isn't suitable for every media buying task. It doesn't manage bid strategies, search terms, customer lists or formal A/B tests, and results go back no more than 90 days.
* **Cross-platform results:** compare spend, results and cost.
* **Account diagnosis:** finds technical and performance issues.
* **Approved actions:** update campaigns, budgets and supported ad elements.
+ **One connection for small accounts:** avoids several separate management tools.
+ **Built-in spending control:** the agent can't increase the daily limit.
- **Limited advanced controls:** complex accounts need the native platforms.
- **No team logins:** colleagues can't have individual roles.
overall: Punchy Mango suits freelancers with several straightforward accounts. For enterprise clients or detailed search campaigns, choose more specialized software.
:::

## Tools for creative work

::: tool motion
best: Comparing Claude's creative analysis with visual reports
Motion analyzes creative from Meta, TikTok, YouTube and LinkedIn. It shows ads with their metrics and organizes them by message, format, hook and other tags.
Use its groups as a second view for prompt 6. If Claude and Motion identify the same pattern, review the actual ads before you prepare the next brief. If they disagree, compare spend filters, dates and tag definitions. Motion is particularly useful when clients or designers need to understand the evidence without reading a table. The Professional plan includes unlimited seats and has custom pricing.
* **Creative groups:** combine ads with common characteristics.
* **Automatic tags:** analyze images and videos.
* **Shared reports:** update results for clients and teams.
+ **Clear presentation:** creative and results appear together.
+ **Useful for frequent testing:** patterns can be reviewed each week.
- **Requires volume:** small accounts provide limited evidence.
- **No published price:** budget planning needs a sales conversation.
overall: Motion is worth considering for accounts with a continuous flow of new creative. A small account can use prompt 6 with an export.
:::

::: tool foreplay
best: Collecting references for creator briefs
Foreplay is a platform for ad research, competitor tracking and creative briefs. Teams can save ads from several sources, organize them on boards and share examples.
Before prompt 7, create a board for the client and add a note about the element that is relevant in each ad. This helps creators understand pacing, framing or demonstration without copying the script. Saved ads remain available if the original disappears. Basic is a single-user plan for $49 a month. Workflow costs $215 for five users and adds analysis of one brand's ads and AI connections.
* **Ad boards:** organize references by client and concept.
* **Brief builder:** connects examples with production instructions.
* **Competitor tracking:** follows selected advertisers.
+ **Permanent reference library:** useful for repeated production.
+ **Easy sharing:** creators can view examples through a link.
- **Large step to Workflow:** a small team may not need every function.
- **Popularity isn't performance:** saved ads don't include proven results.
overall: Foreplay suits media buyers who prepare several creator briefs each month. For occasional projects, use a shared folder with links.
:::

## Tools for client communication

::: tool agencyanalytics
best: Recurring client dashboards and reports
AgencyAnalytics gives marketing agencies one place for client reports. It combines data from advertising, analytics, SEO and other channels in branded dashboards and scheduled reports.
Use it for the numbers that clients need every month, then use prompts 8 and 11 to prepare a short explanation. This separates consistent reporting from interpretation. Check that the date range and attribution in the dashboard match the text. The price is $20 per client a month with yearly billing and includes unlimited reports and staff accounts for each client. That makes the cost easy to assign to a contract.
* **Automated reports:** send results at a fixed time.
* **Client portal:** gives customers access to current dashboards.
* **Performance alerts:** identify unusual changes.
+ **Price by client:** simple to calculate for small agencies.
+ **Consistent presentation:** every client receives a defined report.
- **Annual billing:** the published rate isn't a flexible monthly price.
- **Explanation still required:** a dashboard doesn't replace the media buyer's assessment.
overall: AgencyAnalytics is a good choice for agencies with regular reporting obligations. One or two clients can use a spreadsheet and Claude.
:::

::: tool loom
best: Explaining account changes in a short video
Loom is a video messaging tool that captures your screen, camera and voice. Media buyers can show a campaign, highlight a setting and explain the next action without scheduling a meeting.
Use prompt 10 to put facts and open questions in order, then record the relevant account view. Remove other clients' names and sensitive information from the screen first. Starter is free for 25 recordings with a maximum of five minutes each. Business costs $18 per user a month and removes those limits. For urgent losses or a serious mistake, speak with the client directly before you send a recording.
* **Screen recording:** shows the relevant setting or report.
* **Comments:** let clients ask questions below the video.
* **Transcripts:** provide a written version of the explanation.
+ **Clear context:** clients see the exact issue.
+ **Free entry:** suitable for occasional updates.
- **Privacy risk:** an open browser can reveal unrelated information.
- **Not suitable for every issue:** some decisions need a live conversation.
overall: Loom is useful for short explanations between client calls. Use a report for regular results and a call for critical problems.
:::

## Where media buyers should start

Begin with prompt 1 for one client. Run prompts 2 and 3 manually for a week, compare the answers with your own checks and adjust the thresholds. Save them as skills once the results are reliable.

- **For your next launch:** use prompt 4 and an export of the campaign settings.
- **For conflicting results:** use prompt 8 with Coupler.io or your store export.
- **For creative planning:** combine prompts 6 and 7 with Motion or Foreplay.
- **For strict client access:** choose Markifact or AdKit's account permissions.
- **For several small accounts:** consider Punchy Mango.
- **For repeated actions:** move a tested decision to Birch.

Before you activate write access, read our guide to [safe AI access to an ad account](/blog/how-to-give-an-ai-agent-safe-access-to-your-ad-account). The main control should be a permission or limit in the connected system, with your prompt as an additional instruction.

## FAQ

### Can Claude manage advertising campaigns?

Yes, if it has a connector or MCP server with write access. The available actions depend on that tool. Without a connection, Claude can analyze uploaded reports and prepare instructions for you.

### Do media buyers need Claude Pro?

Not for every task. The free plan is suitable for testing prompts with small files. Pro is more practical if you analyze several accounts every day, use longer reports or need scheduled tasks.

### Is it safe to upload client data to Claude?

Check your client agreement, Claude's data settings and your company's policies first. Remove customer names, email addresses and other personal data that aren't necessary for the analysis.

### How can I prevent incorrect calculations?

Provide complete data, define each metric and ask Claude to show the formula. Recalculate important figures in a spreadsheet and compare the total with the original platform.

### Which prompt saves the most time?

This depends on your work. For most media buyers with several accounts, the daily account check and budget pacing prompts are the best starting points because they repeat and are simple to verify.
