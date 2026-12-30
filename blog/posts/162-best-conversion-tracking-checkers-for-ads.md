---
title: 13 best conversion tracking checkers for ads in 2027
keyword: conversion tracking checker
kind: Best tools
live: 2027-02-17T21:30:00Z
desc: Is your pixel missing sales, or counting them twice? 13 conversion tracking checkers, from free browser extensions to tools that keep watch around the clock.
---
Broken tracking doesn't make a sound.

A broken website gets you angry emails. A broken checkout gets you a phone call from your mother. But when a tag stops counting sales, everything looks normal. Orders come in, ads run, and somewhere an algorithm quietly learns that nobody ever buys from you. It adjusts to that. It's very obedient.

The opposite is worse, if you ask me. When every sale is counted twice, all your ads look brilliant, and you spend more on them. Nobody checks good news.

The nice part is that you can check most of this yourself, today, for free. This list has 13 conversion tracking checkers, and I've put them in the order I'd use them: quick free looks first, then the ones that watch your site while you sleep. I picked them by reading docs, store pages and price lists. I'll also give you a ten-minute test that works with any of them.

Let's open the hood.

## What does a tracking checker do?

When someone buys, your website should send a little message to each ad platform. "Purchase, $64, order 1182." A conversion tracking checker looks at whether that message goes out, if it's complete, and if it's sent once.

There are three kinds:

- **Helpers** in your browser. You visit your own site, and they show what gets sent from that page, right now. Usually free, made by the ad platforms.
- **Watchers** that check all the time, over all pages or all visitors, and warn you.
- **Ad checkers** that look from the other end. They see that an ad account got 400 clicks and no sales, and say "hm, strange".

You'll want one helper per platform and one of the others. Nobody needs all 13. Please.

## The ten-minute test

Do this before you install anything fancy:

1. Turn off your ad blocker, or use a clean browser window. (This one catches everybody once.)
2. Open the helper for your ad platform.
3. Go to your site like a customer. Accept the cookies.
4. Look at a product, put it in the cart, buy it. Use a test order or a 100% discount code.
5. On the thank-you page, look for the purchase. Is it there? Once? With the right amount and currency?
6. Now do it again and *refuse* the cookies. Less should be sent. If everything's sent anyway, that's a different problem, and one for your lawyer.
7. Refresh the thank-you page. If a second purchase goes out, you've found out why your ads looked so good.

Number seven is my favorite. It takes four seconds.

## How I picked these

I looked for four things. Does it show the actual events, and not just "tag found"? Does it say what's wrong in words you can act on? Is it kept up to date? And can a normal person use it, or at least a patient one?

I left out tools where I couldn't read the maker's own pages, and small website scanners that only tell you a tag exists. A tag that exists and sends nonsense is no comfort.

## 13 best conversion tracking checkers

Here's the lineup:

::: names
:::

### Free helpers, one per platform

::: tool tagassistant
best: Google Ads and Google Analytics tags
how: Every time somebody touches the website, a quick walk to the checkout with this open
Tag Assistant is Google's own debugger. You type in your address, it opens your site in a second window, and as you click around it lists each event with the details behind it. It covers Google Ads, Analytics and Tag Manager.
Two things make it more than a toy. It shows errors, like a tag that fired before you gave consent settings. And you can share the session as a link, so instead of writing "it's broken" to your developer, you send proof.
+ Straight from Google
+ Sessions you can share
+ Lists pages with and without tags
- Has nothing to say about Meta or TikTok
- Speaks a bit of developer
overall: Overall, if you run Google Ads, this is the first one to open.
:::

::: tool metapixelhelper
best: Facebook and Instagram ads
how: Checking the purchase event for a value and a currency, because those go missing first
The old Meta Pixel Helper has grown up and [is now called Meta Ads Data Advisor](https://developers.facebook.com/documentation/meta-pixel/support/meta-ads-data-advisor). It still sits in your browser and shows a number for the events on a page. It flags the ones that are broken or lack something, like the price.
New is that it can also help with the setup, including the Conversions API, and repair things after you approve. For that you need to be an admin of the ad account. The plain check works without logging in.
Its rating in the Chrome store is 2.8 out of 5, so not everyone's in love. It's still the source.
+ Checks the pixel and the server connection
+ Says which detail is missing
+ Can fix, and not only complain
- Mixed reviews
- The clever parts want full access
overall: Overall, no way around it if you pay Meta.
:::

::: tool tiktokpixelhelper
best: TikTok ads
how: Watching if "complete payment" shows up on the thank-you page, and nowhere else
The same idea for TikTok. It finds the pixel on the page, shows which events went out, points at errors and gives tips to fix them.
I'd be extra careful on TikTok, because its automatic campaigns lean completely on these events. If they're wrong, there's no manual setting to save you.
+ Free, and recently updated
+ Gives a tip with each error
+ Simple screen
- Shows one page at a time
- Knows only TikTok
overall: Overall, two minutes well spent before each TikTok campaign.
:::

::: tool pinteresttaghelper
best: Pinterest ads
how: Checking the page visit, the cart and the checkout, in that order
Pinterest's helper does three jobs: build the tag, test it, and find out what's wrong with it. It shows each event that your page sends to Pinterest.
Its last update in the Chrome store was in January 2025, so it's not getting much love. The basics haven't changed much either.
+ Good for a first setup
+ Shows each event separately
+ Costs nothing
- No update since January 2025
- Won't check the server side for you
overall: Overall, a bit dusty, and still the right tool for this one platform.
:::

::: tool uettaghelper
best: Microsoft Ads
how: After importing from Google Ads, because the tag doesn't come along in the suitcase
Lots of people copy their Google campaigns to Microsoft in five minutes and forget that Microsoft needs its own tag. It's called UET. This helper tells you if it's on the page, if it works, and if your conversion goals are set up right.
When something's off, it explains the problem and how to solve it. It also looks at the tags for remarketing.
+ Checks goals and not only the tag
+ Suggests fixes
+ Kept up to date by Microsoft
- One more extension in your browser
- Only for Microsoft
overall: Overall, small tool, common mistake, good match.
:::

### See everything at once

::: tool omnibug
best: Checking many platforms in one go
how: One test order, one export, one look at who got the message
Five helpers for five platforms gets silly. Omnibug listens to all of them together. It knows 69 kinds of marketing tags, among them Meta, Google and Adobe, and turns their secret language into a list you can read.
It lives in your browser's developer tools, so a bit of courage is needed. You can filter, add notes and export a file. It's free and [open source](https://omnibug.io/about/), and it's been around since 2008. That's about 200 in internet years.
+ Dozens of tags in one list
+ Works in Chrome, Firefox, Edge and others
+ Exports for your notes
- It shows, but it doesn't advise
- Not for Safari
overall: Overall, my pick for anyone who's a little technical and advertises in more than two places.
:::

::: tool googleanalytics
best: Seeing your own visit arrive
how: Phone in one hand, DebugView on the laptop, buying something
The helpers show what leaves your website. But did it arrive? In Google Analytics there's a page called DebugView, under Admin and Data display. Switch on debug mode (Tag Assistant does it for you), click through your site, and your steps pop up within seconds. It shows the [last 60 seconds and the last 30 minutes](https://support.google.com/analytics/answer/7201382).
Most people have Analytics and have never seen this page. Now you have no excuse. Do accept the cookies, or you'll be staring at nothing.
+ Proof that the event got there
+ You see the values too
+ Free
- Only your test visit, not everyone's
- It takes some digging to find
overall: Overall, the second half of every good test.
:::

### Quick scan of a whole site

::: tool stape
best: A free score for your tracking
how: My own site first, then a competitor's, for fun
Stape has a website tracking checker where you fill in your address and get a score from 0 to 100, with what's there and what isn't. No installation, no account to connect.
You should know why it's free. Stape sells server-side tracking, which sends events from a server and not from the browser, so they don't get lost to ad blockers. The checker will tend to find that you could use some. That may even be true. Hosting starts at $0 for small sites, and Pro is $20 a month.
+ Only needs a web address
+ Easy score to track over time
+ A cheap fix from the same company
- The advice points to what they sell
- Can't place a test order for you
overall: Overall, a good first look, with one eyebrow up.
:::

### They watch while you sleep

::: tool trackingplan
best: Shops where an hour without tracking costs real money
how: An alert when the purchases at Meta and in the shop drift apart
Trackingplan learns what your normal tracking looks like, then watches real visits day and night. When an event disappears, a value is empty or one platform gets fewer purchases than the others, you hear about it, along with where it probably went wrong.
That's a different thing from testing once. Tracking mostly breaks on a Thursday when somebody updates the theme. You can also ask it questions in Claude or ChatGPT.
It starts at €89 a month for up to five sites. The next step is €699, so mind the gap.
+ Notices problems you'd never test for
+ Compares platforms with each other
+ A free trial without a card
- A large jump to the second plan
- Needs a few days to learn your site
overall: Overall, what I'd buy for a shop that spends more than a few thousand a month on ads.
:::

::: tool observepoint
best: Big companies with thousands of pages and a legal team
how: A scan of every landing page before a campaign starts
ObservePoint sends a robot through your whole website on a schedule. It writes down each tag and cookie on every page, checks if consent is respected, and shows which tag brought in which other tag. (There's always one nobody remembers installing.)
It can check landing pages before you send people there, which is a very good habit. For a five-page website it's far too much.
+ Every page, not only the ones you think of
+ Strong on privacy rules
+ A trial without a card
- No plain price, you use a calculator and ask
- Takes time to set up properly
overall: Overall, for banks, universities and anyone who says "we have about 4,000 pages, we think".
:::

::: tool elevar
best: Shopify stores that want tracking done for them
how: Comparing its count with the orders in Shopify, week by week
Elevar goes further than checking. It takes over the sending. Your shop's events go through its server to more than 50 places, like Meta, Google and TikTok, and you can see what got delivered and what didn't. [It's part of Audiense](https://www.audiense.com/products/audiense-online/) these days, so don't be surprised by the name on the site.
Base is free for 100 orders a month with two destinations. After that it's $0.75 per extra order, or $225 a month for 2,000.
+ Fixes the cause and not only the symptom
+ Free for a small shop
+ Fewer lost sales in your reports
- Expensive steps when you grow
- Mainly for Shopify
overall: Overall, if you've repaired your pixel three times this year, stop repairing.
:::

### They notice it in your ads

::: tool trueclicks
best: Google and Microsoft advertisers who want an alarm
how: Leaving it on, forgetting about it, being grateful in October
TrueClicks looks at your ad account every day. If conversions suddenly stop, or a landing page doesn't load anymore, you get an urgent message. It also audits the tracking settings, along with 150 other things.
It can't see which line of code is to blame. But it'll tell you on the day it happens, and that's what counts. It's free as long as your accounts spend less than $50,000 a month together.
+ An alarm for zero dollars
+ Checks your links as well
+ Sends to email, Slack or Teams
- For Meta it only does simple alerts
- Tells you that, not why
overall: Overall, put this on today if you use Google Ads. It's the smoke detector of this list.
:::

::: tool mango
best: Finding trouble across ten ad platforms by asking
how: "Which campaigns spent money without a sale? Is it the ad, the link or the tracking?"
Punchy Mango comes at it from the ads. You add it to ChatGPT, Claude or Cursor (now Grok Build), and ask it to look through your accounts. It points out spend with no sales, links that don't work, rejected ads and signs that tracking is off. Then it can help with the part after that, like fixing the ad, once you say yes.
Know what it isn't. It doesn't open your website and list events, so use the helpers above for that. It also won't send you an alarm. You have to ask, and I'd make it a Monday thing.
There's a free plan for one ad account with 15 tasks a month. Paid starts at $29.
+ Ten platforms in one question
+ Looks at the ad, the link and the tracking together
+ Doesn't change anything without your OK
- Can't debug a tag on your page
- Nothing happens if you don't ask
overall: Overall, good at telling you *where* to look, and then you take a helper and look.
:::

## Five things that go wrong most

With any of these tools, you'll probably end up at one of the following. I've put them in the order I'd check:

**The event's missing.** New theme, new checkout, new cookie banner. Something was replaced and nobody put the tag back.

**It fires twice.** Often one tag comes from a plugin and the other from Tag Manager. Pick one, delete the other.

**There's no value.** The platform knows that somebody bought, but not for how much. It'll treat a $9 sale like a $900 one.

**The wrong thing counts.** A visit to the contact page is a "conversion", and your ads are now superb at finding people who visit contact pages.

**The browser and the server both report it.** That's fine, even recommended, as long as both messages carry the same ID so the platform can match them. Without it you're counting double again.

And one that isn't an error: the numbers will never be exactly the same everywhere. Each platform counts in its own way. I'd relax at a small difference that stays the same, and look closer when it suddenly changes.

## What I'd put together

- **One shop, two platforms, no budget:** the helper for each, plus DebugView. An evening of work, $0.
- **Google Ads for a local service:** Tag Assistant once, TrueClicks forever.
- **A Shopify store that's growing:** Elevar for sending, or Trackingplan if you'd rather keep your setup and have it watched.
- **An agency with 20 clients:** Omnibug on your laptop, Trackingplan or TrueClicks for the alarm.
- **A big company:** ObservePoint, and someone whose job it is to read it.
- **A bit of everything, no time:** Punchy Mango on Mondays, a helper when it finds something.

If the test turns up a problem on the Facebook side, [how to audit Facebook ads with AI](/blog/how-to-audit-facebook-ads-with-ai) shows where the counting usually goes wrong. For Google there's one about [clicks but no conversions](/blog/how-to-fix-google-ads-with-clicks-but-no-conversions).

## Why this will matter even more

You used to be able to make up for bad tracking with good judgment. You picked the audience, you set the bid, you saw it wasn't working. Now most campaigns pick those things for you, and they learn from one source: the events you send. Feed them junk and they'll learn junk, with great confidence.

So checking your tags isn't the boring part anymore. It's close to being the whole steering wheel.

Go place that test order. And don't forget to refund yourself.
