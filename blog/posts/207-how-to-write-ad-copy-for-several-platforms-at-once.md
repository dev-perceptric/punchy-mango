---
title: How to write ad copy for several platforms at once
keyword: ad copy for multiple platforms
kind: How to
live: 2027-03-05T08:53:00Z
desc: Write ad copy for multiple platforms from one message. The character limits, a prompt that fills the whole table, how to check it, and 12 tools.
---
Imagine telling the same good news to your mom, your boss, and a stranger on the bus.

You'd tell the same story. But your mom gets the long version with feelings, your boss gets the result first, and the person on the bus gets one sentence, because the next stop is theirs. Nobody taught you that. You just know who you're talking to.

Ad platforms are like that, and yet most of us write one ad and paste it everywhere. The Facebook text goes on LinkedIn. The LinkedIn text gets chopped off at 30 characters and lands on Google. Then we're surprised that it works in one place and dies in the other four.

The other extreme is just as bad. Write each one from zero, and by platform number three you're promising things that weren't in number one.

I'd do it in the middle. One message, decided once. Then one long table with a row for each platform, which an AI can fill in a single go if you give it the right columns. This post has the limits, the prompts and a check that catches the usual mistakes. Then come 12 tools for writing, checking or getting it out there.

Next stop's ours.

## The desk that disappears

Our example: **Nook & Hinge** makes a desk that folds flat against the wall. Closed, it looks like a picture frame, 4 inches deep. Open, it's a real desk. $240, and two screws are included. (Invented, like the hinge.)

They'd like to be on six platforms: Google, Meta, LinkedIn, TikTok, Pinterest and Microsoft. It sounds like a lot for a small company. It's fine if the writing takes an hour and not a week, and if they don't start all six on the same day.

## One message, on one card

Before you open anything, write a card with four lines. This is the part that doesn't change, wherever it goes:

- **The one thing:** "A real desk that's 4 inches deep when you're done working."
- **The proof:** it holds 60 pounds, and there's a video of somebody sitting on it. (Not recommended. But there's a video.)
- **The price:** $240, free shipping, 60 days to send it back.
- **The ask:** see how it folds.

If you can't get the one thing into one sentence, stop here. Six platforms won't fix a message that's fuzzy. They'll just make it fuzzy in six places.

## What each platform gives you

These are the text limits from the platforms' own help pages. "Fits" is the number they recommend so that nothing gets cut, if they give one.

- **Google Search:** up to 15 headlines with 30 characters, up to 4 descriptions with 90.
- **Microsoft Search:** the same shape. 3 to 15 headlines with 30, and 2 to 4 descriptions with 90. You can write once and use it twice.
- **Meta (Facebook feed, image):** main text of 50 to 150 characters and a headline of 27. Those are recommendations, you're allowed to go longer.
- **LinkedIn (single image):** intro text fits at 150, headline at 70. The hard limits are 3,000 and 200.
- **TikTok:** TikTok recommends captions of 100 characters at most so they don't get hidden. The real copy is on the video.
- **Pinterest:** title up to 100, but only the first 20 to 25 may show in the feed. Description up to 800, and people don't see it on ads. Pinterest uses it to understand who to show it to.

Look at the last one for a second. It's text that no human reads, and it's still worth writing properly. I find that a bit sad, and also restful.

## What people are doing there

Limits are the easy part. The bigger difference is the mood that people are in, and the AI can't feel that unless you write it down:

- **Google and Microsoft:** they have a problem, *right now*, and typed it in. "Fold down desk small apartment." Answer it.
- **Meta:** they were looking at a friend's vacation. Start with a picture of life and not of furniture.
- **LinkedIn:** they're at work. For Nook & Hinge that's people who work from home, or a company that buys 40 desks.
- **TikTok:** they want to see something. The folding *is* the ad.
- **Pinterest:** they're planning. A room, a move, a calmer life. They might buy in six weeks.

One product, and it's five conversations.

## The prompt that fills the table

Now you can ask for everything at once. I'd do that in one chat, because then the AI sees all rows and keeps them consistent.

::: prompt One message, six platforms
Here's my message card:
- The one thing: [a real desk that's 4 inches deep when folded]
- The proof: [holds 60 lb, video]
- The price: [$240, free shipping, 60-day returns]
- The ask: [see how it folds]

Write the ad text as a table, one row per piece of text, with these columns:
platform | field | max. characters | text | what this person was doing 5 seconds ago

Rows I need:
- Google: 10 headlines (max. 30), 3 descriptions (max. 90)
- Meta: 3 main texts (max. 150), 3 headlines (max. 27)
- LinkedIn: 2 intros (max. 150), 2 headlines (max. 70)
- TikTok: 3 captions (max. 100) and for each one, the first 2 seconds of video in one line
- Pinterest: 2 titles (max. 100, the important words in the first 20 characters), 1 description (max. 500)

Rules:
- The price and the numbers are identical everywhere, or they're not mentioned.
- Aim for 4 characters below each limit.
- Don't reuse a sentence on two platforms. The idea repeats, the words don't.
- Fill in the last column honestly. If it says "browsing", think harder.
:::

I haven't put Microsoft in there, because it can take the Google rows. More on that in a second.

The last column looks like a joke, and it's what makes the prompt work. "Was measuring the wall behind the couch" leads to a completely different line than "was watching a guy restore an axe".

## How one idea changes its clothes

So you know what to look for, here's "it disappears" in five outfits:

- **Google headline:** "Desk Folds to 4 Inches" (22)
- **Meta:** "At 6 pm, my office turns into a picture frame." (46)
- **LinkedIn:** "Your home office shouldn't be the first thing you see on a Sunday." (66)
- **TikTok, first two seconds:** a hand pushes a desk, and the desk is gone. No words.
- **Pinterest title:** "Fold-flat wall desk for small bedrooms" (38)

Read the Pinterest one again. It's boring! It's supposed to be. That's a person who types "small bedroom desk" and saves things. Being clever would only be in the way.

## Check the table before you fall in love

You've now got 29 pieces of text, and nobody can check that by feeling. Paste the table into a spreadsheet and do it in this order:

1. **Length.** `=LEN(D2)` next to every text. The AI will be wrong about a few.
2. **Facts.** Search for "$" and for every number. Is it $240 everywhere? One "$249" on LinkedIn, and you've got an angry email.
3. **Promises.** Does the page say all of it? "Holds 60 pounds" has to be findable in five seconds.
4. **Neighbors.** Read the Google headlines in random groups of three. They may be shown like that.
5. **Swap test.** Cover the platform column and read a line. Can you tell where it belongs? If not, it's a paste job.

::: prompt Find the odd ones out
Here's my table: [paste].

1. List every number, price and promise, and where it appears. Mark the ones that don't match.
2. Which two rows are nearly the same sentence?
3. Which row could be on any platform? Rewrite only that one, for the person in the last column.
4. Is there anything that isn't on my message card? Quote it.

Give me a list, no praise.
:::

## The rules that differ

A few things are fine in one place and trouble in another:

- **Google** doesn't want phone numbers in the ad text, or gimmicky punctuation and repetition.
- **Meta** doesn't allow text that suggests you know something personal, like the reader's health, age or money trouble. "Small apartment?" is fine. "Can't afford a bigger place?" isn't.
- **LinkedIn** wants proper spelling, and not a rain of emojis or random hashtags.
- **TikTok** wants a label if the video is AI-made, and it compares the offer in the ad with your page.

I'd write those into your prompt, too. It's four lines, and it saves you a rejected ad on a Friday.

## Don't launch six at once

The table is done, and you'd love to press six buttons. Please don't.

Start with the two where the person already knows they need a desk, so Google, plus Pinterest or Meta. Give those a few weeks. Then take the line that did best and carry it over to the next platform. Your Google headline with the most sales might be the best opening for your next Facebook ad, because now you know what people care about.

::: chat Sample chat, folded up from thin air
You: Google and Meta have been running for four weeks. What travels?
Claude: On Google, the headline “60 Days to Send It Back” shows up in lots of the sales, though it never runs alone. On Meta, the picture frame ad is ahead. So people like the trick, and they’re scared of buying a desk they can’t try.
You: So for LinkedIn?
Claude: I’d combine them. “It’s a desk until 6 pm, then it’s a picture frame. You’ve got 60 days to decide if that’s silly.”
You: Is that under 150 characters?
Claude: I think so, but count it in your sheet and don’t trust me.
:::

(Good answer. It's 96.)

And Microsoft? When the Google campaign works, copy it over. You've written it already. It's the same kind of ad and the same kind of person, just in a different browser.

## 12 tools for one message in many places

Some write, some check and some carry it into the accounts. I've read what each company says about its own tool. I didn't run a desk campaign on six platforms to find out, and I'd be suspicious of anyone who claims they did.

::: names
:::

## Writing the table

::: tool claude
best: Filling 29 rows without losing the message
how: The card at the top, the table prompt under it, one chat
This is a job for a chat that keeps the whole thing in its head. Claude is good with long tables, and you can go on in the same place: "Row 14 is dull. The person's on a train."
Keep the card in a project. The next product then only takes a new card.
+ Everything in one view, so contradictions show
+ You can correct a single row
- Its numbers in the character column are guesses
- Everything ends up in a chat, and not in your ad accounts
overall: Overall, the pen. You'll still need a ruler.
:::

::: tool jasper
best: Six platforms times five audiences
how: One column for the platform, one for the audience, and let it fill
Jasper has a grid for this. Every row is an ad, for example "Meta, people in studios", and it writes the whole thing with your brand's voice and facts.
For one desk that's too much. If you've got 40 products, it's the first thing I'd look at.
Pro comes with one seat and costs $69, or $59 a month on a yearly plan.
+ Built around many versions of one message
+ Keeps product facts the same in all of them
- Expensive for a single campaign
- You still have to bring the good idea
overall: Overall, for teams with a lot of rows.
:::

::: tool simplified
best: Text and picture for each place, together
how: One idea, then a square, a tall one and a wide one with matching words
The words are only half of it, since each platform wants its own shape. Simplified does copy and design in the same tool, with your brand saved.
Sending ads directly works for Meta. For the others, you download and upload.
Buy credits when you need them, or take the $19 plan (that's the monthly price on a yearly bill).
+ The picture and the line fit together
+ No subscription needed to start
- Direct publishing stops at Meta
- Credits are hard to plan
overall: Overall, nice for small shops without a designer.
:::

## Checking the table

::: tool googlesheets
best: Being the one place where everybody looks
how: Columns for length, price, and "approved by"
Your table needs a home. In a sheet you can count characters, filter by platform, and see who changed "$240" to "$249" and when.
Gemini in Sheets can write the formulas for you if you don't like them.
+ Finds long lines in a second
+ Free, and everyone can use it
- Doesn't show what the ad will look like
- Copying it into six accounts is your problem
overall: Overall, the table's natural home.
:::

::: tool ppcadeditor
best: Seeing all versions as real ads
how: One link for my partner, with Google, Meta and LinkedIn next to each other
A row in a sheet always looks okay. In a preview, you'll notice that the headline and the picture say the same thing. PPC Ad Editor shows your text as ads on different platforms.
You can use the editor for free without an account. Approvals with a link are part of Studio, from $149 a month.
+ Mistakes jump out at you
+ Free to look
- The team features cost a lot more
- Doesn't launch anything
overall: Overall, a mirror before you leave the house.
:::

::: tool buffer
best: Trying a line for free before you pay to show it
how: Posting the picture frame line on three channels and waiting a week
Buffer is for normal posts. Its AI Assistant can rewrite one text for each channel, and it's in the free plan with up to three channels.
So you can put the same idea on Facebook, LinkedIn and Pinterest as posts, and see where it gets a reaction. It's a hint and not proof, because your followers already like you.
+ Free for three channels
+ Shows you how one idea changes from place to place
- It's for posts, so no Google headlines
- Small pages give small hints
overall: Overall, a cheap rehearsal.
:::

## Getting it into the accounts

::: tool mango
best: Turning rows into paused campaigns, platform by platform
how: "Take rows 1 to 13 and make the Google one. We'll do Meta next week."
Punchy Mango covers ten ad platforms from your ChatGPT, Claude or Cursor (now Grok Build). So the chat that made the table can also build the campaigns, one at a time, paused, each with your yes. And in four weeks, you can ask for the results side by side.
What it can do isn't the same everywhere. For sales, it does Meta, TikTok, LinkedIn, Google Search, Reddit and Snapchat. On Pinterest you get traffic, reach or engagement, and on Microsoft it's search campaigns for traffic. TikTok always needs a video, which it can make.
It has a daily limit for each ad account, starting at $50. Only you can raise it. With six platforms, that's a comforting thing to have.
+ Ten platforms, one conversation
+ You see results from all of them in the same place
- Different goals on different platforms
- One ad at a time, so a long table takes a while
- No A/B tests
overall: Overall, a good fit for this exact job, if you go step by step.
:::

::: tool adkit
best: Drafts for many platforms that somebody else approves
how: The whole table as drafts, and my partner goes through them
AdKit connects nine ad platforms with your AI app. You can set it so that the AI may only make drafts, and then a person publishes them.
That's good if one writes and the other decides. Change that setting before you begin, because new projects are allowed to publish.
It starts at $29 a month, billed yearly, for one ad account per platform.
+ Real drafts, with a person at the end
+ Lots of platforms
- A trial, but no free plan
- The safe setting isn't the one you start with
overall: Overall, for two people who trust each other with a checklist.
:::

::: tool adspirer
best: Google first, social after
how: Asking which searches there are before I write headlines
Adspirer is strong in search. It looks up what people type and what it costs, so your Google rows are based on something. It also does Meta, LinkedIn and TikTok.
15 tasks a month are free. Six platforms will eat those in one evening, so take two.
+ Keywords and copy from the same chat
+ A plugin that works on every ChatGPT plan
- Tasks run out quickly across many platforms
- Search is where it shines, the rest is less special
overall: Overall, good if Google is your first stop.
:::

::: tool synter
best: Platforms that nobody else has
how: Drafting everything in the free version, launching two
Do you want to go beyond the usual six? Synter's list has over 30 platforms, including TV and audio. You get a plan, you approve it, and it builds the campaigns paused.
The open-source version is free and can only read, check and draft. To launch, it's $20 a month and up.
+ An unusually long list
+ Cheap to try
- A young product
- The free version is for people who aren't scared of a terminal
overall: Overall, interesting if your list is long and a bit weird.
:::

::: tool markifact
best: The same routine for every new product
how: New card in, drafts out, message on my phone for the yes
If you do this every month, build it once as a workflow. Markifact connects ads, analytics and documents with AI, and asks you for approval in Slack, WhatsApp or email.
$79 a month for one person, paid in credits. There are some to try without a card.
+ Turns the hour into ten minutes, once it's set up
+ You approve where you already are
- You have to build it first
- Credits need watching
overall: Overall, for the fifth product and not for the first.
:::

::: tool metricool
best: Seeing which outfit people liked
how: A look on Fridays at posts and ads together
Metricool plans posts and shows how they did, with your Meta, Google and TikTok ads beside them. So you'll see if the picture frame line does well as a post *and* as an ad.
It's free for one brand, with 30 days of history.
+ Free plan that's good enough for this
+ Posts and ads in one picture
- Won't tell you why something worked
- Doesn't cover all six platforms' ads
overall: Overall, a friendly dashboard for small companies.
:::

## My shortlist for your hour

**Claude** for the table, **Google Sheets** for the check. Then it depends on how you want to get it out:

- **Two platforms, no rush:** type it in yourself. It's 30 minutes.
- **Several, and you're happy to go through it by talking:** **Punchy Mango**.
- **One writes and one approves:** **AdKit**.
- **Search is the main thing:** **Adspirer**.
- **You need TV or something unusual:** **Synter**.
- **It happens every month:** **Markifact**, or **Jasper** if the writing is the slow part.

Copy is only one piece of going to more than one place. For budgets, goals and the order of things, there's [how to launch the same campaign on several ad platforms](/blog/how-to-launch-the-same-campaign-on-several-ad-platforms).

And if all of this feels like too much for today, just write the card. Four lines. Then call your mom and read them to her. If she asks "so it's a desk?", you're ready for all six platforms. If she says "that's nice, dear", you've got some work to do.
