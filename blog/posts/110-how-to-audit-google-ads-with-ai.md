---
title: How to audit Google Ads with AI
keyword: audit google ads with ai
kind: How to
live: 2027-01-31T15:17:00Z
desc: A Google Ads audit you can do in an afternoon, in the right order, with prompts to copy, a fix list to approve, and 12 tools that find what you'd miss.
---
Any AI will find you 40 problems in a Google Ads account. It's very proud of all 40.

Four of them matter. Maybe five. The rest is stuff like "this ad group has only two headlines about price", and if you spend your afternoon on that, you've polished the doorknob of a house with a hole in the roof.

So the skill in an AI audit isn't finding things. It's putting them in order, and getting from "that's a problem" to a fix that somebody has approved.

That's how I've set this up. First the numbers that everything else depends on, then the money, then the small stuff. At the end you'll have one short list with a yes or a no next to each line. I've put the prompts in, and there are 12 tools at the bottom that are good at different parts of it.

Set aside an afternoon. And let's agree on one rule: today we look, and we don't fix anything until the end.

## The account on the table

I need an account to pick on, so I made one up. Simmer repairs hot tubs in and around Spokane. Two vans, four people, $3,000 a month in Google Ads. They get calls and form requests. Lately it feels like fewer good ones, and nobody can say why.

(If you own a hot tub repair company in Spokane, I'm sorry. This isn't about you.)

## Before the AI sees anything, write down one number

How many real jobs did you get from Google last month? Not from the ads screen. From your calendar, your invoices, whatever you've got.

Simmer had 19.

Keep it on a piece of paper. An AI that audits an account only knows what the account says about itself, and accounts lie. They don't mean to. They just count whatever somebody told them to count in 2023.

You'll also want read-only access for this part. In Google Ads, that's under Admin and then Access and security. An audit that can't change anything is one that you can run without holding your breath.

## Part 1: Is the counting right?

Everything else is built on this. If the conversions are wrong, then the cost per lead is wrong, the bidding is learning the wrong lesson, and the AI's "top campaign" could be your worst one.

::: prompt Check the conversions first
Only read, don't change anything.

List every conversion action in this Google Ads account. For each one:
- its name, and what the customer did when it counts
- is it primary or secondary?
- does it count every time, or once per click?
- how many did it record in the last 30 days, and when was the last one?

Then tell me:
1. Which of these aren't a real lead, like a page view or a click on a button?
2. Could the same lead be counted twice, for example by a Google Ads tag and an imported Analytics event?
3. Is there an action that suddenly stopped or doubled?

Put a [CHECK] next to anything you're guessing.
:::

A bit of background, because the words are confusing. **Primary** actions show up in the "Conversions" column and Google's bidding goes after them. **Secondary** ones are only for watching. So a page view set to primary means you're paying Google to find people who like looking at pages.

At Simmer the ads screen says 61 conversions. The paper says 19. It turns out that "visited the contact page" is primary. There's your first finding, and it's worth more than the other 39 together.

While you're there, look at auto-tagging in the account settings. If it's off, it gets hard to connect a click with what happened afterwards.

## Part 2: Where did the money go?

Now the spend. You want it cut in four ways, and you want them next to each other.

::: prompt Follow the money
Use the last 90 days. Only read.

1. Campaigns by spend, with real leads and cost per lead. Leave out the conversion actions we just called not real.
2. The 30 search terms that cost the most. Mark each one: wants to buy, wants to learn, wants something else.
3. Spend by hour and day of the week, next to leads.
4. Spend by place. Did we pay for clicks from people outside our area?

End with one sentence for each: "about $X in 90 days went to ___".
:::

**The search terms** are usually the best twenty minutes of the whole day. "Hot tub repair near me" is a customer. "How to fix hot tub error code" is a person with a screwdriver. "Hot tub hotels" is somebody planning a nice weekend, and Simmer paid for the click.

You'll find them yourself under Campaigns, then Insights and reports, then Search terms. Google leaves out terms that very few people searched for, so the list never adds up to your total spend. That's normal, and a good AI should tell you so.

**The place** is a sneaky one. Google's default location setting reaches people who are in your area *or* have shown interest in it. For a hotel that's great. For two vans it means somebody in Florida, reading about Spokane.

## Part 3: Who switched that on?

Accounts pick up settings like a coat picks up cat hair. Nobody remembers doing it.

Go through these with your AI, or by hand, since it's only a few screens:

- **Auto-apply.** Google can apply some of its own recommendations without asking. On the Recommendations page there's a place to see which types are on, and a history of what's been done. It can include new keywords, so look.
- **Search partners.** On by default for search campaigns.
- **Location options.** See above.
- **Old bid targets.** A target that made sense at $90 per lead when a repair cost $400.
- **Users.** Who's still in there? Your old agency? An intern called Brad?

Then ask about the past. The change history goes back up to two years and shows who did what.

::: prompt What changed before it got worse
Our leads got worse around [month]. Look at the change history from four weeks before that until two weeks after.

List every change in order: date, who or what made it, old value, new value.
Mark the ones that Google made automatically.
Then tell me the two most likely suspects, and how sure you are. If the timing doesn't fit, say so.
:::

Be careful with this one. A change that happened before a drop isn't automatically the reason. It could've been the weather. (With hot tubs, it's really often the weather.)

## Part 4: The page and the ad

Now you may look at the ads. Are any rejected? Do the links work? Does the ad promise something that the page doesn't mention?

Do this part on your phone and with your thumb. Search for your service, find the page, fill in the form. I'd put money on you finding something in the first three minutes. A form with 11 fields, a phone number that isn't clickable, a chat bubble sitting on top of the send button.

No ads tool sees that chat bubble. That's why there's a website recorder in the list below.

## About that optimization score

Google gives you a number from 0 to 100% and it looks exactly like a school grade.

It isn't one. It's an estimate of how well the account is set up to do what Google thinks it can do, and it also moves when you *dismiss* a recommendation. So you can raise it by saying "no thanks". I find that quite relaxing.

Use the recommendations as ideas. If an AI audit starts with "your optimization score is 71%, let's get it to 100", it has misunderstood who it's working for.

## Part 5: From 40 problems to a list with five lines

This is where most audits die. You get a beautiful 14-page document, everyone says wow, and in June the hotel weekend people are still clicking.

::: prompt Turn it into a fix list
Take everything we found and make a table with a maximum of 7 rows, sorted by money.

Columns:
- What's wrong, in one plain sentence
- About how much it costs per month (write "unknown" if you can't say)
- The exact fix, with the old value and the new value
- Can it be undone, and how?
- What could go wrong
- Do it in: chat / Google Ads / website

Don't change anything. I'll answer each row with yes or no.
:::

::: chat Sample chat with made-up numbers
Claude: Row 1: "Visited contact page" is a primary conversion. Fix: set it to secondary. Row 2: about $210 a month on searches for hotels and parts. Fix: six negative keywords. Row 3: ads also reach people interested in Spokane. Fix: change to presence only.
You: Row 1 yes. Row 2 yes, but not the word "parts", we sell some. Row 3 yes, next Monday.
Claude: Got it. Row 1 changes what the bidding learns from, so expect one or two uneven weeks. I'd leave the bid target alone until it settles.
:::

See what happened in row 2? The AI wanted to block "parts". It's a sensible idea, and it would've cost Simmer a bit of business, because it can't know what's on the shelf in the garage. That's why you're the one with the yes.

And spread it out. If you change the counting, the keywords and the location in the same hour, you'll never know which one helped. Start with the counting, wait, then the money.

Write the date next to every yes. In three months you do this again, and it'll take an hour.

## 12 tools for the audit

I've sorted them by what they're good at. The facts come from the companies' websites and guides. The opinions are mine, and I haven't let all twelve loose on the same account to see who wins.

::: names
:::

## Finds the problems for you

::: tool trueclicks
best: A full check without paying anything
how: Starting here, and bringing its top ten into the chat
There are more than 150 checks, they run by themselves, and you see what fails. Up to $50,000 a month in ad spend it's free, so Simmer could use it until they own a hundred vans.
You can also ask about the results from ChatGPT or Claude. The checking is done by code and the AI only explains it, and that's the right way around for math.
Fixes in Google Ads go through a dry run before they're real.
+ Everything included for free
+ Finds dead landing pages
- Lots of checks means lots of small stuff to ignore
- It isn't really made for Meta
overall: Overall, the obvious first step, and for some accounts the only one.
:::

::: tool adalysis
best: People who audit accounts every week
how: Letting it repair broken links by itself and nothing else
Adalysis has over 100 checks, and for a lot of them you can choose what should happen when something fails. It fixes it, writes it down, and you can take it back.
So your audit slowly turns into a thing that runs in the background. I think that's the grown-up version of what we're doing today.
It costs $149 a month up to $50,000 in spend, with everything in it. 30 days are free, which happens to be enough for one really good audit.
+ Checks can fix themselves, with an undo
+ Very strong on ad tests
- A lot of money for one small account
- The screens take some getting used to
overall: Overall, great for freelancers and agencies, and too much for two vans.
:::

::: tool adzooma
best: Getting a grade and a few tips without learning anything
how: Connecting it before lunch and reading it after
Connect Google, Microsoft or Facebook ads to Adzooma, and you get a score and some things to improve. The free plan makes one report a month and lets you set three alerts.
It's simple. You'll outgrow it if you like details, and you'll be thankful if you don't.
Some of the tips are hidden until you pay, so don't take the free list as the whole truth.
+ Free and quick to read
+ Covers three platforms
- Not everything shows up on the free plan
- Suggestions stay on the surface
overall: Overall, a check-up for people who'd never do a check-up.
:::

::: tool opteo
best: Going from problem to fix in one click
how: Ten suggestions on Friday, with a reason for every no
What I've called the fix list is basically Opteo's whole product. It studies the account, and gives you prepared changes with the evidence next to each one. You press the button or you don't.
You'll still want to do part 1 by hand. A suggestion based on wrong conversions is a wrong suggestion, only faster.
$129 a month gets you ten accounts and $25,000 in spend.
+ The evidence is right there
+ Hardly any time between seeing and fixing
- Too expensive for a yearly check
- Clicking yes gets a little too comfortable
overall: Overall, the best fit if the audit isn't your problem, but doing something about it is.
:::

## Answers your questions

::: tool mango
best: Finding tracking and link problems, then approving the fix in the same chat
how: Parts 1, 4 and 5 here, and the search terms somewhere else
Ask Punchy Mango what's wrong and it looks through up to 90 days for rejected ads, broken links, tracking that doesn't work and money that goes nowhere. Then it lines up the changes, and each one waits until you've said yes.
I have to be clear about the gap, because this is a Google audit. There's no search terms report, no way to add negative keywords, and bid strategies are off the table. So part 2 needs TrueClicks, groas or the Google Ads screen.
If you also run Facebook or Microsoft ads, the same chat can go through those afterwards. There the gap matters a lot less.
+ Explains problems in normal words
+ Every fix is a yes or a no
+ Free to try with one account and 15 tasks a month
- Blind to search terms
- Can't rewrite an ad that's already live on Google
overall: Overall, half of this audit, done nicely. Bring a second tool for the other half.
:::

::: tool groas
best: One serious audit without a subscription
how: Buying $10 of credit and asking the hard question about brand searches
groas lives and breathes Google Ads. It begins in read-only mode, tells you what a job will cost before it runs, and there's no monthly fee, so you can pay for an audit and leave.
When you're ready for the fixes, it can block bad searches and change bids, and most things can be undone.
Ask it how much of your "success" is people who typed in your own name. It's a rude question and you should know the answer.
+ You pay per job
+ Goes deep on Google
- Guessing the total cost ahead of time is tricky
- On personal ChatGPT plans it's limited
overall: Overall, the one I'd pick for a one-time deep look.
:::

::: tool notfair
best: Checking later if the fix did anything
how: Asking about my five changes again in three weeks
Everybody audits. Almost nobody comes back. NotFair looks at a change afterwards and tells you if things got better, and on Google Ads it can undo it if they didn't.
You approve each change in the chat. The free plan has 300 operations a month and two ad accounts, which covers an account like Simmer's.
+ Goes back to old decisions
+ The free plan is big enough for an audit
- After that it's $99 a month
- Two people asking all day will run through 300
overall: Overall, strong at the step that everyone skips.
:::

::: tool googlemcp
best: Developers who want the raw data and nobody in between
how: Asking my AI for a list of every conversion action with its settings
This is Google's own free server. It answers extremely detailed questions, because it can read nearly everything in the account. No checks, no opinions, no score.
It can add negative keywords, and you can test that with a dry run. It can't edit campaigns or budgets, so for an audit it's pretty safe.
You'll need a Cloud project and somebody who enjoys setting those up.
+ Free, and straight from Google
+ Nothing goes through another company
- You have to know what to ask
- Setup is a job for a developer
overall: Overall, a wonderful flashlight. You still have to know where the hole in the roof is.
:::

::: tool optmyzr
best: Finding out who changed what in a busy account
how: Starting with "what happened in the two weeks before the drop?"
Optmyzr can read the change history and put it next to the results, so it's the best match for part 3. You can use it from ChatGPT too.
Fixes become requests that somebody has to approve. In a team of six that's gold. For Simmer it would be one guy approving himself.
Prices go by ad spend, and there are 14 days to try it without a card.
+ Good at the "why did it drop?" question
+ Proper approvals for teams
- You need to look up your price with a slider
- Made for people whose job title includes PPC
overall: Overall, for accounts where more than two people have the password.
:::

## Fixes and double checks

::: tool googleads
best: Seeing it with your own eyes
how: Search terms, conversion summary, auto-apply, in that order
Google Ads has every number that the others are reading. For the places I've named above, the screens are fine and they're free.
There's Ask Advisor too, an AI helper that's still in beta. It's handy for "where do I find...". For "should I spend more?", remember who you're asking.
+ Nothing to connect
+ All the settings, including the ones tools can't see
- Its advice leans toward more
- You can click for an hour without getting anywhere
overall: Overall, do at least part 1 in here. It sticks better.
:::

::: tool googleadseditor
best: Fixing 60 things without 60 clicks
how: Having the AI write a spreadsheet, and importing it as proposed changes
If your list includes "change the link on 60 ads", don't do that in a chat and please don't do it by hand. In Google Ads Editor you import the file, see old next to new, and post it when it looks right.
Until you post, nothing has changed. So it's a safe place to look at a fix the size of a phone book.
+ Free
+ Great for big, boring repairs
- It's a program you install, with a learning curve
- Finds errors, not bad ideas
overall: Overall, the toolbox for after the audit.
:::

::: tool clarity
best: The part of the audit that isn't in Google Ads
how: Five recordings of people on phones who didn't fill in the form
Clarity records what visitors do on your site and makes heatmaps, and Microsoft gives it away. If 200 people clicked and 6 filled in the form, this is where you'll see the other 194 giving up.
It's also a mood killer. Watching a stranger tap a button four times that isn't a button hurts a little.
+ Free, and there's no bigger plan to sell you
+ Finds problems that no ads tool can
- Starts recording on the day you install it, not before
- You'll have to mention it in your privacy notice
overall: Overall, install it today, even if the audit is next month.
:::

## Which one would I start with?

- **You want it free and today:** **TrueClicks** plus the **Google Ads** screens.
- **You'd rather ask questions than read reports:** **groas** for Google only, **Punchy Mango** if you've got other platforms and can handle search terms yourself.
- **You find things and never fix them:** **Opteo**.
- **You do this for clients:** **Adalysis**, or **Optmyzr** if several people touch the accounts.
- **People click and don't call:** **Clarity**, before anything else.

If you haven't connected your account to an AI yet, [how to run Google Ads with Claude](/blog/how-to-run-google-ads-with-claude) has the setup.

My guess is that the "find 40 problems" part becomes worthless pretty soon, because everyone can do it for free. What stays valuable is somebody who says "these three, in this order, and leave the rest."

That can be you. You've got the piece of paper with the 19 on it, and none of the tools do.
