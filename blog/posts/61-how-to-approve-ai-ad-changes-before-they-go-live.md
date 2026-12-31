---
title: How to approve AI ad changes before they go live
keyword: approve ai ad changes
kind: How to
live: 2027-01-15T10:18:00Z
desc: Review AI ad changes in seven steps, sort them by risk, decide who approves what in a team, and compare 12 tools for reviewing campaigns and creative.
---
AI tools can now propose budget changes, write ads and build campaigns within minutes. Most of them ask for confirmation first, which puts a person in charge of the result.

That only works if the review is a real one. When a tool presents 20 changes in a row, it's easy to check the first few carefully and accept the rest. An approval button records that someone agreed. It doesn't show whether the budget, link and claims were correct.

This guide explains how to set up a review process: how to sort changes by risk, what to ask the AI for, which seven points to check, how to reject a change and how to divide approvals in a team. It then compares 12 tools that support the review, based on their websites, documentation and pricing pages as of December 2026.

## What you need before you start

- **A tool that holds changes:** it should show each change before it's applied, or save it as a draft. Our list of [AI ad tools with human approval built in](/blog/best-ai-ad-tools-with-human-approval-built-in) compares how products do this.
- **The right setting:** some tools skip approvals by default or allow publishing on new projects. Check this before you connect a live account.
- **A budget limit:** define the largest daily increase that one person may approve.
- **Reference facts:** current prices, offers, shipping terms and approved claims, in one document.
- **Access to the ad platform:** you need it to confirm what was actually changed.

## Step 1: Sort changes by risk

Not every change needs the same attention. Divide them into four groups and write the result down, so that everyone applies the same standard.

| Risk level | Typical changes | Review |
|---|---|---|
| Low | Pausing an ad, lowering a budget, correcting a typo | One person, brief check |
| Medium | New ads, new audiences, new links, budget increases below your limit | One person, all seven checks |
| High | New campaigns, new countries, increases above your limit, claims about health, money or prices | Two people |
| Not through AI | Deleting campaigns, changing access rights, editing payment methods | Directly in the ad platform |

Low-risk changes are easy to reverse. High-risk changes can cost money before anyone notices them.

## Step 2: Request every change in a fixed format

A long paragraph is difficult to review. Give the AI a format that separates the change, the cost and the reason. Paste this at the start of a conversation or save it in your project instructions:

::: prompt Format for approval requests
Before you change anything in my ad accounts, send me a request in this format:

WHAT: the change in one sentence
WHERE: account > campaign > ad set or ad
FROM / TO: the exact current value and the exact new value
MAXIMUM COST: the highest additional spend per day, or "no change"
REASON: the figures behind it, with date range, clicks and conversions
RISK: what could go wrong
UNDO: how to restore the current state

Send at most 5 changes at a time, with the highest risk first. Don't combine a budget change with any other change in one request.

After I approve, make only that change. Then read the item again and tell me the value that the ad platform shows now.
:::

The limit of five keeps the review manageable. The last instruction matters as well: a confirmation from the AI isn't proof, while the value stored in the ad platform is.

## Step 3: Go through the seven checks

Begin with the points that can cause the most damage. Many reviewers look at the image first and have less attention left for the budget.

### 1. Location of the change

Confirm the account, campaign and ad set. Similar names are a common source of errors, for example when last year's summer campaign still exists. If in doubt, compare the campaign ID.

### 2. Cost

Ask for the old and the new value. "Increase the budget" can't be reviewed, but "from $35 to $50 a day" can. Check whether it's a daily or lifetime budget, the currency and the end date.

### 3. Audience

Check country, region, age and language. AI tools sometimes expand the location to give a campaign more reach. Ads for housing, employment and financial products need a special ad category on Meta, which restricts targeting. Make sure it's selected if it applies.

### 4. Claims

Compare every factual statement with your reference document: prices, discounts, delivery times, ratings and customer numbers. Language models can produce plausible figures that nobody supplied. Remove any number you can't document.

### 5. Destination

Open the link on a phone. The page should load, the product should be available, and the offer and price should match the ad.

### 6. Final appearance

View the ad in each placement and not only in the square version. Look for cropped text, buttons that cover important elements and errors in generated images. Then check whether the platform will alter the ad after approval. Meta's creative enhancements can adjust images and text, and some may be active by default.

### 7. Evidence

Ask whether the data supports the change. A high cost per sale after three clicks isn't a reliable reason to pause an ad. The request should name the period, the number of clicks and the number of conversions.

**Example:** an AI recommends pausing an ad that spent $212 in two weeks and received 340 clicks but no sales. The proposal seems logical. The fifth check shows that the landing page lists the product as sold out. The correct change is therefore a new link and not a pause.

## Step 4: Reject changes with a reason

A plain "no" often leads to the same suggestion a week later. Give the reason and, where possible, the condition for trying again:

- **Incorrect claim:** "This isn't accurate. Remove it and don't use it in other ads."
- **Insufficient data:** "Propose this again after 50 more clicks."
- **Wrong amount:** "Increase the budget to $40 instead of $70."
- **Off-brand wording:** "Use this example for tone."
- **Bad timing:** "Wait until the product is back in stock."

Save recurring reasons as house rules and add them to your instructions. The number of unsuitable proposals should decrease within a few weeks.

## Step 5: Assign responsibility in a team

If a request goes to a group, people may assume that someone else has checked it. Assign each area to one person:

- **Budget and targeting:** the person responsible for ad spend covers checks 1 to 3.
- **Claims and destination:** someone who knows the product and its terms covers checks 4 and 5.
- **Design:** the brand or design lead covers check 6.
- **Final decision:** one named person approves the complete change.

Then agree on a few rules:

1. Nobody approves a change they requested themselves.
2. Every approver has a deputy.
3. A draft that's older than five working days is reviewed again, because prices and stock may have changed.
4. Any edit after approval requires a new approval.
5. An approval is a clear statement such as "Approved, change 2". A reaction in a chat channel doesn't count.

For client accounts, have the client approve ads, offers and budgets. Report routine bid and keyword changes afterwards.

## Step 6: Combine edits to active campaigns

On Meta, changes to an ad's creative, targeting or optimization goal send it back to review and can restart the learning phase. Budget changes don't trigger a new ad review, although large ones can affect learning.

Collect smaller corrections and apply them together, for example once a week. Urgent problems such as broken links or incorrect prices shouldn't wait.

## Step 7: Check the result

Immediately after approval, open the ad platform and confirm the new value. After one or two weeks, compare performance with the period before the change. Once a month, select five approved changes and review them:

::: prompt Monthly review of approved changes
List the changes made to [account] in the last 30 days, with the date and the old and new values.

For the five with the largest effect on spend, compare cost per result in the 14 days before and the 14 days after. Mention other factors that could explain the difference, and mark any case with fewer than 20 conversions as uncertain. Don't change anything.
:::

If you've never rejected a certain type of change, you can move it to a lower risk level. If you regularly correct the same type, add a rule.

## Common problems and solutions

- **The tool applied a change without asking:** revoke its write access, reverse the change and check the approval settings in both the tool and your AI app.
- **The platform shows a different value:** someone may have edited the campaign in the meantime. Ask the AI to read the current value again before you approve another change.
- **Reviews delay every launch:** separate creative approval from campaign approval, so that both can run in parallel.

## 12 tools for reviewing AI ad changes

::: names
:::

## Tools for reviewing campaign changes

These products hold changes from an AI agent until a person decides.

::: tool mango
best: One person who reviews and approves everything in a chat
Punchy Mango is an AI agent for paid ads on ten platforms, including Meta, Google, TikTok and LinkedIn. It runs in ChatGPT, Claude or Cursor (now Grok Build) and handles account checks, campaigns and creative production.
Approval is part of every change and can't be turned off. Because the request appears in the conversation, you can ask for the number of clicks behind a recommendation or have the text corrected before you decide. New campaigns are created paused, which allows a second check in the ad platform. The process is designed for one reviewer.
* **Mandatory confirmation:** applies to every change on every platform.
* **Protected spending limit:** starts at $50 a day per ad account, and only you can raise it on the website.
* **Paused campaigns:** nothing starts spending when it's created.
+ **Questions before a decision:** you can discuss a proposal in the same place.
+ **Low entry cost:** the free plan includes 15 tasks a month.
+ **Consistent process:** ten ad platforms follow the same steps.
- **No individual approvers:** without teammate logins, it can't show which person agreed.
- **No client view:** there isn't an approval page to share.
overall: Punchy Mango works well for owners and freelancers who make the decision themselves. Teams with separate requesters and approvers need a tool with user roles.
:::

::: tool notfair
best: Teams that want to know who approved a change and whether it worked
NotFair connects Claude, ChatGPT and other AI apps to Google, Microsoft, Meta, X, LinkedIn, Reddit, TikTok and ChatGPT Ads. It analyzes accounts, drafts changes and applies them after approval. Its functions for Google Ads are the most extensive.
Each proposed edit is displayed with the current and the new value, which covers the first two checks in this guide. For Google Ads, NotFair compares performance before and after, and supported changes can be undone. The free plan offers seven days of unlimited use and then 300 operations a month for two ad accounts, while Growth removes the operation limit.
* **Edit preview:** covers bids, budgets, keywords, audiences and ads.
* **Impact comparison:** shows results before and after a Google Ads change.
* **Undo:** restores previous values for supported Google changes.
+ **Learning effect:** reviewers can see which decisions improved results.
+ **Usable free plan:** 300 operations a month cover a small account.
+ **Eight platforms:** the approval process stays the same.
- **Growth plan for history and undo:** both cover supported Google Ads changes only.
- **Batches need care:** one approval can cover many keyword edits, so open the details.
overall: NotFair is the best option for Google advertisers who want to evaluate their approval decisions. Teams that need a separate approval screen for colleagues should look at AdKit or GoMarble.
:::

::: tool adkit
best: Collecting drafts and reviewing them at a fixed time
AdKit lets Claude, ChatGPT and other agents manage ads on nine platforms, including Meta, Google, TikTok, LinkedIn, Reddit and Pinterest. For research and production, it also contains an ad library, competitor tracking and an AI studio for creatives.
Changes are stored as drafts outside the chat. That allows the agent to prepare work at any time, while a person reviews all drafts once a day. For this process, set the access level to drafts only, because new projects also allow the agent to publish. Access can be set individually for each ad account. Teammates with a read-only role can inspect a draft without being able to launch it.
* **Draft queue:** keeps proposed ads and edits until somebody publishes them.
* **Access levels:** read-only, drafts only or full access per account.
* **Roles:** separate reviewers from people who may publish.
+ **Independent of the chat:** a colleague can review work they didn't request.
+ **Fixed review times:** drafts don't have to be handled immediately.
+ **Unlimited use:** the number of drafts isn't restricted.
- **Publishing is allowed at first:** you need to change the setting on each new project.
- **No free plan:** the trial lasts 7 days.
overall: AdKit is a strong choice for teams that want to separate preparation from publishing. If you review alone and rarely, a chat-based tool requires less setup.
:::

::: tool ryze
best: Approving a proposal with instructions
Ryze AI is an autonomous marketer for Google, Meta, TikTok, LinkedIn and Microsoft Ads. It audits accounts continuously and collects recommended changes in an inbox, with an explanation for each one. It can also be used through Claude and ChatGPT.
For each proposal, you can approve, reject or approve with a note, for example "increase the budget, but not on weekends". Check the settings before you connect an account, since Ryze's own app starts with "Skip all approvals". After you turn approvals on, completed changes can still be reverted.
* **Approval notes:** add conditions or corrections to an accepted change.
* **Written reasoning:** each proposal includes the data behind it.
* **Revert function:** restores the previous state.
+ **Practical feedback option:** you don't have to reject a proposal to correct it.
+ **Evidence included:** the seventh check takes less time.
+ **Flat price:** $89 a month covers unlimited ad accounts.
- **Approvals are off by default:** the app can act on its own until you change this.
- **Monthly credits:** a high number of audits and proposals uses the allowance.
overall: Ryze AI suits managers who want to receive proposals and refine them. It's essential to change the approval setting before the first campaign is connected.
:::

::: tool gomarble
best: Agencies that need different approval rules per account
GoMarble provides AI agents for paid media teams. They monitor ad accounts, explain changes in performance and prepare actions. It connects Meta, Google and more than 80 other sources, including analytics, stores and Google Drive.
For each agent, you define accounts, actions, limits and approval mode. One agent may complete low-risk work, while another holds every change for review. Every agent action is recorded in an audit trail. The plan determines what's possible: Copilot for $139 a month can't change campaigns, Operator for $399 can act after approval, and Scale for $799 adds approval policies and role-based access.
* **Approval mode per agent:** separates routine tasks from sensitive ones.
* **Audit trail:** records all actions from the Operator plan.
* **Role-based access:** determines who can act on an account, on Scale.
+ **Flexible rules:** the process can vary between clients.
+ **Detailed reasons:** reviewers receive context along with the proposal.
+ **Slack integration:** proposals arrive where the team works.
- **High price for full control:** approval policies require $799 a month.
- **Limits on spend and seats:** Operator covers five people and $500,000 in monthly ad spend.
overall: GoMarble is designed for agencies and larger teams that need formal rules. For a few accounts with one reviewer, NotFair or AdKit is considerably cheaper.
:::

## Tools for bulk changes and launches

A chat isn't suitable for reviewing hundreds of keywords or ads. These tools show them in a structured view.

::: tool googleadseditor
best: Reviewing hundreds of Google Ads changes in one list
Google Ads Editor is a free desktop application for managing Google Ads campaigns offline. You download an account, edit it on your computer and post the changes when they're ready. It isn't an AI product, but it works well as a checkpoint.
Have your AI assistant prepare the changes as a spreadsheet in the format that Editor uses, and import the file. Editor marks the rows as proposed changes and displays errors, such as headlines that exceed the character limit. You can keep or reject each row before you post. Nothing reaches the live account until then.
* **Bulk import:** reads keywords, ads and settings from a spreadsheet.
* **Proposed changes view:** compares new content with the existing account.
* **Error check:** finds invalid or incomplete entries before posting.
+ **No cost:** the application is included with Google Ads.
+ **Offline safety:** mistakes stay on your computer until you post.
+ **Better overview:** several hundred rows can be sorted and filtered.
- **Google Ads only:** other platforms need a different solution.
- **Manual handover:** you need to create, import and post the file yourself.
overall: Use Google Ads Editor whenever an AI proposes more than about 20 changes at once. For individual budget changes, a direct connection is faster.
:::

::: tool kitchn
best: Automatic quality checks before many ads are launched
Kitchn.io is a launch tool for agencies and in-house teams that publish large numbers of ads on Meta, TikTok, Snapchat and Pinterest. Ads are prepared in a spreadsheet-style interface and can be imported from Google Drive or Dropbox.
Before a launch, the software checks spelling, client-specific wording, aspect ratios and required fields. Launches remain blocked until errors are resolved. Meta's creative enhancements stay off unless you activate them, so the published ad matches the approved version. Claims, budget and evidence still need a person. The Launch Team plan costs $529 a month and includes five ad accounts, 900 uploads and unlimited seats.
* **Pre-launch check:** flags typing errors, missing buttons and incorrect formats.
* **Wording rules:** enforce brand names and approved phrases for each client.
* **Enhancement control:** keeps Meta's automatic edits off.
+ **Blocks faulty launches:** errors have to be fixed before publishing.
+ **Unlimited seats:** reviewers don't add to the cost.
+ **Uniform standards:** every ad passes the same checks.
- **Upload limit:** additional blocks of 100 uploads are charged separately.
- **High entry price:** it only pays off with a large volume.
overall: Kitchn.io is a good investment for agencies that launch hundreds of ads a month. Smaller advertisers can cover the same points with the checklist above.
:::

::: tool adstellar
best: Checking the structure of a large Meta campaign
AdStellar is an AI media buyer for Meta, used by brands and agencies. It generates image, video and avatar ads, builds campaigns, launches them and then adjusts budgets. You can use it in the app or in Slack.
The agent shows its plan before a launch, and the company states that nothing spends until you confirm. The visual campaign view displays ad sets and ads together. That helps with a problem that a list may hide: too many ads for the available budget. A budget of $100 a day divided among 40 ads leaves $2.50 for each, which won't produce a useful result. After launch, the agent can pause ads and move budget, so clarify which of these actions require your approval.
* **Campaign plan:** shows structure, creatives and reasoning before launch.
* **Slack agent:** answers questions and accepts requests in a channel.
* **Bulk variations:** combines images, texts and audiences.
+ **Clear campaign overview:** structural errors are visible early.
+ **Unlimited team members:** everyone involved can view the plan.
+ **One review:** creative and campaign are checked together.
- **Meta only:** other platforms aren't managed.
- **$500 a month minimum:** there's no smaller plan.
overall: AdStellar suits teams with substantial Meta budgets that test many ads at once. If you launch a few ads a month, both the price and the volume are too high.
:::

## Tools for creative and client approval

These tools collect feedback from designers, legal teams or clients. Four of the seven checks usually take place here.

::: tool ziflow
best: Approval by several departments in a fixed order
Ziflow is an online proofing platform for images, videos, documents and live web pages, aimed at marketing teams and agencies. Reviewers add comments directly to the file, and the software manages versions, deadlines and approval stages.
A useful order for ads is facts first and design second, so that nobody refines an ad whose offer still has to change. Ziflow passes the file to the next group when a stage is complete. Reviewers don't need a paid seat, which keeps costs low when legal or a client only comments occasionally. The free plan has a single stage. For two stages, you need Standard at $199 a month, billed yearly.
* **Multi-stage workflows:** send files to the right people in sequence.
* **Version comparison:** highlights differences between two drafts.
* **ReviewAI:** checks items automatically against your standards.
+ **Unlimited reviewers:** clients and specialists can take part at no extra cost.
+ **Documented decisions:** paid plans include an audit trail.
+ **Many file types:** more than 1,200 are supported.
- **No campaign data:** budgets, audiences and bids aren't visible.
- **Large step to the paid plan:** there's nothing between free and $199.
overall: Ziflow is the best choice when several departments have to approve ad content. Teams of two or three people can manage with comments in their design tool.
:::

::: tool frameio
best: Precise feedback on AI-generated video ads
Frame.io is Adobe's platform for reviewing and managing creative files, used by video, design and marketing teams. It supports video, images, audio, documents and 3D files and integrates with editing software such as Premiere Pro.
Comments can be attached to a specific frame or range. This is particularly useful for AI-generated videos, where errors in hands, text or products may be visible for only a fraction of a second. New versions are placed in a stack, so reviewers always open the latest one. Budget and targeting have to be reviewed separately in your ad tool.
* **Frame-accurate comments:** link feedback to the exact moment.
* **Share links:** give external reviewers access to selected files.
* **Version stacks:** keep all drafts of a video together.
+ **Clear corrections:** editors don't have to interpret vague time references.
+ **Free plan for two people:** includes two projects and 2 GB of storage.
+ **Editing software integration:** comments appear in tools such as Premiere Pro.
- **Creative only:** it has no connection to campaign settings.
- **Price per person:** Pro costs $15 a month for each member.
overall: Frame.io is recommended for teams that regularly review video ads. For static images and formal approval stages, Ziflow is the better fit.
:::

::: tool adespresso
best: Written client approval for Facebook and Instagram campaigns
AdEspresso is a campaign management tool for Facebook and Instagram. It's known for split testing, in which it combines several images and texts and compares the results. It has few AI features and is included here for its client approval process.
You prepare a campaign and send it to the client, who approves it before it's published. View-only access lets clients follow campaigns without changing them. Client approval and view-only access begin with the Plus plan at $99 a month, which includes up to 15 seats. On Enterprise, from $259 a month, approval can be made mandatory, so campaigns can't be published without it.
* **Campaign approval:** requests a decision from a client or manager.
* **View-only access:** separates observers from editors.
* **Split tests:** create and compare combinations of ad elements.
+ **Client's decision on record:** useful when questions arise later.
+ **Suitable for non-specialists:** clients don't need access to Ads Manager.
+ **No spend limit from Plus:** larger clients can use the same plan.
- **Meta only:** Google and TikTok campaigns aren't supported.
- **Mandatory approval costs more:** it requires the Enterprise plan.
overall: AdEspresso is useful for agencies whose clients want to approve Meta campaigns themselves. For an internal review of AI proposals, it offers too little.
:::

::: tool smartly
best: Enterprises with many markets and thousands of ad versions
Smartly is an advertising platform for large brands and agencies. It combines creative production, campaign management and reporting for major social platforms, display and connected TV. Ads are often created from templates that are filled with product or market data.
At this scale, nobody can check every version. The review therefore moves to the template, the data source and the rules behind them. Once they're approved, teams inspect samples from each market. Smartly doesn't publish prices or a self-service trial. Ask in the demo how a text change in one country is approved and recorded.
* **Image and video templates:** produce versions for products, languages and formats.
* **Data-based updates:** change ads when a feed or launch document changes.
* **Automation triggers:** adjust campaigns according to defined conditions.
+ **Efficient at high volume:** one approved template covers many ads.
+ **Consistent brand design:** local teams work within defined elements.
+ **Broad coverage:** includes social, display and connected TV.
- **No public pricing:** you have to go through the sales team.
- **Errors can spread:** a mistake in a template affects every version.
overall: Smartly is intended for enterprises with dedicated ad operations teams. Smaller teams will find a suitable process with AdKit, Ziflow or Google Ads Editor.
:::

## Which tool should you use?

- **You review alone:** Punchy Mango for approval in the chat, or AdKit if you prefer to collect drafts.
- **You mainly change Google Ads:** NotFair for regular work and Google Ads Editor for large lists.
- **Several people approve creative:** Ziflow for structured stages, Frame.io for video.
- **You need rules for each client:** GoMarble, or AdEspresso if the client should approve Meta campaigns directly.
- **You launch hundreds of ads:** Kitchn.io checks them automatically before publishing.

Test the process with one campaign for two weeks before you extend it to all accounts.

## FAQ

### Can I set up AI ad tools so that nothing goes live without approval?

Yes. Choose a product with mandatory approval or a drafts-only mode, and set the connector's writing functions to "ask first" in your AI app. Create new campaigns paused as an additional safeguard.

### How long should an approval take?

A low-risk change usually takes less than a minute, while a new campaign with several ads can take 15 to 30 minutes. If reviews take much longer, the request probably lacks information. The fixed format in step 2 reduces that problem.

### Who is responsible if an AI publishes an incorrect ad?

The advertiser is responsible to the ad platform for the ads in its account, whether a person or software created them. An agency contract may also define liability toward the client. Keep a record of approvals for this reason.

### Can AI review the changes of another AI?

It can help with a first check, for example by comparing claims with a price list or finding missing links. It shouldn't replace the final human decision, because both systems can overlook the same error or lack information about stock and strategy.
