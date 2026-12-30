---
title: 11 best tools for finding broken links in ads in 2027
keyword: broken link checker for ads
kind: Best tools
live: 2027-02-18T04:10:00Z
desc: 11 tools for finding broken links in your ads, from Google's free script to monitors that spot sold-out pages and dead checkouts.
---
Somebody renamed a page.

That's all it takes. They were tidying up the website, "dill-pickle-popcorn" became "dill-popcorn", it looks much cleaner now, and everybody's happy. Except the ad. The ad still sends people to the old address, where a cheerful cartoon says "Oops! Nothing here."

And you keep paying for it. Forty clicks a day at 90 cents, for three days, is $108 to show people a cartoon.

What bugs me is how quiet it is. The website people don't know there's an ad. The ad people don't know there's a new address. No alarm goes off anywhere, and in the report it only looks like "conversions are a bit soft this week". I'd guess that a lot of ads have been rewritten and a lot of audiences blamed for a missing hyphen.

The fix is a tool that clicks for you. I've found 11, and they come from two directions. A few read your ads and visit the pages. Most others were made for websites and have never heard of an ad, but they'll catch things the first group misses. You'll probably want one of each. I went by their guides and price pages, and some of the free ones are really good.

Let's go clicking.

## "Broken" can mean five things

It sounds like a yes or no question. It isn't, and this decides which tool you need:

1. **The page is gone.** The classic 404. Every tool here finds it.
2. **The whole site is down.** Same result, more panic.
3. **The page is there, and it's useless.** "Sold out." "This event has ended." To a machine, that looks completely fine, since the page loaded.
4. **It jumps somewhere else.** The old product now forwards to your homepage. No error, and no product either.
5. **The page works, and the button doesn't.** The worst one. Everything's pretty until someone tries to pay.

A normal link checker finds the first two. Three to five need something smarter, and I'll point it out when a tool can do that.

(Google also checks ads by itself, by the way. If a page doesn't work, it can reject the ad for "destination not working". That's nice of it, but then you've got no ad.)

## Our patient today

To keep it concrete, meet Kernel Panic, a popcorn shop from Omaha that I've just invented. It has eight flavors, one page for each, and ads on Google, Meta and TikTok. Flavors sell out. Flavors get renamed. In October there's a pumpkin one that nobody asked for. So its links break all the time, in all five ways.

## 11 best tools for finding broken links in ads

::: names
:::

::: tool opteo
best: Watching the links of live ads on five platforms
how: Switching on the alerts and forgetting about it
Opteo does exactly what this list is about. It regularly visits the pages behind your live ads, on Google, Microsoft, Meta, LinkedIn and TikTok. If a page is missing, gives a server error or can't be reached, you get an issue in your list. After you've fixed it, there's a button to check again.
The key word is *live*. It doesn't crawl your whole site and hand you 400 dead links from old blog posts. It only looks at the ones you're paying for.
It's a full ad management tool, though, and it's priced like one.
+ Starts with the ads, so you see what matters
+ Five platforms
+ Recheck button after the fix
- From $129 a month
- Won't tell you that the pumpkin one is sold out
- Lots of other features you may not need
overall: Overall, the most complete answer, if the rest of Opteo is useful to you too.
:::

::: tool googlelinkchecker
best: Google Ads for zero dollars
how: Copying the script on a quiet afternoon and letting it run each night
Google wrote a small script for this and gives it away. It goes through your ads, keywords and sitelinks, opens every address, writes the results in a spreadsheet, and emails you when something's wrong.
I'm a fan of the sitelinks part. Those small extra links under a search ad are the ones everybody forgets.
You don't have to program, but you do have to copy and paste some code into your account and fill in a sheet. If the word "script" makes you sweat, ask a friend. It's a one-time thing. One tip from the guide: let it email you even when there's nothing to report. Then you know it's still alive.
+ Free, and made by Google
+ Checks keywords and sitelinks, too
+ Remembers where it stopped in big accounts
- Google Ads only
- Setting it up feels like homework
- An "all good" only means that the page loaded
overall: Overall, if you're on Google, you don't have an excuse anymore.
:::

::: tool mango
best: Asking once, across ten platforms
how: "Do all my running ads lead somewhere?", right after we've changed the website
Punchy Mango checks links when you ask it to, inside ChatGPT, Claude or Cursor (now Grok Build). It opens the pages behind your running ads on Meta, Google, TikTok and seven more, and tells you which ones don't work. It also tells you which ones it couldn't check. I appreciate that, because "no problems found" and "I couldn't look" are two very different sentences.
And then you're already in the right place. "Pause those two until the page is back" takes one line and one yes.
What it won't do is wake you up. No question, no check. For an alarm in the middle of the night, take a monitor from further down.
+ Ten platforms in one go
+ You can pause the bad ads in the same chat
+ Free for 15 tasks a month
- Only when you ask
- Running ads only, so check paused ones before you switch them on
- Can't change the words of a live Google ad for you
overall: Overall, the fastest check after a website change, if you remember to ask.
:::

::: tool adpulse
best: Agencies that keep an eye on dozens of accounts
how: Sending the alerts into the Slack channel where people really look
Adpulse is a tool for running lots of ad accounts, and it has alerts for the embarrassing stuff: broken links, rejected ads, paused accounts, campaigns that suddenly stopped. They land in Slack, Teams or your inbox.
I like that these are bundled. When a page dies, the rejected ad usually follows, and it helps to see both in one place.
Its website doesn't go into how often it looks at the links, so ask about that in the trial.
+ Several kinds of trouble in one feed
+ Slack, Teams and email
+ From $33 a month with every feature
- How often it checks isn't spelled out
- The price goes up with your ad spend
- Not made for a single small shop
overall: Overall, good value if you look after more than a few accounts.
:::

**From here on, tools that don't know your ads.** You give them addresses, and they keep an eye on them. That's a bit more work at the start, and they see more.

::: tool uptimerobot
best: A free alarm for your ten most important pages
how: One monitor per landing page, and a second one for the words "Add to cart"
You type in an address, and it visits every five minutes. If the page doesn't answer, you get a message. The free plan has 50 monitors, and it's allowed for businesses, too.
The clever part is the keyword monitor. You tell it a word that should be on the page, and it alerts you when the word's gone. So Kernel Panic watches for "Add to cart", or the other way around for "Sold out". That's broken way number three, solved, for free.
It reads the code of the page, not the picture. If your shop loads its buttons later, try it out first.
+ 50 pages for free
+ Notices missing or unwanted words
+ Double-checks before it bothers you
- You add each page by hand
- New ads aren't added by themselves
- Only looks at the page, so it can't test a checkout
overall: Overall, my favorite on the whole list for a small shop. Do this one first.
:::

::: tool checkly
best: Finding out that the button's dead
how: A robot that buys popcorn every ten minutes and stops right before paying
Here's the one for broken way number five. Checkly runs a real browser on a schedule. It opens your page, picks a flavor, puts it in the cart and goes to the checkout, just like a customer would. If a step fails, you hear about it.
No link checker can do that. The link is fine. The page is fine. The shop's still closed.
It's made for developers, and the checks are written in code. So this is a thing you ask someone for, maybe with a bag of popcorn as payment.
+ Tests the whole path, and not just the address
+ Free plan with 1,000 browser runs a month
+ Alerts by email and Slack on every plan
- Needs somebody who codes
- Running it often uses up the free plan quickly
- Checks break when you redesign your shop
overall: Overall, worth it the day your checkout matters more than your homepage.
:::

::: tool visualping
best: Pages that change behind your back
how: Watching the product pages for changes in the part with the price
Visualping takes a picture of a page, comes back later, and compares. If something's different, it sends you the before and after, along with a short summary of what changed.
That's great for pages you don't control. Say your ads go to your page on a ticket site or a marketplace, and they change something without telling you. It also marks if a change is important or not, so you don't get an email for each new comma.
+ Sees what a person would see
+ Works on other people's websites
+ Free for 5 pages
- 150 checks a month on the free plan is about one per page per day
- You need to look at the alerts and decide
- Gets expensive with many pages
overall: Overall, the one for "it still loads, but it's wrong".
:::

::: tool littlewarden
best: Agencies with a lot of websites and very little sleep
how: Putting the landing pages of every client on the hourly list
Little Warden runs a checklist on your pages each hour. Does the page still answer? Does it suddenly redirect? Is the certificate about to run out? Did the title change? Then it tells you in plain English.
So it's strong with way number four, the silent jump to the homepage. And with the domain check, it covers the all-time classic, which is a company forgetting to renew its own address.
The price is in pounds, and you pay by the number of pages. You've got 30 days to try it without a card.
+ Notices redirects, and not only errors
+ Watches domains and certificates, too
+ Alerts can go to the right person per client
- From £34.99 a month for 25 pages
- Made for SEO, so some alerts won't matter for ads
- You keep the list of pages up to date
overall: Overall, a calm, thorough watchdog for people with many sites.
:::

::: tool deadlinkchecker
best: A quick, free look at the whole site
how: Typing in the address, pressing check and getting a coffee
The name tells you everything. You enter your website, it follows all links, and shows you the dead ones and where they are. Free up to 2,000 links, without an account. It looks like it's from another decade, and it does its job.
Use it right after a website relaunch. It won't know which pages have ads, but if you see your product page on the list, you'll know.
There's an automatic version for $9.95 a month that checks daily, weekly or monthly and emails you the report.
+ Free, right in the browser
+ The cheapest automatic check here
+ Shows the page where each dead link sits
- Only finds pages that something on your site links to
- Landing pages made just for ads often aren't linked anywhere
- Sold-out pages count as fine
overall: Overall, a good broom for after the move.
:::

::: tool drlinkcheck
best: Pages that say "OK" and mean "not found"
how: A check of the full site each month, sorted by soft errors
Some websites are polite to a fault. The page is missing, but the server still answers "200, all good" and shows a nice message. Most checkers fall for it. Dr. Link Check has a test for that, called a soft error check, and it looks at the text to see if something's off.
It also tells you when a link goes to a site that's known for malware. That's rare, but if it happens in an ad, you'll lose more than the click.
The free plan runs once when you press the button. For regular checks you pay, and daily ones are only in the biggest plan.
+ Catches errors that pretend to be pages
+ Warns about dangerous links
+ Reports as CSV or PDF
- Monthly checks at $13, weekly at $49, daily at $159
- Follows links on your site, so hidden ad pages need extra care
- Knows nothing about your campaigns
overall: Overall, a better nose than most, on a slower schedule.
:::

::: tool sitebulb
best: Websites with thousands of pages
how: One big check before a season starts, together with whoever runs the website
Sitebulb is a serious program for website audits. It goes through up to 500,000 pages on the Pro plan, shows you broken links, chains of redirects and lots more, and explains each problem in normal words. That last part is unusual for this kind of tool.
For eight flavors of popcorn it's far too much. For a shop with 9,000 products that all run in shopping ads, it's the right size.
You can also connect it to Claude and other AI apps now, so you could ask it about your results instead of reading charts.
+ Explains what it finds
+ Follows redirects through every stop
+ 14 days free, then from $18 a month
- An audit and not an alarm
- The small plan stops at 10,000 pages and has no schedule
- You'll need an afternoon to get to know it
overall: Overall, for big shops and people who enjoy a tidy website.
:::

## A setup that covers all five

For Kernel Panic, I'd spend nothing at first:

- **UptimeRobot** on all eight flavor pages, watching for "Add to cart". That handles gone, down and sold out.
- **Google's script** for the Google ads, including the sitelinks.
- **One question to Punchy Mango** after every change to the website, for Meta and TikTok.

If the shop grows, **Checkly** for the checkout comes next. Agencies can start with **Opteo** or **Adpulse** and put **Little Warden** next to it. And if you're about to relaunch your website, run **Dead Link Checker** the same evening. Not the next week. The same evening.

There's also a trick without any software. When you rename a page, forward the old address to the new one. Then nothing breaks in the first place. Tell the person who does your website, and tell them why, with the $108.

Dead links are only one of the ways money slips out, and if you'd like to look for the others, here are [the best tools for finding wasted ad spend](/blog/best-tools-for-finding-wasted-ad-spend).

I hope this whole article gets old quickly. Ad platforms already visit your pages, so they could just as well send you a message that says "hey, this one's gone, we've stopped the ad for now". Until that's normal, somebody has to click.

So go and click your own ads' links today. Copy the address, though, and don't click the ad itself. You'd pay for that one, too.
