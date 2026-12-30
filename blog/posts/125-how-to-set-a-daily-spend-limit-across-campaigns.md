---
title: How to set a daily spend limit across campaigns
keyword: daily spend limit across campaigns
kind: How to
live: 2027-02-04T20:19:00Z
desc: Set one daily spend limit across campaigns on Google, Meta and more. The worst-day math, shared budgets step by step, and 12 tools that hold the line.
---
"I don't want to spend more than $100 a day on ads. In total. Everything together."

That's about the most normal sentence a business owner can say. And there's no box on any ad platform where you can type it in.

There are boxes for one campaign. There's a box for a whole account, on Meta, but it isn't daily. There's a shared box on Google, but it's an average. And nobody has a box for Google plus Meta, because why would Google help you spend less on Meta or the other way round?

So you have to build that limit yourself, out of three or four smaller ones. It's not hard. It takes about half an hour and a bit of multiplication, and most of the work is finding out what your worst day could look like *right now*. (It's worse than you think. It was for my example, and I picked the numbers.)

Here's the plan. We'll work out the worst day, decide what kind of limit you want, set it up on Google and Meta, and then put something on top that watches the sum. I'll finish with 12 tools, sorted by how firmly they hold.

If you're mostly worried about an AI agent going wild, I've written about [stopping an agent from overspending](/blog/how-to-stop-an-ai-agent-from-overspending-on-ads). This one's about the total, whoever is pressing the buttons.

## Five small campaigns, one big surprise

Slow Drip is a coffee roaster in Duluth that sells beans online. It doesn't exist, but it does have a budget: $100 a day, tops.

These are its campaigns:

- Google, "coffee subscription": $25 a day
- Google, "fresh roasted beans": $20
- Google, own brand name: $15
- Meta, new customers: $25
- Meta, people who visited the shop: $15

That adds up to $100. Perfect! Everybody goes home.

Now the multiplication. On most campaigns, Google may spend up to **twice** the daily budget on a single day. Meta may go up to **75% over**. So on a day when everything's busy at once:

- Google: $60 x 2 = $120
- Meta: $40 x 1.75 = $70

**The worst day is $190.** Nothing broke, and no one made a mistake. It evens out later, since Google won't charge more than 30.4 times the daily budget in a month, and Meta stays within seven times the budget from Sunday to Saturday. But if you've got $100 in mind and you see $190, you won't feel evened out.

::: prompt What's my worst day?
List every active campaign I have, on every platform you can see. For each: platform, daily budget (or total budget with dates), and who controls it: the campaign, the ad sets or a shared budget.

Then work out:
1. The sum of all daily budgets.
2. The most that could be spent on ONE day. Use 2x the daily budget for Google and 1.75x for Meta. For other platforms, look up their current rule and tell me the source.
3. The most for a full month.
4. Paused campaigns that would push the total over [$100] if somebody switched them on.

Tell me which campaigns you can't see. Don't change anything.
:::

Number 4 is my favorite. The Christmas campaign from last year is still in there with $80 a day, one click away from being alive.

## Which kind of limit do you mean?

Before you set anything, choose one of these. People often say "limit" and mean different things, and then they argue.

**An average of $100.** Some days are $140, some are $70, and the month ends at about $3,000. This is what the platforms are made for. If your worry is the monthly bill, choose this and sleep well.

**A ceiling of $100.** No day goes over it, ever. You might need this if the cash comes in daily, or if there's a boss who checks daily. You'll pay for it with a lower average, because you have to leave room.

For a ceiling without any extra tool, plan it backwards. Say Slow Drip sets Google to $30 in total and Meta to $22. The worst day is $60 plus $38.50, so **$98.50**. That holds. But on a normal day you'll spend about $52, which is half of what you wanted.

That's the price of a hard promise on soft platforms. If it's too much, use an average budget and let a tool pull the brake. We'll get to that.

## Step 1: Give Google one shared budget

Three Google campaigns with three budgets are three chances to lose track. A shared budget turns them into one number.

1. **In Google Ads, click the Tools icon** and open **Budgets and bidding**.
2. **Click Shared budgets,** then the plus button.
3. **Name it and set the amount.** For Slow Drip, that's $60.
4. **Add the campaigns** and save.
5. **Look at the amount again.** Really. Google's help page says that when you add a campaign to a shared budget, that campaign's budget gets added to the shared amount too. You wanted $60, and it could say something else now.

A few things to know before you do it.

**Don't do it in the middle of the day.** If you switch at 4 pm, Google starts counting from zero, as if the campaigns hadn't spent anything yet. So on your first day of being careful, you could pay twice. Do it in the evening or right after midnight.

**It doesn't work for everything.** Search, Shopping, Display and Video can share. Performance Max can't, and neither can campaigns with a total budget.

**The strong one eats first.** Your brand campaign and your subscription campaign now drink from the same cup. That's usually good, since the money goes where there's demand. If one campaign must have its $15, leave it out and subtract it from the shared amount.

And for the worst day, I'd still count double. The help page calls a shared budget one average daily budget, and I didn't find a separate rule for busy days.

(Microsoft Advertising has shared budgets as well, under Tools. Same idea.)

## Step 2: Put a floor under Meta

On Meta, a campaign can hold the budget for all of its ad sets. It's called Advantage+ campaign budget. If you use that, you have one number per campaign and not one per ad set, which makes your list a lot shorter. Slow Drip needs two.

Then set the **account spending limit**. In Ads Manager, go to **Payment settings**, find the section with that name and set an amount. When the account reaches it, all ads pause. It needs an account admin, it takes about 15 minutes to start working, and it's not available if you pay from prepaid funds.

It isn't a daily limit. It's a running total. For some accounts, Meta offers to reset it on the 1st of every month, so look if you've got that option. If you do, it's a nice monthly wall: 31 days at $40 is $1,240, so I'd set $1,300.

So Meta gives you a soft daily number and a hard monthly one. Together that's decent.

## Step 3: Decide who's allowed to raise it

Now both platforms are fine, and the sum is $100. It'll stay like that until somebody has a good week.

"The subscription ads are flying, let's add $20." Nobody looks at the total when things are flying. So write down one rule: **the total stays the same**. If something goes up, something else goes down.

::: prompt Swap, don't add
My daily total is [$100] over all platforms. It doesn't go up unless I write the words "raise the total".

When I ask you to raise a campaign:
1. Show me the total now and the total after.
2. If the new total is above [$100], don't prepare the raise by itself. Tell me which campaign you'd lower, by how much, and why that one.
3. Write the worst day before and after, with the 2x and 1.75x rule.
4. Prepare both changes together, the lower one first, and wait for my yes.
:::

::: chat Sample chat with made-up numbers
You: The subscription campaign is doing great, add $15 please.
Claude: The total is $100 now and would be $115. To stay at $100, I’d take $10 from “people who visited the shop” and $5 from the brand campaign. The visitors one has shown its ads to the same 900 people over and over this week.
You: Do that. What does it do to the worst day?
Claude: It goes from $190 to $192.50, because $10 moves from Meta to Google, and Google has more room on busy days. Lower first, then raise?
You: Yes, in that order.
:::

See the small thing at the end? The total didn't change and the worst day did. I wouldn't have thought of that.

## Step 4: Check the sum, not the campaigns

Once a week, add up what was really spent yesterday on all platforms. Write one number. That's it.

You could do it with rules, too. Google's automated rules can email you when a campaign has spent more than a certain amount by noon. But a rule looks at each campaign by itself, and Google says that it can take up to two hours after the set time to run. So it's a decent alarm clock, and it won't guard your total.

For that you need something that sees everything. Which brings us to the list.

## 12 tools that can hold a daily line

I read the help pages about budgets for each one and paid attention to one question: *does it know about the total?* I haven't run any of them on a live budget, so try yours with a small number first.

::: names
:::

## Close to a real daily stop

::: tool adalysis
best: A true daily stop on a shared Google budget
how: A shared budget of $60 with the daily stop switched on
This is the closest thing I found to the missing box. Adalysis has a feature called Daily stop. It checks twice an hour, and if a campaign goes past its daily budget, it's paused until just after midnight. If several campaigns share a budget, it treats them as a group and pauses them all.
So step 1 plus this gives you something very near to a real daily ceiling for Google. For Meta it has a monthly version that pauses everything at a percentage you choose.
From $149 a month, or $126 by the year.
+ Understands shared budgets
+ Starts everything again by itself
- For $100 a day, it's an expensive guard
- Twice an hour means a few dollars can still slip over
overall: Overall, the best fit for the question in the title, if your budget is big enough to pay for it.
:::

::: tool adpulse
best: One target over several platforms
how: $3,000 a month for Google and Meta together, with the protection on
Adpulse thinks in monthly amounts and moves the daily budgets so you land there. It can do that for a group of campaigns, or for nine ad platforms on one screen. You can set a threshold where it steps in.
The starting price is $33 a month for up to $3,000 in ad spend, so Slow Drip would just about fit.
+ Sees the sum and not only the parts
+ Fair price at the low end
- Changes budgets by itself, which you need to be okay with
- A monthly target with daily steps isn't a daily ceiling
overall: Overall, my pick for a small business with two or three platforms.
:::

::: tool optmyzr
best: Budgets for a whole group of campaigns or clients
how: One monthly number for each client, and a stop at the end
Optmyzr can stop campaigns when the budget for the period is used up and start them again in the next one. The period can begin on any day you like.
It's built for people who look after lots of accounts. You'll find rules, reports and approvals around it, and a price that depends on your ad spend.
+ Deals with odd budget periods
+ Shows who raised what
- Takes a while to learn
- No simple price to look up
overall: Overall, for agencies, yes. For coffee beans, no.
:::

::: tool ninjacat
best: Agencies with a finance department
how: A demo, with my ugliest month as the example
NinjaCat spreads a budget evenly over a period and holds the spend at the target. You also get alerts, notes for your colleagues and reports in the same system.
There's no price on the website, you have to talk to them.
+ Pacing and reports live together
+ Custom periods
- A sales call before you see anything
- Way too big for five campaigns
overall: Overall, think about it when you've got more budgets than fingers and toes.
:::

::: tool birch
best: Building your own brake out of rules
how: "If spend today is above $45, pause until tomorrow", one for each campaign
Birch checks as often as every 15 minutes, on Meta, TikTok, Snapchat and Google. You write the rule and it does the pausing, even at night. There's a preview, so you can see what a rule would've done.
You'll set your number for each campaign and do the adding up yourself.
Rules start with the $99 plan.
+ Quick
+ Works on Meta, where a daily stop is hard to find
- The total is still your homework
- Two rules can get in each other's way
overall: Overall, good for people who like to build the machine themselves.
:::

## They won't let the plan go over

::: tool mango
best: A daily cap on each ad account that your AI can't move
how: $60 for the Google account, $40 for the Meta one, set once on the website
In Punchy Mango you set a daily limit for each ad account. If a change would bring that account's budgets above it, the change is stopped. It starts at $50 and only you can raise it, on the website and never in the chat.
With one account per platform, that comes very close to my "swap, don't add" rule.
Know what it is, though. It limits the budgets you *plan*, not the money that's spent. Google can still have a double day. And if you raise something directly in Ads Manager, it won't stop you. It also has no limit for all accounts added up, so splitting the $100 is up to you.
+ Set up in a minute
+ Same limit for ten ad platforms, whichever one you add next
- Doesn't slow down or pause anything during the day
- Two platforms means two limits to keep in your head
overall: Overall, a good lock on the plan, and you'll want something else for the spending.
:::

::: tool synter
best: Teams where several people and agents can raise budgets
how: One cap, and warnings in Slack on the way there
Synter checks a change against your spending cap before it's sent off. Over the cap means no. It tells you in Slack or by email when you're getting close, and says clearly that these messages don't stop anything.
There's a free version that only reads and plans, and caps belong to the bigger plans.
+ The cap comes before the change
+ Many ad platforms
- The useful part isn't in the cheap plan
- More than a one-person shop needs
overall: Overall, the grown-up version for a team.
:::

::: tool opusg
best: Keeping one excited evening from doubling your day
how: Leaving its limits as they are and writing my total into the first message
Opus Growth doesn't let a budget go up by more than half in one step, or more than double within 24 hours. You can't set your $100 there. But the total can't jump far in one evening either.
$49 a month with a 7-day trial, and no card needed for that.
+ Works without any setup
+ Protects you from typos
- Doesn't know your total
- Small steps every day still add up
overall: Overall, a speed bump and not a wall. Speed bumps are useful too.
:::

## They show you the sum

::: tool trueclicks
best: Knowing by the 10th where the month will end
how: The $3,000 as a target, one look on Mondays
TrueClicks compares what you've spent with what you planned and shows where you'll land. Google, Microsoft and Meta are covered for this.
Nothing gets paused. But it's free below $50,000 a month, and step 4 from above does itself.
+ Free for nearly everybody reading this
+ Looks ahead and not only back
- You still have to do something about it
- Doesn't cover TikTok or Pinterest
overall: Overall, the best thing you can add for zero dollars.
:::

## The platforms themselves

::: tool googleads
best: One number for all your search campaigns
how: Shared budget at 11 pm, then checking the amount twice
Shared budgets are free and they're the cleanest way to stop counting campaigns. Google also spends what one campaign leaves over on another one.
Just remember what happens at midday, and what happens to the amount when you add a campaign.
+ No extra tool
+ Money moves to where people are searching
- An average, never a ceiling
- Not for Performance Max
overall: Overall, do this first. Everything else gets easier.
:::

::: tool metaads
best: A hard stop for the month
how: An account limit a little above my monthly plan
You can't get a firm daily ceiling out of Ads Manager. But with campaign budgets and the account spending limit you get a soft day and a hard total, and it covers ads that anybody made with any tool.
+ Stops everything, no matter who started it
+ Free
- Ads stop without much drama, so you may not notice
- Prepaid accounts can't use it
overall: Overall, set it once and put a reminder on the 25th.
:::

::: tool microsoftads
best: The same trick for Bing
how: One shared budget for everything I've got there
If you've copied your Google campaigns to Microsoft, they came with their own budgets. So your $60 is quietly $120 now. Put them in one shared budget with a small number.
It's under Tools, then Shared budgets.
+ One daily amount for the account's campaigns
+ Free
- Yet another place to add up
- Doesn't accept Performance Max campaigns for sharing
overall: Overall, five minutes, and very often forgotten.
:::

## Which way would I go?

- **Spending under $100 a day:** a **Google** shared budget, a **Meta** account limit and **TrueClicks**. All free.
- **You need a real daily ceiling on Google:** **Adalysis**.
- **You've got one monthly number and three platforms:** **Adpulse**.
- **You change your budgets from a chat:** **Punchy Mango** for a cap on each account, **Synter** if you're a team.
- **You want it stopped at 3 am on Meta:** **Birch**.

Whatever you choose, do the worst-day math once a month. New campaigns sneak in like cats.

I don't think the platforms will ever give us the box. A real ceiling costs them money on their best days. So it's going to be outside tools that add it all up, and I expect more of them to do this over the next year.

Until then, it's you, five campaigns and a calculator. What did yours say?
