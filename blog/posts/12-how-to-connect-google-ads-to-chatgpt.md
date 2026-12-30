---
title: How to connect Google Ads to ChatGPT
keyword: connect google ads to chatgpt
kind: How to
live: 2026-12-30T02:45:00Z
desc: Three ways to connect Google Ads to ChatGPT, the plan and access you need, how to test the connection, common fixes and 13 tools sorted by setup.
---
There are three ways to connect Google Ads to ChatGPT: install a plugin from the directory, add a custom server by its address, or run Google's own server. The first takes a few minutes, while the last requires technical knowledge.

Problems often begin with a guide that describes only one method. If it tells you to select "Add custom MCP server" and the option isn't there, your ChatGPT plan or workspace settings may not allow it.

This guide explains the requirements, all three methods, a test for the connection and the most common errors. It then sorts 13 tools by installation method, according to their setup instructions from December 2026. If you're already connected, continue with [how to run Google Ads from ChatGPT](/blog/how-to-run-google-ads-from-chatgpt).

## What you need before starting

### Access to Google Ads

Open Google Ads, select **Admin** and then **Access and security**, and check your access level:

- **Admin or Standard:** a connected tool can read data and make changes, depending on its own permissions.
- **Read-only:** the tool can create reports but can't edit campaigns.

The connection uses the rights of the Google login you choose. If ChatGPT should only answer questions, a read-only user is a simple and effective safeguard.

### A suitable ChatGPT plan

| Method | ChatGPT plan | Technical effort |
|---|---|---|
| Plugin from the directory | Every plan can open the directory; check the individual tool | Low |
| Custom MCP server | Intended for Business, Enterprise and Edu on the web | Low to medium |
| Google's own server | Same as a custom server | High |

The companies describe access for other paid plans differently. Superscale and groas state that Pro can only read through a custom server, while TrueClicks lists paid plans including Plus. The most reliable check is your own account: open chatgpt.com/plugins on a computer, select the plus button and look for **Add custom MCP server**.

MCP, short for Model Context Protocol, is the standard ChatGPT uses to communicate with these tools. You don't need programming skills for the first two methods.

### Information to have ready

- The Google login that opens your Google Ads account
- The customer ID, a ten-digit number at the top of Google Ads
- An account with the tool you want to connect, or an email address to create one
- At work, the name of the person who manages ChatGPT plugins

## Method 1: Install a plugin from the directory

This is the best method for most users. ChatGPT previously called plugins "apps", so older instructions may use that name.

1. Open ChatGPT in a browser and select **Plugins** in the sidebar.
2. Search for the tool and open its page. Compare the full name with the company's website, because similar listings can exist.
3. Select **Install plugin** and sign in or create an account.
4. Connect Google Ads. You enter your password only on Google's sign-in page, and then choose the ad account.
5. Complete every screen. Some tools ask you to sign in and then to select **Authorize** on a second page. The connection isn't finished if you close the window earlier.
6. Start a new chat, type `@` and select the plugin.

Some tools require you to connect Google Ads on their own website first. This applies to Windsor.ai and Supermetrics, for example.

In a company workspace, the administrator decides which plugins are available. If the installation button is missing, ask that person to approve the plugin.

## Method 2: Add a custom MCP server

Use this method for tools that aren't in the directory.

1. Open chatgpt.com/plugins on a computer. The option isn't available in the mobile app.
2. Select the plus button and **Add custom MCP server**.
3. Enter a name and the complete server URL from the tool's official website. Copy the entire address, including an ending such as `/mcp`.
4. Set the authentication to **OAuth**. This lets you sign in on a web page instead of copying an access key.
5. Read the security notice, check **I understand and want to continue** and select **Create as a plugin**.
6. Install the plugin. Creating and installing are separate steps.
7. Sign in to the tool and connect Google Ads.
8. Open a new chat and select the plugin with `@`.

The notice appears because ChatGPT doesn't review servers that you add yourself. Check the spelling of the domain and make sure that the address comes from the provider.

## Method 3: Run Google's own server

Google offers a free, open source MCP server for Google Ads. It's intended for developers and requires:

1. A Google Cloud project with the Google Ads API enabled.
2. API access for real accounts. Check whether your project has Explorer, Basic or Standard access.
3. Python 3.11 or later.
4. A server that ChatGPT can reach online, for example on Google Cloud Run, with a sign-in configured.
5. The custom server option in ChatGPT, where you enter the address of your deployment.

A developer token is no longer necessary. Google ended these tokens on September 9, 2026, so older instructions may contain an outdated step.

If you don't already work with Google Cloud, choose one of the first two methods. A hosted tool handles API access, updates and sign-in for you.

## Test the connection

Send a read-only request before you discuss results or changes:

::: prompt Test a new Google Ads connection
Use only the [name of the tool] plugin for this. Don't search the web and don't change anything.

1. List every Google Ads account you can see, with its name and ID.
2. For [account name], tell me what I spent yesterday and in the last 7 days.
3. Tell me if you can make changes in this account or only read it.

If any of this fails, show me the exact error.
:::

Compare three details with Google Ads: the customer ID, yesterday's spend and the seven-day total. Use the same dates and time zone.

Don't rely only on the answer to the third question. Check the permission settings in the tool and your role in Google Ads as well, because the assistant may not know every restriction.

## Set permissions before the first real task

- **In Google Ads:** use a read-only login if you only need reports.
- **In the connected tool:** select read-only or drafts where available, and choose only the accounts you need.
- **In ChatGPT:** keep the setting that asks before an action. Don't grant standing permission for edits.
- **In your account:** note your current daily budgets, so you can compare them later.

## Common problems and how to fix them

- **"Add custom MCP server" isn't visible.** You may be using the mobile app or a plan without this function, or the administrator has disabled it. Install a directory plugin instead.
- **ChatGPT doesn't use the plugin.** Begin a new chat and select it with `@`. An older conversation may not load a plugin that was added later.
- **You receive general advice instead of account data.** Name the plugin in the request and ask ChatGPT not to search the web.
- **The tool finds no ad accounts.** You're probably signed in with a different Google login. Disconnect, use a private browser window and select the correct one.
- **Only a manager account appears.** Choose the client account below it, or enter its customer ID.
- **The connection worked before but has stopped.** The sign-in may have expired. Remove the plugin, install it again and authorize it. AdKit, for example, ends connections after 90 days without use.
- **Actions fail repeatedly.** Check whether the same tool is installed twice, for example as a directory plugin and a custom server. Remove one version.
- **Reports work but changes don't.** Compare your Google Ads role, the tool's permission and the limits of your ChatGPT plan.

If the problem continues, copy the exact error message and contact the tool's support. Include the time of the request, but never a password or access key.

## How to disconnect Google Ads from ChatGPT

Uninstalling the plugin doesn't always end the tool's access to Google. Complete all three steps:

1. Uninstall the plugin in ChatGPT.
2. Remove the Google Ads account in the tool, and cancel the subscription if you no longer need it.
3. Open your Google Account, go to the page for linked apps and services, select the tool and remove its access.

Do this after an unsuccessful trial and when an employee or agency that set up the connection leaves.

## 13 tools that connect Google Ads to ChatGPT

::: names
:::

## Tools in the ChatGPT directory

These seven use method 1, so you don't need to enter a server address.

::: tool adspirer
best: A quick connection on any ChatGPT plan
Adspirer is an AI agent for Google, Meta, LinkedIn, TikTok, Amazon and ChatGPT Ads. Its plugin works with every ChatGPT plan, including the free one. Marketers and business owners mainly use it to research and create campaigns.
Search the directory for "Adspirer Advertising Agents". An older listing with a similar name also exists, and the company advises using the newer one. During registration, you connect the first ad account and then authorize ChatGPT. The free plan includes 15 tasks a month without a card, enough to test the connection and create a small campaign. Reports count as well, so combine several questions in one request.
* **Guided registration:** connects the ad platform during setup.
* **Google Ads tools:** cover reports, keywords and campaign creation.
* **Paused campaigns:** allow a check in Google Ads before launch.
+ **No workspace plan required:** suitable for personal ChatGPT accounts.
+ **Free test:** the connection can be used without payment details.
+ **More than reporting:** the same plugin can build campaigns.
- **Two similar listings:** selecting the older one can cause missing functions.
- **Small free allowance:** regular use needs a paid plan.
overall: Adspirer is the best starting point if custom servers aren't available to you. For many daily reports, Windsor.ai is less restrictive.
:::

::: tool paidsync
best: Connecting Google Ads together with Google's measurement tools
PaidSync is an ads agent for 14 marketing platforms. Its Google coverage includes Ads, Analytics, Tag Manager, Search Console and Merchant Center. It's available in ChatGPT's directory and through its own app. It can read results and also prepare changes to campaigns, keywords and budgets.
You can create an account during installation and then connect the Google services one by one. This is useful for conversion problems, because ChatGPT can examine the website data as well as the campaign. After authorization, select only the accounts it should see. The provider advises leaving ChatGPT's permission on "Always ask". According to its current price page, Free includes 30 tasks a month and Plus includes 150 for $25.
* **Google data in one connection:** joins ads, tracking and product data.
* **Account selection:** excludes accounts that aren't needed.
* **Manager account support:** gives access to several clients.
+ **No address to enter:** installation happens in the directory.
+ **Several Google logins:** accounts from different users can be connected.
+ **Preview of changes:** actions can be checked before they're applied.
- **Approval is stronger in its app:** ChatGPT depends more on the permission dialog.
- **Limited number of tasks:** larger audits may need a paid plan.
overall: PaidSync is a good choice if you want to examine campaigns and tracking together. For a single simple report, it offers more than necessary.
:::

::: tool opusg
best: Connecting Google Ads directly from the conversation
Opus Growth provides a ChatGPT plugin for ads, analytics and SEO data. It covers Google Ads and nine other ad platforms and is aimed at small companies, consultants and agencies. Analytics, Search Console and Tag Manager can be added to the same connection later.
After installation, select it with `@` and write "Connect my Google Ads account". You receive a Google sign-in link that remains valid for one hour, and then choose the account. If you work with a manager account, select the client account underneath. The seven-day trial includes all functions and doesn't require a card. Afterwards, Pro costs $49 a month for one account per platform.
* **Connection by chat:** starts the Google sign-in with a message.
* **Search and tracking data:** can be connected in the same way.
* **Change preview:** compares old and new values.
+ **Clear access instructions:** the guide explains which Google role is needed.
+ **Budget caps from the start:** large increases are blocked.
+ **Hosted in the EU:** relevant for some data protection requirements.
- **No free plan:** the connection ends after the trial without a subscription.
- **Client accounts may need Agency:** Pro is limited to one Google account.
overall: Opus Growth is a good option for a small business that wants regular search analysis after the setup. Occasional users will find less expensive reporting tools.
:::

::: tool adkit
best: Restricting ChatGPT to reading or drafts
AdKit is an ads platform with a connection for ChatGPT, Claude and other AI agents. It supports Google and eight additional platforms. Brands and agencies use its shared workspace for ads, drafts and research.
Create an AdKit account, connect Google Ads there and then install the plugin. On the authorization page, complete both screens. Next, open the agent permissions and choose read-only or draft only, since a new project can also publish. The documentation includes a separate method for companies that block directory plugins. Unused connections expire after 90 days, which is useful for security but can surprise infrequent users.
* **Four permission levels:** range from disabled to publishing.
* **Draft storage:** keeps proposed changes outside ChatGPT.
* **Troubleshooting guide:** covers sign-in and plugin problems.
+ **Precise access control:** the level can be defined before the first request.
+ **Alternative setup:** helps when the directory version is blocked.
+ **Team access:** unlimited members can share a project.
- **Default permission is broad:** it has to be adjusted.
- **Card required:** the trial becomes a paid plan after seven days.
overall: AdKit is recommended if controlling ChatGPT's access is a priority. Users who only need a free data connection should choose another option.
:::

::: tool windsor
best: Asking questions about one Google Ads account at low cost
Windsor.ai is a data platform with more than 350 connectors. It provides ChatGPT plugins, including one for Google Ads data, and can send the same information to spreadsheets or warehouses. Its users are analysts, small businesses and agencies.
Connect Google Ads on the Windsor.ai website first and then authorize the ChatGPT plugin. A 30-day trial starts with broader access. The free plan that follows contains one source, one account and 30 days of history. That's enough for weekly questions, but not for a comparison with last year. Write actions are switched off initially, so a new connection can only read.
* **Google Ads connector:** makes campaign data available in ChatGPT.
* **Data exports:** can supply a spreadsheet at the same time.
* **Separate write setting:** must be enabled before edits.
+ **Permanent free option:** suitable for one small account.
+ **Safe initial setup:** read access is the default.
+ **Simple extension:** more sources can be added later.
- **Free history is short:** only the last 30 days are available.
- **No specialized Google Ads advice:** ChatGPT has to interpret the data.
overall: Windsor.ai is the best low-cost option for reports. For search term management or campaign creation, use a specialized ads tool.
:::

::: tool supermetrics
best: Companies with existing Supermetrics connections
Supermetrics supplies marketing data to spreadsheets, dashboards, warehouses and AI assistants. Its ChatGPT plugin is intended for companies and agencies that already organize reporting through the platform. It supports a long list of advertising and analytics sources, with Google Ads among the most common.
Before you connect Google Ads again, ask your administrator whether it already exists as a source. In that case, you may only need to authorize ChatGPT. New users connect the source on the Supermetrics website and then install the plugin. Reports are available first, while campaign changes require separate activation. The 14-day trial needs no card, but Starter is limited to two sources, two accounts per source and one user.
* **Existing data sources:** can be reused in ChatGPT.
* **Reporting integration:** maintains the same definitions as dashboards.
* **Managed permissions:** control which actions are allowed.
+ **Short setup for customers:** previous Google authorizations can be used.
+ **Suitable for organizations:** administrators can manage access.
+ **Test without payment details:** 14 days are available.
- **Expensive for one connection:** Starter costs $44 a month, billed yearly.
- **Low limits on Starter:** several accounts quickly require Growth.
overall: Supermetrics makes sense if your company already pays for it. For a new, simple Google Ads connection, Windsor.ai is usually more economical.
:::

::: tool optmyzr
best: PPC teams that want controlled requests from ChatGPT
Optmyzr is a professional PPC platform for Google, Microsoft, Amazon and other ad networks. Its ChatGPT plugin is available in the directory and uses the existing Optmyzr login. Agencies and in-house specialists are the main audience.
If Google Ads is already connected to Optmyzr, you install the plugin and sign in without an API key. ChatGPT can analyze results and the change history. Proposed edits become requests, which an authorized person approves and applies in Optmyzr. The available functions depend on the MCP level of your plan. This connection is a useful extension for customers but too extensive for someone who only wants to ask a few questions.
* **Single sign-in:** uses your Optmyzr account.
* **Account history:** helps to relate performance to earlier edits.
* **Request system:** separates analysis from execution.
+ **Strong team permissions:** roles remain valid in the ChatGPT process.
+ **No key management:** technical credentials aren't copied.
+ **14-day trial:** the platform and plugin can be evaluated.
- **Paid platform required:** the plugin isn't a separate free product.
- **Designed for professionals:** setup of rules and roles takes time.
overall: Optmyzr is the right connection for teams that already manage PPC in the platform. Others should start with a simpler plugin.
:::

## Tools with a custom server address

These five use method 2. Check that the custom option is available before you create an account.

::: tool pipeboard
best: A connection that's technically limited to reading
Pipeboard connects AI assistants to 11 ad platforms, among them Google Ads. It's a hosted service for agencies, advertisers and developers who want detailed access to account settings. It covers campaigns, keywords, bids, assets and reports, and works with ChatGPT, Claude and other assistants.
Connect Google Ads in Pipeboard and copy the address from its ChatGPT instructions. One address now covers all platforms, and separate addresses for individual platforms are also available. Add `?read_only=true` to remove every function that creates, edits or deletes. Keep the slash before the question mark if the original address contains one. After a successful test, you can replace it with the standard address. Your ChatGPT plan has to support custom servers.
* **Read-only address:** blocks changes at the connection level.
* **Combined server:** offers all connected platforms through one address.
* **Detailed tools:** support advanced Google Ads work after the test.
+ **Easy security test:** editing tools aren't visible to ChatGPT.
+ **Two accounts on Free:** allows a test with Google and another platform.
+ **Detailed setup help:** documentation includes frequent connection errors.
- **No simple directory installation:** the server option is required.
- **30 weekly runs on Free:** a request can use more than one.
overall: Pipeboard is a very good choice for a careful technical test and later detailed work. Users without access to custom servers should choose Adspirer or Windsor.ai.
:::

::: tool mango
best: Connecting Google Ads and later adding other ad platforms
Punchy Mango works with ChatGPT, Claude and Cursor (now Grok Build). One server address provides access to ten ad platforms and AI creative models. It's designed for small businesses that want to manage ads in a conversation.
Add `https://punchymango.com/mcp` as a custom server and sign in with an email address and 6-digit code. Then ask ChatGPT to connect Google Ads and follow the sign-in link. If you later add Meta or TikTok, you use the same plugin. It isn't listed in the ChatGPT directory. If your plan doesn't support custom servers, you can add the address in Claude, including on the free plan.
* **Shared server address:** covers every supported ad platform.
* **Email code sign-in:** doesn't require a new password.
* **Confirmed actions:** wait for approval before they're sent.
+ **Simple expansion:** additional platforms don't need another ChatGPT plugin.
+ **Free account:** includes one ad account and 15 tasks a month.
+ **Spending protection:** starts with a daily limit of $50 per account.
- **Dependent on ChatGPT's custom option:** not available to every user.
- **Limited Google functions:** search campaigns only, without negative keywords.
- **Basic reporting:** impressions and click-through rate aren't included.
overall: Punchy Mango is a suitable connection for small businesses that plan to manage several platforms. Google Ads specialists need a connection with more search functions.
:::

::: tool superscale
best: Connecting Google Ads and creating image or video ads
Superscale creates and publishes ads for Google and Meta. It connects to ChatGPT, Claude and Grok and also provides its own app. Brands and agencies use it when they regularly need new creatives. It can also read Google search terms and prepare negative keywords.
Add `https://mcp.superscale.ai/mcp`, sign in and provide your website so the agent can create a brand profile. Next, connect Google Ads. The first synchronization starts with recent data, and older periods may appear later. If the login can only read, a change card displays a request to reconnect with editing access. Full functionality in ChatGPT is intended for Business, Enterprise and Edu.
* **Brand setup:** reads logo, colors and content from your website.
* **Google Ads synchronization:** makes campaign data available to the agent.
* **Change cards:** require an active publish decision.
+ **Clear setup guide:** explains the individual ChatGPT screens.
+ **Permission problems are visible:** the card shows when access is insufficient.
+ **Free daily credits:** allow an initial evaluation.
- **Delayed history:** a long-term report may not be complete on the first day.
- **Credits for questions:** analysis isn't free after the daily allowance.
overall: Superscale is worthwhile if creatives are part of the project. For a pure data connection to search campaigns, choose Windsor.ai or TrueClicks.
:::

::: tool trueclicks
best: Connecting ChatGPT to completed Google Ads audits
TrueClicks monitors Google and Microsoft Ads with more than 150 checks. Its MCP connection makes findings and performance data available in ChatGPT. Freelancers, agencies and advertisers can use it as a quality control system.
First connect Google Ads to TrueClicks and wait for the initial audit. Then activate developer mode in ChatGPT and add the custom connector according to the company's guide. It names Plus, Pro, Business, Enterprise and Edu as suitable plans. Ask ChatGPT to show the findings with the highest potential effect. Google Ads changes require a dry run and confirmation. The connection is included in the free plan for monthly ad spend up to $50,000.
* **Audit access:** lets ChatGPT read completed checks.
* **Landing page checks:** report links with errors.
* **Test before change:** shows the expected Google Ads edit.
+ **No cost for most small accounts:** AI access isn't a paid extra.
+ **Consistent findings:** calculations are performed before the conversation.
+ **Unlimited search accounts:** connect several clients within the spend limit.
- **Manual installation:** the tool isn't a simple directory plugin in ChatGPT.
- **First audit takes time:** results aren't available immediately after sign-in.
overall: TrueClicks is a strong free option for advertisers who want an audit as well as a connection. It isn't intended for creating new campaigns.
:::

::: tool groas
best: A prepaid connection that begins as read-only
groas is an AI agent for Google Ads and several other platforms. It's used through ChatGPT or Claude and charges credits for each job. Advertisers can request audits, optimize campaigns or use autopilot. It covers Microsoft, Meta, Snapchat, LinkedIn and ChatGPT Ads as well.
Add the server address and choose the permission during sign-in. If you don't allow changes, groas only reads. To enable editing later, disconnect and sign in again. The company limits full ChatGPT use to Business, Enterprise and Edu, and only administrators can add it to a Business workspace. You need a payment card, but there's no subscription: $10 buys 100 credits, and each job displays its cost first.
* **Permission during sign-in:** separates reading from editing.
* **Cost preview:** shows the credits for a task.
* **Google Ads audits:** analyze searches, bids and campaigns.
+ **No recurring charge:** suitable for a single investigation.
+ **Restricted by default:** edits need a deliberate choice.
+ **Unlimited accounts:** clients can be added without a higher plan.
- **Changing access takes extra steps:** you have to reconnect.
- **Restricted on personal plans:** changes aren't available there.
overall: groas is a reasonable choice for occasional audits with prepaid credits. If you want to use the connection every day, compare its expected cost with a flat plan.
:::

## Google's own server

This tool uses method 3 and is only suitable for technical users.

::: tool googlemcp
best: Developers who want to operate the connection themselves
Google's Ads MCP server is free, open source and based on the Google Ads API. It gives compatible AI assistants detailed access to campaign data. Developers and companies with their own cloud environment are the intended users.
For ChatGPT, you deploy the server at an accessible address, configure a sign-in and add it as a custom server. No additional advertising tool processes the data, although ChatGPT still receives the information used in the conversation. The server is at version 0.0.7, so plan for updates. It can add assets, labels and negative keywords after confirmation, or run entirely read-only.
* **Google Ads queries:** provide flexible, detailed reports.
* **Controlled small edits:** use a proposal and confirmation.
* **Cloud deployment:** can run on Google Cloud Run.
+ **Full control over hosting:** your team manages access and location.
+ **No product subscription:** only possible infrastructure costs apply.
+ **Open source:** the code can be reviewed and adapted.
- **Demanding setup:** Cloud, Python and OAuth knowledge are necessary.
- **Your team is responsible:** updates and errors aren't handled by a hosted service.
- **No campaign management:** budgets, bids and campaign status can't be changed.
overall: Google's server is appropriate for technical teams with specific security or data requirements. For all other users, a hosted connection is faster and easier to maintain.
:::

## Which connection should you choose?

- **You have a personal ChatGPT plan:** use Adspirer for campaigns or Windsor.ai for reports.
- **You want the lowest risk:** choose a read-only Google login, Pipeboard's read-only address or AdKit's read-only setting.
- **You want a free audit:** connect TrueClicks if your plan supports it.
- **You want to add several platforms:** Punchy Mango and Pipeboard use one address, while PaidSync is available as a plugin.
- **Your company already uses a data or PPC platform:** begin with its Supermetrics or Optmyzr plugin.

Install one tool at first. Several active Google Ads connections can produce different figures and make it unclear which one carried out a change.

## FAQ

### Is there a free way to connect Google Ads to ChatGPT?

Yes. Adspirer, PaidSync and Windsor.ai have directory plugins with free options, each with limits. TrueClicks is free below its ad spend threshold, but needs a ChatGPT plan that supports custom connections.

### Does ChatGPT see my Google password?

No. You sign in on Google's page and grant the tool specific access. You can review or remove that access in your Google Account at any time.

### Why can't I find the custom MCP server option?

The usual reasons are the ChatGPT plan, the mobile app or a workspace restriction. Open the plugins page on a computer first. If the option is still missing, ask your administrator or use a directory plugin.

### Can I connect more than one Google Ads account?

Many tools allow this, but their limits differ. Some charge by account, while others include unlimited accounts. Always state the account name or customer ID in your request to avoid a change in the wrong one.

### Is it safe to connect a client's account?

Ask the client for permission and check the tool's data terms first. Use separate access, connect only the necessary account and begin with read-only rights. Remove the connection when the project ends.
