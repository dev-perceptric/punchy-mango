---
title: How to run Facebook ads from ChatGPT
keyword: run facebook ads from chatgpt
kind: How to
date: 2026-12-29
desc: Learn how to connect Facebook ads to ChatGPT, turn reviews into ad ideas, launch a paused campaign and review results. Includes prompts and 11 tools.
---
ChatGPT can help with every stage of a Facebook campaign. Without a connection it can write ads and plan tests. With access to your Meta ad account, it can also create the campaign, report on results and prepare changes for your approval.

The most useful part is often the first one. Meta's delivery system finds much of the audience itself, so the ads you supply have a large influence on who responds. Several ads with clearly different messages give it more to work with than one ad and a very narrow audience.

This guide explains how to prepare ads from customer reviews, connect ChatGPT to Meta, launch safely and review results each week. It also compares 11 tools that provide the connection. Everything applies to Instagram too, because both placements use the same ad account.

## What you need before starting

- **Access to the ad account.** You need permission to manage campaigns in Meta's business settings. If an agency or former employee created the account, check who owns it first.
- **A Facebook Page** and, if you use one, a linked Instagram account.
- **Conversion tracking.** For a sales campaign, the Meta pixel or Conversions API should report purchases. Test it with an order before you launch.
- **15 to 30 customer reviews.** Emails and support questions work as well. Remove names and personal details before you paste them.
- **A suitable ChatGPT plan.** Directory plugins can be opened on all plans, while a custom MCP server is intended for Business, Enterprise and Edu workspaces.

## Step 1: Turn reviews into ad ideas

A request such as "write a Facebook ad for my backpack" gives ChatGPT nothing specific to use. Reviews provide the concerns, benefits and wording of real buyers. This step needs no connection.

::: prompt Find ad ideas in customer reviews
Here are reviews from customers of [business], which sells [product].

[paste 15 to 30 reviews, with names removed]

1. List what people were worried about before buying.
2. List the exact words they use for the problem and the result.
3. Write 6 Facebook ads. Each one uses a different worry or result from the reviews.

For each ad give me:
- Text of 2 to 4 short sentences, with the main point in the first line
- A headline of 5 to 7 words
- What the picture or video should show
Don't use facts that aren't in the reviews or below:
[price, delivery, guarantee]
:::

Take a store that sells a $140 backpack as an example. Its reviews may show three recurring concerns: comfort after several hours, water resistance and whether the bag fits under an airplane seat. Each concern becomes one ad. A test of these three tells you which argument matters most, while three versions of the same argument would not.

## Step 2: Check the ads before you use them

Go through every draft with this list:

- **Claims:** remove statements you can't prove, such as "loved by thousands" or "the best on the market".
- **Personal attributes:** Meta doesn't allow ads that imply knowledge of a reader's health, finances, religion or similar characteristics. "Struggling with debt?" can lead to a rejection.
- **First line:** the main point should appear before the text is cut off.
- **Match with the landing page:** price, offer and product must be the same in both places.
- **Image:** text should remain readable on a phone and shouldn't cover the product.

## Step 3: Connect Facebook ads to ChatGPT

If your tool is listed in ChatGPT's plugin directory, install it from there, sign in and connect Meta on the tool's page. For a tool with its own server address, use the custom option. The following steps show this for Punchy Mango:

1. Open chatgpt.com/plugins on a computer and select the plus button.
2. Choose **Add custom MCP server**. MCP is the standard ChatGPT uses to work with external tools.
3. Name it "Punchy Mango", paste `https://punchymango.com/mcp` into the server URL field and leave OAuth selected.
4. Confirm the notice with **I understand and want to continue**, then select **Create as a plugin**.
5. Install the new plugin and sign in with your email address and the 6-digit code.
6. Ask ChatGPT to connect Meta. Follow the link, sign in with Facebook and select one ad account.

If the option is missing, ask your workspace admin, or add the same address as a custom connector in Claude. That also works on Claude's free plan.

## Step 4: Test the connection

Start with a read-only question, for example: "Which ads ran yesterday, and how much did each one spend? Name the ad account." Compare the answer with Ads Manager for the same day.

If the spend matches but purchases don't, look at the attribution setting. Ads Manager can count a purchase for up to seven days after a click, so different windows lead to different totals.

## Step 5: Launch a paused campaign

Give the assistant the full brief in one message: goal, country, age range, daily budget, landing page, image and text. Ask it to create everything paused.

::: chat Sample chat with made-up numbers
You: Create a paused Meta campaign for the backpack. Goal: sales. United States, age 25 to 60, $30 a day. Start with the airplane seat image and its text.
Mango: Here is the plan: campaign "Backpack, airplane seat", sales, United States, age 25 to 60, $30 a day, one ad set and one ad, linking to /backpack. It will be created paused. Do you want to send it?
You: Yes. Then add the other two ads to the same ad set.
Mango: The campaign has been created and is paused. The two additional ads are prepared, also paused. Do you want to send them?
:::

Before you turn the campaign on, open it in Ads Manager and check:

1. **The objective** is Sales and the conversion event is Purchase, not Page view.
2. **The budget** is daily and has the right amount and currency.
3. **The country and age range** are correct.
4. **The preview** looks right in Feed, Stories and Reels.
5. **The link** opens the correct product on a phone.

Start with a broad audience: country, a reasonable age range and no long list of interests. ChatGPT sometimes suggests many narrow audiences, which splits a small budget into parts that are too small to evaluate.

## Step 6: Give the campaign time to learn

Meta recommends about 50 results a week per ad set for stable delivery. Significant edits can restart this learning period, so avoid changing the ad, audience or budget every day.

Many small accounts won't reach 50 purchases a week. In that case, use fewer ad sets and judge results over two weeks or longer. Intervene earlier only for a clear fault, such as a broken link, a rejected ad, a wrong country or purchases that aren't being recorded.

## Step 7: Review results once a week

Use the same prompt every week, so the reports can be compared:

::: prompt Weekly Facebook ads check
Check my Meta ads for the last 7 days and compare them with the 7 days before.

Tell me:
1. What I spent, what I sold and the cost per sale
2. Which 3 ads did best and what they have in common
3. Which ads spent more than [your target cost] without a sale
4. Any rejected ads, broken links or tracking problems

Then suggest no more than 3 changes, with the reason for each. If there isn't enough data to be sure, say so and suggest nothing. Don't change anything until I say yes.
:::

The option to suggest nothing is important. Without it, assistants tend to recommend a change even when the data doesn't support one.

When one ad clearly performs better, create the next versions from its argument. If the airplane seat ad produces the most sales, test it with a video, a size comparison and a different first line.

## Common problems and how to fix them

- **The ad account isn't listed.** You signed in with a Facebook profile that has no access, or the account wasn't selected during sign-in. Reconnect and check the permissions.
- **ChatGPT reads data but can't edit.** Your role in the ad account, the tool's permission level or your ChatGPT plan allows reading only.
- **The ad was rejected.** Ask for the stated reason, correct the text or image and request a review. Don't publish identical copies.
- **An ad is called a winner too early.** Ask for the number of sales behind the statement. Two sales aren't enough for a decision.
- **The campaign doesn't spend.** Check the payment method, the review status, the schedule and whether every level is active: campaign, ad set and ad.

## Tools for running Facebook ads from ChatGPT

The comparison is based on published features, setup guides and prices as of December 2026.

::: names
:::

### For managing campaigns

These tools read results and edit campaigns. They differ in how much guidance and protection they add.

::: tool mango
best: Small businesses that want to create and launch Facebook ads in one conversation
Punchy Mango gives ChatGPT, Claude and Cursor (now Grok Build) access to Meta and nine other ad platforms. It also generates images, video and voice. The service is intended for owners and small teams who handle their own advertising.
For the process in this guide, it covers steps 3 to 7. It can turn an idea from your reviews into an image, show the price first and place the ad in a paused campaign. You can also edit the text of a running Meta ad or create a lead form. Reports show spend, results, cost per result, return and clicks, but not frequency or CPM. Use Ads Manager when you want to know whether an audience has seen an ad too often.
* **Paused campaign setup:** builds one ad set with one ad, then adds further ads individually.
* **Creative models:** 29 options for images, clips and voice, billed by use.
* **Error check:** looks for rejected ads, broken links and tracking faults.
+ **Creation and launch together:** you don't need to download and upload files.
+ **Approval for each step:** nothing is sent without your yes.
+ **Adjustable safety limit:** the daily cap begins at $50 per account.
- **Not in the ChatGPT directory:** you need a plan that allows custom servers.
- **No A/B tests or catalog ads:** set these up in Ads Manager.
- **Limited delivery data:** impressions, CPM and frequency are missing.
overall: Punchy Mango suits small advertisers who need creatives and campaign setup in the same place. Advertisers who analyze delivery in detail should use Meta's server or Pipeboard.
:::

::: tool metamcp
best: Advertisers who want a direct connection from Meta
Meta's ads MCP server connects a compatible AI app to a Meta ad account without a third-party service. It covers reporting, campaign management, catalogs and signal diagnostics. The documentation is written for developers and technically experienced marketers.
It's the most detailed source for Facebook data on this list, because it includes the activity log, A/B tests and lift studies. Access is less simple than with a directory plugin. For ChatGPT, you need an app ID from Meta's developer area, and the server is being enabled for accounts gradually. You control permissions in Meta's business settings, where you can keep an AI app limited to reading.
* **Campaign tools:** create and edit campaigns, ad sets and ads.
* **Signal diagnostics:** check whether the pixel and events work.
* **Experiments:** manage A/B tests and conversion lift studies.
+ **No additional provider:** data goes directly between Meta and your AI app.
+ **Catalog support:** product sets and feed problems are included.
+ **Activity log:** shows who changed something and when.
- **Technical access:** creating an app ID is unfamiliar to many advertisers.
- **Not enabled everywhere:** an account may have to wait for access.
- **No creative generation:** images and videos must already exist.
overall: Use Meta's server if you advertise only on Facebook and Instagram and are comfortable with a technical setup. For a quick start, a hosted plugin is easier.
:::

::: tool adspirer
best: A short installation on any ChatGPT plan
Adspirer is a paid ads agent in ChatGPT's plugin directory. It offers 36 tools for Meta and also supports Google, LinkedIn, TikTok, Amazon and ChatGPT Ads. Marketers and agencies can use it from ChatGPT, Claude, Slack or email.
You connect the ad account on Adspirer's website and then select the plugin in a chat. It can create image, video, carousel and Reels ads, lead forms and dynamic creative campaigns, all paused. This is a wider range of formats than Punchy Mango provides, but you supply the images and videos. A full campaign uses 8 to 12 tasks, so building it, adding ads and checking results will take most of the free plan's 15.
* **Meta ad formats:** include carousels, Reels and lead forms.
* **Performance analysis:** identifies spend without results.
* **Scheduled checks:** place recommendations in an approvals inbox.
+ **All ChatGPT plans supported:** no workspace subscription is required.
+ **No accidental deletion:** the agent can't delete campaigns.
+ **More than Meta:** later campaigns can be added on five other platforms.
- **Monthly task allowance:** weekly reviews and launches share it.
- **No image or video production:** creatives need another tool.
overall: Adspirer is the easiest way to begin if you have creatives and use a personal ChatGPT plan. It's less suitable if you're looking for new ad designs.
:::

::: tool pipeboard
best: Media buyers who want detailed Meta controls
Pipeboard is a hosted MCP service with more than 130 tools for Meta and support for ten additional platforms. It's a Meta Business Partner and is mainly used by experienced advertisers, agencies and developers.
You can duplicate campaigns, create carousel ads, manage audiences and make bulk edits from ChatGPT. Campaigns are paused by default. The service doesn't evaluate your ads or generate new ones, so steps 1, 2 and 7 depend on ChatGPT and your own judgment. For the first tests, a read-only version of the address prevents all changes. The free plan's 30 weekly tool runs are enough for a trial, not for regular management.
* **Campaign duplication:** copies structures for new tests.
* **Creative library:** imports files from Google Drive or Dropbox and links them to results.
* **Read-only mode:** offers ChatGPT no editing functions.
+ **Fine control:** placements, bids and audience details can be edited.
+ **Several Facebook logins:** helpful when clients use separate accounts.
+ **Unlimited paid usage:** Pro has no limit on tool runs.
- **Custom server needed:** availability depends on your ChatGPT plan.
- **Bulk functions on Premium:** the $99 plan is required for larger batches.
overall: Pipeboard is the best fit for people who already know Ads Manager well. New advertisers may find that it offers more options than guidance.
:::

::: tool adkit
best: Teams that prepare many ads and approve them as drafts
AdKit connects ChatGPT to nine ad platforms and provides its own workspace for drafts, creatives and competitor research. It's designed for brands and agencies with regular launches and is available as a ChatGPT plugin.
You can give it up to 50 images or videos and ask for the matching ads. They appear as drafts, where a colleague can check text and links before publishing. For step 5, this is clearer than approving a list in the chat. The ad library also helps with step 1, because you can compare your ideas with ads that competitors currently run on Facebook.
* **Bulk ad creation:** prepares up to 50 creatives as separate ads.
* **Competitor tracking:** alerts you to new Meta ads from selected brands.
* **Creative studio:** adapts existing ad structures to your brand.
+ **Visual review:** ads can be opened and edited before launch.
+ **Unlimited members:** designers and managers don't cost extra.
+ **Choice of permissions:** each account can be limited to drafts.
- **Drafts-only isn't the default:** change the permission for new projects.
- **Paid after a week:** a card is needed for the trial.
overall: AdKit is recommended for teams that launch many ads and want a second person to approve them. For one or two ads a month, the subscription is hard to justify.
:::

::: tool opusg
best: Connecting Facebook results with website data
Opus Growth offers a dedicated Meta Ads plugin for ChatGPT and connects nine other ad platforms, Google Analytics, Search Console and Tag Manager. It's aimed at small companies, consultants and agencies. The Meta plugin can be installed separately from its other connections.
It's especially useful when Meta and your store report different results. You can compare campaign data with Analytics and check whether the tracking events fire correctly, all in the same chat. New campaigns are created paused, and edits are previewed. Budget increases are limited to 50% per step and 100% in 24 hours, which adds protection when you scale a successful ad.
* **Meta plugin:** connects ad accounts and Pages through Facebook's sign-in.
* **Analytics comparison:** places website behavior next to ad results.
* **Audit log:** records each action performed through the assistant.
+ **Budget guardrails:** large increases are blocked.
+ **No task counting:** weekly checks and follow-up questions are included.
+ **Selected access:** accounts you don't choose remain unavailable to the AI.
- **No creative tools:** you need ready-made ads.
- **Single ad account on Pro:** more than one on Meta requires Agency.
overall: Opus Growth is a good choice when tracking and attribution are your main questions. If you need ad ideas and images, combine it with a creative tool.
:::

::: tool ryze
best: Freelancers who manage several Meta accounts
Ryze AI is an ads agent for Meta, Google, TikTok, LinkedIn and Microsoft. It checks accounts continuously in its own app and can also be used from ChatGPT and Claude. The flat price includes any number of ad accounts.
Its audits replace part of the weekly prompt in step 7. The agent identifies weak placements, duplicate conversions and ads with declining results, then proposes a fix with an estimated effect. You approve it in the app. It also analyzes ads in Meta's public library and can generate new creatives. For a business with one account and a small budget, $89 a month is high compared with the free options here.
* **Continuous account review:** detects problems without a prompt.
* **Placement and conversion checks:** reveal spend that reports can hide.
* **AI ad creation:** produces creatives within the credit allowance.
+ **Unlimited accounts:** one price covers all clients.
+ **Explained proposals:** each includes a reason and expected impact.
+ **Approval required:** changes don't go live on their own.
- **No free plan:** the trial lasts seven days.
- **Credit limit:** 750 a month are shared by audits and creatives.
overall: Ryze AI pays off for freelancers and agencies with several accounts. A single store can start with a less expensive tool.
:::

### For creating the ads

These two concentrate on the images and videos, and can publish them to Meta.

::: tool superscale
best: Turning reviews and market research into finished ads
Superscale is an AI agent that creates image and video ads and publishes them to Meta and Google. It runs in ChatGPT, Claude, Grok and its own app. The target group is brands that need new ads frequently.
It automates much of steps 1 and 2: it reads your reviews, compares ads in your category and suggests different messages. You receive finished ads instead of a brief. A Publish card in the chat sends the selected version to Meta. Check claims and prices yourself, because the research can't confirm what your business is able to promise. In ChatGPT, full use requires a Business, Enterprise or Edu workspace.
* **Review research:** identifies reasons to buy and common objections.
* **Ad database:** compares over 20 million ads by category.
* **Publish card:** shows the ad before it goes to Meta.
+ **Quick path from idea to ad:** research, design and launch are connected.
+ **Free trial of quality:** the first five ads don't use credits.
+ **Unlimited people:** colleagues can review ads without extra seats.
- **Uneven credit use:** a video can cost as much as many images.
- **Limited to Meta and Google:** other channels need manual uploads.
overall: Superscale is the best match for this guide's review-based method if you don't want to design ads yourself. Teams with their own designers will use only part of it.
:::

::: tool omneky
best: Brands that need consistent ads in many sizes
Omneky generates branded image and video ads and distributes them to nine channels, including Meta. It creates a brand profile from your website with logo, colors, fonts and tone. You can use it in its own app or connect it to ChatGPT, Claude and Slack.
Its strength is adapting an idea to different placements. It supports 14 image ratios, so the same ad can be prepared for Feed, Stories and other channels. After you confirm, it can launch the ad on Meta. An HD image costs 7 credits and Lite includes 200, which is about 28 images a month. Avatar videos and longer commercials require the Standard plan.
* **Brand profile:** applies the same visual rules to every ad.
* **Format variations:** resizes images for 14 ratios.
* **Creative score:** ranks ads before you select one.
+ **Published credit prices:** you can estimate the cost of a batch.
+ **Many channels:** ads can also run on TikTok, Pinterest or Reddit.
+ **Chat and app access:** design work isn't limited to text prompts.
- **Watermarked trial:** test ads can't be used in a campaign.
- **Small Lite allowance:** revisions use credits as well.
overall: Omneky is suitable for brands that care most about consistent design and formats. For managing budgets and results, combine it with a campaign tool.
:::

### For data and automated rules

These tools support the weekly review and actions between reviews.

::: tool windsor
best: Inexpensive reporting on Facebook and store data
Windsor.ai moves data from more than 350 sources into ChatGPT, Claude, spreadsheets and dashboards. It provides a ChatGPT app, including a version specifically for Facebook Ads. Small teams, analysts and agencies use it for reporting.
For step 7, you can connect Meta and your online store and compare reported purchases with actual orders. That shows whether an apparent improvement also appears in revenue. Budget and status changes are possible after you enable write actions, but the product doesn't guide you through creating or improving ads. After the 30-day trial, the free plan covers one source, so a comparison with store data needs Basic.
* **Meta and store data:** can be analyzed in one question.
* **Scheduled exports:** update a spreadsheet or dashboard automatically.
* **Write actions:** pause campaigns or set budgets after activation.
+ **75 accounts on Basic:** sufficient for several clients.
+ **Low annual price:** $19 a month for three sources.
+ **Separate editing switch:** reporting access doesn't allow changes.
- **Few recommendations:** interpretation is up to you.
- **30 days of history on Free:** seasonal comparisons need a paid plan.
overall: Windsor.ai is the most economical option for checking Facebook results against other data. It isn't a campaign builder.
:::

::: tool birch
best: Automatic actions between your weekly reviews
Birch automates campaigns on Meta, Google, TikTok and Snapchat. It was previously called Revealbot and is used by performance marketers and agencies. Rules can combine several conditions and run as often as every 15 minutes.
ChatGPT responds only when you write to it, so it can't stop an expensive ad overnight. Birch can. You might pause an ad after it spends twice your target cost without a purchase, and receive a notification. Through its MCP connection, you can ask questions about accounts and rules from an AI assistant. Before activating a rule on a new campaign, exclude the learning phase, otherwise it may stop ads before they have enough data.
* **Conditional rules:** more than 20 actions with AND and OR conditions.
* **Bulk launcher:** creates Meta ads from Google Sheets and Drive.
* **Dry run:** shows which ads a rule would affect.
+ **Runs without prompts:** protects the budget outside working hours.
+ **Transparent logic:** you can read exactly why an ad was paused.
+ **14-day trial without a card:** enough to test rules on real data.
- **Rules need Pro:** the $49 Essential plan doesn't include them.
- **Setup requires target values:** unsuitable limits produce poor decisions.
overall: Birch is a useful addition for accounts with steady spend. It isn't necessary for a first campaign with a small budget.
:::

## Which tool should you choose?

- **You use a personal ChatGPT plan:** begin with Adspirer from the directory.
- **You need ads as well as a campaign:** compare Punchy Mango with Superscale.
- **You only advertise on Meta and have technical experience:** use Meta's own server.
- **Several people approve ads:** choose AdKit.
- **Your numbers don't match:** use Windsor.ai or Opus Growth.
- **You want automatic stops:** add Birch.

If you prefer Claude as your assistant, the guide on [how to run Meta ads with Claude](/blog/how-to-run-meta-ads-with-claude) covers the equivalent setup and a method for diagnosing a drop in results.

## FAQ

### Can ChatGPT create Facebook ads for free?

ChatGPT can write ad text and suggest images on a free plan. Creating the ads in your Meta account needs a connected tool. Some have free plans, but limits on tasks, credits or accounts apply, and you still pay Meta for the advertising.

### Is it allowed to connect ChatGPT to a Meta ad account?

Yes. Meta offers its own MCP server, and other providers use Meta's official access for business tools. Review the permissions during sign-in, connect only the accounts you need and remove access when you stop using the service.

### How many Facebook ads should run at the same time?

It depends on the budget. With $30 a day, three to five clearly different ads in one ad set are a practical start. More ads spread the budget further, so it takes longer to see which one works.

### Does ChatGPT know which audience to target?

It can suggest audiences based on your product, but it doesn't know in advance who will buy. A broad audience with a relevant ad is a good first test. Your own sales data should guide any narrower targeting.

### How often should ads be changed?

Review them weekly and replace an ad when its cost per sale rises clearly over a longer period. Avoid daily edits. Prepare new versions in advance, so you can add them when performance declines.
