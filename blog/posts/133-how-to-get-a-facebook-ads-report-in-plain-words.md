---
title: How to get a Facebook ads report in plain words
keyword: facebook ads report with ai
kind: How to
live: 2027-02-07T19:54:00Z
desc: Make a Facebook ads report with AI that anyone can read. What each number means in plain words, a clean export, prompts to copy, and 13 tools that help.
---
CPM 7.56. CTR 1.20%. Frequency 3.31. ROAS 6.39.

If you showed that to my grandmother, she'd ask if it's the wifi password.

And she'd have a point. Facebook ads come with their own language, and people who work with it every day forget that nobody else speaks it. So they send a screenshot of Ads Manager to the boss, the client or the business partner, who looks at it for four seconds and writes back "looks good!" That's not reading. That's being polite.

A report in plain words is different. It says what you paid, what you got, and if anybody has to do something. AI is great at this, because translating is what it does best. But it's also a bit of a flatterer, and if you're not careful you get three paragraphs of sunshine about an ad that sold nothing.

So first I'll translate the numbers myself, so you can catch the AI when it's wrong. Then we get a clean export out of Meta, turn it into ten sentences, and choose who sends it. The 13 tools at the end go from free to "ask us for a price".

## Meet the reader

Windmill Nine is a family mini golf place with nine holes and one windmill. Totally made up. Rosie runs the ads. Her dad Walt built the windmill, pays the bills, and wants to know what "the Facebook thing" does.

The ads sell birthday parties, $180 each, booked on the website.

Walt's 71. He's not stupid, he ran a business for forty years. He just doesn't know what a CPM is, and he shouldn't have to. If you keep somebody like Walt in mind, your report will be fine for everyone, including people with "Chief" in their title.

## The numbers, translated

Here's Rosie's month, in Meta's words and then in Walt's. All made-up numbers, but the math is right.

- **Amount spent, $310.** What we paid.
- **Reach, 12,400.** About how many different people saw it. (Meta estimates this one.)
- **Impressions, 41,000.** How many times it was shown. The same person can see it a lot.
- **Frequency, 3.31.** The average person saw it about three times.
- **CPM, $7.56.** Showing it 1,000 times cost us $7.56. *Walt doesn't need this one.*
- **Link clicks, 490.** How often someone tapped to go to our website.
- **CTR, 1.20%.** Out of 100 times we showed it, someone tapped about once. Which sounds terrible, and is normal life.
- **Landing page views, 372.** How often the page really opened. The rest gave up, or tapped by accident.
- **Purchases, 11.** Eleven parties booked, says Meta.
- **Cost per purchase, $28.18.** What we paid in ads for each party.
- **ROAS, 6.39.** For each dollar in ads, $6.39 in party money came in. *Before* pizza, staff and the clown.

Two of those need a warning label.

**Clicks (all) isn't link clicks.** The first one also counts likes, taps on your name and people opening the photo to see it bigger. It's always the nicer number, and so it's the one that ends up in reports. Use link clicks.

**Meta's purchases are Meta's opinion.** It counts people who saw or clicked an ad and booked within a certain time. Some of them would've come anyway, because they live next door and can see the windmill. That doesn't make the number useless. Just write "Meta says 11" and not "we got 11 thanks to Facebook".

## Get a clean export out of Meta

You can take a screenshot, but an AI does better with a table.

1. **Open Ads Manager** and set the dates in the corner. Choose whole weeks or a whole month, and leave today out.
2. **Go to the level you need.** Campaigns for Walt. Ads, if you want to say which picture worked.
3. **Click Columns** and choose only what's in your report. Spend, reach, link clicks, landing page views, purchases and cost per purchase will do.
4. **Add a breakdown if you have a question.** It's in the **Breakdown** menu. "By time" splits it into weeks. "By delivery" splits it by age, place or platform. No question, no breakdown.
5. **Click Export** and save the table as a CSV or an Excel file.
6. **Do it again for the month before.** A number alone doesn't mean a thing. "$28 for each party" could be great or awful, and only last month knows.

Then open the file and delete columns you don't recognize. If you don't know what it is, the AI will be glad to explain it to Walt, for a whole paragraph.

(There's a way to skip the export, by connecting your ad account to Claude or ChatGPT. I've written that down in [how to run Meta ads with Claude](/blog/how-to-run-meta-ads-with-claude). For one page a month, a file is honestly fine.)

## Turn it into ten sentences

::: prompt Write it for Walt
Here are two exports from Meta Ads Manager: [last month] and [the month before].
Write a report for [Walt, 71, owner of a mini golf place]. He's smart, he knows his business, and he's never seen Ads Manager.

Ten sentences at most. In this order:
1. What we paid and what we got for it, in one sentence.
2. Is that better or worse than the month before? Use whole numbers.
3. Which ad did the most work? Describe what's in the picture, don't give me its name.
4. What didn't work. There's always something.
5. What we'll do next month, or "nothing, leave it alone".

Rules:
- No abbreviations. No "engagement", "performance", "optimize", "leverage" or "insights".
- Say "Meta says" in front of the number of sales.
- Money in whole dollars.
- If a number is too small to mean something, say so in plain words.
- Don't cheer. If the month was bad, the first sentence says that it was bad.
:::

Here's the kind of thing you'd be aiming for. I wrote this one myself, with Rosie's numbers, so you know what "done" looks like:

*"In June we paid $310 for Facebook ads, and Meta says that 11 birthday parties were booked because of them. That's about $28 for each party, and a party brings in $180. In May it was 9 parties for $300, so June was a little better, but two parties more could also be luck. The photo of the kid stuck under the windmill did most of the work. The video of the empty course at sunset cost $70 and brought nobody. We'll switch that one off and leave the rest alone."*

That's six sentences. Walt can read it standing up.

## Ask the three questions Walt would ask

This is the step that nearly everyone skips. Before you send it, let the AI play your reader.

::: prompt Be the reader
You're [Walt]. You've just read the report below. You're friendly and in a hurry, and you don't like being fooled.

[paste the report]

1. Which three questions do you ask?
2. Which sentence sounds like somebody's hiding something?
3. Is there a word you'd have to look up?

Then stop being Walt. Tell me which of these questions the export can answer, answer those, and tell me what I'd have to find out somewhere else.
:::

::: chat Sample chat with made-up numbers
You: Okay Walt, what do you think?
Claude: “Eleven parties. But the Hendersons book every June. Are they in there?”
You: Ouch. Probably.
Claude: The export can’t answer that one, because it has no names. You could compare the bookings in your calendar with last June. If you had 14 parties then and 25 now, that’s a good sign. If it was 24 then, I’d keep the champagne in the fridge.
You: It was 17 last year and 25 this year.
Claude: Then I’d write: “We had 8 more parties than last June. Meta says that 11 came from the ads, so the truth is probably somewhere around there.” Walt will trust that more than the 11.
:::

I love that last sentence. A report that admits what it doesn't know is one that people believe next month.

## Let Meta send the numbers by itself

If you want the raw table to arrive without you, Meta can do that. In **Ads Reporting** you can save a report, and there's a setting under the report's name to email it on a schedule. You add who should get it.

There's a catch for Walt. Only people with permission for the ad account can open that report, and it works for one account at a time. So let it come to *you*, run your prompt, and send Walt the ten sentences.

Or give the job to one of these.

## 13 tools for a report people read

I sorted these by the way you'd like to work. What I know about them comes from their own pages. I haven't made Walt a report with any of them, he's got a windmill to paint.

::: names
:::

## Export it, then translate it

::: tool metaads
best: The numbers that everything else is based on
how: Saved columns with a normal name, like "for dad"
It's free, it has every number, and you can save your set of columns so you don't have to pick them each month. For checking what an AI tells you, this is where you go.
But it's written for people who place ads. The only plain word in there is "Export".
+ Free, and the original source
+ Can email a saved report on a schedule
- Not something to show Walt
- The most flattering number is often the default one
overall: Overall, you'll use it anyway, and only you should.
:::

::: tool claude
best: Turning a file into six honest sentences
how: Both exports, the prompt above, and then the Walt test
Claude reads the CSV, compares the months and writes like a person if you ask it to. It also takes criticism well. "Shorter, and stop being so happy" works.
The free version has limits, but one report a month won't bother them.
+ Good at a natural tone
+ Will play your grumpy reader
- Can make a wrong sum sound really convincing, so check two numbers by hand
- A file has to come from you unless you connect the account
overall: Overall, for one business and one reader, this might be all you need.
:::

::: tool notebooklm
best: Keeping a year of reports and asking questions about them
how: One notebook, twelve exports, and "when did parties get expensive?"
Gemini Notebook (it used to be called NotebookLM) answers from the documents you put in and shows you where it found the answer. So when Walt asks "how was last summer?", you've got it, with the source.
Free gives you up to 50 sources in a notebook. That's four years of months.
+ Shows where each answer comes from
+ Free for this
- Has no connection to your ad account
- Tables aren't its favorite food, so check the numbers
overall: Overall, a lovely archive, and not the writer of the report.
:::

::: tool hemingway
best: Catching the marketing words you didn't notice
how: Pasting in the finished report and fixing whatever lights up
Hemingway highlights long sentences and complicated words. It's free in the browser. If your report comes out clean, your reader won't need a dictionary.
+ Takes one minute
+ No AI needed
- Knows nothing about ads or numbers
- Simple sentences can still be wrong
overall: Overall, a spell check for showing off.
:::

## Ask your account directly

::: tool metamcp
best: Skipping the export, straight from Meta
how: "How did June go? Tell it like you'd tell my father"
Meta has its own connection for AI apps. With that, Claude or ChatGPT can look at the campaigns directly, and you decide on Meta's side what they're allowed to do.
It's being rolled out bit by bit, so you may have to wait. And the setup page is itself a good example of something that needs a plain-words version.
+ No company in between
+ Looks deeper than an export
- Not available to everybody yet
- Facebook and Instagram only
overall: Overall, check if you have it. If not, the CSV still works.
:::

::: tool mango
best: Asking about ads and getting the broken things thrown in
how: "Explain my last 30 days in five sentences, and tell me if something's broken"
Punchy Mango connects your ad account to ChatGPT or Claude, so you can ask in normal language, and it'll also notice a rejected ad or a link that doesn't open. For Rosie, that's worth more than a nicer sentence.
Just don't expect a report. There's nothing to send, no page with charts and no monthly email. It also can't tell you which ages booked, because it doesn't split results by age, place or placement.
+ Finds what's broken and prepares the fix
+ The free plan's 15 tasks are enough for this
- You write and send the report yourself
- No breakdowns
overall: Overall, good for Rosie's own questions, and Walt needs something else.
:::

::: tool metaanalyzer
best: Not saying something wrong with a lot of confidence
how: Letting it check my explanation before it goes to Walt
This free project teaches Claude Code how Meta's delivery works, with guides based on Meta's documentation. It stops the classic mistake, where the AI says "Stories is more expensive, switch it off" and that's bad advice.
You need to be okay with a terminal. If you're not, you can still read the guides. They're in fairly normal English.
+ Better explanations
+ Works with an export
- Only for Claude Code
- Too technical for most people who need a simple report
overall: Overall, for the one person in the family who fixes the printer.
:::

::: tool databloo
best: Summaries and slides from a tool that can't touch your ads
how: One page a month, without charts
Data Bloo reads your ads and turns them into summaries, dashboards or slides. You can use it from Claude or ChatGPT, and since it's only able to read, you could let Walt ask questions himself.
Imagine that. No report at all, just Walt asking his own questions.
+ Nothing can go wrong in the account
+ Free with one account
- One user on the free plan, so Rosie or Walt
- Costs $24.99 a month from the second account on, if you pay yearly
overall: Overall, my pick if your reader likes to ask back.
:::

## Reports that look like reports

::: tool porter
best: A page with a few big numbers, for free
how: Three numbers, one picture of the best ad, done
With Porter Metrics you build a report once and it stays up to date. You can connect three accounts for free, with the last 30 days.
You decide what's on it. The temptation will be to add more. Don't. If there are eleven boxes on it, you've rebuilt Ads Manager.
+ Always there when someone asks
+ Free for one family business
- No comparing with last summer on the free plan
- Charts don't explain themselves
overall: Overall, good next to the ten sentences, and not in place of them.
:::

::: tool metricool
best: Places that post a lot and advertise a little
how: The windmill photo as a normal post and as an ad, next to each other
Metricool shows your normal posts and your ads in one spot. For Windmill Nine that's a nice story: the free post reached this many, the paid one that many.
There's a free plan for one brand, with 30 days of numbers.
+ Easy to look at
+ You can plan your posts in it
- Not much depth on ads
- Won't write the sentences for you
overall: Overall, for people who are the whole marketing department.
:::

::: tool motion
best: Readers who understand pictures better than tables
how: The best and the worst ad next to each other, and one line under each
Motion shows ads as pictures with their results. You could put that in front of Walt and he'd get it at once. Kid under the windmill, good. Empty course, bad.
It's made for companies with lots of ads, though, and the main plan has no public price.
+ Nobody has to know a single abbreviation
+ Good for talking with a designer
- Way too big for two ads and a video
- You need to ask what it costs
overall: Overall, steal the idea with two screenshots until you're bigger.
:::

::: tool piktochart
best: The once-a-year version for the wall
how: "Our summer in five numbers", printed, next to the coffee machine
Piktochart turns text into an infographic. It's too much for every month. But at the end of a season, a page with "61 birthday parties, $1,700 in ads, 1 broken windmill" is something people look at.
Free includes two PNG downloads. Pro is $15 a month, or $10 when you pay for a year.
+ Makes numbers friendly
+ No designer needed
- You type in the numbers yourself
- Pretty can hide a bad month
overall: Overall, fun, and you don't need it.
:::

::: tool gomarble
best: Explanations every time something moves
how: Reading "why" for a week, and seeing if I agree
GoMarble has agents that watch the account and write down why a number changed. In words. It's exactly the idea of this post, as a product.
It starts at $139 a month, and that plan only reads. Rosie's whole ad budget is $310, so no.
+ The reason comes with the number
+ Several platforms
- Costs almost half of what this account spends
- Made for marketing teams, and it sounds like that
overall: Overall, for companies where someone asks "why?" every single day.
:::

## Words that give you away

If you find one of these in your report, somebody (you or the AI) is hiding behind it:

- **"Strong engagement"** means people liked it and didn't buy.
- **"Brand awareness"** often means we don't know.
- **"In the learning phase"** means wait, which is fine. Say "it's too early to tell".
- **"Up 100%"** can mean from one to two.
- **"Overall positive trend"** means please don't ask.

## So, what would I use?

- **One business, one reader, once a month:** the export and **Claude**. Costs nothing and it's done before lunch.
- **Your reader likes to ask questions:** **Data Bloo**.
- **You want a page that's always there:** **Porter Metrics**, with three numbers on it.
- **You show ads to creative people:** **Motion**, or two screenshots.
- **You're worried that something's broken:** **Punchy Mango**, and write the report yourself.

I hope that ad platforms will just talk like this one day. "You paid $310 and got around 11 parties, and the sunset video is a dud." There's no technical reason for them not to. Meta could write that sentence tomorrow, though I'm not holding my breath for the part with the dud.

Until then, write it for one real person, and read it out loud before you send it. And if you're ever near a windmill, bring your own ball. The ones there are always chipped.
