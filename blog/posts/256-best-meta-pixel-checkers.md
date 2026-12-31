---
title: 12 best Meta pixel checkers in 2027 (most are free)
keyword: meta pixel checker
kind: Best tools
live: 2027-03-22T14:02:00Z
desc: Compare 12 Meta pixel checkers by what they can see: page code, live browser events, server events or the data Meta received. Most are free.
---
Two Meta pixel checkers can give different answers for the same website. One reports that no pixel is installed, while another finds a pixel and lists several problems. Often, both are describing correctly what they can see.

Some checkers only read the code of a page. Others open it in a browser, inspect Google Tag Manager or ask Meta about the pixel's settings. Only Meta Events Manager shows which events Meta received.

This guide explains the four types of checks, what each one can and can't prove, and which of the 12 tools to use for a specific problem. It's based on the tools' own descriptions, documentation and prices, read in December 2026.

## What a Meta pixel checker can tell you

A complete check answers five questions. No outside tool answers all of them:

- **Is a pixel installed?** The page contains the Meta pixel code with an ID. Any checker can look for this, though pixels that load after cookie consent are often missed.
- **Is it the right pixel?** The ID should match the one in your Events Manager. Old pixels from a former agency are a common problem.
- **Do the right events fire?** A store needs ViewContent, AddToCart, InitiateCheckout and Purchase. The Purchase event needs a value and a currency.
- **Are events counted twice?** Two installations, or browser and server events without a shared event ID, can inflate your sales.
- **Did Meta receive the event?** Only Events Manager can confirm this.

## Four types of checkers

| Type | What it sees | What it misses | Tools |
|---|---|---|---|
| Meta's own records | Events that arrived, from browser and server | Reasons in your website's code | Events Manager |
| Browser extension | Events sent while you use the site | Server events | Meta Ads Data Advisor, Omnibug |
| Simple page scan | Pixel code on one public page | Later events, checkout, consent-dependent pixels | Brandsearch, Periscale, Cresva |
| Extended audit | Tag Manager, several pages, setup problems | A real purchase | PixelFly, AxiTrace, Raintree Ads |

Stape, Elevar and Punchy Mango cover related tasks: server tracking, delivery of store events and the effect of tracking problems on ads.

## How to run a reliable check

1. Turn off ad blockers for your site and accept cookies as a visitor would.
2. Run an extended audit on your homepage, a product page and the landing page your ads use.
3. Open Events Manager, select your data source and go to **Test events**. Enter your website address and open the site from there.
4. View a product, add it to the cart and place a real test order.
5. Check that each event appears once, and that the purchase has the correct value and currency.
6. Open **Diagnostics** and review open issues.

Our step-by-step guide to [checking if your Meta pixel works](/blog/how-to-check-if-your-meta-pixel-works) explains how to fix the most common faults.

## 12 best Meta pixel checkers

::: names
:::

## Checking what Meta received

::: tool metaeventsmanager
best: Confirming that an event reached Meta
Meta Events Manager is the area of a Meta business account where you set up and monitor event data. It covers the Meta pixel, the Conversions API, app events and offline data, and it's free.
Two tabs under **Data Sources** matter most. **Test events** shows events while you use your website, including server events if you add a test code. **Diagnostics** lists problems that Meta has detected and suggests fixes. You can also check whether browser and server versions of one purchase were combined. No other tool here has access to this information. It won't tell you which plugin or Tag Manager setting caused a problem, so you may need an audit as well. Remove the test code when you're done.
* **Test events:** displays incoming events with their parameters.
* **Diagnostics:** reports missing values, duplicates and other issues.
* **History:** shows setting changes and who made them.
+ **Direct confirmation:** the data comes from Meta.
+ **Browser and server events:** both appear in one view.
+ **Free access:** part of every Meta business account.
- **Own data only:** you need access to the pixel.
- **Limited technical causes:** it describes the symptom more often than the source.
overall: Use Events Manager for the final confirmation of every check. If you don't have access to the pixel, begin with one of the outside scanners.
:::

## Server tracking and ad results

::: tool mango
best: Finding ads affected by a tracking problem
Punchy Mango is an AI agent for ad accounts that runs inside ChatGPT, Claude or Cursor (now Grok Build). It connects to Meta and nine other ad platforms and checks campaigns for problems.
It approaches the issue from the ad account and not from the website. When you request a check, it looks for ads that spend without results, broken links, rejected ads and tracking faults. If several ads stopped recording sales on the same day, a website change is a more likely cause than the ads themselves. You can then compare that date with the History tab in Events Manager. Affected ads can be paused after you confirm. It doesn't scan website code, display single events or repair a pixel.
* **Spend without results:** identifies campaigns to investigate first.
* **Broken link check:** finds ads that lead to missing pages.
* **Pause with approval:** stops spending while you repair the tracking.
+ **Shows the business impact:** connects a fault with ad spend.
+ **Beyond Meta:** covers ten platforms.
+ **Free plan:** includes one ad account.
- **No event testing:** you still need a pixel tool.
- **No continuous monitoring:** checks run when you ask for them.
overall: Punchy Mango helps you recognize that tracking may be the problem and limit wasted spend. Use a dedicated checker to find the technical cause.
:::

::: tool stape
best: Assessing whether you need server-side tracking
Stape hosts server-side Google Tag Manager and related tracking services. Its free website tracking checker analyzes a public website and calculates a score from 0 to 100 for tracking quality.
The report covers analytics, ad tags, cookie lifetime and page speed and indicates whether trackers run in the browser or through a server. It's therefore broader than a Meta check. Use it to decide whether browser restrictions are a relevant problem for your site, or to compare the setup before and after a change. The score is a guide, and a lower value doesn't automatically mean that purchases are missing. Hosting starts with a free plan for up to 10,000 requests, followed by Pro at $20 a month.
* **Tracking score:** summarizes four areas.
* **Web and server detection:** identifies how trackers are installed.
* **Recommendations:** suggest improvements for the setup.
+ **Good overview:** includes cookies and performance.
+ **No access needed:** agencies can scan prospective clients' sites.
+ **Direct solution:** hosting and connectors are available from the same provider.
- **Few Meta details:** it doesn't review each event.
- **Estimates included:** lost data and spend are calculated, not measured.
overall: Stape's checker is useful if you're considering server-side tracking. For a specific pixel error, start with PixelFly.
:::

::: tool elevar
best: Stores that want to monitor the delivery of every order
Elevar, now part of Audiense, is a server-side tracking platform for ecommerce. It collects store events and sends them to Meta, Google, Klaviyo and other destinations. It has a Shopify app and an API for other store systems.
It isn't a pixel checker in the usual sense. It replaces much of the manual setup and records which conversions were delivered to each destination, so you can look up an order that's missing from Meta. This is relevant if tracking fails repeatedly after theme or app changes. The Base plan is free for up to 100 orders a month and two destinations. Core costs $225 a month for 2,000 orders, which is a large step for a growing store.
* **Server-side events:** reduce dependence on browser tracking.
* **Order-level logs:** show delivery by destination.
* **Consent support:** works with several consent solutions.
+ **Continuous monitoring:** problems are visible without a manual scan.
+ **Several destinations:** one setup serves ads, analytics and email.
+ **Free for small stores:** full tracking for up to 100 orders.
- **Large price increase:** there's no plan between $0 and $225.
- **More than a check:** existing tracking may need to be changed.
overall: Elevar is worthwhile for stores that spend a lot of time repairing tracking. For a one-time check, use one of the free tools in this guide.
:::

## Checking events in your browser

::: tool metapixelhelper
best: Watching events live on any page
Meta Ads Data Advisor is Meta's free Chrome extension for tracking. It was previously called Meta Pixel Helper, and many guides still use that name. It works on your own website and on others.
Open a page and the extension lists the pixels and events it finds, with warnings about problems. You can go through your entire checkout and confirm that each step sends an event. The new version does more than its predecessor: it can set up the pixel and Conversions API through Google Tag Manager or Shopify and apply fixes after you approve them. If you only want to check, decline the setup steps. An active ad blocker can make a working pixel look broken.
* **Live event list:** shows what each page sends.
* **Problem detection:** flags broken events and missing parameters.
* **Guided fixes:** applies changes with your approval.
+ **Official tool:** developed and updated by Meta.
+ **Works through the checkout:** you can trigger every event yourself.
+ **No account data needed for viewing:** useful for third-party sites.
- **Browser events only:** it doesn't confirm what Meta's server received.
- **Mixed reviews:** 2.8 out of 5 stars in the Chrome Web Store in December 2026.
overall: This extension is the most practical way to check a single page or checkout. Confirm the result in Events Manager.
:::

::: tool omnibug
best: Comparing Meta events with other tracking tags
Omnibug is a free, open source browser extension for people who validate marketing tags. It decodes the requests that a website sends to advertising and analytics platforms and displays them in the browser's developer tools.
It's useful when Google and Meta report different numbers of sales. Go through one purchase and compare the values, currencies and order IDs sent to each platform. You can filter by provider or account ID, add notes and export the session as a file for a developer. Unlike Meta's extension, it doesn't judge whether an event is correct or suggest a fix. You need to know what a complete purchase event should contain.
* **Readable parameters:** translates technical names into plain labels.
* **Filters:** show only the selected provider or account.
* **Session export:** saves requests as CSV or tab-separated data.
+ **Several platforms at once:** compares the same order across tags.
+ **Free and open source:** no plan or account is required.
+ **Good documentation:** exports help to explain an issue to others.
- **Technical interface:** requires basic knowledge of tracking.
- **No recommendations:** interpretation is up to you.
overall: Omnibug is a good choice for developers and tracking specialists. If you only check Meta, its own extension is easier to understand.
:::

## Quick checks for a public page

These scanners need nothing but a website address. They're suitable for a first look, but "not found" doesn't prove that a pixel is missing.

::: tool brandsearch
best: Checking your site or a competitor's in seconds
Brandsearch is an ecommerce research platform with data on stores, products and ads. Its pixel detector is a free additional tool that works without an account.
Enter a store, landing page or product page, and it reports tags from Meta, TikTok, Google, Pinterest and Snapchat. For Shopify stores, it also checks Shopify's Web Pixels data, where a simple code search wouldn't find them. The tool sends one request to one public page and looks for known signatures. A pixel that loads after consent or only on another page may not appear. It doesn't test events or show whether the setup is correct.
* **Multi-platform detection:** covers five major advertising platforms.
* **Shopify Web Pixels:** checks an additional location for tags.
* **Chrome extension:** offers the detector while you browse.
+ **No account required:** the result appears directly.
+ **Competitor checks:** shows which platforms another store has prepared for.
+ **Measurement IDs:** help you identify unknown tags.
- **No event information:** a found pixel can still be broken.
- **One page per check:** larger sites need several scans.
overall: Brandsearch is suited to a quick overview of any public page. For your own site, continue with a detailed audit.
:::

::: tool periscale
best: Finding the pixel ID and page-load events
Periscale Tools is a collection of free marketing and ecommerce tools by the software provider Periscale. Its Meta pixel checker works in the browser and doesn't need an extension.
After you enter an address, it shows whether a pixel is present, its ID and the standard events that fire when the page loads. Compare the ID with Events Manager to make sure the site uses your current pixel. You also receive a checklist for the Conversions API. That's a guide and not a test of your server connection. Events that depend on an action, such as AddToCart, aren't triggered. Without an account, you can run one check a day.
* **Pixel ID:** makes it easy to spot an outdated pixel.
* **Page-load events:** lists events such as PageView.
* **Conversions API checklist:** explains the steps of a server setup.
+ **Simple result:** suitable for beginners.
+ **More than detection:** shows events as well as the ID.
+ **Unlimited with a login:** the account is free.
- **One free check a day:** comparing pages requires an account.
- **No interaction:** cart and checkout events aren't tested.
overall: Periscale is adequate for confirming one page and one pixel ID. Use Meta's extension to test clicks and purchases.
:::

::: tool cresva
best: Checking the pixel, link tags and consent tool together
Cresva provides AI agents for ecommerce marketing. Its free tracking audit scans a page for pixels from Meta, Google, TikTok, Snapchat and other platforms.
In addition to the pixel, it reviews links for UTM parameters and looks for a known consent management tool. This is helpful if analytics reports show many visits without a source, or if you suspect that the cookie banner affects tracking. The scan reads the HTML that the server returns. It doesn't behave like a visitor, which means that dynamically loaded pixels may be missed and events aren't tested. You can run three checks a day for free.
* **Pixel signatures:** recognizes several advertising platforms.
* **UTM review:** flags missing or inconsistent link parameters.
* **Consent check:** detects common cookie banner providers.
+ **Broader than a pixel search:** includes attribution and consent.
+ **Finds Tag Manager:** reports whether a container is present.
+ **No setup:** a public address is enough.
- **HTML only:** no live events or checkout.
- **Daily limit:** three runs restrict larger reviews.
overall: Cresva is useful when unclear traffic sources are part of the problem. For a detailed Meta check, PixelFly provides more information.
:::

## Detailed audits from outside

::: tool pixelfly
best: Finding the reason why a pixel doesn't work
PixelFly sells server-side tracking and offers a free Meta pixel checker. It reads the page, its scripts, Shopify's pixel list and the Google Tag Manager container, and then requests the pixel's settings from Meta.
This makes it possible to name causes that simple scanners don't find. Examples include a domain blocked by traffic permissions in Events Manager, a tag that was never published, a mistyped event name and a speed plugin that delays the pixel until a visitor touches the page. If your site blocks scanners, you can paste the page source. The tool states that it reads the setup and doesn't show live events. It can only detect signs of a server connection.
* **Tag Manager analysis:** shows what each tag is waiting for.
* **Meta settings check:** detects blocked domains and invalid IDs.
* **Event overview:** covers the standard events from PageView to Purchase and Lead.
+ **Specific causes:** gives you a starting point for the repair.
+ **Free without an account:** also works on phones.
+ **Clear about its limits:** explains when to use Meta's tools.
- **No live test:** a purchase has to be tested separately.
- **Server events not confirmed:** this requires Events Manager.
overall: PixelFly is the best first audit if a pixel is installed but events are missing. Follow it with a test order.
:::

::: tool axitrace
best: Online stores that want a prioritized list of problems
AxiTrace provides server-side tracking for online stores. Its free checker opens your site in a real browser for about 40 seconds and evaluates the pixel and its readiness for the Conversions API.
It checks whether the pixel loads twice, whether product pages send ViewContent with a value and currency, and whether events contain the ID needed to combine browser and server versions. Results are sorted by impact and include evidence and a suggested fix. The report also estimates how much of your ad budget is affected. That amount is based on an industry range of 13% to 18%, not on your results, so don't use it as a measured loss.
* **Real browser scan:** detects pixels that load through scripts.
* **Duplicate detection:** finds two installations of one pixel.
* **Event ID check:** shows whether deduplication is possible.
+ **Ordered by importance:** easier to work through than a raw list.
+ **Store events included:** checks more than PageView.
+ **No registration:** the scan is free.
- **Estimated losses:** the figures can be misleading.
- **Promotes its own service:** some recommended fixes are paid AxiTrace functions, from $39 a month.
overall: AxiTrace is a good second opinion for online stores. Prioritize the technical findings and disregard the estimated cost.
:::

::: tool raintreeaudit
best: Checking landing pages and double installations
Raintree Ads is an advertising agency that offers a free pixel audit. It scans the live site in about 20 seconds and doesn't require a login, email address or pixel ID.
The audit covers several pages and lets you include the landing page used in your ads. That's important, because landing pages are often built in a separate system without the pixel. It reviews the page, Tag Manager, Meta's configuration and the consent tool and returns a prioritized list with evidence. Points that can't be proven from outside, such as successful deduplication, are marked for verification. Checkout pages aren't accessible to the scan.
* **Multi-page scan:** includes up to six pages.
* **Consent review:** checks how the banner affects the pixel.
* **Published method:** explains how the score is calculated.
+ **Complete report without contact details:** there's no email form.
+ **Separates facts from assumptions:** uncertain points are labeled.
+ **Finds duplicate pixels:** compares several installation locations.
- **No checkout test:** the purchase event remains open.
- **Run by an agency:** the report also promotes its services.
overall: Raintree Ads is a strong choice if your ads lead to separate landing pages. Use Events Manager to verify the points it can't confirm.
:::

## Which checker should you use?

- **"Is a pixel installed?"** Brandsearch or Periscale
- **"Why does the pixel not send events?"** PixelFly, then Raintree Ads for landing pages
- **"Does a purchase trigger the event?"** Meta Ads Data Advisor
- **"Did Meta receive the purchase?"** Events Manager
- **"Are sales counted twice?"** AxiTrace for the setup, Events Manager for confirmation
- **"Do we need server tracking?"** Stape
- **"Which ads are affected?"** Punchy Mango

If two outside scanners disagree, a third one rarely resolves the question. Test the event in Events Manager. For long reports, the following prompt can help you decide what to fix first:

::: prompt Turn a pixel report into a task list
Here is a report about the Meta pixel on my website: [paste report].
My website runs on [platform]. My ads are optimized for [purchases or leads].

1. Sort the findings into: affects results now, can be improved later, can't be confirmed from outside.
2. Explain each finding in the first group in two sentences and say where to fix it.
3. For each fix, tell me how to verify it in Meta Events Manager.
4. Mark recommendations that require a paid product from the report's author.

If the report doesn't contain an answer, write "not in the report".
:::

## FAQ

### Is there a free Meta pixel checker?

Yes. Events Manager and Meta Ads Data Advisor are free, and so are the scans from PixelFly, Raintree Ads, AxiTrace and Brandsearch. Periscale and Cresva have daily limits.

### What happened to Meta Pixel Helper?

Meta renamed the Chrome extension to Meta Ads Data Advisor. It still detects pixels and events, and it can now also help to set up and repair tracking.

### Why does a checker say that no pixel was found?

The pixel may load only after cookie consent, through a script or on a different page. Ad blockers and scanner protection can also hide it. Test the site in your browser and compare the result with Events Manager.

### Can a pixel checker see the Conversions API?

Outside tools can only find signs of a server connection. To confirm server events, use Test events in Events Manager with a test code, or the logs of your tracking provider.

### How often should I check my Meta pixel?

Check it before a new campaign and after changes to your theme, checkout, cookie banner or Tag Manager. In between, compare the purchases in Meta with your store orders once a month.
