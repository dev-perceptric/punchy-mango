---
title: How to set a daily spend limit across campaigns
keyword: daily spend limit across campaigns
kind: How to
live: 2027-02-04T20:19:00Z
desc: Set a daily spend limit across campaigns on Google, Meta and Microsoft. Calculate your maximum day, use shared budgets, and compare 12 budget tools.
---
Many advertisers think in one number, for example no more than $100 a day for all ads. Ad platforms don't offer that setting. Google has an average daily budget that several campaigns can share. Meta has a limit for the whole account, but it isn't daily. Neither knows what you spend on the other.

You can still control the total by combining several smaller limits. For that, you need to know how much each platform may spend on a busy day, because a daily budget isn't a fixed maximum.

This guide explains how to calculate your highest possible day, set up shared budgets and account limits, and manage increases without raising the total. It then compares 12 tools by the type of limit they provide, based on their documentation and pricing pages from December 2026.

## What you need before you start

- **Admin access** to your Google Ads and Meta ad accounts. Meta's account limit can't be set with a lower role.
- **A list of all campaigns,** paused ones included.
- **A decision about the total:** the amount per day and the amount per month.
- **About 30 minutes,** ideally in the evening, because changes during the day can distort the first day's spend.

## Average or maximum: decide which limit you need

- **An average daily limit:** spend varies from day to day, but the monthly total stays close to plan. This is how platforms work by default, and it suits most businesses.
- **A maximum daily limit:** no day may exceed the amount. This matters if cash flow or an internal rule depends on it. You'll need to plan lower budgets or use a tool that pauses campaigns.

If your main concern is the monthly bill, choose the average. A strict daily maximum lowers your usual spend, because you have to leave room for busy days.

## Step 1: Calculate your highest possible day

Google can spend up to twice the average daily budget on one day for most campaigns. Over a month, it doesn't charge more than 30.4 times the daily budget. Meta can exceed a daily budget by up to 75% on one day and stays within seven times the daily budget from Sunday to Saturday.

Here's an example with five campaigns and a planned total of $100 a day:

| Campaign | Daily budget | Highest possible day |
|---|---|---|
| Google: main product | $25 | $50 |
| Google: general searches | $20 | $40 |
| Google: brand name | $15 | $30 |
| Meta: new customers | $25 | $43.75 |
| Meta: website visitors | $15 | $26.25 |
| **Total** | **$100** | **$190** |

All budgets are set correctly, yet spend could reach $190 on a single day.

For a strict maximum without additional software, calculate backwards. Daily budgets of $30 on Google and $22 on Meta result in a highest possible day of $60 plus $38.50, or $98.50. The usual daily spend would then be only about $52.

::: prompt Calculate my highest possible day
List every campaign you can see on every connected platform. For each one, show the platform, status, daily or total budget, and whether the budget belongs to the campaign, the ad sets or a shared budget.

Then calculate:
1. The sum of all active daily budgets.
2. The highest possible spend on one day. Use 2x the daily budget for Google and 1.75x for Meta. For other platforms, look up the current rule and name the source.
3. The highest possible spend for one month.
4. The paused campaigns that would raise the total above [$100] if someone activated them.

Tell me which accounts or campaigns you can't see. Don't change anything.
:::

## Step 2: Set up a shared budget in Google Ads

A shared budget replaces several campaign budgets with one amount:

1. In Google Ads, click **Tools** and open **Budgets and bidding**.
2. Select **Shared budgets** and click the plus button.
3. Enter a name and the daily amount, for example $60.
4. Select the campaigns and save.
5. Open the shared budget again and check the amount. According to Google's help page, the budget of a campaign you add is included in the shared amount, so the total may be higher than you entered.

Keep these points in mind:

- **Don't switch during the day.** Google starts counting again for the shared budget, so the campaigns could spend twice on the first day. Late evening is a better time.
- **Not every campaign qualifies.** Search, Shopping, Display and Video campaigns can share a budget. Performance Max campaigns and campaigns with a total budget can't.
- **Strong campaigns take more.** Google moves unused money to campaigns with more demand. If your brand campaign needs a guaranteed amount, leave it outside and subtract it from the shared budget.
- **Continue to calculate with twice the amount.** A shared budget is also an average.

In Microsoft Advertising, you'll find the same function under **Tools > Shared budgets**. Check it after importing campaigns from Google, because the budgets are imported too and increase your total.

## Step 3: Limit your Meta account

First, reduce the number of separate budgets. With an Advantage+ campaign budget, the campaign holds one amount and distributes it across its ad sets.

Then add an account spending limit:

1. Open Meta's **Payment settings**.
2. Find **Account spending limit** and set an amount.
3. Choose a monthly reset if your account offers it.
4. Wait about 15 minutes until the limit applies.

When the account reaches the amount, all ads pause. This is a running total and not a daily limit. With a daily plan of $40, a 31-day month costs $1,240, so $1,300 would be a sensible monthly limit. The function isn't available for prepaid accounts.

## Step 4: Define a rule for increases

Limits often fail later, when a campaign performs well and someone raises its budget without looking at the total. Use a simple rule: if one budget goes up, another goes down by the same amount, unless the total is raised deliberately.

If an AI assistant prepares your changes, give it that rule:

::: prompt Keep the total unchanged
My daily total across all platforms is [$100]. It only changes if I write "raise the total".

When I ask you to increase a campaign budget:
1. Show the current total and the new total.
2. If the new total exceeds [$100], don't prepare the increase on its own. Suggest which campaign to reduce, by how much and why.
3. Show the highest possible day before and after, using 2x for Google and 1.75x for Meta.
4. Prepare the reduction first and the increase second. Wait for my approval.
:::

Pay attention to the third point. If you move $10 from Meta to Google, the daily total remains the same, but the highest possible day rises by $2.50.

An instruction in a chat isn't a technical limit. If agents have access to your accounts, read our guide to [preventing an AI agent from overspending on ads](/blog/how-to-stop-an-ai-agent-from-overspending-on-ads).

## Step 5: Check actual spend across platforms

Once a week, add up yesterday's spend from all platforms and compare it with your limit. Once a month, repeat the calculation from Step 1, since new campaigns change the result.

Google's automated rules can send an email when a campaign has spent more than a set amount. They look at campaigns individually and can start up to two hours after the scheduled time, so they're suitable as a reminder and not as protection for your total.

## Common problems and fixes

- **A campaign spent more than its daily budget:** this is normal within the limits described in Step 1. Check the weekly or monthly total before you change anything.
- **Meta ads stopped without a visible reason:** check whether the account spending limit has been reached.
- **Spend rose although nobody changed a budget:** look for activated campaigns, imported campaigns and ad set budgets that weren't on your list.
- **A shared budget starves one campaign:** remove it from the group and give it its own amount.
- **The total is right but a tool reports a different number:** compare time zones and the time of the last update.

## 12 tools for controlling daily spend

The tools differ in what they do when a limit is reached. Some pause campaigns, some prevent the change, and others only report it.

::: names
:::

| Tool | Best for | Starting price | What happens at the limit |
|---|---|---|---|
| Adalysis | Daily stop on Google | $149 a month | Campaigns pause until the next day |
| Adpulse | One budget over several platforms | $33 a month | Budgets adjust, ads can be paused |
| Optmyzr | Budget cycles for many accounts | By ad spend | Campaigns pause until the next cycle |
| NinjaCat | Large agencies | On request | Budgets adjust, alerts are sent |
| Birch | Custom rules | $99 a month for rules | Your rule pauses or lowers budgets |
| Punchy Mango | Budget cap for chat-based changes | Free, then $29 a month | The change is stopped |
| Synter | Caps for teams and agents | Caps on higher plans | The change is stopped |
| Opus Growth | Limits on single increases | $49 a month | Large increases are refused |
| TrueClicks | Forecasts | Free up to $50,000 in ad spend | You see a warning |
| Google Ads | Shared budgets | Free | Monthly average is kept |
| Meta Ads Manager | Account limit | Free | All ads pause |
| Microsoft Advertising | Shared budgets | Free | Campaigns pause for the day |

## Tools that react to actual spend

::: tool adalysis
best: A real daily stop for Google campaigns and shared budgets
Adalysis is a PPC management platform for auditing, testing, monitoring and budgeting. It focuses on Google and Microsoft Ads and also supports Meta and LinkedIn. Every plan includes all functions, accounts and users.
Its Daily stop feature comes closest to a daily maximum. It checks spend twice an hour, pauses a campaign that exceeds its daily budget and activates it again at the start of the next day. Campaigns in a shared budget are treated as one group, so you can combine it with Step 2. For Meta, there's a monthly stop at a percentage you set. Small overruns remain possible between two checks. The price starts at $149 a month, which is high for an account that spends $100 a day.
* **Daily stop:** pauses and restarts campaigns automatically.
* **Budget groups:** track related campaigns against one target.
* **Auto manage:** adjusts daily budgets to reach a spend target.
+ **Works with shared budgets:** the limit applies to the group.
+ **Three levels of control:** alerts, pauses or full automation.
+ **Long trial:** 30 days cover a complete budget month.
- **Expensive for small budgets:** the entry price covers up to $50,000 in spend.
- **Strongest on search platforms:** there's no combined daily stop for Google and Meta.
overall: Adalysis is the best choice if a strict daily limit on Google matters and your ad spend justifies the price. Smaller advertisers should start with a shared budget.
:::

::: tool adpulse
best: Managing one budget across Google, Meta and other platforms
Adpulse is a campaign management platform for agencies and advertisers. It covers Google, Meta, Microsoft, TikTok, LinkedIn, Amazon, Pinterest, Reddit and ChatGPT Ads, with an unlimited number of users.
You create a budget for a group of campaigns and choose a daily, weekly, monthly or custom schedule. AutoPacing adjusts the campaign budgets, and AutoProtect acts when spend reaches your threshold. Data is updated hourly. Unlike Adalysis, Adpulse can include several platforms in the same budget, which matches the idea of one total. Prices start at $33 a month for up to $3,000 in monthly ad spend, so the example with $100 a day fits into the first level.
* **Cross-platform budgets:** combine campaigns from different ad networks.
* **AutoPacing:** distributes the remaining amount over the scheduled days.
* **AutoProtect:** limits overspending at a defined threshold.
+ **Sees the total:** the only low-cost option here for several platforms.
+ **Flexible schedules:** suitable for monthly budgets and short promotions.
+ **All functions included:** the price depends only on ad spend.
- **Changes budgets automatically:** you have to accept its adjustments.
- **Hourly data:** short peaks can pass before it reacts.
overall: Adpulse is the best match for advertisers with one budget and several platforms. If you only use Google, a free shared budget may be enough.
:::

::: tool optmyzr
best: Teams that manage budget periods for many accounts
Optmyzr is a PPC platform for Google, Microsoft, Meta, Amazon, LinkedIn and Yahoo Japan. It offers audits, a rule engine, reports and budget tools for individual accounts and account groups.
It works with budget cycles instead of a simple daily limit. You enter the amount and the start day, and Optmyzr can stop campaigns when the amount is used up and reactivate them in the next cycle. You can also set an alert for campaigns that spend more than a certain amount in one day. The price depends on ad spend, and yearly billing costs 30% less. The range of functions makes sense for agencies, but it takes time to set up.
* **Cross-account pacing:** monitors several accounts against one target.
* **Spend alerts:** report unusual daily spend by email or Slack.
* **Rule Engine:** applies your own conditions to budgets and bids.
+ **Free choice of budget periods:** useful when clients don't bill by calendar month.
+ **Forecasts:** show expected spend before the period ends.
+ **Traceable changes:** the team sees who adjusted what.
- **No fixed low entry price:** small advertisers may pay for unused functions.
- **Learning curve:** the budget tools are one part of a large platform.
overall: Optmyzr fits agencies and in-house teams with many accounts. For five campaigns, it's more complex than the task requires.
:::

::: tool ninjacat
best: Agencies that combine budget pacing with client reporting
NinjaCat is a marketing performance platform for agencies and companies with many locations or clients. It connects advertising, analytics and offline data and provides reports, budget management and AI agents.
Automated pacing changes daily budgets so that spend is distributed evenly over the period. You can define the length of a budget cycle, plan future amounts and assign alerts to team members. Notes and tags document why a budget was changed. It's designed for control across a large client base and not for a quick daily limit in one account. Prices are only available after a sales conversation.
* **Budget pacing:** adjusts daily amounts to meet the target.
* **Flexible alerts:** report spend, clicks, conversions and cost per result.
* **Recommendations:** estimate the effect of a budget change.
+ **Budgets and reports in one system:** less manual data transfer.
+ **Built for teamwork:** tasks and notes stay with the campaign.
+ **Custom cycles:** adapt to individual client agreements.
- **No public price:** a quick comparison isn't possible.
- **Too extensive for small accounts:** setup only pays off with scale.
overall: NinjaCat is a candidate for agencies that want to standardize budgets and reports. Individual advertisers should choose Adpulse or a platform limit.
:::

::: tool birch
best: Defining your own spending brakes, especially on Meta
Birch, previously known as Revealbot, runs automated rules on Meta, Google, TikTok and Snapchat. It's designed for performance teams that want fixed, transparent conditions.
You can create a rule such as "if today's spend exceeds $45, pause the campaign until tomorrow". Birch checks it every 15 minutes, day and night, and a preview shows which campaigns the rule would affect. This gives Meta campaigns a daily stop that Ads Manager doesn't offer. The limits apply to the campaigns or groups named in the rule, so you still divide the overall amount yourself. Automated rules require the Pro plan at $99 a month.
* **Spend conditions:** react to today's cost or a comparison period.
* **Automatic restart:** a second rule can activate campaigns the next day.
* **Slack notices:** inform the team about each action.
+ **Short check interval:** reacts faster than a daily manual review.
+ **Dry run:** you can test a rule without changing ads.
+ **Four platforms:** the same method works beyond Meta.
- **No shared total:** you have to set amounts per platform.
- **Rules can conflict:** document which rule controls which campaign.
overall: Birch is suitable if you need an automatic stop on Meta or TikTok. With a very small ad budget, $99 a month is out of proportion.
:::

## Tools that limit planned budgets

These tools check a change before it reaches the ad platform. They don't monitor spend during the day.

::: tool mango
best: Limiting budgets that an AI assistant is allowed to set
Punchy Mango handles paid ads through a chat in ChatGPT, Claude or Cursor (now Grok Build). It creates and changes campaigns on ten platforms, and each change requires your approval.
Every ad account has a daily limit that starts at $50. If a change would raise the account's planned budgets above it, the change is stopped. Only you can increase the limit, on the website, so an instruction in the chat has no effect. To plan $100 a day, you could set $60 for Google and $40 for Meta. The limit refers to budgets and not to actual spend. Google can still exceed a daily budget on a busy day, and changes made directly in Ads Manager aren't blocked.
* **Limit per ad account:** applies to new campaigns and budget increases.
* **Approval step:** shows each change before it's sent.
* **Spend reports:** list results by campaign for up to 90 days.
+ **Active from the start:** no rules have to be created.
+ **Protected from the AI:** the assistant can't raise the amount.
+ **Same principle on ten platforms:** useful when you add a channel.
- **No combined total:** you divide the amount between accounts yourself.
- **No live monitoring:** it doesn't pause campaigns when spend rises.
overall: Punchy Mango suits small businesses that change budgets through an AI chat. If you need a stop based on actual spend, add a platform limit or use Adalysis.
:::

::: tool synter
best: Teams in which several people and agents change budgets
Synter manages campaigns on more than 30 ad platforms and can be used in its own app, Claude, Cursor and other AI tools. It's aimed at growth teams, agencies and developers.
Before a change is sent, Synter compares it with the spending cap you've set and rejects it if it's too high. Notifications in Slack or by email can announce, for example, that 80% has been reached. The documentation states clearly that these messages don't pause ads. The free server reads data and prepares drafts. The Solo plan costs $20 a month, but caps are part of the higher plans, so check the feature list before you decide.
* **Spending cap:** is checked before a change goes live.
* **Alerts:** inform the team as spend approaches the limit.
* **Approval workflow:** holds campaigns until a person confirms.
+ **Broad platform coverage:** includes connected TV and programmatic.
+ **Clear separation:** the documentation explains what is blocked and what is only reported.
+ **Free analysis:** you can review spend without a subscription.
- **Not on the cheapest plan:** the relevant limit costs more.
- **No emergency stop from alerts:** someone has to act.
overall: Synter is a good option for teams with several platforms and shared responsibility. A single advertiser with two platforms needs less.
:::

::: tool opusg
best: Preventing sudden large budget increases
Opus Growth connects ad accounts, analytics and website tools with ChatGPT, Claude and other assistants. It supports ten ad platforms and shows a preview before it changes anything.
Two limits are built in: a budget can't increase by more than 50% in one step or more than double within 24 hours. This protects you from typing errors and from an agent that reacts too strongly to good results. You can't enter a total of your own, however. Several small increases over a week could still exceed your plan, so include the total in your instructions and check it regularly. The Pro plan costs $49 a month for one account per platform.
* **Increase limits:** apply without additional settings.
* **Change preview:** compares the old and new budget.
* **Period comparison:** shows where spend has grown.
+ **Protection from input errors:** an extra zero is refused.
+ **No setup:** the limits are always active.
+ **Card-free trial:** seven days for testing.
- **No individual limit:** the $100 total can't be stored.
- **Gradual growth isn't stopped:** repeated small steps remain possible.
overall: Opus Growth offers useful basic protection if you already want to manage ads through a chat. It doesn't replace a daily or monthly limit.
:::

## Tools that show the total

::: tool trueclicks
best: Seeing early whether the month will exceed the plan
TrueClicks monitors Google, Microsoft and Meta accounts for agencies and advertisers. It runs more than 150 checks, tracks budgets and prioritizes problems. Accounts with up to $50,000 in monthly ad spend can use it free of charge.
For Step 5, you enter the monthly target and see how current spend compares with it. The forecast shows whether you'll finish above or below the amount, so you can still correct the budgets. Nothing is paused automatically. That makes TrueClicks a control instrument for an average limit and not for a strict daily maximum. It doesn't include TikTok, Pinterest and other smaller platforms.
* **Budget pacing:** compares actual spend with the target.
* **Shared dashboard:** shows all accounts in one view.
* **MCP connection:** lets Claude or ChatGPT read the results.
+ **Free for most small advertisers:** all important budget information is included.
+ **Looks ahead:** forecasts are more useful than yesterday's cost alone.
+ **Low risk:** it doesn't change your campaigns by itself.
- **No automatic stop:** you have to react yourself.
- **Three platforms:** other channels must be added manually.
overall: TrueClicks is a good free addition to shared budgets and an account limit. Choose Adpulse if the tool should also adjust the budgets.
:::

## Built-in limits on the ad platforms

::: tool googleads
best: Combining several Google campaigns under one average budget
Google Ads provides campaign budgets, shared budgets, automated rules and spend forecasts at no additional cost. It's the source of the settings that third-party tools control.
A shared budget is the simplest way to reduce several search campaigns to one number. Google distributes the money according to demand, so an amount that one campaign doesn't use can go to another. The daily maximum remains twice the average. If you also set a rule that notifies you above a certain spend, you'll notice busy days sooner. Performance Max has to be planned separately, because it can't use a shared budget.
* **Shared budgets:** combine suitable campaigns.
* **Automated rules:** send a message or pause campaigns under set conditions.
* **Budget report:** displays spend and the expected monthly amount.
+ **No additional provider:** settings apply directly.
+ **Better use of the budget:** unused amounts are redistributed.
+ **Fixed monthly protection:** charges stay within 30.4 times the daily budget.
- **No strict day limit:** double spend is possible.
- **Google only:** Meta and other platforms aren't considered.
overall: Every advertiser with several search campaigns should consider a shared budget first. Add another tool only if the average isn't sufficient.
:::

::: tool metaads
best: A final stop for the whole Meta account
Meta Ads Manager includes daily and lifetime budgets, campaign budgets and an account spending limit for Facebook and Instagram ads. All of these are free.
The account limit covers every campaign, no matter which person or tool created it. This is a benefit compared with third-party limits, which often control only their own changes. It isn't designed for single days, though, so you combine it with campaign budgets as described in Step 3. Set it slightly above the planned monthly amount. If it's too low, all ads stop, including successful ones, until an administrator changes or resets it.
* **Account spending limit:** pauses all ads at a total amount.
* **Campaign budget:** distributes one amount over several ad sets.
* **Lifetime budget:** defines a fixed total for a period.
+ **Covers every ad:** external tools can't bypass it.
+ **Quick setup:** one amount in the payment settings.
+ **Suitable for fixed promotions:** lifetime budgets have a clear end.
- **Not a daily limit:** a single day can still be expensive.
- **Stops everything:** successful campaigns pause as well.
overall: Use the account limit as basic protection, even if you add another tool. For a daily stop, you'll need rules in Birch or a similar product.
:::

::: tool microsoftads
best: Keeping imported search campaigns within one amount
With Microsoft Advertising, your ads appear on Bing, Yahoo, DuckDuckGo and partner websites. Campaigns can be imported from Google Ads, and the platform offers individual and shared daily budgets.
Imported campaigns bring their Google budgets with them. A plan of $60 a day on Google can therefore become a second $60 on Microsoft. After the import, open **Tools > Shared budgets**, combine the campaigns and enter a smaller amount that fits your total. When a daily budget has been used up, the ads pause for the day. Performance Max can't be part of a shared budget here either, so plan its amount separately.
* **Shared budgets:** set one amount for several campaigns.
* **Google import:** transfers campaigns and allows changes beforehand.
* **Budget settings:** can be adjusted for each campaign.
+ **Simple basic protection:** no additional software required.
+ **Familiar structure:** Google Ads users will find similar settings.
+ **Separate amount:** test a second search network with limited risk.
- **Easy to overlook:** regular imports can change budgets again.
- **Separate total:** you need to add the spend to your overview yourself.
overall: Microsoft's shared budget is sufficient for most smaller accounts. Review the import settings to make sure that it stays in place.
:::

## Which option should you choose?

- **You spend up to about $100 a day:** use a shared budget on Google, an account limit on Meta and TrueClicks for monitoring. None of them costs anything at this level of spend.
- **You need a strict daily maximum on Google:** Adalysis.
- **You have one budget for several platforms:** Adpulse.
- **You need an automatic daily stop on Meta or TikTok:** Birch.
- **You change budgets through an AI assistant:** Punchy Mango for limits per account, or Synter for teams.
- **You manage many clients:** Optmyzr or NinjaCat.

## FAQ

### Can I set one daily budget for all Google Ads campaigns?

You can use a shared budget for Search, Shopping, Display and Video campaigns. Performance Max and campaigns with a total budget need their own amounts. The shared budget is an average, so spend can be higher on individual days.

### Does Meta have a daily spending limit for the whole ad account?

No. The account spending limit is a total amount, with a monthly reset in some accounts. For individual days, you can set campaign or ad set budgets or use an external tool with rules.

### Why did Google spend twice my daily budget?

Google balances days with high and low demand and may spend up to twice the average daily budget on most campaigns. Your monthly charge is limited to 30.4 times the daily budget.

### Can one tool limit Google and Meta spend together?

Adpulse can manage a common budget for both. Optmyzr and NinjaCat also support pacing across platforms. Check whether the tool pauses ads at the limit or only changes budgets and sends a notification.

### Is it better to use daily or lifetime budgets?

Daily budgets suit campaigns that run continuously. A lifetime or total budget is better for a promotion with a fixed end date and amount. It limits the overall cost but may distribute spend unevenly between days.
