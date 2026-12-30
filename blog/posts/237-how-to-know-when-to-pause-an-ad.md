---
title: How to know when to pause an ad
keyword: when to pause an ad
kind: How to
live: 2027-03-14T21:41:00Z
desc: When to pause an ad and when to leave it alone. A fair-chance rule with simple math, what pausing does on Meta, Google and TikTok, and 12 tools.
---
Flip a coin three times. If it's tails every time, do you throw the coin away?

No, because you know how coins work. Three tails in a row happens about once in eight tries. It's not a bad coin, it's a Tuesday.

With ads, we do exactly that. An ad spends $18, sells nothing, and we pause it with a little sigh of relief. Then we do it to the next one. By the end of the month there's a cemetery of 40 ads, and probably two of them were really good, and nobody will ever know which two.

The opposite also exists. An ad has cost $300, it's brought one sale, and it's still running because the picture took so long to make.

I'd like to have a rule for this that works on a bad day, when I'm tired and annoyed. So this post builds one. We'll work out how much an ad has to spend before you're allowed to judge it, with real probability and no gut feeling. Then we check three things that aren't the ad's fault. Then we'll look at what the pause button does on each platform, because it isn't as harmless as it looks. There's a prompt that turns it all into a weekly list, and 12 tools.

Bring a coin.

## Five ads for a cat hammock

**Low Hang** sells a small hammock that hangs under a chair. For cats. $34. It's invented, and my apologies to all the cats who would've liked one.

The hammock leaves $19 after making and shipping it. So a sale can cost up to $19 before Low Hang loses money. The owner wants to pay $15.

| Ad | Spent | Sales | Cost per sale |
|---|---|---|---|
| Cat falls out | $96 | 8 | $12 |
| Slow stretch | $88 | 5 | $17.60 |
| Two cats, one hammock | $51 | 1 | $51 |
| Plain photo | $48 | 0 | none |
| Owner talks | $16 | 0 | none |

Which ones would you pause? Decide now, and we'll see if you still agree in five minutes.

## The fair-chance number

Here's the thing with zero sales. An ad that would bring one sale per $15 on average doesn't bring one exactly every $15. Sometimes there are two at once, sometimes there's nothing for a while.

You can calculate how often a perfectly good ad has a run of nothing:

- After spending **1x** your target ($15): a good ad still has zero sales about **37%** of the time.
- After **2x** ($30): about **14%**.
- After **3x** ($45): about **5%**.
- After **4x** ($60): about **2%**.

(That's the standard formula for rare, random events. If you like that sort of thing, look up "Poisson". No ad platform needed.)

So if you pause at 1x, you throw out more than a third of your good ads. At 3x, it's one in twenty. I can live with one in twenty.

**My rule: with zero sales, an ad gets three times the target cost.** At $15, that's $45.

Look at the table again. "Owner talks" has spent $16. That's nothing, let it talk. "Plain photo" is at $48 with zero. That one had its chance.

If you sell something for $900 and your target is $200, three times that is $600 per ad. That hurts, I know. Then don't judge by sales. Judge by a step before it, such as "started the checkout", or run fewer ads at once.

## And if there are some sales?

One sale is a weak signal, too. "Two cats" has one sale for $51. That's bad, and it might become less bad with the next sale. So for ads that have sold something, I use a second rule:

- **Under your target:** leave it.
- **Between target and break-even** (here $15 to $19): leave it, look again next week.
- **Above break-even, with at least three times the target spent:** pause.

"Slow stretch" costs $17.60 per sale. It's above the wish and below the limit. It makes $1.40 per hammock. It stays, on a chair by the door.

"Two cats" costs $51 per sale after 3.4 times the target. Pause. I'm sorry. I liked that one as well.

::: prompt Work out my fair-chance number
My product costs [price]. After making, packing, shipping and fees, [amount] is left.
I'd like to pay [target] for a sale.

Here are my ads from the last 14 days: [paste: name, start date, spent, sales, cost per sale].

1. Write down my break-even cost per sale and three times my target.
2. Put each ad into one group: "too early to say", "keep", "watch", "pause".
   Zero sales: only "pause" after three times my target.
   With sales: only "pause" if it's above break-even and has spent three times my target.
3. For every "too early to say", tell me how many dollars it still has to spend.
4. Tell me what share of last week's money went to each group.

Use my numbers only, and don't change anything.
:::

## Stop. Is it even the ad's fault?

Before you press anything, look at three other suspects.

**The calendar.** People don't buy on the day of the click. Somebody saw the hammock on Thursday and buys on Sunday, when the cat's on the keyboard again. So the last two or three days nearly always look worse than they are. Judge the week that's over.

**The page.** Did all five ads get worse on the same day? Then it isn't five bad ads. It's the shop, the price, the stock or the tracking.

**You.** Did you change the ad set on Monday? New bidding, new audience, a new budget? Then you're looking at the effect of Monday.

If one of them's guilty, leave the ad in peace.

## The pause button isn't free

This is what I didn't know before I read the help pages. Pausing does different things on each platform.

**Meta.** Pausing one ad in an ad set is easy. The others take over its money. But if you pause a whole ad set for seven days or longer, it has to learn again when it comes back. And an ad set needs around 50 results a week to learn properly. So pausing three ads and adding three new ones each Friday means that you never get out of that phase.

**Google.** With automatic bidding, Google recommends lowering the budget or the target over pausing the campaign. After a pause it can take a while until it's back to normal. Pausing a single ad in an ad group is no big deal as long as another one's running.

**TikTok.** The help pages ask you not to touch things at all until an ad group has learned, and that's around 25 results or seven days. Later on, they want at least two days between changes.

So there's one principle for all three: pause small things quickly and big things slowly. An ad, sure. A whole campaign, think about it overnight.

## Pause, shrink, or fix?

There are more than two buttons. I'd go through it like this:

- **It never worked, and it's had its fair chance:** pause it.
- **It used to work, and it's getting worse each week:** it's tired. Meta has labels for that in the Delivery column: "Creative limited" if it costs more than your ads usually did, and "Creative fatigue" if it's twice as much or more. Make a new version first. Meta even says that leaving the old one on next to the new one can bring more results.
- **It's okay but too expensive:** give it less money, if it has its own budget.
- **It gets clicks and no sales:** look at the page before you blame the ad.
- **It's your only ad:** don't pause it. Build the next one today, and swap them when it's live.

"Cat falls out" brings nearly all of the profit, by the way. It's worth checking on the good one as well. If it ever gets tired and there's nothing behind it, you'll have a much worse week than from any bad ad.

## Write down why

Each time you pause something, write one line. Date, ad, spent, sales, reason.

March 8. Two cats, one hammock. $51, 1 sale. Over the limit. People asked in the comments if you get two.

After 20 lines you'll see things. The plain photos all died. The falling ones all lived. That list is worth more than the ads were. And if somebody asks in June whether you've ever tried two cats, you don't have to pay $51 again.

::: prompt My Friday pause round
Look at my ads for the 7 full days that ended 3 days ago, and at the 7 days before.
My target cost per sale: [x]. Break-even: [y].

First, tell me if all ads got worse on the same day. If so, stop there, since it's probably not the ads.

If not, give me a list with at most 3 ads to pause. For each one:
- spent, sales, cost per sale, in both weeks
- how many times my target it has spent
- what happens if it's gone: is another ad left in that ad set or ad group?
- one line for my log

Don't pause anything until I've answered "yes" for each one.
:::

Three at most. If you want to pause eight ads at once, you haven't got eight bad ads. You've got one problem in eight costumes.

## 12 tools that help you decide

Some of them pull the plug by themselves, some only raise an eyebrow. I'm going by what their websites say about it, and I'd let every one of them tell me for two weeks before it's allowed to do anything.

::: names
:::

## Rules on the platforms, for free

::: tool metarules
best: Putting the 3x rule on autopilot
how: "Spent more than $45, purchases less than 1, lifetime": send me a message
That's the fair-chance number as a rule, and it costs nothing. Meta checks it for you and can tell you, or pause the ad.
Two rules are better than one here. One for zero sales, one for "costs more than $19 and has spent over $45".
+ Does exactly this job
+ No other company involved
- Doesn't look at your page or your calendar
- Meta only
overall: Overall, set it up tonight. It takes as long as making tea.
:::

::: tool googleads
best: Looking at the right days
how: A date range that ends a week ago, plus the conversion delay
Google shows how many days there usually are between click and sale. Use that, and stop judging Thursday on Friday.
It has automatic rules as well, for pausing ads or sending an email.
+ Tells you how late sales come in
+ Rules included
- Its suggestions rarely say "spend less"
- Easy to look at the wrong dates
overall: Overall, change the date range before you change the ad.
:::

## Somebody who watches for you

::: tool birch
best: The 3x rule on four platforms
how: One rule for each group from the table, first as a message
Birch does Meta, Google, TikTok and Snapchat, and it can combine conditions. "Zero sales and $45 spent and older than four days", for example. Meta's own rules get clumsy there.
You need the $99 plan for rules.
+ Checks every quarter of an hour
+ Real if-this-and-that logic
- Overkill for five ads
- A checkout that's down looks like bad ads to it
overall: Overall, the best rule machine in this post.
:::

::: tool theoptimizer
best: Judging by profit and not by the platform's count
how: Sales from my own tracker, limit at break-even
If your numbers live in a separate tracking tool, TheOptimizer can use them. Then a pause depends on what you've earned.
Solo is $159 a month, or $111 by the year, with five rules that run every hour.
+ Your numbers make the decision
+ Many networks besides the big ones
- Made for people who do this all day
- Five rules are quickly used up
overall: Overall, for professionals with their own tracking.
:::

## Ask, look at the list, say yes

::: tool mango
best: Doing the Friday round as a conversation
how: The second prompt, once a week
Punchy Mango reads your ads from up to ten platforms, for as far back as 90 days, in ChatGPT, Claude or Cursor (now Grok Build). You give it your rule, it shows you the candidates, and a pause waits for your yes.
It doesn't do anything between Fridays. No alarm, no automatic pause at night. If you need that, take a rule from above and use this for thinking.
+ You can ask "why?" before you agree
+ One rule for all of your platforms
- Asleep until you write
- 15 free tasks a month, so keep the questions together
overall: Overall, good for the round, not for the night shift.
:::

::: tool claude
best: Checking if you're fooling yourself
how: Pasting the table and asking "what would change your mind?"
You can do all of this with a pasted table and no connection. I'd also ask for the other side: "Give me the best argument for keeping this ad." It's surprisingly good at that.
+ Free to start
+ Has no feelings about the picture
- Check its sums
- Agrees too fast if you push
overall: Overall, a calm friend for a nervous Sunday.
:::

::: tool notfair
best: Regretting a pause
how: Undoing it, and reading the before and after
NotFair remembers what it has changed. On Google Ads you can take back a pause, and later it shows you what came out of it.
Free for two accounts and some limits after the first week.
+ A way back
+ Teaches you if your pauses are any good
- Best on Google
- An undone pause doesn't bring back the lost days
overall: Overall, nice if you're quick with the button.
:::

## Finding out why it's bad

::: tool motion
best: People with 50 ads and no idea what they've got in common
how: Sorting by "cat in motion" and "cat asleep"
Motion shows the ads as pictures with results next to them, so you see patterns in what died. That's my log from above, only prettier.
Prices are on request.
+ You'll learn something from each pause
+ Shows ads getting tired
- Too much for five ads
- You have to talk to someone for a price
overall: Overall, for teams that make new ads each week.
:::

::: tool adalysis
best: Comparing search ads fairly
how: Letting it say "not enough data yet"
It compares ads and only names a loser when the difference is big enough to mean something. That's the coin question, answered by a machine.
From $149 a month, after 30 free days.
+ Protects ads from impatient people
+ Works across hundreds of ad groups
- Wasted on tiny accounts
- Doesn't know your margins until you tell it
overall: Overall, the most patient tool in this post.
:::

::: tool opteo
best: A short list for Google every morning
how: Accept, or dismiss with a reason
Opteo suggests ads to pause when others in the same group do clearly better. You look at it and decide with one click.
From $129 a month for up to ten accounts.
+ Decisions in small bites
+ Compares inside the group, where it counts
- Not made for judging cat videos
- One shop hardly fills it
overall: Overall, great for freelancers with several Google accounts.
:::

## The numbers behind the rule

::: tool googlesheets
best: The log
how: Five columns, one line for each ad that had to go
Put the table in it, with the 3x number in a cell at the top. Color the row when "spent" is bigger and "sales" is zero.
It's not exciting. You'll thank yourself in June.
+ Free
+ Forces you to write a reason
- Nobody fills it in for you
- Old numbers if you forget
overall: Overall, the most useful boring thing here.
:::

::: tool shopify
best: Knowing what a sale leaves you
how: Real margin, returns included, for each product
All of this stands on one number: what's left of $34. Your shop knows the price, the discounts and the returns.
If one in ten hammocks comes back, your limit isn't $19 anymore.
+ Shows if all sales dropped, or only those from ads
+ Returns and discounts are in there
- Costs of making it have to be typed in
- Won't tell you which ad
overall: Overall, check the margin once a season.
:::

## So, which ones did you pause?

Here's my answer for Low Hang: "Plain photo" and "Two cats". "Owner talks" gets another $29. "Slow stretch" stays, under observation. And nobody touches "Cat falls out".

- **You want it free and tonight:** **Meta's automatic rules**, as a message.
- **You've got four platforms:** **Birch** for the night, **Punchy Mango** for the Friday round.
- **You only run search ads:** **Opteo**, or **Adalysis** if there are hundreds.
- **You're the type who pauses everything:** **NotFair**, and a sheet where you have to write down the reason.

If you'd like to set your limits before the ads even start, there's a post on [checking a campaign before it goes live](/blog/how-to-check-a-campaign-before-it-goes-live).

Platforms already move money away from weak ads on their own, and they'll get better at it. My guess is that pausing single ads will become rare. Knowing what a sale may cost you won't, since no platform can know that.

And the coin? Keep it. It's a good coin.
