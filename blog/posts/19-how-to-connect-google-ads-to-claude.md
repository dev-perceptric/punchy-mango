---
title: How to connect Google Ads to Claude
keyword: connect google ads to claude
kind: How to
live: 2026-12-31T19:38:00Z
desc: Connect Google Ads to Claude with this guide to connector types, Google access levels, permission settings, common errors, and 12 connectors compared.
---
Claude can analyze your Google Ads account and, with the right connector, change campaigns. It needs a tool in between that signs in with your Google account and gives Claude access to the data.

The setup is short, but three decisions affect how useful and how safe it is: which type of connector you add, which Google access level you sign in with, and which actions Claude may take without asking.

This guide explains each of them, then goes through the setup, a test request and the most common errors. The second half compares 12 connectors. The information comes from Anthropic's, Google's and each company's help pages, read in December 2026.

## Which type of connector should you use?

| Type | How you add it | Where it runs | Limit |
|---|---|---|---|
| Directory connector | Search for it in Claude and sign in | Online | Doesn't use your custom connector |
| Custom connector | Paste a server address | Online | One on Claude Free |
| Local server | Install software and edit a settings file | On your computer, with the Claude desktop app | Not available on your phone |

A directory connector is the simplest option. Being listed doesn't mean that Anthropic reviews each change a tool makes in your account.

Custom connectors work on every Claude plan. Free accounts can have one at a time, so choose a tool that covers all your platforms or use directory connectors. On Team and Enterprise, an owner adds the connector for the organization, and each person signs in separately.

Directory and custom connectors run through Anthropic's cloud. Once you've set them up in a browser, you can also use them in the mobile app.

## What you need before you start

- **A Claude account:** the free plan is sufficient for most connectors in this guide.
- **A Google login with access to the ad account:** open Google Ads with it first and confirm that you see your campaigns.
- **The right access level:** see the next section.
- **The customer ID:** the 10-digit number in Google Ads. You'll need it if you manage several accounts.

## Step 1: Choose the Google access level

A connector has the same rights as the Google login you use. These levels matter here:

- **Read-only:** can view campaigns and reports. Use it if you only want analysis.
- **Standard:** can edit campaigns. You need it if Claude should make changes.
- **Admin:** can also manage users. Avoid it for AI tools when a lower level is enough.

The safest starting point is a separate Google login with read-only access:

1. In Google Ads, open **Admin** and then **Access and security**.
2. Invite the separate email address with **Read only** access.
3. Accept the invitation and use this login for the connector.

Google will then reject any edit, whatever the tool or Claude tries to do. When you want to allow changes, raise the login to Standard. You may need to sign in again.

If you use a manager account, select the client account below it during setup. A manager account contains no campaigns, so reports on it return zeros.

## Step 2: Add the connector in Claude

### From the directory

1. Open **claude.ai/customize/connectors** in your browser. Some accounts also show a Plugins menu in the sidebar, where a few tools are now listed.
2. Find the tool by name and open its details.
3. Click **Connect** and sign in to the tool.
4. Sign in to Google and review the requested access. Google may also let you limit its duration.
5. Select the ad account if the tool offers a choice.

### As a custom connector

1. On the same page, click **Add** and then **Add custom connector**.
2. Enter a name and paste the complete server address, including an ending such as `/mcp`.
3. Confirm the sign-in method that Claude detects and add the connector.
4. Click **Connect** and continue with the tool's sign-in and Google's.

## Step 3: Set permissions for each action

Open the connector's page in Claude. Its tools are separated into those that read data and those that write or delete. Each one can be set to **Always allow**, **Always ask** or **Blocked**.

- **Reading tools:** set them to Always allow, so that a report doesn't stop at every step.
- **Writing tools:** set them to Always ask.
- **Reports only:** set all writing tools to Blocked.

Two other settings can affect confirmations:

- **Auto and Manual mode:** the message box may include a mode switch. Windsor.ai's documentation notes that new chats often start in Auto on paid plans, where Claude may run a writing action without stopping. Choose Manual when you work on budgets.
- **Research:** this feature can use connectors by itself while it gathers information. Anthropic recommends turning off writing tools before you use it.

## Step 4: Run a read-only test

Start a new chat, click the plus sign, open **Connectors** and switch the connector on. A connected tool can still be off in an individual chat. Then send this message:

::: prompt Read-only connection test
Which Google Ads accounts can you reach through [connector name]? List the customer ID and currency of each.

For [customer ID], list the active campaigns with their daily budgets and yesterday's spend.

Then name the tools in this connector that could change something in the account.

Only read data. Don't create, edit or pause anything.
:::

Compare the campaigns and spend with Google Ads for the same date and time zone. The list of tools also shows you whether the permissions from step 3 cover everything that can write.

Next, try a request with a clear period and target:

::: prompt First analysis
For customer ID [number], review the last 30 days.

Show the campaigns whose cost per conversion was above [amount], with spend, conversions and cost per conversion. Leave out campaigns with fewer than 100 clicks and list them separately.

Suggest up to three changes and explain the data behind each one. Don't apply them.
:::

For more tasks after the setup, see our guide to [running Google Ads with Claude](/blog/how-to-run-google-ads-with-claude).

## Common problems and fixes

- **Claude says it has no access:** check that the connector is switched on in this chat, then mention it by name.
- **"You already have a connector with this URL":** it was added earlier, possibly under another name. Look through your list.
- **The server address is wrong:** you can't edit a custom connector. Remove it and add it again.
- **The sign-in repeats:** disconnect, close other Claude tabs and try again in a private window. If that fails, remove the tool's access in your Google Account and start over.
- **Coupler.io shows no tools:** the company reports this for its directory listing on Free and Pro. Its fix is to add it as a custom connector with a name that has no dots.
- **An account is missing:** your login has no access to it, or you selected the manager account.
- **`USER_PERMISSION_DENIED` from Google's own server:** check the login's access and the manager account ID in your settings.
- **`invalid_grant` from Google's own server:** sign in again with Google's command-line tool.
- **Two connectors show different numbers:** switch one off in the chat, and compare the customer IDs they use.

## How to disconnect Google Ads from Claude

1. In Claude, open the connector, click the three dots and choose **Disconnect** or **Remove**. Disconnect keeps it in your list. Remove frees the custom connector on the free plan.
2. In your Google Account, open the page for third-party connections, select the tool and remove its access.

Complete the second step when you change tools too, because the old one keeps its access otherwise. According to Google, removing access doesn't delete data that a company has already stored. Contact the company if you want it deleted.

## 12 connectors for Google Ads and Claude

::: names
:::

## Connectors in Claude's directory

These don't use the one custom connector on Claude Free.

::: tool trueclicks
best: Asking Claude about a finished account audit
TrueClicks audits Google and Microsoft Ads accounts, tracks budgets and scores account management. Agencies and in-house teams use it for daily checks. Its Claude connector makes these results available in a chat.
You create a TrueClicks account first, connect Google Ads and then add the connector from the directory. More than 150 checks run in TrueClicks, so Claude receives finished findings and doesn't have to calculate them from thousands of rows. Changes to Google Ads start with a dry run and need your approval. The free plan covers up to $50,000 in monthly ad spend and includes the connector.
* **Prepared findings:** covers waste, settings, links and budget pacing.
* **Dry run:** shows the effect of a change before it's applied.
* **Microsoft and Meta data:** can be read in the same conversation.
+ **Reliable calculations:** the checks are done by software and explained by Claude.
+ **No custom connector needed:** it leaves that place free.
+ **Free for most accounts:** all features are included below the limit.
- **Setup in two places:** you need a working TrueClicks account first.
- **Not a campaign builder:** it improves existing campaigns.
overall: TrueClicks is the best first connector for an account that already runs campaigns. Choose Adspirer if you need to create new ones.
:::

::: tool opusg
best: Businesses that want clear guidance on Google access
Opus Growth connects ad platforms, analytics and website tools to Claude and other AI apps. It covers Google Ads and nine other ad platforms and has a verified listing in Claude's directory.
After you add it, ask Claude to connect Google Ads. You receive a sign-in link that's valid for one hour. The guide explains which access level you need and how to select a client account under a manager account. In Google Ads, it can review search terms, prepare negative keywords and create paused campaigns. Each edit appears as a preview that you confirm. Pro costs $49 a month and allows one Google Ads account.
* **Search term cleanup:** suggests exclusions and explains uncertain cases.
* **Related Google tools:** works with Analytics, Tag Manager and Merchant Center.
* **Preview before edits:** lists the campaign, action and new value.
+ **Detailed instructions:** helpful if you're new to access levels.
+ **Hosting in the EU:** servers are located in Germany.
+ **Unlimited requests:** use isn't counted in tasks.
- **One account on Pro:** more clients require the Agency plan at $99.
- **Paid after a week:** there's no permanent free version.
overall: Opus Growth fits a single business that wants to analyze and edit Google Ads with clear guidance. Agencies should compare the price with Markifact.
:::

::: tool markifact
best: Agencies that need separate access for each client
Markifact provides AI agents, automated workflows and MCP servers for marketing teams. It connects 14 ad platforms as well as Google Analytics, spreadsheets, stores and CRM systems.
Its main advantage in Claude is access control. You can create several servers and decide for each one which accounts it includes and whether it may edit them. For example, one server can read all client accounts, while another can edit a single account. Settings at a lower level can only restrict access further. The documentation also recommends leaving the writing tool on a confirmation setting. Each report or change uses one credit.
* **Multiple servers:** separate connections by client or purpose.
* **Read-only option:** blocks editing at the server level.
* **Workflows:** schedule the same analysis outside Claude.
+ **Precise permissions:** reduces the risk of editing the wrong client.
+ **Unlimited ad accounts:** the price doesn't grow with each client.
+ **Clear safety guidance:** the documentation covers Claude's own settings.
- **Costs from $79 a month:** Pro includes 3,000 credits and one seat.
- **Several settings to manage:** more than a single business needs.
overall: Markifact is the best choice here for agencies with strict client separation. A business with one Google account will find simpler options.
:::

::: tool supermetrics
best: Teams that already use Supermetrics for reporting
Supermetrics connects marketing data to spreadsheets, dashboards, data warehouses and AI assistants. It supports a large range of ad, analytics, store and CRM sources, and can manage campaigns on several ad platforms.
In Claude, you sign in, select your team and use the sources that are already connected. This makes it possible to compare Google Ads with web analytics or revenue data. It can create and edit campaigns too, and new ones are paused. If you belong to several teams, Claude stays with the one you selected at sign-in. To change it, disconnect and connect again.
* **Existing connections:** uses the data sources your team maintains.
* **Campaign management:** creates and updates campaigns from the chat.
* **Supermetrics Studio:** turns a question into a permanent dashboard.
+ **Consistent reporting:** Claude and your dashboards use the same source.
+ **No credits for chats:** questions in Claude don't use AI credits.
+ **Governance options:** approval rules and logs suit larger teams.
- **Small Starter plan:** two sources and two accounts per source, from $44 a month billed yearly.
- **One team per connection:** changing it takes a new sign-in.
overall: Supermetrics is an obvious choice if your company already pays for it. For Google Ads alone, Windsor.ai or TrueClicks costs less.
:::

::: tool windsor
best: Starting with reports and enabling edits later
Windsor.ai connects more than 350 marketing sources to AI assistants, spreadsheets and dashboards. Its native Claude connector gives access to Google Ads, analytics and store data.
Write actions are off at first. Each user has to enable them in Windsor's settings before Claude can use them. For Google Ads, the options include pausing campaigns and changing budgets, and an action that increases spend needs a second confirmation. After the 30-day trial, the free plan includes one source and one account, which is enough for a single Google Ads account.
* **Separate write setting:** controlled by each user in Windsor.
* **Combined questions:** compares ad results with Analytics or store data on paid plans.
* **Second confirmation:** applies to changes that raise spend.
+ **Safe default:** a new connection can only read.
+ **Affordable upgrade:** Basic costs $19 a month for three sources.
+ **Extensive documentation:** explains Claude's Auto and Manual modes.
- **No automatic advice:** you need to ask specific questions.
- **Limited free plan:** one source doesn't allow comparisons.
overall: Windsor.ai is a good choice for reporting with the option to edit later. For search term work, Opus Growth or Superscale offers more.
:::

::: tool paidsync
best: Several Google logins in one connection
PaidSync is an AI agent that audits accounts on 14 platforms and ranks fixes by the money they could save. It works in Claude, ChatGPT and its own app.
You can connect more than one Google login as well as manager accounts, and then select the accounts that Claude may see. Changes run as a preview by default. Deletions need a confirmation, and a budget change of more than half needs a second one. You can use 30 tasks a month for free. In Claude, a change uses one task and up to four look-ups share one.
* **Account selection:** hides accounts that Claude doesn't need.
* **Wasted spend analysis:** covers search terms, budgets and Performance Max.
* **Change log:** records edits and offers undo where possible.
+ **Extra protection for budgets:** large changes are confirmed twice.
+ **Several logins:** useful after a change of agency or company.
+ **Free plan with write access:** you can test the full process.
- **Task limits:** Plus costs $25 a month for 150 tasks.
- **One user on Plus and Pro:** teams need the $249 plan.
overall: PaidSync suits advertisers with accounts under different logins who want ranked recommendations. For unlimited requests, choose Opus Growth or Pipeboard.
:::

::: tool groas
best: Occasional work without a subscription
groas is an AI marketing agent for Google, Microsoft, Meta, Snapchat, LinkedIn and ChatGPT Ads. It also covers SEO, landing pages and competitor research, and runs through Claude and other assistants.
You connect Google Ads in the groas dashboard first and then add the connector from Claude's directory. The sign-in page has a box that allows changes, and it's empty by default. To change this later, remove the connector and sign in again. You pay with credits, starting at $10 for 100, and see the price before a job. In a team, only authorized people can link an assistant.
* **Access choice at sign-in:** read-only unless you tick the box.
* **Autopilot:** adjusts bids, budgets and keywords within your limits.
* **Landing page work:** changes pages to match the ad.
+ **No monthly fee:** months without use cost nothing.
+ **Cost shown in advance:** you approve each paid job.
+ **More than ads:** SEO and pages use the same balance.
- **Card required:** you need one on file before you begin.
- **New sign-in for edits:** permissions can't be changed in the chat.
overall: groas is practical if you only work on Google Ads a few times a month. Daily users should choose a flat plan.
:::

::: tool adspirer
best: Building new Google campaigns from Claude
Adspirer is an AI agent for planning, creating and monitoring campaigns on Google, Meta, TikTok, LinkedIn, Amazon and ChatGPT Ads. Its website lists it in Claude's directory, and it can also be added by server address.
You link the ad accounts on Adspirer's website, not in the chat. If Claude reports no account, check that page first. Adspirer also provides a skill, a file with instructions that you upload to Claude, so that it follows the right order when it researches keywords and builds a campaign. New campaigns are left paused. The free plan includes 15 tasks a month, and a new Google campaign uses 8 to 12.
* **Keyword research:** returns volume, competition and cost estimates.
* **Claude skill:** guides Claude through multi-step tasks.
* **Campaign creation:** covers Search and Performance Max.
+ **Structured process:** ads are checked before the campaign is created.
+ **Free test:** one campaign fits in the monthly allowance.
+ **Available beyond Claude:** also works in ChatGPT, Slack and email.
- **Accounts linked separately:** setup continues on another website.
- **Limited tasks:** frequent analysis uses them quickly.
overall: Adspirer is the strongest option here for creating Google campaigns from Claude. For audits of existing campaigns, use TrueClicks.
:::

## Connectors you add by address

On Claude Free, you can use one of these at a time.

::: tool superscale
best: Reviewing search terms and creating image ads
Superscale is an AI tool for creative strategy, ad production and media buying on Google and Meta. It works in Claude, ChatGPT and Grok and connects to Analytics, Search Console and Shopify.
You add `https://mcp.superscale.ai/mcp`, sign in and provide your website so that it can learn your brand. In Google Ads, it reads search terms and impression share and prepares negative keywords. Each change appears as a card that you publish or skip. If your Google login can't edit, the card asks you to reconnect. A new connection loads the last 30 days first, and older data follows.
* **Change cards:** present each edit in the chat for a decision.
* **Search term analysis:** identifies terms to exclude.
* **Image ads:** produces assets for Performance Max and social campaigns.
+ **Easy to review:** you see each change separately.
+ **Daily free credits:** three a day without a card.
+ **Creative and data together:** useful for Google campaigns that need images.
- **Delayed history:** a yearly report isn't available on the first day.
- **Uses the custom connector:** Claude Free users can't add another one.
- **Credits limit analysis:** an audit costs more than one day's free credits.
overall: Superscale works well for small teams that need search term work and new images. For pure reporting, a directory connector is simpler.
:::

::: tool pipeboard
best: Covering all ad platforms with one custom connector
Pipeboard is an MCP service that connects Claude to 11 ad platforms. It has more than 700 tools and gives detailed access to Google Ads campaigns, keywords, bids and assets.
It offers separate addresses for each platform and one for all of them: `https://ads.mcp.pipeboard.co/`. Use the combined address on Claude Free, and keep the final slash. If you add `?read_only=true`, the connection offers no editing tools. Most requests need an account ID, so include it in your message. The free plan has two ad accounts and 30 tool runs a week.
* **Combined address:** one connector for every supported platform.
* **Read-only version:** removes writing tools from Claude's list.
* **Detailed editing:** manages keywords, bids and campaign settings.
+ **Best use of one custom connector:** adding platforms doesn't require another.
+ **Paused Google campaigns:** new ones wait for your review.
+ **Unlimited runs from $29.90:** suitable for daily work.
- **Account IDs required:** less convenient if you manage many accounts.
- **Small free allowance:** one question can use several runs.
overall: Pipeboard is the best custom connector for experienced advertisers with several platforms. Beginners may prefer a tool that suggests what to do.
:::

::: tool mango
best: Small businesses with a simple Google Search campaign
Punchy Mango is an AI agent for ads on ten platforms that works in Claude, ChatGPT and Cursor (now Grok Build). It checks accounts, proposes changes, creates campaigns and produces ad creative.
Add `https://punchymango.com/mcp` as a custom connector, sign in with your email and a six-digit code, and ask Claude to connect Google Ads. It looks for rejected ads, broken links, tracking problems and wasted spend, and then proposes corrections for your approval. On Google, it creates Search campaigns only. It works on Claude Free, and its own free plan includes one ad account and 15 tasks a month.
* **Account review:** lists problems with a suggested fix.
* **Budget protection:** the daily limit starts at $50, and only you can raise it.
* **Other platforms included:** the same connector covers Meta, Microsoft and seven more.
+ **No cost to start:** both Claude and the connector have a free plan.
+ **Approval for each change:** independent of Claude's permission settings.
+ **Paused campaigns:** you turn them on after your review.
- **No search term management:** negative keywords and search reports aren't supported.
- **No bid strategy changes:** advanced accounts need another tool.
- **Limited data window:** results go back up to 90 days.
overall: Punchy Mango suits a small business that wants regular checks of a simple account. If search terms and bidding matter to you, choose Pipeboard, Superscale or Opus Growth.
:::

## Local server

::: tool googlemcp
best: Developers who want a direct connection to Google
Google's Ads MCP server is open source software that connects an AI assistant to the Google Ads API. It covers Google Ads only and is mainly intended for analysis.
You run it on your own computer with the Claude desktop app. Setup requires Python 3.11 or later, a Google Cloud project with the Google Ads API enabled and the gcloud tool. Developer tokens were discontinued in September 2026, but your project still needs the right access level for live accounts. The server can add assets, labels and negative keywords after a confirmation. It can't change budgets, bids or campaigns.
* **Detailed queries:** Claude can request almost any field in the account.
* **Propose and confirm:** checks a change before it's committed.
* **Read-only setting:** disables the few writing tools.
+ **No additional company:** data goes from Google to your computer and Claude.
+ **Free and public code:** your team can review it.
+ **Low risk for campaigns:** budgets can't be changed.
- **Technical installation:** requires command-line experience.
- **Tied to one computer:** unless you host it yourself, there's no mobile access.
overall: Google's server is a good fit for developers who analyze Google Ads. Without technical experience, use a directory connector.
:::

## Which connector should you choose?

- **You want an audit:** TrueClicks.
- **You want to build campaigns:** Adspirer.
- **You manage clients:** Markifact.
- **You need search term work:** Opus Growth or Superscale.
- **You use several platforms on Claude Free:** Pipeboard's combined address.
- **You have one small account and no budget for software:** Punchy Mango or PaidSync's free plan.
- **You only need reports:** Windsor.ai.
- **You want no vendor in between:** Google's own server.

If your team uses ChatGPT, the steps are different. They're described in our guide to [connecting Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt).

## FAQ

### Can I connect Google Ads to Claude for free?

Yes. Claude's free plan supports directory connectors and one custom connector. TrueClicks, Windsor.ai, PaidSync, Adspirer, Superscale, Pipeboard and Punchy Mango have free plans with different limits.

### Can Claude edit my Google Ads campaigns?

It can if the connector has writing tools and your Google login has at least Standard access. Set those tools to Always ask, so that you confirm each action. With a read-only login, Google rejects every edit.

### Do I need a Google Ads developer token?

Not for the ready-made connectors. Developer tokens are no longer used since September 2026. For Google's own server, you need a Cloud project with the Google Ads API enabled and an approved access level for live accounts.

### Does the connection work in the Claude mobile app?

Directory and custom connectors do after you've set them up in a browser. A local server only works with the desktop app on the computer where it's installed.

### Does Claude see all accounts under my manager account?

That depends on the connector and on what you select during sign-in. Give it only the client accounts it needs, and state the customer ID in each request.
