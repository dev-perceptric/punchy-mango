---
title: 12 best Claude prompts for media buyers in 2027
keyword: claude prompts for media buyers
kind: Best tools
live: 2027-03-10T23:41:00Z
desc: 12 Claude prompts for media buyers with real accounts: pacing, launch checks, creative reviews and bad-news emails, plus how to save them and 12 tools to pair.
---
Most prompt lists for media buyers are written for somebody who has never bought any media.

You know the type. "Act as a world-class media buyer with 20 years of experience." Great, now it's a robot *and* it's arrogant. "Create a full-funnel strategy for my brand." You've had a strategy since October. What you don't have is eleven free minutes before the 9:30 call.

I think Claude is at its best on the parts of this job that need patience and not genius. Comparing a media plan with what's actually in the account, line by line. Noticing that an account will run out of money on the 26th. Telling you, without fear of being fired, that the ad you love isn't working. That sort of thing.

So these are 12 prompts for people who already know what CPA means. I won't explain the basics, and I won't show you fake answers with wonderful numbers. For each you get what it's for and how I'd catch it being wrong. Then 12 tools that feed Claude or do something with what it says. My notes on the tools come from their own sites and docs.

You've got a call in nine minutes, so let's move.

## Set it up once, so you never type it again

**One Claude project per client.** A project keeps instructions and files together, so you don't explain the account every morning. The free plan has up to five of them, according to Claude's pricing page.

**Save the good prompts as skills.** A skill is a set of instructions Claude can pull out when the job comes up. They work on every plan as long as code execution is switched on in the settings. "Pacing check" is a perfect skill. It never changes, and you never want to write it again.

**Schedule the boring ones.** Recurring tasks need a paid plan. I'd schedule reading and never changing.

Here's what I'd put in every client project:

::: prompt Prompt 1: The client file
Client: [name]. Accounts: [platform, account name, ID for each].
What counts as a result: [purchase, qualified lead...]. Where the true number lives: [Shopify, CRM, sheet].
Target: [CPA or ROAS] measured by [platform or true number], over [days].
Monthly budget: [amount per platform]. Who may approve changes: [name].
Don't touch: [campaigns, brand terms, tests that are running until...].
How the client talks: [short and direct, hates jargon...].
What went wrong before: [two or three sentences].

Rules: work only on these accounts. Give the source and the date range for each number. If two sources disagree, show both. If you're missing something, ask. Never change anything unless I write "do it".
:::

"What went wrong before" is the line people leave out. It's also the one that stops Claude from suggesting the exact idea that got the last agency fired.

## The daily ones

::: prompt Prompt 2: Triage before coffee
Go through all accounts in this project. Compare yesterday and the last 3 days with the 14 days before.
Tell me only about things that need a person today: stopped delivery, rejected ads, spend more than [30]% off plan, results at zero, broken links.
At most five lines, worst first. Each line: account, what, since when, how much money is involved.
If everything's normal, write "Nothing today" and stop.
:::

**Good for:** ten accounts and one of you.

**Catch it:** on quiet days it wants to be useful and finds "interesting trends". If you never see "Nothing today", tighten the numbers.

::: prompt Prompt 3: Pacing
Today is [date]. For each platform: month's budget, spent so far, days left, what we'll spend by the end at the average of the last 7 days, and the daily amount needed to land on budget.
Mark everything that lands more than 5% over or under.
Don't suggest where to move the money yet. Only the table, with the formula for one row written out.
:::

**Good for:** not having That Conversation on the 30th.

**Catch it:** check today's date and whether it counted today as a full day. It'll often do that, and you'll look underspent at 10 am.

## Before you spend

::: prompt Prompt 4: Plan versus account
Attached: the approved media plan. Now read the campaigns named [names] in the account.
Compare them line by line: name, objective, countries, ages, budget and budget type, dates and time zone, optimization event, placements, link, tracking parameters, status.
Show only the differences, in a table: what the plan says, what the account says.
Finish with the settings you couldn't read, so I can check those by hand.
:::

**Good for:** the wrong country. The lifetime budget typed into the daily field. All the classics.

**Catch it:** the last line. If it says it could read everything, ask about tracking parameters specifically.

::: prompt Prompt 5: Argue with me
I want to [raise X to $Y / move budget from A to B / turn off C]. My reason: [reason].
Make the strongest case against it, using this account's data. What would have to be true for me to be right? What's the cheapest way to find out first?
If my plan is fine, say so in one line and don't invent objections.
:::

**Good for:** Friday ideas.

**Catch it:** Claude likes to agree with whoever spoke last. If you push back and it folds immediately, its first answer was probably the honest one.

## Creative

::: prompt Prompt 6: Creative autopsy
Here are the ads from the last [60] days with spend, results and cost per result, plus the text and a description of each picture or video.
Leave out ads under [amount] spent.
Tag each one: opening type, who's in it, promise, format, length. Then compare the tags and not the ads. Which tags show up more among the good half than the bad half?
Show the count behind every claim. "3 of 4" isn't a pattern, call it a hunch.
End with two hunches worth testing.
:::

**Good for:** the monthly creative meeting.

**Catch it:** survivor stories. One ad with half of the spend can make its tag look like magic. Ask it to repeat the analysis without that ad.

::: prompt Prompt 7: A brief a creator will read
Turn hunch [number] into a one-page brief for a creator who has five minutes.
The person in the video, the first three seconds, the one thing they have to say, the one thing they mustn't say, how the product has to be shown, length and shape.
Give two example openings and make clear they're examples. No marketing words. Leave room for their own idea.
:::

**Good for:** getting something back that isn't a reading of your bullet points.

**Catch it:** claims. Compare each with what the client has approved.

## The numbers nobody agrees on

::: prompt Prompt 8: Platforms versus reality
For [period]: results by day as each platform reports them, with the attribution setting used, and the true number from [Shopify, CRM].
Show the total of the platforms against the true total, per day and per week.
How much is claimed twice? Is the gap steady or did it jump on some day?
Then tell me which number I should use for which decision. Don't average them.
:::

**Good for:** the client who says "but Shopify says".

**Catch it:** time zones. An ad account in Los Angeles and a shop in Berlin will never agree about a Tuesday.

::: prompt Prompt 9: Clean the names
Here are all campaign, ad set and ad names. Our naming rule: [rule].
Give me a table with the old name, the proposed new name, and how sure you are. If something in the name is missing (country, date, audience), leave [?] and don't guess.
Tell me which reports or automatic rules might depend on the old names.
:::

**Good for:** the account you inherited.

**Catch it:** that final question. Renaming can break filters and rules that somebody built two years ago.

## People

::: prompt Prompt 10: Bad news, in five sentences
Write to [client]. The facts: [what happened, numbers, since when].
Sentence one says what happened. Then why, as far as we know. What we've done. What we don't know yet. When they'll hear from me again.
No "unfortunately", no "rest assured", no blaming the algorithm. If it was my mistake, say it was my mistake.
Then list the three questions they'll ask back, with short answers.
:::

**Good for:** pressing send before you've softened it into nothing.

**Catch it:** read it out loud. If it sounds like a bank, once more.

::: prompt Prompt 11: Ten minutes before the call
Use this project. The call with [client] is about [topic].
Give me: the three numbers they'll ask about, what we promised last time and whether we did it, one thing going well that they may not know, one decision I need from them today.
Half a page. If you don't know what we promised, say so.
:::

**Good for:** walking in calm.

**Catch it:** promises it can't find are promises you should look up in your notes.

::: prompt Prompt 12: What did we learn?
Read this month's changes, tests and results in the project.
Write down at most five things we know now and didn't know on the 1st. For each: the evidence, how sure we are, and what we'd do differently.
Then update the "what went wrong before" part of the client file and show me the new version.
:::

**Good for:** the next person on this account, who might be you in June.

**Catch it:** "lessons" that were already in the client file. Those don't count.

## The 12 tools I'd put around these

::: names
:::

## To hold and feed the prompts

::: tool claude
best: Long comparisons and honest arguments
how: A project per client, five skills shared by all of them
Claude is where the prompts live. Long tables, long documents and "check this against that" suit it well, and projects keep client A out of client B.
For a buyer with ten accounts, Free will be tight, since there are limits every five hours and every week. Pro is $20 a month. That's less than you bill for the time it takes to read this.
+ Projects and skills save the retyping
+ Good at saying "this doesn't match"
- Usage limits show up mid-afternoon
- Agrees with you too easily if you let it
overall: Overall, the desk everything else sits on.
:::

::: tool supermetrics
best: Big data pulls with a history
how: Prompt 6 with a full quarter of data
Supermetrics is where lots of agencies already get their numbers, and it connects to Claude. For prompts 6 and 8 you want months of data and plenty of columns, and that's its home ground.
Starter is two sources and one person, from $44 a month on the yearly plan. Two sources isn't a lot for this job.
+ Deep reporting data
+ Possibly paid for already
- Adds up with more sources
- Not for changing campaigns
overall: Overall, ask your boss if you already have it. You might.
:::

::: tool coupler
best: Putting shop or CRM numbers next to ad numbers
how: Prompt 8, from a sheet that updates on its own
Prompt 8 fails if the true number lives in somebody's head. Coupler.io collects ad costs and orders or deals in one table, on a schedule, and Claude reads that table.
It reads a stored copy, so nothing it does can disturb a campaign. $32 a month covers three accounts. After that comes $132.
+ Ads, shops and CRMs together
+ Can't break anything
- A big step to the second plan
- Fresh only as of the last refresh
overall: Overall, the referee for prompt 8.
:::

## To act on what comes out

::: tool markifact
best: Keeping clients apart, for real
how: A separate connection per client, read-only for the nervous ones
A project separates your notes. It doesn't separate access. Markifact can, since you decide which accounts a connection sees and if it can change anything.
You can also have approvals arrive in Slack, which helps when the person who says "do it" isn't you. It's $79 a month for one seat, so do the math per client.
+ Access limited account by account
+ Approvals where your team chats
- Credits to keep an eye on
- One seat on Pro
overall: Overall, the grown-up choice from about five clients.
:::

::: tool adkit
best: Drafts that wait outside the chat
how: Claude drafts on Thursday, I publish on Friday
AdKit has a setting where the agent can only make drafts. Then "do it" in a chat isn't the last step anymore. You open AdKit, look at the thing, and press publish.
I'd run prompt 4 on the drafts before that. Two checks, five minutes.
+ A real gap between AI and live ads
+ Nine ad platforms
- New projects allow publishing until you change it
- A trial and no free plan
overall: Overall, good for buyers who've been burned once.
:::

::: tool tiktokmcp
best: TikTok accounts with catalogs and GMV Max
how: The core version, with approval on for each change
TikTok's own server covers about 400 functions and shows up in Claude's marketplace. For deep TikTok work, third-party tools rarely go this far.
I didn't find a spending cap or an approval step in its documentation. So the brake is Claude's permission setting. Leave it on "ask".
+ The complete TikTok toolbox
+ Sign in without a developer account
- You bring your own brakes
- One platform
overall: Overall, for TikTok specialists. Generalists won't need 400 of anything.
:::

::: tool birch
best: Decisions that shouldn't wait for you or for Claude
how: Turning the third repeat of prompt 2 into a rule
If triage tells you the same thing three times ("pause ads over $60 without a sale"), it isn't a prompt anymore, it's a rule. Birch runs rules around the clock, and no AI has to be in the mood.
Automatic rules begin with the $99 plan. The $49 one doesn't have them, so don't buy the wrong one.
+ Works at 3 am
+ Does exactly what you wrote
- Also does exactly what you wrote
- Price follows your ad spend
overall: Overall, prompts for thinking, rules for reflexes.
:::

::: tool mango
best: Small clients on many platforms
how: Prompt 2 and prompt 4 across Meta, Google and LinkedIn in one go
Some clients spend $1,500 a month on three platforms, and you can't justify a big tool for them. Punchy Mango reads ten platforms from one connection in Claude, shows rejected ads, broken links and waste, and prepares changes you approve. Agency is $199 a month for 25 ad accounts.
You'll hit its limits fast on complex work. There are no bid strategies, no search terms, no customer lists, no A/B tests, and it looks back 90 days. There's one login, so your assistant can't have their own.
+ One place for the small accounts
+ A daily limit that only you can raise
+ Makes creatives as well
- Too simple for your biggest client
- No team roles
overall: Overall, for the long tail of your client list and not for the whale.
:::

## Creative

::: tool motion
best: Seeing prompt 6 in pictures
how: Its groups first, Claude's tags second
Claude works from your descriptions of the ads. Motion shows the actual videos with the results, sorted into groups. If both tell the same story, believe it.
The main plan has no public price, so somebody will want to schedule a call. (Use prompt 11.)
+ Clients understand it at a glance
+ Meta, TikTok, YouTube, LinkedIn
- Price only on request
- Needs volume
overall: Overall, for accounts with new ads every week.
:::

::: tool foreplay
best: Collecting examples for prompt 7
how: A board per client, with a note on each ad about why it's there
A creator understands three example videos faster than any brief. Foreplay keeps them, even after the original ad is gone, and has brief templates.
$49 a month for one person. Teams jump to $215.
+ Saved ads don't vanish
+ Makes briefs quicker
- That jump
- Boards turn into attics
overall: Overall, worth it if you brief more than two videos a month.
:::

## Clients

::: tool agencyanalytics
best: Reports that leave without you
how: Numbers from here, three sentences from Claude on top
Clients want the same report each month, with a logo, on time. AgencyAnalytics does this for $20 per client a month, billed yearly. You add the part that matters: what happened and what's next. Prompts 3 and 8 give you most of that.
+ Same price for each client, easy to pass on
+ Clients can look by themselves
- Yearly commitment
- Doesn't replace the explanation
overall: Overall, stop making slides.
:::

::: tool loom
best: Bad news with a face
how: Prompt 10 as notes, then two minutes on camera
Some messages land better when they can hear you. Use prompt 10 for the order of things, then record yourself with the account on screen. The free plan has 25 videos of up to five minutes.
Truly bad news still gets a phone call.
+ Faster than a meeting
+ Free to start
- You'll record the first one four times
- Not every client clicks
overall: Overall, an underrated way to keep a client.
:::

## What I'd set up this week

Monday: one project, one client, **prompt 1**. Nothing else.

Tuesday to Thursday: **prompts 2 and 3** each morning, checked by hand. Fix the thresholds until it stops telling you about nothing.

Friday: save both as skills. Then **prompt 4** before the next launch.

As for tools, **Claude** plus one source of data is enough for a month. **Supermetrics** if it's there already, **Coupler.io** if the shop numbers matter, **Punchy Mango** for a handful of small accounts. If several people approve, **Markifact**. If you want a wall, **AdKit**. And when a prompt becomes a habit, give it to **Birch**.

If a client asks how you keep an AI from spending their money, there's a post on [giving an AI agent safe access to an ad account](/blog/how-to-give-an-ai-agent-safe-access-to-your-ad-account).

I don't think prompts will replace media buyers, and I also don't think that's the interesting question. What changes is what a client pays you for. Comparing two tables was never worth $90 an hour. Knowing that the client's best product is about to go out of stock, because you called and asked, still is.

That's nine minutes. Good luck on the call.
