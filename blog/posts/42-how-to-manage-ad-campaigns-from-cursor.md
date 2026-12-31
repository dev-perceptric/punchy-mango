---
title: How to manage ad campaigns from Cursor
keyword: cursor mcp ads
kind: How to
live: 2027-01-08T03:24:00Z
desc: Manage ads from Cursor (now Grok Build): connect an MCP server, organize projects, set approvals and compare 13 tools for reports and campaigns.
---
Cursor (now Grok Build) can connect to ad platforms through MCP servers. The AI agent in the editor can then read campaign results, compare ads with the landing pages in your project and prepare changes for your approval.

This is useful if you manage both a website and its advertising. Brand guidelines, budget limits and reports can be stored as files next to the code, and the agent uses the same information in every session. You don't need programming experience, although you'll have to edit a short settings file for some tools.

This guide explains three ways to add an ad account, a suitable folder structure and the approval settings that protect your budget. It also compares 13 tools. We used the editor's documentation and the setup guides and prices each provider published in December 2026.

## What you need

- **The editor:** Cursor was renamed Grok Build on November 30, 2026. The product is the same, and several names remain in use, including the `.cursor` settings folder. The free plan includes limited agent use. Plus costs $8 a month, and cloud agents require Premium at $30.
- **An ad account with suitable permissions:** use read-only access if you only need reports.
- **An MCP server:** choose one from the list below that supports your ad platforms.
- **A project folder:** this can be your website or a new folder with a few text files.

## Step 1: Add an MCP server

There are three methods. They provide the same connection and differ only in the amount of manual work.

### Option A: Install from the marketplace

1. Open **Customize** in the sidebar.
2. Search for the ad tool and add it.
3. Choose whether it should be available in all projects or only in the current one.
4. Sign in to the tool when the browser opens.

You can also use a command in the chat, for example `/add-plugin adspirer`. A plugin may include skills and rules in addition to the MCP server, so read its description before you install it.

### Option B: Use an install link

Some providers have an **Add to Cursor** or **Add to Grok Build** button on their website. Click it, allow the browser to open the app and confirm the installation. If nothing happens, your browser may be blocking `cursor://` links.

### Option C: Edit the settings file

This method works with any remote MCP server. Create a folder named `.cursor` in your project and add a file named `mcp.json`. The following example connects Punchy Mango:

::: prompt Example of an mcp.json file
{
  "mcpServers": {
    "mango": {
      "url": "https://punchymango.com/mcp"
    }
  }
}
:::

Save the file, open **Customize** and sign in to the new server. To add another tool, place a comma after the first server block and add the next one.

The location of the file determines where the server is available:

| Location | Availability |
|---|---|
| `.cursor/mcp.json` in the project | Only in this project |
| `~/.cursor/mcp.json` in your home folder | In all projects |

If a server requires an API key, store the key as an environment variable. In the settings file, refer to it as `${env:MY_KEY}`. Never save the key itself in a shared folder or repository.

## Step 2: Create a folder for each client or brand

Separate folders make it easier to give the agent the correct context. A useful structure contains these files:

- `brand.md` for the audience, offers, tone and terms to avoid
- `limits.md` for the monthly budget, target cost and actions that aren't allowed
- `log.md` for the date and reason of every change
- `ads/` for approved copy, creative briefs and previous results
- `.cursor/mcp.json` for the tools this client needs

A separate folder doesn't automatically separate account access. If one login can reach two clients, the agent can reach both from either folder. Limit the accounts in the ad tool itself, or create a different token for each client if the provider supports it.

## Step 3: Add a project rule

Rules are instructions the agent receives in every session. Save them in the `.cursor/rules` folder.

::: prompt Project rule for ad management
This project is for [client]. The ad account ID is [number]. Don't open or change any other account.

Read brand.md and limits.md before you recommend a change.
Present every change with the campaign name, current value, new value and reason.
Wait for my approval before you change anything.
Create all new campaigns in a paused state.
After an approved change, add the date, change and reason to log.md.
Never write passwords or API keys to a file.
:::

A rule guides the agent but doesn't technically prevent an action. Combine it with the restrictions in the next step.

## Step 4: Set approvals and spending limits

By default, the editor asks for approval before it uses an MCP tool. Click the arrow next to the tool name to view the exact values, such as the account ID and daily budget, before you confirm.

The editor also has modes that run approved tools automatically. Use an allowlist only for tools that read data. Functions that create, edit, publish or delete should continue to require confirmation, because an ad change can cause costs immediately and can't be undone like a file edit.

We recommend these additional controls:

1. Connect the ad account with read-only access for the first tests.
2. Turn on draft or preview mode in the ad tool.
3. Set a daily or monthly spending limit in the ad platform or tool.
4. Disable delete functions if you don't need them.
5. Review the change log once a week.

## Step 5: Run your first report

Start a new agent chat and name the MCP server in your request. This prevents the agent from searching the project files for campaign data.

::: prompt First campaign report
Use the [tool name] MCP server and only read data.

List the campaigns in account [ID] with status and daily budget. Show spend, conversions and cost per conversion for the last 30 complete days.

Compare the results with the target in limits.md. Save the table and a five-sentence summary as reports/[date].md.
:::

Compare the total with the ad platform before you use the report. Check the date range, time zone and conversion definition if the numbers don't match.

## Step 6: Check ads against landing pages

The combination of project files and campaign data is the main advantage of working in an editor. After a price or offer changes, the agent can compare the new page with all active ads.

::: prompt Find outdated ad copy
The price on [page] changed from [old price] to [new price].

Find all active ads that send people to this page. List every ad that mentions the old price or an offer that no longer appears on the page. Suggest replacement copy that follows brand.md.

Don't publish anything. Show me the current and new text side by side.
:::

Other suitable tasks include checking tracking parameters, finding ads that lead to a missing page and drafting headlines from new product copy.

## Common problems

- **The server isn't displayed:** check `mcp.json` for a missing comma or bracket. The agent can validate the file. Restart the app after you correct it.
- **The status is "Needs authentication":** sign in again from **Customize**.
- **The agent doesn't use the server:** mention its name in the request and make sure you use Agent mode.
- **The cause is unclear:** open the Output panel with Ctrl+Shift+U, or Cmd+Shift+U on a Mac, and select **MCP Logs**.
- **The tool works locally but not in a cloud agent:** cloud agents have separate sign-ins and don't use the settings file in your home folder.
- **Meta reports that dynamic registration isn't available:** Meta's official server doesn't support the editor's automatic registration. You need your own Meta developer app or one of the tools below.

To remove a connection, disable the server in **Customize** or delete its block from `mcp.json`. Also log out on the cloud row if you used cloud agents. Finally, revoke access in the ad tool and delete any API keys you no longer need.

## 13 tools for managing ads from Cursor

::: names
:::

| Tool | Best for | Setup | Starting price |
|---|---|---|---|
| Punchy Mango | Ads and landing page checks | Settings file | Free, then $29 a month |
| Adspirer | A complete ad plugin | Marketplace | Free, then $49 a month |
| AdKit | Drafts for websites and ads | Marketplace | $29 a month, billed yearly |
| Ads Uploader | Local Meta creatives | Install link or local server | $44 a month, billed yearly |
| Synter | Detailed permissions | Install link | Free reads, then $20 a month |
| Coupler.io | Reports as project files | Marketplace | Free, then $32 a month |
| Windsor.ai | Data from many sources | Settings file | Free, then $23 a month |
| Pipeboard | Separate read-only access | Settings file | Free, then $29.90 a month |
| PaidSync | Previews on many platforms | Settings file | Free, then $25 a month |
| Markifact | Separate client tokens | Settings file | $79 a month |
| groas | Occasional changes | Command or settings file | $10 for 100 credits |
| Superscale | Creatives | Agent setup | Free, then €49 a month |
| Google Ads MCP Server | Google Ads analysis | Local server | Free |

## Tools you add through the settings file

::: tool mango
best: Reviewing ads and landing pages in the same project
Punchy Mango connects ten ad platforms with Cursor, ChatGPT and Claude. The AI agent can review accounts, manage simple campaigns and create images, videos and voiceovers.
Add the address from step 1, sign in and connect an ad account in the browser. In the editor, the account check is particularly useful. It can find broken landing page links, rejected ads and conversion tags that no longer report results. If the website is part of the project, the agent can look for the cause in the page files. Each campaign change requires approval, and the daily spending limit can be raised only on the website. There are no scripts, team logins or detailed reports on keywords.
* **Account check:** covers ads, links, tracking and wasted spend.
* **Creative generation:** offers 29 image, video and voice models.
* **Campaign creation:** prepares paused campaigns with one ad.
+ **Clear spending limit:** the agent can't change it.
+ **One server for ten platforms:** keeps the settings file short.
+ **Free start:** the plan includes 15 tasks a month and one ad account.
- **Limited history:** performance data covers up to 90 days.
- **Not made for complex automation:** larger teams will need more controls.
- **Google Search campaigns only:** other Google formats can't be created.
overall: Punchy Mango is a practical option for one person or a small team that manages a website and its ads. For large accounts or detailed keyword work, choose Pipeboard or Adspirer.
:::

::: tool windsor
best: Analyzing data from ads, stores and business tools
Windsor.ai provides a single MCP connection to more than 350 data sources. It's used to combine ad platforms with analytics, CRM systems, online stores and databases.
In the editor, the agent can request the data, write a script for a special calculation and save the result as a file. You could combine ad costs with refunds from your store to calculate contribution by campaign. Windsor.ai also offers changes for some ad platforms. Check this setting in your account before you use automatic approvals, and keep it off if you only need reports. The free plan contains one source and one account with 30 days of history.
* **Cross-source queries:** join advertising with sales or analytics.
* **Custom calculations:** use scripts for metrics a dashboard doesn't provide.
* **Data exports:** send the same information to a warehouse or dashboard.
+ **Extensive source library:** covers more than advertising.
+ **Low entry price:** Basic costs $23 a month for three sources, or $19 billed yearly.
+ **Suitable for technical analysis:** works well with code and local files.
- **One source on the free plan:** cross-channel work requires an upgrade.
- **No creative production:** you need another tool for ad images and videos.
overall: Windsor.ai is a strong option for analysts who use code to process marketing data. For direct campaign work, choose a dedicated ad server.
:::

::: tool pipeboard
best: Using read-only and write access in different projects
Pipeboard offers MCP servers for Google, Meta, TikTok, LinkedIn, Amazon and other ad platforms. It supports coding agents and gives experienced advertisers access to detailed campaign functions.
Its access options fit the folder structure in this guide. Add `?read_only=true` to the server address in your home folder to use reports in every project. Then add the normal address only to a project where changes are allowed. Pipeboard also provides access to Meta without your own Meta developer app, which avoids the registration problem described above. Its functions are detailed, but you have to tell the agent which strategy, limits and naming rules to follow.
* **Read-only address:** removes write functions from the connection.
* **Dry runs:** show supported changes before they're made.
* **Separate platform servers:** let you load only the tools you need.
+ **Clear separation of access:** different projects can use different modes.
+ **Detailed campaign tools:** suitable for experienced PPC managers.
+ **Unlimited runs on Pro:** useful for agents that make many requests.
- **Small free allowance:** 30 runs a week can be used in one session.
- **No built-in strategy:** the quality depends on your instructions.
overall: Pipeboard is the best match for technical advertisers who want separate reporting and editing environments. Beginners should consider Adspirer instead.
:::

::: tool paidsync
best: Previewing changes across several marketing platforms
PaidSync is an AI agent for 14 ad, analytics and commerce platforms. It works in its own web app and through MCP, with a setup guide for Cursor and other AI tools.
Changes are returned as previews by default, so the agent can prepare several edits without applying them. Large budget changes require an additional confirmation. You select the accounts the connection can access and can review completed actions in a log. PaidSync counts four look-ups or one change as a task. Agents often request data several times while they solve a problem, so monitor the allowance of 30 free tasks or 150 tasks on Plus.
* **Preview mode:** shows the planned result before publication.
* **Account selection:** limits the connection to approved clients.
* **Change history:** supports reviews and the reversal of some edits.
+ **Wide platform range:** includes the main search and social channels.
+ **Clear approval process:** useful when an agent prepares several changes.
+ **Low entry price:** Plus costs $25 a month.
- **Task limits:** complex agent sessions need more than a simple question.
- **Team access is expensive:** 20 seats are included from $249 a month.
overall: PaidSync suits individual marketers who manage several platforms and want previews. For unlimited requests, compare AdKit or Pipeboard.
:::

::: tool markifact
best: Agencies that separate access by client
Markifact connects AI tools with advertising, analytics, CRM and spreadsheet accounts. It also provides AI agents and automated workflows for recurring marketing tasks.
For Cursor, its documentation recommends token authentication. An agency can create one MCP server for each client, select only that client's accounts and store the token as an environment variable. This provides a real technical separation, not only a different folder. You can set accounts to read-only or allow changes with approval. The project agent can then combine campaign data with a Google Sheet or analytics report. Credits are used for reports and changes, so avoid unnecessary repeated requests.
* **Client-specific servers:** restrict both accounts and functions.
* **Read-only settings:** apply to individual connections.
* **Workflow automation:** repeats reports outside the editor.
+ **Reliable client separation:** one token doesn't open every account.
+ **Unlimited ad accounts:** suitable for a growing agency.
+ **Many connected systems:** combines ads, documents and CRM data.
- **Token management:** you need to store and replace tokens securely.
- **High entry price:** Pro costs $79 a month with one seat.
overall: Markifact is the recommended choice for agencies with a separate project for each client. It isn't necessary for one brand with a single account.
:::

::: tool groas
best: Occasional work without a subscription
groas is an AI marketing agent for ads, websites and search visibility. It connects Google, Microsoft, Meta, LinkedIn, Snapchat and ChatGPT Ads with coding agents and AI assistants.
It has setup instructions for both Cursor and Grok Build. In the terminal version, you can add it with one command. Access is read-only unless you select write permissions during login. Each paid action uses credits, and the cost is displayed first. This is economical if you review a small campaign a few times a year. For an autonomous agent, set a maximum number of credits, because a broad request can start several paid tasks. A card is required when you create the account.
* **Pay per action:** there's no monthly minimum.
* **Competitor research:** provides rival ads and landing pages.
* **Optional autopilot:** runs approved goals continuously.
+ **Unlimited users and accounts:** costs depend on completed work.
+ **Read-only default:** write access needs a deliberate selection.
+ **More than ads:** includes landing page and SEO tasks.
- **Variable costs:** frequent use is harder to budget.
- **Card required at the start:** even if you only want to test it.
overall: groas is useful for irregular tasks in a side project or small business. A fixed subscription is better for daily campaign work.
:::

::: tool superscale
best: Developing ad creatives from brand and performance data
Superscale is an AI marketing platform for ad images, videos and creative analysis. It can connect to coding agents and also works in ChatGPT and Claude.
The provider supplies a setup instruction for AI agents. Copy it into the editor, review the steps the agent plans to take and then approve the installation. Superscale first needs information about your brand and products. The agent can use existing website content for this purpose, analyze current ads and request new variations. Visual selection is easier in Superscale's own app or a chat interface, so the editor is most useful for briefs, copy and repeated requests.
* **Brand profiles:** store product and style information.
* **Creative analysis:** identifies patterns in existing ads.
* **Image and video creation:** produces variations from a brief.
+ **Simple guided setup:** the agent can complete most steps.
+ **Free credits:** three credits a day are available for tests.
+ **Good use of project content:** landing page copy can support new briefs.
- **Visual work is limited in an editor:** compare final assets in the web app.
- **Few credits for regular video:** Pro includes 100 a month.
overall: Superscale is suitable if creative production is your main need. Choose another tool for daily budget and keyword management.
:::

## Tools with a plugin or install link

::: tool adspirer
best: A complete setup for campaign work in the editor
Adspirer is an AI agent for campaign planning, creation and monitoring. It supports Google, Meta, LinkedIn, TikTok, Amazon and ChatGPT Ads and offers a plugin for Cursor in addition to its ChatGPT and Claude apps.
The plugin contains 14 skills, two rules and a separate marketing agent. The editor's main agent can transfer advertising tasks to this specialist, which follows prepared processes for research, setup and review. Adspirer can also create a folder with brand information. There are smaller plugins, including a read-only version for reports. Install either the main plugin or one of the smaller ones to avoid duplicate tools. The free plan's 15 tasks can be used quickly, because an agent often makes several requests for one assignment.
* **Marketing agent:** handles campaign tasks separately from code.
* **Prepared skills:** provide steps for planning, launches and audits.
* **Brand folder:** stores relevant context in the project.
* **Read-only plugin:** limits the connection to performance data.
+ **Extensive editor support:** little manual configuration is needed.
+ **Transparent instructions:** you can read the plugin files.
+ **Six ad platforms:** covers search, social and retail media.
- **Limited free tasks:** regular agent work requires a paid plan.
- **Large installation:** new users have to understand many functions.
overall: Adspirer is the best choice for people who want the editor to support the full campaign process. For reports alone, use its smaller plugin or another read-only tool.
:::

::: tool adkit
best: Founders who manage their product and ads together
AdKit is a workspace for creating, reviewing and publishing ads on nine platforms. Its MCP server and plugin give coding agents access to campaigns, drafts and creative research.
After you update a feature or landing page, the agent can use the project files to prepare suitable ad copy. The draft appears in AdKit, where you or a colleague can review the visual result. Installation takes one command, `/add-plugin adkit`, followed by a login and a test request. Change the publishing setting to drafts before you begin, because publishing is allowed by default. AdKit also has a help page for common Cursor installation problems.
* **Draft workspace:** displays ads outside the agent chat.
* **Competitor tracking:** collects examples for new creative ideas.
* **Bulk ad creation:** prepares several variations for review.
+ **Good fit for product teams:** connects website changes with campaigns.
+ **Unlimited members:** colleagues can review drafts without extra seats.
+ **Simple installation:** a test prompt confirms the connection.
- **Trial instead of a free plan:** you have seven days to test it.
- **One account per platform on the lower plan:** agencies need the higher plan.
overall: AdKit is well suited to founders and small product teams. If you mainly analyze large accounts, Pipeboard offers more detailed controls.
:::

::: tool adsuploader
best: Launching Meta ads from local image and video folders
Ads Uploader is a bulk launch tool for Meta ads. It offers a web app, an MCP server, a command-line tool and an API, so marketers and AI agents can use the same process.
An editor is practical here because creative files are often stored on the same computer. With the local version, the agent can read a folder, match different aspect ratios to placements and create ads from an existing template. You can review the launch before it's published. The hosted server is easier to install, while the local version requires Node.js. The Solo plan includes unlimited ad accounts and launches but only one user.
* **Local file upload:** uses images and videos from your computer.
* **Ad templates:** copy settings from a successful ad.
* **Format matching:** assigns square, portrait and vertical files.
* **Agent Inbox:** collects changes for approval.
+ **Fast bulk launches:** saves repeated work in Ads Manager.
+ **No fee based on ad spend:** costs are fixed per user.
+ **Preview before publication:** mistakes can be corrected in advance.
- **Meta only:** Google, TikTok and LinkedIn aren't supported.
- **Extra setup for local files:** requires Node.js and a terminal command.
overall: Ads Uploader is the right tool for teams that regularly launch many Meta creatives. It offers little benefit if you publish only a few ads a month.
:::

::: tool synter
best: Developers who want precise permission controls
Synter gives AI agents access to more than 30 advertising platforms. It provides an install link for Cursor, a hosted server and an open source version for reading account data.
You can assign separate permissions for reports, campaign edits and spending. A dry run displays the planned request before it's sent, and new campaigns remain paused. Actions that increase spend require approval, while pausing or reducing a budget can take effect immediately. This distinction is useful for automated tasks, but you should review it if every change needs a person's consent. The documentation uses technical terms and is intended for people who understand API permissions.
* **Permission scopes:** restrict what each agent can do.
* **Dry run:** validates a change without applying it.
* **Open source server:** can be reviewed before installation.
+ **Free for your own account data:** suitable for reports and tests.
+ **Affordable write access:** Solo costs $20 a month.
+ **Broad platform support:** includes programmatic and connected TV channels.
- **Technical documentation:** beginners need more time.
- **Some changes run without a second approval:** check the default rules.
overall: Synter is a strong option for developers who want to define permissions in detail. Marketers will usually find AdKit or Punchy Mango easier.
:::

::: tool coupler
best: Creating reports from advertising and sales data
Coupler.io connects more than 400 business sources with spreadsheets, dashboards, databases and AI tools. It's available in the editor's directory and works with a stored copy of your data.
You define the sources, fields and refresh schedule in Coupler.io. The agent can then answer questions, create charts or save a weekly CSV and summary in the project. Coupler.io performs the calculations before it sends the result to the AI, which reduces errors in large reports. It can't change ad campaigns, so the risk for the account is low. The free plan has a manual refresh and a limit of 100 rows per run. It's intended for tests instead of regular reports.
* **Combined data sets:** join ad spend with store or CRM revenue.
* **Business definitions:** explain terms such as net sales to the AI.
* **SQL queries:** support detailed analysis for technical users.
+ **No campaign access:** the agent can't change ads.
+ **Reusable data:** dashboards and AI use the same values.
+ **Automatic refresh:** available on paid plans.
- **Preparation required:** you need to create data flows first.
- **Data can be outdated:** results reflect the last refresh.
overall: Coupler.io is a good choice for recurring reports in a project folder. Use another server for live campaign management.
:::

## Local server for developers

::: tool googlemcp
best: Technical Google Ads reports and small account edits
Google Ads MCP Server is Google's official open source project. It gives an AI agent access to detailed Google Ads data and runs on your own computer or in Google Cloud.
A code editor is a natural environment for this server because setup takes place in a terminal and configuration file. You need Python 3.11 or later, a Google Cloud project and suitable access to the Google Ads API. The server can create assets, upload videos and manage labels, negative keywords and shared negative lists. Changes are validated first and require confirmation. You can also enable read-only mode. Campaigns, bids and budgets can't be managed with it.
* **Flexible queries:** retrieve data that standard reports may not include.
* **Proposed changes:** display the effect before confirmation.
* **Audit records:** log tool calls for later review.
+ **Official and free:** Google publishes and maintains the source code.
+ **No additional data provider:** your computer connects directly to Google.
+ **Useful for scripts:** query results can be processed in the project.
- **Demanding installation:** requires Google Cloud and local software.
- **Limited campaign management:** budgets and bids need another tool.
- **Google Ads only:** no other platform is included.
overall: Google's server is an excellent choice for developers who analyze Google Ads. Use Adspirer or Pipeboard if you also want to create and manage campaigns.
:::

## Which tool should you choose?

- **For guided campaign work:** Adspirer.
- **For websites and ads in one project:** Punchy Mango for checks and simple campaigns, AdKit for visual drafts.
- **For separate client access:** Markifact, or Pipeboard for a less expensive setup.
- **For large Meta launches:** Ads Uploader.
- **For custom permissions:** Synter.
- **For reports and scripts:** Coupler.io, Windsor.ai or Google's server.
- **For irregular use:** groas.

Install one tool first and use it for reports for at least a week. Each additional server gives the agent more functions to choose from and makes requests less predictable. For a detailed comparison of approval options, read our guide to [AI ad tools with human approval](/blog/best-ai-ad-tools-with-human-approval-built-in).

## FAQ

### Can I use Cursor to manage ads without coding?

Yes. You can install several tools from the marketplace and manage campaigns with normal text requests. Basic knowledge of files and folders is helpful, especially if you use `mcp.json`.

### Do Cursor MCP servers still work in Grok Build?

Yes. The app still supports MCP and uses the `.cursor` settings folder. The terminal version can also read `.cursor/mcp.json`.

### Is it safe to give a coding agent access to an ad account?

It can be safe if you limit permissions, require confirmation for changes and set a spending limit. Begin with read-only access and never include write tools in an automatic allowlist.

### Can Cursor create Meta ads?

Yes, through a compatible MCP server. Ads Uploader, Adspirer, AdKit, Pipeboard and Punchy Mango support Meta campaigns. The exact formats and approval process depend on the tool.

### When is ChatGPT or Claude a better choice?

A chat app is easier if you only ask questions about results or want a simple visual interface. An editor is more useful when campaigns depend on website files, saved guidelines, scripts or reports in a project folder.
