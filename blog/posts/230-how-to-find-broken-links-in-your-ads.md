---
title: How to find broken links in your ads
keyword: find broken links in ads
kind: How to
live: 2027-03-12T18:41:00Z
desc: Collect every link from your ad accounts, test the pages in two passes, repair them without resetting your ads, and compare 13 tools that help.
---
A broken link means that you pay for a click and the visitor sees an error page. It often stays unnoticed, because the ad continues to run and the ad platform keeps reporting clicks as usual.

Testing a link takes a few seconds. The harder part is finding every link that your ads use. Besides the main address, there are sitelinks, carousel cards, form buttons, tracking templates and paused ads that will be switched on again later.

This guide shows how to collect all of these links, reduce them to a short list, test them and repair them. It also explains why a redirect is often better than editing the ad. The last part covers 13 tools for the individual steps, based on their documentation and pricing pages from December 2026.

## What you need before you start

- **Access to each ad account:** read access is enough to collect the links. You need edit access to change an ad.
- **A spreadsheet:** one shared file for all platforms.
- **A phone with mobile data:** most ad clicks come from phones, and your office network may behave differently.
- **Access to your website or a contact who has it:** redirects are created there.

Plan about two hours for the first check of a medium-sized account. Later checks are much faster, because you can reuse the list.

## Step 1: Collect every link

Go through each platform and export the ads as a table. Add these locations, since some of them don't appear in a basic export.

**Google Ads**

- Final URL of each ad, including the mobile final URL if you use one
- Sitelinks and other assets with links
- Keywords with their own final URL
- Tracking templates at account, campaign or ad group level
- Product links in your Merchant Center feed

As a shortcut, open **Campaigns**, **Insights and reports** and then **Landing pages**. Google lists the pages that received traffic from your ads. Pages from paused or new ads are missing there, so the report doesn't replace the export.

**Meta**

- Website link of each ad
- Link on each carousel card
- URL parameters field
- Button on the final screen of an instant form

**TikTok and other platforms**

- Destination link of each ad
- Privacy policy link in lead forms
- Links on interactive cards or buttons

Copy everything into one sheet with these columns: platform, campaign, ad name, status and link. Include paused ads that might run again.

## Step 2: Reduce the list to unique pages

Many ads point to the same page with different tracking parameters. Everything after the question mark usually serves measurement and doesn't change the page. An account with 170 links may only use 15 pages.

In Google Sheets, split the link at the question mark and use the UNIQUE function on the first part. You can also give the table to an AI assistant:

::: prompt Reduce my links to unique pages
This table contains all links from my ads: [paste or attach: platform, campaign, ad name, status, link].

1. Separate everything after "?" into a second column.
2. Create one row per page with the number of ads that use it, the platforms and whether any of those ads are active.
3. List links that look unusual: http instead of https, a different domain, spaces, two question marks, a link shortener, or "test" or "old" in the address.
4. Compare the number of rows you received with the number covered in your table. Both have to match.

Don't open the links and don't guess whether they work.
:::

Keep two or three complete links per platform as well. Sometimes a page works, but the version with tracking parameters doesn't.

## Step 3: Test the pages with a link checker

Enter the unique pages in a link checker or use one of the tools below. The result is a status code for each page:

- **200:** the server returned a page. Check the content in the next step.
- **301 or 302:** the address redirects. Note where it leads.
- **403:** access was refused. The page may work for visitors and only block automated checks.
- **404 or 410:** the page doesn't exist.
- **500 to 599:** the website or server has a fault.

Sort the results by the number of active ads that use the page. Repair a missing page behind 11 active ads before you look at a single paused one.

## Step 4: Check the content on a phone

A status code of 200 doesn't prove that the page is right. It may show a sold-out product, a different price or a message such as "We couldn't find this item".

Turn off Wi-Fi, copy each address into the browser and check four points:

1. The product or service from the ad is visible without searching.
2. The price and the offer match the ad.
3. The buy button, form or phone number works.
4. No login, country selection or pop-up blocks the page.

Don't click your live ads for this test. You'd pay for the click and distort your data. Use the copied address or the preview in the ad platform.

::: prompt Compare ads with their landing pages
For each pair, I've pasted the ad text and the text of its landing page.

[Ad 1] / [Page 1]
[Ad 2] / [Page 2]

Check whether the page shows the same product, price and offer and has a clear next step. Answer "match", "partial match" or "no match" and quote the parts that differ. Start with the most serious problem.
:::

## Step 5: Repair the page before you edit the ad

There are two ways to repair a dead link. You can change the link in each ad, or you can redirect the old address to the correct page.

**Changing the ad has side effects.** Google and TikTok review an ad again after its link changes. On Meta, an edit to the ad counts as a significant change, which can return the ad set to the learning phase.

**A redirect leaves the ad unchanged.** The visitor goes from the old address to the new page. One redirect repairs every ad, email and printed QR code that uses the address.

In Shopify, open **Content**, then **Menus** and **URL redirects**. Enter the old path and the new one. The redirect only works if the old page no longer exists. Other website systems offer the same function in their settings or through a plugin.

Edit or pause the ad in these cases:

- **The new page is on another domain.** Google requires the final URL and the displayed page to use the same domain.
- **There's no suitable replacement.** Sending people to the homepage doesn't help them find a discontinued product. Pause the ad.
- **The redirect passes through several addresses.** Point the oldest address directly to the final page, so the visitor doesn't have to wait and tracking parameters aren't lost.

After the repair, test the complete link, including its tracking parameters. Then check whether the ad was rejected in the meantime and request a new review if necessary.

## Step 6: Prevent the next broken link

- **Share the page list:** give it to everyone who edits the website and ask them to report address changes in advance.
- **Set up monitoring:** use a service that opens the most important pages regularly and looks for a specific word, such as the label of the buy button.
- **Define fixed occasions:** repeat the check after a website move, at the end of a promotion and before you reactivate old campaigns.
- **Name an owner:** one person receives the alerts and decides whether to redirect or pause.

## Common problems

- **The checker reports 403, but the page opens for you:** a firewall is blocking the tool. If Google rejected the ad, make sure that its crawler, AdsBot, isn't blocked as well.
- **The page works on a computer but not on a phone:** check the mobile final URL and any separate mobile version of the site.
- **The page works for you but not for customers abroad:** test country redirects with a colleague or a VPN in the target country.
- **The link works without tracking but fails with it:** look for a second question mark. Additional parameters must be joined with "&".
- **Google rejects the ad for "Destination not working":** correct the page first and then appeal or save the ad again to start a review.

## 13 tools for finding and fixing broken ad links

Few products cover the full process, so the tools are grouped by step. For a closer comparison of link checkers, see our list of the [best tools for finding broken links in ads](/blog/best-tools-for-finding-broken-links-in-ads).

::: names
:::

| Tool | Step | Starting price | Checks automatically |
|---|---|---|---|
| Punchy Mango | Collecting links from ads | Free, then $29 a month | No, on request |
| Google Ads | Collecting Google landing pages | Free | No |
| Google Sheets | Organizing the list | Free | No |
| Google Ads Link Checker | Testing Google links | Free | Yes |
| Dead Link Checker | Testing pages | Free | From $9.95 a month |
| Dr. Link Check | Finding hidden error pages | Free | From $13 a month |
| Sitebulb | Checking a full website | $18 a month | On higher plans |
| Microsoft Clarity | Reviewing visits | Free | Records continuously |
| Google Analytics | Counting error page visits | Free | Records continuously |
| Shopify | Creating redirects | $29 a month, billed yearly | No |
| UptimeRobot | Monitoring key pages | Free | Yes |
| Visualping | Monitoring external pages | Free | Yes |
| Opteo | Monitoring live ads | $129 a month | Yes |

## For collecting the links

::: tool mango
best: Advertisers with accounts on several platforms
Punchy Mango connects ad accounts to ChatGPT, Claude or Cursor (now Grok Build). It works with Meta, Google, TikTok, LinkedIn, Pinterest, Snapchat, Reddit, Microsoft, Amazon and Apple, and it can review accounts as well as create and change campaigns.
For this task, you ask for all destination links and the ones that don't open. The answer combines the platforms, which replaces several exports. If an ad leads to a missing page, you can have it paused after your approval. The check runs only when you ask for it, so ongoing monitoring needs another tool. It also can't create the redirect on your website or confirm that a product is in stock.
* **Broken link check:** tests the destinations of ads in connected accounts.
* **Rejected ads:** shows ads that a platform has stopped.
* **Approved changes:** prepares a pause and sends it after a yes.
+ **One list for several platforms:** saves separate exports.
+ **Action in the same place:** you can pause affected ads directly.
+ **Free for one account:** 15 tasks a month cover a regular check.
- **No scheduled monitoring:** a link that breaks tomorrow is found at your next check.
- **No website access:** redirects have to be set elsewhere.
overall: A good starting point if you advertise on two or more platforms. For Google Ads alone, the free Link Checker script is more thorough.
:::

::: tool googleads
best: Finding the landing pages that receive the most ad traffic
Google Ads includes a Landing pages report for Search, Shopping, Display and other campaigns. It shows which addresses received clicks and how they performed. No extra software or setup is needed.
Sort the report by clicks and test the top pages first. This limits the damage quickly, because a small number of pages usually receives most of the budget. The report covers sitelinks and shows expanded addresses after tracking is applied. It doesn't include links from ads without traffic, so export paused ads and keyword links separately before a complete check. Ads with a missing page may also show the status "Destination not working".
* **Landing pages report:** lists addresses with clicks and conversions.
* **Policy status:** displays rejected ads and the reason.
* **Ad preview:** opens the destination without a paid click.
+ **Prioritized by traffic:** the most expensive problems appear first.
+ **Original data:** includes pages reached through assets.
- **Only pages with traffic:** new and paused ads are missing.
- **Only Google campaigns:** other platforms need their own export.
overall: Use this report for a first ten-minute check. It isn't complete enough for a website move.
:::

::: tool googlesheets
best: Turning exports into one shared page list
Google Sheets is an online spreadsheet. It's useful here because several people can work in the same list and the necessary functions are built in.
Paste each platform's export into one tab. SPLIT separates the address from its parameters, UNIQUE creates the page list, and COUNTIF shows how many ads use each page. Add columns for the status code, the result of the phone check, the repair and the owner. The finished sheet can also serve as the import file for redirects. It doesn't open any pages on its own, so you'll need one of the checkers below.
* **Functions for links:** SPLIT, UNIQUE and COUNTIF cover the cleanup.
* **Sharing:** website and advertising teams can use the same version.
* **Version history:** shows who changed an entry.
+ **Free:** a personal Google account is sufficient.
+ **Reusable:** the next check starts with an existing list.
- **No page testing:** results have to be added by hand or with a script.
- **Becomes outdated:** new ads must be included regularly.
overall: Every version of this process needs a central list, and a spreadsheet is enough for most accounts.
:::

## For testing the pages

::: tool googlelinkchecker
best: Google Ads accounts with many keywords and sitelinks
Google Ads Link Checker is a free script provided by Google. It opens the addresses of ads, keywords and sitelinks, records errors in a spreadsheet and sends an email.
You copy the code into the Scripts area of your account, connect the spreadsheet and set a schedule. Large accounts are checked over several runs, and the script remembers where it stopped. You can include paused items and define failure strings such as "sold out" or "product not found". A page with one of these texts is then reported even if it returns status 200. Google recommends an hourly schedule so that a complete analysis finishes quickly.
* **Scope settings:** include or exclude ads, keywords, sitelinks and paused items.
* **Failure strings:** search the page text for terms you define.
* **Email summary:** after each run, after a full analysis or only for errors.
+ **Covers overlooked links:** keywords and sitelinks are part of the check.
+ **Runs on a schedule:** no manual start after setup.
- **Google Ads only:** no other platforms are supported.
- **Requires a script:** the setup involves code, although programming isn't necessary.
overall: This is the best free option for ongoing checks in Google Ads. Small accounts with a few pages can use a simpler monitor.
:::

::: tool deadlinkchecker
best: A quick check without software
Dead Link Checker is a web service that examines a single page or a full website for links that return errors. It's aimed at website owners who want a simple report.
Enter a page, start the check and review the status codes. The free site check needs no account and stops at 2,000 links. Multi Check examines several sites and sends the report by email, for which you need a free login. The paid Auto Check scans up to 5 websites daily, weekly or monthly for $9.95 a month. The service follows links on your site, so campaign pages that aren't linked anywhere have to be entered separately.
* **Site check:** crawls the website or one page.
* **Multi Check:** processes a list of websites.
* **Auto Check:** repeats scans and emails the results.
+ **Immediate start:** suitable for an urgent check.
+ **Low price for automation:** the first paid plan costs less than $10.
- **Status codes only:** wrong content on a working page isn't detected.
- **No connection to ads:** you need to supply the addresses.
overall: Choose it for a fast technical check of a few pages. It doesn't replace the phone check in step 4.
:::

::: tool drlinkcheck
best: Pages that show an error message but report no error
Dr. Link Check crawls websites and tests internal links, external links, images and other files. It also looks for invalid certificates and links to dangerous websites.
Its soft error check is relevant for ads. Some shops return the normal status 200 for a deleted product and only display a message. The service examines the content of such pages and marks them. The Lite plan is free for two websites with 1,500 links each, but the checks are started manually. Scheduled checks begin with the Standard plan at $13 a month, and weekly checks require Professional at $49.
* **Soft error detection:** finds error messages on pages with status 200.
* **Certificate check:** identifies problems that trigger browser warnings.
* **Filters and export:** sort the report and save it as CSV.
+ **More than status codes:** it detects errors that basic checkers miss.
+ **Free entry plan:** useful for a one-time check.
- **Based on website crawling:** isolated landing pages may be missed.
- **Frequent checks cost more:** daily scans are part of the $159 plan.
overall: A useful second check for stores with changing products. Large websites may exceed the link limits of the lower plans.
:::

::: tool sitebulb
best: Checking redirects after a website move
Sitebulb is a website crawler for search engine optimization, available as desktop software and in the cloud. It analyzes redirects, status codes, page structure and more than 300 other points.
After a move, a list of dead pages isn't enough. You also need to know whether old addresses lead to the correct page and whether several redirects follow each other. Sitebulb displays each stage and explains why an issue matters. Add your list of ad pages to the crawl, because those may not be linked on the website. Lite costs $18 a month and covers 10,000 pages per audit.
* **Redirect analysis:** finds chains, loops and wrong targets.
* **URL list audits:** examines a defined set of addresses.
* **Explanations:** describes each issue and its priority.
+ **Detailed results:** suited to a complete review after a relaunch.
+ **Clear reports:** you can forward them to a developer.
- **Broad scope:** many findings concern search rankings and not ads.
- **More effort:** configuration and review take longer than a simple check.
overall: Sitebulb is worthwhile around a relaunch. For a monthly check of 15 pages, it's more than you need.
:::

## For finding problems from visitor data

::: tool clarity
best: Understanding what visitors do on a wrong or faulty page
Microsoft Clarity records visits as replays and creates heatmaps. It's free for websites of any size and shows how people scroll, click and leave.
Filter by campaign or landing page and look at short visits. You may see that people search for a product after being redirected to the homepage, or click a button that doesn't respond. These problems don't appear in a status code report. Clarity also marks repeated and ineffective clicks. Data is collected only after installation, and visitors may have to consent first, depending on your country.
* **Session recordings:** show the visit from the landing page onward.
* **Dead clicks:** highlight elements that don't respond.
* **JavaScript errors:** lead to recordings with a technical fault.
+ **Shows the cause:** helpful for functional problems on working pages.
+ **No usage fee:** there's no paid plan.
- **After the fact:** it doesn't warn you before people click.
- **Consent required in some regions:** recordings may be incomplete.
overall: Use Clarity to investigate pages with many clicks and few results. It isn't a link checker.
:::

::: tool googleanalytics
best: Finding links that weren't on your list
Google Analytics measures visits and actions on your website. Most websites have a specific title for their error page, and Analytics can show how often that page was viewed.
Open the pages and screens report, search for the title of the error page and add the session source or campaign as a second dimension. If a paid campaign appears, one of its links is broken. The page address then shows which one. This method finds old links in emails and partner websites as well. It requires the Analytics tag on the error page, so open a non-existent address first to confirm that the visit is recorded.
* **Page title report:** counts views of the error page.
* **Campaign dimensions:** connect the error to a source.
* **Custom reports:** save the view for later checks.
+ **Finds unknown links:** no list is required.
+ **Uses existing data:** past weeks can be examined.
- **Depends on tagging:** an untagged error page remains invisible.
- **Incomplete data:** visitors who refuse tracking may not be counted.
overall: A good safety check in addition to the list. It reports a problem only after visitors have reached it.
:::

## For repairing the address

::: tool shopify
best: Shopify stores with renamed or deleted products
Shopify is an ecommerce platform with a built-in redirect function. It's relevant here because it repairs links without a change to the ads.
Create single redirects under URL redirects or import a file with old and new addresses. The page list from step 2 can be the basis for that file. When you change a product's address in the editor, Shopify also offers to create a redirect. The old page must be deleted or renamed, since an existing page takes priority. Some system paths can't be redirected. Choose a matching product or category as the destination wherever possible.
* **URL redirects:** connect old and new paths.
* **CSV import:** adds many redirects at once.
* **Prompt on address changes:** helps avoid new broken links.
+ **Repairs every use of a link:** ads, emails and QR codes.
+ **No new ad review:** the ad itself stays the same.
- **Shopify only:** other systems need their own solution.
- **Doesn't judge relevance:** a redirect to the wrong page still counts as valid.
overall: For Shopify stores, this is usually the correct place for the repair. On other systems, look for an equivalent redirect function.
:::

## For ongoing monitoring

::: tool uptimerobot
best: Monitoring your most important landing pages for free
UptimeRobot checks websites and services at regular intervals and sends an alert when something fails. It's used by developers and website owners and includes 50 monitors in the free plan.
Create a keyword monitor for each landing page and enter a word that only appears when the page works, such as "Add to cart". You'll get an alert if the word disappears, for example because the product was removed. Test the monitor with a page that you know is sold out. Text that loads late through JavaScript may not be recognized. For most small advertisers, the free plan covers every page used in ads.
* **Keyword monitoring:** alerts you if a word appears or disappears.
* **Certificate monitoring:** warns about expiring SSL certificates.
* **Notifications:** through email, app, Slack and other channels.
+ **Large free plan:** 50 pages are included.
+ **Checks content:** not only the server response.
- **Manual setup:** each page has to be added separately.
- **No link to campaigns:** it doesn't know which ads use a page.
overall: UptimeRobot is a simple way to complete step 6. Accounts with hundreds of changing pages need an automated import or another product.
:::

::: tool visualping
best: Landing pages that you don't control
Visualping compares versions of a webpage and reports changes. It's helpful if ads lead to a marketplace listing, booking portal or partner website.
Select the full page or an area, such as the price or availability. When it changes, you'll receive an email with a comparison of both versions. On your own website, it can also reveal unplanned edits. The free plan covers 5 pages and 150 checks a month, which is one check per day for each page. Select a small area to avoid alerts about banners and reviews.
* **Area selection:** monitors only the relevant part.
* **Before-and-after comparison:** highlights the difference.
* **AI summary:** describes whether a change is likely to matter.
+ **Works on external pages:** no access to the website is needed.
+ **Detects price and stock changes:** useful for partner offers.
- **Limited frequency for free:** a problem may remain for a day.
- **Possible false alerts:** changing page elements trigger messages.
overall: Choose Visualping for a few external pages. For availability checks on your own site, UptimeRobot includes more pages.
:::

::: tool opteo
best: Agencies that want link checks as part of account management
Opteo is a management platform for Google, Microsoft, Meta, LinkedIn and TikTok Ads. It finds improvements, tracks performance and lists account problems, including broken landing pages.
It checks the pages behind your ads and creates an issue when one returns an error. Its Agent can then search for the closest live page and update the final URL in every affected ad. This saves time, but the edited ads go through review again. A redirect may still be the better solution. Opteo starts at $129 a month for 10 accounts and up to $25,000 in monthly ad spend, so the price is only justified if you use its other functions.
* **Issues:** collects broken links, rejected ads and other faults.
* **Agent:** proposes a replacement and applies it after review.
* **Alerts:** informs the team about new problems.
+ **No page list required:** links come from the connected accounts.
+ **Several platforms:** useful for agency portfolios.
- **High price for link checks alone:** free tools cover smaller accounts.
- **Changes the ad:** its repair doesn't set up a redirect.
overall: Opteo suits teams that already need a management platform. For a single business, combine a free checker with UptimeRobot.
:::

## FAQ

### Does Google check my landing pages?

Yes. Google visits the pages during ad review and rejects ads with a destination that doesn't work. The check doesn't happen at every moment, so ads can receive clicks after a page breaks. It also won't tell you that a product is sold out.

### How often should I check the links in my ads?

Check them once a month and after every change to your website structure. Pages with a high daily budget should be monitored automatically. Always test old campaigns before you reactivate them.

### Do redirects affect ad tracking?

A direct redirect normally keeps the parameters, but some systems remove them. Test one complete link and check whether the campaign appears in your analytics. Avoid several redirects in a row.

### Will I get a refund for clicks on a broken page?

Usually not, because the platform delivered the click as agreed. Refunds generally concern invalid clicks. Report a fault to support if it was caused by the platform.

### Which free tool should I start with?

Use Dead Link Checker for a one-time test and UptimeRobot for continuous monitoring. In Google Ads, add the Link Checker script because it also covers keywords and sitelinks. Finish with a manual check of each page on a phone.
