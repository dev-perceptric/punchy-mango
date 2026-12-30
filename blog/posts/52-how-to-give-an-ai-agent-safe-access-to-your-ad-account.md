---
title: How to give an AI agent safe access to your ad account
keyword: give ai access to ad account safely
kind: How to
live: 2027-01-12T20:41:00Z
desc: Give AI access to your ad account safely: choose the right role on Google, Meta, TikTok and LinkedIn, limit permissions and compare 12 tools.
---
Connecting an AI agent to an ad account usually takes a few clicks. You sign in, accept the requested permissions and start asking questions. If you use an administrator login and skip the details, the agent may be able to edit every campaign in every account you can open.

You can prevent that with controls that ad platforms already provide. User roles, account selection, app permissions and partner access all apply to AI agents, because an agent reaches your account through a person's login or a technical key.

This guide shows how to choose the right role on Google, Meta, TikTok and LinkedIn, understand permission screens, assign ownership and remove access again. It then compares the access settings of 12 AI ad tools, based on their documentation as of December 2026.

## The four layers of access

An agent's access depends on four settings. Use the most restrictive option that still allows the task at each layer.

1. **Your role on the ad platform:** a tool can't do more than the login it uses.
2. **The app permission:** the sign-in screen defines whether the tool may read or manage data.
3. **The tool's settings:** these may include selected accounts, read-only access and approval rules.
4. **Your AI app:** ChatGPT and Claude can ask before they use a function.

An instruction such as "don't change the budgets" isn't one of these layers. It guides the conversation, but it doesn't remove the permission. A role that can't edit budgets does.

### Never share a password

Reliable tools use OAuth. You sign in on the website of Google, Meta, TikTok or LinkedIn, and the tool receives a token. You can revoke this token without changing your password.

Don't enter an ad platform password in a third-party form or a chat. If a tool asks for it, stop the setup and contact the platform or your administrator.

## What you need before you start

- Administrator access to the ad account, or a person who has it
- A list of current users, partners and connected apps
- The tasks the agent should perform, such as weekly reports or new ad copy
- One small ad account for the first test, if you have several
- Two-step verification for every person with an important role

## Step 1: Review existing access

Open the user list in each ad platform before you add a new connection. Check employees, agencies, partners and connected apps.

1. Remove people and companies that no longer work with you.
2. Confirm that your business owns the ad account, not a former employee or agency.
3. Make sure at least two trusted people have administrator access.
4. Turn on two-step verification. Meta requires it before you can give access to a partner.

A second administrator prevents a lockout if one person loses access to their login.

## Step 2: Choose the lowest suitable role

Give reporting agents a reading role. Move to an editing role only when the agent has to make changes.

| Platform | For reports | For campaign changes | What to avoid |
|---|---|---|---|
| Google Ads | Read-only | Standard | Admin |
| Meta | Analyst | Advertiser | Admin |
| TikTok | Analyst | Operator | Admin |
| LinkedIn | Viewer | Creative manager or Campaign manager | Account manager and billing admin |

### Google Ads

**Read-only** gives access to campaigns, reports and planning tools. **Standard** can edit campaigns and some billing details but can't manage users. **Admin** can also add or remove people. Email-only and Billing roles don't suit campaign analysis.

Open **Admin**, then **Access and security**, to see and change roles. Adding or removing a user or changing a role can require approval from a second administrator. The request stays open for 20 days. Google doesn't send an email about it, so tell the other person to check that page.

### Meta

In a Meta ad account, an **Analyst** can view ads and performance. An **Advertiser** can create and edit ads. An **Admin** also manages payment methods and permissions.

For a trial, you can grant temporary access to a business portfolio for 3 to 75 days. Meta removes it at the end. Don't create a second personal Facebook profile for the agent, because fake and shared profiles violate Meta's terms.

Developers can use a **system user**, which isn't tied to an employee. For Meta's own MCP server, the system user must have the Employee role. Admin system users aren't accepted.

### TikTok

An **Analyst** views ads and reports. An **Operator** creates and edits ads, and can also manage audiences and finance. An **Admin** controls account settings as well.

Because Operator includes financial functions, keep the agent on Analyst until it needs to edit campaigns.

### LinkedIn

A **Viewer** can only see data. A **Creative manager** edits ads, while a **Campaign manager** also creates and edits campaigns. Account and billing managers have wider administrative rights.

If the agent only writes new ad text, Creative manager is sufficient and doesn't include budget control.

## Step 3: Check the permission request

A role describes what the person may do. A scope describes what the app may do on that person's behalf.

**Meta** separates its permissions:

- `ads_read` allows reports.
- `ads_management` allows the app to read and change ads.
- `business_management` lets it work with business assets, such as claiming an ad account.

If a reporting tool asks for management permissions, look for an explanation in its documentation before you continue.

**Google Ads** has one API scope for all campaign access. The screen therefore looks the same for a reporting tool and a campaign editor. Limit the access with a Read-only user role or a read-only setting in the tool.

## Step 4: Decide who owns the connection

Choose one person or business identity deliberately. If an agent uses an employee's login and that employee leaves, the connection can stop.

- **For an in-house team:** assign the connection to one named person and document a replacement.
- **For an agency on Meta:** use partner access. Share the ad account with the agency's business ID and select the permitted tasks. The agency can't pass the partnership to another business.
- **For technical automation:** consider a system user or service account where the platform and the tool support it.

Record the owner, tool, role, selected accounts and next review date in a shared document.

## Step 5: Connect one ad account

1. Sign in with the login and role you selected.
2. Choose one ad account. Don't select future accounts automatically if the platform offers a narrower option.
3. Turn on the tool's read-only mode if it has one.
4. In your AI app, set functions that change data to ask every time or block them.
5. Start a new chat and activate the connector.

Then check the result with this prompt:

::: prompt Access review
You're connected to my ad platform through [tool]. Before we begin, show me:

1. Every business and ad account you can access, including ones I haven't mentioned.
2. The user or connection you're using, if that information is available.
3. Your available functions in three groups: reading, changing and actions that can increase spending.
4. Any function you don't need for [task].

Don't change anything. Say clearly if you can't determine one of these points.
:::

If an unwanted account appears, disconnect the tool and select the accounts again. Telling the agent to ignore the account isn't enough.

## Step 6: Extend access gradually

Use the connection for reports for about two weeks. Compare the figures with the ad platform and check that only the selected account appears.

If you then want changes:

1. Move the login from a reading role to the lowest editing role.
2. Set a spending limit outside the chat.
3. Allow one type of change, for example pausing ads.
4. Keep approval active for every write function.
5. Review the ad platform's change history once a week.

::: prompt First permitted change
Prepare one change in ad account [name]: pause ad [name or ID].

Before you do it, show the campaign, ad set, ad, current status and new status. Wait for my confirmation. Afterwards, read the ad again and report its status.
:::

## Step 7: Review and remove access

Check users, partners and connected apps every three months. When you stop using a tool, remove access on both sides:

1. Disconnect the ad account in the tool before you cancel the subscription.
2. Remove the connector or plugin from your AI app.
3. In your **Google Account**, open the list of apps with account access and delete the tool.
4. In **Facebook**, review Business Integrations for the profile that signed in. Check Partners in the business portfolio as well.
5. Remove or reduce the user role if it was created only for the agent.

## Common problems and fixes

- **The agent sees too many accounts:** the login has access to them, or you selected the whole business. Reconnect with fewer accounts or a different role.
- **A report works, but a change fails:** the role or tool is read-only. Confirm that you want editing before you increase the permission.
- **Google shows full access for a reporting tool:** this is caused by the single Google Ads scope. Use a Read-only role.
- **The connection stops without a warning:** the token may have expired, the password may have changed or the user may have been removed.
- **A new Google user stays pending:** a second administrator has to approve the request within 20 days.

## 12 AI ad tools and their access settings

The following tools are grouped by the main way they limit access. Settings can change, so verify them after installation.

::: names
:::

| Tool | Best for | Starting price | Main access control |
|---|---|---|---|
| Google Ads MCP server | Direct Google connection | Free | Google role and read-only setting |
| Meta Ads MCP server | Rules on Meta's side | No price listed | Actions per ad account |
| TikTok for Business MCP server | Time-limited TikTok access | No price listed | TikTok role and 30-day sign-in |
| AdKit | Different agent permissions | $29 a month, billed yearly | Four agent levels |
| Synter | Approvers by platform | Free, then $20 a month | Team roles |
| Markifact | Mixed client permissions | $79 a month | Read-only by account |
| Pipeboard | Restricted tokens | Free, then $29.90 a month | Read-only address and tokens |
| Windsor.ai | Reporting | Free, then $19 a month | Separate setting for changes |
| GoMarble | Guaranteed read-only plan | $139 a month | Permissions by plan |
| groas | Read-only by default | $10 for 100 credits | Permission at connection |
| Punchy Mango | One account and owner | Free, then $29 a month | Account selection and approval |
| Jumon | Existing platform roles | Free, then $79 a month, billed yearly | Platform role and approvals |

## Official connections

::: tool googlemcp
best: Technical users who want to keep Google Ads access within their own environment
Google's Ads MCP server connects an AI app to the Google Ads API without another software vendor. It's open source and can run on your computer or in your Google Cloud project.
Use a Google login with Read-only access for analysis. The server has its own read-only setting too, but Google describes it as protection from accidental changes, not as a security boundary. Even with write functions active, it can only manage items such as assets, labels and negative keywords. You're responsible for storing the credentials safely and removing them from old devices.
* **Google user roles:** define what the connection may access.
* **Read-only configuration:** hides the server's change functions.
* **Audit records:** store details of tool calls.
+ **No additional vendor:** ad data travels between Google and your chosen environment.
+ **Limited write scope:** budgets and campaigns can't be edited.
+ **Transparent code:** a technical team can inspect how it works.
- **Credential management:** local keys need protection.
- **Technical installation:** requires Python and Google Cloud.
overall: Google's server is a good choice for technical teams with strict vendor rules. Other users will find a hosted connection easier to control and maintain.
:::

::: tool metamcp
best: Limiting every AI app through Meta's business settings
Meta's official MCP server gives AI apps access to reports, campaigns, catalogs, tests and signal data for Facebook and Instagram ads. Meta hosts the server and controls access through its own business tools.
Where available, account rules can stop an agent from creating campaigns, changing audiences or ads, or activating items. These settings apply to an ad account, regardless of which AI app is connected. Meta is releasing the controls gradually. If you don't see them, sign in with an Analyst role until you need changes. Developers can connect with an Employee system user.
* **Action restrictions:** block selected types of changes in Meta.
* **Account-level settings:** use different rules for different businesses.
* **Activity logs:** show changes made in the ad account.
+ **Enforced at the platform:** a chat instruction can't override a restriction.
+ **Applies across AI apps:** one setting covers every connected agent.
+ **No third-party storage:** access stays between Meta and your AI app.
- **Not available to everyone:** controls and access are still being rolled out.
- **Meta only:** other platforms need separate rules.
overall: Meta's server offers strong protection when all controls are available. If they're missing in your account, limit the user role before you connect.
:::

::: tool tiktokmcp
best: Short-term access that must be renewed regularly
TikTok's official MCP server connects Claude and other supported apps with TikTok Ads. It includes functions for reports, campaigns, audiences, catalogs and creatives. Claude lists it as a verified plugin from TikTok.
Your TikTok for Business role decides which actions are possible. The sign-in expires after 30 days, so an unused connection doesn't remain active indefinitely. TikTok's documentation doesn't describe a separate drafts-only or read-only mode. Use the Analyst role for reports and set write functions to ask or block in your AI app before you move to Operator.
* **Role-based access:** follows the user's TikTok permissions.
* **Monthly authorization:** requires a new sign-in.
* **Campaign and report functions:** include Smart+ and audience data.
+ **Automatic expiry:** old access ends without manual removal.
+ **Direct TikTok connection:** no additional ad software is required.
+ **Easy Claude setup:** the plugin is in its directory.
- **No separate reading mode described:** your role has to provide the limit.
- **Broad Operator role:** it can include financial functions.
overall: TikTok's server is appropriate when you can control the user role. Teams that need draft approvals should use a third-party product.
:::

## Tools with roles or detailed permissions

::: tool adkit
best: Several AI agents that need different levels of access
AdKit manages ads on nine platforms from Claude, ChatGPT, Codex and other agents. It includes a review screen for drafts and team functions for agencies and in-house departments.
An agent can have no access, read-only access, drafts only or permission to publish. You could give a reporting agent read access and let a second agent prepare drafts. An agent can't exceed the rights of the person who connected it, and access ends when that person is removed. Change two defaults during setup: new projects allow publishing, and new teammates receive access to all projects.
* **Agent levels:** apply to individual connections.
* **Human roles:** include owner, admin, write and read-only.
* **Project access:** restricts teammates to assigned brands.
+ **Clear separation:** reporting and publishing don't need the same agent.
+ **Automatic removal:** agent access ends with the user's account.
+ **Unlimited teammates:** no extra fee for reviewers.
- **Permissive defaults:** adjust them before the first campaign.
- **Requires administration:** someone has to maintain projects and users.
overall: AdKit is the strongest choice for teams with several agents. A single user with one account can work with a simpler permission model.
:::

::: tool synter
best: Assigning different approvers to different ad platforms
Synter connects teams and AI agents to more than 30 ad platforms. It combines reporting, planning and campaign execution with user roles and approval rules.
Admins, editors and viewers have different rights. You can also decide who approves work for each platform, for example a search manager for Google and a social manager for Meta. The audit log is kept for two years. For a cautious start, the free open source server provides reports, checks and drafts but can't launch campaigns. Team plans start at $149 a month for three seats.
* **Three user roles:** separate administration, editing and viewing.
* **Approvers by platform:** match responsibility with expertise.
* **Long audit history:** documents changes for two years.
+ **Useful in larger teams:** approval doesn't depend on one person.
+ **Restricted free version:** campaigns can't go live from it.
+ **Broad platform support:** one permission process covers many channels.
- **Cost for collaboration:** Solo has only one seat.
- **More configuration:** roles need clear responsibilities.
overall: Synter suits teams with specialists for different channels. For one owner, its role system adds little value.
:::

::: tool markifact
best: Combining editable and read-only accounts in one tool
Markifact provides AI agents, workflows and MCP access for ad platforms, analytics and other marketing tools. Agencies can use it to work with several clients without giving every account the same permissions.
You can make an entire connection read-only or restrict one ad account. For example, a small test account could allow changes while a client with a large budget remains available for reports only. Markifact's own agent asks for approval, also in Slack or WhatsApp. If you work through Claude or ChatGPT, review that app's confirmation settings as well.
* **Account permissions:** set reading or writing for individual accounts.
* **Client agents:** separate instructions and data sources.
* **Approval messages:** send requests to the responsible person.
+ **Good for mixed risk levels:** each client can have different access.
+ **Flexible approvals:** no need to open another dashboard.
+ **Run history:** records completed work.
- **No long-term free plan:** you receive trial credits.
- **Two sets of settings:** check Markifact and the AI app.
overall: Markifact is a sensible option for agencies that need different rules by account. One business with one account may not need this level of detail.
:::

::: tool pipeboard
best: Sharing a connection that can't edit ads
Pipeboard connects AI apps and automation tools to 11 ad platforms. It has more than 700 tools, so access restrictions are important when several people or agents use the service.
Add `?read_only=true` to the server address to hide and reject functions that make changes. From Pro, API tokens can be limited to selected tools. Restricting a token to certain ad accounts and adding read-only teammates require the Agency plan at $199 a month. Your ad platform credentials remain on Pipeboard's servers and aren't sent to the AI app.
* **Read-only address:** a quick setting for analysis.
* **Tool-level tokens:** permit selected functions.
* **Account restrictions:** protect other clients on Agency.
+ **Available on Free:** read-only access doesn't require a subscription.
+ **Easy to revoke:** delete a token without changing passwords.
+ **Precise higher-plan controls:** suitable for technical agencies.
- **Account restrictions are expensive:** lower plans don't include them.
- **You choose the restrictions:** a normal connection can write.
overall: Pipeboard is well suited to technical users who define their access carefully. If you want every change held for approval, compare AdKit.
:::

## Tools for reports or a read-only start

::: tool windsor
best: Giving an agent business data without campaign control
Windsor.ai connects more than 350 marketing and business sources to AI apps, spreadsheets and databases. It's mainly used to combine and analyze data, although some ad platforms also support changes.
Campaign actions are controlled by a separate setting. Leave it off when the agent only needs to answer questions. You can still combine ad results with store or CRM data. Select sources carefully, because access to customer or sales information can be sensitive even if nothing can be edited. The Free plan includes one source and one account after a 30-day trial.
* **Read-focused setup:** reports work without campaign permissions.
* **Selected data sources:** connect only what the analysis needs.
* **External authorization:** clients can approve access through a link.
+ **Clear separation of reports and changes:** useful for data teams.
+ **Broad analysis:** ad data can be compared with revenue.
+ **Unlimited users:** included in paid plans.
- **More data to protect:** wide connections need regular review.
- **Few creative functions:** other products are better for building ads.
overall: Windsor.ai is a good choice when an agent should report and not manage campaigns. Limit its sources as carefully as you limit its actions.
:::

::: tool gomarble
best: Companies that want read-only access defined by the plan
GoMarble provides AI agents for paid media analysis, monitoring and reports. Higher plans can also change campaigns after approval. It's aimed at in-house teams and agencies with several ad accounts.
Copilot is read-only and costs $139 a month for five ad accounts per source and one seat. Changes begin with Operator at $399, which includes five seats and an audit trail. Role-based access, approval policies and rules about who may act on each account require Scale at $799. The plan structure is easy to explain to a client or manager but costly if you only want a few reports.
* **Read-only agents:** audit accounts and prepare reports.
* **Approved changes:** available from Operator.
* **Governance rules:** control people and accounts on Scale.
+ **No editing on Copilot:** the restriction doesn't rely on a setting.
+ **Useful analysis tools:** includes audits and creative reports.
+ **Growth path:** write access can be added later.
- **High starting price:** other read-only options are free or cheaper.
- **Advanced roles cost more:** account-level control requires Scale.
overall: GoMarble fits teams that need analysis and a contractual limit on editing. Small businesses can achieve a similar restriction with a platform role.
:::

::: tool groas
best: Starting with reading access and enabling changes later
groas is a paid marketing agent that connects AI apps to Google, Microsoft, Meta, LinkedIn, Snapchat and ChatGPT Ads. It can also work on websites, SEO and competitor research.
During sign-in, you decide whether the AI may make changes. If you don't select that permission, the connection is read-only. To change the setting, disconnect groas and connect it again. Access tokens expire after an hour and renew while the connection is active. Autopilot is a separate function that remains off until you enable it for selected work.
* **Permission at sign-in:** changes require an active choice.
* **Short-lived tokens:** reduce the lifetime of an access key.
* **Change history:** records actions and supported undo options.
+ **Cautious default:** a missed option doesn't grant editing.
+ **Separate autopilot:** campaign access doesn't start automation.
+ **Unlimited seats and accounts:** work is charged through credits.
- **Reconnection needed:** you can't simply change the setting in the chat.
- **Payment card required:** also when you start for free.
overall: groas is appropriate if you want read-only access first and may automate work later. Review its rules before enabling autopilot.
:::

## Tools for one account or a small team

::: tool mango
best: One business owner with a clearly selected ad account
Punchy Mango connects Claude, ChatGPT and Cursor to ten ad platforms. It checks campaigns, prepares changes and creates images, videos and voiceovers. The product is designed for one person rather than a team with several roles.
After you connect a platform, you select the ad accounts on a separate page. The free plan permits one. Every change needs approval, and a daily limit for each account can only be raised by you on the website. There's no dedicated read-only switch. To prevent all edits, connect with Read-only, Analyst or another viewing role on the platform.
* **Account selection:** limits which ad accounts the AI can open.
* **Change approval:** shows an action before it's sent.
* **Spending limit:** starts at $50 a day outside the AI's control.
+ **Simple setup:** few settings need maintenance.
+ **Separate cost protection:** approval and spending limits work together.
+ **Free account test:** you can start with one connection.
- **No team roles:** all work happens through one login.
- **Reading depends on the platform role:** the tool has no own read-only mode.
overall: Punchy Mango is suitable for an owner who manages one or a few accounts. A department needs AdKit, Synter or another product with user roles.
:::

::: tool jumon
best: Small PPC teams that already use platform roles correctly
Jumon is an ads MCP server for LinkedIn, Google, Reddit, Meta, Microsoft and Google Analytics. It works with Claude, ChatGPT, Gemini, Copilot and Cursor and is intended for PPC teams and agencies.
The connection follows the permissions of the login. An Analyst on Meta can therefore use Jumon for reports but can't publish an ad. If editing is allowed, changes wait for approval and appear in a log. Free includes one account per platform, five seats and unlimited reading. After the first week, it permits 15 changes a week.
* **Inherited roles:** use the access already defined by the ad platform.
* **Approval requests:** hold changes before they're sent.
* **Usage dashboard:** shows activity by team member.
+ **Unlimited reading on Free:** useful for a long test.
+ **Easy to understand:** the platform role remains decisive.
+ **Five free seats:** a team can evaluate it together.
- **Restricted free changes:** 15 a week may not cover daily work.
- **Large price step:** Starter costs $79 a month, billed yearly.
overall: Jumon is a good free option for teams with well-managed user roles. If you need separate rules for every agent, choose AdKit.
:::

## Which tool should you choose?

- **Direct access without another vendor:** use the official server of Google, Meta or TikTok.
- **Reports only:** Windsor.ai is affordable, while GoMarble offers a dedicated read-only plan.
- **Several agents:** AdKit.
- **Several approvers:** Synter.
- **Different rules for clients:** Markifact.
- **Technical access tokens:** Pipeboard.
- **One owner:** Punchy Mango or Jumon.

If you're still comparing connections, our guide on [how to choose an ads MCP server](/blog/how-to-choose-an-ads-mcp-server) covers platform depth, AI app support and cost.

## FAQ

### Is it safe to give ChatGPT or Claude access to an ad account?

It can be, if you use official sign-in, a limited role and one selected account. Begin with reports, require approval for changes and set a spending limit. Remove connections you no longer use.

### Can an AI agent see my payment details?

That depends on the platform role and the functions of the tool. Meta Admin and TikTok Operator, for example, include payment or financial permissions. Use a reporting role when the agent doesn't need them.

### Should I create a separate user for an AI agent?

A separate business login can make roles and logs easier to manage if the platform permits it. Don't create a fake personal Facebook profile. Use partner access or a system user on Meta where that's supported.

### Can a tool ignore my read-only role?

It can't make changes that the platform denies to the signed-in user. Keep in mind that another connection or login may have more rights. Review all users and apps, not only the newest one.

### How often should I review access?

A review every three months is practical for most teams. Also check access when an employee, agency or tool changes. Confirm account ownership, administrators, roles and connected apps each time.
