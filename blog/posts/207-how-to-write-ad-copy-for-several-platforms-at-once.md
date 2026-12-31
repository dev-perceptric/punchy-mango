---
title: How to write ad copy for several platforms at once
keyword: ad copy for multiple platforms
kind: How to
live: 2027-03-05T08:53:00Z
desc: Write ad copy for Google, Meta, LinkedIn, TikTok and Pinterest from one message, with character limits, prompts, a five-part check and 12 tools.
---
Using the same ad text on every platform rarely works. A Facebook text is too long for a Google headline, and a search headline doesn't give a LinkedIn reader enough reason to stop.

Writing each ad from the beginning creates a different problem. Prices, promises and product details start to vary, and it becomes hard to compare the results.

This guide shows a method between the two: define one message, collect all texts in one table and adapt them to each platform. You'll find current character limits, prompts to copy and a check for the finished table. The second part compares 12 tools for writing, reviewing and publishing. Limits come from the platforms' help pages, and tool details from each provider's website in December 2026.

## What you need before you start

- **One product or offer:** don't combine several products in one table.
- **Verified facts:** price, delivery, return period and proof for each claim.
- **A landing page:** every promise in an ad must appear there.
- **An AI assistant and a spreadsheet:** the first writes, the second checks.
- **A list of platforms:** include only those you can fund for several weeks.

The example in this guide is an online store that sells a wall desk for $240. It folds to a depth of 4 inches, holds 60 pounds, ships free and can be returned within 60 days. The product is invented.

## Step 1: Write a message card

The card contains what stays the same on every platform. It has four lines:

1. **Main benefit:** a full desk that's only 4 inches deep when folded.
2. **Proof:** holds 60 pounds, shown in a video.
3. **Offer:** $240, free shipping, 60-day returns.
4. **Next step:** see how it folds.

If the main benefit doesn't fit into one sentence, clarify it before you continue. AI will otherwise choose a different benefit for each platform. You can use the format from our guide to [writing an ad brief an AI can use](/blog/how-to-write-an-ad-brief-an-ai-can-use) for more complex products.

## Step 2: Note the limits of each platform

Use the recommended length as your target and not the technical maximum, because longer texts may be shortened in the feed.

| Platform | Text field | Length |
|---|---|---|
| Google Search | 3 to 15 headlines | 30 characters each |
| Google Search | 2 to 4 descriptions | 90 characters each |
| Microsoft Search | Headlines and descriptions | Same as Google |
| Meta feed image | Primary text | 50 to 150 characters recommended |
| Meta feed image | Headline | 27 characters recommended |
| LinkedIn single image | Intro text | 150 characters recommended, 3,000 maximum |
| LinkedIn single image | Headline | 70 characters recommended, 200 maximum |
| TikTok | Caption | Up to 100 characters recommended |
| Pinterest | Title | 100 maximum, the first 20 to 25 may be visible in the feed |
| Pinterest | Description | 800 maximum |

A Pinterest description isn't shown to people on ads, but it helps the platform understand the content. Write it in clear terms instead of leaving it empty.

## Step 3: Describe the situation on each platform

People use each platform for a different reason. Add this information to your prompt:

- **Google and Microsoft:** the person is searching for a solution. Answer the search directly.
- **Meta:** the person is looking at posts from friends and accounts. Start with the problem or the visible result.
- **LinkedIn:** the person is in a professional setting. Explain the benefit for work, a team or a budget.
- **TikTok:** the person watches videos. The first two seconds must show something, and the caption only supports it.
- **Pinterest:** the person is collecting ideas and may buy later. Use descriptive words such as room, size and style.

For the desk, Google needs the words "fold down desk", while LinkedIn could address companies that equip home offices.

## Step 4: Create the complete table with AI

Create all texts in one chat. The assistant can then compare the rows and keep the facts consistent.

::: prompt One message for several platforms
Use this message card:
- Main benefit: [benefit]
- Proof: [proof]
- Offer: [price, shipping, returns]
- Next step: [action]

Write ad copy as a table with these columns:
platform | field | maximum length | text | reader's situation

Create:
- Google: 10 headlines (max. 30) and 3 descriptions (max. 90)
- Meta: 3 primary texts (max. 150) and 3 headlines (max. 27)
- LinkedIn: 2 intro texts (max. 150) and 2 headlines (max. 70)
- TikTok: 3 captions (max. 100), each with a description of the first 2 seconds of video
- Pinterest: 2 titles (max. 100, key words in the first 20 characters) and 1 description (max. 500)

Rules:
- Use only facts from the message card.
- Keep prices and numbers identical everywhere.
- Stay 4 characters below each limit.
- Don't use the same sentence on two platforms.
- In the last column, describe what the reader wants to do at that moment.
:::

Microsoft doesn't need separate rows, because it uses the same format as Google. You can import or copy the search campaign later.

This is how the same benefit can look in different fields:

| Platform | Text | Characters |
|---|---|---|
| Google headline | Desk Folds to 4 Inches | 22 |
| Meta primary text | Finish work, fold the desk and get your room back. | 50 |
| LinkedIn intro | A home office desk for small rooms: 4 inches deep when folded, holds 60 pounds. | 79 |
| Pinterest title | Fold-flat wall desk for small bedrooms | 38 |

For TikTok, the first two seconds could show a hand closing the desk against the wall. The caption then gives the price and the size.

## Step 5: Check the table

Copy the result into a spreadsheet and go through five checks:

1. **Length:** enter `=LEN(D2)` next to each text, using the cell that contains it. AI assistants often count incorrectly.
2. **Facts:** search for every number and price. All rows must match the message card.
3. **Landing page:** confirm that each promise is easy to find on the page.
4. **Combinations:** read random groups of three Google headlines. They have to make sense in different orders and shouldn't repeat each other.
5. **Platform fit:** hide the platform column. If you can't tell where a text belongs, adapt it further.

::: prompt Check the ad table
Here's my message card: [paste]
Here's my table: [paste]

1. List every number, price and promise with its row. Mark differences.
2. Show rows that say nearly the same thing.
3. Name texts that could run unchanged on any platform and rewrite only those.
4. Quote every statement that isn't supported by the message card.

Return a list of problems. Don't rewrite the correct rows.
:::

## Step 6: Review the platform rules

Some wording is acceptable on one platform and a problem on another:

- **Google:** no phone numbers in the ad text and no excessive punctuation or repetition.
- **Meta:** don't suggest that you know a personal characteristic such as health, age or financial situation. "Desks for small apartments" is fine, while "Can't afford a bigger home?" isn't.
- **LinkedIn:** use correct spelling and limit emojis and hashtags.
- **TikTok:** label realistic AI-generated content. The offer in the ad has to match the landing page.

Add these rules to your prompt if you work with the same platforms regularly.

## Step 7: Publish in stages

A complete table doesn't mean that all campaigns should start on the same day. Begin with one or two platforms, for example Google for existing demand and Meta or Pinterest for visual interest. Let them run for several weeks if the budget is small.

Then use the results for the next platform. If the 60-day return period appears in many sales on Google, people probably worry about buying a desk without seeing it. Put that point into the LinkedIn text. Remember that Google combines headlines, so a single headline is never the only reason for a sale.

When the Google campaign works, transfer it to Microsoft. For budgets, goals and the order of platforms, see [how to launch the same campaign on several ad platforms](/blog/how-to-launch-the-same-campaign-on-several-ad-platforms).

## Common problems and fixes

- **All versions sound the same:** the message card is present, but the reader's situation is missing. Complete step 3 and generate the weak rows again.
- **The texts are too long:** give the assistant a lower limit, such as 26 characters for a 30-character field.
- **The versions contradict each other:** you probably wrote them in separate chats. Compare all rows with one card.
- **A platform rejects one text:** correct the row in the table first, so that the old version isn't reused.

## 12 tools for multi-platform ad copy

::: names
:::

## Writing the versions

::: tool claude
best: Creating and revising a complete table in one conversation
Claude is an AI assistant for text, analysis and files. It can turn a message card into a structured table, read policy pages and correct individual rows. It also works with spreadsheets and connected apps.
For steps 1 to 6, Claude is sufficient. Keep the message card, platform limits and brand rules in a project, and start each product with the same prompt. You can refer to one row and explain the change, for example "make row 14 more specific for office managers". The table still needs a length check in a spreadsheet. Compared with Jasper, there's less structure for large teams, but you can define any column you like.
* **Structured output:** creates tables that you can move into a spreadsheet.
* **Projects:** save limits and rules for later campaigns.
* **Row-by-row edits:** leave approved texts unchanged.
+ **Consistent facts:** all platforms are visible in one context.
+ **Flexible fields:** you can add formats, languages or audiences.
+ **Free plan:** suitable for an occasional campaign.
- **Unreliable character counts:** always use a spreadsheet formula.
- **No preview:** you don't see how a text is cut on the platform.
overall: Claude is the most practical writing tool here for one person or a small team. Add Google Sheets and a preview tool for the final check.
:::

::: tool jasper
best: Many products, audiences and markets with the same rules
Jasper is a content platform for marketing teams. It stores brand voice, style, audiences and product information and applies them to campaign texts. It supports content in 27 languages.
Jasper Grid resembles the method in this guide. Rows and columns define combinations of platform, audience and message, and Jasper fills them with matching content. This is helpful when 20 products need ads for four audiences, because no one has to repeat the prompt. For a single product, preparing the system takes longer than writing in a chat. Pro includes one seat and costs $69 a month, or $59 with annual billing.
* **Grid view:** produces many combinations in a structured table.
* **Audience profiles:** adjust the argument for each customer group.
* **Central product facts:** prevent different descriptions of the same item.
+ **Saves time at high volume:** repetitive writing is reduced.
+ **Suitable for international teams:** one set of rules covers several languages.
+ **Fewer manual prompts:** campaign inputs are stored.
- **Costly for a few campaigns:** an assistant and a sheet are cheaper.
- **Human selection remains necessary:** more versions don't automatically perform better.
overall: Jasper is a good fit for marketing teams with many products or regions. Small advertisers can follow the same method with Claude.
:::

::: tool simplified
best: Producing copy and images in matching sizes
Simplified combines AI writing, design, video and social media planning. Its agent Riley can plan content, use your brand kit and prepare posts for approval.
A platform needs more than a suitable text length. It also needs the right image format, and the headline shouldn't repeat what the image already says. In Simplified, you can develop both together and adapt the layout to different sizes. Finished ads can be sent to Meta, while other networks require a download. A pay-as-you-go option is available, and Pro costs $19 a month billed yearly with 10,000 AI credits.
* **Ad variations:** combine several headlines, visuals and angles.
* **Brand kit:** applies colors, fonts and tone.
* **Resizing:** adapts a design for other placements.
+ **Copy and design in one place:** both follow the same message.
+ **Flexible payment:** you can start without a subscription.
+ **Useful for organic posts:** a planner is included.
- **Direct ad export for Meta only:** other platforms need manual work.
- **Credit use varies:** costs are difficult to estimate for images and video.
overall: Simplified suits small businesses that don't have a designer. Search campaigns benefit less from it.
:::

## Publishing and managing the ads

::: tool mango
best: Building campaigns from the chat in which you wrote the copy
Punchy Mango adds campaign management to ChatGPT, Claude and Cursor (now Grok Build). It connects to ten platforms, among them Google, Microsoft, Meta, LinkedIn, TikTok and Pinterest, and can also create images, videos and voiceovers.
After the table is approved, you can ask it to create one campaign at a time from selected rows. Each campaign starts paused with one ad, and you add further ads afterwards. Supported goals differ. For example, Google campaigns are search only, Microsoft campaigns are for traffic, and Pinterest supports traffic, awareness and engagement but no sales goal. TikTok requires a video. Later you can request spend, results and cost per result for all connected platforms.
* **Campaigns from table rows:** keep the approved wording.
* **Combined results:** compare platforms for up to the last 90 days.
* **Creative production:** makes a missing image or video in the same chat.
+ **Broad platform coverage:** all networks in this guide are included.
+ **Approval for each change:** you see the content before it's sent.
+ **Daily limit:** each ad account starts with a maximum of $50 a day.
- **Step-by-step setup:** a large table takes time to publish.
- **No A/B tests:** you compare individual ads without a formal experiment.
- **Live Google text can't be changed:** complete the length and fact checks first.
overall: Punchy Mango works well for small teams that add platforms gradually. For bulk uploads with hundreds of ads, use a dedicated launch tool.
:::

::: tool adkit
best: Preparing drafts that another person approves
AdKit lets AI agents manage ads on nine platforms. It includes a draft area, competitor ad tracking, keyword research and an AI studio for creatives.
An assistant can turn the rows of your table into drafts, and a colleague reviews them in AdKit before they go live. This separates writing from publishing more clearly than an approval inside the same chat. Before you begin, open the permission settings and select drafts only, since new projects allow publishing. The Single Project plan costs $29 a month billed yearly and includes one ad account for each platform.
* **Draft review:** presents each finished ad in AdKit itself.
* **Permission levels:** read-only, drafts only or full access for each account.
* **Bulk creation:** builds ads for several platforms from many creatives.
+ **Clear division of tasks:** one person writes and another publishes.
+ **Unlimited usage:** the plans don't count tasks.
+ **Research functions:** help you compare competitor messages.
- **No free plan:** the trial ends after a week.
- **Permissive default:** the draft setting has to be activated.
overall: AdKit is the best choice in this list for teams that want a separate review step. For one person with a few ads, the ad platforms themselves may be enough.
:::

::: tool adspirer
best: Starting with search data and adding social ads later
Adspirer plans and builds campaigns on Google, Meta, LinkedIn, TikTok, Amazon and ChatGPT Ads. It works in ChatGPT, Claude, Slack and email.
Its keyword research can improve the message card before you write. Search terms show which words customers use and which features matter to them. For Google, Adspirer writes headlines and descriptions within the character limits and creates a paused campaign. You can then use the same vocabulary for social ads. The free plan has 15 tasks a month. A campaign can use several tasks, so test one platform first and don't plan a complete launch on it.
* **Keyword research:** provides search volume and cost data.
* **Text suggestions:** follow Google's 30 and 90 character limits.
* **Paused launch:** leaves the campaign ready for review.
+ **Copy based on demand:** real searches replace assumptions.
+ **Structured campaigns:** keywords, ad groups and texts are prepared together.
+ **Easy installation:** available in the ChatGPT and Claude directories.
- **Tasks are limited:** several platforms can quickly require a paid plan.
- **No Pinterest or Snapchat:** visual campaigns there need another tool.
overall: Adspirer is a good option if Google Search is your most important channel. If you focus on Pinterest or image ads, choose a different product.
:::

::: tool synter
best: Campaigns that include audio, TV or programmatic ads
Synter is an AI media buying platform for more than 30 advertising channels. It offers a browser-based campaign workspace, plugins for Claude and Grok, and an MCP server for other AI tools.
The method in this guide becomes more important as formats differ. A spoken audio ad, a TV spot and a search headline can still use the same message card. Synter can turn a website or brief into a media plan and prepare campaigns as paused drafts. Free tools cover reports, audits and drafts, while launching requires a paid plan from $20 a month. Usage credits are spent on AI work in addition to the subscription.
* **Media planning:** divides a budget among several channels.
* **Campaign drafts:** prepare setup, audience and creative for review.
* **Business data:** connects HubSpot, Attio and Shopify.
+ **Uncommon channels:** includes connected TV and programmatic platforms.
+ **Free analysis:** you can explore account data before paying.
+ **Several work methods:** usable in a browser, chat or code editor.
- **More complex:** two or three standard platforms don't need this range.
- **Variable usage cost:** AI work can consume the included credits.
overall: Synter is suitable for companies that go beyond search and social. For basic multi-platform copy, start with Claude and a spreadsheet.
:::

::: tool markifact
best: Repeating the same launch process for new products
Markifact connects AI agents and automated workflows with ad platforms, analytics, stores and documents. Teams use it for reports, campaign creation, audits and bulk uploads.
If you publish new products every month, you can turn this guide into a workflow. The input could be a message card in Google Sheets. Markifact then prepares the campaign and asks for approval in Slack, WhatsApp or email. A template for Meta creates many ads from one sheet. Setup takes time, so the effort pays off only with repeated campaigns. Pro costs $79 a month and includes 3,000 credits and one seat.
* **Workflow builder:** connects table, AI step, approval and launch.
* **Sheet-based uploads:** create Meta ads from structured rows.
* **Run history:** documents each action.
+ **Repeatable process:** each launch follows the same steps.
+ **Approval on the phone:** no need to open the main application.
+ **No limit on ad accounts:** useful if several brands follow one process.
- **Initial configuration:** the first campaign takes longer.
- **Credits:** each action reduces the monthly allowance.
overall: Markifact is worth considering when multi-platform launches are routine. For one campaign per quarter, manual work is faster.
:::

::: tool metricool
best: Comparing messages in organic posts and paid ads
Metricool is a social media management platform. It plans posts, answers messages, creates reports and provides a dashboard for Google, Facebook and TikTok ads.
After publication, it helps you compare how the same message performed in posts and campaigns. That can show whether a topic is only popular with followers or also works for new audiences. Labels or a consistent naming system make this easier, because Metricool can't know which texts came from the same card. The free plan covers one brand, up to 20 scheduled posts a month and 30 days of analytics.
* **Content calendar:** schedules posts across social networks.
* **Ad dashboard:** displays Google, Facebook and TikTok campaigns together.
* **Automatic reports:** summarize paid and organic performance.
+ **Paid and organic side by side:** gives more context for each message.
+ **Good free entry:** suitable for a small brand.
+ **Clear interface:** useful without advanced analytics skills.
- **Gaps in ad coverage:** Pinterest and LinkedIn ads need separate reports.
- **Limited depth:** detailed search term work takes place elsewhere.
overall: Metricool is a good addition for companies that publish and advertise regularly. It isn't the right tool for writing or launching a complete set of ads.
:::

## Checking and approving

::: tool googlesheets
best: Managing versions, character counts and approvals
Google Sheets is an online spreadsheet for shared tables and calculations. It works in the browser and on mobile devices, and Gemini can create formulas or explain errors.
It's the best place for the master table in step 5. Create columns for platform, field, text, length, price, status and approval. Conditional formatting can highlight texts above the limit. Filters show only one platform at a time, and the version history tells you who changed a price. When a campaign changes later, edit the sheet first and the ad platform second.
* **LEN formula:** counts characters reliably.
* **Filters and dropdowns:** organize platforms and approval status.
* **Version history:** restores earlier entries.
+ **Free with a Google account:** no additional software is needed.
+ **Easy collaboration:** colleagues can comment on individual cells.
+ **Suitable for bulk work:** many ad tools accept structured files.
- **No visual preview:** a correct length doesn't show how an ad looks.
- **Manual maintenance:** the sheet doesn't know when someone edits an ad directly.
overall: Google Sheets belongs in almost every multi-platform copy process. Teams with formal client approval should add a preview tool.
:::

::: tool ppcadeditor
best: Seeing and sharing realistic ad previews
PPC Ad Editor shows how text and images appear in different ad formats. It covers 15 formats, including Google responsive search ads, Meta, LinkedIn and Microsoft.
Paste a text from your table, and the preview changes while you type. The editor marks fields that are too long. You can then send a link to a colleague or client, who comments directly next to the ad and doesn't need an account. That's clearer than approving rows in a spreadsheet. Editing, sharing, comments and export are free. Recorded approval requires Studio Pro, which starts at $149 a month.
* **Live previews:** show each format while you edit.
* **Length warnings:** identify texts that exceed a limit.
* **Export for Google Ads Editor:** transfers approved search ads as a file.
+ **Extensive free version:** all formats are available.
+ **Simple feedback:** reviewers comment through a link.
+ **Fewer surprises:** problems with layout are visible before launch.
- **High price for approvals:** Studio Pro is mainly interesting for agencies.
- **No direct publishing:** you import the exported file yourself.
overall: PPC Ad Editor is a useful free addition for anyone who writes ads for several formats. Agencies with regular client approvals can consider the paid plan.
:::

::: tool buffer
best: Trying a message in organic posts before you advertise it
Buffer schedules and publishes social media posts. Its AI Assistant can rewrite, shorten or expand a text and adjust it for networks such as LinkedIn, Instagram, Threads and X.
You can use Buffer for a low-cost comparison of ideas. Publish two different benefits as normal posts on your channels and look at comments, clicks and saves. The result is only a rough indication, since your followers already know the company. It can still help you choose which angle deserves an ad budget. The free plan includes three channels, up to 10 scheduled posts per channel and the AI Assistant. Buffer doesn't create search ads.
* **Channel-specific versions:** adapt one post for each network.
* **Publishing calendar:** schedules the test posts.
* **Post analytics:** compare reactions to different messages.
+ **No media cost:** ideas can be shown to an existing audience first.
+ **AI on the free plan:** no paid account is needed for rewriting.
+ **Low entry price:** Essentials costs $5 per channel a month, billed yearly.
- **Made for organic posts:** ad fields and campaign settings are missing.
- **Limited evidence:** small channels provide little data.
overall: Buffer is helpful if you already have active social channels. Without followers, move directly to a small paid test.
:::

## Which combination should you use?

- **One or two campaigns a month:** Claude, Google Sheets and the free version of PPC Ad Editor.
- **Campaigns created in a chat:** Punchy Mango for many platforms, or Adspirer with a focus on search.
- **Writer and approver are different people:** AdKit for drafts, or PPC Ad Editor for client comments.
- **Many products or languages:** Jasper for writing and Markifact for repeated publishing.
- **No designer:** Simplified for social images and matching text.
- **TV, audio and programmatic:** Synter.

Whichever tools you use, keep the message card and the table as the master version. Correct facts there first, and then update every platform.

## FAQ

### Can I use the same ad copy on Facebook and Instagram?

Usually yes, because both are managed through Meta and share many formats. Check the preview for each placement, since the visible text length differs. Stories and Reels also need more space around the text and a vertical image or video.

### Which platform should I write for first?

Begin with the platform that has the strictest limits, usually Google Search. If a benefit is clear in 30 characters, it's easier to expand it for other formats. Then add context for LinkedIn and Meta.

### How many versions do I need for each platform?

Two or three clearly different messages are enough for a small budget. Google is an exception, because responsive search ads can use up to 15 headlines. More versions need more budget before you can compare them.

### Can AI count characters correctly?

Not reliably. Ask for texts slightly below the limit and check them with `LEN` in a spreadsheet. The ad platform will also reject or flag a field that's too long.

### Should prices appear in every ad?

Only if they're current on every landing page and help the customer decide. Prices can filter out unsuitable clicks. Keep them out of formats that are difficult to update after publication.
