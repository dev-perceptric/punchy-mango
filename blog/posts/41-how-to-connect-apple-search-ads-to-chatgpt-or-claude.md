---
title: How to connect Apple Search Ads to ChatGPT or Claude
keyword: connect apple search ads to chatgpt
kind: How to
live: 2027-01-07T23:38:00Z
desc: Connect Apple Search Ads to ChatGPT or Claude step by step, prepare for Apple's API change on January 26, 2027, and compare 11 tools.
---
Connecting Apple Ads, formerly Apple Search Ads, to ChatGPT or Claude lets you review App Store campaigns by asking questions. You can compare the cost per install by country, find search terms without installs or identify keywords that should have their own bid.

Apple doesn't provide an official MCP server for its ad platform, so you need a tool from another company. There's also a technical deadline to consider: Apple will retire its Campaign Management API on January 26, 2027. Any tool that hasn't moved to the replacement, the Apple Ads Platform API, will stop working on that date.

This guide explains the required Apple role, both connection methods and the first reports to request. It then compares 11 tools. The details are taken from Apple's help pages and the providers' documentation and price lists, checked in December 2026.

## What you need

- **An Apple Ads Advanced account:** Apple Ads Basic doesn't offer API access.
- **The right role:** only an Account Admin can invite an API user. For Sign in with Apple, you need to be an Account Admin or a Campaign Group Manager.
- **A tool that uses the new API:** ask the provider to confirm that it supports the Apple Ads Platform API.
- **An AI plan that accepts the tool:** Claude Free includes one custom connector, and tools from Claude's directory don't count toward it. In ChatGPT, custom MCP servers are available on the web for Business, Enterprise and Edu, while the plugin directory is open to every plan.

You also have to decide how much access the tool receives. Read-only access is sufficient for all the reports in this guide, and it's the safest choice for the first few weeks.

## Step 1: Check which connection method your tool uses

Apple supports two methods, and most tools offer only one of them.

| | Sign in with Apple | API user and key |
|---|---|---|
| Who sets it up | Account Admin or Campaign Group Manager | Account Admin invites the user |
| Technical work | Sign in and approve | Copy one key and three IDs |
| Access levels | Read and Write, Read Only, Limited Access | API roles with the same types of access |
| Examples | Opus Growth, Supermetrics | AdPilot, Porter, Hermoso |

One restriction applies to Sign in with Apple. Each Account Admin or Campaign Group Manager can approve only one third-party provider per Apple Ads account at a time. If you want to compare two such tools, you'll need a second authorized person or have to revoke the first approval.

## Step 2: Connect with Sign in with Apple

1. Open the connection or authorization page in your chosen tool and click **Sign in with Apple**.
2. Sign in as an Account Admin or Campaign Group Manager.
3. Select the Apple Ads account the tool may use.
4. Choose the access level. **Read Only** allows reports, **Read and Write** also allows changes, and **Limited Access** restricts the tool to certain campaign groups.
5. Confirm the access and return to the tool.

If your tool supports this method, you can skip step 3.

## Step 3: Connect with an API user

This method takes longer but doesn't require programming. Your tool creates the key, and you register it with Apple.

1. Sign in to Apple Ads as an Account Admin and open **Account Settings**, then **User Management**.
2. Invite a user and select an API role. **API Account Read Only** is suitable for reports, and **API Account Manager** allows changes. There are two limited roles for specific campaign groups.
3. Open the invitation and accept it with the Apple Account that uses the same email address.
4. In your tool, generate a key pair and copy the complete public key, including its first and last line.
5. Sign in to Apple Ads as the new API user. Open **Account Settings** and then **API**, and paste the public key.
6. Copy the **Client ID**, **Team ID** and **Key ID** that Apple displays, and enter them in the tool.

Use a separate Apple Account for the API user instead of your own admin login. Don't change this user to a role without API access later, because Apple then revokes the connection.

## Step 4: Add the tool to Claude or ChatGPT

**In Claude**

1. Open **Customize** and then **Connectors**.
2. Search the directory for your tool. If it isn't listed, choose **Add custom connector** and enter its server address.
3. Sign in to the tool and approve access.
4. In a new chat, open the plus menu and turn the connector on.

**In ChatGPT**

1. Open **Plugins** and look for the provider's name.
2. If it isn't in the directory and your plan supports custom servers, select the plus button and **Add custom MCP server**.
3. Enter the address, choose OAuth and sign in.
4. In a chat, type @ and select the tool.

Our guide to [connecting Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt) describes these screens and plan limits in more detail.

## Step 5: Run a first account review

Begin with a report-only request. It also shows you what the tool can and can't access.

::: prompt Apple Ads account review
Only read data. Don't change bids, budgets or keywords.

1. List all campaigns with country, daily budget and status.
2. For the last 30 complete days, show spend, taps, installs and cost per install by campaign. State whether installs are tap-through or total.
3. Group the results into brand, competitor, category and Search Match.
4. List search terms with at least 5 installs that aren't exact match keywords.
5. List search terms with more than 30 taps and no installs.
6. Show how much spend belongs to low volume terms.
:::

Compare the total spend with Apple Ads for the same dates and time zone. Continue only when both numbers match.

## Step 6: Interpret the numbers correctly

Apple's reports use several terms that can lead to wrong conclusions.

- **Low volume terms:** Apple doesn't show the wording of searches with very few impressions. It groups them together, and no tool can reveal the individual terms. A weekly report for these terms was added to the new API in December.
- **Tap-through and view-through installs:** a tap-through install follows a tap on the ad. A view-through install follows an impression. The cost per install is lower if both are included.
- **New downloads and redownloads:** a redownload comes from a person who already had the app. Separate the two when you calculate the cost of a new customer.
- **Search Match:** Apple selects these searches automatically. Report them separately from the keywords you chose.
- **Impression share:** this shows how often your ad appeared compared with the available impressions. Several tools don't support the report.

## Step 7: Improve your keywords every week

A common Apple Ads structure uses Search Match and broad match to discover searches and exact match to control bids. The weekly task is to move successful terms into the exact match campaign and exclude them from discovery.

::: prompt Weekly keyword review
Use the last 14 complete days.

Find search terms from Search Match and broad match that produced at least 3 installs below my target of [cost per install].

For each term, suggest an exact match keyword, a starting bid and the negative keyword needed in the discovery campaign. Show the data behind each suggestion and wait for my approval before you change anything.
:::

These additional questions are useful once the basics are correct:

- "Installs fell while taps stayed stable. Which product page did the affected ads use?"
- "How much do I spend on searches for my own app name, and what is my impression share there?"
- "Which countries have a cost per install at least 30% below the average?"
- "What does a paying subscriber cost by campaign?" This requires a tool that also has access to your revenue data.

## Common problems

- **The API tab is missing:** you're probably signed in as the admin. Sign in with the account that has the API role.
- **The invitation stays open:** the email address of the invitation and the Apple Account have to match exactly.
- **An app or campaign isn't visible:** the API user may have a limited role. Check the campaign groups assigned to it.
- **Reports work but changes fail:** the role is read-only, or your plan with the tool doesn't include editing.
- **Results differ from Apple Ads:** compare the time zone, exclude the current day and check the type of installs.
- **The connection stops after January 26:** the tool probably still used the old API. Contact the provider for an update.

To remove access, open **Account Settings** and the **API** tab in Apple Ads. Select the provider and choose **Revoke Access** from the Actions menu. For an API user, delete the client or remove the user.

## 11 tools that connect Apple Search Ads

The table shows what we found about the new API. "Ask first" means that the public information we read didn't confirm the change.

::: names
:::

| Tool | Best for | Starting price | Can change campaigns | New Apple API |
|---|---|---|---|---|
| Adapty | Subscription revenue | Free under $5,000 app revenue | Yes | Ask first |
| AdPilot | Independent developers | Free, then $29 a month | Yes, on paid plans | Yes |
| Opus Growth | Easy sign-in | $49 a month | Yes | Yes |
| Porter Metrics | Free access with editing | Free, then $15 an account | Yes | Not yet, as of December 24 |
| Hermoso | Reports in Google Sheets | Free for 30 days, then $29 | Yes | Ask first |
| Synter | Apps on several ad platforms | Free reads, then $20 a month | Yes | Ask first |
| Punchy Mango | Apple with social campaigns | Free, then $29 a month | Yes | Ask first |
| Supermetrics | Company-wide reports | $44 a month, billed yearly | No | Ask first |
| Windsor.ai | A simple free report | Free, then $23 a month | No | Ask first |
| Coupler.io | Reports by country | Free, then $32 a month | No | Ask first |
| Markifact | Scheduled reports | $79 a month | No | Ask first |

## Tools for app businesses

These two products connect advertising with subscriptions and revenue.

::: tool adapty
best: Subscription apps that set bids based on revenue
Adapty provides subscription infrastructure, paywalls and analytics for mobile apps. Its Ads Manager adds Apple Ads campaigns to the same platform, so developers and marketing teams can use one source of data.
The main advantage is that campaigns, ad groups and keywords are linked to installs, trials, subscriptions and revenue. This helps you to identify a keyword with a high cost per install but many paying users. You can manage campaigns through an AI connection or install Adapty's Apple Ads skills in Claude Code and Codex. Rules can adjust bids and budgets toward a target CPA or ROAS. Changes affect the live account, so keep the confirmation in your AI app turned on. To use the complete revenue data, your app needs Adapty's subscription setup.
* **Revenue by keyword:** shows more than installs and taps.
* **Bid and budget rules:** follow your target cost or return.
* **Single-keyword ad groups:** can be created from existing search terms.
* **Product page tests:** connect ads with suitable paywalls and offers.
+ **Strong subscription data:** suitable for decisions based on customer value.
+ **Free for small apps:** the platform has no fee below $5,000 of monthly revenue.
+ **Complete campaign editing:** includes keywords and negatives.
- **Significant setup:** moving subscriptions requires work in the app.
- **Two fees after the free stage:** 1% of tracked revenue plus 3.5% of ad spend for Ads Manager.
overall: Adapty is the best choice for subscription apps that already use it or plan a new setup. For ad data alone, AdPilot is easier to add.
:::

::: tool adpilot
best: Independent developers and small app studios
AdPilot is a hosted MCP server made exclusively for Apple Ads. It connects your campaigns with RevenueCat and works in ChatGPT, Claude, Cursor, GitHub Copilot, Codex and Grok.
It offers about 40 tools for tasks such as finding wasted spend, checking campaigns that don't deliver and comparing bids. Its documentation confirms that every workspace uses the Apple Ads Platform API. You connect through an API user. On paid plans, the assistant can add keywords, change bids and create campaigns immediately within limits you define, without another approval in AdPilot. These limits include a monthly spending ceiling, a maximum bid change and protected keywords. RevenueCat proceeds are shown for the whole app, not for each campaign.
* **Change evaluation:** compares results before and after an edit.
* **Protected terms:** prevent important keywords from being paused or excluded.
* **Rollback:** reverses many supported changes.
* **Prepared skills:** guide weekly reviews, launches and bid work.
+ **Ready for the API change:** no new key or role is required.
+ **Useful free plan:** one app with read-only analysis and 30 days of history.
+ **Fixed price:** there's no percentage of ad spend.
- **No separate approval step:** set conservative limits before you allow changes.
- **Manual key setup:** Sign in with Apple isn't supported.
overall: AdPilot is the strongest specialist for one to three apps, especially with RevenueCat. Larger companies may prefer a platform with formal approvals.
:::

## Tools that can manage Apple campaigns

::: tool opusg
best: Complete campaign management with a simple login
Opus Growth connects ten ad platforms, analytics and website tools with Claude, ChatGPT, Grok and other AI apps. It's a hosted service for businesses and agencies.
It states that its connection uses the Apple Ads Platform API and supports Sign in with Apple. You therefore don't have to create keys or copy IDs. The available data includes impression share, search popularity, Apple's recommendations, rejection reasons, custom product pages and ads on Apple Maps. New campaigns, ad groups and ads are created paused, and each level has to be activated. Only an Account Admin or Campaign Group Manager can complete the connection, so involve that person before the seven-day trial starts.
* **Impression share reports:** show missed demand for important keywords.
* **Search popularity:** supports keyword selection.
* **Custom product pages:** can be analyzed with their campaigns.
+ **Quick authorization:** requires no technical setup.
+ **Broad Apple coverage:** includes reports several competitors don't provide.
+ **No request limit:** weekly and daily reviews are included.
- **No permanent free plan:** Pro costs $49 a month.
- **No subscription revenue:** you can't evaluate keywords by paying users alone.
overall: Opus Growth is the most convenient option for detailed Apple Ads work. Developers who need RevenueCat data should compare AdPilot.
:::

::: tool porter
best: Managing up to three accounts at no cost
Porter Metrics connects more than 40 marketing sources with AI assistants, Google Sheets and Looker Studio. It's used for reports, but it can also edit campaigns on several platforms.
For Apple, it reads campaigns, keywords and search terms and can add keywords and campaign negatives, change budgets and set default bids. New campaigns start paused. It can't edit or pause an existing keyword, read impression share or create ads. The API deadline is particularly important here. Porter's page, updated on December 24, 2026, says that it still uses the Campaign Management API and mentions the shutdown date. Ask for confirmation of the change before you build a workflow on it.
* **Search term reports:** support weekly keyword work.
* **Download types:** separate new downloads from redownloads.
* **Google Sheets export:** updates a shared report.
+ **Editing on the free plan:** includes three connected accounts.
+ **Clear documentation:** lists supported and unsupported actions.
+ **Claude directory listing:** doesn't use the free plan's custom connector.
- **Old API at the last check:** this is a real risk after January 26.
- **Limited keyword editing:** existing bids for keywords have to be changed in Apple Ads.
overall: Porter Metrics offers the best free feature set, provided it completes the API change. Until then, use it for tests and reports.
:::

::: tool hermoso
best: Small teams that analyze Apple Ads in spreadsheets
Hermoso is a marketing agent for creatives, social media, email and ad management. It works in ChatGPT, Claude and other MCP clients and supports 16 ad platforms.
Its Apple Ads connection has 44 functions, including bulk keywords, negatives, budget orders, search popularity and impression share. Reports can be written to a Google Sheet, where you can sort a long keyword list and return the result to the assistant. The connection uses an API user, and the setup guide explains each Apple screen. Managing ads and reading reports normally don't use credits. Credits are mainly needed for images, videos and research. The free plan ends after 30 days.
* **Bulk keyword work:** adds long lists and distributes them across ad groups.
* **Spreadsheet reports:** store results outside the chat.
* **Apple Maps ads:** supported for eligible locations.
+ **Wide range of Apple functions:** useful beyond basic reports.
+ **Ad work without credits:** costs remain predictable.
+ **Low paid price:** Starter is $29 a month.
- **Very broad product:** many functions are unrelated to app advertising.
- **Temporary free plan:** you have to subscribe or buy credits after a month.
overall: Hermoso is good value for teams with large keyword lists. If you want a focused tool, choose AdPilot.
:::

::: tool synter
best: App teams that also advertise on Google and Meta
Synter connects AI assistants with more than 30 ad platforms. Teams can use its MCP server, a plugin or its own workspace to review and manage campaigns.
For an app business, the benefit is a comparison of Apple Ads with installs from Google, Meta or TikTok. Account analysis has no charge. The Solo plan at $20 a month adds changes, and new campaigns remain paused until you approve them. When its Apple page was last reviewed for this guide, it referred to Apple's old Campaign Management API. The page may not reflect the current software, so request a written answer before you subscribe.
* **Channel comparison:** shows app campaigns from several platforms.
* **Paused campaign drafts:** allow a review before spending starts.
* **Granular permissions:** separate reading from editing.
+ **Free analysis:** suitable for a longer test.
+ **Low monthly price:** editing costs less than with most competitors.
- **Unclear API status:** check it before January 26.
- **Not specialized in apps:** subscriptions and paywalls aren't part of the product.
overall: Synter is a good option if Apple is one part of a larger media plan. Confirm the API support first.
:::

::: tool mango
best: App teams that combine App Store search with social ads
Punchy Mango is an AI ad agent for ten platforms, including Apple Ads, Meta, TikTok and Snapchat. It works in Claude, ChatGPT and Cursor (now Grok Build).
It can compare spend, installs and cost per result across channels for up to 90 days. For Apple, it creates paused App Store search campaigns with your app, a list of keywords and one maximum bid. It can also pause campaigns and change budgets after your approval. The same conversation can produce images, videos and voiceovers for your social ads. It isn't suitable for the weekly keyword process in step 7, because it can't read search terms or add negatives. It also has no connection to subscription revenue.
* **Cross-channel results:** compare Apple with TikTok, Meta and Snapchat.
* **Basic campaign setup:** needs only an app, keywords and a bid.
* **Creative production:** offers 29 models and shows the price first.
+ **Approval for each change:** no edit is made automatically.
+ **Daily spending limit:** only you can raise it.
+ **Free plan:** 15 monthly tasks are enough for a regular check.
- **No search term work:** detailed optimization requires another tool.
- **No impression share or revenue:** Apple reports are limited to basic results.
overall: Punchy Mango is useful for small app teams that manage several channels. For Apple Ads alone, Opus Growth and AdPilot offer much more depth.
:::

## Tools for reports only

These products don't change Apple campaigns.

::: tool supermetrics
best: Companies that already use it for marketing reports
Supermetrics transfers marketing data to AI chats, spreadsheets, dashboards and data warehouses. Analysts and larger marketing teams use it to work with consistent numbers across channels.
Its Apple connection supports Sign in with Apple as well as API credentials. It provides 117 fields, which is sufficient for detailed reports by campaign, ad group, keyword and country. You can ask Claude or ChatGPT to mark weeks with an unusual tap-through rate or place Apple costs next to other channels. Campaign changes aren't available for Apple. Starter includes one user and two data sources, so Apple and one other platform already use the allowance.
* **Detailed field list:** supports custom reports.
* **Combined channel data:** compares Apple with other ad costs.
* **Data destinations:** sends the same report to Sheets or a dashboard.
+ **Both Apple login methods:** fits different company policies.
+ **Suitable for analysts:** provides documented fields and repeatable queries.
- **Expensive for one channel:** Starter costs $44 a month, billed yearly.
- **No campaign management:** changes have to be made in Apple Ads.
overall: Supermetrics makes sense if your company needs its other reports too. For one app, a free tool is a better start.
:::

::: tool windsor
best: Testing AI reports with one Apple Ads account
Windsor.ai connects more than 350 marketing and business sources with AI assistants, spreadsheets, databases and dashboards. It offers a native connector for Claude and an app for ChatGPT.
Its free plan supports one data source and one account with 30 days of history. This covers basic questions about spend, installs and cost per install, but not a comparison with last year. Windsor.ai can edit campaigns on some platforms, including Google, Meta and TikTok. We didn't find Apple in its list of supported actions, so plan for reports only. On a paid plan, you can add app analytics or revenue data from another source.
* **Natural language reports:** answer simple questions about results.
* **Large source library:** adds analytics, CRM and store data.
* **Spreadsheet and dashboard export:** uses the same connection.
+ **Free after the trial:** sufficient for one small account.
+ **Low upgrade cost:** Basic is $23 a month for three sources, or $19 billed yearly.
- **Short history on the free plan:** long-term trends aren't visible.
- **No Apple changes found:** you need the Apple Ads console for edits.
overall: Windsor.ai is a sensible test for people who only want to ask questions. Choose AdPilot's free plan if you also need waste analysis.
:::

::: tool coupler
best: Comparing keywords and search terms by country
Coupler.io collects data from more than 400 business sources and sends it to spreadsheets, dashboards and AI apps. The assistant works with a stored copy and has no direct access to the ad account.
Its Apple Search Ads source includes campaign, ad group, ad, keyword and search term reports. Several of them are available by country, which helps to find a keyword that performs well in one market but poorly in another. You can also combine ad costs with App Store income in one data set. First, you create a data flow and select the report, dates and dimensions. The free plan requires a manual refresh.
* **Country reports:** cover keywords, search terms and ads.
* **Data preparation:** filters and combines fields before the AI uses them.
* **Automatic updates:** refresh the data on paid plans.
+ **Safe data access:** the AI can't modify campaigns.
+ **Useful for international apps:** shows differences hidden by an average.
- **Additional setup:** each report needs a data flow.
- **Not live:** answers depend on the last refresh.
overall: Coupler.io is well suited to teams that compare many countries. For quick questions about one market, Windsor.ai is simpler.
:::

::: tool markifact
best: Agencies that send Apple reports automatically
Markifact combines AI agents, reports and workflows for 14 ad platforms and many other marketing sources. Agencies use it to repeat the same work for several clients.
Its documentation lists account selection and reporting for Apple Ads, but no changes. The advantage is the workflow function. A scheduled process can retrieve installs and cost by country every Monday, write a summary and send it to Slack or email. The same workflow can include data from Google or Meta. Each report uses a credit, and the Pro plan contains 3,000 credits a month with one seat.
* **Scheduled workflows:** deliver reports without a new prompt.
* **Several destinations:** include Slack, email, Sheets and Slides.
* **Client agents:** keep accounts and instructions separate.
+ **Unlimited accounts:** suitable for agencies with several apps.
+ **Consistent reports:** each client receives the same structure.
- **Basic Apple connection:** campaign work isn't available.
- **High price for Apple alone:** Pro costs $79 a month.
overall: Markifact is worthwhile if you need automated reports on several platforms. A single app team should choose a less expensive option.
:::

## Which tool should you choose?

- **For a connection that's ready for the deadline:** AdPilot or Opus Growth. Both state that they use the new Apple API.
- **For subscription apps:** Adapty if it manages your subscriptions, or AdPilot if you use RevenueCat.
- **For free campaign editing:** Porter Metrics, after it confirms the API change.
- **For large keyword lists:** Hermoso.
- **For several ad platforms:** Punchy Mango if you also need creatives, or Synter if you want finer permissions.
- **For reports only:** Windsor.ai for one account, Coupler.io for many countries, Supermetrics or Markifact for larger reporting systems.

After January 26, request yesterday's spend and compare it with Apple Ads. If the report fails or is empty, check the API status before you change any settings.

## FAQ

### Does Apple have an official MCP server for Apple Ads?

No. We found no official Apple Ads server for ChatGPT or Claude. Apple provides the Apple Ads Platform API, which outside tools and developers can use to build their own connections.

### What happens to Apple Ads tools on January 26, 2027?

Apple retires the Campaign Management API on that date. Tools that still use it will lose access. The Apple Ads Platform API uses the same type of sign-in and the same API roles, so your existing API user may remain valid.

### Can ChatGPT change my Apple Ads bids?

Yes, if the connected tool supports it and your Apple role allows changes. AdPilot, Opus Growth, Adapty and Hermoso offer bid management. In ChatGPT, write access through custom servers also depends on your plan.

### Can I connect more than one tool?

Yes, but there's a limit for Sign in with Apple. Each Account Admin or Campaign Group Manager can approve one provider per account at a time. Tools that use a separate API user follow a different process.

### Which Apple role is best for reports?

Use API Account Read Only for an API user or select Read Only during Sign in with Apple. If a team member or agency needs only part of the account, use limited access for the relevant campaign groups.
