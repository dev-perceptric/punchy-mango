---
title: How to check Google Ads conversion tracking
keyword: check google ads conversion tracking
kind: How to
live: 2027-03-14T02:30:00Z
desc: Read the tracking status in Google Ads, test forms and calls with Tag Assistant, find false or duplicate conversions, and compare 13 useful tools.
---
Google Ads uses your conversions for reports and for automated bidding. If the wrong actions are counted, the numbers look good while the system spends your budget on people who don't become customers.

The tracking status in Google Ads only answers part of the question. "Recording conversions" confirms that data is arriving. It doesn't tell you whether each conversion is a real inquiry, whether it was counted twice or whether its value is right.

This guide explains each status, shows how to test a form and a phone call, and covers five settings that can distort your results. It then compares 13 tools for testing, call tracking and monitoring. The steps are based on Google's help pages and the details of the tools on the providers' websites, both read in December 2026.

## What you need before you start

- **Access to Google Ads:** standard or admin access, so that you can open the conversion settings.
- **A list of real results:** orders, bookings or qualified calls from the last full month.
- **Access to Google Tag Manager or your website system:** only needed if you find an error in the tag.
- **About 30 minutes:** longer if you test several forms.

The list of real results is essential. Without it, you can confirm that a tag works but not that the total is plausible.

## Step 1: Read the tracking status

In Google Ads, open **Goals** and then **Summary**. In the **Conversions** menu, select **All conversions**. The **Tracking status** column shows one of these messages:

| Status | Meaning | What to do |
|---|---|---|
| Unverified | Google hasn't detected the tag yet | Wait a few hours after a new setup, then test it |
| No recent conversions | The tag was found, but there was no conversion in the last 7 days | Compare with your normal volume |
| Recording conversions | Conversions are arriving | Check the settings in Step 4 |
| Tag inactive | The tag is no longer detected and no conversions were recorded for 7 days | Look for a recent website change |
| Needs attention | There's a setup problem | Open the details and follow the message |
| Removed | The conversion action was deleted | Restore it only if you still need it |

Move the pointer over the status to see details. For an inactive tag, Google shows when it was last detected. Compare that date with changes to your website, such as a new design, a form plugin or a consent banner.

## Step 2: Test a form or purchase with Tag Assistant

Google Tag Assistant records which Google tags respond while you use your website.

1. Move the pointer over the status and click **Troubleshoot**.
2. Enter the landing page from your ad. Don't start on the confirmation page, because you want to test the full process.
3. Your website opens in a connected window. Accept the cookie banner.
4. Complete the form with a recognizable test name, or place a test order.
5. Return to Tag Assistant and look for the conversion action.
6. Click **Finish**.

The status in Google Ads can take about 30 minutes to change. After a successful test, it may show "No recent conversions". That's normal, because the tag is verified but no ad click has converted recently.

If the conversion doesn't appear, check these points:

- The Google tag or Tag Manager container is installed on every page, including the confirmation page.
- The latest Tag Manager version has been published. A preview can work although the live version is out of date.
- The trigger matches the form. If the form shows a message without loading a new page, a trigger based on a page address won't respond.
- The form isn't running on another domain without a tag.
- Your consent settings don't block the tag after approval.

## Step 3: Test phone calls

Calls from ads and calls from your website are measured differently, so check which conversion action you use.

1. Open the call conversion action and note the **minimum call length**.
2. Confirm in the account settings that call reporting is active.
3. Call the number shown in the ad or on the website and stay on the line beyond the minimum length.
4. Check the call report the next day.

A 60-second minimum excludes many short questions, but it can also count a long call from an unsuitable contact. Listen to or review a sample of calls before you decide on the length.

Google assigns a conversion to the day of the ad click by default. If someone clicks on Monday and books on Friday, the conversion is added to Monday. Recent days will therefore continue to change.

## Step 4: Check five settings that affect your numbers

An active tag can still count the wrong thing. Open each conversion action and check these points.

**1. The action itself.** Decide whether it represents a customer, a serious inquiry or general interest. A booking is a strong result. A visit to the pricing page isn't.

**2. Primary or secondary.** Primary actions appear in the **Conversions** column and are used for bidding if their goal is part of the campaign. Secondary actions are only for observation. Set page views, button clicks and similar signals to secondary.

**3. Count.** Choose **Every** for purchases, because three orders are three sales. Choose **One** for leads, because three submissions by the same person are still one lead.

**4. Duplicate sources.** The same action may be counted by a Google Ads tag and by an import from Google Analytics. Two tags on one website can also be the cause. Keep one source as primary. A conversion rate above 100% is a clear warning sign.

**5. Value.** A purchase should pass on the actual order value and currency. For leads, use a realistic estimate based on your closing rate. If one in five leads becomes a customer and brings $600 in profit, a lead is worth about $120.

Consider a driving school with 52 reported conversions and only 11 new students in a month. If 29 of those conversions were visits to the pricing page, changing that action to secondary corrects a large part of the difference. The remaining actions can then be checked for repeated forms and short calls.

::: prompt Review my conversion actions
These are all conversion actions in my Google Ads account: [paste name, source, status, primary or secondary, count, value and conversions in the last 30 days].

Business: [what you sell].
A valuable action is: [for example, a booking or a call of more than 60 seconds].
Actual customers last month: [number].

1. Classify each action as customer, qualified inquiry or general interest.
2. Identify actions that might count the same result twice.
3. Recommend primary or secondary and "Every" or "One", with a short reason.
4. Calculate last month's conversions based on your recommendation and compare them with my actual number.

Don't make any changes. Ask about actions whose purpose isn't clear.
:::

## Step 5: Correct the setup without disrupting bidding

If you use automated bidding, it has learned from the previous data. A large change in counted conversions will affect it.

1. Record the current settings and the date.
2. Change the conversion actions first.
3. Adjust a target cost per conversion if the old target no longer matches. For example, $1,350 in spend divided by 52 reported conversions is $26, while the same spend divided by 14 valid conversions is $96.
4. Avoid major changes to budgets, ads and keywords during the next one or two conversion cycles.
5. Compare the new number with your list of customers.

A conversion cycle is the usual time between click and conversion. If customers book within a week, wait one to two weeks before you evaluate the campaign.

## Step 6: Repeat a short monthly check

Compare Google Ads with your own records once a month. The numbers don't have to be identical, but the difference should stay similar and have an explanation.

::: prompt Monthly conversion check
Compare these lists for last month.

Google Ads: [action, conversions, status and last detected date]
Own records: [bookings, orders or qualified calls, with date and source if available]

In no more than 8 lines, tell me:
- where the totals differ clearly
- which action dropped to zero or doubled
- which days look unusual
- which form or number I should test first

Take into account that Google assigns conversions to the click date and that the most recent days may be incomplete.
:::

## Common problems and solutions

- **The tag works in preview but not for visitors:** publish the current Tag Manager version and test the live website.
- **Conversions stopped after a redesign:** check the tag on the new template and confirmation page, then update triggers based on form or button names.
- **Google Ads shows fewer conversions than your records:** some people come from other channels, decline cookies or use another device. Consider enhanced conversions if you meet Google's requirements.
- **Google Ads shows more conversions than your records:** look for secondary signals set as primary, repeated submissions and duplicate tags.
- **Google Analytics shows a different number:** the products use different attribution and counting rules. Compare the trend and not every single conversion.

If tracking is correct but visitors still don't convert, continue with our guide on [how to fix Google Ads with clicks but no conversions](/blog/how-to-fix-google-ads-with-clicks-but-no-conversions).

## 13 tools for checking conversions

Google Ads and Tag Assistant are enough for the basic check. Add another product if you rely on phone calls, have long sales cycles or need continuous monitoring.

::: names
:::

| Tool | Use it for | Starting price |
|---|---|---|
| Google Ads | Status and counting settings | Free |
| Google Tag Assistant | Testing Google tags | Free |
| Google Analytics | Following the visitor's path | Free |
| Punchy Mango | Checking accounts on several platforms | Free, then $29 a month |
| CallRail | Tracking and evaluating calls | $55 a month |
| Zapier | Returning qualified leads to Google | Free, then $19.99 a month, billed yearly |
| HubSpot | Recording leads and customers | Free for 2 users |
| Elevar | Ecommerce events from a server | Free up to 100 orders |
| Stape | Hosting server-side tags | Free up to 10,000 requests |
| AdLoop | Comparing Ads, Analytics and tags in a chat | Free, then $39 a month |
| TrueClicks | Recurring Google Ads audits | Free up to $50,000 monthly spend |
| Trackingplan | Monitoring visitor data | €89 a month |
| Omnibug | Finding duplicate requests | Free |

## Google's own tools

::: tool googleads
best: Checking what is counted and used for bidding
Google Ads contains the conversion actions, their status and the settings that connect them to campaigns. It's the reference point for this process, regardless of which other tracking product you use.
Work through the list of actions and open each setting once. Pay attention to primary or secondary status, count, value, click-through window and attribution. The All conversions column shows every action, while Conversions contains the primary results used by the campaign. Segment a report by conversion action to see which ones make up the total. Google Ads can detect technical issues, but it can't know whether a lead matched your business.
* **Conversion summary:** lists sources, status and settings.
* **Diagnostics:** provides information about missing or incomplete tags.
* **Conversion action segments:** separate forms, calls and purchases in reports.
+ **Direct effect on bidding:** corrections apply where campaigns use the data.
+ **No additional cost:** included in every account.
- **No quality check:** an unsuitable lead still counts as a conversion.
- **Many settings:** changes need documentation, especially in shared accounts.
overall: Start here before you buy a tracking tool. Incorrect settings are easier to fix than incorrect assumptions about a campaign.
:::

::: tool tagassistant
best: Finding out why a Google tag doesn't respond
Google Tag Assistant is a free debugging tool for the Google tag, Google Ads, Google Analytics and Tag Manager. It connects to your website and records the tags and events during a test visit.
Follow the path from landing page to confirmation and select the event in the left column. You can then see which tags fired, which data they received and what the consent status was. A session can be exported or shared with a developer. The browser extension improves the test of pop-ups and pages that open in a new tab. Test the published website as well as the Tag Manager preview.
* **Event timeline:** shows tags in the order of the visit.
* **Consent information:** displays whether storage and ads were allowed.
* **Session sharing:** gives others access to the test result.
+ **Precise troubleshooting:** identifies the step at which tracking stops.
+ **Official support:** its messages match Google's tag documentation.
- **Google tags only:** Meta and TikTok need other tools.
- **Manual process:** it checks one visit and doesn't monitor changes.
overall: Tag Assistant is the most important test tool in this guide. Users without technical knowledge can share the session with their website provider.
:::

::: tool googleanalytics
best: Seeing where visitors leave before a conversion
Google Analytics records visits, sources and events on websites and in apps. It helps you understand the process before a conversion, while Google Ads concentrates on advertising results.
Use DebugView or real-time data during your test and compare form starts with completed forms. If many people begin but only a few finish, the issue may be the form and not the tag. Conversions can also be imported into Google Ads. In that case, avoid a second primary action for the same event. Different attribution settings mean that the totals won't match exactly.
* **DebugView:** shows events from a test device.
* **Funnel exploration:** compares the steps before a conversion.
* **Google Ads link:** connects campaigns with website behavior.
+ **More context:** covers other traffic sources and incomplete visits.
+ **Free for most companies:** no separate tool is needed for the analysis.
- **Different counting rules:** direct comparison can cause confusion.
- **Possible duplicates:** imported events can repeat a Google Ads action.
overall: Use Analytics to explain a problem and Google Ads to manage bidding. Choose one of them as the primary source for each action.
:::

## For checks in an AI assistant

::: tool mango
best: Finding possible tracking problems across several ad platforms
Punchy Mango connects ad accounts on ten platforms to ChatGPT, Claude and Cursor (now Grok Build). It reads campaign results, checks accounts and prepares changes for approval.
In a Google Ads check, it can point out tracking problems or campaigns that spend money without results. The same request can include Meta, Microsoft and other connected accounts. The technical cause has to be found in Tag Assistant or on your website. Punchy Mango can't open Tag Manager, change primary and secondary conversions or import offline sales. It checks only when you ask, with results for the last 90 days at most.
* **Account review:** combines tracking, links, rejected ads and wasted spend.
* **Platform comparison:** shows spend and results in the same answer.
* **Approved pauses:** stops a campaign after your confirmation.
+ **First overview for several accounts:** helps decide where to test.
+ **Free for a small check:** one account and 15 tasks a month.
- **No conversion settings:** corrections are made in Google Ads.
- **No permanent monitoring:** regular checks must be requested.
overall: Punchy Mango suits advertisers who want a cross-platform overview. AdLoop offers more depth for Google tracking.
:::

::: tool adloop
best: Comparing Google Ads, Analytics and Tag Manager in one conversation
AdLoop connects advertising and analytics data to Claude, ChatGPT and other AI apps. It supports Google Ads, Analytics, Tag Manager, Search Console, Merchant Center, Microsoft, Reddit and LinkedIn.
You can ask why Analytics and Google Ads show different totals or request an audit of the tracking setup. AdLoop can compare information from several sources and show possible causes. Changes to an ad account appear as a preview and need confirmation. The free plan covers one account per ad platform and 250 ad operations a month, while calls to Analytics and Tag Manager aren't limited.
* **Tracking audit:** compares website code, Tag Manager and Analytics.
* **Daily checks:** can send an email if tracking stops.
* **Change preview:** displays every value before approval.
+ **Several data sources:** reduces manual comparison.
+ **Useful free plan:** includes the relevant Google services.
- **Setup needed:** each source must be connected correctly.
- **No TikTok or Pinterest support:** mixed social accounts need another tool.
overall: AdLoop is particularly suitable for Google-focused teams that already work with an AI assistant. You still need to test each form and phone number yourself.
:::

## For calls and qualified leads

::: tool callrail
best: Local and service businesses that receive many calls
CallRail provides tracking numbers and call analysis for businesses in the US, Canada, the UK and Australia. It connects calls, texts and forms with marketing sources, depending on the plan.
Google Ads can use call length as a signal. CallRail adds the campaign, keyword, recording and summary, so you can distinguish a new customer from a wrong number. Qualified calls can be returned to Google Ads. Lead Tracking costs $55 a month, or $50 billed yearly, and includes 5 numbers and 250 minutes. Additional minutes are charged. Inform callers about recording according to the rules in your location.
* **Dynamic numbers:** displays a number based on the visitor's source.
* **Conversation analysis:** transcribes and categorizes calls.
* **Google Ads integration:** sends call results to campaigns.
+ **Lead quality visible:** you can review what the caller needed.
+ **Keyword information:** shows which searches generate suitable calls.
+ **Trial without a card:** 14 days are included.
- **Usage-based costs:** 250 minutes may not cover a busy office.
- **Privacy obligations:** recordings require clear information and suitable settings.
overall: CallRail is useful if phone calls are a major sales channel. With only a few calls, Google's call reporting is usually sufficient.
:::

::: tool zapier
best: Sending qualified leads from another system to Google Ads
Zapier connects online applications without custom programming. A workflow can start with an entry in a CRM, spreadsheet or calendar and send information to Google Ads.
This lets you report a completed sale and not only the first form. For example, a paid booking in a spreadsheet can trigger an offline conversion. You need to store Google's click ID or the information for enhanced conversions, and Google requires certain approvals and settings before the import. Test one record and check it in Google Ads. The free plan works for simple trials, while paid plans start at $19.99 a month with yearly billing.
* **Offline conversions:** sends later results to Google Ads.
* **App connections:** links forms, calendars and CRMs.
* **Filters:** transfers only records that meet your criteria.
+ **Better bidding signal:** Google receives actual customers.
+ **No custom interface required:** common systems have ready connections.
- **Sensitive to changes:** a renamed field can interrupt the workflow.
- **Preparation required:** identifiers and consent must be captured correctly.
overall: Zapier suits smaller companies with a clear sales process. Fix the website conversion before you automate later stages.
:::

::: tool hubspot
best: Comparing reported conversions with real sales results
HubSpot is a customer relationship platform with contacts, forms, sales and marketing functions. It records the source of a contact and the later stages of a deal.
You can compare the 20 leads reported by Google Ads with the contacts that sales accepted. This shows whether the tag counts too many people or the campaign attracts unsuitable ones. The free tools cover up to two users. Some reporting and ad functions require higher plans, and Professional begins at $890 a month, so check the necessary features in advance.
* **Contact timeline:** displays forms, visits and sales activity.
* **Deal stages:** distinguishes inquiries, qualified leads and customers.
* **Ad connection:** relates contacts to campaigns.
+ **Business result included:** goes beyond the technical conversion.
+ **Free entry:** sufficient for a basic lead list.
- **Requires consistent use:** missing deal updates distort the comparison.
- **Expensive advanced plans:** detailed marketing reports may exceed a small budget.
overall: HubSpot is a good reference system if several people handle leads. It doesn't test the Google tag itself.
:::

## For ecommerce and server-side tracking

::: tool elevar
best: Shopify stores that need reliable order values
Elevar, now part of Audiense, collects ecommerce events and sends them to advertising and analytics platforms from a server. It mainly focuses on Shopify and supports other systems through an API.
For Google Ads, it helps deliver the order value, currency and customer information consistently. You can look up an order and check its delivery when totals differ. Remove or change the existing purchase tag before you activate a second one. Base includes 100 orders a month without charge, and Core costs $225 a month for 2,000 orders.
* **Order tracking:** transmits purchases with their values.
* **Delivery logs:** reveals failed or missing events.
* **Several destinations:** sends the same data to other platforms.
+ **Detailed investigation:** supports checks of single orders.
+ **Consistent data:** ad and analytics tools can use one source.
- **Made for ecommerce:** service companies gain little from it.
- **Price increase after the free plan:** calculate your order volume first.
overall: Elevar is worth considering when missing order values influence a large budget. Small stores should first check their platform's official Google integration.
:::

::: tool stape
best: Companies that want to run Google Tag Manager on a server
Stape hosts server containers for Google Tag Manager and offers related tracking tools. Server-side tagging can reduce losses caused by browser restrictions, although consent rules still apply.
Use it after the basic conversion setup is correct. A server doesn't fix a wrong conversion action or count setting. The public checker rates your current website, and the free hosting plan includes up to 10,000 requests. Pro costs $20 a month, or $17 with yearly billing. You also need knowledge of Tag Manager or help from a specialist to connect the web container, server container and Google Ads tags.
* **Server container hosting:** operates the technical environment.
* **Tracking checker:** evaluates restrictions and existing tags.
* **Click ID recovery:** can restore missing ad identifiers in certain browsers.
+ **Low hosting cost:** suitable for smaller websites.
+ **Flexible platform support:** the container can serve several ad networks.
- **Technical setup:** incorrect configuration can create duplicates.
- **No sales verification:** the business result still needs to be checked.
overall: Stape is a practical service for teams with Tag Manager experience. Others should first correct their standard tag.
:::

## For monitoring and technical checks

::: tool trueclicks
best: Recurring audits of Google Ads accounts
TrueClicks reviews Google Ads accounts, monitors budgets and assigns a score based on established practices. It's designed for agencies and in-house teams with one or more accounts.
Tracking is part of a wider audit with over 100 checks. The service can notify you about sudden changes in conversions and faulty landing pages. This is useful between your monthly manual tests. It can't decide which form submission is valuable or complete your checkout. The product is free for up to $50,000 in monthly ad spend, which covers many small and medium-sized advertisers.
* **Account audit:** examines settings, structure and performance.
* **Alerts:** reports important changes and errors.
* **Budget pacing:** compares spend with the monthly plan.
+ **Generous free limit:** based on ad spend and not on a short trial.
+ **Automatic repetition:** new problems can be found without a request.
- **General rules:** some recommendations may not fit your strategy.
- **No complete tag test:** website behavior needs a separate check.
overall: TrueClicks is a good addition for active Google Ads accounts. It's less useful if you only want to test one new form.
:::

::: tool trackingplan
best: Websites with frequent updates and several marketing tags
Trackingplan watches the data that real visitors generate on your website. It covers analytics events, ad tags, data layers and consent states.
The service compares current activity with the normal pattern and alerts you if an event disappears, doubles or arrives without a value. It can relate the problem to a Tag Manager release or website change. This may be faster than waiting for Google's "Tag inactive" status, which refers to a seven-day period. Starter costs €89 a month for 300,000 sessions, while the Growth plan rises to €699.
* **Event monitoring:** checks volume and content.
* **Cause analysis:** connects errors with changes.
* **Consent checks:** shows which tags run after each choice.
+ **Faster detection:** useful when a day of missing data is expensive.
+ **Actual visitor data:** includes different browsers and devices.
- **Too costly for small accounts:** a monthly test may be enough.
- **Learning period:** normal fluctuations have to be recognized first.
overall: Trackingplan is appropriate for companies with frequent releases and larger ad budgets. It isn't necessary for a simple website with one form.
:::

::: tool omnibug
best: Identifying two tags that send the same conversion
Omnibug is a browser extension for inspecting marketing and analytics requests. It's free, open source and available for Chrome, Firefox and Edge.
Open the developer tools, complete the form and filter the list by Google Ads. Two requests with the same conversion ID and label may indicate duplicate installation. Compare the transaction ID as well, because Google can use it to recognize repeated purchases. The export can be sent to a developer. Tag Assistant explains the Google setup in more detail, while Omnibug also displays requests to other platforms.
* **Readable requests:** translates technical parameters.
* **Provider filter:** separates Google, Meta and other tags.
* **CSV export:** saves the test for documentation.
+ **Clear view of duplicates:** requests appear next to each other.
+ **No account needed:** the test runs in the browser.
- **Requires interpretation:** it doesn't classify every request as right or wrong.
- **No history:** only current test visits are recorded.
overall: Omnibug is a good second opinion for users familiar with tags. Beginners should start with Tag Assistant.
:::

## FAQ

### How long does Google Ads take to record a conversion?

Many conversions appear within a few hours, but some reports and imports can take longer. After a tag test, the status may update in about 30 minutes. Wait at least a day before you treat a missing conversion as an error.

### What does "No recent conversions" mean?

Google has detected the tag, but no conversion was recorded in the past seven days. This can be normal for a small account. Test the process if you usually receive several conversions a week.

### Should I use Google Ads tracking or import from Google Analytics?

Both options work. Google Ads tracking is often used for bidding because it records ad conversions directly. If you import from Analytics, don't use a second primary action for the same result.

### Why are Google Ads conversions higher than my actual leads?

Page views, short calls or repeated forms may be counted as primary conversions. Duplicate tags are another common cause. Segment your campaigns by conversion action to see where the additional numbers come from.

### How often should I check conversion tracking?

Compare totals once a month and test the full process after every website, form or consent change. Larger accounts benefit from automatic alerts. Also check tracking before you increase the budget or switch to automated bidding.
