---
title: 11 best tools for finding broken links in ads in 2027
keyword: broken link checker for ads
kind: Best tools
live: 2027-02-18T04:10:00Z
desc: Compare 11 tools for finding broken links in ads, from checkers that read your ad accounts to website monitors, and learn which errors each one detects.
---
Ads often break because of a change on the website. A product page gets a new address, an event page is removed or an item sells out, while the ad continues to send visitors to the old link.

The cost adds up quickly. At 40 clicks a day and $0.90 a click, three days of traffic to a missing page cost $108. In the reports, this only looks like a lower conversion rate, so the link is easy to overlook.

This guide compares 11 tools that find broken links in ads. Some read the addresses from your ad accounts, while others monitor pages you select or scan the whole website. The comparison is based on documentation and pricing pages, read in December 2026.

## What counts as a broken link?

A landing page can fail in five ways, and most tools only detect some of them:

- **Missing page:** the server returns an error such as 404. Every tool on this list can detect this on the pages it checks.
- **Unavailable website:** the server doesn't respond or takes too long.
- **Wrong content:** the page loads, but the product is sold out or the event has ended.
- **Unexpected redirect:** the ad leads to the homepage or another product.
- **Broken function:** the page looks normal, but the cart, form or checkout doesn't work.

Google and other platforms also check landing pages and can reject an ad for "destination not working". That protects visitors, but the ad stops until the problem is resolved.

## What to look for

- **Source of the links:** tools connected to an ad account automatically know which pages receive paid traffic. Website tools need a list of addresses or a starting page.
- **Type of error:** decide whether you only need to find missing pages or also sold-out products and failed checkouts.
- **Frequency:** a manual check is enough after a website change. High ad budgets justify hourly or more frequent monitoring.
- **Alerts:** messages should reach the person who can pause the ad or repair the page.
- **Unlinked landing pages:** crawlers follow links on your site and may miss pages that were created only for ads.

## 11 best tools for finding broken links in ads

::: names
:::

| Tool | Reads links from ads | Detects | Starting price |
|---|---|---|---|
| Punchy Mango | Yes, ten platforms | Pages that don't work | Free plan |
| Opteo | Yes, five platforms | Missing and unavailable pages | $129 a month |
| Google Ads link checker | Yes, Google | Page errors | Free |
| Adpulse | Yes | Broken links and rejected ads | $33 a month |
| UptimeRobot | No | Downtime and missing keywords | Free |
| Checkly | No | Failed steps and page errors | Free |
| Visualping | No | Visible changes | Free |
| Little Warden | No | Errors, redirects, expired domains | £34.99 a month |
| Dead Link Checker | No | Page errors | Free |
| Dr. Link Check | No | Page errors and soft errors | Free |
| Sitebulb | No | Broken links and redirect chains | $18 a month |

## Tools that check links in ad accounts

These tools begin with the ads and are therefore the most direct solution.

::: tool mango
best: A one-time check across ten platforms after a website change
Punchy Mango is used from ChatGPT, Claude or Cursor (now Grok Build). It supports ten platforms, including Meta, Google, TikTok, Pinterest and Amazon, and covers account checks, campaign changes and ad creation.
Ask it to check the links of all active ads. It opens the pages, lists those that don't work and also names links it couldn't check. You can then have the affected ads paused in the same chat, after you confirm the change. That's useful directly after a relaunch or when products are removed. It doesn't check automatically, so schedule a reminder. Test paused ads separately before you activate them, because the check covers active ones.
* **Link check:** opens the landing pages of active ads.
* **Transparent results:** lists pages that couldn't be reached for a check.
* **Pause function:** stops ads after your approval.
+ **Widest platform coverage here:** one request covers up to ten networks.
+ **Direct response:** check and pause take place in one conversation.
+ **Free for occasional use:** 15 tasks a month for one ad account.
- **No automatic alerts:** a new error remains unknown until you ask again.
- **Google ad text can't be edited:** some corrections must be made in Google Ads.
overall: Punchy Mango is a good choice for checks after a website update. For continuous protection, combine it with Google's script or UptimeRobot.
:::

::: tool opteo
best: Continuous checks on five ad platforms
Opteo is optimization software for agencies and in-house advertisers. It works with Google, Meta, Microsoft, LinkedIn and TikTok Ads and combines suggestions, alerts and an AI agent.
It regularly opens the landing pages of active ads and creates an issue if a page is missing, returns a server error or can't be reached. Its agent can look for the nearest working page on your site and update the address in all affected ads after you approve it. You can then start another check. Since Opteo focuses on active ads, the results aren't mixed with old links from blog posts. It doesn't recognize sold-out products or incorrect content.
* **Landing page checks:** monitor pages connected to active ads.
* **Issue list:** collects problems and allows a new check after a fix.
* **Final URL updates:** correct one address across several ads.
+ **Relevant results:** only pages with paid traffic are reported.
+ **Five platforms:** suitable for accounts beyond Google.
+ **Repair included:** you don't have to edit each ad individually.
- **Expensive for link checks alone:** Basic costs $129 a month.
- **Limited to technical errors:** page content isn't evaluated.
overall: Opteo is the most complete choice for teams that will also use its optimization functions. For Google links alone, the free script is sufficient.
:::

::: tool googlelinkchecker
best: Automatic checks for Google Ads at no cost
Google provides Link Checker as a free script for Google Ads. It's suitable for advertisers who can copy a script into their account and fill in a settings spreadsheet.
The script opens the addresses of ads, keywords and sitelinks, saves the results in the spreadsheet and sends an email about errors. In large accounts, it continues where the last run ended. Schedule it daily and activate the option to receive an email even when no errors are found. That confirms the script is still running. A page that loads with a sold-out message counts as valid by default.
* **Ads, keywords and sitelinks:** covers links that are easy to forget.
* **Result spreadsheet:** documents checked addresses and response codes.
* **Email options:** choose between error messages and a summary of each run.
+ **No cost:** available for every Google Ads account.
+ **Works automatically:** no manual list of pages is needed.
+ **Suitable for large accounts:** progress is saved between runs.
- **Google Ads only:** links on Meta or TikTok aren't included.
- **Setup requires care:** you have to copy code and authorize the script.
overall: Every regular Google advertiser should consider this script. If you use several platforms, add Punchy Mango or a page monitor.
:::

::: tool adpulse
best: Agencies that want link errors together with other account alerts
Adpulse is a management platform for paid media teams. It combines budgets, reports and optimization for Google, Meta, TikTok, Microsoft, LinkedIn and other platforms.
Its alerts cover broken links, rejected ads, paused accounts and campaigns that have stopped spending. They can be sent to Slack, Microsoft Teams or email. The combination is useful because a faulty page often leads to a rejected ad, and the team sees both. The website doesn't state how often links are checked, so ask during the trial. The price starts at $33 a month and depends on ad spend, with all features and users included.
* **Combined alerts:** report technical and account problems.
* **Team channels:** send messages to Slack or Teams.
* **Client overview:** shows which accounts need attention first.
+ **Several risks in one place:** links are checked next to budgets and ad status.
+ **Unlimited users:** the whole agency can receive and process alerts.
- **Unclear check frequency:** important if you need quick detection.
- **Rising cost:** larger ad budgets lead to a higher price.
overall: Adpulse suits agencies that want a general monitoring tool with link alerts. A single small business can use a free alternative.
:::

## Tools that monitor selected landing pages

You add the addresses yourself. In return, these tools can recognize more than a missing page.

::: tool uptimerobot
best: Free monitoring of important landing pages
UptimeRobot monitors websites and online services and sends a message when they don't respond. The free plan includes 50 monitors with a check every five minutes.
Create one monitor for each landing page. A keyword monitor also checks whether certain text is present. For a store, it could report when "Add to cart" disappears or "Sold out" appears. This detects pages that load correctly but no longer have a useful offer. The tool reads the page code, so test it first if your store loads buttons with JavaScript. New ads aren't added automatically, which means the list needs regular updates.
* **Page monitoring:** checks availability at fixed intervals.
* **Keyword monitoring:** reacts to missing or unwanted text.
* **Instant alerts:** report a failure to the responsible person.
+ **Generous free plan:** 50 pages cover many small stores.
+ **Finds wrong content:** more useful than a check of response codes alone.
+ **Fast detection:** a failure is noticed within minutes.
- **Manual page list:** new landing pages can be forgotten.
- **No functional test:** a broken checkout may go undetected.
overall: UptimeRobot is the best free starting point for small businesses with a manageable number of landing pages. Add Checkly if the checkout is critical.
:::

::: tool checkly
best: Testing whether visitors can complete a purchase
Checkly is a monitoring platform for developers. It runs automated tests in a real browser from different locations and reports when a step fails.
A test can open the landing page, select a product, add it to the cart and go to the checkout. That detects errors that a link checker can't see, because the address itself still works. Tests are written in code, although AI assistants can help create them. The free Hobby plan includes 1,000 browser checks a month. A test that runs every ten minutes needs more than 4,000, so choose a longer interval or a paid plan.
* **Browser checks:** simulate the steps of a visitor.
* **URL monitors:** test simple availability without a browser.
* **Global locations:** show whether an error is limited to one region.
+ **Tests the complete path:** cart, form and checkout can be included.
+ **Frequent checks possible:** intervals can match your ad budget.
+ **Free entry:** enough for one test about every 45 minutes.
- **Developer knowledge required:** setup and maintenance involve code.
- **Tests need updates:** a redesign can cause false alerts.
overall: Checkly is worthwhile for stores that lose noticeable revenue when the checkout fails. For simple landing pages, UptimeRobot is easier.
:::

::: tool visualping
best: Detecting visible changes, including on other companies' websites
Visualping compares versions of a web page and reports differences. It provides screenshots and highlights added or removed text.
It's helpful when your ads lead to a page you don't control, for example a marketplace, ticket seller or partner website. You can select a specific area, such as the price or the order button, and ignore the rest. The tool reports a change but doesn't always know whether it's a problem, so a person has to review it. The free plan covers 5 pages and 150 checks a month, or about one check per page and day.
* **Before-and-after comparison:** displays visual differences.
* **Selected area:** monitors only the relevant part of a page.
* **Change summary:** describes what is new.
+ **Works without website access:** suitable for partner pages.
+ **Recognizes price and content changes:** even if the link works.
- **Alerts need interpretation:** harmless updates can also trigger a message.
- **Limited free checks:** large product ranges require a paid plan.
overall: Visualping is the right addition when other people can change your landing page. For your own technical errors, choose UptimeRobot or Little Warden.
:::

::: tool littlewarden
best: Agencies that monitor redirects, domains and certificates for clients
Little Warden monitors websites for technical changes. It was developed for agencies that look after many client sites and want to discover problems early.
For ads, its redirect monitoring is particularly relevant. If a product page suddenly leads to the homepage, a simple availability check might still report success. Little Warden also checks page titles, response codes, domains and SSL certificates. Alerts explain the change and can be sent to the responsible account manager or developer. Uptime is checked every five minutes. The Freelancer plan costs £34.99 a month for 25 pages, and there's a 30-day trial.
* **Redirect monitoring:** reports a new destination.
* **Expiry calendar:** shows domains and certificates by date.
* **Client projects:** separate settings and recipients.
+ **Finds unexpected redirects:** an error that basic monitors may miss.
+ **Understandable alerts:** messages can be forwarded to clients.
+ **All checks in every plan:** prices differ mainly by page count.
- **Designed for SEO:** some alerts aren't relevant to ads.
- **Few pages in the first plan:** 25 are quickly used with several clients.
overall: Little Warden suits agencies that are responsible for ads and websites. If you only manage one site, compare its price with UptimeRobot's free plan.
:::

## Tools that scan a whole website

Crawlers are useful after a relaunch or before a large campaign. They don't know which pages are used in ads, so compare the results with your list of final URLs.

::: tool deadlinkchecker
best: A free scan after website changes
Dead Link Checker follows the links on a website and lists the ones that don't work. A manual scan covers up to 2,000 links and requires no account for a single site.
Enter your homepage after a redesign and review the list for product or landing pages. Each result shows where the faulty link was found. Pages that exist only for a campaign may be missing, because the crawler can't find them through the menu. Auto Checker scans up to five websites on a schedule for $9.95 a month and sends the report by email.
* **Site check:** scans one website directly in the browser.
* **Multi check:** examines several sites, with a free account.
* **Auto check:** runs daily, weekly or monthly.
+ **Quick to use:** a scan starts without installation.
+ **Low price:** automatic checks cost less than $10 a month.
+ **Shows the source:** you can see where each link has to be corrected.
- **Misses unlinked pages:** campaign pages need a separate check.
- **Only finds technical errors:** sold-out products appear valid.
overall: Dead Link Checker is a practical choice immediately after website updates. It shouldn't be your only control for active ads.
:::

::: tool drlinkcheck
best: Finding error pages that appear to work
Dr. Link Check scans websites for faulty, risky and unsuitable links. It examines internal and external links as well as images and other files.
Its soft error check is the main difference from simpler tools. Some websites display "Page not found" but technically report success. Dr. Link Check analyzes the page content for such cases. It also checks links against blacklists for harmful websites. The free Lite plan allows one-time scans of two sites with 1,500 links each. Scheduled monthly checks start at $13 a month, weekly ones at $49 and daily ones at $159.
* **Soft error check:** identifies misleading success codes.
* **Blacklist check:** finds links to known harmful sites.
* **Filters and export:** prepare results for further work.
+ **More accurate detection:** false success messages are recognized.
+ **Security check included:** useful for websites with many external links.
+ **Free scan:** suitable for a first assessment.
- **Expensive frequent checks:** daily scans cost more than some monitoring tools.
- **No ad connection:** campaign links have to be compared by hand.
overall: Choose Dr. Link Check if your website often shows custom error pages. For immediate alerts on a few pages, use a monitoring service.
:::

::: tool sitebulb
best: Technical audits of websites with thousands of pages
Sitebulb is a website crawler for SEO specialists and agencies. It's available as desktop software and as a cloud version and explains more than 300 types of issues.
Before a large shopping campaign, it can check thousands of product pages for errors, redirect chains and incorrect internal links. Results are ordered by priority, and an MCP connection lets you ask questions about the crawl in Claude or ChatGPT. Lite costs $18 a month and covers 10,000 pages per audit, while Pro adds scheduled audits. It produces a detailed snapshot and isn't an uptime alarm.
* **Full website crawl:** examines pages, links and redirects.
* **Issue explanations:** describe the cause and importance.
* **Reports:** can be shared with developers or clients.
+ **Suitable for large ranges:** thousands of pages can be checked together.
+ **Helpful guidance:** findings are explained and not only listed.
+ **Trial available:** 14 days to scan your own site.
- **Extensive for a few pages:** much of the function is intended for SEO.
- **No immediate warning:** errors between audits aren't reported.
overall: Sitebulb is a good option for large stores before a relaunch or season. Use it together with a monitor for the most important ad pages.
:::

## Which setup do you need?

- **Small store on Google and Meta:** use Google's script, UptimeRobot for the main product pages and an occasional check with Punchy Mango. This combination can be free.
- **Agency with many accounts:** compare Opteo and Adpulse for ad links, and add Little Warden if you're also responsible for client websites.
- **Store with a high ad budget:** add a Checkly test for the checkout.
- **Ads to marketplaces or partner pages:** monitor visible changes with Visualping.
- **Website relaunch:** scan the site with Dead Link Checker or Sitebulb on the same day, then check all active ads.

Technical checks work better with a simple process. When a page address changes, set up a redirect to the new page and inform the person responsible for ads. For other causes of unnecessary cost, see our comparison of [tools for finding wasted ad spend](/blog/best-tools-for-finding-wasted-ad-spend).

## FAQ

### How do I check whether my ad links work?

Copy the final URL from the ad and open it in a private browser window on a phone and a computer. Don't click the live ad, because that can cause a charge. Check the product, price, button and form as well as the page itself.

### Does Google Ads detect broken landing pages?

Google reviews destinations and can reject an ad for "destination not working". The review doesn't replace regular monitoring, because a page can fail later. Google's free Link Checker script lets you run your own scheduled check.

### Can a landing page be broken without a 404 error?

Yes. A page may load normally while showing a sold-out product, redirecting to the homepage or containing a faulty form. Use a keyword monitor for content and a browser test for functions.

### How often should ad links be checked?

A daily check is reasonable for active campaigns. High-traffic pages benefit from monitoring every few minutes. Always run an additional check after changes to product addresses, themes or checkout settings.

### What should I do when an ad has a broken link?

Pause the ad if the page can't be repaired quickly. Then restore the page, add a redirect or change the final URL, and test the complete path. On some platforms, editing the link leads to a new review.
