---
title: 13 best Meta Ads MCP servers, including Meta's own
keyword: best meta ads mcp server
kind: Best tools
live: 2027-01-05T01:35:00Z
desc: Compare 13 Meta Ads MCP servers for Facebook and Instagram, from Meta's official beta to hosted tools and open source projects, with features, limits and prices.
---
A Meta Ads MCP server gives ChatGPT, Claude or another AI assistant access to your Facebook and Instagram campaigns. You can request reports, investigate rising costs or prepare new ads in a conversation instead of working through several Ads Manager screens.

Meta offers an official server, but it's still in open beta and not enabled for every ad account. Independent services and open source projects provide alternatives, and some include functions that Meta's server lacks, such as bulk edits, store data or creative production.

This guide compares 13 options. We used Meta's developer documentation, public code repositories and each provider's product and pricing pages, last reviewed in December 2026.

## What can a Meta Ads MCP server do?

The server translates a request from your AI assistant into actions that Meta's Marketing API understands. Depending on the product, it can:

- report results by campaign, audience, placement or creative
- identify ads with high frequency or declining results
- create campaigns, ad sets and ads
- change budgets, schedules and status
- check the Meta pixel and server-side events
- manage catalogs, audiences, lead forms and tests

No server supports every function to the same extent. The number of tools alone is therefore less important than the tasks you perform regularly.

## What should you look for?

- **Account access:** Meta enables its own server gradually. Independent servers usually work with any ad account your login can manage.
- **Paused creation:** new campaigns, ad sets and ads should remain inactive until you've checked them.
- **Copy and bulk functions:** these are important if you test the same ad with many audiences.
- **Advantage+ creative settings:** Meta can automatically modify images, text or music. A server should show or control these options.
- **Tracking checks:** a campaign analysis is only useful if purchases and leads are recorded correctly.
- **Credentials:** hosted services use a Facebook sign-in. Self-hosted projects need your own Meta access token, which you have to store and renew.

Meta states that using its MCP server isn't by itself likely to cause an account restriction. You're still responsible for the ads, so review claims, targeting and special ad categories before publication.

## 13 best Meta Ads MCP servers

::: names
:::

| Server | Type | Creates campaigns | Notable function |
|---|---|---|---|
| Meta Ads MCP server | Official, hosted | Yes | Budget rules enforced by Meta |
| Pipeboard | Hosted | Yes | Duplication and bulk edits |
| Superscale | Hosted | Yes | Store data and creative production |
| Opus Growth | Hosted | Yes | Placement previews |
| AdKit | Hosted | Yes | Visual drafts and competitor ads |
| Punchy Mango | Hosted | Yes | AI creatives and required approval |
| Markifact | Hosted | Yes | Catalog ads and workflows |
| Windsor.ai | Hosted | Yes | Low-cost reporting |
| groas | Hosted | Yes | Prepaid credits |
| Madgicx | Hosted | No | Creative and match quality data |
| ArmaVita | Open source | Yes | Change plans before edits |
| meta-ads-mcp by mikusnuz | Open source | Yes | 134 tools with a simple installation |
| Meta Ads Analyzer | Open source | No | Analysis guides for Claude Code |

## Meta's official server

::: tool metamcp
best: Eligible advertisers who want direct access and strict account rules
The Meta Ads MCP server is hosted by Meta and covers Facebook and Instagram advertising. It supports reports, campaigns, creatives, audiences, catalogs, conversion signals, tests and activity history through ChatGPT, Claude and other AI apps.
Its most important safeguard is located in Meta Business Suite. Administrators can prevent AI tools from creating campaigns or editing budgets and can set a maximum amount. Meta applies these rules even if a user approves a request in the chat. The published tool list doesn't include duplication or bulk edits, which limits it for high-volume testing. If the connection returns `is_ads_mcp_enabled: false`, the ad account hasn't been enabled yet.
* **A/B tests and lift studies:** measures the effect of ads and variations.
* **Signal health:** evaluates datasets and event quality.
* **Catalog management:** adds products and diagnoses feed problems.
* **Activity log:** shows previous changes to the account.
+ **Rules at platform level:** settings apply to every connected assistant.
+ **Direct connection:** no additional advertising provider handles the data.
+ **Specialized Meta functions:** supports partnership ads and lift studies.
- **Limited availability:** access can't be requested directly.
- **Permissive initial settings:** an administrator should restrict actions first.
- **Only Meta data:** other channels and store revenue aren't included.
overall: Use Meta's server if your account has access and you mainly advertise on Meta. Choose Pipeboard if you need to duplicate or edit many ads.
:::

## Hosted servers for campaign management

::: tool pipeboard
best: Experienced advertisers with extensive testing
Pipeboard is a hosted service for connecting ad accounts to ChatGPT, Claude and other MCP clients. Its Meta server contains more than 130 tools and works with the accounts available to your Facebook login.
It's particularly efficient for repeated work. You can duplicate a campaign, ad set or ad and then change its audience, budget or creative. The Premium plan also supports bulk edits for up to 200 items. These functions aren't included in Meta's official tool list. In addition, Pipeboard can manage comments and Messenger conversations. New objects are paused by default, but updates to active ads take effect immediately after execution.
* **Duplication:** copies existing structures for new tests.
* **Bulk updates:** changes status or budgets for many ads.
* **Creative management:** uploads media and builds ad variations.
* **Comment tools:** reads and answers comments on ads.
+ **Works without Meta's beta:** access depends on normal account permissions.
+ **Detailed controls:** supports most tasks of an active media buyer.
+ **Free entry:** 30 weekly runs allow a basic evaluation.
- **Advanced functions cost more:** duplication begins on Pro and bulk edits on Premium.
- **Little automatic strategy:** you have to provide clear testing instructions.
overall: Pipeboard is the strongest independent server for experienced Meta advertisers. Small businesses that need finished creatives should compare Superscale or Punchy Mango.
:::

::: tool opusg
best: Reviewing every ad placement before publication
Opus Growth connects AI assistants to Meta, nine other ad platforms and several website tools. It's intended for marketing teams that prefer guided actions and confirmations.
Its Meta workflow includes previews for Feed, Stories, Reels and other placements. This helps identify cropped text or an unsuitable image before activation. Advantage+ creative changes remain disabled unless you request them. You can also create pixel audiences, instant forms and A/B tests, and declare special ad categories during setup. Lead submissions aren't available in the chat, so they have to be collected in Ads Manager or a connected system.
* **Placement previews:** displays the ad in different formats.
* **Instant form creation:** prepares forms for lead campaigns.
* **Campaign tests:** compares two versions under controlled conditions.
+ **Careful default settings:** automatic creative edits are opt-in.
+ **Paused campaigns, ad sets and ads:** all levels can be checked.
+ **Unlimited users:** the subscription doesn't charge per teammate.
- **No access to submitted leads:** follow-up needs a separate process.
- **Paid after seven days:** Pro costs $49 a month.
overall: Opus Growth is recommended for teams that value detailed previews. High-volume testers will work faster with Pipeboard's copy and bulk functions.
:::

::: tool adkit
best: Teams that create and review many ad variations
AdKit combines an ad manager, creative tools and an MCP server. It supports Meta and eight other platforms and gives reviewers a separate web interface.
From one product image, you can create several variations and save them as Facebook or Instagram ad drafts. The team can compare the actual ads visually and publish only the approved versions. The competitor library is useful at the start of this process, since you can monitor new Meta ads and save examples. Check the project permissions first: publishing is allowed by default until you choose draft-only access.
* **Creative variations:** develops alternatives from existing assets.
* **Competitor alerts:** reports newly discovered ads.
* **Shared drafts:** keeps text, media and settings together for review.
+ **Visual approval:** more reliable for creatives than a text summary.
+ **No seat limit:** designers and clients can access the project.
+ **Research included:** competitor ads can inform the next test.
- **No permanent free plan:** the trial lasts seven days.
- **Less specialized Meta diagnostics:** the official server offers deeper signal and lift data.
overall: AdKit is a good choice for creative teams with a review process. For catalog management or complex account edits, choose Pipeboard.
:::

::: tool markifact
best: Catalog campaigns connected to business data
Markifact is an AI automation platform for marketers. Its Meta connection supports image, video, carousel and catalog ads as well as custom and lookalike audiences.
The server can review pixel and Conversions API events and compare ad results with data from Google Sheets or other business tools. This is useful when Meta reports more purchases than the store has completed. You can also create a workflow that checks frequency and performance every week and submits proposed changes for approval. The price depends on credits and seats, so estimate the cost of large automated reports in advance.
* **Catalog ads:** builds campaigns from a product feed.
* **Lookalike audiences:** creates audiences from selected source data.
* **Event checks:** identifies missing browser or server events.
* **Workflows:** automates regular account reviews.
+ **Broad data context:** compares Meta with other business sources.
+ **Required approval:** write actions wait for confirmation.
+ **Several creative formats:** covers more than simple image ads.
- **Trial credits instead of a free plan:** continued use requires payment.
- **Single seat on Pro:** collaboration raises the price to $249.
overall: Markifact is suitable for stores with catalogs and established reporting processes. If you only want to pause ads or check spend, it's more complex than necessary.
:::

::: tool groas
best: Freelancers with irregular Meta projects
groas connects ad accounts and websites to AI assistants and charges prepaid credits. It supports several ad networks and also provides competitor research, landing page functions and optional autopilot.
For Meta, it can analyze performance, create campaigns and produce image ads based on your products. The connection is read-only until you explicitly allow changes. Its Meta functions are less extensive than those for Google: catalog campaigns and A/B tests aren't supported, and the simple undo function doesn't apply to Meta edits. The advantage is the payment model, since months without client work don't require a subscription.
* **Product image ads:** creates new visuals for a campaign.
* **Competitor analysis:** studies active Meta ads and offers.
* **Optional write access:** has to be granted during connection.
+ **No monthly minimum:** you pay for completed work.
+ **Displayed job costs:** you can decide before credits are used.
+ **Unlimited accounts:** useful for a changing client list.
- **No Meta undo:** incorrect edits have to be reversed manually.
- **Narrower Meta support:** catalogs and tests are missing.
overall: groas makes sense for occasional campaign work. Advertisers who manage Meta every day should choose a specialist or a flat-rate plan.
:::

## Servers with creative tools

::: tool superscale
best: Online stores that connect creative decisions with sales
Superscale creates static and video ads and evaluates their performance on Meta and Google. It works in its own app and through Claude, ChatGPT and Grok, with a focus on ecommerce.
The server can combine Meta metrics with Shopify orders and Google Analytics data. It identifies successful ads with declining results and helps you develop a replacement in the brand's style. Proposed campaign changes appear as cards and are only published after confirmation. This makes it more useful for ongoing creative testing than a server that only returns reports. Video generation can use a significant share of the monthly credits, however.
* **Creative analysis:** shows which messages and formats perform well.
* **Store data:** compares Meta conversions with Shopify sales.
* **Competitor research:** reviews messages used by similar brands.
* **Ad generation:** produces image and video variants.
+ **Direct path from result to new ad:** analysis and production use the same data.
+ **Clear publishing step:** changes remain proposals until approved.
+ **Free daily credits:** you can explore the product before paying.
- **Limited to Meta and Google campaigns:** other ad networks need another tool.
- **Costs per brand:** Pro includes two brands, and more are charged separately.
overall: Superscale is the best fit for online stores that need new ads regularly. Advertisers without creative needs can use a less expensive reporting server.
:::

::: tool mango
best: Small businesses that need a simple ad and campaign
Punchy Mango is an AI advertising agent for ChatGPT, Claude and Cursor (now Grok Build). It connects ten ad platforms and offers a creative studio with 29 image, video and audio models.
For Meta, it can prepare the text and visual, create a paused campaign and check for rejected ads, unavailable links or tracking problems. Campaign goals include sales, leads, traffic and views, and it can also create lead forms and show recent signups. Every change needs approval, and a separate daily limit protects each ad account. Performance data is limited to basic metrics for up to 90 days. Frequency, placement and age breakdowns aren't included.
* **Creative studio:** displays the price before an image or video is generated.
* **Lead forms:** creates forms and lists signups.
* **Account checks:** looks for delivery and tracking issues.
+ **Simple campaign process:** suitable for users with little Ads Manager experience.
+ **Fixed safeguards:** approval and spending limits are enabled from the start.
+ **Additional channels:** the same creative can be used on other platforms.
- **No catalog ads or A/B tests:** the options for larger stores are limited.
- **No customer lists:** uploaded audiences aren't supported.
- **Limited analysis:** creative fatigue can't be checked by frequency.
overall: Punchy Mango suits small businesses with a manageable number of campaigns. Performance teams should select Pipeboard, Superscale or Meta's server.
:::

## Servers for reporting and existing campaigns

::: tool windsor
best: Affordable Facebook and Instagram reports
Windsor.ai is a data platform that connects marketing sources to AI assistants, dashboards and spreadsheets. It also offers a separate ChatGPT app for Facebook Ads, which keeps the setup focused.
You can compare leads, purchases or return by campaign, placement and creative and send the same data to Google Sheets or a BI tool. Paused campaigns can be created, and budget increases or activations show a preview. Pausing an item may happen immediately, so enable confirmation in the AI app. The free plan includes one ad account with 30 days of history, which is sufficient for basic weekly reviews.
* **Placement reports:** compares Feed, Stories and Reels.
* **Defined metric names:** makes report requests more precise.
* **Scheduled data exports:** supplies existing dashboards.
+ **Low entry barrier:** the free plan is enough for one small account.
+ **More than chat reports:** data remains available in other tools.
+ **Cross-channel analysis:** paid plans add Google, store or CRM data.
- **No creative production:** images and videos need to be prepared elsewhere.
- **Short free history:** seasonal comparisons require a paid plan.
overall: Windsor.ai is a sensible choice if reporting is your main need. For testing and creative management, a specialized Meta server is better.
:::

::: tool madgicx
best: Existing customers who want chat access to Meta insights
Madgicx is a Meta advertising platform for optimization, creative analysis and reporting. It connects its data and selected account actions to Claude and ChatGPT.
The assistant can analyze campaigns, creatives, change history and event match quality. It can also pause or activate items and adjust budgets or bids after confirmation. New campaigns and ads have to be created in the Madgicx app. The MCP connection is therefore a useful addition to the existing platform, but not a complete replacement for Ads Manager. The basic price increases with your ad spend, and creative insights are sold as an additional module.
* **Match quality analysis:** checks how well events can be assigned to users.
* **Creative insights:** compares the performance of ad elements.
* **Optimization actions:** applies approved budget and status changes.
+ **Meta specialization:** recommendations are based on one platform in depth.
+ **Full app available:** the team isn't limited to a chat.
+ **Clear confirmation:** edits are summarized before execution.
- **No creation through MCP:** launches need the web app.
- **Spend-based subscription:** the cost rises as the account grows.
overall: Madgicx customers should connect the server to simplify regular reviews. New users should only choose it if they want the entire platform.
:::

## Open source servers

These projects are free, but you manage the installation, Meta access token and updates.

::: tool armavita
best: Developers who want safeguards in a self-hosted server
ArmaVita Meta Ads MCP is an open source server written in Rust. It provides 125 tools for campaigns, reports, creatives, audiences, catalogs, lead forms, rules and Threads replies.
Its safety functions are more extensive than those of the other open source options here. The server can show a plan before a change, requires additional confirmation for deletion and doesn't automatically repeat a failed write request. File access is limited to folders you approve. The current version is a release candidate, and you may need to compile it yourself. Teams that want to include it in a commercial service should review the AGPL license.
* **Change plan:** describes proposed edits before they're applied.
* **Controlled file access:** limits media uploads to selected folders.
* **Broad campaign tools:** includes experiments, rules and catalogs.
+ **Independent of Meta's rollout:** uses your own valid access token.
+ **Low resource use:** designed to start quickly and use little memory.
+ **Strong safeguards for a local tool:** reduces duplicate or accidental actions.
- **Prerelease software:** test it on a noncritical account.
- **Technical build process:** a developer environment is required.
overall: ArmaVita is the preferred open source option for careful technical teams. Users who don't want to maintain software should choose a hosted server.
:::

::: tool mikusnuzmcp
best: Developers who need broad access with a quick local setup
This open source project by mikusnuz provides 134 tools for version 26 of Meta's Marketing API. It runs with Node.js and requires a short configuration entry and your own access token.
It covers campaigns, duplication, automated rules, experiments, the Ad Library, leads and batch updates for products. This is a broader selection than some paid services offer. The safeguards are limited, however. Ad sets support a validation-only option, but most write requests are carried out when the tool is called. Use a sandbox or low-budget account and require approval for every write action in your AI app.
* **Lead retrieval:** collects submissions from instant forms.
* **Catalog batches:** updates large numbers of products.
* **Conversion tools:** sends and checks server events.
+ **Simple developer installation:** no compilation is necessary.
+ **MIT license:** allows flexible use and modification.
+ **Extensive API coverage:** supports campaigns, products and leads.
- **Few built-in confirmations:** mistakes can affect live campaigns.
- **Community support:** there's no commercial service agreement.
overall: This server is useful for development and controlled tests. For client accounts, ArmaVita or a hosted product with approvals is a safer choice.
:::

::: tool metaanalyzer
best: Better interpretation of Meta results in Claude Code
Meta Ads Analyzer is an open source skill by mathiaschu for Claude Code. It includes nine guides on subjects such as the learning phase, auctions, attribution and ad relevance, as well as instructions for a live connection.
The project helps the assistant apply Meta-specific context to the figures. An example is the breakdown effect. A placement with a higher average cost may still have prevented even higher costs elsewhere, so turning it off can worsen the total result. You can analyze exported CSV files or screenshots without API access. Live data requires a Meta app and an access token that has to be renewed. Campaign editing isn't its purpose.
* **Reference guides:** explains how Meta's delivery system works.
* **File analysis:** evaluates exports and screenshots.
* **Diagnostic process:** checks several causes before giving advice.
+ **Improves the reasoning:** reduces simplistic recommendations.
+ **No live access necessary:** exports are enough for a first analysis.
+ **Readable documentation:** marketers can use the guides themselves.
- **Designed for Claude Code:** other AI apps aren't the main target.
- **Analysis only:** changes require another server or Ads Manager.
overall: Meta Ads Analyzer is a useful addition for technical marketers. It should support a campaign management tool, not replace it.
:::

## How to choose a Meta Ads MCP server

First, check whether Meta's server is available. Open Business Suite, go to Settings and then Integrations, and look for Ads MCP server. If it's there, set the permitted actions and maximum budget before you connect an AI app.

If you don't have access or need other functions, use these criteria:

- **Frequent testing and bulk changes:** Pipeboard.
- **New creatives for an online store:** Superscale.
- **Detailed previews:** Opus Growth.
- **Team approvals:** AdKit.
- **Catalogs and automated workflows:** Markifact.
- **A simple campaign with generated media:** Punchy Mango.
- **Regular reports:** Windsor.ai.
- **Self-hosting:** ArmaVita.
- **Occasional projects:** groas.

Begin with one ad account and a read-only question. Compare the result with Ads Manager, then create a paused campaign and check the objective, budget, audience, placements and creative settings. Our guides explain the process for [running Facebook ads from ChatGPT](/blog/how-to-run-facebook-ads-from-chatgpt) and [running Meta ads with Claude](/blog/how-to-run-meta-ads-with-claude).

## FAQ

### Does Meta have an official Ads MCP server?

Yes. Meta hosts it at `https://mcp.facebook.com/ads`. It's in open beta, and access is enabled gradually for ad accounts.

### Is Meta's MCP server free?

Meta doesn't currently list a price. You still need an AI app that can connect to it, and ad spend is charged separately. Terms may change after the beta.

### Can ChatGPT create Facebook and Instagram ads?

Yes, with a connected server that supports campaign creation. Ask for a paused draft and review it in Ads Manager. You also need the correct permission for the ad account and Facebook Page.

### What is the best free Meta Ads MCP server?

Meta's own server is the best starting point if your account is eligible. Pipeboard offers a limited hosted free plan, and Windsor.ai's free plan is suitable for one account and basic reports. ArmaVita is a stronger option for developers who want to host the software.

### Can an MCP server get my Meta ad account banned?

Meta states that using its MCP server alone is unlikely to lead to a restriction. Policy violations, unusual account activity or misleading ads can still cause one. Review every ad and avoid tools that request your Facebook password instead of using Meta's sign-in.
