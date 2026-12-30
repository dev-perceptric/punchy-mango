---
title: How to lower your ACoS on Amazon Ads
keyword: lower acos amazon ads
kind: How to
live: 2027-03-08T23:59:00Z
desc: Lower your ACoS on Amazon Ads by finding your break-even number, sorting your search terms and fixing bids. With the math, prompts and 13 tools.
---
Quick quiz. One seller has an ACoS of 22%. Another one has 48%. Who's doing better?

You can't know. If the first one sells phone cables with 15% left after costs, he loses money on every ad sale and calls it a good month. If the second one sells something she makes herself for next to nothing, she might be doing great.

That's what annoys me about most advice on this number. It says "get below 30%" as if Amazon handed out a prize for it. ACoS is just ad spend divided by ad sales. You can get it to 5% tomorrow by turning off nearly everything, and you'll have a beautiful percentage and no customers.

So lowering it is easy. Lowering it without selling less is the actual job, and it comes down to something quite unexciting: some of the words you're paying for are carrying the others on their back. We need to find out who's who.

Here's what we'll do. Work out the number where you stop losing money, sort your search words into four groups, give each group its own treatment, and check that your product isn't the problem. I've got prompts for the table work and 13 tools at the end.

Calculator out. It's only division, I promise.

## A drawer full of lids

**Lidwell** is a made-up company that sells stretchy silicone lids for bowls. A set costs $24 on Amazon. The numbers are mine too.

Last month they spent $1,440 on Sponsored Products and got $3,000 in sales from it. That's 125 sets, and an ACoS of 48%.

They'd like it lower. Everybody would. But lower than what?

## Step 1: Find the number where you break even

Take your price and subtract everything except the ads.

- Price: $24.00
- Making and shipping the set: $5.20
- What Amazon keeps: $8.80
- Left over: $10.00

$10 out of $24 is 41.7%. That's the break-even ACoS. Amazon's [own guide](https://advertising.amazon.com/library/guides/acos-advertising-cost-of-sales) puts it the same way: stay below your profit margin, or you're spending more on ads than you earn.

So at 48%, Lidwell pays about $1.50 for the pleasure of selling a set. (48% of $24 is $11.52.)

Then pick a target. Theirs is 30%, which leaves roughly $2.80 per set. Yours might be higher for a product that's brand new. Amazon says itself that new campaigns tend to have a high ACoS simply because they're new.

One more number, and people forget it all the time: divide your ad spend by all your sales, not only the ones from ads. Lidwell sold $9,600 in total, so ads cost them 15% of everything. If your ACoS falls and this number rises, you've cut something that was helping you.

## Step 2: Get the list of what people really typed

You need the **search term report**. It shows the words shoppers used when they clicked your ad, and that's different from the keywords you chose. You'll find it under the reports for Sponsored Products.

Take at least 30 days, and leave out the last few. Some sales come in later than the click.

It's a long, ugly file. Here's Lidwell's, squeezed into five lines:

- **Silicone lids, stretch lids, bowl lids:** $520 spent, 78 sets sold. ACoS 28%.
- **Food covers, bowl covers:** $310 spent, 28 sets. ACoS 46%.
- **Pot lids, glass lids, pan lids:** $240 spent, 3 sets. ACoS 333%.
- **Their own name:** $70 spent, 16 sets. ACoS 18%.
- **About 150 odd searches:** $300 spent, nothing sold.

See how useless "48%" was? Nobody in this list has 48%. It's an average of a good friend, a so-so one and a disaster.

::: prompt Sort my search terms into groups
Here's my Amazon search term report for [dates], as a file. My price is [$24], and [$10] is left before ads. My target ACoS is [30%].

1. Group the searches by what the shopper wanted, not by the exact words. Max. 8 groups.
2. For each group: clicks, spend, orders, sales, ACoS, and share of clicks that became an order.
3. Mark groups that want a different product than mine.
4. List all single searches with 20 or more clicks and no order.
5. Put searches with fewer than 20 clicks in one group called "too early to say".

Add up all groups and compare with the total in the file. If it doesn't match, tell me.
:::

Don't skip the last line. AI apps are good at grouping and occasionally creative at adding up.

## Step 3: Four groups, four treatments

**Wrong product: block it.** People who type "glass pot lid" want a glass pot lid. No bid fixes that. Go to the campaign, open the **Negative keywords** tab and add "pot", "pan" and "glass". Amazon recommends waiting until a word has at least 20 clicks before you judge it, and then leaving your negative words alone for two weeks or more before you change the plan again. These had plenty.

Without that group, the same month would've been $1,200 for $2,928. That's 41%, so right around break-even. No clever bidding needed, just fewer pots.

**Right product, too expensive: lower the bid.** "Food covers" sells, but it costs too much. We'll do the math in a second.

**Right product, good price: give it a home.** Take the best searches out of the automatic campaign and put them into a manual one as **exact match**. Now you can set a bid for each and they don't have to share a budget with nonsense. And add them as negatives in the automatic campaign, or both will chase the same shopper.

**Too early to say: leave it.** 150 searches with two clicks each aren't 150 failures. It's a pile of maybes. Your automatic campaign is there to try things. If $300 is too much for that, lower its bid or its budget. Just don't block words after two clicks.

## Step 4: What may a click cost?

This is my favorite bit of the whole post, because it replaces a lot of guessing:

**orders per click × price × target ACoS = what a click may cost**

For "silicone lids": 12% of clicks buy. 12% × $24 × 30% is 86 cents.

For "food covers": 7.2% buy. That's 52 cents.

Lidwell pays 80 cents for both. So one bid is too high, and the other one could even go up a little. That's why "lower all bids by 20%" is such a bad idea. You'd pull the plug on the word that feeds you.

Don't jump all the way in one go, though. Go from 80 to 68 cents, wait a week or two, and look again. A lower bid can also mean a lower spot on the page, and then the numbers change.

::: prompt Work out my new bids
Use the groups from before. For each search with 20+ clicks and at least 3 orders:

- orders per click
- highest click price at my target ACoS of [30%]
- highest click price at break-even [41.7%]
- what I pay now

Suggest a new bid, but never move more than [15%] in one step. Sort by how much money each change is about.
Show the calculation for the first three so I can check it.
Don't change anything. I'll go through the list and say yes to each one.
:::

## Step 5: Check the two switches behind the bid

Your bid isn't always your bid. Amazon has a **bidding strategy** in the campaign settings:

- **Dynamic bids, up and down:** Amazon may raise your bid by up to 100% when a sale looks likely. So 80 cents can become $1.60.
- **Dynamic bids, down only:** it can only go lower. Amazon suggests this one if you care about the return.

And there's the **placement adjustment**. You can add up to 900% for certain spots, like the top of the search page. Someone set that to 100% two years ago for a launch, and now it's quietly doubling things. Look in the placement report to see if those spots sell better, and if they don't, take it out.

If you combine both, a small bid can become a big one. Worth five minutes.

## Step 6: Is it even the ads?

ACoS has two ends. You can pay less for a click, or more of the clicks can buy.

If 7% of Lidwell's visitors buy today and 9% would after new photos, the ACoS drops by itself, with the same bids. So look at your product page like a stranger. Does the first photo show the size? Is it clear that six lids come in a set? Is there a review on top that says "smells like tires"?

Also check that you're in stock and that you've got the Featured Offer, the box with the buy button. Amazon says that ads don't show without it. When it comes and goes, your results get jumpy and it's not your bid's fault.

## The order, week by week

1. **Week one:** break-even number, report, block the wrong product.
2. **Week two:** new bids for the five searches with the most money in them. Nothing else.
3. **Week three:** exact campaign for the winners.
4. **Week four:** photos and page. Then pull the report again, same groups, and compare.

It's tempting to do it all on Sunday. But then the number moves and you don't know why, and next month you're guessing again.

## 13 tools that take a piece of this off your hands

The first few steps work with a spreadsheet and Amazon's own screens. Get a tool when the repeating starts to hurt. I've read through their sites and price pages for this list. I don't have a lid business to run them on.

::: names
:::

## Know your numbers

::: tool amazonads
best: The report, the negatives and both switches
how: Search term report on the first Monday, everything else from there
All six steps can be done in here, with no extra bill. Amazon has started to call the place Amazon Ads Agent, since it's merging the ads console with its other buying tool, so the name on your screen may differ from older guides.
You can also have the report sent to you on a schedule. That's a small thing that makes the monthly round a lot more likely.
+ The real data, before anybody rounds it
+ Bids, negatives and placements in one place
- Suggests higher budgets with a straight face
- Doesn't know what your product costs you
overall: Overall, learn the search term report before you pay anyone to read it for you.
:::

::: tool sellerboard
best: A break-even number that isn't a guess
how: Putting in the product cost once and reading the profit per set
Step 1 goes wrong when people forget returns and storage. sellerboard takes those out for you and shows what's left of each product, with the ads already included.
If you sell five products with five margins, you need five break-evens. That's where this pays for itself.
+ Counts the fees that you'd forget
+ A whole month for free
- You need to keep your product costs up to date
- Its ad features are basic
overall: Overall, the cheapest way to stop fooling yourself.
:::

::: tool helium10
best: Finding the words that you're not buying yet
how: Looking up three similar products and comparing their words with mine
Cutting gets you to a point, and then you need better words. Helium 10 shows which searches a competing product turns up for. "Reusable food cover" may have been sitting there all along.
The research is in the Platinum plan at $129. Asking it from an AI app needs Diamond, at $359.
+ Real shopping searches
+ Helps the listing at the same time
- Expensive if you only need it twice a year
- You can lose a whole evening in it
overall: Overall, good for one focused month.
:::

## Ask and fix in a chat

::: tool marketplaceadpros
best: One deep clean with an AI that knows Amazon
how: A week for $10, and the four groups from step 3 as homework
Marketplace Ad Pros connects your Amazon data to Claude or ChatGPT, and it only does marketplaces. It can't change anything until you allow it, and after that it still asks.
So you could pay for a single week, sort the whole account and leave. I find that refreshing.
+ $10 for a week
+ Starts without permission to touch things
- Its other product, the automatic one, is from $179, so mind which page you're on
- You need to bring the questions
overall: Overall, my pick for a one-time cleanup.
:::

::: tool mango
best: Amazon next to your other ads, with a yes before each change
how: "Which campaigns are above 42% ACoS in the last 60 days? Suggest what to do, one by one"
Punchy Mango looks at your Amazon campaigns from ChatGPT, Claude or Cursor (now Grok Build), up to 90 days back. It can show where money goes without sales, and set up a new Sponsored Products campaign for your winning words. That's created paused, with one bid.
But the middle of this post is exactly what it can't do. No search term report and no negative keywords. So you'd do steps 2 and 3 in Amazon and come back.
+ Handy if you also run Google or Meta
+ You confirm every change yourself
- Can't see what shoppers typed
- Can't block a word
overall: Overall, a decent second pair of eyes, and the wrong tool if Amazon is all you do.
:::

::: tool wiseppc
best: Small sellers who want profit and ads on one page
how: Sorting products by what's left, then opening only the red ones
WisePPC reads Seller Central together with your ads. It adds negatives and builds campaigns too, and waits for your approval.
At Lidwell's size it'd be $45 plus about $14, since it takes 1% of the ad spend.
+ Approvals before changes
+ 30 days free, no card
- That 1% grows with you
- One more screen to visit
overall: Overall, a fair price for people with a handful of products.
:::

## Let something do the bids

::: tool scaleinsights
best: Turning the step 4 formula into a rule
how: Writing the bid math once, for the two products that matter
If you liked the formula, this one's for you. You write the rules yourself, with a ceiling, and you can see how it arrived at each bid.
It charges by product and not by spend. Five automated products are $78 a month.
+ No mystery about why a bid changed
+ Doesn't get more expensive when you advertise more
- You're the brain, so bring one
- Rules need a look every few weeks
overall: Overall, ideal for people who like spreadsheets a bit too much.
:::

::: tool m19
best: Hands off, with one target
how: Giving it 30% and checking after a month
m19's Autopilot looks for keywords, moves bids and builds campaigns for Sponsored Products. You give it a goal and let go. It costs €49 a month and is made for people who spend less than €5,000.
Don't use it before step 1. An autopilot with the wrong target flies very precisely to the wrong airport.
+ Little work after the setup
+ 30 days to look at it
- The next plan is €400 plus 3%
- Sponsored Products only at that price
overall: Overall, the simplest automatic one for a small shop.
:::

::: tool adbadger
best: Accounts full of clicks that never buy
how: Reading its reasons for two weeks before trusting it
Ad Badger's whole personality is about waste. It blocks searches that only cost, moves good ones to their own campaign and changes bids each day. So that's steps 2 to 4, repeated until you retire.
It starts at $275 a month, and that covers up to $5,000 in ad spend.
+ Says why it did something
+ A fixed price for your spending level
- Too much for $1,440 a month
- The trial needs a card
overall: Overall, worth it when the waste is bigger than the bill.
:::

::: tool sellerapp
best: Suggestions with a reason and a button
how: Going through the free overview and stealing the good ideas
SellerApp lists problems in plain language, with what they've cost, and you accept or refuse. You can start on the free plan to see what it thinks of your account.
The automatic part is in the Smart plan. That's $149 for the first three months, then $250.
+ Easy to understand
+ Free entry
- The middle plan leaves out the automation
- Watch the date when the price goes up
overall: Overall, a gentle teacher.
:::

::: tool atom11
best: Sellers who run out of stock or lose the buy button
how: Letting it stop ads for any product with less than a week of stock
Step 6 is the one nobody automates. Atom11 does. It looks at stock, price and the Buy Box, and turns ads down when a click can't become your sale.
It starts at $499 a month, for up to $50,000 in ad spend.
+ Knows about more than bids
+ Shows before and after for its changes
- Priced for bigger sellers
- Hourly data needs the plan from $1,199
overall: Overall, great for busy catalogs, silly for one set of lids.
:::

## Make more of the clicks buy

::: tool pickfu
best: Choosing the first photo
how: Two photos, 50 people, one question: "which would you click?"
You can argue for weeks about the lid photo. Or you ask 50 people for around $50 and read what they write. If ten of them ask "how big is it?", you know what's missing.
A better photo lowers the ACoS of every word at once. A bid only does one.
+ Honest sentences from strangers
+ No subscription needed
- Saying "I like B" isn't the same as buying
- More specific audiences cost more
overall: Overall, small money, and it can beat a month of bid work.
:::

::: tool zonguru
best: A listing that says too little
how: Checking the free score, then paying for one rewrite
If people come from the right search and still leave, read your own page. ZonGuru's Helix scores a listing and writes a new version. One rebuild is $49 without a plan.
Keep your own voice in there. Nobody's ever fallen for "premium kitchen solution".
+ You can check the score first, for free
+ Pay once, for one product
- Works for four countries so far
- A score isn't a sale
overall: Overall, a sensible fix if your page was written in a hurry.
:::

## Where I'd start

With paper. Price, costs, what's left. Then the search term report, and one hour of being honest about the pots and pans.

- **You don't know your margin:** **sellerboard**, today.
- **You want one big cleanup:** **Marketplace Ad Pros** for a week.
- **You'd like to write the rules:** **Scale Insights**.
- **You'd like to never see a bid again:** **m19** while you're small, **Ad Badger** later.
- **You advertise in more places than Amazon:** **Punchy Mango** for the overview, Amazon itself for the words.
- **Your clicks are cheap and nobody buys:** **PickFu**.

If you'd rather use Amazon's data from your AI app, I've compared [the Amazon Ads MCP servers](/blog/best-amazon-ads-mcp-servers) in another post.

I think bidding will be fully automatic on Amazon before long. The machine's just better at doing sums at 3 in the morning. But it'll need two things from you: the number you can live with, and a product page that keeps its promise. Nobody can look those up.

And please don't frame the percentage. Frame the ten dollars.
