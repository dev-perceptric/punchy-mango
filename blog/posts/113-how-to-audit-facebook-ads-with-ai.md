---
title: How to audit Facebook Ads with AI
keyword: audit facebook ads with ai
kind: How to
live: 2027-02-01T12:46:00Z
desc: A one-hour Facebook ads audit with AI. Check the pixel, the structure, the tired ads and the page, copy the prompts, and pick from 12 tools.
---
Meta says you sold 212 pairs of socks last month. Your shop says 131.

Somebody's wrong, and it isn't the shop.

I'd say half of all "our Facebook ads stopped working" stories start there. The ads are okay, or they were never okay, and nobody can tell because the counting is off. Then an AI looks at the same wrong numbers and gives you very confident advice about them.

So this audit begins with one annoying sum, and after that it's actually kind of fun. I've planned it for an hour, with a timer. You'll check the counting, the structure, the ads, the page, and the settings that Meta switched on for you. There's a prompt for each, and at the end one list of fixes that you say yes or no to. After that come 12 tools that can help.

An hour. Then you're allowed to go outside.

## A shop with very warm feet

Tarn & Toe is an online shop for wool hiking socks. (I invented it, don't look for it.) $26 a pair, most people buy three. They spend $4,000 a month on Facebook and Instagram, with nine ad sets and 31 ads. The owner makes changes when she's worried, and she's worried most days.

Keep that last sentence in mind. It'll come back.

## Minutes 0 to 15: Do the sales exist?

Open your shop and Ads Manager next to each other. Same dates, same time zone. Compare the number of orders.

They'll never match exactly. Meta counts people who saw or clicked an ad and bought later, and you can choose the window for that in the ad set. A shop just counts orders. So a gap is normal. But if Meta says it sold *more than you sold in total*, something's broken.

The usual reason is counting double. A lot of shops send each purchase twice, once from the browser with the pixel and once from the server with the Conversions API. That's fine, and Meta even likes it. But both have to carry the same event name and the same event ID, so Meta can see that it's one sale. If the ID is missing on one side, every pair of socks gets sold twice.

Here's how you look:

1. **Open Events Manager** and choose your data source.
2. **Go to Test events,** enter your website's address and open it from there.
3. **Buy something.** Really, all the way to the thank-you page. (You can refund yourself.)
4. **Watch the purchase come in.** You should see the browser and the server version, with one of them marked as deduplicated.

::: prompt Check if my sales are real
Only read, change nothing.

For the last 30 days, give me per campaign: spend, purchases according to Meta, and purchase value.
My shop says: [number] orders and [amount] in total, from all channels.

1. Is it possible that Meta's number is right? Show me the math.
2. Which attribution setting does each ad set use? Are they all the same?
3. Are we optimizing for Purchase everywhere, or is there an ad set going after something else, like Add to cart?
4. What would you check in Events Manager, step by step?

If you can't see something, say it. Don't fill the gap with a guess.
:::

If this part fails, stop the audit. I mean it. Fix the counting, wait two weeks and come back. Everything below would be fortune telling.

## Minutes 15 to 25: Too many boxes

Now step back and look at the shape of the account.

An ad set needs around 50 results in the week after its last big edit to get through the learning phase, says Meta. Tarn & Toe has nine ad sets and about 30 sales a week. That's three or four each. None of them will ever finish school.

You'll see it in the Delivery column, as "Learning" or "Learning limited". Meta's own advice is to combine ad sets that are similar and to not run too many ads at once.

Then there's the worried owner. A new picture, a new ad in the ad set, a changed audience, or a pause of seven days or longer: all of that can restart the learning. There's a column called "Last significant edit". Switch it on. If it says "2 days ago" on every row, you've found something, and it isn't the algorithm.

::: prompt Look at the shape, not the numbers
Here's my account: [connected, or paste an export].

1. How many ad sets got 50 or more results in the last 7 days? List the others with their number.
2. Which ad sets are so similar that they could be one?
3. When was each one edited last, and what changed?
4. Draw me a simpler version: how many campaigns, how many ad sets, how many ads in each.

Don't build it. I want to think about it first.
:::

## Minutes 25 to 40: Which ads are tired?

Sort your ads by spend. In most accounts, a few ads take nearly all the money, and the rest are decoration.

Look at the big ones and check three things.

**Are they worn out?** Meta tells you now. "Creative limited" means an ad costs more per result than your ads used to, but not double. "Creative fatigue" means it's at double or worse. It shows up in ad sets with one ad in them, so if you don't see it, that doesn't prove a thing.

**Where's the weak spot?** For ads with enough views, there are three rankings: quality, engagement and conversion. They compare you with ads that went for the same people. Good engagement and a bad conversion ranking usually means that people like the ad and then the page lets them down. Meta says to use these for finding out what's wrong, and not as a score to chase.

**Are they all the same ad?** Be honest here. Thirty-one ads, and 24 of them are a sock on a white background with a different color sock.

::: prompt Sort the ads into four piles
Take all ads that spent more than $50 in the last 60 days.

Put each one in a pile:
A: spends a lot, sells well
B: spends a lot, sells badly
C: spends little, looks promising
D: never had a chance

Then describe what the A ads have in common that you can really see: first line, picture, person or no person, price shown or not.
Which idea haven't we tried at all? Give me three, in one sentence each.
Don't tell me to turn off an ad with fewer than [number] clicks.
:::

## The mistake that AI makes in every Facebook audit

It'll look at your results by placement and say: "Instagram Stories costs $19 per sale and Feed costs $14. Turn off Stories."

Sounds smart. Often it's wrong.

Meta spreads your budget to get the most sales in total. The $14 is an average. The *next* sale in Feed might have cost $25, and that's why some of the money went to Stories. If you turn off Stories, that money goes to Feed and buys the expensive sales. It's called the breakdown effect, and Meta has a help page about it.

So put this into your prompt, word for word if you like: "Don't suggest turning off a placement, age group or gender because its average cost is higher."

## Minutes 40 to 50: The stuff that got switched on

Open one of your busy ads and look at what Meta is allowed to do with it. Advantage+ creative can touch up pictures, add backgrounds, change the text for different people and so on. Some of it can be on by default, and you're able to turn each one off.

I'm not against all of it. But you should know. If your brand is a very specific green and Meta has been brightening your pictures since autumn, you'll want to hear that from me and not from a customer.

Some of these use generative AI, and then Meta may put an "AI info" label on the ad.

Also have a look at:

- **Rejected ads** that nobody noticed.
- **Links** that go to a sold-out product.
- **Automated rules** that somebody made two summers ago. They're still running.
- **People with access** to the ad account.

## Minutes 50 to 60: Write the list, then sleep on it

You've probably got a page full of notes. Let the AI turn them into something you can act on.

::: prompt One page, five fixes
From everything above, choose the five fixes that matter most. Order them so that I do the counting first, then structure, then ads.

For each fix: what we change, from what to what, what it might improve, and how long I have to wait before I judge it.
Mark the ones that restart the learning phase, and put those together so it only happens once.
Then write down what we will NOT touch, and why.

Prepare the changes, but wait for my yes on each one.
:::

::: chat Sample chat with made-up numbers
You: Why do you want to merge five ad sets in one go? That's scary.
Claude: They'd all restart their learning anyway. Doing it once means one bumpy week and not five. Together they had 24 purchases last week, and none of them had more than 7.
You: And what are we leaving alone?
Claude: The "blister" video. It's in pile A, it was last edited in October, and it brings in 40% of the purchases. Please don't touch it, not even the headline.
:::

"Please don't touch it" might be the best thing that comes out of the whole hour. The owner of Tarn & Toe should print that and stick it on her screen.

## 12 tools that can do a part of this

You could do all of the above with Ads Manager and a free AI chat. But some tools are clearly better at certain minutes, so that's how I'll sort them. I'm relying on their sites and help pages here, and I didn't run the same account through each one.

::: names
:::

## For the counting

::: tool metaads
best: Finding out if your sales are counted twice
how: Buying a pair of socks from myself with Test events open
This is Meta's own place for it, so no other tool will ever be closer to the truth. Events Manager shows each event as it arrives, which source it came from and if two got merged.
Ads Manager also has the delivery status, the rankings and the last-edit column that you'll need in the middle of the hour.
+ Free, and complete
+ The test shows results right away
- Half of the useful columns are hidden until you add them
- It explains things like a manual
overall: Overall, you can't do this audit without it. Luckily you already have it.
:::

::: tool redtrack
best: Shops that no longer trust any platform's numbers
how: Two weeks next to Meta, without changing a thing
RedTrack does its own counting, on its own servers, and sends the real sales back to Meta. Then there's one list of orders that everybody has to agree with.
It can also stop ads by itself when they spend without selling, based on those numbers.
It's $169 a month, or $141 if you pay yearly, and there's work in setting it up. For $4,000 in ad spend I'd fix the pixel first.
+ One source of truth for every channel
+ 14 days free, without a card
- Too much if your problem is one missing ID
- A real project to install
overall: Overall, buy it if you're on four platforms and they all claim the same sale.
:::

::: tool ryze
best: Agencies with a pile of accounts to check
how: Asking for doubled purchases across all clients on one morning
Ryze AI looks for purchases that are counted twice, tired ads and money spent at bad times, and it puts a dollar amount on what it finds. $89 a month covers as many ad accounts as you have.
That dollar amount is great for a client meeting. Do ask how it got there, though.
+ No limit on accounts
+ Reads Google, TikTok and LinkedIn as well
- For one shop, $89 is steep
- Heavy months can eat your credits
overall: Overall, good value from the third client on.
:::

## For the questions

::: tool mango
best: A quick health check with a yes or no after each fix
how: Rejected ads and broken links first, because those take two minutes
Punchy Mango does the "is something broken?" part well. It checks up to 90 days for ads that got rejected, links that go nowhere, tracking problems and money that isn't doing anything. The fixes are prepared and wait for you.
If pile C is empty, it can make a new picture or video too, and add it to a campaign. New campaigns are always paused.
It doesn't have a dashboard or A/B tests, and it can't work with catalogs. If most of your spending is in catalog ads, look at Madgicx.
+ Nothing changes behind your back
+ Can make the replacement ad as well
+ The free plan is enough for a monthly check
- No catalog campaigns
- 15 tasks a month run out if you ask a lot
- No charts to show your boss
overall: Overall, right for an owner who does the audit herself and wants the fixes in the same chat.
:::

::: tool metaanalyzer
best: Getting an AI that knows about the breakdown effect
how: Giving it an export and arguing about Stories
This free project on GitHub teaches Claude Code how Meta's system works, using guides written from Meta's own documentation. So it won't tell you to kill Stories because of an average.
You can hand it screenshots or a CSV file. For live numbers you'll need a developer app and a token, and most sock shops will stop reading right here.
+ Free and open
+ Its guides are good reading, even without the tool
- Only for Claude Code
- Looks at ads, doesn't change them
overall: Overall, the smartest free advice here, if you're okay with a terminal.
:::

::: tool pipeboard
best: Letting an AI read the whole account with its hands tied
how: The read-only address for the audit, and the normal one a week later
If you put `?read_only=true` at the end of Pipeboard's address, all the commands that change things are gone. For an audit that's lovely. You can hand it to an intern.
It gives your AI very deep access to Meta. It doesn't have opinions of its own, so the quality of the audit depends on your prompts. (You've got some now.)
+ A true look-but-don't-touch mode
+ Two accounts on the free plan
- 30 runs a week go fast in an audit
- Won't tell you what's important
overall: Overall, for people who like to ask their own questions.
:::

::: tool metamcp
best: The deepest look inside Meta, if your account has it
how: Asking about the health of my tracking before anything else
Meta has its own MCP server. It lets Claude or ChatGPT see campaigns, audiences and catalogs, and also the health of your tracking and the activity log. That means "who changed this on the 4th?" has an answer.
You decide in your Meta account what AI may do, so you can keep it on reading.
Not everyone has access yet, and the setup pages were clearly written by engineers for engineers.
+ Sees things other tools can't
+ Limits are set on Meta's side
- Still rolling out
- Facebook and Instagram only
overall: Overall, check if you've got it. If you do, use it for this.
:::

## For the ads

::: tool motion
best: Understanding what your good ads have in common
how: Grouping by the first three seconds
The four piles are something that Motion does with real pictures. It tags your ads and shows them side by side with their results, so you see that "feet in a stream" beats "sock on white" without reading a single table.
You need enough ads for that to mean something. With 31 it starts to get interesting, and with 8 you can use your eyes.
Its homepage offers a trial without a card now, but the main plan still has no price on it.
+ Reports that you understand in five seconds
+ Unlimited people on the paid plans
- You need to ask for the price
- Doesn't fix anything
overall: Overall, the best one for the middle of the hour.
:::

::: tool madgicx
best: A Meta shop that wants the audit to never stop
how: Looking at its tired ads list every Monday
Madgicx only runs Meta ads and it shows. It finds audiences that are used up, ads that got old and placements that waste money, and it can put new ads into ad sets that are already live.
Shopify numbers are in there too, so the 212-against-131 problem is easier to spot.
From $45 a month, and more as you spend more.
+ Knows Meta really well
+ Shop data next to the ad data
- The price goes up as you grow
- Not much help if the trouble started on Google
overall: Overall, what I'd look at for a shop like Tarn & Toe once this audit is done.
:::

## For what comes after

::: tool gomarble
best: Getting told why, every morning
how: A month of read-only, then deciding if the agents get to act
GoMarble's agents watch the account, notice when something moves and write down the reason. On the $139 plan it only reads. The $399 plan can make the changes, after you approve them or by itself where you allow it.
It's a lot of explaining, and that's a compliment.
+ Clear reasons
+ Looks after several accounts together
- You pay a lot before it can fix something
- More than one shop needs
overall: Overall, made for teams who get asked "what happened?" for a living.
:::

::: tool adamigo
best: A small dose of audit every day
how: Saying yes or no to its suggestions over breakfast
Every day, AdAmigo.ai goes over your Meta and Google ads and brings you ideas, including what it thinks will happen if you say yes. The $99 plan has two suggestions a day.
For the owner who's worried most days, I think two is a great number. It gives her something to do that isn't editing the blister video.
+ Reason and expected result with each one
+ Can make new ads too
- Priced per brand
- Acting on its own is on the $349 plan
overall: Overall, good for calm, steady upkeep.
:::

::: tool metarules
best: Making sure you don't need this audit again so soon
how: One rule that messages me when an ad spends $60 without a sale
Meta's automated rules are free and sit in Ads Manager. A rule can switch an ad off, or just tell you about it. I'd start with telling.
Write down which ones you make and put a date in the name. Remember those two-summers-ago rules?
+ Free, nothing to install
+ Works while you sleep
- Each rule is fairly simple
- Easy to forget that it's there
overall: Overall, the cheapest insurance on this page.
:::

## My pick for each kind of account

- **Meta and your shop don't agree:** **Meta's Events Manager** today, **RedTrack** only if you're on many platforms.
- **You've got 30 ads and no idea why three of them work:** **Motion**.
- **You want problems found and fixed in a chat:** **Punchy Mango**, or **Meta's own server** if you're lucky enough to have it.
- **You're all in on Meta and sell from a shop:** **Madgicx**.
- **You want to pay nothing:** Ads Manager, **automated rules**, and an export for **Meta Ads Analyzer**.

If your ads run on Instagram as much as on Facebook, have a look at [how to run Meta ads with Claude](/blog/how-to-run-meta-ads-with-claude) next. It's more about the daily work than the big check-up.

Meta will do more and more of this by itself. It already tells you when an ad is tired, and a few years ago you had to feel that in your bones. What it won't tell you is that you sold 131 pairs and not 212.

That part stays with you. Go buy your own socks.
