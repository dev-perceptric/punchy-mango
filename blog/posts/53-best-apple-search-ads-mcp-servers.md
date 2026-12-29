---
title: 12 best Apple Search Ads MCP servers in 2027
keyword: best apple search ads mcp server
kind: Best tools
live: 2027-01-13T05:03:00Z
desc: 12 MCP servers that connect Apple Search Ads to ChatGPT, Claude or Cursor, what each can read and change, and which are ready for Apple's new API.
---
Type the name of your own app into the App Store. There's a decent chance the first thing you see is somebody else's app, with a little "Ad" label on it.

That's why so many app makers end up on Apple Search Ads. At first it's defense. You buy your own name, it's cheap, you feel better. Then you add a few keywords, and a few more, and one day you've got 400 of them and you couldn't say which ten are paying for the rest.

That's a list problem, and an AI loves a list. Connect your account to ChatGPT or Claude, and "which keywords brought taps and no installs?" is one sentence instead of an evening.

The choice of tools is small, though. Lots of ads tools support Meta, Google and six others and then quietly leave Apple out. I found 12 whose own pages say they do Apple, and I've read those pages so I can tell you which ones can add a keyword and which ones can only report on it.

(Apple calls it Apple Ads these days. Everyone still searches for the old name, so I use both.)

## So what is an Apple Search Ads MCP server?

It's the piece between your Apple Ads account and your AI app. The AI can't open Apple Ads by itself. The server gives it a set of things it's allowed to do there: read a report, look up a bid, maybe add a keyword.

I couldn't find an official one from Apple. So every server here belongs to another company or to a developer on GitHub, and you're trusting them with your account.

## One date to know before you pick

Apple has a new way for tools to connect, the Apple Ads Platform API. The old one, called the Campaign Management API, shuts down on **January 26, 2027**. A tool that still uses the old one after that day has nothing to talk to.

Four of the twelve say in writing that they're on the new one or handle the move for you: Opus Growth, Markifact, and both of the GitHub projects. With the others, send a quick message to support before you pay.

You'll also find older free servers on GitHub that only know the old API. I left those out. No point falling in love with something that has two weeks left.

## What I looked at

- **Search terms and keywords.** This is a search platform. If a tool can't show what people typed, it's missing the main part.
- **Can it change things, or only read?** Both are fine. You just don't want to find out after paying.
- **How you sign in.** With some you press "Sign in with Apple". With others you make a key and copy three IDs, which takes maybe ten slow minutes.
- **What it knows after the install.** Apple tells you someone installed. It doesn't tell you they canceled the trial. A few tools connect that part.
- **How it stops mistakes.** Bids go up quickly when nobody asks "are you sure?"

## The 12 best MCP servers for Apple Search Ads

Here are the best MCP servers for Apple Search Ads:

::: names
:::

::: tool opusg
best: Running all of Apple Ads from a chat
how: A Monday search term check, with the bad ones added as negatives
If I had to name the most complete one, it's Opus Growth. Search terms, impression share, how popular a keyword is, keyword ideas, negatives, Search Match, product page versions, budget orders... it's all in its guide.
It can place ads in all four spots: search results, the Search tab, the Today tab and product pages. It also does ads in Apple Maps for the US and Canada, which I'd forgotten was a thing.
You sign in with Apple, so no keys. New campaigns are paused. And a budget can go up 50% at most per change, and never more than double in a day.
One limit is Apple's own: daily impression share only goes back 30 days. So ask for it regularly if you care about it.
+ Says it's on Apple's new API
+ Search terms and negatives in the same place
+ No key to create
- $49 a month after the trial week
- Doesn't know which subscribers stayed
overall: Overall, my first pick for anyone who wants to manage Apple Ads and not only look at it.
:::

::: tool adpilot
best: Solo developers with a subscription app
how: "Which keywords cost more than they earned back?"
AdPilot only does Apple Ads, and it's happy that way. It joins your ads with RevenueCat, so the question isn't "how many installs?" but "did that keyword make money?"
It has a tool for wasted spend, one for campaigns that don't deliver, and one I really like: after a change, it goes back and tells you if it helped, hurt, or if nobody can say yet. "Nobody can say yet" is such an honest answer.
You set the borders: a monthly maximum, a highest bid, words it may never touch. Inside those borders it makes changes right away. So set them tight, then loosen them.
+ Checks if its own changes worked
+ Free for one app, read-only
+ Many changes can be rolled back
- Doesn't ask again before each change
- You have to create an Apple key
overall: Overall, the best one for small app makers. $29 a month is fair for what it does.
:::

::: tool adapty
best: Seeing which keyword brings paying subscribers
how: Sorting keywords by revenue, and being surprised by the bottom half
Adapty handles subscriptions inside apps, and it has its own part for Apple Ads. Put the two together and you see the money next to the keyword. Not installs. Money.
From ChatGPT or Claude you can run campaigns, ad groups and keywords, and set up rules like "lower the bid when the cost gets above this". It also has something called Autopilot that suggests bids and budgets, and you look at those before you let it go live.
Its docs are blunt about one thing, and I respect it: these changes are real and spend real money.
It's free while your app makes under $5,000 a month. After that it's 1% of your revenue. If you already use something else for subscriptions, moving everything just for this would be a big step.
+ Revenue for each keyword
+ Rules that work while you're away
+ Free for small apps
- Only makes sense if Adapty runs your subscriptions
- A share of revenue gets expensive later
overall: Overall, if you're on Adapty, turn this on. If you aren't, look at AdPilot.
:::

::: tool sprites
best: Approving each change on a card
how: Reading the old bid and the new bid, then pressing yes
Sprites shows every change as a card in the chat, with before and after. In Claude and ChatGPT you can even edit the number on the card. So if the AI suggests a $3 bid and you were thinking of $2.40, you fix it right there.
It covers search terms, budgets, bids, keywords and negatives, with 6 tools that read and 14 that write. Sprites makes the key pair for you, and you paste the public half into Apple Ads.
Two things to know. The price is "$29 to $99, set by your business", and I couldn't see from the outside where you'd land. And Apple isn't on the list on its pricing page, although its Apple docs are detailed. I'd ask about both.
+ You see and edit each change first
+ Handles half of the key business for you
+ Google, Meta and TikTok work through it as well
- You don't know your price until you sign up
- The trial costs a dollar
overall: Overall, the nicest approval step of the twelve. The pricing could be clearer.
:::

::: tool hermoso
best: Adding hundreds of keywords at once
how: Pasting my list from a spreadsheet and splitting it into three ad groups
Hermoso does lots of marketing jobs, and I expected the Apple part to be an afterthought. It isn't. There are 44 things it can do there, including bulk keywords, negatives, search popularity, suggested targets, and the reason an ad was rejected.
It even handles the places and brands for Apple Maps ads, and budget orders for companies that pay by invoice.
You connect with a key that you create in Apple Ads. After that, managing the ads doesn't use up credits. Credits are for making images and videos.
+ Really wide support for Apple
+ Ad management doesn't cost credits
+ You can start for free
- The key setup takes patience
- The rest of the product might distract you
overall: Overall, a great value pick for big keyword lists.
:::

::: tool porter
best: Free search term reports with some editing
how: Asking what people typed, then blocking the silly ones
Porter Metrics is a reporting tool that has learned to make changes. On Apple it can show you search terms, add keywords and campaign negatives, adjust bids and budgets, and make a new campaign that starts paused.
You get all of this for three accounts without paying. The free plan remembers 30 days, which is short for keywords that only get a few taps a week.
It writes down what's missing: no impression share, and no results by country or age. If you sell in twelve countries, that's a real hole.
One important question for its support team. Its docs described the old Apple API for making changes when I read them. Ask if that's been moved.
+ Three accounts for free
+ Edits are part of the free plan
+ Open about the gaps
- The API question above
- No split by country
overall: Overall, very generous. Get a clear answer on the API first, then enjoy it.
:::

::: tool markifact
best: Comparing Apple with Google, Meta and TikTok
how: "Where did an install cost the least last month?"
On Apple, Markifact only reads. Campaigns, ad groups and keywords, with spend, taps and installs. So nobody's going to change your bids by accident, and nobody's going to change them on purpose either.
Where it's good is the comparison. Apple installs often look expensive until you see them next to the others, or the other way around. Markifact has all of them in one connection, and on the other platforms it can make changes too, once you approve.
You sign in without making a key, and it says it has dealt with Apple's API switch.
+ Easy sign-in
+ Apple next to every other channel
+ Ready for the new API
- Can't change a single bid on Apple
- $79 a month when the trial credits are gone
overall: Overall, good for app marketers with four channels. For Apple alone, it's the wrong tool.
:::

::: tool mango
best: Finding new users outside the App Store
how: Taking what works on Apple and making a Meta or TikTok video about it
Punchy Mango sees Apple Ads as one of ten platforms. It reads your results, and after your yes it can pause things, change a budget or make a simple new campaign there. There's nothing for search terms or negative keywords.
So why is it here? Because Apple Ads runs out. There are only so many people typing "habit tracker". At some point you need to go and find people who aren't searching, and that means pictures and video. Punchy Mango makes those (you see the price first) and can put them in a paused traffic or awareness campaign on the other platforms.
It keeps a daily limit on each ad account, $50 to start with, and only you can raise it.
+ Apple and nine other platforms in one chat
+ Makes the ads for the channels that need them
+ Free plan with no card
- No search terms and no negatives
- Can't make app install campaigns elsewhere either
overall: Overall, a second tool for growing past Apple. For keyword work, use one of the first three.
:::

::: tool supermetrics
best: Teams that already have dashboards
how: Adding Apple's keyword costs to the report everyone opens anyway
Supermetrics moves marketing data into the places where people read it: Sheets, Looker Studio, Power BI, and now ChatGPT and Claude. Apple Search Ads is one of its sources, with 17 numbers and 120 ways to split them.
It's a reader for Apple. You ask, it answers, and you change the bids yourself.
I wouldn't start here with one app and one account. But if there's already a finance person asking why the App Store costs went up in March, this puts the answer in a chart they trust.
+ Lots of ways to split a report
+ The same data in your sheets and your chat
+ Nothing can be changed by mistake
- No free plan
- More than a small team needs
overall: Overall, right for companies with reports to feed. Everyone else can pay less.
:::

::: tool twominutereports
best: Sending someone a weekly keyword report
how: One Google Sheet, filled every Monday
Two Minute Reports has more than 82 fields for Apple, and search terms are among them. You can ask questions in ChatGPT or Claude, or send the same numbers to a Google Sheet or a dashboard on a schedule.
It's read-only, and it's made for people who report to other people. An agency with five apps, for example, could stop copying numbers on Monday mornings.
The price is the odd part. It starts at $97 a month, or $81 if you pay yearly, and there's no free plan. For the same money you could have a tool that also changes things.
+ Search terms are included
+ Reports send themselves
+ 14 days free, no card
- Read-only at a price where others can edit
- Three accounts per platform on the first plan
overall: Overall, only if reporting is really the job.
:::

::: tool aisfapple
best: Developers who want everything Apple offers, for free
how: Dry-run on, one small campaign, and a look at the log after
This open source server lives on GitHub under AI Shopping Feeds, and it has 89 tools for Apple's new API. That's the biggest number on this list, and you pay nothing.
It's got a proper set of brakes. New things are paused, a bid or budget that goes up by more than 20% has to be confirmed, there's a read-only mode, and everything lands in a log.
But you're the IT department. You install Python tools, create a key, copy your IDs into a config file. It works in Claude Desktop, Claude Code, Cursor (now Grok Build) and similar apps on your computer, and not in ChatGPT or the Claude website.
+ Free, with 89 tools
+ Already on the new API
+ Your key stays on your machine
- No ChatGPT
- If it breaks, you're the one fixing it
overall: Overall, brilliant for technical app makers, and there are a lot of those.
:::

::: tool zelentsov
best: Read-only by default, on your own computer
how: Letting it look for keyword gaps and doing the changes by hand
A developer called zelentsov-dev made this one, and it's the most careful piece of software here. It starts read-only. If you turn changes on, each one needs a preview, and that preview gives you a kind of ticket that works once and expires after ten minutes. No ticket, no change.
You install it with Homebrew, so it's a bit easier than most GitHub projects. It's made for Codex and Claude Code, and it's written for the new Apple API.
Apple Maps ads aren't in there. It also doesn't run on its own schedule, and says so proudly.
+ An old "yes" can't be used again later
+ Simple to install if you know Homebrew
+ Free
- You need to be okay with a terminal
- Made by one person, so support is a GitHub issue
overall: Overall, if you're the nervous type *and* a developer, this was made for you.
:::

## Which one is for you?

If I had **an app with subscriptions**, I'd go with **AdPilot**, or **Adapty** if it already handles the payments. Installs alone would drive me crazy.

If I had **a bigger account and no time for keys**, it'd be **Opus Growth**.

If I had **no budget**, I'd take **Porter Metrics** in the browser, or **AI Shopping Feeds' server** on my laptop.

If I wanted **to approve every bid with my own eyes**, I'd choose **Sprites**.

And if Apple was only **one of five channels**, I'd look at **Markifact** for the numbers or **Punchy Mango** for making the next ad.

Whichever it is, give it reading access only at first. Apple has a role for exactly that, and [the guide to connecting Apple Search Ads](/blog/how-to-connect-apple-search-ads-to-chatgpt-or-claude) shows where it is.

## Three questions to ask first

You've connected it. Now what? I'd ask these, in this order:

1. "Which keywords spent the most in the last 90 days with zero installs?"
2. "How much of my spend goes to people searching for my own app name?"
3. "Which search terms did Search Match find that I don't have as keywords?"

The second one hurts a little. If most of your installs come from your own name, your ads mostly catch people who were looking for you anyway. That's still useful, because a competitor would happily take that spot. But it isn't growth.

I think Apple will make this easier over time. There are more places for ads in the App Store than there used to be, Maps has ads now, and a brand-new API is usually a sign that a company wants more tools around it. An official server would be lovely. I wouldn't wait for it, though.

Good luck out there, and go buy your own name.
