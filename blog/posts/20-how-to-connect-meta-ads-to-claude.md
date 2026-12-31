---
title: How to connect Meta Ads to Claude
keyword: connect meta ads to claude
kind: How to
live: 2027-01-01T06:09:00Z
desc: Connect Meta Ads to Claude, limit access by account and action, understand Meta's error messages, and compare 12 connectors by who they suit.
---
Connecting Claude to Facebook and Instagram ads takes about five minutes. You add a connector, sign in and select your ad account. The more important question is how much access you give in the process.

Depending on the connector and your choices in Facebook's window, Claude may reach one ad account, every account in your business or accounts you add later. If you manage ads for clients, that difference matters.

This guide shows how to set up the connection, how to limit it at three levels, what Meta's error messages mean and how to remove access completely. It then compares 12 connectors, based on their documentation, setup guides and pricing pages as of December 2026.

## How access works between Claude and Meta

Three layers decide what Claude can do. Each can block an action, so use all of them:

1. **Meta:** your Facebook login has specific roles on specific accounts. No tool can go beyond them.
2. **The connector:** many tools let you select ad accounts, choose read-only access or set a budget limit.
3. **Claude:** each function of a connector can be allowed, blocked or set to ask first.

For example, a freelancer who manages an online store, a gym and a dental practice may want Claude to edit the store, only read the gym's results and have no access to the practice. In that case, leave the practice out in Facebook's window, set the gym to read-only in the connector and have Claude ask before it edits the store.

An instruction in the chat isn't a limit. If you tell Claude to ignore an account, the next conversation won't know about it. Remove the account from the connection.

## What you need before you start

- **A Claude account:** the free plan allows one custom connector. Connectors from Claude's directory don't count toward that limit.
- **A Facebook profile with the right roles:** you need access to the ad account, the Page and, if you use it, the Instagram account.
- **A list of your businesses:** open business.facebook.com and check the names in the menu. You'll have to recognize them during setup.
- **For companies:** on Claude Team and Enterprise, an owner has to add a custom connector.

## Step 1: Add the connector in Claude

1. In Claude, open **Customize** and then **Connectors**.
2. If the tool is in the directory, open its page and click **Connect**.
3. If it isn't, choose **Add custom connector**, enter a name and paste the server address from the tool's setup page.
4. Sign in to the tool itself, usually with an email code or a Google login.

Check the address before you save it. A custom connector can't be edited, so a typing error means that you have to delete it and add it again.

## Step 2: Select accounts in Facebook's window

The tool sends you to Facebook, where you choose businesses, Pages and ad accounts.

1. Confirm that the correct Facebook profile is signed in.
2. Select only the businesses and accounts that you need.
3. If Facebook offers a choice between current accounts and all current and future accounts, choose the current ones.
4. Review the permissions. Reports need less access than campaign management.
5. Finish the sign-in and return to Claude.

Some connectors show a second list afterwards, where you select the accounts Claude may see. Use it even if you already limited the access in Facebook.

## Step 3: Set Claude's permissions

Open the connector's page in Claude and review its functions. Set reading functions to **Always allow** and writing functions to **Always ask**. If you only want reports, choose **Blocked** for everything that writes.

Then open a new chat, click the plus sign and switch the connector on. Connecting a tool doesn't automatically activate it in every conversation.

## Step 4: Check what Claude can reach

Before you ask for a report, have Claude list its access:

::: prompt Access check
Using only [connector name], show me:

1. Every ad account you can open, with its ID and the business it belongs to.
2. Every Facebook Page and Instagram account you can use for ads.
3. For each ad account, whether you can edit it or only read it.

Mark anything that doesn't belong to [business name]. Don't change anything and don't open any reports yet.
:::

If an account shouldn't be there, reconnect and leave it out in Facebook's window. When the list is correct, ask for yesterday's spend and compare it with Ads Manager.

::: prompt First report
For ad account [ID], show spend, results and cost per result for each active campaign over the last 7 days.

Mark campaigns that spent more than [amount] without a result. Don't suggest a change until you've shown me the numbers.
:::

Our guide to [running Meta ads with Claude](/blog/how-to-run-meta-ads-with-claude) covers analysis and optimization in more detail.

## Extra settings for Meta's own connector

Meta offers an official server at `https://mcp.facebook.com/ads`, which you can add as a custom connector. It needs separate attention, because its default access is broad.

Jon Loomer, who teaches Facebook advertising, reviewed the settings in August 2026. He found that the sign-in covers entire business portfolios and that every type of action was allowed at first, including creating campaigns and changing budgets.

To limit it:

1. Open Meta's **Business Settings**.
2. Go to **Integrations** and select the Ads MCP server.
3. Open the details for each ad account and turn off the actions you don't need.
4. If your account has rules for AI agents, set a maximum for budget increases.

Start with reporting only and enable other actions individually.

## Meta's error messages and what to do

- **"Dynamic registration is not available for this client":** Meta doesn't support the AI app you're connecting from. You'd need your own Meta developer app, or a different connector.
- **"It looks like this app isn't available":** the Meta app behind the connection doesn't have the approved access. Contact the connector's support.
- **"You can't connect to Ads MCP server with this account":** you're probably using the wrong Facebook profile, or it has no role on an ad account.
- **`is_ads_mcp_enabled: false`:** your ad account isn't part of Meta's rollout yet. Reinstalling won't change that. Wait or use another connector.
- **Sign-in works but no tools appear:** disconnect, connect again and restart the Claude app.
- **"Insufficient permissions":** a permission was removed in Facebook's window, or your role is too low for the action.
- **The connection worked and then stopped:** the Facebook sign-in has probably expired, which happens about every two months with many connectors. A changed password can have the same effect.

## How to remove access completely

Do these steps on the same day when you change tools or stop working with a client:

1. In Claude, open the connector's three-dot menu and choose **Remove**.
2. On the connector's website, delete the Facebook connection. Close your account separately if you no longer need it.
3. In Facebook, go to **Settings**, **Your Activity** and **Business Integrations**, and remove the tool.
4. If an ad account was shared with the tool as a partner, end the partnership in Meta's business settings.

Meta recommends reviewing connected apps every few months and keeping access read-only unless you need to make changes.

## 12 Meta Ads connectors for Claude

The connectors are grouped by the type of account they suit best.

::: names
:::

| Connector | Best for | Starting price | How access is limited |
|---|---|---|---|
| Punchy Mango | One account with a spending cap | Free, then $29 a month | Approval and daily limit |
| Meta's ads MCP server | Direct access | No price listed | Actions per ad account in Meta |
| Ryze AI | Client workspaces | $89 a month | Workspaces you select |
| Ads Uploader | Bulk launches for clients | $59 a month | Four settings per account |
| Markifact | Custom client connections | $79 a month | Accounts and actions per server |
| Pipeboard | Several Facebook logins | Free, then $29.90 a month | Tokens, depending on plan |
| PaidSync | Agency system users | Free, then $25 a month | Accounts you select |
| Superscale | One brand with new creative | Free, then €49 a month | Confirmation cards |
| AdKit | Drafts without publishing | $49 a month | Four access levels |
| Opus Growth | One account with an activity log | $49 a month | Accounts and Pages you select |
| Birch | Automated rules | $99 a month for rules | Birch workspaces |
| Omneky | Branded creative | $29 a month | One brand at sign-in |

## Connectors for one business

::: tool mango
best: Owners who want a fixed limit on daily spending
Punchy Mango is an AI agent for ads on Meta and nine other platforms. It checks accounts, edits and creates campaigns, and produces images and videos from Claude, ChatGPT or Cursor (now Grok Build).
You select the ad account through a link in the chat. The free plan includes exactly one account, so there's little risk of sharing the wrong one. The account has a daily limit of $50 at the beginning. Claude can't raise it, because only you can change it on the website. Every edit needs your approval, and new Meta campaigns start paused with one ad set and one ad. It works on Claude Free.
* **Problem check:** finds rejected ads, broken links and tracking faults.
* **Replacement creative:** makes a new image or video when an ad needs one.
* **Meta lead forms:** creates forms and lists the people who signed up.
+ **Limit outside Claude:** a wrong instruction can't exceed it.
+ **Suitable for a single owner:** setup needs only an email code and Facebook.
+ **Free entry:** 15 tasks a month and $1 of creative credit once.
- **No team access:** colleagues can't have separate logins.
- **No catalog or customer list campaigns:** larger stores need Meta's server or Pipeboard.
- **Simple results view:** no frequency, click rate or breakdown by age.
overall: Punchy Mango suits owners who manage one account and want firm spending limits. Agencies and catalog advertisers should choose another connector.
:::

::: tool superscale
best: One brand that needs new Meta ads and clear approvals
Superscale researches customers and competitors, creates static and video ads and manages campaigns on Meta and Google. It works in Claude, ChatGPT and Grok.
In Claude, a proposed change appears as a card with options to publish or skip it. It remains a suggestion until you press the button, so a vague reply in the chat can't approve it by mistake. The tool also reads your website and product information and uses them in new ads. The free plan has three credits a day and two brands. On Pro, extra brands cost €29 a month each, which makes it expensive for a long client list.
* **Confirmation cards:** separate approval from the conversation.
* **Competitor ad research:** reviews messages and formats on Meta.
* **Static and video ads:** follow your brand's look and tone.
+ **Clear decisions:** each change can be accepted or skipped.
+ **Research and production together:** new ads are based on customer language.
+ **Daily free use:** enough to evaluate the workflow.
- **Cost per brand:** agencies pay for each additional client.
- **Prices exclude VAT:** Pro costs €49 a month before tax.
overall: Superscale is a good fit for one brand that needs a regular supply of Meta ads. Agencies should choose a tool that doesn't charge per brand.
:::

::: tool adkit
best: Letting Claude prepare ads that a person publishes
AdKit connects Claude and other agents to nine ad platforms and adds competitor tracking, an ad library and creative tools. It's listed in Claude's directory.
It has four access levels: off, read-only, drafts only, and drafts with publishing. With drafts only, Claude can prepare a complete ad, and a person publishes it in AdKit. New projects start with publishing allowed, so change this first. If Claude shows outdated tools after an update, the documentation recommends removing AdKit, closing the app and adding it again. The same documentation says you need a paid Claude plan, while Anthropic's page says connectors work on Free. Test this before you upgrade.
* **Draft review screen:** displays all pending changes for a project.
* **Access per account:** combines different levels in one project.
* **Competitor alerts:** reports new Meta ads from followed brands.
+ **Separate publishing step:** useful when two people share the work.
+ **Unlimited use:** reports and drafts aren't counted.
+ **Automatic sign-out:** unused connections expire after 90 days.
- **Default allows publishing:** restrict it during setup.
- **Unclear Claude requirement:** support for Free accounts isn't certain.
overall: AdKit is the right choice if Claude should prepare the work and a person should publish it. There's no free plan, so use the 7-day trial to test the process.
:::

::: tool opusg
best: Reviewing a record of Claude's changes
Opus Growth links Claude to ten ad platforms, analytics and website tools. It provides reports, audits and campaign changes and is hosted in the EU.
You sign in with Facebook and select the ad accounts and Pages to share. The company states that the AI can't change accounts you didn't select. An activity page lists what the AI did, which helps when a campaign shows an unexpected change. The connection also works for client accounts that are assigned to you. On Pro, you can use one Meta account at a time.
* **Activity page:** records actions and can be downloaded as CSV.
* **Edit previews:** show the change in Claude before you confirm it.
* **Tracking checks:** include Tag Manager and Google Analytics.
+ **Transparent history:** easier to trace a problem.
+ **Read or write rights by service:** can be set for each teammate.
+ **Complete trial:** all ad functions for 7 days without a card.
- **One Meta account on Pro:** several clients need the $99 plan.
- **No creative tools:** you supply images and videos.
overall: Opus Growth is a practical choice for one business that values previews and a change history. Teams that need new ads should combine it with a creative tool.
:::

## Official connection

::: tool metamcp
best: Keeping data between Meta and Claude
Meta's ads MCP server is a hosted connection between Meta's advertising tools and compatible AI agents. It covers reporting, campaigns, catalogs, tracking signals, A/B tests, conversion lift studies and activity logs for Facebook and Instagram.
You can add it to Claude without creating your own Meta developer app. The controls in Business Settings apply to each ad account and can't be bypassed in the chat. That gives you a stronger limit than a permission inside an AI app. However, the first sign-in covers a whole business portfolio with all actions enabled, so review the settings immediately. The server is in beta, and Meta decides which accounts have access.
* **Catalog tools:** create catalogs and find problems in product feeds.
* **Activity log:** shows who changed a campaign and when.
* **Signal quality:** helps you find weaknesses in tracking.
+ **No intermediary:** no other company stores your ad data.
+ **Controls at the source:** Meta enforces them for every connected agent.
+ **Broad scope:** includes experiments and catalogs.
- **Broad initial access:** you need to turn off actions manually.
- **Limited availability:** some ad accounts aren't enabled.
- **Little help for beginners:** the documentation is written for developers.
overall: Choose Meta's server if your account is enabled and you're comfortable with Business Settings. For guided approvals, use one of the other connectors in this guide.
:::

## Connectors for agencies and several clients

::: tool ryze
best: Agencies that keep each client in a separate workspace
Ryze AI is an AI marketer for Meta, Google, TikTok, LinkedIn and Microsoft Ads. It audits accounts, proposes optimizations and produces ad creative. It can be used in its own app or through Claude.
Each client can have a workspace with its own accounts and data. When you connect Claude, you select the workspaces it may use, up to 20. It has no access to the others. According to the help center, access ends as soon as you disconnect it in Claude. The Paid Ads plan at $89 a month includes unlimited ad accounts but only three workspaces, so larger agencies should look at the Agency plan for $279.
* **Workspace selection:** decides which clients Claude can see.
* **Change proposals:** give the reason and expected effect before approval.
* **Client reports:** can carry your own branding on the Agency plan.
+ **Clear client separation:** useful when several people work in Claude.
+ **Immediate disconnection:** no remaining session after removal.
+ **Price independent of ad spend:** large clients don't cost more.
- **Workspace limit:** the lower plan has three.
- **Trial or paid plan needed:** the Claude connection isn't free.
overall: Ryze AI suits agencies that want separate client workspaces and prepared recommendations. For a single account, it's more expensive than necessary.
:::

::: tool adsuploader
best: Different rules for every client account
Ads Uploader is a tool for launching Meta ads in bulk. It copies the settings of an existing ad to new creatives and works in a browser or through Claude, ChatGPT and other agents.
Its Agent settings list all your Meta ad accounts. For each one, you decide whether Claude can see it, read it, launch ads and edit campaigns. Launches and edits can be allowed, blocked or sent to an approval inbox. The tool previews edits, can undo them and asks again before a budget change of more than 50%. New accounts can launch by default, so adjust this after you add a client.
* **Folder to ads:** Claude builds a batch from Google Drive or Dropbox files.
* **Approval inbox:** collects actions for later review.
* **Undo for edits:** restores earlier values.
+ **Account-level control:** suits mixed permissions across clients.
+ **Flat price:** more clients don't raise the $59 monthly fee.
+ **Protection for budgets:** large increases need a separate confirmation.
- **Meta only:** no reports from other channels.
- **Launch access for new accounts:** you need to restrict it yourself.
overall: Ads Uploader is the best choice for agencies that test many Meta creatives. If you only need analysis, choose a reporting connector.
:::

::: tool markifact
best: A limited connection built for one client
Markifact is an automation platform for marketing teams, with AI agents, workflows and more than 50 integrations. It lets you create your own MCP servers and add them to Claude.
You can build a server that contains only one client's Meta account and set it to read-only. Accounts you connect later aren't included unless you selected all accounts. You can also restrict the available actions, for example to reporting. That makes it possible to give a client or colleague a connection with a precisely defined scope. Plan time for the setup and check your credit use.
* **Custom servers:** define accounts and actions for each connection.
* **Workflow automation:** sends recurring Meta reports to Slack or email.
* **Google Sheets upload:** creates Meta ads from a table.
+ **Narrow permissions:** you share only what a person needs.
+ **No automatic additions:** new clients stay outside existing connections.
+ **Unlimited ad accounts:** included from the Pro plan.
- **Learning curve:** servers and workflows have many options.
- **Credits per action:** each report or change uses at least one.
overall: Markifact is a strong option for agencies with formal access rules. For quick use with one account, it involves too much configuration.
:::

::: tool pipeboard
best: Client accounts under different Facebook logins
Pipeboard connects Claude to 11 ad platforms and is particularly detailed for Meta, with more than 130 tools. It provides the connection, while Claude analyzes the data and plans the work.
You can add several Facebook logins to one connector. This helps when a client can't assign an account to your business. Requests include the ad account ID, which reduces the risk of changing a campaign with the same name in another account. Access limits depend on the plan. Token permissions begin with Pro, limits by ad account need the Agency plan, and the free plan offers read-only or full access.
* **Detailed Meta functions:** cover creatives, audiences and bulk changes.
* **Shared connections:** let teammates work with the same accounts from Premium.
* **Creative library:** stores images and videos with performance data.
+ **Several logins:** no need to switch Facebook profiles.
+ **Explicit account IDs:** each request refers to one account.
+ **Read-only access:** available on every plan.
- **Fine controls cost more:** account limits require $199 a month.
- **Technical style:** you need to know the function you want.
overall: Pipeboard is a good solution for experienced agencies with a complex mix of logins. Smaller agencies with simple needs should compare Ads Uploader.
:::

::: tool paidsync
best: Agency access that doesn't depend on one employee
PaidSync is an AI agent that analyzes ad accounts and prepares prioritized fixes. It covers 14 platforms and works in Claude, ChatGPT and its own app.
Agencies can connect Meta through a system user. This is a login that belongs to the business and not to a person, so the connection continues when an employee leaves. You then select which accounts Claude may see. Changes are shown as a preview by default. Setting up a system user requires experience with Meta's business settings, but the normal Facebook sign-in is also available.
* **System user support:** ties access to the agency's business.
* **Account list:** limits the visible client accounts.
* **Results check:** compares performance before and after a change.
+ **Stable connection:** staff changes don't interrupt access.
+ **Traceable work:** a log records changes and undo options.
+ **Free test:** 30 tasks a month for one brand.
- **Advanced setup:** system users need administrator rights.
- **Agency plan required for teams:** 20 seats start at $249 a month.
overall: PaidSync fits agencies that want a permanent business connection and ranked recommendations. Freelancers can use the simpler sign-in on a smaller plan.
:::

## Connectors for specific tasks

::: tool birch
best: Managing automated Meta rules from Claude
Birch, previously called Revealbot, automates ads on Meta, Google, TikTok and Snapchat. It checks your conditions every 15 minutes and carries out the action you defined.
Its Claude connector works with rules, not with complete campaign management. Claude can write a rule from your description, change it or explain why it ran. You connect Meta in Birch, and Claude sees the workspaces your user can access. New rules can be tested in a dry run. After you activate one, it acts without asking each time. Rules start with Pro at $99 a month for up to $10,000 in ad spend.
* **Rule creation:** converts a written condition into Birch settings.
* **Dry run:** lists what the rule would have changed.
* **Rule history:** explains past pauses and budget changes.
+ **Continuous operation:** Claude doesn't need to be open.
+ **Clear conditions:** each action follows a rule you approved.
+ **Works alongside other connectors:** use another one for analysis.
- **No approval at the time of action:** test every rule carefully.
- **Price depends on ad spend:** larger accounts move to higher tiers.
overall: Birch is useful as a second connector for ongoing monitoring. It isn't a replacement for a connector that reads and edits full campaigns.
:::

::: tool omneky
best: Creating and launching branded Meta ads
Omneky generates image, video and avatar ads from your website and brand assets. It publishes to nine channels and connects to Claude, ChatGPT and Slack.
During sign-in, you select the brand that Claude may use. Omneky applies its colors, fonts and tone and creates ads in the formats Meta needs. A launch requires confirmation. Its Claude guide lists support from the Free to the Enterprise plan. Performance reports are available, but campaign audits aren't its main purpose, and creative work uses the credits in your plan.
* **Brand selection:** keeps other brands out of the conversation.
* **Format adaptation:** produces image ads in 14 sizes.
* **Creative scores:** compare the performance of active ads.
+ **Production inside Claude:** briefs, images and launch share one chat.
+ **Works on Claude Free:** according to the setup guide.
+ **Free ad account connection:** connecting an account uses no credits.
- **Credit limits:** Lite includes 200 a month, about 28 HD images.
- **Limited account management:** another connector is better for audits.
overall: Omneky fits marketing teams that need consistent creative more than account analysis. For both in one subscription, compare Superscale and Punchy Mango.
:::

## Which connector should you choose?

- **Your account is enabled for Meta's server:** use it with restricted actions.
- **You want a spending limit for one business:** Punchy Mango.
- **You want drafts that a person publishes:** AdKit.
- **You launch many ads for clients:** Ads Uploader.
- **You need separate client access:** Ryze AI or Markifact.
- **Your agency has frequent staff changes:** PaidSync with a system user.
- **You need continuous rules:** Birch as an addition.

If part of your team works in ChatGPT, use our guide to [connecting Meta Ads to ChatGPT](/blog/how-to-connect-meta-ads-to-chatgpt).

## FAQ

### Is there an official Meta Ads connector for Claude?

Yes. Meta hosts an ads MCP server that can be added to Claude as a custom connector. It's a beta, and not every ad account is enabled. Third-party connectors don't depend on this rollout.

### Can I connect Meta Ads to Claude on the free plan?

Yes. Claude Free supports connectors from the directory and one custom connector. You also need a connector with a free plan or a trial, such as Pipeboard, PaidSync, Superscale or Punchy Mango.

### Can Claude delete or change my Meta ads by mistake?

It can only act within the connector's permissions. Block or restrict writing functions, choose a tool with previews and check the account name before you confirm a change. New campaigns should start paused.

### Can I connect more than one Meta ad account?

Yes, if your plan allows it. Ads Uploader, Markifact and Ryze AI include unlimited ad accounts, while others charge by account or limit the plan to one. Select each account individually and avoid access to future accounts.

### How often do I have to reconnect?

With many connectors, the Facebook sign-in expires after about two months. A system user, which PaidSync supports for agencies, isn't tied to one person's login. Changing your Facebook password can also end the connection.
