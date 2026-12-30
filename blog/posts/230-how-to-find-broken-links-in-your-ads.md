---
title: How to find broken links in your ads
keyword: find broken links in ads
kind: How to
live: 2027-03-12T18:41:00Z
desc: Find every broken link in your ads in an afternoon. Where links hide, how to test them, why a redirect often beats editing the ad, and 13 tools.
---
How many links do your ads have? Not how many ads. Links.

If you said "about ten", I'd like to bet a sandwich. You've got the main link in each ad. Then the four small ones underneath your search ads. The ones on single keywords that someone added in 2024. Every card in a carousel. The button at the end of a lead form. The thing in your tracking template. And the ad that's paused, which somebody will switch on again in November without looking.

That's why broken links are so hard to find. Testing them is easy, a child could do it. The trouble is that nobody has the list.

So this is a post about making that list, and it's more fun than it sounds. We'll collect every link from three ad accounts, clean it down to something human, test it in two passes, and repair what's broken. For the repair I'll make a case for not touching the ad at all, since an edit can cost you more than a day. In the end, we'll set a trap for the next one.

There are prompts for the boring middle part and 13 tools. You'll need a spreadsheet, a phone and some patience.

Sandwich is on me if you really have ten.

## Sixty-three ads about cheese

**Second Tuesday** sends out a box of cheese once a month. $39. I invented it, and I've regretted it since, because now I want one.

They've got 63 ads on Google, Meta and TikTok. In January they moved to a new website, and the address of nearly every page changed a little. The person who did it said "I've set up redirects for the important ones."

Which ones are important? He'd asked the cheese people. Nobody had asked the ads.

## Step 1: Hunt down the hiding places

Go through this list for each account. Tick what you have, cross out what you don't.

**Google Ads**

- the final URL of each ad
- sitelinks (the small links below)
- keywords with their own final URL
- a tracking template, at account or campaign level
- products in a shopping feed

There's a shortcut. Under **Campaigns**, **Insights & reports**, **Landing pages**, Google lists the pages it sent people to, sitelinks included. It only knows pages from ads that were shown, though. So paused ads and brand new ones aren't on it.

**Meta**

- the website link of each ad
- each card of a carousel
- the extra text in the "URL parameters" field
- the thank-you button at the end of an instant form

**TikTok**

- the link of each ad
- the privacy policy link in a lead form

**And the forgotten ones:** QR codes on flyers, the link in your bio, the PDF in your welcome email. Not ads, but the same page move broke them too.

Export the ads from each platform as a table, and put all links into one column in a spreadsheet. Add where each one came from. Second Tuesday ends up with 171 rows. For 63 ads!

## Step 2: Make it short

171 rows sounds like a lot of clicking. Most of them are the same few pages with different tails. Everything after the `?` is usually just tracking.

::: prompt Clean up my link list
Here's a table with all links from my ads: [paste or attach: platform, campaign, ad name, active or paused, link].

1. For each link, split off everything after "?" into a second column.
2. Group rows with the same page. Give me one row per page: page, number of ads that use it, platforms, active or paused.
3. List links that look odd: http instead of https, a different domain, spaces, two question marks, a link shortener, "test" or "old" in the name.
4. Tell me how many rows went in and how many are covered in your table. The numbers have to match.

Don't open any links and don't guess whether they work.
:::

For the cheese people, it's 14 pages. Fourteen! That's ten minutes on a phone.

But keep two or three links with their full tails. Sometimes the page works, and the page with the tracking stuff doesn't.

## Step 3: First pass, by machine

Put the 14 pages into a link checker, or let one of the tools below do it. You'll get a number for each:

- **200:** the page answered. Good, probably.
- **301 or 302:** it sent you somewhere else. Find out where.
- **404 or 410:** gone.
- **403:** "you're not allowed in". Often the page is fine and it just doesn't like robots.
- **500 and up:** the website itself has a problem.

Second Tuesday gets nine times 200, three redirects and two 404s. One of the two is the page for gift boxes. That one's in 11 ads.

## Step 4: Second pass, by thumb

A machine says "the page answered". It doesn't say what it answered. So take your phone, switch off the Wi-Fi, and open each page like a customer who saw the ad four seconds ago.

Say these four things out loud:

1. This is the thing from the ad.
2. This is the price from the ad.
3. I can buy it.
4. I didn't have to log in, choose a country, or close three boxes to get here.

Two of the nine "good" pages fall over. The Christmas box says "Sold out". And one of the redirects drops you on the homepage. The website guy had sent everything that he couldn't place to the front door. For a machine that's a success. For someone who wanted the goat cheese, it's a shrug.

(Don't click your own ad to test it. Copy the address. You'd pay for that click.)

::: prompt Is it the right page?
For each pair below, I've pasted the ad text and what's on the page behind it.

[Ad 1 text] / [Page 1 text]
[Ad 2 text] / [Page 2 text]

For each: does the page show the same product, the same price and the same offer? Is there a clear button?
Answer "match", "partly" or "no", and quote the words that don't fit together.
Sort by the worst one first.
:::

## Step 5: Fix the page, not the ad

Here's the part that most guides leave out. You've got a dead link and two ways to repair it.

**You could edit the ad.** But an edited link is a changed ad. Meta checks it again, and counts any change to the ad itself as a significant one, so the ad set goes back into its learning phase. Google reviews an edited ad again, too. And on TikTok, changing the link starts a new review.

**Or you could repair the road.** Tell your website that the old address now leads to the new one. That's called a redirect, and most shop systems have a page for it. The ad doesn't change, nothing goes back to review, and all 11 ads are fixed at once. Also the flyer.

On Shopify it's under **Content**, **Menus**, **URL redirects**: old path in the first box, new one in the second. It only works if the old page is really gone.

I'd take the redirect nearly every time. Three exceptions:

- **It goes to another domain.** Google doesn't allow an ad whose link ends up on a different domain. Change the ad.
- **There's no real replacement.** If the Christmas box is over, a redirect to "all products" is that shrug again. Pause the ad.
- **It's a chain.** Old address to newer address to newest address. Point the first one straight at the last one.

So Second Tuesday sets up two redirects, corrects one, and pauses the three ads with the Christmas box. Nobody touched a headline.

## Step 6: Set a trap

It'll happen again. It always happens again on a day when someone tidies up. So do two things:

**A person:** whoever changes the website gets the list with the 14 pages, printed if necessary. Title: "Don't rename these without telling me."

**A machine:** something that visits the 14 pages by itself and complains. There are several below, and a couple are free.

And repeat steps 1 to 4 whenever there's a new website, a finished sale, or a sleeping campaign that somebody wants to wake up.

## 13 tools that do some of the clicking

They're sorted by step, because hardly any of them does the whole job. My knowledge here comes from reading their sites. If you'd like a comparison of the checkers alone, I did that in [the best tools for finding broken links in ads](/blog/best-tools-for-finding-broken-links-in-ads).

::: names
:::

## To get the list

::: tool mango
best: One question for all your ad accounts
how: "List every page my ads link to, on all platforms, and tell me which ones don't open"
The list is the hard part, and Punchy Mango can read links from up to ten ad platforms in one chat, in ChatGPT, Claude or Cursor (now Grok Build). It looks for broken ones as well, and can line up a pause for your yes.
It doesn't stand guard. You ask, it looks, and then it's quiet until the next time. The step with the thumb is still yours, too.
+ Three platforms, one list
+ Free for one ad account, and 15 tasks a month
- Doesn't check by itself on a schedule
- Won't fix your website
overall: Overall, the quickest way to the list if you advertise in several places.
:::

::: tool googleads
best: Seeing which pages got the clicks
how: The Landing pages report, sorted by clicks
Look at the page with the most clicks first. If that one's broken, stop reading and fix it.
The report shows the extra links as well. What it can't show you is an ad that hasn't run yet.
+ Free, and sorted by what matters
+ Includes sitelinks
- Only pages that already had visitors
- Google's ads and nobody else's
overall: Overall, the best first ten minutes for a Google account.
:::

::: tool googlesheets
best: Turning 171 rows into 14
how: One tab with everything, one tab with unique pages
The work in step 2 is two formulas: split at the question mark, then keep the unique ones. If you don't want to give the list to an AI app, do that.
Keep the sheet. The next hunt will take 20 minutes instead of two hours.
+ Free, and it counts correctly
+ Doubles as the "don't rename these" list
- Doesn't open a single page
- Out of date the day after someone adds an ad
overall: Overall, the home for your list.
:::

## To test pages by machine

::: tool googlelinkchecker
best: Google accounts with hundreds of links
how: Running on a schedule, with "sold out" as a word it has to report
This free script goes through ads, keywords and sitelinks, and that's exactly the stuff that people forget. You can tell it to look for certain words on the page. That's how you'd catch the Christmas box.
Leave paused ads in or out, as you like. Before November I'd put them in.
+ Goes through the hiding places on its own
+ Can look for words like "sold out"
- Copying a script into Google Ads isn't for everyone
- No Meta, no TikTok
overall: Overall, the best free thing in this post for search ads.
:::

::: tool deadlinkchecker
best: Fourteen pages, right now, for free
how: Pasting the list into its Multi Check
Dead Link Checker can go through a website, and it has a multi check for several addresses as well. It's free up to 2,000 links, and you don't need an account.
Do it now, in the time that you'd need to read the next three tools.
+ No sign-up
+ Tells you the status of each link
- Looks a little like 2009
- "OK" only means the page answered
overall: Overall, where I'd start this minute.
:::

::: tool sitebulb
best: Finding out what a website move really did
how: One full crawl of the new site, then the report about redirects
If you've moved a whole website, you want to see chains and wrong turns, too. Sitebulb crawls everything and explains it in normal language.
It's from $18 a month after a two-week trial.
+ Shows every stop on the way
+ Explains why something's a problem
- Doesn't know your ads
- Takes an evening
overall: Overall, for the week after a relaunch.
:::

::: tool drlinkcheck
best: Pages that are broken and won't admit it
how: Running it over the site before the thumb test
Some systems show "we couldn't find that cheese" and still report 200. Dr. Link Check reads the text and notices.
You get one check at a time for free. If you want it monthly, it's $13.
+ Finds the liars
+ A list that you can download
- It follows links on your website, so a page only made for ads may be missed
- Daily checks are expensive
overall: Overall, a good companion for the one above.
:::

## To see what people see

::: tool clarity
best: Watching somebody land on the wrong page
how: Recordings of visits that lasted under ten seconds
If you want to convince a colleague that a redirect to the homepage is a bad idea, show them one recording. A person arrives, scrolls, looks for the goat cheese, and leaves.
Clarity is free and also shows clicks on things that don't work.
+ Real proof
+ No price, no limit to argue about
- Tells you afterwards
- You have to mention it in your privacy notice
overall: Overall, the best argument for step 4.
:::

::: tool googleanalytics
best: Counting how many people hit the error page
how: Looking at the title of my "not found" page, by source
Every website has an error page, and it has a title. In Analytics, look for that title in your page report, and see where the visitors came from. If one of the sources is an ad, you've found one.
It's detective work, but it catches links that weren't on your list.
+ Free, and it's looking backward for you
+ Finds the ones you forgot
- Only if your error page has the tracking on it
- People who refuse cookies are missing
overall: Overall, a safety net under the list.
:::

## To repair the road

::: tool shopify
best: Fixing 11 ads with one line
how: URL redirects, old path to new path
If your shop runs on Shopify, redirects are built in and work right away. You can upload a whole table of them, so your sheet from step 2 becomes the repair.
There are some addresses it won't redirect, and the old page has to be gone first.
+ Repairs the ad, the flyer and the bio at once
+ Takes a table
- Only for Shopify shops
- Too easy to send everything to the homepage
overall: Overall, the real fix is on this kind of page, whichever shop system you use.
:::

## To set the trap

::: tool uptimerobot
best: Guarding 14 pages without paying
how: Watching for the word "Add to box" on each of them
UptimeRobot looks at all 14 pages, day and night, for a word you choose. If "Add to box" disappears, something's sold out, renamed or broken, and you get a message.
50 pages are free. Second Tuesday has 36 left over.
+ Free for this size
+ Notices more than dead pages
- You add each page by hand
- Buttons that load late can fool it
overall: Overall, my pick for the trap.
:::

::: tool visualping
best: Pages that belong to someone else
how: One check per day on the marketplace page where our box is listed
If an ad leads to a page that you don't run, nobody will tell you when it changes. Visualping compares pictures of it and mails you the difference.
Five pages are free, with 150 checks a month.
+ Works on any page
+ Shows before and after
- Rare checks on the free plan
- Some alerts are only about a new banner
overall: Overall, perfect for that one page you can't control.
:::

::: tool opteo
best: Having the list and the trap in one tool
how: Letting it watch live ads on all platforms
Opteo looks at the pages behind your running ads on Google, Microsoft, Meta, LinkedIn and TikTok, and puts the dead ones on your to-do list. So you never have to build the sheet.
But it's $129 a month, since it's really a tool for managing ads.
+ New ads get watched without you doing anything
+ Five platforms
- Too expensive for links alone
- A sold-out cheese is still a working page
overall: Overall, worth it if you'd use it for other things, too.
:::

## Where to begin

Make the list. Even a bad one. I'd rather have 14 pages on paper than the best tool with nothing in it.

- **You've got 20 minutes:** **Dead Link Checker** and your thumb.
- **You've got Google only:** Google's **Link Checker**. Set it up once and forget it.
- **You've got three platforms:** **Punchy Mango** for the list, **UptimeRobot** for the watching.
- **You've just moved your website:** **Sitebulb**, this week.
- **You've got a budget and no time:** **Opteo**.

I suspect the ad platforms will do this for us one day. They visit our pages anyway. A small message like "eleven of your ads lead to nowhere, shall we stop them?" doesn't seem like too much to ask.

Until then it's you, a spreadsheet and your thumb. The gift box is back, by the way. And I still want one.
