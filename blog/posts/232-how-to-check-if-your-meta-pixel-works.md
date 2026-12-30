---
title: How to check if your Meta pixel works
keyword: check if meta pixel is working
kind: How to
live: 2027-03-13T09:51:00Z
desc: Check your Meta pixel by shopping in your own store. What should fire at each step, how to spot a double purchase, and 12 tools for the repair.
---
Go shopping. In your own shop, right now, with your own money.

Look at a product, put it in the cart, type in your address, pay. While you're doing that, a tiny browser extension sits in the corner and tells you what Meta got to hear about it. When you're finished, you know more about your pixel than any dashboard could tell you. You also have a parcel on the way, which is nice.

I like this method because the usual question is so vague. "Is my pixel working?" Working how? It can be installed and silent on the one page that counts. It can be so enthusiastic that it reports each sale twice. It can tell Meta that somebody bought something, and forget to mention that it cost $58.

All three show up as "Active" somewhere.

So in this post we walk through a shop from the front door to the thank-you page, with five stops. At each stop I'll tell you what Meta should hear, what it often hears, and what to do. After that come the invisible parts (sales sent from a server), a prompt for your developer, and 12 tools. The details are from Meta's help pages, read today.

Got your card? Good. Bring a bag.

## The shop: moss in a jar

**Mossy & Sons** sells kits for tiny gardens in glass jars. $58. There's no such shop, there aren't any sons, and I still know exactly what the shop window looks like.

They spend $70 a day on Facebook ads. According to Meta, they sold 31 kits last week. According to the tape gun, they packed 17.

## Before you leave the house

Install Meta's extension. Many people know it as the Pixel Helper, but these days it's called **Meta Ads Data Advisor**. It works in Chrome and Edge.

Then:

1. Turn off your ad blocker for your own site. It'd block the pixel, and you'd be hunting a ghost.
2. Accept the cookies on your site, like a customer who's in a hurry.
3. Click the extension's icon. If it finds a pixel, you'll see its ID and a list of events.
4. Compare the ID with the one in **Events Manager**. (More than one ID? Write them all down. We'll need that.)

An "event" is just a message to Meta: someone did this. Meta has standard names for them, and it's picky about the spelling. `ViewContent` is a standard event. `viewcontent` isn't, and it'll be counted as something you invented.

## Stop 1: The front door

**Meta should hear:** `PageView`. Once.

That one's part of the basic code, so it should show up on every page. If nothing comes at all, the code isn't on this page. Try three others: a product, a blog post, the cart. Shops often have one page that was built by somebody else with some other tool, and that's the one without a pixel.

And it's usually the landing page. Of course it is.

## Stop 2: The shelf

**Meta should hear:** `PageView` and `ViewContent`.

Open the kit. Click on `ViewContent` in the extension and look inside. You'd like to see a value, a currency and some ID for the product.

What you often see is `Purchase`. On a product page! That happens when someone pasted the purchase code into the basic code, and now everybody who looks at moss has "bought" some. Meta's own guide is clear that each standard event belongs only on the page where it happens.

## Stop 3: The cart

**Meta should hear:** `AddToCart`, at the moment when you click.

Don't panic if the extension is slow here. Meta says that clicks on buttons can be missed by it, since no new page is loading. Before you call it broken, check it with the test view that comes further down.

Now click the button a second time. Two clicks, two events. That's right. One click with two events isn't.

## Stop 4: The counter

**Meta should hear:** `InitiateCheckout`.

This is where many shops change to a different address, something like a checkout page on another domain. If the pixel goes quiet here, that's the reason. In most shop systems you connect Meta through the official app and not by pasting code, and then the checkout is included.

While you're here, look at what else gets sent along. Meta doesn't want health or financial details at all, nor anything about children.

## Stop 5: The receipt

**Meta should hear:** `Purchase`. Once. With the amount and the currency.

Pay. Look at the thank-you page. Then look at the extension, and count.

At Mossy & Sons, it's there. Value 58, USD. Beautiful. And right below it there's another one.

One came from the shop's official Meta app. The other one came from a piece of code that a freelancer had put in two years ago. Both were doing their job. That's why 17 parcels looked like 31 sales. (Not 34, because a few people blocked one of the two. Real life is never neat.)

Two last tests while you're here:

- **Reload the thank-you page.** If that sends another purchase, everyone who checks their order number twice is two customers.
- **Buy the second-cheapest thing.** If the value's 58 again, somebody typed the number in by hand.

Then refund yourself. Keep the moss.

::: prompt Read my shopping trip
I checked my Meta pixel by buying something in my own shop. Here's what the browser extension showed at each step:

Home page: [events, with values]
Product page: [events]
Add to cart: [events]
Checkout: [events]
Thank-you page: [events, values, currency]
Pixel IDs that I saw: [list]
My shop system and the apps or plugins that might send data to Meta: [list]

1. For each step: right, missing, twice, or in the wrong place?
2. For each problem: the most likely cause, and how I could check it without changing anything.
3. Which one hurts my ads the most? Start with that.

If you need to know something I haven't told you, ask me first.
:::

## The part that the extension can't see

Many shops send sales to Meta in two ways. The browser does it (that's the pixel), and the shop's server does it as well. Meta calls the second one the **Conversions API**. It's a good thing, because browsers lose some of the messages.

But now each sale arrives twice, on purpose. Meta has to understand that both are the same sale. It does so when both have the same event name and the same **event ID**. Then it keeps one of them.

You check that in **Events Manager**:

1. Open your data source and go to the **Test events** tab.
2. Type in your website and go shopping again. (I know. You'll have a lot of moss.)
3. Watch the purchase come in. You'd like to see one from the browser, one from the server, and one of them marked as dropped or deduplicated.

Test entries are gone after 24 hours, so take a screenshot.

If you have the official app for Shopify or WooCommerce, it often takes care of the ID by itself. The trouble starts when a second source gets added. An app plus Google Tag Manager, or an app plus old code. Turn off one of them. Don't try to teach them to get along.

## Three more tabs, then you're free

- **Diagnostics:** Meta lists problems that it found itself. Not every line's an emergency. Begin with anything that mentions "Purchase".
- **Overview:** Click on the purchase event. There's a score called **event match quality**, from 1 to 10. It tells you how well Meta can connect a sale to a person. Meta generally recommends 6 or more.
- **History:** Who changed what, and when. If the numbers jumped on the 14th, look at the 13th.

And then compare. Count last week's orders in your shop, and the purchases in Events Manager. They'll never match exactly, as some people block tracking. A bit less in Meta is normal. More in Meta never is.

Don't compare it with Ads Manager, though. Ads Manager only counts the sales that it connects to an ad. Events Manager counts everybody.

::: prompt A message to my developer
Write a short, friendly message to the person who runs our website.

What we found: [e.g. two Purchase events on the thank-you page, one from the Shopify app, one from old code in the theme].
What we'd like: one Purchase per order, with the real amount and the currency. If the browser and the server both send it, they need the same event ID.
What they shouldn't touch: [e.g. the app itself, Google's tags].

Add a list of 4 checks that we'll do together afterwards. No blame, max. 150 words.
:::

## 12 tools for the pixel

You need exactly two of these for the shopping trip, and both are free. The others watch, repair, or explain. I haven't run them on a jar shop or any other, I've read their pages.

::: names
:::

## For the shopping trip

::: tool metapixelhelper
best: Seeing what your page says to Meta
how: Open in the corner, from the front door to the receipt
This is the little helper from the five stops. It reads each page, lists the events and marks problems. It also shows you two pixels if there are two.
Its number on the icon is the number of events. If it says 9 on a page with moss and nothing else, get curious.
+ Free, and nothing to connect
+ You learn how tracking works while you use it
- Can miss clicks on buttons
- Sees the browser, not the server
overall: Overall, install it before you do anything else in this post.
:::

::: tool metaads
best: Checking that browser and server agree
how: The Test events tab, on a second screen
Events Manager belongs to Meta's ad tools, and it's the only place that shows what really arrived. Everything else shows what was sent.
Give yourself ten minutes to find your way around. I'd bookmark the page with the purchase event.
+ Shows both roads to Meta
+ The history tab ends a lot of arguments
- The menus move
- Warnings about small things look as serious as big ones
overall: Overall, the referee. If it isn't here, it didn't happen.
:::

::: tool omnibug
best: Shops with more than Meta
how: The same shopping trip, all platforms at once
If you advertise on Google and TikTok as well, you'd have to take three trips with three helpers. Omnibug lists what goes out to all of them.
It sits in the developer tools of your browser. That looks scary for about four minutes.
+ One trip is enough
+ Free, and you can export the list
- Doesn't say if something's wrong
- Nothing for Safari
overall: Overall, nice for the slightly nerdy.
:::

## For a second opinion

::: tool stape
best: A quick score without installing anything
how: Typing in the address, before and after the repair
Stape's checker looks at your site and gives it points from 0 to 100. It's a fast way to hear if you've got server tracking at all.
It'll likely recommend server tracking. They sell server tracking. You see how it is.
+ Takes a minute
+ Also offers the hosting, with a free start
- Can't buy moss for you, so it doesn't test the sale
- A low score isn't always a problem
overall: Overall, a decent thermometer.
:::

::: tool mango
best: Checking the tracking next to the ads
how: "Do my Meta sales campaigns get purchase events, and is anything off?"
Punchy Mango looks for tracking problems when it reads your ad account, along with rejected ads, dead links and wasted money. You talk to it in ChatGPT, Claude or Cursor (now Grok Build).
It sees what the ad platform sees. So it can notice that purchases stopped or never came. It can't click through your checkout, and it won't fix the code on your website.
+ Finds out if a problem costs you ad money
+ Covers nine other platforms' tags in the same chat
- Not a replacement for the shopping trip
- You have to ask, it doesn't keep watch
overall: Overall, a sensible monthly question, after you've done the trip once.
:::

::: tool metamcp
best: Asking Meta's connection about the numbers
how: "How many purchases came in per day over the last 14 days?"
Meta's own server for AI apps can read your data and look at your tracking. Fourteen numbers in a row show you a jump faster than a chart does.
Some accounts have it, some are still waiting.
+ Data straight from Meta
+ Good for "when did it start?"
- Rolling out slowly
- Won't tell you which plugin did it
overall: Overall, try it if it's already in your account.
:::

## For the repair

::: tool shopify
best: Getting rid of double tracking
how: Meta's app on, old code out of the theme
On Shopify, the cleanest setup is the official Meta app and nothing else. It covers the checkout, and it can send from browser and server with matching IDs.
Afterwards, search the theme for old pixel code. Make a copy of the theme first, please.
+ No code to paste
+ Your order list is the truth to compare with
- Doesn't warn you if old code is still there
- Each extra tracking app makes it messier
overall: Overall, one app is better than three.
:::

::: tool elevar
best: Shops that want to see each delivery
how: The free plan first, with Meta and Google as the two places
Elevar takes over the sending and shows you what arrived and what got refused. So the question "did order 1048 reach Meta?" has an answer.
A hundred orders a month are free. After that it gets serious, with $225 for the next real plan.
+ An answer for each order
+ Sends to many platforms
- Expensive for a middle-sized shop
- Best at home on Shopify
overall: Overall, for shops where one lost sale in five would hurt.
:::

::: tool wetracked
best: Meta seeing far fewer sales than you pack
how: Comparing 14 days with it and 14 days before
This one's for the opposite problem. You packed 40 and Meta knows about 25. wetracked.io follows the orders itself and passes them on.
From $49 a month, and you get two weeks to find out if it changes anything.
+ Fills in what browsers lose
+ Works for Google and TikTok too
- Wrong medicine for double counting
- Another app with access to your orders
overall: Overall, only if you've counted and there's a real gap.
:::

## For keeping an eye on it

::: tool trackingplan
best: Hearing about it on the day it breaks
how: Watching the purchase event and its value
You won't go shopping every day. Trackingplan watches what real visitors trigger, learns what's normal, and writes to you when the purchase event goes missing or loses its amount.
At €89 a month, it has to protect more than $70 a day in ads.
+ Works with real visits
+ Notices strange values, too
- Big step to the next plan
- Alerts need a week to calm down
overall: Overall, sensible from a few thousand a month in ad spend.
:::

::: tool observepoint
best: Large sites with hundreds of pages
how: One scan that lists every page without a pixel
It goes through a whole site and notes the tags on each page. That's stop 1 of our trip, for 800 pages.
Prices are on request, which tells you who it's for.
+ Finds the page that everybody forgot
+ Looks at cookie consent as well
- Much too big for a small shop
- You have to talk to sales
overall: Overall, for companies with a "digital team".
:::

::: tool redtrack
best: Counting sales yourself, across channels
how: Its count in one column, Meta's in the next
If you don't trust anybody's count anymore, keep your own. RedTrack records clicks and sales on its own servers and can tell Meta about them.
$169 a month, or $141 if you pay for the year.
+ One count for all channels
+ Two weeks to try it
- A project, not an extension
- Adds one more number to argue about
overall: Overall, for people who advertise in many places and want one truth.
:::

## So, does it work?

If you heard five messages at five stops, each once, with the right amount: yes. Close the laptop.

- **You've got a small shop:** the **Data Advisor** and **Events Manager**. That's $0.
- **There are two purchases:** find the second source. No tool needed, only patience.
- **Purchases are missing:** the official app first, then **Elevar** or **wetracked.io**.
- **You keep forgetting to check:** **Trackingplan**, or a monthly question to **Punchy Mango**.
- **You've got ads on other platforms, too:** **Omnibug**, and [the longer list of tracking checkers](/blog/best-conversion-tracking-checkers-for-ads).

After the fix, your reports will look worse. Mossy & Sons went from 31 sales to 17 overnight, and the owner said she'd liked the old number better. Sure. But the ads were now learning from real customers, and she could finally see which one brought them.

I think pixels in the browser will matter less each year, and the messages from the server more. The shopping trip will stay the same. Someone has to walk in, buy something, and see what gets said about them.

Enjoy your moss.
