---
title: How to remove an AI app's access to your ads
keyword: remove ai app access to ad account
kind: How to
live: 2027-02-17T05:18:00Z
desc: Remove an AI app's access to your Google and Meta ads in seven steps: the AI app, the tool's own account, the ad platform, billing and a final check.
---
Deleting an app from ChatGPT or Claude doesn't necessarily end its access to your ad accounts. Neither does canceling the subscription. The permission you gave on Google's or Meta's sign-in page can remain active until you remove it there.

That's because a typical ad tool has several separate connections: one to your AI app, one to its own account, one to each ad platform and one to your payment method. Each has to be closed individually.

This guide explains the steps in the right order, with the menu names used by Google, Meta, ChatGPT and Claude. It then describes how 13 tools handle disconnection and data deletion, according to their help and privacy pages. Plan about 15 minutes per tool.

**If you suspect unauthorized activity right now, go directly to Step 4 and remove access on the ad platform.** Then complete the other steps.

## How access is connected

| Connection | Where to remove it | What happens if you only do this |
|---|---|---|
| AI app to tool | ChatGPT or Claude settings | The tool may still reach your ad accounts |
| Tool to ad account | The tool's own settings | The platform permission may remain |
| Ad platform permission | Google, Meta or another platform | The tool loses access, but your account and data remain |
| Subscription | The tool's billing page | You stop paying, but access may continue |

The third connection is the decisive one. When the platform withdraws the permission, the tool can no longer read or change anything in your ads.

## What you need before you start

- **The logins that were used for the connection:** Google and Meta only show the apps that the signed-in person approved.
- **Admin access to the ad accounts:** you need it to remove other people, managers or partners.
- **Access to the tool itself:** don't cancel or delete the account until you've disconnected it.
- **A list of everyone who worked on your ads:** employees, freelancers and agencies may have connected tools with their own profiles.

## Step 1: Check what the tool currently does

Disconnecting a tool doesn't stop campaigns. They run on Google or Meta and continue to spend, even if the tool created them. Pause anything you no longer want.

However, functions that run inside the tool do stop. Make a note of:

- **Rules and limits:** for example, automatic pauses, budget caps or scheduled budget changes.
- **Reports and alerts:** colleagues or clients may rely on a weekly email.
- **Logs:** export the change history if you might need it later.

If the tool is still connected to your assistant, use this prompt:

::: prompt Prepare to disconnect a tool
I plan to disconnect [tool name] from my ad accounts. Only read, don't change anything.

1. Which running campaigns, ad sets or ads were created or changed with this tool? Tell me if you can't determine that.
2. Which rules, schedules, limits or reports are active in it? Describe what each does and what will happen when it stops.
3. Which ad accounts and platforms are connected, and through which login?
4. What should I export first?

Finish with a checklist in the right order. Mark every item I need to check myself.
:::

Recreate important rules on the ad platform before you continue.

## Step 2: Disconnect the tool from ChatGPT or Claude

**In ChatGPT:**

1. Open **Settings** and select **Plugins**.
2. Choose the plugin.
3. Open the menu next to the connected account, or **Connection**, and click **Disconnect**.
4. Uninstall the plugin if you no longer need it.
5. Check **Scheduled** for tasks that use the plugin and delete them.

Limiting a plugin's permissions isn't the same as disconnecting it. Existing chats also remain and may contain campaign data, so delete them separately if necessary.

**In Claude:**

1. Open **claude.ai/customize/connectors**.
2. Select the tool and choose **Disconnect**.
3. For a custom connector, open the three-dot menu and choose **Remove**.

On Team and Enterprise plans, an owner may have added the connector for the organization and has to remove it there. Disconnecting doesn't delete your account with the other service.

## Step 3: Disconnect the ad accounts in the tool

Sign in to the tool's website and look for a page called Connections, Integrations or Data sources.

1. Disconnect every ad account, including old client or test accounts.
2. Delete all API keys and tokens. They can work without your normal login.
3. Remove teammates who no longer need access.
4. Check the rules for data deletion, and then delete your account if you won't use it again.

Complete the first three points before you cancel the plan, while you can still sign in. The order for deleting an account varies. Markifact, for example, requires the subscription to be canceled first.

## Step 4: Remove access on the ad platform

### Google

1. Open **myaccount.google.com/connections** with the Google account you used for the tool.
2. Select the app and click **See details**.
3. Under the access to your Google Account, choose **Remove access** and confirm.

You may also see an option for "Sign in with Google". It controls how you log in to the tool and is separate from access to your ads.

Next, check for direct access in Google Ads:

1. Open **Admin** and then **Access and security**.
2. On the **Users** tab, remove email addresses you don't recognize or no longer need.
3. On the **Managers** tab, remove manager accounts that no longer work with you.

### Meta

1. On Facebook, click your profile picture and open **Settings & privacy**, then **Settings**.
2. Select **Business integrations**.
3. Find the tool under **Active** and click **Remove**.

Don't rely on access expiring. According to Meta, an app loses access to your personal information after 90 days without use, but this doesn't remove its access to business assets such as ad accounts.

Some tools are added as a **partner** of your business. Check **Partners** in the settings of Meta Business Suite. You need full control of the business portfolio to remove one.

### LinkedIn and Microsoft

- **LinkedIn:** open **Settings & Privacy**, **Data privacy**, **Other applications** and **Permitted Services**.
- **Microsoft:** for a personal Microsoft account, open **account.live.com/consent/Manage**. For a work account, ask your administrator.

### If someone else connected the tool

Google and Meta only list the tool in the account of the person who approved it. If a former employee or freelancer connected it, you have two options:

- Ask that person to remove the app from their own account.
- Remove the person's access to your ad account. The tool works with their rights, so it loses access as well.

The second option is safer because you control it yourself. Do both if possible.

## Step 5: Cancel the subscription

- Cancel the plan in the tool's billing settings and save the confirmation.
- If you subscribed through an app store or marketplace, cancel it there.
- Check the next card statement for another charge.
- Watch trial periods. Some convert to a paid plan unless you cancel in time.

## Step 6: Request deletion of your data

Removing access prevents new requests. It doesn't delete data that the company has already stored. Google and Meta both point out that you have to contact the app's provider for that.

::: prompt Write a data deletion request
Write a short, polite email to [tool name] from [name, company].

We've canceled the subscription and disconnected our ad accounts. Ask them to:
1. Delete our account and stored advertising data, including saved access tokens for [Google Ads, Meta].
2. Tell us which data they have to keep, for what reason and for how long.
3. Confirm the deletion in writing.

Our account uses this email address: [address]. Keep the message under 100 words.
:::

## Step 7: Confirm that access has ended

1. Ask your AI assistant for yesterday's ad spend. It should report that it has no connection.
2. Open the tool, if you still have an account. The ad account should be missing or show an error.
3. Reload the connection pages from Step 4 and check that the app is no longer listed.
4. After about a week, review the change history in Google Ads and the activity history in Meta. Investigate changes that nobody on your team made.

A negative answer from ChatGPT or Claude only confirms Step 2. Always check the platform as well.

## Common problems and fixes

- **The app isn't listed on Google or Meta:** you may be signed in with a different profile, or the app appears under the name of its technical provider. The tool's privacy page often mentions that name.
- **The remove button isn't available:** you probably don't have sufficient rights. An account owner or administrator has to do it.
- **Campaigns are still changing:** check platform rules, automatically applied recommendations, other users and other connected tools.
- **A report stopped working:** it used the same connection. Reconnect only that data source with read-only access or choose another source.
- **You can't delete the tool account:** disconnect all ad accounts and cancel the plan first.

## How 13 tools handle disconnection

The following reviews focus on leaving a service and not on its overall quality. Check the current help page before you delete anything.

::: names
:::

| Tool | Where to disconnect | Data deletion or special feature |
|---|---|---|
| Punchy Mango | Ads page and account page | Within 30 days of a request |
| Google Ads | Google Account and Access and security | Ends access on the platform side |
| Meta Ads Manager | Business integrations and Partners | Each person sees only their own apps |
| Claude | Connectors page | Doesn't delete the other account |
| Adspirer | Connections page | Within 90 days |
| NotFair | NotFair website | Separate data deletion page |
| Pipeboard | Platform or account settings | Tokens deleted when access ends |
| AdKit | Projects, then Integrations | Unused agents expire after 90 days |
| HYPD | Account settings | 30 days, or 10 for LinkedIn |
| Windsor.ai | Data source settings | Sign-in may remain |
| Supermetrics | Hub | Restorable for 30 days |
| Coupler.io | Sources or Destinations | Removal is final |
| Zapier | App Connections | Up to 100 connections at once |

## Ad management tools

::: tool mango
best: Separate controls for ad accounts and AI apps
Punchy Mango links ten ad platforms to ChatGPT, Claude and Cursor (now Grok Build). It manages campaigns and also generates creatives.
Ad accounts are disconnected on its ads page and AI apps on its account page. After you request account deletion, the data is removed within 30 days. It doesn't keep copies of campaigns or results. In Google's or Meta's list of apps, the connection can appear under the name of the technical provider mentioned in the privacy policy. On the free plan, ad accounts are disconnected automatically after 14 days without use.
* **Ads page:** disconnects individual ad accounts.
* **Account page:** ends access for each AI app.
* **Automatic disconnection:** removes inactive accounts on the free plan.
+ **Little stored data:** campaign results aren't copied permanently.
+ **Defined period:** deletion follows within 30 days of a request.
- **Different name on the platform:** the entry may be hard to recognize.
- **Unexpected on the free plan:** after a break, you may have to reconnect.
overall: Leaving Punchy Mango requires two pages and a check on the ad platform. Note the provider name in the privacy policy before you start.
:::

::: tool adspirer
best: Clear instructions for ending each connection
Adspirer is an AI agent for paid media on Google, Meta, TikTok, LinkedIn, Amazon and ChatGPT Ads. It can be used from ChatGPT, Claude, Slack or email.
Its documentation states that disconnecting the AI app doesn't disconnect your ad accounts. You do that on Adspirer's Connections page, and it also recommends removing access on the ad platform. If you created API keys, delete them on their own page. According to the company, data is deleted within 90 days. Scheduled checks stop when the accounts are disconnected, so recreate the ones you still need.
* **Connections page:** lists linked ad accounts by platform.
* **API key management:** lets you delete keys individually.
* **Stated deletion period:** sets a maximum of 90 days.
+ **Precise documentation:** explains the difference between AI app and ad account.
+ **Recommends the platform check:** the most important step isn't left out.
- **Long deletion period:** some other tools state 30 days.
- **Keys managed separately:** they're easy to miss.
overall: Adspirer documents the process well. Follow all three parts, and request faster deletion if your internal rules require it.
:::

::: tool notfair
best: Disconnecting one AI app while keeping the ad accounts connected
NotFair connects Google, Meta, Microsoft, LinkedIn, Reddit, TikTok, X and ChatGPT Ads to AI assistants. It lets an agent review accounts, make approved changes and measure their effect.
If you disconnect NotFair in ChatGPT or Claude, only that app loses access. That's practical when you change assistants but want to keep using NotFair. To end the connection with an ad account, you have to sign in to NotFair and disconnect the platform there. A separate page explains how to request data deletion. Save the notes on earlier changes first if you still need them.
* **Separate connections:** AI apps and ad platforms are managed individually.
* **Data deletion page:** describes how to request removal.
* **Change records:** store the result of previous actions.
+ **Flexible:** you can replace the assistant without setting up the ads again.
+ **Clear explanation:** the help text distinguishes the two connections.
- **Additional step:** many users will expect one button to be enough.
- **Records stay with the service:** learnings aren't transferred automatically.
overall: NotFair is easy to leave if you know the two levels. Don't stop after removing it from your AI app.
:::

::: tool pipeboard
best: Ending access from the platform or from the tool
Pipeboard connects AI assistants to 11 ad platforms and provides detailed functions for campaigns, creatives and reports. It's used by brands, agencies and technical users.
According to Pipeboard, stored access tokens are deleted when you revoke access on Facebook or Google or when you delete your account. Account deletion is available in the settings under "Danger zone". Because Google and Meta are separate connections, revoke each one. If you gave tokens to other agents or scripts, delete those as well, since they represent independent access.
* **Self-service deletion:** the account can be removed without a support request.
* **Token management:** shows tokens for assistants and automations.
* **Separate platforms:** connections can be ended individually.
+ **Platform removal is respected:** revoked access also clears the stored token.
+ **Immediate control:** no email to support is needed.
- **Several tokens possible:** custom setups need a careful review.
- **One removal per platform:** disconnecting Google doesn't affect Meta.
overall: Pipeboard offers a direct way to end access. Teams with custom agents should make a list of tokens first.
:::

::: tool adkit
best: Agencies that remove one client but keep the others
AdKit manages ads on nine platforms from AI assistants and saves changes as drafts. Projects contain the ad accounts, team members and permissions.
Follow the correct order. First, unassign the ad account from all projects. Then remove the login on the Integrations page. If the login can't be removed, an account is probably still assigned to a project. AI agents and API keys are listed separately under Devices & Keys. An agent that hasn't been used for 90 days loses access automatically. Cancel the subscription separately.
* **Project assignment:** removes one client account without affecting others.
* **Devices & Keys:** displays all connected agents and keys.
* **Automatic expiry:** ends unused agent access after 90 days.
+ **Suitable for client work:** accounts and people are organized by project.
+ **Safeguard for old agents:** forgotten connections don't remain active indefinitely.
- **Fixed sequence:** the login can't be removed while accounts are assigned.
- **Trial converts:** cancel before it ends if you don't want a paid plan.
overall: AdKit handles client separation well once you know the order. Check open drafts before you remove an account.
:::

::: tool hypd
best: Companies that need documented deletion periods
HYPD connects Google, Meta, Microsoft and LinkedIn Ads as well as Google Analytics and Search Console to AI assistants. It starts with read-only access and adds permissions and client context.
The company states that access ends immediately when you disconnect. Stored data is deleted within 30 days, or within 10 days for LinkedIn. The audit log is kept separately, so record which information remains and why. These details make it easier to answer questions from a data protection officer or client when you document the exit.
* **Defined periods:** 30 days in general and 10 days for LinkedIn data.
* **Audit log:** keeps a record of actions.
* **Permission settings:** can restrict access without a complete disconnection.
+ **Specific commitments:** you can add exact periods to your documentation.
+ **Immediate end of access:** no waiting time after disconnection.
- **Log is retained:** not all information disappears at the same time.
- **Different rules by platform:** LinkedIn needs a separate entry in your records.
overall: HYPD is a good example for teams with formal data requirements. Ask about the log if you need complete deletion.
:::

## Ad platforms and AI apps

::: tool googleads
best: Ending access to Google campaigns regardless of the tool
Google Ads is the platform where your search, shopping, video and Performance Max campaigns run. Third-party tools reach it either through a permission in someone's Google Account or through direct user and manager access.
Because these are different routes, you need to check both. The connections page of the Google Account lists approved apps, while Access and security in Google Ads lists people and manager accounts. Removal works even if the tool's website is offline or you've lost its login. Afterwards, the change history helps you confirm that no further edits were made.
* **Third-party connections:** show each app and the access it received.
* **User management:** removes individual people from the ad account.
* **Manager accounts:** list agencies and tools linked at account level.
* **Change history:** records edits with the user and time.
+ **Final control:** a tool can't bypass a removed permission.
+ **Independent of the provider:** you don't need the tool's cooperation.
- **Two separate areas:** it's easy to forget manager accounts.
- **Personal view:** connections approved by colleagues don't appear in your account.
overall: Always complete the Google check, even if a tool confirms that it's disconnected. For an urgent case, this is the first page to open.
:::

::: tool metaads
best: Removing app and partner access to Facebook and Instagram ads
Meta Ads Manager runs campaigns on Facebook, Instagram, Messenger and the Audience Network. Access for outside tools is managed in Facebook's settings and in Meta Business Suite.
The Business integrations page shows apps that you approved and the permissions they have. You can remove an app completely or review its rights first. Partners are listed separately and are common when an agency or service was given access to the business portfolio. Since colleagues only see their own integrations, ask everyone with an admin role to check their profile.
* **Business integrations:** list active, expired and removed apps.
* **Partner management:** ends access granted at company level.
* **Permission details:** show which business assets an app can use.
+ **Quick removal:** one app can be disconnected in a few clicks.
+ **Transparent rights:** you can see what was approved.
- **Access to business assets doesn't expire after 90 days:** inactive apps have to be removed by hand.
- **Spread over several menus:** partners and personal integrations are in different places.
overall: Check both pages whenever a tool, employee or agency leaves. The personal integrations page alone isn't sufficient for a company.
:::

::: tool claude
best: Managing all AI connectors in one list
Claude is Anthropic's AI assistant. It connects to advertising tools, documents and business software through connectors, which can come from its directory or be added by address.
The connectors page shows what each service may do. In addition to disconnecting a tool, you can block individual functions. That's useful if you want to keep an ad tool for reports but no longer allow edits. Disconnecting ends Claude's use of the tool, but the provider keeps your account and may keep its connection to Google or Meta. Continue with the tool and the platform afterwards.
* **Connector overview:** displays connected services in one place.
* **Function permissions:** allow, ask or block for each action.
* **Organization settings:** let owners manage shared connectors.
+ **Partial restriction:** you don't have to remove a useful tool completely.
+ **Clear separation:** other connectors aren't affected.
- **Only the first step:** it doesn't revoke platform access.
- **Owner required on company plans:** members can't remove shared connectors themselves.
overall: Review the connectors page every few months and block functions you don't need. To end access completely, you also need to disconnect the tool and the ad platform.
:::

## Data and automation tools

These tools often have more connections than an ad agent, so check which reports and automations depend on them.

::: tool windsor
best: Removing individual accounts while keeping other data sources
Windsor.ai transfers data from more than 350 sources to AI assistants, spreadsheets, dashboards and databases. It can also make campaign changes on Google, Meta and other ad platforms.
You can deselect accounts in the settings of a data source. The sign-in for the source may still remain, so this step alone doesn't revoke the permission. Remove the app on Google's or Meta's connection page as well. Before you do, check which sheets, dashboards or databases use the source, since they'll no longer be updated after that.
* **Account selection:** controls which accounts of a source are used.
* **Separate sources:** one platform can be removed while others continue.
* **Direct platform check:** Google and Meta list Windsor.ai as a connected app.
+ **Partial removal:** useful when you only lose one client.
+ **Other workflows continue:** unaffected sources keep running.
- **Deselecting isn't revoking:** the authorization can remain active.
- **Reports may become outdated:** existing data can look current even though updates stopped.
overall: Windsor.ai is flexible if you only want to remove part of your data. For a complete exit, the platform step is essential.
:::

::: tool supermetrics
best: Testing which reports depend on a connection
Supermetrics delivers marketing data to spreadsheets, dashboards, warehouses and AI apps and can also manage campaigns. In many companies, several departments use the same connections.
You disconnect a data source in the Supermetrics Hub. Reports based on it stop updating, but the connection can be restored for 30 days. After that, it's deleted. This is useful when nobody knows which reports are still needed. Inform the team, disconnect the source and wait for feedback. If access must end immediately, also remove it on the ad platform.
* **Hub:** manages connections for the whole team.
* **30-day recovery:** restores a source that was removed too early.
* **Individual sources:** disconnect one platform without affecting the others.
+ **Reversible at first:** mistakes can be corrected.
+ **Central overview:** administrators don't have to check every report.
- **Not deleted immediately:** consider this for data protection requests.
- **Older reports can fail:** dependencies aren't always documented.
overall: The recovery period makes Supermetrics convenient for larger teams. For a security incident, revoke access on the platform first.
:::

::: tool coupler
best: Cleaning up connections created by different team members
Coupler.io combines marketing, sales and finance data from more than 400 apps and sends it to spreadsheets, dashboards, databases and AI tools.
Connections are managed under Sources and Destinations. Open the three-dot menu to remove one. This can't be undone. A private connection can only be removed by the person who created it or by the owner of the organization, so ask colleagues to review their connections before they leave. Data that has already been exported to a spreadsheet isn't deleted and has to be removed there.
* **Connection list:** shows sources and destinations separately.
* **Private and shared connections:** control who can use a login.
* **Owner rights:** allow removal when a colleague is no longer available.
+ **Definite removal:** no recovery period keeps the connection.
+ **Clear responsibility:** private logins have an identifiable creator.
- **No undo:** check dependent data flows first.
- **Exported data remains:** files and databases need separate cleanup.
overall: Coupler.io works well if somebody is responsible for the organization. Without an active owner, private connections are difficult to remove.
:::

::: tool zapier
best: Removing many old connections at the same time
Zapier links thousands of apps through automated workflows. Advertisers often use it to pass on leads, update spreadsheets or send notifications.
Open App Connections to see all linked accounts. You can delete up to 100 at once. Workflows, called Zaps, stop if they depend on a deleted connection, until you assign another one. Check the use of each connection first, especially for lead forms. A failed lead transfer can remain unnoticed for longer than a broken report, so submit a test lead after the cleanup.
* **App Connections:** displays all linked services.
* **Bulk deletion:** removes several unused connections together.
* **Zap overview:** shows which workflows use a connection.
+ **Fast cleanup:** suitable for accounts that have grown over years.
+ **Replaceable connections:** a Zap can continue with a new login.
- **Risk of interrupted workflows:** a deletion can affect lead handling.
- **Requires preparation:** old connection names aren't always clear.
overall: Zapier is worth checking even if you don't consider it an ad tool. Delete unused connections first and test every remaining lead workflow.
:::

## Which steps apply to your situation?

- **You suspect misuse:** remove access on Google or Meta, change passwords, check users and partners, and review the change history.
- **You're switching to another tool:** connect the new one with read-only access, run both for a week and then complete all seven steps for the old one.
- **An employee or freelancer is leaving:** remove their access to the ad account, then look for tools they connected.
- **You want to keep the tool with fewer rights:** change it to read-only or limit it to specific accounts. Our guide to [safe access for AI agents](/blog/how-to-give-an-ai-agent-safe-access-to-your-ad-account) explains the options.

## FAQ

### Does canceling a subscription remove access to my ad account?

Not necessarily. Cancellation ends the payment, while the permission at Google or Meta is a separate setting. Remove the app on the platform even after the plan has expired.

### Will my campaigns stop when I disconnect an AI tool?

No. Campaigns run on the ad platform and continue with their current budgets. Only the tool's own rules, limits, reports and alerts stop.

### Where can you see which apps have access to a Google Ads account?

Open myaccount.google.com/connections for apps approved by your Google Account. Then check Users and Managers under Admin and Access and security in Google Ads. Repeat the first check with every Google account that has been used for your ads.

### Can an app keep my data after I remove it?

Yes. Removing access prevents new requests, but stored data is governed by the provider's privacy policy. Send a deletion request and ask for written confirmation.

### How often should I review connected apps?

Every three to six months is reasonable for most businesses. Also review them whenever an employee, freelancer or agency leaves or when you stop using a tool.
