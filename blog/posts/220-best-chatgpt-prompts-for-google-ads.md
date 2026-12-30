---
title: 12 best ChatGPT prompts for Google Ads in 2027
keyword: chatgpt prompts for google ads
kind: Best tools
live: 2027-03-09T03:08:00Z
desc: Copy 12 ChatGPT prompts for Google Ads, from keywords and headlines to search terms, budgets and reports. Each comes with a check and a tool that supports it.
---
A short request such as "write ads for my business" gives ChatGPT very little to work with. It doesn't know your prices, margins, service area or search terms, so it produces general copy and may fill gaps with invented figures.

Better results come from three things: accurate facts, a clearly defined task and rules for what ChatGPT must not assume. The 12 prompts in this guide follow that structure. They cover the usual stages of Google Ads work, from keyword ideas to a complete campaign.

After each prompt, you'll find the points to check in the answer and a tool that provides data or functions ChatGPT doesn't have. Tool information is based on company websites and documentation from December 2026.

## How to use these prompts

There are two ways to give ChatGPT your Google Ads data:

- **Upload a file:** download a report from Google Ads as a CSV and add it to the chat. Remove customer names, email addresses and other personal data first.
- **Connect a tool:** a plugin lets ChatGPT read the account directly. The plugin directory is available on every plan. Custom MCP servers can be added by address on Business, Enterprise and Edu on the web.

Replace the text in brackets, use one chat or project per account and keep the instruction to say when information is missing. That instruction prevents many invented answers.

## What makes a good Google Ads prompt?

- **Facts:** products, prices, locations, margins and claims you can prove.
- **Data period:** exact dates and the name of the attached report.
- **Limits:** character counts, minimum clicks, maximum budget and excluded topics.
- **Format:** a table, list or CSV that you can check and reuse.
- **Uncertainty:** a clear request to mark weak data and unanswered questions.

## Start with a fact sheet

Send this once at the beginning of a project. The other prompts refer to it.

::: prompt Business fact sheet
You're helping me with Google Ads. Use only the facts below and the files I provide. If something is missing, ask. Don't guess and don't use "typical" figures.

Product or service, with price: [text]
Service or delivery area: [text]
Typical customer and situation: [text]
What we don't offer, although people ask for it: [text]
Value of a sale or lead: [amount]. Maximum cost for one: [amount]
Monthly budget: [amount]
Landing page: [address]
Claims we can prove: [reviews, guarantee, certificates, years in business]
Words we don't use: [text]

First, summarize this in five lines and list your questions.
:::

The section on what you don't offer is especially useful. ChatGPT needs it for keyword selection and negative keywords.

## 12 prompts and the tools that support them

::: names
:::

## 1. Find keywords by customer situation

Use this prompt before you open a keyword tool. It produces phrases based on needs and not only on your industry's terminology.

::: prompt Keywords by situation
Use my fact sheet. List 8 situations in which somebody would need what I sell. For each one, write 5 searches in the customer's own words.
Mark each search as ready to buy, comparing or researching.
Leave out anything related to services I don't offer.
Don't provide search volumes or click prices, because you don't have that data.
:::

**Check the answer:** remove phrases that no customer would use. For a small budget, begin with searches marked as ready to buy.

::: tool keywordplanner
best: Adding real search volumes and forecasts to ChatGPT's ideas
Google Keyword Planner is the keyword research tool in Google Ads. It suggests related terms and shows search volumes, competition and bid ranges for your location and language.
Paste the phrases from prompt 1 and remove those without relevant demand. Then create a forecast with your budget to estimate clicks and conversions. This step is necessary because ChatGPT may present a search volume that it has no source for. In small towns or specialist markets, Google often displays broad ranges or very low numbers. Such keywords can still be worth testing if the search clearly describes your offer.
* **Keyword discovery:** starts from terms or a website.
* **Volume and bid data:** supports the first selection.
* **Forecasts:** estimate results for a planned budget.
+ **Data from Google:** more reliable than an AI estimate.
+ **No separate fee:** included with a Google Ads account.
- **Account setup needed:** Google asks for billing details.
- **Rough ranges:** exact planning is difficult with little data.
overall: Use Keyword Planner after every keyword prompt. It provides the figures, while ChatGPT provides ideas and structure.
:::

## 2. Compare competitor messages

::: prompt Competitor ad comparison
Here are current Google ads from [number] competitors: [paste text].
Create a table with main promise, proof, price, offer and call to action.
Then tell me which promises most of them use and which of my provable claims none of them mentions.
Quote their wording exactly. Don't add companies or ads that I didn't provide.
:::

**Check the answer:** compare several quotes with your source. Start again if ChatGPT added a competitor or an offer from memory.

::: tool semrush
best: Collecting competitors' search ads and paid keywords
Semrush is a marketing platform for search visibility, content and advertising research. Its Advertising Toolkit covers Google Ads and Meta and includes competitor data and AI-generated ads.
Prompt 2 needs real ads as input. Semrush shows which paid searches a competing domain appears for and which ad texts it uses. Export a small, relevant selection and ask ChatGPT to compare it. The Base plan costs $99 a month after a 7-day trial. If you only have a few local competitors, searching manually and copying the visible ads may be enough.
* **Advertising Research:** displays competitors' search ads and keywords.
* **Shopping research:** covers product listing ads.
* **Ads Launch Assistant:** creates campaigns for Google and Meta.
+ **Historical comparison:** shows more than a single manual search.
+ **Free evaluation period:** enough for one focused analysis.
- **High cost for occasional use:** many small advertisers need it only a few times a year.
- **Estimated data:** it can't show a competitor's actual account results.
overall: Semrush is useful in competitive national markets. Local businesses can often complete this step without a subscription.
:::

## 3. Write headlines within Google's limits

::: prompt Responsive search ad
Write 15 headlines and 4 descriptions for the ad group [topic]. Use only claims from my fact sheet.
Headlines may have 30 characters including spaces. Descriptions may have 90.
Write 5 headlines that name the offer, 4 with proof, 3 with a price or number and 3 with a next step.
Each headline has to make sense alone and in combination with the others.
Show the character count after every line and replace any line that's too long.
:::

**Check the answer:** count again, for example with `=LEN(A1)` in a spreadsheet. ChatGPT can miscount characters. Also confirm every price and claim.

::: tool googleadseditor
best: Importing ads from ChatGPT in bulk
Google Ads Editor is a downloadable application for managing campaigns offline. It's suitable for several accounts and for large numbers of keywords, ads or settings.
Ask ChatGPT for a CSV with separate columns for campaign, ad group, headlines, descriptions and final URL. After the import, the application shows the new ads as proposed changes and marks fields that are missing or too long. You decide what to keep and post. This provides a complete review without giving ChatGPT access to your account. Import one ad group first to confirm that all columns are recognized.
* **Bulk import:** processes complete campaign tables.
* **Validation:** reports errors before publishing.
* **Draft changes:** stay offline until you post them.
+ **Safe transfer:** nothing goes live automatically.
+ **Saves repetitive work:** especially with many ad groups.
- **Desktop software:** it isn't available in the browser.
- **Technical interface:** first-time users need to learn the import format.
overall: Google Ads Editor is the best option for moving a large set of ads from a chat to an account. For one ad, copying the text is quicker.
:::

## 4. Find irrelevant search terms

Download the search terms report for the last 60 or 90 days first.

::: prompt Search term review
The attached file contains search terms, cost, clicks and conversions for [period].
Group terms with clicks and no conversions by reason: wrong product, wrong location, free, job search, research or other.
For each group, show the total cost, three examples and a suggested negative keyword with match type.
Compare every suggestion with my fact sheet. Warn me if it could block a relevant search.
Leave out terms with fewer than [number] clicks and tell me when there isn't enough data.
:::

**Check the answer:** look at the warnings before the savings. A broad negative such as "cheap" can block customers. Calculate the cost of one group yourself to verify the total.

::: tool karooya
best: Regular negative keyword work in accounts with many search terms
Karooya's Negative Keywords Tool analyzes search terms in Google Ads and Microsoft Advertising. It works at account, campaign and ad group level and includes Shopping and Dynamic Search Ads.
It groups individual words, phrases and close variants, then recommends negatives based on cost and conversions. You can inspect every related search before you approve a suggestion and undo it later. That makes it more suitable than prompt 4 for thousands of rows each month. The fee is $300 for six months for accounts that spend up to $10,000 a month, paid in one amount.
* **N-gram analysis:** finds words shared by many poor searches.
* **Conversion check:** warns about terms that bring results.
* **Shared negative lists:** store exclusions once and use them wherever they're needed.
+ **Specialized and thorough:** handles more data than a chat file.
+ **Clear review process:** approve, ignore or edit suggestions.
- **Six-month payment:** there's no low monthly entry option.
- **Single purpose:** it doesn't write ads or manage budgets.
overall: Karooya is worthwhile for larger search accounts. With a few hundred terms, the prompt and a manual review are sufficient.
:::

## 5. Compare the ad with the landing page

::: prompt Landing page check
Here's my ad: [paste]. Here's the text of its landing page: [paste].
Read both as a customer who's searching on a phone.
1. Where does the page confirm each promise in the ad? Quote the line.
2. Which question remains open before a purchase or inquiry?
3. What could make the visitor leave?
Suggest three changes in order of importance. Don't change prices or invent proof.
:::

**Check the answer:** make sure ChatGPT used the actual page. If you provided a link, ask it to quote the first heading.

::: tool clarity
best: Comparing ChatGPT's opinion with real visitor behavior
Microsoft Clarity records website sessions and displays heatmaps. It includes AI summaries and doesn't have a paid plan.
Prompt 5 evaluates text and structure. Clarity shows whether visitors notice them. Install it before you need the data, because it can't show earlier visits. Then filter recordings by landing page or campaign, and look for repeated behavior such as leaving at the price section or tapping an element that isn't a link. Give ChatGPT a summary of those observations and ask for possible solutions. If its original opinion and the recordings disagree, rely on the behavior you can observe.
* **Recordings:** show clicks, scrolling and navigation.
* **Heatmaps:** reveal which sections receive attention.
* **AI chat:** answers questions about collected behavior.
+ **Free for ongoing use:** no limit by paid tier.
+ **Evidence for changes:** more reliable than a general page review.
- **Requires visitors:** new pages don't have data yet.
- **Privacy setup:** disclose recordings and adjust consent settings where required.
overall: Clarity is a useful addition for any account with enough landing page traffic. It doesn't evaluate keywords or bids.
:::

## 6. Find wasted spend

::: prompt Waste analysis
Attached is my campaign report for the last 30 days with cost, clicks, conversions and settings.
Before you begin, check whether conversion tracking looks plausible. If it doesn't, stop and explain why.
Otherwise, list up to five areas with the highest spend and too few results.
For each one, show the figures, your confidence (low, medium or high), the reason and the smallest useful test.
Ignore areas with less than [amount] in spend.
:::

**Check the answer:** zero conversions in every campaign often indicate a tracking problem. Confirm that suggested savings don't include brand campaigns or new tests by mistake.

::: tool trueclicks
best: Consistent account checks to support the AI analysis
TrueClicks is PPC management software for Google Ads and Microsoft Advertising. It evaluates accounts against more than 100 best practices and also tracks budgets, performance and tasks.
Fixed checks have an advantage over a prompt: they examine the same settings every time. Run TrueClicks first, then ask ChatGPT to explain the most important findings and compare them with your business goals. Some problems can be corrected in bulk. All functions and unlimited users are included free for up to $50,000 in monthly ad spend. A high account score doesn't prove profitability, so prioritize issues by their cost.
* **Account score:** summarizes the condition of campaigns.
* **Bulk fixes:** correct common problems.
* **Budget monitoring:** compares spend with targets.
+ **Generous free limit:** covers most small businesses.
+ **Repeatable:** results can be compared over time.
- **Many recommendations:** you need to decide which ones matter.
- **Search focus:** social ad platforms aren't covered.
overall: TrueClicks is the strongest free addition for prompt 6. It provides systematic checks, while ChatGPT helps explain them.
:::

## 7. Explain a change in results

::: prompt Before-and-after analysis
Conversions changed from [number] in [period A] to [number] in [period B].
Attached are both periods by campaign and the change history.
Group possible causes into our changes, outside factors and normal variation.
For each cause, list evidence for and against it.
Finish with the single check that would provide the most certainty.
:::

**Check the answer:** small differences may be random. A drop from 14 to 11 conversions isn't enough to prove that an ad change failed.

::: tool optmyzr
best: Finding the source of a performance change when several people edit the account
Optmyzr is a PPC management platform for Google, Microsoft, Amazon, Meta and other channels. It offers optimization tools, a rule engine, reports, budget monitoring and AI assistance.
Its PPC Investigator helps trace a performance change by campaign, device and keyword. ChatGPT can access account data and strategies through Optmyzr's MCP server. If it proposes a change, the change is held for review under rules set by your team. That's helpful when several people edit an account and responsibility matters. The cost depends on ad spend, from $209 a month with yearly billing.
* **PPC Investigator:** breaks down the source of a change.
* **Rule Engine:** creates and automates custom checks.
* **Change review:** holds AI proposals for a person.
+ **Detailed analysis:** goes further than comparing two totals.
+ **Suitable for teams:** combines permissions, rules and approvals.
- **High starting price:** not economical for a small account.
- **Extensive product:** onboarding takes time.
overall: Optmyzr suits agencies and in-house specialists. A business owner with one campaign should use the prompt and Google's change history.
:::

## 8. Calculate budget scenarios

::: prompt Budget table
Use my fact sheet. Create a table for a monthly budget of [amount] with click prices of [low], [medium] and [high] and conversion rates of [low], [medium] and [high].
Show clicks, conversions, cost per conversion and profit or loss for every combination.
Show each formula and mark where I start to lose money.
Use only my figures.
:::

**Check the answer:** recalculate one row. If the medium scenario loses money, review the offer, conversion rate or target area before launching.

::: tool googlesheets
best: Turning a calculation into a reusable budget model
Google Sheets is an online spreadsheet for shared data, calculations and charts. It's free for personal accounts and also part of Google Workspace.
Ask ChatGPT for formulas and cell references, not only a finished table. Put budget, click price, conversion rate and margin in separate input cells. You can then update them with real results and see when a campaign becomes unprofitable. Sheets is also useful for counting headline characters and sorting search terms. Compare new formulas with a manual calculation before colleagues rely on them.
* **Custom formulas:** calculate cost, conversions and margin.
* **Shared editing:** keeps assumptions visible to the team.
* **Gemini functions:** can create and explain formulas.
+ **Transparent calculations:** each result can be traced.
+ **Flexible:** works for budgets, ad copy and keyword lists.
- **Manual structure:** you have to design the model.
- **No automatic judgment:** it won't tell you that an assumption is unrealistic.
overall: Use Google Sheets for calculations that you'll need again. ChatGPT is better suited to creating the model than storing it.
:::

## 9. Write a weekly report

::: prompt Five-line report
Compare [last week] with [the week before] using the attached data.
Line 1: spend, conversions and cost per conversion.
Line 2: the largest change and its likely cause.
Line 3: the main problem.
Line 4: one recommended action for this week.
Line 5: what remains uncertain.
Use exact figures and no general statements such as "a positive trend".
:::

**Check the answer:** compare all totals with Google Ads. If the periods include a holiday or a recent tracking change, add that information before you share the report.

::: tool windsor
best: Giving ChatGPT current report data without weekly downloads
Windsor.ai connects more than 350 marketing and business sources to AI assistants, spreadsheets, warehouses and BI tools. ChatGPT users can install its app from the directory.
After you connect Google Ads, prompt 9 can request the required dates directly. The same connection can add Analytics, store or CRM data, so the report shows more than ad platform conversions. A 30-day trial is followed by a free plan with one source and one account. Basic adds three sources and costs $23 a month, or $19 with yearly billing. Set ChatGPT to request approval before any campaign change, because Windsor.ai also has editing functions.
* **Direct data access:** retrieves reports in the chat.
* **Combined sources:** compares ads with sales or leads.
* **Long history:** includes up to 10 years on paid plans.
+ **Little setup:** no CSV or server address is necessary.
+ **Free permanent option:** covers one simple account.
- **Interpretation is up to ChatGPT:** define metrics and periods clearly.
- **More sources require a plan:** the free version doesn't suit multi-channel reports.
overall: Windsor.ai is a good choice for recurring questions about performance. If you create one report a month, a CSV may be enough.
:::

## 10. Check conversion tracking

::: prompt Tracking comparison
Here are daily conversions in Google Ads and actual sales or leads for the last 30 days: [paste both].
Show the days with the largest differences.
Is the platform number usually too high, usually too low or wrong after a certain date?
List likely causes for that pattern and explain how to test each one.
Don't assume that the two numbers must match exactly.
:::

**Check the answer:** differences in attribution and time zones are normal. A sudden break usually relates to a website, tag or consent change.

::: tool googleanalytics
best: Following visitors between the ad click and conversion
Google Analytics measures website and app activity. It shows traffic sources, pages, events and steps in a purchase or inquiry.
Use it to see whether visitors from Google Ads reach the website and complete the expected event. Place a test order or send a test form and watch the realtime report. If Google Ads records 100 clicks but Analytics shows 20 sessions, investigate page loading, consent and tagging before you edit campaigns. Export both daily series for prompt 10, using the same dates and time zone.
* **Realtime report:** confirms current test activity.
* **Traffic sources:** separate Google Ads from other channels.
* **Conversion paths:** show where visitors stop.
+ **Free for most websites:** no trial or ad spend limit.
+ **Independent comparison point:** helps locate a tracking gap.
- **Different counting:** figures won't equal Google Ads.
- **Setup errors remain possible:** Analytics can have missing tags too.
overall: Google Analytics is useful for finding where data is lost. Use actual orders or leads as the final reference.
:::

## 11. Prepare a paused campaign

This prompt requires a connected tool that can create campaigns.

::: prompt Build a paused search campaign
Using [tool], prepare a Google search campaign for [service] based on my fact sheet.
Use no more than two ad groups, only exact and phrase match, and no Display Network.
Target people located in [area]. The daily budget is [amount].
Show keywords, negative keywords, ads, final URL, location, network and budget before creation.
Wait for my approval. Create the campaign paused.
Then read it from the account and list every difference from the approved plan.
:::

**Check the answer:** open Google Ads and confirm location, networks, budget, bidding and conversion goal. Don't rely only on the confirmation in the chat.

::: tool adspirer
best: Researching and creating a Google Ads campaign from ChatGPT
Adspirer is an AI advertising platform for Google, Meta, LinkedIn, TikTok, Amazon and ChatGPT Ads. Its plugin, listed as Adspirer Advertising Agents, is available in ChatGPT.
It suits prompt 11 because research and creation belong to one process. Adspirer examines keywords, develops ad groups and copy, and prepares the campaign for approval. The free plan includes 15 tasks a month, while a complete Google campaign can use 8 to 12. Finish your fact sheet and landing page first, so tasks aren't spent on corrections. Plus costs $49 a month, or $40 billed yearly, for 150 tasks.
* **Keyword research:** provides volumes and bid information.
* **Search campaign creation:** builds structure, ads and extensions.
* **Performance checks:** reviews active campaigns later.
+ **Direct plugin installation:** no custom server is required.
+ **Complete workflow:** suitable for users without a finished keyword list.
- **Few free tasks:** one campaign can use most of the allowance.
- **Review remains necessary:** location and conversion settings affect cost directly.
overall: Adspirer is the best fit for creating campaigns from this prompt list. For analysis only, choose Windsor.ai or TrueClicks.
:::

## 12. Compare Google Ads with other channels

::: prompt Cross-platform comparison
Read my connected ad accounts for the last 30 days. Don't make changes.
Create a table with platform, spend, conversions, cost per conversion, rejected ads and broken links.
Explain that platforms attribute conversions differently.
Then answer: where would you test an additional [amount], where would you reduce spend, and what evidence supports each choice?
:::

**Check the answer:** compare the sum of all conversions with actual sales. Two platforms can claim the same customer.

::: tool mango
best: Comparing Google Ads with nine other platforms
Punchy Mango is an AI agent that connects Google, Meta, TikTok, LinkedIn, Microsoft, Pinterest, Snapchat, Reddit, Amazon and Apple ad accounts to ChatGPT, Claude and Cursor (now Grok Build).
Prompt 12 can use one connection and up to 90 days of data. Punchy Mango reports spend, results and cost and looks for rejected ads, broken links and waste. If you accept a recommendation, it prepares the change and waits for approval. It isn't suitable for prompt 4, because it can't read search terms or add negative keywords. In ChatGPT, it has to be added by address, which requires Business, Enterprise or Edu. It also works with Claude's free plan.
* **Combined account check:** covers all connected channels.
* **Approved changes:** can adjust status, budget and other supported settings.
* **Paused search campaigns:** creates basic Google search campaigns.
+ **Broad platform coverage:** useful for deciding where to spend next.
+ **Built-in approval:** no change is sent without confirmation.
- **Limited Google Ads depth:** no search terms, negatives or bid strategies.
- **Restricted ChatGPT access:** there's no listing in the plugin directory.
overall: Punchy Mango is useful if Google is one of several ad channels. Advertisers who only use Google should choose a search specialist.
:::

## Which prompts and tools should you start with?

Use the fact sheet, then prompts 4 and 6. They address the most common sources of avoidable cost and only need two exported reports.

- **For a new account:** Keyword Planner, prompts 1, 3 and 8, and Google Ads Editor.
- **For an active small account:** TrueClicks, Clarity and prompts 4, 5 and 6.
- **For regular reports:** Windsor.ai and prompt 9.
- **For campaign creation:** Adspirer and prompt 11.
- **For many search terms or a team:** Karooya for negatives and Optmyzr for account management.

Our guide on [how to run Google Ads from ChatGPT](/blog/how-to-run-google-ads-from-chatgpt) explains the connection and approval settings.

## FAQ

### Can ChatGPT create Google Ads?

It can write the text and campaign structure on any plan. To create a campaign in your account, it needs a connected tool such as Adspirer. Keep new campaigns paused until you've checked the settings.

### Is it safe to upload Google Ads reports to ChatGPT?

Remove personal data and confidential client information first. Check the data settings of your ChatGPT plan and your agreement with clients. Campaign names can also contain sensitive information.

### Why does ChatGPT exceed the headline limit?

Language models process text in units that don't correspond to individual characters. Ask for the count, but verify it with a spreadsheet or Google Ads Editor.

### Can ChatGPT find negative keywords?

Yes, if you provide the search terms report and explain what you don't offer. Review each suggestion for relevant searches that it could block. Without actual search terms, it can only suggest general exclusions.
