---
title: How to make ad variations with AI
keyword: ad variations with ai
kind: How to
live: 2027-03-01T07:47:00Z
desc: Plan, produce, name and test ad variations with AI in seven steps, with prompts for text, images and video and a comparison of 13 tools.
---
AI can produce dozens of ad variations in an hour. The usual problem comes later: the ads have run, one of them did better, and nobody can say why, because the versions differed in small and random ways.

Useful variations are planned before they're produced. Each one changes a known part of the ad, so that the result tells you something you can use in the next round.

This guide explains how to choose what to vary, build a small grid, produce text, images, video and audio for it, and test the ads without misreading the numbers. The second half reviews 13 tools for these steps, based on their websites, help pages and prices in December 2026.

## What you need before you start

- **One existing ad or offer:** preferably an ad with results, which you use as the control.
- **Real product photos or footage:** AI should change the surroundings, not invent the product.
- **Customer language:** 10 to 20 reviews, support messages or survey answers.
- **A target cost per sale or lead:** it decides how many versions you can afford to test.
- **A verified fact list:** price, delivery, returns, materials and any claim you're allowed to make.

The examples below use an online store that sells an insulated water bottle for $36 with free returns. All figures are examples.

## Step 1: Decide what to vary

Changes don't have the same effect. Work from the top of this list, because the first items make the biggest difference to a viewer:

1. **The reason to buy:** the drink stays cold all day, or the bottle fits a car cup holder.
2. **The scene:** a desk, a hiking trail, a gym bag.
3. **The format:** a photo, a short video, a text card.
4. **The wording:** the same reason expressed differently.
5. **Small details:** colors, button text and logo position.

If you ask an AI for "10 variations" without further instructions, most of them will change the wording and small details. Ask for different reasons and scenes explicitly. As a quick check, look at two versions side by side at phone size. If you can't name the difference immediately, they aren't worth testing against each other.

## Step 2: Build a grid

Choose two or three elements and combine them. Two reasons, two scenes and two formats give eight ads:

| Code | Reason to buy | Scene | Format |
|---|---|---|---|
| C1-photo and C1-video | Cold all day | Trail | Photo and video |
| C2-photo and C2-video | Cold all day | Desk | Photo and video |
| F1-photo and F1-video | Fits a cup holder | Car | Photo and video |
| F2-photo and F2-video | Fits a cup holder | Gym bag | Photo and video |

Use this prompt to develop the grid from customer comments:

::: prompt Plan an ad variation grid
I want to test variations of this ad: [paste the text, attach the image].

Product facts: [price, features, delivery, returns].
Customer comments: [paste 10 to 20].

1. List 6 different reasons to buy, and quote the comment that supports each one.
2. Select the 2 reasons that differ most and describe who each one is for.
3. Suggest 2 scenes for each reason that I can photograph or film.
4. Create a table with reason, scene and format. Give each ad a short code.
5. Write one sentence per ad that states what we'd learn from it.

Remove ads that would teach us the same thing. Don't write the ad text yet.
:::

Check the quotes against your original comments. A reason without a real quote is only an assumption.

## Step 3: Write the text for each version

Write for one cell of the grid at a time and keep the rest of the ad unchanged.

::: prompt Text for one version
Write 4 versions of the primary text for ad C1-photo.

Reason to buy: the drink stays cold all day.
Image: the bottle on a hiking trail.
Length: 120 characters at most.

- Version 1 starts with the problem.
- Version 2 starts with the price.
- Version 3 uses a customer's words from the comments.
- Version 4 has no more than 8 words.

Use only these facts: [fact list]. Don't add numbers, guarantees or comparisons with competitors.
:::

You don't need a separate ad for every sentence. Meta lets you add several text options to one ad and selects which to show. Use that for wording. Give each reason and each scene its own ad, so you can compare their results.

## Step 4: Create the images

A common error is that the AI changes the product together with the background. Start from a real photo and state what must stay the same.

::: prompt Change the scene, keep the product
Use the attached photo. Keep the bottle, its color, lid, logo and angle exactly as they are.

Create 4 versions with a different setting:
1. A flat rock beside a hiking trail in morning light
2. A tidy office desk next to a laptop
3. The cup holder of a car
4. A plain light gray background

Leave the top fifth of the image empty. Don't add text, extra products or logos.
:::

Compare each result with the original at full size. Look at the logo, the lid, the proportions and the color, and discard any image in which the product has changed. The scene has to be truthful too: show the bottle in a cup holder only if it fits one.

Add headlines in a design tool afterwards. The text stays sharp, and you can place several headlines on one background.

## Step 5: Create video and audio versions

For video, vary the opening first, because more people see the first seconds than any other part. Produce one main section, then add two or three different openings to it.

Voice is an inexpensive second variable. Use the same script with two different speakers and keep the footage identical. Music can also change the character of an ad considerably, but check the license. Free plans of voice and music tools often exclude commercial use.

Keep demonstrations real. A generated background is acceptable in most cases, while a generated test result isn't. If a shot is meant to prove that ice is still frozen after 12 hours, film it.

## Step 6: Name files and ads consistently

Use one name for the file and the ad, so the results can be matched months later:

`product_code_format_text_month`, for example `bottle_C1_photo_text3_2027-03`

Keep a sheet with the code, the reason, the scene and the publishing date. An AI can only find patterns in your results if the names contain this information.

## Step 7: Test the versions

There are two ways to test, and they answer different questions.

**Let the platform choose.** Place four to six ads in one ad set. The system will quickly move most of the budget to one or two. You learn which ads it prefers, but an ad with little spend hasn't been shown to be bad.

**Run an A/B test.** Meta offers this in Ads Manager and in Experiments. The audience is divided so that nobody sees both versions, and Meta recommends equal budgets. For Google search ads, the ad variations feature changes a phrase across campaigns and lets you set the share of traffic that sees it.

Meta advises against testing by switching ads on and off manually, because the days aren't comparable. Also add new ads in one batch. A new ad in a running ad set counts as a significant edit and can restart the learning phase.

To estimate how many versions you can test, multiply your target cost per sale by three and treat that as the minimum spend per ad. With a target of $25 and a test budget of $600, that's eight ads. This is a working rule and not a statistical guarantee.

::: prompt Read the results
Here are the results by ad name: [paste spend, results and cost per result].

1. Compare the reasons across scenes and formats, then the scenes, then the formats.
2. Mark every ad with fewer than [10] results as inconclusive.
3. Say which conclusion the numbers support and which are only guesses.
4. Suggest 3 new ads for the next round. Change one element in each.
:::

## Common problems with variation tests

- **All versions look alike:** go back to the reason to buy. Different customers need different arguments, not different button colors.
- **The product changes between images:** use a photo as the reference, ask for one change per request and start a new chat for each scene.
- **One ad gets the whole budget:** that's normal within an ad set. Use an A/B test if you need a fair comparison.
- **Meta altered the ad:** review the Advantage+ creative options before publishing, because some automatic changes affect the image.
- **The results contradict each other:** you probably have too few conversions per ad. Combine the numbers by reason or wait longer.

## 13 tools for making and testing ad variations

::: names
:::

## Planning and text

::: tool claude
best: Planning the grid, writing the text and interpreting results
Claude is an AI assistant for writing, analysis and file work. It runs on the web, desktop and mobile, and it can read documents, spreadsheets and images. Free accounts have usage limits, while Pro costs $20 a month.
For ad variations, store the fact list, customer comments and grid in a project so that each round starts from the same information. Claude can write the text for a cell, flag two versions that make the same argument and compare results once the ads have run. Ask it to criticize the plan directly, because it may otherwise accept weak distinctions. It doesn't replace an image tool for realistic product scenes.
* **Projects:** keep brand facts and past tests available in every chat.
* **File analysis:** reads exported results and groups them by code.
* **Artifacts:** turns the grid into an editable document or table.
+ **Covers planning and evaluation:** the same project holds the hypothesis and the outcome.
+ **Follows detailed constraints:** you can set length, tone and permitted facts.
- **No product photography:** you need another tool for images.
- **Usage limits on the free plan:** a long session may be interrupted.
overall: Claude is a sensible first tool for anyone planning tests. Skip it only if you already use another assistant for the same work.
:::

## Images and layouts

::: tool gemini
best: Placing a real product in different scenes
Gemini is Google's AI assistant, and its Nano Banana 3 model creates and edits images from written instructions. You can upload a product photo and change its setting, light or camera angle without design software.
Request one change per message, since several changes at once make errors harder to trace. Google's documentation allows up to 14 reference images for its Nano Banana models, so you can supply the product from several sides. The plan affects the resolution: free downloads are 1K and AI Plus downloads are 2K for $4.99 a month. Each version is made individually, which is manageable for eight ads and slow for a hundred.
* **Text-based editing:** adjusts light, setting and angle from a description.
* **Local edits:** changes or erases a selected part of the image.
* **Format changes:** converts one picture to vertical, square or horizontal.
+ **Uses your photo as the base:** the product doesn't have to be generated from scratch.
+ **Low cost:** the free plan is enough to try the method.
- **Product errors remain possible:** logos and details need checking every time.
- **No batch process:** you create and organize the files yourself.
overall: Gemini is the most economical choice for changing scenes. For large sets of similar images, use Bannerbear.
:::

::: tool ideogram
best: Image variations that contain a headline
Ideogram is an image generation and editing platform known for readable text. It includes separate apps for precise edits, background removal, upscaling and resizing ads, and it can connect to Claude and other MCP clients.
It fits the text-card format in a grid. You can generate four layouts with the same headline or repair a selected area without rebuilding the image. Credits can be bought from $10 without a subscription and stay valid for a year, which suits occasional batches. Private generation is listed with the paid plans, so check your visibility settings before you upload an unreleased product.
* **Precise Edit:** changes one marked area and keeps the image size.
* **Ad Resizer:** adapts a creative to the sizes your placements need.
* **Colorways:** produces color versions of an image.
+ **Readable headlines:** less correction is needed for short text.
+ **Flexible payment:** one-time credits cover small projects.
- **Generated layouts vary:** exact positions are harder to control than in Figma.
- **Credits are used per attempt:** repeated corrections add to the cost.
overall: Ideogram works well for text-led ads and quick concepts. Choose Figma when font and position must stay identical.
:::

::: tool figma
best: Changing one element while everything else stays fixed
Figma is a browser-based design tool for layouts, graphics and team feedback. The Starter plan is free with limits, and a full seat on Professional costs $16 a month.
A template gives you the cleanest comparison between versions. Lock the photo, logo and layout, duplicate the frame and replace only the headline or image. The text is made with real fonts, so spelling and spacing stay under your control. That takes more manual work than an AI generator, and you need basic layout skills. It's practical for perhaps 5 to 20 ads, after which a data-driven tool is faster.
* **Reusable components:** update a logo or button in all versions at once.
* **Separate layers:** isolate the element you want to test.
* **Shared files:** colleagues can comment on the same page.
+ **High control:** only the intended element changes.
+ **Brand fonts:** you can use the exact typography of your brand.
- **Manual production:** each version has to be created and exported.
- **Learning time:** new users need practice before they work quickly.
overall: Figma is the right tool when precision matters more than quantity. If you have no design experience, begin with Ideogram or AdCreative.ai.
:::

::: tool bannerbear
best: Producing many versions from a table
Bannerbear generates images, animations, PDFs and videos from templates. It's an automation service with an API, an MCP server and more than 50 integrations, including Airtable and Zapier.
You design a template once and connect it to a data source. Each row then becomes an ad, with one column for the code, one for the headline and one for the image. That matches the grid method directly and reduces naming errors. The setup takes longer than making a few ads by hand. The first paid plan costs $49 a month for 1,000 API credits, and the trial includes 30 credits without a card.
* **Template editor:** marks which text and images can change.
* **Data connections:** creates files when a table is updated.
* **Video templates:** produces versions with different text and subtitles.
+ **Consistent output:** each version follows the same layout.
+ **Suited to volume:** 100 rows need no more design work than 10.
- **Technical setup:** templates and connections have to be configured.
- **No ideas or strategy:** the table must already contain good text.
overall: Bannerbear pays off from roughly 50 images a month. For a single eight-ad test, manual work is quicker.
:::

::: tool creatopy
best: Adapting a winning design to many ad sizes
The Brief, formerly Creatopy, is an ad design platform with templates, AI image and video generation, resizing and brand controls. It exports static images, HTML5, GIF and MP4 files.
Use it after a test, when a winning version needs all placements and languages. You create a master design, generate the other sizes and correct each one in the editor. The plans have no credits, and AI is included for "normal use", a limit the pricing page doesn't put into numbers. Pro costs $39 a month for one seat. Publishing directly to Meta and Google requires Ultra at $99.
* **Resizing:** adapts one design to many formats.
* **Brand kits:** store logos, colors and fonts.
* **HTML5 export:** covers animated display banners.
+ **Editable results:** every size can be corrected individually.
+ **No credit system:** you don't pay per version or download.
- **Sizes aren't test ideas:** they don't tell you which message works.
- **Publishing costs more:** it isn't part of the Pro plan.
overall: The Brief is a good production tool for regular multi-format campaigns. It's unnecessary while you're still searching for a message that works.
:::

::: tool adcreative
best: Generating layout ideas quickly
AdCreative.ai creates ad images, texts, product photos and videos from your website, logo and product images. It's aimed at marketers who need many finished designs without a designer.
You can generate without limits and pay with credits when you download. That makes it easy to review 40 designs and keep the three that fit your grid. Each design has a performance score. Treat the score as a way to sort and not as a test result. Starter includes 20 downloads for $39 a month, and the next plan costs $249, with yearly discounts often available. Give it a specific reason to buy, otherwise most versions will differ only in layout.
* **Website scan:** collects brand colors and product information.
* **Creative scoring:** ranks designs before you publish.
* **Text generation:** adds headlines and descriptions to the images.
+ **Free experimentation within a plan:** rejected designs don't use downloads.
+ **Fast start:** no template has to be built.
- **Large price step:** there's no plan between $39 and $249.
- **Trial needs a card:** remember the date if you only want to test.
overall: AdCreative.ai is useful for layouts and small teams without a designer. It won't define the strategy behind your variations.
:::

## Video, voice and music

::: tool capcut
best: Creating several openings for one video
CapCut is a video editor for mobile, desktop and the browser. It includes templates, captions, background removal, text to speech and AI video generation.
For variations, finish one main version, duplicate the project and replace only the first seconds. You can also change captions, voice or aspect ratio in a copy. Basic editing is free, which is enough for this method. Pro is listed at $19.99 a month with 1,200 AI credits, and CapCut shows the final price after you sign in. Check the commercial terms for templates and music, since a sound available in the app isn't automatically cleared for ads.
* **Timeline editing:** swaps openings without touching the main section.
* **Automatic captions:** transcribes and styles spoken text.
* **AI clips:** generates additional shots from text or images.
+ **Free for basic tests:** you can edit complete ads without a subscription.
+ **Available on most devices:** edit where the footage was recorded.
- **Popular templates are widely used:** results can look similar to other ads.
- **Unclear final price:** you need an account to see it.
overall: CapCut is the most practical option for video openings. Teams that need automated rendering should consider Bannerbear.
:::

::: tool elevenlabs
best: Testing the same script with different speakers
ElevenLabs is an AI audio platform for speech, voice cloning, dubbing, music and sound effects. Its voices are organized by use, with a category for advertising.
Prepare a script of 20 to 40 words, generate it with two contrasting voices and add each one to the same footage. This isolates the effect of the speaker. You can also produce language versions without recording again. A commercial license starts with Starter at $6 a month, which includes 30,000 credits. The free plan can be used to compare voices but not for published ads.
* **Voice library:** offers speakers by tone, age and language.
* **Dubbing:** translates existing recordings.
* **Sound effects:** generates short audio clips to place under a scene.
+ **Low cost per version:** short ad scripts use few credits.
+ **Quick corrections:** one sentence can be regenerated.
- **No commercial use on Free:** the paid plan is necessary for ads.
- **Pronunciation needs checking:** listen to brand names and prices.
overall: ElevenLabs is worthwhile if voice is a variable in your test. Many video editors include a simpler voice generator that may be enough.
:::

::: tool suno
best: Testing music or a short jingle
Suno generates complete songs from a description or your own lyrics. It includes tools to rewrite sections, separate stems and edit a track in the browser.
Music is a larger creative change than a new caption, so test it as its own variable. Write two or three short lines, generate several versions and cut the strongest 10 seconds in your video editor. The free plan has no commercial rights and doesn't allow downloads. Pro costs $10 a month and includes 20 song downloads with commercial rights. Suno's terms treat remixes differently, so create original songs for ads.
* **Custom lyrics:** uses the exact words you provide.
* **Section editing:** replaces a line without generating the whole song again.
* **Stem separation:** splits vocals and instruments for editing.
+ **A clearly different version:** sung ads stand apart from spoken ones.
+ **Commercial rights at $10:** affordable for a single test.
- **Songs are long:** you have to trim them to ad length.
- **Many viewers watch without sound:** captions must carry the message.
overall: Suno is an optional tool for brands that want to test music. Vary the reason to buy and the opening first.
:::

## Launching and comparing

::: tool mango
best: Making a small batch and placing it in a campaign
Punchy Mango is an agent you add to ChatGPT, Claude or Cursor (now Grok Build). It combines 29 AI models for images, video and voice with campaign management on ten ad platforms.
You can give it the grid, see the cost of each asset and have the finished ads added to a paused campaign. A new campaign starts with one ad set and one ad. The others are added one at a time, and each needs your approval, which is thorough but slow for large batches. Results can be compared by ad for up to 90 days. It has no A/B tests, so set those up in Ads Manager.
* **Cost preview:** shows the price before an asset is generated.
* **Four image ratios:** 1:1, 4:5, 9:16 and 16:9.
* **Results per ad:** reports spend, results and cost per result by name.
+ **Production and setup together:** files don't have to be moved between tools.
+ **Approval for each step:** new campaigns start paused.
- **No split tests:** it can't divide an audience between versions.
- **Slow for large sets:** ads are added individually.
overall: Punchy Mango suits small teams that test a handful of ads at a time. For bulk uploads or controlled experiments, use other tools.
:::

::: tool marpipe
best: Testing designs across a product catalog
Marpipe improves catalog ads, the dynamic ads that platforms build from a product feed. It adds designs, prices and other product data to the plain images in the feed.
For a store with hundreds of products, the variation isn't a single ad but the design applied to every product. You can compare two designs, or use different ones for separate product groups, and prices update from the feed. A free plan lets you explore designs. Startup costs $199 a month and covers up to 500 products, one channel and three live designs. Seats are unlimited on all plans.
* **Catalog designs:** place feed data in a branded layout.
* **Product sets:** apply different designs to selected products.
* **Feed management:** edits fields and shows a feed score per channel.
+ **Large effect per change:** one new design updates the whole catalog.
+ **Unlimited users:** the team size doesn't affect the price.
- **High price for small stores:** live designs start at $199.
- **Catalog ads only:** it doesn't help with a single-product campaign.
overall: Marpipe is a specialist tool for stores with a large feed and steady catalog spending. The other tools here cover individual ads.
:::

::: tool metaads
best: Running a fair test on Facebook and Instagram
Meta Ads Manager is the free tool for creating, publishing and measuring Meta campaigns. It includes A/B tests, multiple text options and the Advantage+ creative features.
An A/B test splits the audience and compares one variable, such as reason C against reason F, with the same budget. Use it for the decision that affects your next month of production, and let normal delivery handle smaller wording differences. Before you publish, open the creative options for each ad and disable changes that would blur the comparison, for example automatic backgrounds or music.
* **A/B testing:** compares creative, audience or placement in separate groups.
* **Text options:** adds several primary texts and headlines to one ad.
* **Breakdowns:** separates results by placement, age and other factors.
+ **Proper audience split:** the same person doesn't see both versions.
+ **No additional fee:** you only pay for the ads.
- **Needs enough conversions:** low budgets often produce no clear winner.
- **Automatic changes:** some must be turned off for each ad.
overall: Every Meta advertiser should use Ads Manager for important tests, whichever tool produced the ads. It doesn't cover other platforms.
:::

## How to choose your tools

- **No software budget:** use Claude, Gemini and CapCut, then test in Ads Manager.
- **Mostly text on images:** Figma for a few versions, Bannerbear for many.
- **Video ads:** CapCut for openings, with ElevenLabs if the voice is part of the test.
- **Production and campaign setup in one place:** Punchy Mango for small batches.
- **A large catalog:** Marpipe.

If you're replacing an ad whose results are declining, read our guide on [how to refresh tired ads](/blog/how-to-refresh-tired-ads-with-ai), which explains what to keep from the original.

## FAQ

### How many ad variations are enough?

Four to eight are enough for most small accounts. Divide your test budget by about three times your target cost per sale to get a rough maximum. More versions leave each one with too little data.

### What is the difference between an ad variation and an A/B test?

A variation is a changed version of an ad. An A/B test is a method for comparing versions by splitting the audience into separate groups. You can run variations without an A/B test, but the platform will then distribute the budget unevenly.

### Can AI create variations from an ad I already have?

Yes. Upload the image and text, state what must remain unchanged and name the element to vary. Review product details and claims, because AI tools can alter both.

### How long should each variation run?

Run versions at the same time and for at least one full week, so weekdays and weekends are included. Extend the test if the ads have only a few conversions each.

### Do ads made with AI need a label?

It depends on the platform and the content. TikTok requires a label for realistic AI-generated content, and other platforms have their own rules. Check the current policy before you publish realistic generated people, voices or scenes.
