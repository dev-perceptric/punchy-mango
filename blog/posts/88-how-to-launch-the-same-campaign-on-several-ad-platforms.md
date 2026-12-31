---
title: How to launch the same campaign on several ad platforms
keyword: launch campaign on multiple ad platforms
kind: How to
live: 2027-01-24T16:35:00Z
desc: Launch a campaign on multiple ad platforms in eight steps: one brief, adapted ads, a budget split, consistent links and reliable results. With 12 tools.
---
Running one offer on Google, Meta, Pinterest and TikTok means more than copying an ad four times. The offer, price and landing page stay the same everywhere, while the message, format and goal are adapted to each platform.

This guide takes you from a shared brief to a comparison of results in eight steps, with prompts you can use in ChatGPT, Claude or another AI assistant. It then covers 12 tools that can build campaigns or prepare creatives for several platforms. Their functions and prices come from public documentation read in December 2026.

## What you need before you start

- **A proven offer:** you should already know that people buy the product, ideally from an existing campaign.
- **Your profit per order:** this is the maximum amount an order may cost in advertising.
- **Access to each ad account:** billing, business verification and the relevant Page or profile must be ready.
- **Conversion tracking:** install the tag or pixel of every platform on your website and test it.
- **One landing page:** all ads should lead to the same offer and price.

The guide uses one example throughout. An online store sells a jacket for $78 and keeps $34 after product and shipping costs. It has $1,500 for four weeks. To cover the ad budget, it needs about 45 orders across all platforms ($1,500 divided by $34).

## Step 1: Decide how many platforms your budget supports

Each platform needs data to learn which people respond. Four campaigns with $10 a day often learn more slowly than one with $40.

- **Under $1,000 a month:** concentrate on one platform.
- **No proven platform yet:** test two, usually one search platform and one social platform.
- **One profitable platform:** keep it running and add another with a separate test budget.

In the example, Meta already produces sales. The store adds Google Search and Pinterest and runs a short test on TikTok.

## Step 2: Write one master brief

The brief prevents differences in price, delivery time or claims. Ask an AI assistant to collect the information:

::: prompt Create the master brief
Ask me one question at a time until you have the following:

- Product or service in one sentence
- Price, shipping cost and delivery time
- Target customer and the problem they want to solve
- Main benefit and the evidence for it
- Claims we can and can't make
- Landing page
- Campaign goal and maximum cost per result
- Start date, end date and total budget

Summarize everything on one page. Put all facts that must be identical on every platform in a section called "Fixed information".
:::

## Step 3: Adapt the message to each platform

- **Google Search:** people have already expressed a need. Use the product category, price and main benefit in headlines of up to 30 characters and descriptions of up to 90.
- **Meta:** people are looking at personal content. Show the product or problem immediately and keep the main text to about 125 characters, so that it isn't cut off.
- **Pinterest:** people collect ideas and plan purchases. Use a vertical 2:3 image, such as 1000 x 1500 pixels, and descriptive search terms in the title.
- **TikTok:** people expect vertical video. Show the product in use within the first two seconds and add captions.

::: prompt Adapt one brief for four platforms
Use this master brief: [paste].

Create a version for Google Search, Meta, Pinterest and TikTok. For each platform, provide:
1. The situation in which the person sees the ad
2. The main message for this situation
3. Ad copy within these limits:
   Google: 10 headlines up to 30 characters, 4 descriptions up to 90
   Meta: 3 primary texts up to 125 characters, 3 headlines up to 40
   Pinterest: 3 titles with the key words first, 3 descriptions
   TikTok: 3 scripts for a 15-second video, with the first two seconds described
4. The required image or video and its aspect ratio

Compare all versions with "Fixed information" and list every difference.
:::

### Produce the creatives in one session

Record the main scene vertically with free space around the product. You can use that version for TikTok, Reels and Stories. Photograph the same scene so that you can crop it to 4:5 for Meta and 2:3 for Pinterest. Google Search ads work without images.

## Step 4: Set a goal and budget for each platform

Don't divide the budget equally. Give the largest share to the platform with proven results and enough money to each test.

| Platform | Daily budget | Duration | Total | Goal |
|---|---|---|---|---|
| Meta | $25 | 28 days | $700 | Sales |
| Google Search | $15 | 28 days | $420 | Sales |
| Pinterest | $10 | 28 days | $280 | Traffic |
| TikTok | $20 | 5 days | $100 | Traffic |

TikTok requires at least $20 a day for an ad group, so the example uses a shorter test. Sales campaigns make sense where the tag has already recorded purchases. A new account with no conversion data can start with traffic, but judge it by engaged visits and later orders, not only by cheap clicks.

## Step 5: Use one naming system and tagged links

Consistent names let you filter reports by offer, platform or ad. A practical pattern is `brand_offer_platform_ad`, written in lowercase.

Add these parameters to every link:

- `utm_source`: google, meta, pinterest or tiktok
- `utm_medium`: paid
- `utm_campaign`: the same campaign name everywhere, such as winter-jacket
- `utm_content`: the individual ad, such as fit-comparison

::: prompt Create names and links
Create a table for these platforms and ads: [list].
Use the naming pattern brand_offer_platform_ad in lowercase, with hyphens inside each part and no spaces.
Columns: platform, campaign name, ad name and final URL.
Add utm_source, utm_medium=paid, utm_campaign=[campaign] and utm_content=[ad].
Check that each URL is unique and that all lead to [landing page].
:::

## Step 6: Build every campaign as a draft

Create all campaigns before you activate the first one. If you use an AI tool with access to your accounts, limit it to one platform at a time:

::: prompt Build paused campaigns
Build the campaigns from the approved plan. Work on one platform at a time and wait for my confirmation before you continue. Keep everything paused.

1. Meta: sales, $25 a day, [ads]
2. Google Search: sales, $15 a day, [keywords, negative keywords, ads]
3. Pinterest: traffic, $10 a day, [Pins]
4. TikTok: traffic, $20 a day for 5 days, [videos]

If you can't create a setting, tell me and give me the manual steps.
At the end, list name, goal, budget, dates, link and status for each campaign. Compare all ad text with "Fixed information".
:::

Since January 1, 2027, TikTok no longer accepts new manual campaigns for sales, app promotion or lead generation through its API, except for Search campaigns. External tools have to create them as Smart+ campaigns. You can still create manual traffic campaigns, as in this example.

## Step 7: Test tracking and launch in stages

1. Place a test order and confirm that each platform records it.
2. Open every ad link on a phone and check price, product and parameters.
3. Submit ads two or three days before the planned start, because review times vary.
4. Activate the proven platform first and the others at intervals of one or two days. This makes it easier to locate a problem.
5. Check delivery, rejected ads and spending after 24 hours.

## Step 8: Compare results without counting orders twice

A customer may see a TikTok video, click a Meta ad and buy after a Google search. All three platforms can claim the same order. If you add their conversions, the total may exceed the number of actual sales.

Use this order instead:

1. **Total result:** divide all ad spend by orders in your store. In the example, the result should be below $34.
2. **Trend by platform:** compare each platform with its own previous weeks.
3. **Customer survey:** ask "Where did you first hear about us?" after the purchase.
4. **Pause test:** turn one platform off for two weeks and observe total orders, if the volume is large enough.

After four weeks, move budget gradually from the weakest platform to the strongest. Avoid several large changes at the same time.

## Common problems and fixes

- **Different prices or claims:** compare every ad with the fixed information and update all platforms on the same day.
- **Many clicks but no orders:** open the landing page on a phone and verify that the ad promises the same offer.
- **Visitors appear under the wrong source:** correct inconsistent UTM values. Existing data usually can't be changed.
- **Building Microsoft campaigns takes too long:** import your Google Ads campaigns in Microsoft Advertising and review budgets, targeting and tracking afterwards.

## 12 tools for launching campaigns on several platforms

::: names
:::

| Tool | Role | Starting price | Builds on the four example platforms |
|---|---|---|---|
| Punchy Mango | Creatives and simple campaigns | Free, then $29 a month | All four |
| Pipeboard | Detailed campaign building | Free, then $29.90 a month | All four |
| Adspirer | Research and campaign building | Free, then $49 a month | Google, Meta, TikTok |
| Synter | Broad platform coverage | $20 a month | Check actions per platform |
| Markifact | Repeatable launch workflows | $79 a month | Check actions per platform |
| AdKit | Draft review for teams | $49 a month | All four |
| Plai | Guided web interface | $97 a month | Google, Meta, TikTok |
| Shown | Automated setup | $29 a month | Google, Meta, TikTok |
| Smartly | Enterprise creative and media | Custom | All four |
| Pomelli | Campaign ideas and images | Free | Creatives only |
| Pencil | Creative variations | $14 a month | Social and display launches |
| CapCut | Video adaptation | Free | Creatives only |

## Campaign builders that work in an AI chat

::: tool mango
best: One-person businesses that need creatives and campaigns
Punchy Mango is an AI agent for ten ad platforms that works in ChatGPT, Claude and Cursor (now Grok Build). It can generate images, video and voiceovers and prepare campaigns in the same conversation.
For the example, it could create a vertical video, adapt images and set up Meta, Google Search, Pinterest and TikTok one after another. You approve each step, and campaigns remain paused. A new campaign begins with one ad set and one ad, to which you can add more ads. Pinterest campaigns are available for traffic, awareness or engagement, not for sales. Because the free plan includes one ad account, a four-platform launch requires the Pro plan at $99 a month for up to 10 accounts.
* **Platform formats:** creates visuals in 1:1, 4:5, 9:16 and 16:9.
* **Step-by-step approval:** confirms each campaign before it's sent.
* **Daily limit per account:** starts at $50 and is controlled outside the chat.
+ **Few file transfers:** creatives can go directly into an ad.
+ **Same procedure everywhere:** useful if you don't know each ads manager.
+ **Clear creative cost:** the price appears before generation.
- **No 2:3 images:** the standard Pinterest format needs another tool.
- **No negative keywords:** add them manually in Google Ads.
overall: Punchy Mango fits a single operator with simple campaigns and a need for new visuals. Teams and complex accounts should compare AdKit and Pipeboard.
:::

::: tool pipeboard
best: Experienced advertisers who want detailed control on every platform
Pipeboard connects AI assistants to 11 ad platforms, including Google, Meta, Pinterest, TikTok, LinkedIn and Amazon. It offers more than 700 tools for reports and campaign changes through one connection.
For a launch across platforms, you provide the finished plan and ask the assistant to create each campaign with specific settings. Pipeboard is well suited to accounts with several ad sets or unusual targeting, because its functions are detailed. It doesn't make creative decisions or produce images. Each ad account needs a slot. The four platforms in the example exceed the three slots on Pro, so you'd pay for an additional slot at $10 a month.
* **Cross-platform connection:** gives the assistant access to all accounts in one conversation.
* **Meta campaign copies:** duplicates a complete structure on paid plans.
* **Creative Library:** organizes Meta images and videos next to results.
+ **Detailed settings:** suitable for advanced campaign structures.
+ **Unlimited runs on paid plans:** repeated checks don't increase the price.
+ **Full example coverage:** no second campaign tool is needed.
- **Slots per account:** several platforms and brands raise the cost.
- **No planning or creative production:** you need to supply both.
overall: Pipeboard is the best option here for advertisers who already know which settings they need. Beginners will find Punchy Mango or Shown easier to use.
:::

::: tool adspirer
best: Researching demand before you divide the budget
Adspirer is an AI agent that plans, creates and monitors campaigns on Google, Meta, TikTok, LinkedIn, Amazon and ChatGPT Ads. You can use it in ChatGPT, Claude, Slack or by email.
It's most useful at the planning stage. Google Keyword Planner data shows search volume and estimated click prices, so you can judge whether a $15 daily search budget is realistic. Adspirer then builds campaigns and leaves them paused. A full launch uses several tasks, so the 15 monthly tasks on the free plan are enough for testing but not for a complete multi-platform campaign. Pinterest has to be built elsewhere.
* **Keyword research:** provides volume, competition and cost estimates.
* **Campaign builder:** creates ad groups, targeting and ad copy from a brief.
* **Asset checks:** compare creatives with platform requirements.
+ **Better budget assumptions:** search data supports the initial split.
+ **Broad campaign types:** includes Performance Max and Meta carousels.
+ **Works in common chat tools:** no additional dashboard is required.
- **No Pinterest support:** the example needs a second tool.
- **Task-based plans:** large launches use the allowance quickly.
overall: Adspirer is a good choice for Google, Meta and TikTok launches that need research. Choose Pipeboard or AdKit if Pinterest is essential.
:::

::: tool synter
best: Campaigns that include less common ad channels
Synter is an AI media buying platform for more than 30 ad platforms, including social, search, connected TV and programmatic advertising. It can be used in its Campaign IDE or through Claude, Grok and other AI tools.
You enter a prompt, website or media brief and receive a plan across channels. Campaigns stay paused until approval. Solo costs $20 a month and includes the same amount in AI and usage credits. Platform depth varies, so ask which goals and ad formats can be created for each channel in your plan. The free, read-only MCP server is useful for checking account connections before you subscribe.
* **Campaign IDE:** turns a brief into a cross-channel media plan.
* **Creative Studio:** creates ad variations for selected formats.
* **Reusable audiences:** sync segments to several platforms.
+ **Largest channel selection:** includes platforms the other tools don't support.
+ **Low starting price:** suitable for a limited test.
+ **Free data access:** accounts can be reviewed without write access.
- **Uneven functionality:** not every platform offers the same campaign options.
- **Usage credits:** creative and agent work can add to the monthly cost.
overall: Consider Synter for a media plan beyond the usual social and search platforms.
:::

::: tool markifact
best: Teams that repeat the same launch process every month
Markifact provides AI agents, automated workflows and MCP connections for more than 50 marketing platforms. It covers advertising as well as analytics, spreadsheets, websites and communication tools.
A launch workflow can read approved ads from a sheet, check names and links, prepare campaigns and request confirmation in Slack. That takes time to configure, but it reduces work when the same process is used for every product or client. Pro costs $79 a month with 3,000 credits and one user. Creating 100 ads in one batch uses one credit, according to the pricing page.
* **Workflow builder:** connects preparation, launch and reporting steps.
* **Spreadsheet input:** uses structured campaign data.
* **Remote approval:** sends decisions to Slack, WhatsApp or email.
+ **Consistent execution:** names, links and checks follow the same process.
+ **Unlimited ad accounts:** useful for several brands.
+ **Efficient bulk work:** many ads can be handled in one operation.
- **Initial setup:** a one-time campaign may not justify it.
- **One user on Pro:** teams need the $249 plan.
overall: Markifact pays off when launches happen regularly. For a single campaign, use a direct campaign builder.
:::

## Tools with their own interface

::: tool adkit
best: Teams that review every campaign before publication
AdKit manages Meta, Google, TikTok, LinkedIn, X, Reddit, Microsoft, Pinterest and ChatGPT Ads. You can work in its web app or through an AI agent.
In a multi-platform launch, the main benefit is the shared draft area. A media buyer can prepare all versions, while a manager checks price, message and links before publication. Set the project to drafts only, because new projects allow publishing by default. Single Project costs $49 a month, or $29 with yearly billing, and includes one account on each platform. That covers the example without charging per platform.
* **Shared drafts:** keep unpublished campaigns visible to the team.
* **Bulk upload:** creates ads from many images and videos.
* **AI studio:** generates and adapts creatives.
+ **One price for connected platforms:** four accounts fit in the smallest plan.
+ **Defined review stage:** approval doesn't depend on a chat history.
+ **Chat and web interface:** team members can use the method they prefer.
- **No Snapchat or Amazon:** these channels require another product.
- **Pinterest is in beta:** test the required settings first.
overall: AdKit is the most suitable option here for teams with a separate reviewer. Solo users who need more guidance should consider Shown or Punchy Mango.
:::

::: tool plai
best: Small businesses that prefer guided forms to a chat
Plai is a marketing platform for paid ads, social posts, creatives and leads. It supports Google, Meta, TikTok, LinkedIn and additional channels.
It reads your website and helps you create campaigns through a web interface. You review the audience, budget, copy and creative before launch and can see results in one dashboard. The Brand plan includes unlimited campaigns for one business at $97 a month. In the example, this equals more than 6% of the four-week ad budget. Publishing isn't available during the trial, so use the trial to evaluate setup and drafts.
* **Guided campaign setup:** asks for the information each platform needs.
* **AI Creative Hub:** generates images, videos and ad copy.
* **Optimize for Me:** adjusts campaign elements after launch.
+ **Easy to follow:** no prompts or technical connection are needed.
+ **Broad Google support:** includes Search, Shopping, Demand Gen and Performance Max.
+ **Organic posts included:** content and ads can be planned together.
- **High share of small budgets:** compare the fee with your ad spend.
- **Limited expert control:** complex structures are easier in specialized tools.
overall: Plai suits small businesses that want one visual workspace and regularly launch campaigns. For a one-time launch, use the platforms' own ad managers.
:::

::: tool shown
best: Beginners who want software to handle setup and optimization
Shown is an automated advertising platform for small businesses. Supported channels are Google, Microsoft, Meta, TikTok and X.
You enter information about your business, and Shown prepares targeting, text and banners. After launch, it continues to test ads, pause weak keywords and suggest new targeting. Starter includes three campaigns and 30 creatives for $29 a month, so the example would need to omit Pinterest. Connect your own ad accounts. If you use Shown's accounts, a 20% commission applies, which would add $300 to a $1,500 budget.
* **Automated campaign setup:** selects text, targeting and creatives.
* **Continuous optimization:** pauses weak keywords and tests new ads.
* **Unified dashboard:** compares supported channels.
+ **Little prior knowledge required:** the platform explains each stage.
+ **Affordable subscription:** suitable for up to three campaigns.
+ **Trial without a card:** 7 days to review the setup.
- **No Pinterest:** that campaign must be managed separately.
- **Commission for managed accounts:** choose the account option carefully.
overall: Shown is a practical choice for beginners who accept automated decisions. Advertisers who want to control every version should use a draft-based tool.
:::

::: tool smartly
best: Large brands with many products, countries and formats
Smartly is an enterprise platform for creative production, media buying and reporting. It supports major social networks, Google, YouTube, display and connected TV.
A central template can be connected to product data and translated into versions for each market. Media teams then launch and adjust campaigns in the same platform. For a launch with hundreds of combinations, this reduces manual uploads and inconsistencies. It requires a sales process, onboarding and staff who maintain templates and feeds. Prices aren't public, so request a quote early in your planning.
* **Template production:** adapts designs by product, language and format.
* **Cross-channel campaigns:** manages launch and updates centrally.
* **Predictive budget allocation:** recommends or applies changes based on performance.
+ **Handles large volumes:** suitable for international product campaigns.
+ **Creative and media connected:** performance can guide the next version.
+ **Service available:** onboarding and creative support reduce internal work.
- **Not designed for small budgets:** implementation is too extensive.
- **No public price or trial:** evaluation takes time.
overall: Smartly is appropriate for large organizations with continuous multi-market campaigns. The example store should choose a simpler tool.
:::

## Tools for adapting creatives

::: tool pomelli
best: Developing a consistent visual direction at no cost
Pomelli is an experiment from Google Labs. It analyzes a website and generates campaign ideas, images and text that match the brand's colors, fonts and tone.
Use it after the master brief to explore visual directions for social platforms. A shared style helps people recognize the store when they see it on Meta and Pinterest. Pomelli doesn't publish campaigns or test platform settings. Compare generated product images with the original, because details can change. The service is free at the moment and available only in countries listed by Google.
* **Brand profile:** extracts visual and written style from the website.
* **Campaign suggestions:** propose themes and copy.
* **Image generation:** creates assets that can be downloaded.
+ **No subscription:** useful for early concepts.
+ **Little preparation:** a website address is enough to begin.
+ **Consistent style:** helps align ads across channels.
- **Experimental service:** functions and availability can change.
- **No campaign creation:** you still need another tool or manual setup.
overall: Pomelli is useful for initial ideas and brand direction. Don't rely on it as the only source for accurate product images.
:::

::: tool pencil
best: Producing several creative versions with different AI models
Pencil combines image, video and text models from companies such as OpenAI, Google, Adobe and Runway. It can launch and track ads on Facebook, Instagram, TikTok, YouTube, Google Display and LinkedIn.
Core costs $14 a month and includes 50 generations. Four platforms with three versions each already require at least 12 outputs, and text or edits can also count. Prepare the approved message first and use generations only for the visuals you need. Pencil scores creatives before launch, but the score is a prediction and doesn't replace a test. It doesn't build Google Search campaigns.
* **Multiple AI models:** lets you choose the model for each asset.
* **Creative scoring:** estimates likely performance.
* **Format variations:** adapts concepts for different placements.
+ **Low monthly price:** suitable for a small creative test.
+ **Images and video together:** reduces the need for separate subscriptions.
+ **Launch and tracking included:** creative results can be reviewed later.
- **Small allowance:** 50 generations require careful planning.
- **License terms:** on smaller plans, Pencil retains ownership and grants you a license.
overall: Pencil is a good addition for social and display creatives. Use a separate campaign builder for search and Pinterest.
:::

::: tool capcut
best: Turning one recording into several platform versions
CapCut is a video and image editor for desktop, mobile and the web. The free plan includes basic editing, while Pro costs $19.99 a month and adds premium functions and AI credits.
Start with the vertical master recording and create a 15-second version for TikTok and Reels. Then adjust the crop, captions and first scene for other placements and export a still frame for image ads. Remove platform watermarks and use music that is licensed for advertising. Each file must be uploaded to the ad platform manually or through another tool.
* **Aspect ratio changes:** adapt a project to vertical, square or wide formats.
* **Automatic captions:** create and style subtitles.
* **Background removal:** isolates people or products.
+ **Sufficient free version:** simple edits don't need a subscription.
+ **Fast versioning:** a project can be duplicated for each platform.
+ **Works on common devices:** recording and editing can happen on a phone.
- **No campaign management:** targeting and budgets are handled elsewhere.
- **Commercial music limits:** not every track may be used in ads.
overall: CapCut is a useful editing tool alongside any campaign builder. It's unnecessary if your team already works in another video editor.
:::

## Which tool should you use?

- **You know the settings you need:** Pipeboard.
- **You work alone and need images or video:** Punchy Mango, with a separate editor for 2:3 Pins.
- **Several people approve campaigns:** AdKit.
- **You need help with search demand and budgets:** Adspirer.
- **You want a guided, largely automated service:** Shown, or Plai for broader functions.
- **You launch every month:** Markifact.
- **You manage campaigns in many markets:** Smartly.

For ongoing management after the launch, compare the products in our guide to [AI tools for managing ads on several platforms](/blog/best-ai-tools-for-managing-ads-on-several-platforms).

## FAQ

### Should I use the same ad on every platform?

Keep the offer, price and main facts identical, but change the format and message. A search ad should answer a specific query, while a TikTok ad needs a clear visual opening. Copying one ad unchanged usually ignores these differences.

### How much budget do I need for several ad platforms?

There's no universal minimum. As a rough guide, concentrate on one platform if you have less than $1,000 a month. Add another when the first is profitable or when you can fund a separate test without reducing its data.

### Can campaigns on Google and Meta start at the same time?

Yes. Prepare both as drafts, verify tracking and activate them one or two days apart if you want to identify problems easily. Tools such as Pipeboard, Adspirer, AdKit and Punchy Mango support both platforms.

### Why do my platforms report more sales than my store?

Several platforms can take credit for the same order, because each uses its own attribution rules. Use the order count in your store for the total result and compare each platform mainly with its own past performance.

### Can I copy Google Ads campaigns to other platforms?

Microsoft Advertising has a direct Google Ads import. Social platforms use different structures and formats, so you need to rebuild the campaign and adapt the ads. AI tools can speed up that work but should keep the results as drafts.
