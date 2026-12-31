---
title: How to pick Google Ads keywords with AI
keyword: google ads keywords with ai
kind: How to
live: 2027-04-02T04:37:00Z
desc: Use AI to find Google Ads keywords, check them against real search volumes and click prices, and cut the list to about 15. Six steps, two prompts and 13 tools.
---
Most keyword lists start with the words a company uses for its own service. Customers often use different ones. A plumbing company may bid on "pipe restoration services" while the people who need it type "water coming through kitchen ceiling".

AI assistants are good at closing that gap, because they can produce the many ways a person might describe a problem. They're not a source for search volumes or click prices. Unless an assistant is connected to a keyword database, any number it gives you is a guess.

This guide combines both. You'll collect customer language, expand it with AI, check it in Google Keyword Planner, calculate the most you can pay for a click and cut the result to about 15 keywords. After that, you'll find 13 tools for the individual steps. The information on them comes from each company's website and pricing page, read in December 2026.

## What you need before you start

- **A Google Ads account with billing details:** Keyword Planner is free, but Google only opens it once the account setup is complete. You don't need an active campaign.
- **An AI assistant:** a free plan of Claude or ChatGPT is enough for a list of this size.
- **Real customer sentences:** emails, call notes, reviews or form messages.
- **Three business figures:** the profit from an average sale, the share of inquiries that become customers, and the share of website visitors who get in touch.
- **A landing page for each main service:** you'll check every keyword against it.

The examples below use a plumbing company that serves one city.

## Step 1: Collect the words customers use

Spend a few minutes gathering original wording before you open any tool. Useful places are:

- The first sentence of recent customer emails and messages
- Notes from phone calls
- Reviews of your company and of competitors
- The **Search terms** report in Google Ads, if you've advertised before
- The queries in Google Search Console, if your website already gets visitors

Copy the sentences without correcting them. "No hot water but the boiler is on" tells you more than "boiler issue", because it shows the symptom the customer sees. Many people don't know the name of the service they need.

## Step 2: Ask AI for searches by situation

A request for "50 keywords for plumbing" usually returns 50 variations of the same phrase. You get a wider list when you describe different situations and ask for searches in each of them.

::: prompt Searches by situation
My business: [what you do, in one sentence]. Area: [city or country]. Average profit per sale: [amount].

These are sentences from real customers: [paste them].

Write 12 Google searches for each of these situations:
1. The person has an urgent problem right now.
2. The person has noticed a symptom but doesn't know the cause.
3. The person knows which service they need and is comparing companies or prices.
4. The person only wants information and is unlikely to buy.

Use short, natural wording, as people type it. Don't give search volumes or prices.

Then list 20 searches that contain the same words but mean something else.
:::

The third group usually has the clearest intent to buy, for example "water heater replacement cost". The first group is valuable for urgent services. The second can work if you have a page that explains the symptom. Leave the fourth group out of your campaign at the start.

Keep the final list of 20 searches as well. For a plumber, it might include *jobs, salary, course, license, supplies* and *how to*. These become your negative keywords, which tell Google when not to show your ad.

## Step 3: Check the list in Keyword Planner

In Google Ads, open the **Tools** menu and choose **Keyword Planner** under **Planning**. There are two starting points:

- **Get search volume and forecasts** checks a list you already have. Start here and paste your AI ideas.
- **Discover new keywords** suggests related terms from a phrase or a web page. Use it afterwards to fill gaps.

Before you read the figures, set the location to the area you serve and choose the right language. A national search volume says little about a city.

Note three values for each keyword: monthly searches, competition and the range for a top-of-page bid. Accounts without active spend typically see broad ranges for search volume. That's enough to compare phrases, but not to predict sales.

Don't remove a phrase only because its volume is low. A keyword with 30 searches a month can be worthwhile if a customer brings in several hundred dollars. Very specific searches may also show no data at all, although people use them.

## Step 4: Calculate the most you can pay for a click

Use this formula:

**Profit per sale × share of inquiries that become customers × share of visitors who inquire = break-even click price**

As an example, assume a plumbing job leaves $450 after costs. One in three inquiries becomes a job, and one in ten visitors gets in touch. That's $450 × 0.33 × 0.10, or about $15 per click. At that price, you'd earn nothing. If you want to keep half of the profit, your limit is around $7.50.

If you don't know how many visitors inquire, use a cautious 5% until you have your own data. In this example, that would halve the limit.

Now compare the limit with the bid ranges from Keyword Planner. Remove keywords whose low estimate is already above it, even if competitors bid on them. Mark those near the limit and add them later if the campaign works.

## Step 5: Choose match types

The match type controls how closely a search has to relate to your keyword:

- **Exact match**, written as [water heater repair]: searches with the same meaning or intent.
- **Phrase match**, written as "water heater repair": searches that include the meaning of your phrase.
- **Broad match**, written without symbols: a wide range of searches related to the keyword.

Google recommends broad match together with Smart Bidding, which adjusts bids by the likelihood of a conversion. That approach needs conversion data. For a new account, start with exact and phrase match, then test broad match in a separate ad group once you have a steady number of conversions.

Exact match isn't literal. Google also shows your ad for searches it considers equivalent, so negative keywords remain important.

## Step 6: Reduce the list to about 15 keywords

Ask these questions about every remaining keyword:

1. Would you pay your maximum click price for this visitor?
2. Does your landing page answer the search directly?
3. Is it different in meaning from the other keywords on the list?

The third question removes the most. "Water heater repair", "repair water heater" and "water heater repairs" don't need separate entries, because Google treats them as close variants.

Sort what's left into ad groups that share one ad and one page. For the plumbing company, that could be:

- **Emergency:** emergency plumber, burst pipe repair, plumber open now
- **Water heaters:** water heater repair, water heater replacement cost, no hot water
- **Drains:** drain cleaning service, blocked sewer line, kitchen drain repair

With a small budget, 15 keywords collect enough clicks to judge. A list of 300 spreads the same money too thinly.

::: prompt Review my final keyword list
Here is my keyword list with monthly searches and bid ranges from Google Keyword Planner: [paste].

My maximum price per click is [amount]. My landing page says: [paste the text].

1. Which keywords could have a second meaning? Name it.
2. Which keywords mean the same thing?
3. Which searches does the landing page not answer?
4. Which keywords should I remove first, and why?

Use only the figures I've given you. Suggest removals, not additions.
:::

## Common problems

- **The AI gives you volumes anyway:** ignore them and repeat the instruction. Only use numbers from Keyword Planner or a keyword tool.
- **Every keyword is above your limit:** look for more specific phrases, improve the landing page or raise the share of inquiries you win. If that isn't enough, search ads may not suit this service.
- **Keyword Planner shows no data:** widen the area for the research, then set the correct area again in the campaign.
- **The ads get clicks from irrelevant searches:** open the **Search terms** report every few days in the first weeks, add useful searches and exclude the rest. Our guide to [finding wasted spend in Google Ads](/blog/how-to-find-wasted-spend-in-google-ads) explains that review.

## 13 tools for picking Google Ads keywords

The tools are grouped by the step they support. A free assistant, Keyword Planner and a spreadsheet are enough to complete the whole process.

::: names
:::

| Tool | Best for | Starting price | Shows search volume |
|---|---|---|---|
| Claude | Customer language | Free | No, unless connected to a data source |
| Keyword Tool | Autocomplete phrases | Free, Pro from $68 a month billed yearly | Pro only |
| Punchy Mango | Building the campaign | Free, then $29 a month | No |
| Google Keyword Planner | Volumes and bid ranges | Free | Yes |
| Google Trends | Seasons | Free | Relative interest only |
| Search Console | Your existing queries | Free | Your own impressions |
| SpyFu | Competitors' paid keywords | $33 a month | Yes |
| Semrush | Research and launch together | $99 a month | Yes |
| Mangools | Ads compared with SEO | $37.70 a month, billed yearly | Yes |
| Ahrefs | Teams that already use it for SEO | $129 a month with AI access | Yes |
| Google Sheets | Sorting and deciding | Free | No |
| Karooya | Negative keywords | $300 for six months | Uses your search terms |
| Adspirer | Research and campaign building | Free, then $49 a month | Yes, from Keyword Planner |

## Finding ideas

::: tool claude
best: Turning customer sentences into realistic searches
Claude is Anthropic's AI assistant. It runs on the web, on desktop and on phones and can read files such as exported emails or keyword lists. Connectors add other services, including several advertising and SEO tools.
For keyword research, use it in Steps 2 and 6. Give it customer sentences and separate situations, and it will suggest symptoms, questions and price searches that aren't in your marketing copy. Later, paste the Keyword Planner figures into the same chat and ask it to find duplicates and double meanings. A project can keep your services, areas and excluded words, so you don't have to repeat them for the next campaign.
* **File analysis:** reads spreadsheets, documents and exported reviews.
* **Projects:** store background information for repeated research.
* **Connectors:** bring in data from tools such as Ahrefs, Semrush or Adspirer.
+ **Broad vocabulary:** covers symptoms and informal wording that databases may group together.
+ **Useful for reviews:** compares keywords with the text of your landing page.
+ **Free plan:** sufficient for a small keyword list.
- **No search data by itself:** volumes and prices need another source.
- **Tends to give long lists:** you have to set a number and ask for removals.
overall: Claude is a good first step for anyone whose customers describe the service differently from the company. It can't replace Keyword Planner for the figures.
:::

::: tool keywordtool
best: Long, specific phrases from Google's own suggestions
Keyword Tool collects autocomplete suggestions from Google and other search platforms, such as YouTube, Bing and Amazon. You enter a term, choose one of more than 190 Google domains and a language, and receive a list of phrases. It's used for SEO, content planning and search ads.
Because the phrases come from autocomplete, they reflect searches people have made. That makes the tool a useful check on the ideas from an AI assistant. The free version can return over 750 suggestions for one term without an account, but it shows no figures. For the volumes, copy the best phrases into Keyword Planner. Pro adds volume, cost per click, competition and trends, with 50 searches a day on the lowest plan.
* **Autocomplete research:** adds letters and numbers to your term to find longer phrases.
* **Question keywords:** separates searches that are phrased as questions.
* **18 platforms on Pro:** includes marketplaces and video search.
+ **Based on real suggestions:** the phrases aren't invented by a language model.
+ **No sign-up for the free version:** quick to use for one research session.
+ **Wide language support:** suitable for campaigns in several countries.
- **No numbers for free:** volume and click prices require Pro.
- **Many informational results:** you'll need to remove questions with no intent to buy.
overall: The free version is a worthwhile addition to an AI brainstorm. Pro makes sense if you research keywords every week.
:::

## Building the campaign

::: tool mango
best: Turning a finished keyword list into a paused search campaign
Punchy Mango is an AI agent for paid ads that runs inside ChatGPT, Claude and Cursor (now Grok Build). It connects to ten ad platforms, including Google, and combines campaign setup with account checks and the production of images, video and audio.
It fits at the end of this process. You provide the selected keywords with match types, the landing page and a daily budget, and it prepares a Google search campaign with ad texts. It shows the plan first and creates the campaign paused after you agree. Location targeting covers whole countries only, so a local company has to set its city or radius in Google Ads before switching the campaign on. Negative keywords also have to be entered there. Results are reported per campaign, ad group and ad, not per keyword.
* **Search campaign setup:** creates the campaign, ad group, keywords and one ad.
* **Approval step:** waits for your agreement before each change.
* **Daily limit:** starts at $50 per ad account and can only be raised by you.
+ **Simple handover:** an approved list becomes a campaign without forms.
+ **Protected against early spending:** campaigns start paused.
+ **Free plan:** one ad account and 15 tasks a month.
- **No keyword figures:** volumes and prices must come from another tool.
- **No negative keywords or search terms:** that work stays in Google Ads.
overall: Punchy Mango suits small advertisers who have chosen their keywords and want help with the setup. For research or search term management, use Adspirer or Google Ads.
:::

::: tool adspirer
best: Researching prices and creating the campaign in one conversation
Adspirer is an AI agent for paid advertising that works in ChatGPT, Claude, Slack and email. It supports Google, Meta, TikTok, LinkedIn, Amazon and ChatGPT Ads, and it plans, builds and reviews campaigns from written instructions.
It's the only campaign builder on this list that also retrieves data from Keyword Planner. You can ask for volumes, click estimates and competition, remove unsuitable terms in the chat and then have the search campaign created. It's paused until you approve it. After the launch, Adspirer can read the search terms and add negative keywords. Do your own selection before it builds, because its example campaign on the website contains 126 keywords. You can try the workflow on the free plan, which allows 15 tasks a month.
* **Live keyword data:** volume, click price and competition for a term or a business description.
* **Ad text within limits:** writes headlines and descriptions to Google's character counts.
* **Search term analysis:** shows the original searches behind your clicks.
+ **Fewer transfers:** research, texts and campaign stay in one place.
+ **Paused campaigns:** nothing runs before you've reviewed it.
+ **Covers maintenance:** negative keywords can be added from the chat.
- **Task limits:** detailed research reduces the monthly allowance.
- **Easy to accept too many keywords:** give it a maximum number.
overall: Adspirer is the most complete option here for people who want to work in a chat. If you enjoy working in Google Ads directly, Keyword Planner provides the same data at no cost.
:::

## Checking demand and prices

::: tool keywordplanner
best: Search volumes and bid ranges directly from Google
Google Keyword Planner is part of every fully set up Google Ads account. It suggests keywords from a phrase or a website, shows historical search volumes and estimates what a click may cost. It's meant for people who plan search campaigns, from a first test to a large account.
It's the central tool of this guide, because Steps 3 and 4 depend on its figures. You can upload the AI list, limit it to a location and language, and sort by bid range. The forecast then estimates clicks and conversions for a given budget, and the plan can be turned into a campaign. Accounts that aren't spending see broad volume ranges, while an active campaign gives access to more detailed estimates.
* **Keyword ideas:** starts from phrases or from a page address.
* **Historical data:** shows monthly searches and seasonal changes.
* **Forecasts:** estimate results for your planned spend.
+ **Primary source:** the figures come from the platform where you'll buy the clicks.
+ **Location data:** you can check demand for the area you serve.
+ **Direct route to a campaign:** no export is needed.
- **Billing details required:** you can't open it with an unfinished account.
- **Broad ranges without spend:** small differences between keywords aren't visible.
overall: Everyone who runs Google search ads should use Keyword Planner before paying for another tool. Add a second source for ideas, because its suggestions stay close to what you enter.
:::

::: tool googletrends
best: Finding out when demand rises and falls
Google Trends shows how interest in a search term changes over time and between regions. It's a free website that needs no account. Results are shown on a relative scale, so they describe the development of a term and not the number of searches.
Use it after Keyword Planner to decide when a keyword deserves budget. A search for "frozen pipe repair" over five years, for example, shows in which weeks interest starts to rise in your state. You can also compare two names for the same service and see which one is more common in your region. Unlike Keyword Planner, it gives no click prices, so it can't tell you whether a term is affordable.
* **Time comparison:** displays interest across days or many years.
* **Term comparison:** places several searches in one chart.
* **Regional view:** shows where a term is most popular.
+ **Clear seasonality:** helps you set start dates and budgets.
+ **Free and open:** no advertising account is needed.
+ **Useful for wording:** reveals regional differences between terms.
- **No absolute volumes:** a high value doesn't mean many searches.
- **Little data for small places:** local terms often return no result.
overall: Google Trends is a helpful extra check for seasonal services and products. It isn't enough to build a keyword list.
:::

::: tool searchconsole
best: Using queries that already lead to your website
Google Search Console reports how your website performs in Google's unpaid results. It's free for website owners and lists the queries for which your pages appeared, along with impressions, clicks and average position. You have to verify that the site belongs to you.
For ads, sort the queries by impressions and look for commercial phrases with few clicks or a low position. People are searching for something you offer, but they don't reach your page. Testing such a phrase as an exact match keyword can bring that traffic sooner than SEO work would. The report also shows wording you may not have considered in Step 1. It covers your own site only and has no bid information.
* **Query report:** lists searches with impressions, clicks and position.
* **Page filter:** shows which queries belong to a specific landing page.
* **Email alerts:** inform you about technical problems on the site.
+ **Actual data for your site:** not a market estimate.
+ **Shows gaps in visibility:** useful for deciding where ads add something.
+ **No cost:** available for every verified website.
- **Needs an established site:** new websites have little data.
- **Unpaid search only:** it doesn't show ad costs or conversions from ads.
overall: Search Console is worth checking if your website has been online for several months. New businesses can skip it and return later.
:::

## Researching competitors

::: tool spyfu
best: Seeing which keywords competitors have paid for over time
SpyFu is a competitor research tool for paid and unpaid Google search. You enter a domain and see the keywords it has bought, its ads and estimated clicks and costs. It covers 38 countries and keeps more than 18 years of history.
The history is what makes it relevant here. A competitor that has kept a keyword for a long time probably considers it profitable, whereas terms that disappear quickly may have failed. You can also compare your domain with several rivals to find keywords they buy and you don't. Check your maximum click price before adopting any of them, since a larger company may accept higher costs. The site says membership starts at $33 a month.
* **Competitor keywords:** can be downloaded without a limit, according to SpyFu.
* **Ad history:** shows earlier ad texts and tests.
* **Negative keyword suggestions:** point to broad matches that competitors dropped.
+ **Long history:** separates lasting keywords from short tests.
+ **Focused on search ads:** paid data isn't an add-on to an SEO product.
+ **Preview on the homepage:** look up a domain before you subscribe.
- **Limited view of small advertisers:** local companies may have little data.
- **Estimates:** costs and clicks aren't taken from the competitor's account.
overall: SpyFu is a good purchase for a month if you compete with established advertisers. It adds little in a local market with few bidders.
:::

::: tool semrush
best: Agencies that research, write and launch in one toolkit
Semrush is a marketing platform for SEO, content, AI visibility and advertising. Its Advertising Toolkit is sold separately and covers research on competitors' search and Shopping ads, campaign creation and an AI agent that gives recommendations. It belongs to Adobe.
The toolkit links several steps from this guide. You can study the keywords and ads of a competitor, then use the Ads Launch Assistant to create and publish campaigns on Google and Meta. The Base plan costs $99 a month and includes 100 AI-written Google ad texts. The Pro plan for $220 adds competitors' display, video and social ads, which you don't need for keyword selection. A 7-day trial covers a single research project.
* **Advertising Research:** shows competitors' search campaigns and keywords.
* **PLA Research:** covers Google Shopping ads.
* **Ads Launch Assistant:** creates and manages campaigns.
+ **Complete process:** research and launch use the same product.
+ **Large database:** 142 country databases for international campaigns.
+ **Trial for both plans:** enough time to test one market.
- **Expensive for occasional use:** SpyFu costs a third for competitor keywords.
- **Several toolkits:** SEO features need a separate subscription.
overall: Semrush suits agencies and in-house teams that research keywords all year. A business that builds one or two campaigns should stay with free tools.
:::

::: tool mangools
best: Deciding whether to buy a keyword or write a page about it
Mangools is a set of SEO tools for freelancers, small companies and marketing teams. Its keyword tool, KWFinder, shows search volume, click prices, search intent and a difficulty score for unpaid rankings. The other tools cover rankings, backlinks and website analysis.
The combination of click price and difficulty answers a question Keyword Planner leaves open. If a term is expensive but easy to rank for, an article may be the better investment. If ranking is difficult and the click is affordable, an ad makes more sense. KWFinder works with more than 65,000 locations, including cities. The Basic plan allows 100 keyword searches in 24 hours, with up to 200 suggestions each.
* **KWFinder:** finds related keywords and shows volume, price and difficulty.
* **City-level data:** adjusts the research to a local market.
* **Bulk analysis:** checks a list from another source.
+ **Helps to divide work:** shows which terms suit ads and which suit content.
+ **Easy to learn:** the interface is limited to the essential figures.
+ **API and MCP included:** on all paid plans.
- **No link to ad accounts:** you transfer the keywords yourself.
- **Short refund period:** refunds end 48 hours after you pay.
overall: Mangools is a sensible choice for small teams that plan ads and content together. If you only buy ads, Keyword Planner covers the necessary data.
:::

::: tool ahrefs
best: Companies that already use it for SEO
Ahrefs is a marketing platform for search and AI visibility, best known for its data on keywords, backlinks and competing websites. Keywords Explorer provides search volumes and related terms, and Site Explorer shows the keywords a domain receives traffic from. It's built for SEO specialists, content teams and agencies.
You can use it to extend a keyword list with terms that bring visitors to a competitor's service pages. Lite, at $129 a month, includes MCP access, so an assistant such as Claude can query the data and filter it by your criteria. Lite has 1,000 credits per user and six months of history. Keyword clusters and search intent start with Standard at $249. For ads alone, SpyFu is cheaper and more specific.
* **Keywords Explorer:** offers volumes, ideas and ranking data by country.
* **Site Explorer:** analyzes the pages and keywords of any domain.
* **MCP server:** connects the data to AI assistants.
+ **Extensive data:** useful for large and international keyword sets.
+ **Works in a chat:** questions can combine several filters.
+ **Shared with SEO:** one subscription supports two channels.
- **High starting price for ads work:** most features concern unpaid search.
- **Credits on Lite:** intensive research can use up the monthly amount.
overall: Use Ahrefs for ad keywords if your company already pays for it. Don't subscribe only to prepare a search campaign.
:::

## Sorting and maintaining the list

::: tool googlesheets
best: Making the final selection in one place
Google Sheets is a spreadsheet application that works in the browser and on phones. It's free with a personal Google account and included in Google Workspace for companies. Several people can edit a file at the same time, and Gemini can write formulas in eligible plans.
For keywords, create columns for the phrase, situation, monthly searches, bid range, landing page and decision. A formula can mark every keyword above your maximum click price. Sorting by landing page then shows whether an ad group has a page to lead to. Keep rejected keywords on a second tab with the reason, so nobody adds them again six months later. The finished columns can be copied into Google Ads.
* **Filters and sorting:** group keywords by price, intent or page.
* **Conditional formatting:** highlights terms over your limit.
* **Shared editing:** lets sales staff or clients comment on the list.
+ **Transparent decisions:** every removal can be documented.
+ **Accepts any source:** combines data from all tools on this page.
+ **No extra cost:** available to anyone with a Google account.
- **No keyword data:** everything has to be imported.
- **Manual updates:** prices and volumes become outdated.
overall: A spreadsheet is sufficient for almost every small account. Larger accounts with thousands of terms will need a PPC tool or Google Ads Editor.
:::

::: tool karooya
best: Finding negative keywords after the campaign has started
Karooya's Negative Keywords Tool analyzes the search terms in Google Ads and Microsoft Ads. It groups words, phrases and close variants, and suggests which ones to exclude. It's intended for advertisers and agencies with enough traffic to make manual reviews slow.
It supports the work that follows Step 6. The tool evaluates clicks, cost and conversions for each word across all searches that contain it. This reveals terms that waste money in many small amounts. Before you confirm a suggestion, you can see the affected searches. Exclusions can be applied to campaigns, ad groups or shared lists and undone later. The fee for accounts spending up to $10,000 a month is $300 for six months, paid in advance.
* **N-gram analysis:** measures the cost of single words and phrases.
* **Close-variant groups:** treats forms such as nurse and nursing together.
* **Bulk review:** approve or ignore suggestions in groups.
+ **Checks conversions first:** reduces the risk of blocking useful searches.
+ **Google and Microsoft Ads:** the same review for both platforms.
+ **Trial without a card:** shows suggestions from your own account.
- **Nothing to analyze at launch:** it needs existing search data.
- **Six-month billing:** you can't subscribe for one month.
overall: Karooya is useful for accounts with many search terms and little time for reviews. New advertisers should begin with the free Search terms report.
:::

## FAQ

### Can ChatGPT or Claude give me accurate search volumes?

Not without a connection to a keyword database. A language model can produce numbers that look plausible but have no source. Use Keyword Planner, or connect a tool such as Adspirer, Semrush or Ahrefs that supplies the data.

### How many keywords should a new Google Ads campaign have?

There's no official number that fits everyone. For a small budget, 10 to 20 keywords in two or three ad groups are manageable and collect data faster. Add more when the existing ones have enough clicks to evaluate.

### Is Google Keyword Planner free?

Yes. You need a Google Ads account with completed setup and billing information, but you don't have to run ads. Accounts without active spend typically see broad ranges for search volumes.

### How often should I update my keywords?

Check the Search terms report every few days in the first two weeks and then weekly or every two weeks. Review the entire list when your prices, services or landing pages change.
