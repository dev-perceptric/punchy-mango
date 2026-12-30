---
title: How to check if your Meta pixel works
keyword: check if meta pixel is working
kind: How to
live: 2027-03-13T09:51:00Z
desc: Test your Meta pixel from landing page to purchase, find missing or duplicate events, check the Conversions API, and compare 12 tools for the job.
---
The Meta pixel tells Facebook and Instagram what people do on your website after they click an ad. If it sends wrong information, Meta reports the wrong results and optimizes your campaigns for the wrong people.

An "Active" status doesn't prove that everything is correct. The pixel can be active and still miss the checkout, count each order twice or send purchases without their value. You only notice these errors if you follow the path of a customer and compare the events at each step.

This guide takes you through that test, from the first page to a completed order. You'll also learn how to check server events, read the status in Events Manager and solve common faults. The final section compares 12 tools, using information from Meta's help pages and the providers' websites from December 2026.

## What a working pixel should do

The pixel sends messages called events. A standard online store uses these five:

| Page or action | Expected event | What to check |
|---|---|---|
| Any page | PageView | Sent once per page load |
| Product page | ViewContent | Product ID, value and currency |
| Add to cart button | AddToCart | Sent once per click |
| Start of checkout | InitiateCheckout | Present even if checkout uses another address |
| Order confirmation | Purchase | Sent once with the order value and currency |

Service companies usually use `Lead`, `Contact` or `Schedule` in place of the shopping events. Event names are case-sensitive. `ViewContent` is a standard event, while `viewcontent` is treated as a custom one.

## What you need before you start

- Chrome or another browser that supports Meta's extension
- Access to **Events Manager** for the correct business
- A payment method for a real test order, or a test mode in your store
- A list of the apps, plugins and tags that may send data to Meta

Disable your ad blocker for your own website and accept the cookie banner. Otherwise the pixel may be blocked in your browser although it works for customers. Run a second test in which you decline cookies, because your consent settings may require that no events are sent in that case.

## Step 1: Install Meta's browser extension

Meta's extension was known as Meta Pixel Helper and is now called **Meta Ads Data Advisor**. Install it from the Chrome Web Store and open your website.

1. Click the extension icon.
2. Note every pixel ID that appears.
3. Open **Events Manager**, select your data source and compare the ID.

If the extension shows an unknown ID, look for an old app or a previous agency's code. Two IDs aren't necessarily an error, but you need to know why both are there.

## Step 2: Check your landing pages

Open the pages that your ads use and not only the homepage. `PageView` should appear once on each.

Repeat the check on a product page, a blog post and the cart. Pages from an external page builder often lack the pixel because they don't use the regular website template. If `PageView` is missing on just one page type, the base code isn't installed in that template.

## Step 3: Test product and cart events

Open a product page. You should see `PageView` and `ViewContent`. Expand the second event and check the product ID, value and currency.

If `Purchase` appears here, the purchase code has probably been added to every page. Correct this immediately, because Meta is then optimizing for people who only view products.

Add the product to the cart. Meta notes that the extension can miss events triggered by a button when no new page loads. If `AddToCart` doesn't appear, verify it in Step 5 before you report an error.

## Step 4: Complete a test order

Continue to checkout and confirm that `InitiateCheckout` is sent. Some stores move visitors to another domain at this point. If tracking stops there, use the official Meta integration of your store system, which normally includes the checkout.

Place the order and look at the confirmation page:

1. `Purchase` appears once.
2. The value matches the order. Decide in advance whether you want to include tax and shipping.
3. The currency is correct.
4. Reloading the confirmation page doesn't send a second purchase.

Then repeat the test with a product at a different price. If the value stays the same, it was entered as a fixed number. Refund your test orders and exclude them from your sales report.

::: prompt Evaluate my pixel test
I placed a trial order in my store to check the Meta pixel. The browser extension showed these events:

Landing page: [events and values]
Product page: [events and values]
Add to cart: [events and values]
Checkout: [events and values]
Confirmation page: [events, value and currency]
Pixel IDs: [list]
Store system and apps that may send data to Meta: [list]

1. Classify each step as correct, missing, duplicated or in the wrong place.
2. Give the most likely cause of each problem and a way to verify it without changing the website.
3. Order the problems by their effect on campaign optimization.

Ask for missing information before you draw a conclusion.
:::

## Step 5: Check server events and deduplication

Many websites send events through the browser and through a server. Meta calls the server connection the **Conversions API**. It can deliver events that browsers block, but the same order then reaches Meta twice.

Meta recognizes duplicates when both events have the same event name and the same **event ID**. To check this:

1. In **Events Manager**, select your data source and open **Test events**.
2. Enter your website address and open it from there.
3. Place another test order.
4. Look for one browser event and one server event, with one of them marked as deduplicated.

Test entries are kept for 24 hours, so save a screenshot. If both events are counted, the IDs are missing or different. This often happens when an official store app and an older tag run at the same time. It's usually better to remove one source than to adjust both.

## Step 6: Review Events Manager

Three areas help you after the test:

- **Diagnostics:** lists problems that Meta has detected. Start with entries that concern `Purchase` or `Lead`.
- **Event match quality:** rates from 1 to 10 how well an event can be connected to a person. Meta generally recommends at least 6.
- **History:** shows changes to the data source. Use it to find the cause if the number of events changed on a certain day.

Finally, compare last week's orders in your store with the purchases in Events Manager. A slightly lower number in Meta is normal, since some visitors block or decline tracking. A higher number points to duplicate events.

Don't use Ads Manager for this comparison. It only shows sales that Meta attributes to ads, while Events Manager shows all events received.

## Common problems and solutions

- **No events at all:** check for an ad blocker, a missing base code or a consent banner that blocks the tag even after approval.
- **Purchase is counted twice:** look for a second app, old theme code or a Google Tag Manager tag. Check event IDs if you use browser and server events.
- **Purchase is missing for some orders:** test each payment method. Providers that redirect customers may prevent them from returning to the confirmation page.
- **Value or currency is missing:** the parameter isn't being passed from the store. Ask the app provider or developer to add dynamic values.
- **The event appears in the extension but not in Events Manager:** compare the pixel ID and check traffic permissions and domain settings.
- **Meta warns about sensitive data:** review page addresses and form fields. Health, financial and similar personal details must not be sent.

::: prompt Message to my developer
Write a clear message to the person who maintains our website.

Problem: [for example, two Purchase events on the confirmation page, one from the Shopify app and one from the theme].
Expected result: one Purchase per order with the actual value and currency. If browser and server both send it, they must use the same event ID.
Do not change: [for example, Google tags or the official Meta app].

Add four checks that we can complete together after the correction. Use no more than 150 words and a factual tone.
:::

## 12 tools for checking the Meta pixel

For most websites, Meta's extension and Events Manager are sufficient. The other tools add automation, server tracking or monitoring. Our comparison of [conversion tracking checkers for ads](/blog/best-conversion-tracking-checkers-for-ads) covers more platforms.

::: names
:::

| Tool | Use it for | Starting price |
|---|---|---|
| Meta Ads Data Advisor | Checking events in the browser | Free |
| Meta Events Manager in Ads Manager | Confirming what Meta received | Free |
| Omnibug | Checking several ad tags together | Free |
| Stape | Evaluating server tracking | Checker is free |
| Punchy Mango | Finding tracking problems by account | Free, then $29 a month |
| Meta's ads MCP server | Asking about signal quality in an AI app | No price listed |
| Shopify | Managing the store connection | $29 a month, billed yearly |
| Elevar | Checking delivery per order | Free up to 100 orders |
| wetracked.io | Recovering missing sales data | $49 a month |
| Trackingplan | Monitoring events continuously | €89 a month |
| ObservePoint | Auditing large websites | By quote |
| RedTrack | Independent attribution | $141 a month, billed yearly |

## For the manual test

::: tool metapixelhelper
best: Seeing which events your browser sends to Meta
Meta Ads Data Advisor is a free Chrome extension from Meta. It replaced the Meta Pixel Helper and still displays the pixel events on each page. It can now also help set up the pixel and the Conversions API.
During the test order, it shows the pixel ID, event names, parameters and errors for each step. That makes it the most direct way to discover a missing value or a second purchase. It can propose corrections for Google Tag Manager, Shopify and other supported systems, and nothing changes without your approval. Remember that it analyzes your browser. Events sent only from a server have to be checked in Events Manager.
* **Event overview:** lists standard and custom events with their parameters.
* **Error messages:** identifies missing or invalid information.
* **Guided setup:** connects Meta through supported website systems.
+ **Official and free:** event names and errors match Meta's documentation.
+ **Immediate result:** no account connection is needed for the basic check.
- **Incomplete for buttons:** some click events may not appear.
- **Affected by your browser:** ad blockers and consent choices change the result.
overall: Install this first. It's sufficient for finding most visible errors, but it can't confirm what Meta finally counted.
:::

::: tool metaads
best: Confirming received events and duplicate handling
Meta Ads Manager is the main application for Facebook and Instagram campaigns. The related Events Manager contains the data sources, event statistics and diagnostics for the pixel and Conversions API.
Use Test events to compare browser and server activity in real time. The event details show the connection method, match quality and parameters. This information completes the browser test, because it shows the data that reached Meta. Permissions are assigned separately, so an agency may be able to edit campaigns but not see the data source.
* **Test events:** displays activity from your own visit.
* **Diagnostics:** collects warnings and recommended actions.
* **Match quality:** evaluates the customer information sent with an event.
+ **Relevant for campaigns:** this is the data Meta uses.
+ **Covers browser and server:** both sources appear together.
- **Technical terminology:** new users need time to understand the warnings.
- **Doesn't show the page context:** you may need the extension to find the faulty template.
overall: Events Manager is the final check for every change. Use it together with the browser extension.
:::

::: tool omnibug
best: Checking Meta, Google and TikTok tags in one session
Omnibug is a free, open source browser extension for marketing and analytics tags. It supports Google Analytics, Google Tag Manager, Adobe Analytics, Meta Pixel and many other systems.
Open the browser's developer tools before you place the test order. Omnibug records the requests from all supported tags and translates technical parameters into readable names. You can filter by account, add notes and export the session as CSV. This is useful if the same confirmation page sends data to several ad platforms. Unlike Meta's extension, it mainly displays requests and doesn't explain how to repair them.
* **Multiple providers:** records different tags in one list.
* **Filters:** limits the view to an account or provider.
* **Export:** documents the test for a developer.
+ **One test for several platforms:** saves repeated orders.
+ **Readable parameters:** no need to decode each request.
- **Little guidance:** you need to know what the correct event looks like.
- **Browser only:** server events aren't visible.
overall: Omnibug suits marketers and developers who manage several tags. For Meta alone, the official extension is easier to understand.
:::

::: tool stape
best: Evaluating whether server-side tracking is worthwhile
Stape offers hosting and tools for server-side tracking. Its public website checker examines a page and rates analytics, ads, cookie lifetime and page speed on a scale from 0 to 100.
You enter the website address and receive recommendations without connecting an account. The result helps you identify whether a server connection exists. It doesn't place an order, so it can't confirm that `Purchase` has the right value. If you choose Stape's hosting, you can operate a server container for Google Tag Manager and send events to Meta from there. The free hosting plan covers up to 10,000 requests.
* **Tracking checker:** analyzes tags and restrictions.
* **Server container hosting:** runs Google Tag Manager on a server.
* **Meta gateway:** supports the Conversions API without a custom server.
+ **Quick overview:** no login is required for the check.
+ **Practical next step:** the hosting is available from the same provider.
- **Doesn't test the purchase:** a manual order remains necessary.
- **Recommendations match its product:** compare them with your actual data loss.
overall: Stape is useful when you're considering the Conversions API. It isn't a replacement for checking the individual events.
:::

## For account checks in an AI assistant

::: tool mango
best: Checking whether tracking problems affect your ads
Punchy Mango connects ad accounts on Meta and nine other platforms to ChatGPT, Claude or Cursor (now Grok Build). It reads results, reviews accounts and prepares campaign changes that you approve.
Its account check looks for tracking problems, rejected ads, broken links and spending without results. This gives you an indication from the advertising side, for example a campaign that receives clicks but no longer records purchases. It doesn't visit your checkout, inspect browser events or edit website code. Use it to identify the affected account and then follow the test above to find the cause. Checks run on request and not in the background.
* **Tracking review:** identifies possible problems in connected accounts.
* **Results overview:** compares spend and conversions for up to 90 days.
* **Campaign changes:** can pause affected ads after approval.
+ **Relates tracking to spending:** you see which campaigns need attention first.
+ **Ten platforms:** useful if several accounts have the same website.
+ **Free entry plan:** includes one ad account and 15 tasks a month.
- **No website repair:** a developer or store app must correct the code.
- **No continuous alerts:** you need to start each check.
overall: Punchy Mango is helpful for a regular account review. For the technical pixel test, use Meta's own free tools.
:::

::: tool metamcp
best: Asking questions about Meta signals in a compatible AI app
Meta's ads MCP server connects Meta advertising data directly to an AI agent. In addition to campaign functions, it includes tools for signal health and quality.
You can ask when the number of purchase events changed, whether match quality is low or which setup issue has priority. The answer uses Meta's own account data. It can also search relevant help articles. The server doesn't inspect your theme or identify which plugin sent a duplicate, so combine its findings with the browser test. Availability is still limited for some ad accounts.
* **Signal health:** provides information on data source quality.
* **Performance reports:** shows campaign changes in the same period.
* **Help Center search:** finds articles for a specific question.
+ **Direct data access:** no additional reporting provider is involved.
+ **Useful for time comparisons:** helps narrow down when a fault began.
- **Not enabled for everyone:** your account may not have access yet.
- **No browser inspection:** the cause on the website remains to be found.
overall: Use it if your account is supported and you already work with an AI assistant. Events Manager offers the same basis without extra setup.
:::

## For store connections and server tracking

::: tool shopify
best: Keeping the Meta connection in one official app
Shopify is an ecommerce platform with an official Facebook and Instagram app. The app connects the store, product catalog and customer events to Meta and doesn't require manual pixel code.
For a clean setup, use one integration for the full purchase path. The app can send browser and server events and supplies the information needed for deduplication. If you switch from an older installation, check the theme, customer events and Google Tag Manager for remaining Meta code. Duplicate a theme before you edit it. The order list in Shopify also provides the reference number for your weekly comparison.
* **Official Meta app:** connects the pixel, catalog and Conversions API.
* **Data sharing settings:** define how much information is transferred.
* **Order reports:** show actual sales for comparison.
+ **Checkout included:** no custom code is needed there.
+ **Reduced maintenance:** one app manages the standard events.
- **Old code remains possible:** the app doesn't remove every previous installation.
- **Limited customization:** unusual checkout processes may need further development.
overall: The official app is the best starting point for Shopify stores. Avoid adding another tracking app until you've measured a real gap.
:::

::: tool elevar
best: Shopify stores that need delivery details for every order
Elevar is a server-side tracking platform that now belongs to Audiense. It collects ecommerce events and sends them to advertising and analytics services. Shopify is its main focus, and other stores can connect through an API.
It can show whether an event for a certain order was sent to Meta and whether the platform accepted it. This makes gaps easier to investigate than a comparison of weekly totals. The free Base plan includes 100 orders a month and two destinations. The next plan costs $225 for 2,000 orders. When you install it, disable the previous purchase events so that Meta doesn't count both.
* **Server-side events:** sends browsing and order data to connected platforms.
* **Delivery monitoring:** displays accepted and rejected events.
* **Customer recognition:** connects returning visitors with their activity.
+ **Order-level verification:** supports precise troubleshooting.
+ **Free test volume:** suitable for a small store or trial.
- **High second price level:** the cost has to be justified by recovered data.
- **Migration required:** existing tags need to be reviewed and replaced.
overall: Elevar is suitable for stores with enough sales to justify server-side tracking. Smaller stores should first use Shopify's own Meta connection.
:::

::: tool wetracked
best: Shopify and WooCommerce stores with missing sales in Meta
wetracked.io collects visits and orders and sends them to ad platforms, including Meta, Google, TikTok, Snapchat and Pinterest. It works with Shopify and WooCommerce and requires no manual coding.
Consider it after your comparison shows a consistent difference between store orders and events. It's designed to supply data that the browser doesn't deliver. It isn't a remedy for duplicate purchases, which should be removed first. The Starter plan costs $49 a month for up to 500 orders and three stores. The provider promises complete accuracy, but you should verify the result against your orders during the 14-day trial.
* **Event forwarding:** sends orders to several ad platforms.
* **Attribution report:** connects sales with ads and channels.
* **Store integration:** uses an app or plugin.
+ **Simple installation:** designed for owners without development knowledge.
+ **Several stores included:** Starter supports up to three.
- **Another data processor:** update your privacy documentation.
- **Accuracy claims need checking:** compare the figures before and after installation.
overall: Choose wetracked.io if you've confirmed a data gap and want a simple solution. If the pixel is only misconfigured, repair that first.
:::

## For monitoring and independent measurement

::: tool trackingplan
best: Detecting tracking errors between manual tests
Trackingplan monitors analytics and marketing events from actual visitors. It covers browser tags, data layers, server connections and consent settings.
The system learns the usual pattern and reports deviations, such as fewer purchases, a missing currency or an event that is suddenly sent twice. It also helps identify the change that caused the problem. This fills the gap between manual tests, particularly on websites with frequent updates. Starter costs €89 a month for up to 300,000 sessions and five sites, while the next plan costs €699.
* **Automatic event inventory:** documents the data being sent.
* **Anomaly alerts:** reports unusual volumes and parameters.
* **Cause analysis:** relates a fault to a release or consent change.
+ **Uses real visits:** errors with certain browsers or payment methods can appear.
+ **Covers several platforms:** Meta, Google and TikTok can be compared.
- **Price for small stores:** manual tests are more economical at low ad spend.
- **Large step between plans:** growing websites should calculate sessions in advance.
overall: Trackingplan makes sense if errors could affect thousands of dollars in monthly spend. Stable, small websites can repeat the manual test instead.
:::

::: tool observepoint
best: Large websites with many page types and privacy requirements
ObservePoint scans websites for tags, cookies and technical problems. It's designed for companies that need to document how analytics, advertising and consent work across many pages.
You define pages and journeys, and the system repeats the audit on a schedule. It can find pages without a pixel or tags that load after a visitor declines consent. Its reports show which script triggered a request. That goes well beyond the needs of a small store. A free trial is available, and prices depend on an individual calculation.
* **Site audits:** examines tags on a large number of pages.
* **Journey tests:** repeats steps such as a purchase.
* **Consent checks:** compares behavior before and after a choice.
+ **Complete page coverage:** finds templates missed in a manual sample.
+ **Documentation:** useful for technical and legal teams.
- **No standard price:** you need a quote for ongoing use.
- **Considerable setup:** journeys and rules need maintenance.
overall: ObservePoint is appropriate for large organizations. A store with a few templates can check them by hand.
:::

::: tool redtrack
best: Advertisers who need a separate count across many channels
RedTrack records clicks, conversions and costs on its own server. It's used by media buyers, affiliates and ecommerce brands and connects with more than 200 services.
It lets you compare the number reported by Meta with a separate record and can return conversions through the Conversions API. The Solo plan costs $169 a month, or $141 billed yearly, and stores have separate prices. Campaign links and events have to be configured, so it takes more work than adding an extension. RedTrack uses its own attribution model, which means that totals won't match Ads Manager exactly.
* **Server-side tracking:** records visits and conversions independently of the pixel.
* **Attribution reports:** applies one model to all channels.
* **Integration checks:** flags failed connections.
+ **Comparable channels:** results use the same definition.
+ **Returns data to Meta:** supports campaign optimization.
- **Requires a full setup:** links, costs and conversions need configuration.
- **Not a pixel test:** it won't correct an existing faulty tag.
- **Recent security incident:** in November 2026, RedTrack [warned its customers](https://www.privacyaffairs.com/redtrack-data-breach/) that an attacker had reached logs with ad network tokens. Confirm the current status before you connect Meta.
overall: RedTrack suits experienced advertisers with several traffic sources. It's unnecessary if you only want to confirm that a Meta pixel is installed correctly.
:::

## FAQ

### How do I know if my Meta pixel is active?

Open Events Manager and select the data source to see when the last event arrived. Then visit your website with Meta Ads Data Advisor to confirm the events on each page. An active status alone doesn't confirm that purchases are complete.

### Why does Meta show more purchases than my store?

The most common reason is that the browser and server send the same order without a matching event ID. A second app or old code can also cause it. In Ads Manager, view-through attribution may add sales that other tools don't credit to ads, so use Events Manager for the comparison.

### Can I test the pixel without buying something?

You can test PageView, ViewContent, AddToCart and InitiateCheckout without an order. For Purchase, use the test payment mode of your store if it opens the regular confirmation page. A real order is still the best final check.

### How long does it take for pixel events to appear?

Test events normally appear within moments. Regular statistics in Events Manager can take longer, and reports in Ads Manager may change as conversions are assigned. Don't assume an error after a few minutes if the test view shows the event.

### How often should I check the pixel?

Repeat the test after changes to the theme, checkout, consent banner or tracking apps. A monthly comparison of orders and events is enough for many small stores. Larger advertisers should consider automatic monitoring.
