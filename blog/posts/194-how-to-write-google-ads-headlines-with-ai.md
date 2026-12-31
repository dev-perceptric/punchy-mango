---
title: How to write Google Ads headlines with AI
keyword: write google ads headlines with ai
kind: How to
live: 2027-03-01T14:05:00Z
desc: Write Google Ads headlines with AI in seven steps, from the fact sheet and prompts to character counts, asset reports and 12 tools.
---
A responsive search ad needs up to 15 headlines of 30 characters each. AI can draft them in seconds, but two problems appear in almost every first attempt: the lines are generic, and several of them are too long.

Both have simple causes. The AI writes generic lines when it has no facts about your business, and it estimates character counts instead of measuring them. Good preparation solves the first problem and a spreadsheet solves the second.

This guide covers the full process: collecting facts, grouping searches, prompting, checking length, launching the ad and replacing weak headlines later. It also reviews 12 tools for the individual steps. Technical details come from Google's help pages and the tool providers' websites, as read in December 2026.

## What you need before you start

- **A landing page:** every claim in the ad has to be confirmed there.
- **10 to 20 real searches:** from Keyword Planner, your search terms report or customer calls.
- **Customer feedback:** reviews, emails or notes from sales conversations.
- **A spreadsheet:** to count characters and record results.
- **A Google Ads account:** for publishing and for the asset report.

Google's limits for a responsive search ad are:

| Asset | Minimum | Maximum | Characters |
|---|---|---|---|
| Headlines | 3 | 15 | 30 |
| Descriptions | 2 | 4 | 90 |
| Display path fields | 0 | 2 | 15 |

The example in this guide is a house cleaning company in Columbus, Ohio, that charges from $120 per visit.

## Step 1: Write a fact sheet

A prompt such as "write headlines for a cleaning company" gives the AI nothing specific to work with. Write down the following first:

- **Numbers:** visits from $120, 14 employees, 7 days a week.
- **Differences:** the same cleaner for every visit, all supplies included.
- **Customer concerns:** strangers in the house, damaged furniture, long contracts.
- **Customer wording:** short quotes from reviews.
- **Exclusions:** claims you can't prove, such as "best in the city" or certifications you don't hold.

Check each fact against the landing page. If the ad states a price and the page only offers a contact form, visitors have a reason to leave.

## Step 2: Group searches by intent

Collect the exact phrases people type, even if your industry uses other terms. Then group them by what the person wants:

1. **Regular cleaning:** "house cleaning columbus", "weekly home cleaner near me"
2. **One-time jobs:** "move out cleaning columbus", "deep cleaning service"
3. **Price research:** "house cleaning cost", "cleaning service prices"

Create one ad group and one set of headlines for each intent. Someone who searches for move-out cleaning should see those words in the ad and reach a page about that service.

## Step 3: Use three focused prompts

One request for 15 headlines usually returns 15 similar lines. Separate the work by purpose and set the limit at 26 characters. The margin leaves room for the AI's counting errors.

::: prompt 1. Headlines that match the search
You write headlines for Google search ads.
Ad group: [regular house cleaning in Columbus].
Searches in this group: [paste them].
Facts: [paste the fact sheet].

Write 8 headlines that show immediately that I offer what the person searched for.
- No more than 26 characters, including spaces
- Use the wording of the searches
- No exclamation marks, no words in capitals, no phone numbers
- Each headline must make sense on its own

Return only the list.
:::

::: prompt 2. Headlines only my business can use
Use the same facts. Write 12 headlines that a competitor couldn't use, because each contains a fact specific to my business.

- No more than 26 characters
- One fact per headline
- Write numbers as digits
- Don't repeat the search terms

Then list the facts you didn't use and give the reason.
:::

::: prompt 3. Headlines that answer concerns
These are concerns from real customers: [paste 5 to 10].

Write 8 headlines of no more than 26 characters that answer a concern with one of my facts.
Avoid general phrases such as "peace of mind" or "stress-free".
If no fact answers a concern, skip it and tell me which one is missing.
:::

For the cleaning company, the three prompts could produce "House Cleaning in Columbus", "We Bring All Supplies" and "Same Cleaner Every Visit".

## Step 4: Count the characters in a spreadsheet

Paste the headlines into column A of Google Sheets and enter `=LEN(A2)` in column B. Copy the formula down and filter for values above 30. Don't rely on a character column created by the AI.

When a line is too long, tell the AI what has to stay. A general request to shorten it often removes the useful part:

- **Too long, 31 characters:** You Always Get the Same Cleaner
- **Shortened without guidance, 25 characters:** Consistent Cleaning Staff
- **Shortened with "keep same cleaner and visit", 24 characters:** Same Cleaner Every Visit

The last version keeps the specific promise. The second could belong to any company.

## Step 5: Check combinations

Google can show up to three headlines together and in any order. It may also place a headline at the start of the description or use one as an additional link. Every line has to work in several positions.

Select random groups of three and read them together. Replace lines that repeat the same words, such as "House Cleaning in Columbus" next to "Columbus House Cleaning". A practical mix for 15 headlines is:

- 4 or 5 that match the search
- 5 or 6 with specific facts
- 2 or 3 that answer concerns
- 1 or 2 with a next step, such as "See Open Times Online"

Vary the length as well, so short and long lines can be combined.

Pinning fixes a headline to a position. Google doesn't recommend it for most advertisers, because it reduces the number of combinations. Use it where a statement is legally required, and pin two or three alternatives to the same position if possible.

## Step 6: Create the ad and review it before launch

You can enter the headlines manually in Google Ads, import them with Google Ads Editor or use a connected AI tool. In each case, keep the campaign paused until you've checked:

1. the spelling, price and offer
2. the final URL and the display path
3. the locations and the daily budget
4. the preview on mobile and desktop

Google recommends at least two responsive search ads per ad group. Give the second ad a different main argument, for example price in one and the same cleaner in the other. Rearranging identical headlines doesn't create a useful comparison.

## Step 7: Replace weak headlines after a few weeks

In Google Ads, open **Ads**, find the responsive search ad and select **View asset details**. The table lists impressions, clicks, conversions and other figures for each headline.

Interpret the figures with care. A headline always appears with others, so its click rate and cost aren't its own result. Google describes them as directional. The clearest signal is a lack of impressions: if a headline has none after several weeks, replace it.

::: prompt Monthly headline review
Asset report: [paste or attach].
Current headlines: [paste].
New customer comments: [paste].

1. List headlines with few or no impressions after [5] weeks.
2. Describe the themes of the headlines with the most conversions. Remember that headlines are shown in combinations.
3. Write 4 replacements of no more than 26 characters. Two should develop the strongest theme and two should test a new one.

Recommend no more than 3 changes and explain each.
:::

Change up to three headlines at a time and record the date. If you replace everything at once, you lose the basis for comparison.

## Common mistakes

- **Asking for all 15 at once:** the later lines tend to repeat the first ones.
- **Copying competitor ads:** you end up with the claims every searcher has already seen.
- **Using keyword insertion everywhere:** it can create awkward or wrong headlines when a search term doesn't fit the sentence.
- **Accepting automatic text without review:** Google can generate assets from your website. Check them against your facts and remove those you don't want.
- **Judging the ad by its ad strength rating:** the rating reflects variety and relevance of the assets, not your sales.

## 12 tools for writing and managing Google Ads headlines

The tools are arranged in the order of the steps above. Most accounts need three or four of them.

::: names
:::

## Research: facts, searches and competitors

::: tool googlebusiness
best: Finding customer wording in reviews
Google Business Profile is Google's free listing for businesses on Search and Maps. It shows hours, services, photos and reviews, and reports how customers found the listing.
For headlines, the reviews are the useful part. Copy the most recent 30 into your AI assistant and ask which benefits and concerns are mentioned most often, with a quote for each. The profile also shows search terms that led people to your business, which adds real wording for step 2. Don't use a customer's name or a full quote in an ad without permission.
* **Reviews:** document what customers value after the purchase.
* **Search terms:** show phrases people used to find the profile.
* **Service list:** helps you check whether ad and offer match.
+ **Free source of real wording:** no research tool is needed for the first draft.
+ **Shows local demand:** the data relates to your own business.
- **Depends on review volume:** a new business has little to analyze.
- **No writing features for ads:** you transfer the text yourself.
overall: Every local business should start here. Online-only companies can use product reviews and support messages in the same way.
:::

::: tool mangools
best: Simple keyword research for small budgets
Mangools is a set of SEO tools that includes KWFinder for keyword research. It shows search volume, related terms, difficulty and the estimated cost per click for many countries and cities.
Use it in step 2 to compare several ways of describing the same service. Search volume tells you which phrase deserves a place in the headlines, and the related searches can reveal a separate intent. A limited free version allows a few lookups a day. Basic costs $37.70 a month on yearly billing and includes 100 keyword searches per 24 hours. It's easier to use than Semrush but gives you less information about competitors' ads.
* **KWFinder:** suggests keywords with volume and click prices.
* **City-level data:** covers more than 65,000 locations.
* **Bulk analysis:** checks a list of keywords at once.
+ **Clear interface:** suitable for people who rarely do keyword research.
+ **Free entry:** a few daily lookups cover a small ad group.
- **Focused on SEO:** it doesn't write or manage ads.
- **Weekly plan limits differ by feature:** compare them before you subscribe.
overall: Mangools suits small businesses that find Keyword Planner difficult to read. Skip it if your search terms report already contains enough data.
:::

::: tool semrush
best: Comparing your message with competitors' search ads
Semrush is a marketing research platform for SEO, competitor analysis and advertising. Its Advertising Toolkit covers Google and Meta ads and includes research, copy generation and campaign launch.
Before you write, look up three competitors and record the claims in their current ads. Lines used by all of them won't distinguish you, so give more space to facts they can't use. The toolkit's Ads Launch Assistant also writes up to 100 Google ads a month on the Base plan. That plan costs $99 a month, which is difficult to justify for headline writing alone.
* **Advertising Research:** lists competitors' paid keywords and ad texts.
* **Ads Launch Assistant:** drafts and publishes Google and Meta ads.
* **Ads AI Agent:** answers questions about campaigns in a chat.
+ **Competitive context:** shows which claims are already common.
+ **7-day trial:** enough time for a one-off analysis.
- **High price for one task:** other tools write headlines for less.
- **Several toolkits:** the advertising features are sold separately from SEO.
overall: Semrush is worthwhile for teams in competitive markets that will use the research every month. Small advertisers can complete the analysis during the trial.
:::

::: tool callrail
best: Businesses whose customers call before they buy
CallRail tracks which ads, pages and campaigns lead to phone calls. It records and transcribes calls and can also track text messages and forms.
Transcripts are a strong source for headlines, because callers state their main question in the first sentences. Review ten calls, note the opening question of each and look for repetition. If several callers ask whether supplies are included, that belongs in a headline. Lead Tracking costs $55 a month, or $50 on yearly billing, with five numbers and 250 minutes. Automatic summaries require the Lead Conversion plan. Inform callers about recording as your local law requires.
* **Source tracking:** assigns calls to campaigns and keywords.
* **Transcription:** makes conversations searchable.
* **Conversion data:** sends qualified calls to Google Ads.
+ **Real buying questions:** the wording comes from people ready to act.
+ **Measures results as well:** you can see which ads generate calls.
- **Ongoing cost:** hard to justify only for copy research.
- **Summaries cost more:** the entry plan has fewer conversation features.
overall: CallRail makes sense for service businesses that depend on calls. For online stores, reviews and chat messages provide the same information.
:::

## Publishing: campaigns and maintenance

::: tool mango
best: Using approved headlines in a first search campaign
Punchy Mango is an ad management agent that runs in ChatGPT, Claude and Cursor (now Grok Build). It supports ten ad platforms and can also create images and video for the other channels.
You write and check the headlines with your assistant, then ask it to build a Google search campaign with your keywords, link and daily budget. It's created paused after you approve it. For the cleaning company, one step remains in Google Ads: Punchy Mango targets whole countries only, so set Columbus as the location before you switch the campaign on. It can't edit the text of a live Google ad either, which means that step 7 also takes place in Google Ads.
* **Search campaigns:** support traffic, leads and sales as goals.
* **Approval step:** shows the text and budget before anything is created.
* **Rejection check:** finds disapproved ads and broken links.
+ **Same argument on other channels:** the message can be reused for Meta or LinkedIn.
+ **Low-cost test:** one ad account and 15 monthly tasks are free.
- **No search term or negative keyword tools:** you manage both in Google Ads.
- **No local targeting:** city and radius settings are manual.
overall: Punchy Mango suits small advertisers who plan to use several platforms. For ongoing Google search management, choose Adspirer or work directly in Google Ads.
:::

::: tool googleads
best: Publishing small campaigns and reading asset results
Google Ads is the platform where the headlines run. There's no software fee, and new advertisers may qualify for ad credit after a minimum spend.
The responsive search ad editor shows the character count, a preview and the ad strength while you type. After launch, the asset report provides the only headline-level data from the source. You can also pin, pause and replace headlines there. Google can suggest or generate text based on your website. Review automatically created assets in the campaign settings and decide whether you want them.
* **Asset report:** lists impressions and conversions per headline.
* **Combinations report:** shows which assets were displayed together.
* **Ad strength:** flags missing variety or keyword relevance.
+ **Complete control:** every setting can be edited.
+ **Original data:** no delay or conversion between tools.
- **Slow for many ad groups:** each field is filled individually.
- **Recommendations aren't neutral:** check them against your goals and budget.
overall: Google Ads is enough for one or two campaigns, and you'll need it for the review in step 7 in any case. Use Editor for larger volumes.
:::

::: tool googleadseditor
best: Importing headlines for many ad groups
Google Ads Editor is a free desktop application for managing campaigns offline and in bulk. Changes stay on your computer until you post them.
Three ad groups with two ads each can contain up to 90 headline fields. In Editor, you paste or import them from a spreadsheet, check the errors and post everything together. Lines that exceed the limit are flagged on your computer, before they reach the account. It has no AI writing features, so prepare the text in Claude and Google Sheets first.
* **Bulk import:** creates ads from CSV files or pasted tables.
* **Error check:** finds long lines and missing fields before posting.
* **Search and replace:** changes a price or term in all ads.
+ **Efficient for large accounts:** repeated entry isn't necessary.
+ **Safe preparation:** nothing changes online before you post.
- **Requires practice:** the interface assumes knowledge of Google Ads.
- **Desktop only:** you need to install and update it.
overall: Learn Google Ads Editor once you manage more than about five ad groups. For a single ad, entering the text in Google Ads is faster.
:::

::: tool adspirer
best: Going from keyword research to a paused search campaign
Adspirer is a paid media agent for Google, Meta, TikTok, LinkedIn, Amazon and ChatGPT Ads. Requests can be sent from ChatGPT, Claude, Slack or an email.
It combines several steps of this guide. It researches keywords with their click costs, creates ad groups, writes the ads and leaves the campaign paused for review. Supply your own headlines or fact sheet, because a short brief leads to general copy. Usage is counted in tasks, and building a Google campaign uses 8 to 12. The free plan has 15 a month, and Plus costs $49 for 150.
* **Keyword research:** includes volumes and expected click prices.
* **Campaign builder:** creates ad groups, keywords and ads together.
* **Account checks:** reviews pacing and performance on a schedule.
+ **Fewer manual steps:** research and campaign structure stay connected.
+ **Paused by default:** you can edit the text before launch.
- **Free plan covers about one build:** revisions use further tasks.
- **Generic text with a thin brief:** the fact sheet is still necessary.
overall: Adspirer is the most complete option here for building new Google search campaigns. It offers little advantage if you only want to replace a few headlines.
:::

::: tool notfair
best: Checking whether a headline change improved results
NotFair connects AI agents to Google, Microsoft, Meta, LinkedIn, TikTok, Reddit, X and ChatGPT Ads. It analyzes accounts, prepares changes and asks for approval before applying them.
Its value for headlines comes after publication. You can ask it to compare the period before and after a replacement, look at search terms from the same weeks and undo a supported Google Ads change. Leave enough time between checks, since small accounts have too little data after a few days. New users have unlimited operations for 7 days, followed by 300 a month for two ad accounts. Growth costs $99 a month.
* **Before-and-after comparison:** relates a change to later results.
* **Search term analysis:** identifies mismatched queries and negative keywords.
* **Undo:** reverses supported changes on Google Ads.
+ **Supports regular reviews:** changes and outcomes are recorded together.
+ **Generous free plan:** 300 operations cover a monthly check.
- **Correlation isn't proof:** season and budget also affect the comparison.
- **Large price step:** heavy use leads to the $99 plan.
overall: NotFair is helpful if you change ads often and want a history of the effect. It isn't necessary for writing the first version.
:::

## Writing: drafts, counting and previews

::: tool claude
best: Producing focused drafts from a detailed brief
Claude is a general AI assistant that writes and edits text, reads files and works with long instructions. It's available on the web, on desktop and on mobile.
Headline writing consists mainly of constraints, and Claude can follow a list of permitted facts, banned phrases and formats across several requests. Save the fact sheet and search groups in a project, then run the three prompts separately. Ask it to point out headlines that a competitor could also use. The character count still needs a formula, because language models work with word fragments and not letters.
* **Projects:** keep the fact sheet available for each ad group.
* **File reading:** analyzes exported reports and lists of reviews.
* **Revision by instruction:** changes one part of a line and keeps the rest.
+ **Good control through instructions:** exclusions and tone can be defined precisely.
+ **Usable for free:** the free plan is enough for a small campaign.
- **Unreliable counting:** check every line in a spreadsheet.
- **No search data:** it doesn't know real volumes without a connected source.
overall: Claude is a good default for drafting. Any capable assistant will work if you supply the same fact sheet and prompts.
:::

::: tool googlesheets
best: Checking length and keeping a record of tests
Google Sheets is Google's online spreadsheet, free with a personal account. Gemini features can fill tables and write formulas from a written request.
For this process, set up one row per headline with columns for ad group, purpose, length, publishing date and outcome. The LEN function measures the characters, and conditional formatting can mark any line over 30. A shared sheet also gives colleagues a place to approve wording before it's published. The finished table can be imported into Google Ads Editor, so nothing has to be typed twice.
* **LEN formula:** counts every character, including spaces.
* **Conditional formatting:** highlights lines above the limit.
* **Comments:** collect approval next to each headline.
+ **Exact results:** it removes the most common error in AI drafts.
+ **Long-term record:** you can avoid repeating failed ideas.
- **Manual upkeep:** results have to be added regularly.
- **No ad preview:** you don't see headlines in combination.
overall: Google Sheets is essential for this process and costs nothing. Use it with whichever AI tool writes the drafts.
:::

::: tool ppcadeditor
best: Showing realistic previews to a client or manager
PPC Ad Editor creates mockups of ads for Google, Meta, LinkedIn and other channels. Its AI assistant, Albert, drafts an ad from a business description or a website.
Enter your headlines and descriptions to see how they look as a search ad. This makes repetition and awkward combinations easier to spot than in a list. You can share a link for comments and export the result as a file for Google Ads Editor. The free plan covers mockups and one AI-generated ad. Formal approvals are part of Studio, which starts at $149 a month and is intended for agencies.
* **Ad previews:** cover 15 formats on nine channels.
* **Review links:** collect comments without a login to the ad account.
* **File export:** prepares the ad for import into Google Ads.
+ **Better reviews:** stakeholders see an ad and not a spreadsheet.
+ **No account needed to start:** the editor can be tested immediately.
- **Expensive approvals:** the paid plan isn't meant for one small business.
- **No publishing:** you import the exported file yourself.
overall: PPC Ad Editor is useful when someone else has to approve the ad. If you work alone, the preview in Google Ads is sufficient.
:::

## How to choose

- **One small campaign:** Claude, Google Sheets and Google Ads are free and cover all seven steps.
- **You don't know which searches to target:** add Keyword Planner or Mangools. Use Semrush if competitors' ads matter.
- **You want research and setup in one request:** Adspirer.
- **You also advertise on social platforms:** Punchy Mango can use the same offer on up to ten platforms.
- **You manage many ad groups:** prepare the text in a sheet and import it with Google Ads Editor.
- **Others approve your ads:** share a preview from PPC Ad Editor.

If you prefer dedicated generators to a general assistant, see our comparison of [AI headline generators for Google Ads](/blog/best-ai-headline-generators-for-google-ads).

## FAQ

### How many headlines do I need for one ad?

Google accepts between 3 and 15. Aim for 10 to 15 that differ in content, because the system needs options to combine. Ten distinct headlines are better than 15 with several repetitions.

### Does Google allow headlines written by AI?

Yes. Google offers text generation in Google Ads itself. The usual advertising policies apply, so you're responsible for accurate claims, permitted trademarks and correct formatting.

### Why does AI get the character limit wrong?

Language models process text in fragments and don't count individual letters reliably. Ask for 26 characters or fewer, then measure each line with a spreadsheet formula.

### Should the keyword be in every headline?

No. Include it in about four or five of the 15. The remaining headlines should give reasons to choose your business, otherwise most combinations will repeat the search term.

### How often should I change my headlines?

Review the asset report about once a month, or later if the ad has little traffic. Replace headlines without impressions and keep the rest stable long enough to compare results.
