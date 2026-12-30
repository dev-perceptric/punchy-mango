---
title: How to create LinkedIn ads with AI
keyword: create linkedin ads with ai
kind: How to
live: 2027-01-19T10:51:00Z
desc: Create LinkedIn ads with AI step by step: lead form, audience, ad text, budget, tracking and a paused launch, plus 12 tools that can build the campaign.
---
LinkedIn lets you target people by job title, seniority, company and industry. That precision is why B2B companies use it, and also why its clicks cost more than on most social platforms. A wrong audience or a default setting you overlooked can use up a small budget quickly.

AI can take over much of the preparation: collecting job titles, writing ad variations and building the campaign as a draft. You still need to decide what a lead is worth, check the audience and review the settings before launch.

This guide shows how to create a LinkedIn lead generation campaign with AI in six steps, with prompts you can copy. It then compares 12 tools, based on LinkedIn's help pages and each company's website and pricing as of December 2026.

## What you need before you start

- **A LinkedIn Page and an ad account:** both are required to run ads. You need a role that allows you to create campaigns.
- **A privacy policy with a public link:** LinkedIn requires one for every lead form.
- **A maximum cost per lead:** you'll need it to judge the results.
- **An AI assistant:** ChatGPT or Claude is enough for research and text. To build campaigns from the chat, you also need one of the tools listed below.

### Work out what a lead may cost

Take the profit from one sale and multiply it by the share of leads that become customers. As an example, a training company earns $1,100 from a one-day course after costs. If one in five leads books, a lead can cost up to $220 before the campaign loses money. With a target of $150, a $1,500 budget has to produce at least ten leads.

For a product that costs $30, this calculation will usually rule LinkedIn out.

### Check the current terms

LinkedIn has renamed the levels of its ad accounts. Older guides and some AI assistants still use the previous names:

- A **campaign** was formerly a campaign group. It holds the objective and, optionally, a shared budget.
- An **ad set** was formerly a campaign. It holds the audience, format, budget and schedule.
- An **ad** is still an ad.

Use the new terms in your prompts, for example "one campaign with two ad sets".

## Step 1: Choose the objective and create the lead form

Select **Lead generation** as the objective if you want inquiries. You can then collect them on your website or with a Lead Gen Form that opens inside LinkedIn. The LinkedIn form is usually easier for mobile users because it fills in details from their profile, such as name and email address.

Create the form in LinkedIn Campaign Manager:

1. Write a headline of up to 60 characters and up to 160 characters of detail.
2. Add the fields. LinkedIn allows 12 but recommends three or four.
3. Add one question that helps your sales team, such as "How many people need training?"
4. Insert the link to your privacy policy.
5. Write the confirmation message with the next step and a link.

It's best to do this part by hand. Some external tools can create forms, but they may not support the prefilled profile fields.

## Step 2: Build the audience

An audience needs at least **300 people** to run. For single image ads, LinkedIn recommends **50,000 or more**. Many first campaigns are too narrow because they combine title, skill, company size and city in one ad set.

Use AI to collect alternatives and exclusions:

::: prompt Find the right job titles
I sell [service] for [price] in [region].
The person with the problem is [role]. The person who approves the purchase is [role].

1. List job titles that could approve this purchase, including titles used in small companies.
2. For each title, suggest the broader option: job function plus seniority.
3. List industries that regularly buy this service.
4. List groups to exclude, such as competitors, students and job seekers.

Then propose two audiences: one by job title and one by function and industry. Don't estimate the audience size. I'll check it in LinkedIn.
:::

For the training company, the result could be one ad set for warehouse, distribution and safety managers, and a second for operations staff at manager level in warehousing, wholesale and food production. Both cover the same states and exclude the training industry.

Next, check two settings:

- **Audience expansion** adds people who are similar to your audience. LinkedIn turns it on automatically where it's available.
- **LinkedIn Audience Network** shows ads on other websites and apps. It's also on by default.

Turn both off for a small first test, so that you only pay for the audience you selected.

## Step 3: Write the ads

These are the main limits for a single image ad:

| Element | Limit or recommendation |
|---|---|
| Introductory text | The first 150 characters are visible before "see more" |
| Headline | 70 characters before it's shortened |
| Square image | 1200 x 1200 pixels |
| Horizontal image | 1200 x 628 pixels |
| Vertical image | 720 x 900 pixels, shown on mobile only |
| File size | Up to 5 MB |

AI models tend to write generic business language, so give them facts and clear restrictions:

::: prompt Write five LinkedIn ads
Write five versions of a LinkedIn ad for [service].
Reader: [job title]
Problem: [specific problem, ideally in a customer's words]
Facts you may use: [price, location, duration, what's included]

Rules:
- The first 150 characters must be understandable on their own.
- Headline: up to 70 characters.
- Begin with the reader's situation, not with our company name.
- Include the price if I gave you one.
- Avoid buzzwords and emojis. Don't add claims that aren't in my facts.
- Remove any sentence that could also describe a different service.
:::

A usable result might read: "Forklift certificates expiring this quarter? We train up to eight drivers at your site in one day for $1,900." Naming the price reduces the number of clicks, but it also filters out companies without the budget.

Prepare two ads per ad set with different arguments, for example expiring certificates and accident prevention. Use real photos where you can, and have a specialist check statements about regulations or safety.

## Step 4: Set the budget and bidding

The minimum daily budget is **$10**, and a new ad set with a lifetime budget needs at least $100. LinkedIn notes that small budgets collect data slowly.

- **Divide the budget by ad set:** $1,500 over 30 days is $50 a day, or $25 for each of two ad sets.
- **Expect daily variation:** LinkedIn can spend up to 50% more than your daily budget on one day. Over a week, it won't spend more than seven times the daily amount.
- **Start with maximum delivery:** LinkedIn then sets the bids. Use manual bidding once you know your normal cost per lead.

## Step 5: Set up tracking and follow-up

LinkedIn counts leads from its own forms without a website tag. Install the **Insight Tag** anyway, so you can measure people who visit your website after seeing the ad. LinkedIn advises against placing the tag on pages with sensitive data, such as health or financial information.

Then decide who receives new leads and how quickly that person responds. Send a test lead before the launch to confirm that it arrives.

## Step 6: Build the campaign as a draft and check it

With a connected tool, you can transfer the plan in one prompt:

::: prompt Build the campaign without starting it
Create this LinkedIn campaign and leave everything paused or in draft.

Campaign: one, objective lead generation
Ad sets: two, $25 a day each, [dates], maximum delivery
Audiences: [paste both, with exclusions]
Audience expansion: off. LinkedIn Audience Network: off.
Ads: single image, two per ad set [text, headline, image]
Form: use the existing form "[name]"

Show me the complete plan and the size of each audience first. After creating it, read the settings back from LinkedIn and list every difference from the plan.
:::

The final instruction matters because it checks the saved settings and not only the assistant's intention. Compare the audience size, budget, dates, form and both expansion settings in Campaign Manager. LinkedIn aims to review ads within 24 hours, but it can take longer, so submit them a few days before an important date.

## Common problems and fixes

- **The ad set doesn't spend:** the audience may be too small. Replace job titles with a function and seniority, or add regions.
- **Leads arrive but don't fit:** add a qualifying question, state the price in the ad and exclude unsuitable job functions.
- **People open the form but don't submit it:** remove fields and check that the form matches the promise in the ad.
- **Spending is higher than the daily budget:** check the weekly total before you intervene. Daily spending can exceed the budget by up to 50%.
- **The assistant uses the wrong level:** repeat the request with the current names, campaign and ad set.

After two weeks, compare the cost per lead and the quality of leads for each ad set. Click-through rate is less important than whether the sales team can use the contacts.

## 12 tools for creating LinkedIn ads

::: names
:::

| Tool | Best for | Starting price | Can it build campaigns? |
|---|---|---|---|
| LinkedIn Campaign Manager | Forms and all settings | No fee, you pay for ads | Yes |
| LinkedIn Ads plugin | Results in ChatGPT | No price listed | No, read-only |
| AdPlug | Competitor research and drafts | Free to view, $29 a month to edit | Yes, as drafts |
| Adspirer | Forecasts before launch | Free, then $49 a month | Yes, paused |
| PaidSync | Careful default settings | Free, then $25 a month | Yes |
| Opus Growth | Audience sizes and bids | $49 a month | Yes, but no forms |
| Punchy Mango | Small teams on several platforms | Free, then $29 a month | Yes, paused |
| Markifact | Finding targeting options | $79 a month | Yes, after approval |
| Pipeboard | Analyzing form answers | Free, then $29.90 a month | Yes, as drafts |
| Adwarp | Company lists | Free, open source | Yes, as drafts |
| AdKit | Reviewing and publishing drafts | $49 a month | Yes, as drafts |
| Synter | Company-level engagement | Free to read, $20 a month to build | Yes, paused |

## LinkedIn's own tools

::: tool linkedinads
best: Creating lead forms and checking every setting
LinkedIn Campaign Manager is the platform's own ad tool. It covers every objective, format and targeting option and includes AI features for audiences, ad text and images. An automated campaign type called Accelerate is also available. You pay only for the ads.
For the process above, Campaign Manager is the best place to create the lead form and check the audience size. You can also build the whole campaign there, which is reasonable for one or two ad sets. AI suggestions for text are a starting point and need editing to avoid generic wording. If you have to create many combinations of audiences and ads, a connected tool saves time.
* **Lead Gen Forms:** open inside LinkedIn and use profile data to fill in fields.
* **Audience forecast:** shows the estimated size and results while you edit.
* **Accelerate:** creates a largely automated campaign from your page.
+ **Complete feature set:** external tools support only part of it.
+ **Reliable final check:** you see the settings as LinkedIn saved them.
- **Costly defaults:** you have to turn off audience expansion and the Audience Network yourself.
- **Slow for many variations:** ads are largely created one at a time.
overall: Many small advertisers need nothing else. Consider an additional tool once you test several audiences each month.
:::

::: tool linkedinplugin
best: Reading campaign results in ChatGPT
The LinkedIn Ads plugin is an official connection between LinkedIn and ChatGPT. It's still in beta and offers read-only access to ad accounts, ad sets and results by date. It's intended for advertisers who want to ask questions about their performance without exporting reports.
It can't create or change campaigns, so it's relevant after the launch. You can build the campaign by hand and then ask each week which ad set has the lowest cost per lead. According to the listing, breakdowns by job title aren't included. You'll find those in the demographics report in Campaign Manager. There's no equivalent for Claude.
* **Performance questions:** summarizes results by ad set, ad and period.
* **Read-only access:** excludes any change to campaigns or bids.
* **Direct connection:** transfers data from LinkedIn to ChatGPT without a third provider.
+ **Safe for beginners:** nothing can be changed by mistake.
+ **Official source:** useful for companies with strict rules on data access.
- **No campaign creation:** you need another tool for steps 2 to 6.
- **ChatGPT only:** other assistants aren't supported.
overall: Use the plugin as a reporting addition to manual campaign management. It doesn't help you create ads.
:::

## Tools for building campaigns

::: tool adplug
best: Researching competitors before you draft a campaign
AdPlug connects Claude, ChatGPT and other assistants to ad accounts, with a focus on B2B advertising. Besides LinkedIn, it supports Google, Meta, Microsoft and Reddit Ads as well as HubSpot. It was developed by a PPC specialist for specialists and agencies.
Its search in LinkedIn's Ad Library is helpful before step 3. You can see which competitors advertise, what they say and how long an ad has been running. AdPlug then prepares the campaign level by level and shows a preview before each write action. Access is read-only until you enable editing for a platform. The free plan can only view data, while Pro at $29 a month includes 200 edits.
* **Ad Library search:** shows competitors' current LinkedIn ads.
* **Previews:** display each change before it's written.
* **Audience breakdowns:** split LinkedIn results by professional attributes.
+ **Built for B2B:** platform choice and features fit typical LinkedIn advertisers.
+ **Editing is optional:** you decide platform by platform.
+ **Usage logs:** record AI actions by user.
- **Limited free plan:** 30 requests a month after the first five days, without editing.
- **Edit allowance:** building many variations uses up the 200 edits on Pro.
overall: AdPlug is a strong choice for B2B teams that combine LinkedIn with Google and a CRM. It's less suitable if you mainly need images or video.
:::

::: tool adspirer
best: Estimating reach and cost before you commit a budget
Adspirer plans, creates and monitors campaigns on LinkedIn, Google, Meta, TikTok, Amazon and ChatGPT Ads. Requests can come from an AI assistant, Slack or email. It targets small businesses and marketing teams without a media buyer for every platform.
On LinkedIn, it can suggest an audience from your website and forecast the reach and clicks for a budget. That helps you compare two audiences before writing ads. It then creates image, video, text or carousel ads in a paused campaign. Each request uses tasks, and the free plan includes 15 a month. Prepare your questions in advance if you want to complete a full campaign on it.
* **Budget forecast:** estimates reach and clicks for an audience.
* **Audience suggestions:** derives targeting ideas from a website.
* **Campaign creation:** builds LinkedIn ads in several formats and leaves them paused.
+ **Helpful at the planning stage:** shows early whether the budget is realistic.
+ **Free entry:** no card is required.
+ **Flexible access:** also works in Slack and by email.
- **Task limit:** the Plus plan has 150 tasks for all platforms.
- **Estimates only:** forecasts can differ clearly from later costs.
overall: Adspirer is a good fit if you're unsure about audience and budget. Teams that analyze results daily may need more tasks than the smaller plans include.
:::

::: tool paidsync
best: Building a first campaign with cautious defaults
PaidSync is an AI agent that audits ad accounts, ranks problems by cost and prepares fixes. It works with 14 platforms in its own app, Claude and ChatGPT. Agencies and in-house teams are its main users.
For LinkedIn, the company states that new campaigns are created with audience expansion and the Audience Network turned off unless you request them. This removes the most common mistake in step 2. It can also create lead forms and company list audiences. For privacy reasons, it shows only the number of leads and not their names, so your sales team has to download contacts from LinkedIn. Free includes 30 tasks a month, and Plus costs $25 for 150.
* **Restricted defaults:** keep a new ad set within the chosen audience.
* **Company audiences:** support account-based campaigns.
* **Undo option:** reverses many edits and keeps a record of them.
+ **Fewer hidden costs:** important settings are handled correctly from the start.
+ **Useful after launch:** recommendations are sorted by financial impact.
+ **Affordable first plan:** suitable for one brand and one user.
- **No lead details:** contact data has to be collected elsewhere.
- **Small free allowance:** building and checking one campaign can use much of it.
overall: PaidSync is one of the safer options for a first LinkedIn campaign. Choose Pipeboard instead if you want to analyze individual form answers in the chat.
:::

::: tool opusg
best: Comparing audience sizes and suggested bids
Opus Growth connects ten ad platforms, analytics and website tools to ChatGPT, Claude and other assistants. It's designed for small teams and agencies that also manage tracking and landing pages.
Before it creates an ad set, it can show the size of the LinkedIn audience and the suggested bid range. You can test several combinations and select one near the recommended size. It uses LinkedIn's current names for campaigns and ad sets, which reduces misunderstandings. Lead forms have to be created in Campaign Manager. Leads can be downloaded through Opus Growth if you have the necessary role on the LinkedIn Page.
* **Audience size check:** returns the number before creation.
* **Bid ranges:** show what LinkedIn suggests for the audience.
* **Change preview:** presents each edit and waits for confirmation.
+ **Good support for step 2:** quick comparison of different audiences.
+ **Unlimited use:** questions and edits aren't counted.
+ **Tracking included:** also works in Tag Manager and Google Analytics.
- **No form creation:** this step stays manual.
- **No free plan:** Pro costs $49 a month after a 7-day trial.
overall: Opus Growth is suitable for teams that launch LinkedIn campaigns regularly and also look after their website. For a single campaign, the subscription is hard to justify.
:::

::: tool mango
best: Small companies that use LinkedIn alongside other platforms
Punchy Mango is an ad agent that runs inside ChatGPT, Claude or Cursor (now Grok Build). It covers LinkedIn and nine more platforms and can also create images, videos and voiceovers. It's intended for owners and small teams that want to approve each step.
It creates LinkedIn campaigns for leads, sales, traffic or video views. A new campaign starts paused with one ad set and one ad, and you add the others one by one. For the example above, you'd request the second audience separately. It can create a lead form and show who signed up, but its forms don't fill in profile data. Create the form in Campaign Manager if that's important to you.
* **Approval step:** shows every change and waits for your confirmation.
* **Lead list:** displays the people who submitted a form.
* **Creative tools:** produce images and videos, with the price shown first.
+ **One chat for several platforms:** convenient for comparing LinkedIn with Google or Meta.
+ **Spending protection:** a daily limit per ad account that the AI can't change.
+ **Free plan:** enough to set up and check one ad account.
- **No company or customer lists:** account-based campaigns aren't possible.
- **Low initial limit:** $50 a day covers only a small LinkedIn test until you raise it.
overall: Punchy Mango is practical if LinkedIn is one of several channels and you want ads and approvals in one place. B2B teams with target account lists should choose Adwarp or AdPlug.
:::

::: tool markifact
best: Translating a customer description into LinkedIn targeting
Markifact offers AI agents, workflows and an MCP connection for more than 50 marketing platforms. It's used by agencies and marketing teams that want to combine campaign work with recurring reports.
You can describe the person you want to reach, and the agent looks for matching titles, skills and companies in LinkedIn's targeting lists. This is useful if your industry uses unusual job titles. It supports five LinkedIn ad formats and can attach an existing lead form. Every write action requires approval, either in the chat or through Slack, WhatsApp or email. The Pro plan costs $79 a month for one seat and 3,000 credits.
* **Targeting search:** finds the terms LinkedIn uses for a role or company.
* **External approvals:** send a request to the person responsible.
* **Scheduled reports:** deliver weekly LinkedIn results automatically.
+ **Saves research time:** particularly for specialized audiences.
+ **Unlimited ad accounts:** suitable for agencies.
+ **Reusable workflows:** apply one process to several clients.
- **High price for one campaign:** the full product goes far beyond LinkedIn.
- **Credit system:** larger reports and changes reduce the monthly balance.
overall: Markifact is worthwhile for teams with several accounts and regular processes. A company with one LinkedIn campaign can start with a cheaper tool.
:::

::: tool pipeboard
best: Evaluating the answers in lead forms
Pipeboard connects AI assistants to 11 ad platforms with more than 700 tools. It gives experienced advertisers detailed access and leaves the analysis to Claude, ChatGPT or another assistant.
For LinkedIn, it can create drafts and simulate a change before it's executed. It can also read the answers people gave in a lead form. You could ask for all leads with more than five drivers and sort them by ad set, which shows lead quality and not only quantity. Clarify internally whether personal data may be processed in your AI app before you use this. The free plan allows 30 tool runs a week.
* **Lead access:** retrieves form submissions for analysis.
* **Simulation:** shows the effect of a change in advance.
* **Read-only tokens:** separate reporting from editing.
+ **Links quality to targeting:** helps you find the better audience.
+ **Reasonable entry price:** $29.90 a month for three account slots.
+ **Unlimited use on paid plans:** no additional cost for frequent questions.
- **Requires experience:** it doesn't guide you through campaign planning.
- **Personal data in the chat:** needs a clear internal policy.
overall: Pipeboard is a good option for experienced users who want to analyze leads in depth. Beginners will get more guidance from Adspirer or PaidSync.
:::

## Tools for advanced campaigns

::: tool adwarp
best: Advertising to a defined list of companies
Adwarp is a free, open source ad agent for LinkedIn and Google Ads. It works in Claude, Codex, Cursor or directly in the command line and is aimed at technical B2B marketers.
Its main use is account-based advertising. It takes contacts or companies from Salesforce, HubSpot or a spreadsheet, hashes the data on your computer and creates a LinkedIn matched audience. It also estimates the audience size and can prepare a separate ad set for every target group. New items stay in draft until you activate them. You need your own LinkedIn developer app, which has to be approved.
* **Matched audiences:** created from CRM data or files.
* **Batch drafts:** builds many ad set combinations in one request.
* **Ad Library access:** retrieves competitors' ads with text, format and dates.
+ **No subscription:** the software is free.
+ **Local data processing:** contact details are hashed before upload.
+ **Change journal:** documents values before and after an edit.
- **Technical setup:** requires a terminal and a developer app.
- **Two platforms only:** Meta and others aren't included.
overall: Adwarp is an excellent option for technical teams with target account lists. It's too complex for a first campaign with broad targeting.
:::

::: tool adkit
best: Reviewing AI drafts outside the chat
AdKit connects AI assistants to nine ad platforms and saves proposed changes as drafts. It also tracks competitors' ads on Meta, Google and LinkedIn. Brands and agencies use it to separate preparation from publishing.
After steps 1 to 5, the assistant can create the LinkedIn campaign as a draft, and a colleague can check it on a page in AdKit. Later, AdKit can identify job titles with clicks but no leads and prepare exclusions. Set the agent's access to drafts only at the beginning, because new projects allow publishing. The single-project plan includes one ad account per platform.
* **Draft page:** lists proposed changes for review and approval.
* **Access levels:** restrict what the assistant may do in each account.
* **Competitor tracking:** follows the LinkedIn ads of selected companies.
+ **Suitable for two people:** one prepares, the other approves.
+ **No fee per teammate:** reviewers don't raise the price.
+ **Helpful for optimization:** finds expensive titles after the first weeks.
- **No free plan:** the trial lasts 7 days.
- **Setting to adjust:** publishing is permitted by default.
overall: AdKit is a good choice if someone other than the campaign creator has to approve ads. Solo advertisers can manage with a simpler approval in the chat.
:::

::: tool synter
best: Identifying companies that engaged with your ads
Synter is an AI media buying platform for more than 30 channels, including LinkedIn, Google and connected TV. It works in its own app and in assistants such as Claude, and it connects to HubSpot and Attio.
It can retrieve LinkedIn's report on companies that saw or reacted to your ads. A sales team can use this information to contact interested companies that didn't submit a form. Reading data is free, and campaign creation starts with the Solo plan at $20 a month. Campaigns remain paused until you approve them. LinkedIn-specific features are less extensive than in AdPlug or Adwarp.
* **Company engagement:** lists organizations that responded to ads.
* **CRM audiences:** transfer lists from Attio or HubSpot to LinkedIn.
* **Media planning:** drafts a budget plan across channels.
+ **Free analysis:** you can evaluate the data before paying.
+ **Connects marketing and sales:** campaign data can be compared with deals.
+ **Low price for one user:** cheaper than most tools with write access.
- **Technical focus:** documentation is mostly aimed at developers.
- **Continuous automation is expensive:** Autopilot is part of the $500 plan.
overall: Synter suits B2B teams that evaluate ads together with CRM data. For a simple lead campaign, Campaign Manager or PaidSync is easier.
:::

## Which tool should you use?

- **First campaign with a small budget:** create the form and ads in LinkedIn Campaign Manager. Use PaidSync if you want help with the settings.
- **Uncertain budget:** test a forecast in Adspirer.
- **B2B team with competitor research:** AdPlug.
- **Campaigns for named companies:** Adwarp, or AdPlug if you don't want a technical setup.
- **LinkedIn together with Meta or Google:** Punchy Mango for small teams, Markifact for agencies.
- **Review by a second person:** AdKit.

If you have trouble with the connection, see [how to connect LinkedIn Ads to ChatGPT or Claude](/blog/how-to-connect-linkedin-ads-to-chatgpt-or-claude).

## FAQ

### Can ChatGPT create LinkedIn ads?

ChatGPT can write the text, suggest audiences and draft images. To create a campaign in your account, it needs a connected tool with write access, such as AdPlug, Adspirer or PaidSync. LinkedIn's own ChatGPT plugin is read-only.

### How much should I spend on a first LinkedIn campaign?

The minimum is $10 a day, but that collects data slowly. Work backwards from your maximum cost per lead and plan for at least ten leads. With a limit of $150 per lead, that's $1,500.

### Is a Lead Gen Form better than a landing page?

A Lead Gen Form is quicker to complete because LinkedIn fills in profile details. A landing page gives you more space for explanations and often attracts fewer but better informed inquiries. If you have the budget, test both in separate campaigns.

### Why isn't my LinkedIn ad running?

First check the review status and the start date. After that, look at the audience size and the budget. An ad set needs an audience of at least 300 people, and very narrow targeting can prevent delivery even above that number.
