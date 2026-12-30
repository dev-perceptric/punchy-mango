---
title: How to get a weekly ad report from ChatGPT
keyword: weekly ad report chatgpt
kind: How to
live: 2027-02-06T07:58:00Z
desc: Get a weekly ad report from ChatGPT that writes itself. Connect your ads, test the prompt, schedule it, plus 13 tools and what to do when a task skips the data.
---
Every weekly ad report I've ever seen has the same life story. In week one it has charts and a color code. In week three it's a table. In week six someone writes "same as last week, more or less" and by week eight it's gone, and nobody asks where it went.

The report isn't hard. It's just boring, and it comes back every seven days. That makes it a perfect job for ChatGPT, which doesn't get bored and can run a task on a schedule now.

But there's a trap. If you only tell ChatGPT "send me a weekly report about my ads", it'll happily agree, and it has no idea what's in your ad account. You need three things in a row: a connection to your ads, a prompt that gives you the same report every time, and *then* the schedule. Most people start with the third one.

We'll do them in the right order. It should take you around 40 minutes, once. Below that are 13 tools that can bring the numbers in, including a few that skip ChatGPT and just send you the report.

## Who's the report for?

I'll use Juniper Row, a houseplant subscription. One plant a month, $29, in a box with holes in it. I invented them, plants included.

They run Google and Meta ads for about $420 a week. Two people work there. Ines does the ads and Ola does everything else, like watering 600 plants. Ola's the reader.

And Ola has exactly two questions. *Is it working? Do I have to do anything?*

So before you connect anything, write down who reads your report and what they'd ask you in the hallway. That's your table of contents. If a number doesn't answer one of those questions, it stays out, even if it's a really good number and you're proud of it.

## Get your ads into ChatGPT

ChatGPT reads your ad account through a plugin. (They used to be called apps, and before that connectors. I've stopped getting attached.)

1. **Open Plugins** in the sidebar of ChatGPT.
2. **Search for a tool** that reads your ad platforms. There's a list further down.
3. **Install it and sign in,** then connect your ad accounts. Some tools do that part on their own website.
4. **Set the permission to read only.** Go to **Settings**, then **Plugins**, and open the plugin's permission. "Allow read-only tools" means that it can look at things without asking, and has to ask before it changes anything.

Number 4 matters more here than in a normal chat. A scheduled task that needs your approval stops and waits. If you've picked "Always ask", your report could be sitting there on Monday morning asking you if it may please read the report.

For a longer version of this part, I've got a post on [connecting Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt).

## Write the report once, by hand

Now open a normal chat. Don't schedule anything yet. You're writing a recipe, and you want to taste it first.

::: prompt My weekly ad report
Use @[name of plugin]. Read my [Google Ads and Meta Ads] accounts.

Period: the last full week, Monday to Sunday. Compare it with the week before and with the average of the 4 weeks before that. Write the exact dates at the top.

Write it for [Ola], who doesn't know ad words. Under 200 words, in this order:

1. ONE SENTENCE: was it a good week, a normal week or a bad week?
2. THREE NUMBERS, for each platform and in total: money spent, [new subscribers], cost per [new subscriber].
3. WHAT CHANGED: only things that moved by more than 20% AND have at least [10] sales behind them. If nothing did, write "Nothing worth talking about."
4. TO DO: at most two things, with who does it. "Nothing" is a good answer.

Rules:
- If you can't read an account, say so in the first line and stop. Never estimate or use older numbers.
- Google and Meta may both count the same sale. Remind me of that in one short line next to the total.
- Don't change anything in my accounts.
:::

The most important line is the one about not being able to read an account. An AI that can't reach your data may still want to be helpful. You'd rather have a report that says "I couldn't open Meta" than a lovely one about nothing.

And I'm quite attached to "Nothing worth talking about". Small accounts jump around. Juniper Row gets around 16 new subscribers a week, so going from 16 to 13 isn't a crisis. It's a Tuesday. If your report explains every jump, you'll spend your life fixing weather.

## Check it with a boring method

Before you trust it, open Google Ads and Ads Manager, choose the same dates, and compare spend and conversions by hand. Once.

If they don't match, it's usually one of these:

- **The dates.** "Last week" can start on Sunday or Monday, or mean the last seven days.
- **The time zone** of the ad account isn't yours.
- **What counts.** Meta's "results" could be add-to-carts. Say exactly which conversion you mean.
- **Late sales.** Someone clicks on Sunday and buys on Wednesday, and the sale gets added to Sunday later. So last week always looks a little worse on Monday morning than it'll look on Friday.

The last one is why I'd send the report on **Tuesday**. Everyone wants it on Monday. Monday's too early, and nobody reads anything on Monday anyway.

::: chat Sample chat with made-up numbers
You: You say $57 per new subscriber on Meta. Ads Manager says $41.
ChatGPT: I counted purchases. Which column are you looking at?
You: Results. Oh. That’s set to “initiate checkout”.
ChatGPT: Then both are right, and they’re answering different questions. 4 people paid and 6 started to pay, with $228 and $246 in the two date ranges. Your range includes today. Shall I always use purchases and full days?
You: Yes. Put it in the prompt so we never talk about this again.
:::

## Put it on the calendar

If the report was right twice, schedule it. You can simply write "do this every Tuesday at 8 am" in the same chat, or do it by hand:

1. **Click Scheduled** in the sidebar on the web.
2. **Click New task.**
3. **Paste the full prompt,** with the plugin's name in it. Not "the report from before".
4. **Choose weekly, Tuesday, and a time.**
5. **Look at the notifications.** Under **Settings**, then **Notifications**, you can get a push, an email or both when it's done.

Some small print from OpenAI's help page that you'd otherwise find out the hard way:

- **How many you can have.** Three active tasks on Free and Go, five on Plus, ten on Business, 15 on Pro.
- **When it runs.** On Free you choose a part of the day, like the morning. With a paid plan you choose the time, and it may start a few minutes before or after.
- **It uses up your allowance.** Each run counts like you'd asked it yourself.
- **It can stop by itself.** If you don't look at a task for long enough, it may get paused. The same goes if you archive or delete its chat.
- **Files in a project are out of reach.** So don't put your targets in a project file and hope. Write them in the prompt.

One thing that I can't promise you. OpenAI says that scheduled tasks can use supported apps, and names Gmail, Slack and GitHub as examples. It doesn't say which *ad* plugins are supported. So schedule a test for ten minutes from now, close the tab and see what you get. If it says "I couldn't read your account", you've just been saved by your own rule.

In that case you've got two ways out. Open the chat on Tuesday and send the prompt yourself (15 seconds, honestly not a tragedy). Or let one of the tools below send the report without ChatGPT.

## Give it a memory

After a month, you'll want to know if that thing you did in week two helped. ChatGPT only knows if you tell it, so I'd keep a tiny diary in the same chat. One line for each change.

::: prompt The Friday line
Add this to our log, with today's date: [what I changed, on which platform, why].

In every weekly report from now on:
- Check the log for changes that are 14 to 21 days old.
- For each one, write one line: what I changed, the numbers for the 2 weeks before, the numbers for the 2 weeks after, and "better", "worse" or "can't tell".
- Use "can't tell" if there are fewer than [20] sales on either side.
:::

When you make the task, choose to use the same chat for every run, if you see that option. Then the log and the reports live in one place.

## 13 tools to get the numbers from

I read what each company writes about its own connection and reports. I haven't run a weekly report through any of the 13, so do the ten-minute test with yours.

::: names
:::

## Plugins that mostly read

::: tool windsor
best: One ad platform and no budget for reports
how: Google only, free, every Tuesday
Windsor.ai has a plugin that brings your ad data into ChatGPT, and even smaller ones for just Google Ads or just Facebook Ads. After a 30-day trial, the free plan has one source with one account.
Juniper Row has two platforms, so it'd be $19 a month for three sources. That's still less than one plant.
+ Free if you're on one platform
+ Hundreds of sources for later
- It brings numbers, the thinking is up to your prompt
- You connect everything on their site first
overall: Overall, the first one I'd try for this.
:::

::: tool hypd
best: A report that also knows what the competitors do
how: One extra line at the end, "did anything change in the market?"
HYPD starts out read-only, which is what you want for something that runs while you're asleep. It covers Google, Meta, Microsoft and LinkedIn, plus Analytics and Search Console, and it adds keyword data and competitors' ads.
The free plan has one account and a limit for each day. A weekly report doesn't need much.
+ Can't change anything unless you switch it on
+ Explains a bad week better than your own numbers can
- One account for free, then $19.99 a month for three
- No TikTok or Pinterest in the plugin's listing
overall: Overall, a good pick for the "why" part of the report.
:::

::: tool supermetrics
best: Companies where Supermetrics is already there
how: The same definitions as in the finance report, finally
If your company has it, somebody has already decided what counts as a conversion. Use that. Nothing ruins a meeting like two reports with two numbers.
Its plugin has access to the sources in your account. It can change campaigns now as well, so keep it on read only.
From $44 a month, paid yearly, for two sources.
+ One truth for the whole company
+ Lots of sources
- One user on the smallest plan
- Too much money for only this
overall: Overall, great if it's paid for already.
:::

::: tool databloo
best: Reading and nothing else, ever
how: Asking for the week as a one-page summary
Data Bloo can only read. That isn't a setting, it's how it's made. It works with ChatGPT and Claude, and can make summaries, dashboards and slides out of your numbers.
One account's free. Up to ten accounts cost $24.99 a month when you pay yearly.
+ Safe to schedule
+ Slides, if somebody insists on slides
- Free is one account and one user
- Won't help you with the to-do part
overall: Overall, for careful people, very comfortable.
:::

::: tool insightfulpipe
best: Switching off everything except reading
how: All write actions off, for both accounts, before the first run
InsightfulPipe lets you decide per action what an AI may do. So you can be sure the Tuesday robot only looks. If you'd like it to pause things in your daytime chats, you can turn that on later.
Starter is $29.99 a month for eight accounts.
+ A real switch, and not a promise in a prompt
+ Eight accounts are plenty
- Long lists of actions
- No free plan, only a trial
overall: Overall, the control freak's choice (I say that with love).
:::

## Plugins that read and then help you fix it

::: tool paidsync
best: A free report on more than one platform
how: Four or five tasks each Tuesday, and the rest for repairs
PaidSync has 100 free tasks a month over 14 platforms. A weekly report for Google and Meta should fit in there with lots of room to spare.
When the report says "to do: pause this ad", you can do it in the same chat, after you've read the report with open eyes.
+ Both platforms for free
+ Google Analytics is included
- After free comes $99 a month
- It can change things, so check your permission
overall: Overall, the best free deal for Juniper Row.
:::

::: tool adspirer
best: Reports with a plan for next week
how: Asking for the report, then "draft the two things from the to-do list"
Adspirer covers Google, Meta, TikTok, LinkedIn and more, and works on every ChatGPT plan. You've got 15 free tasks a month. Two platforms every week would use up at least eight.
Look for "Adspirer Advertising Agents" in the directory. There's an older one with a similar name.
+ Works with a free ChatGPT account
+ Strong when the report turns into work
- 15 tasks are gone quickly
- Plus is $40 a month when paid yearly
overall: Overall, better if you also build campaigns, a bit much for only reporting.
:::

::: tool mango
best: Finding out what's broken next to what's good
how: The weekly prompt, plus "any rejected ads or links that don't work?"
In a chat, Punchy Mango can show how your campaigns did on ten platforms over the last 90 days, and point at waste, broken links and rejected ads. If you want something fixed, it prepares that and waits for your yes.
For a weekly report it has gaps. Results stop at campaign, ad set and ad, so "which age group?" stays a mystery. It has no dashboard and no report by email. You need a Business, Enterprise or Edu plan to add it to ChatGPT by its link.
And if you're on the free plan and don't use it for 14 days, it disconnects your ad accounts. A weekly report would keep it awake.
+ Finds problems that numbers don't show
+ One platform or ten, same prompt
- No results by age, place or keyword
- One ad account for free, so not both of Juniper Row's
overall: Overall, good for the to-do part, and too thin if you love details.
:::

## Reports that don't need ChatGPT

::: tool swydo
best: Sending clients a report that looks like one
how: Tuesday at nine, with two sentences from me on top
Swydo makes branded reports from more than 40 sources and sends them on a schedule. That's a scheduler that was built for reports, so it won't wonder if your plugin is supported.
There's also a $26 plan for asking about your data in ChatGPT or Claude. Scheduled reports are in Pro, from $62 a month paid yearly.
+ Reliable for paying clients
+ You can do both, chat and report
- A lot for two people and some plants
- Two plans that are easy to mix up
overall: Overall, for agencies this is the serious answer.
:::

::: tool porter
best: A free live page that you can always open
how: A page with Ola's three numbers, bookmarked on her phone
Porter Metrics puts Google, Meta and others in one report, and you can also ask about them from ChatGPT. Three accounts are free, with 30 days of history.
Thirty days is a problem for my prompt, though. "The 4 weeks before that" needs 35 to 42 days. Change it to three weeks, or pay $15 per account.
+ Two platforms, zero dollars
+ Numbers don't depend on a chat
- Short memory on the free plan
- Their guide asks for a paid ChatGPT plan
overall: Overall, a nice safety net under your scheduled task.
:::

::: tool twominutereports
best: People who live in Google Sheets
how: The sheet refreshes early on Tuesday, and I read it with coffee
Two Minute Reports fills a Google Sheet or a dashboard on a schedule, and it has a connection to ChatGPT as well. If your report has looked like a spreadsheet since 2015 and everyone's happy, keep it and let this fill it in.
It's $97 a month, or $81 if you pay for the year.
+ Your old sheet can stay
+ Very detailed data
- Expensive for a small business
- No free plan
overall: Overall, for people who make lots of reports. Ines makes one.
:::

::: tool coupler
best: A small table you refresh yourself
how: Seven days, all campaigns, one click on Tuesday
Coupler.io moves data from over 400 apps into sheets, dashboards or an AI chat. On the free plan you've got one account and you press the refresh button yourself.
So it's not automatic for free. It's a very small chore instead of a small chore. Starter's $32 a month with three accounts.
+ Connects with nearly everything
+ Great when ads have to meet sales data
- Free plan doesn't refresh by itself
- It takes a while to set up the first time
overall: Overall, worth it if your report has more in it than ads.
:::

::: tool adzooma
best: People who don't want to write any prompt at all
how: Letting the free monthly report come in, and seeing if I miss the weekly one
Adzooma looks at Google, Microsoft and Facebook ads and writes the report itself. It's monthly for free, and weekly on Silver at $69 a month.
I put it last because it isn't yours. You can't tell it about Ola. But a finished report that comes is better than a perfect one that you never set up.
+ No setup worth mentioning
+ Alerts, too
- Weekly costs $69
- Same report for everybody
overall: Overall, the lazy choice, and sometimes that's the right one.
:::

## When Tuesday's report is strange

- **It's empty or very general.** The plugin wasn't used. Put its name in the first line, with the @.
- **It didn't come.** Open Scheduled and see if the task is paused or waiting for an approval.
- **The numbers look like last week's.** Check the dates at the top. That's why they're there.
- **It gets longer every week.** They do that. Remind it about the 200 words.
- **Everything is "significant".** Raise the 20% to 30%.

## My pick for you

- **One ad platform:** **Windsor.ai** on the free plan.
- **Google and Meta, and no money for it:** **PaidSync**.
- **You want to be sure nothing changes:** **Data Bloo** or **InsightfulPipe**.
- **A client pays you for it:** **Swydo**, and keep ChatGPT for your own questions.
- **You keep forgetting to look at your ads at all:** **Adzooma**.

I think the weekly report as we know it will go away. If you can ask at any moment, why wait for Tuesday? What stays is the short message that says "hey, look at this one thing". So get your prompt used to writing that, and to being quiet in the weeks when there isn't one.

Say hi to your Ola from me.
