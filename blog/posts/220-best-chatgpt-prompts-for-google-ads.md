---
title: 12 best ChatGPT prompts for Google Ads in 2027
keyword: chatgpt prompts for google ads
kind: Best tools
live: 2027-03-09T03:08:00Z
desc: 12 ChatGPT prompts for Google Ads you can copy, what to check in every answer, and the tool that makes each one better. Keywords, headlines, waste, budgets.
---
"Write me 10 Google ads for my business."

I'd bet that's the most common Google Ads prompt in the world. And you've seen what comes back. *Unlock your potential. Quality you can trust. Elevate your experience today!* It fits a dentist, a hammer and a cemetery.

ChatGPT isn't bad at this. It just didn't know anything. It didn't know what you sell, what a customer is worth, or that somebody typed "free" 400 times last month and you paid for some of those clicks. So it did what I do at parties when I haven't caught the topic. It nodded and said something nice.

The prompts below fix that by giving it facts, a job and a few things it isn't allowed to do. There are 12, in the order you'd need them. Under each one I've put what to check in the answer, because it will be wrong sometimes, and very politely. And each comes with a tool that covers what ChatGPT can't.

I'm not going to show you impressive made-up answers. You'll get your own in a minute. Let's start copying.

## Two ways to use these

**Paste or upload.** Download a report from Google Ads as a CSV and drop it into the chat. No connection needed. Take out customer names and email addresses first.

**Connect.** With a plugin, ChatGPT reads the account itself. The plugin directory opens on every plan. Adding your own server by address is for Business, Enterprise and Edu on the web.

Either way, one habit is worth more than any prompt here: **ask it to say when it doesn't know.** You'll see that line again and again below. It's not me being repetitive, it's me being careful.

## Start here: the fact sheet

Send this once, in a new project or at the top of a chat. All the others lean on it.

::: prompt The fact sheet
You're helping me with Google Ads. Use only the facts below and the files I give you. If something is missing, ask me. Don't guess and don't fill gaps with "typical" numbers.

What I sell: [product or service, with price]
Where I sell it: [area]
Who buys it, and what's happening that day: [one sentence]
What I don't do: [things people ask for that I don't offer]
A sale or lead is worth: [amount]. The most I can pay for one: [amount]
Monthly budget: [amount]
Landing page: [address]
Things I can prove: [reviews, guarantee, years, certificates]
Words I never use: [words]

First, repeat this back in five lines and list your questions.
:::

"What I don't do" is the most valuable line in there. Keep it honest and long.

## The tools that go with them

::: names
:::

## 1. Find keywords people would really type

::: prompt Keywords by situation
List 8 situations in which somebody would need what I sell. For each one, write 5 searches in the words that person would use, not in my industry's words.
Mark each search: ready to buy, comparing, or only curious.
Leave out anything from my "don't do" list.
Don't give me search volumes or prices. You can't know those.
:::

**Check:** would you say these out loud? And delete the "only curious" ones to begin with.

::: tool keywordplanner
best: Real volumes for the list ChatGPT made
how: Pasting in the 40 searches and dropping the ones nobody types
ChatGPT will happily tell you that a keyword gets "around 2,400 searches a month". It made that up. Google's Keyword Planner has the actual ranges, plus what clicks have been costing.
So the split is easy: imagination from one, numbers from the other.
+ Google's own numbers
+ No fee
- Asks for billing details first
- Broad ranges in small places
overall: Overall, never skip this step after a keyword prompt.
:::

## 2. See what the others are saying

::: prompt What competitors promise
Here are the ads of [number] competitors: [paste them].
Make a table: main promise, proof, price shown or not, call to action.
Then tell me which promises all of them make, and which of my provable facts none of them mentions.
Quote their words exactly. Don't add companies I didn't give you.
:::

**Check:** compare two quotes with the originals. If it "remembered" a competitor you didn't paste, start over.

::: tool semrush
best: Collecting those competitor ads
how: The free week, one long evening, lots of notes
You need material for prompt 2, and Semrush has it: which ads another company runs on Google, and for which keywords. The Advertising Toolkit is $99 a month after seven days.
You could also search for your keywords yourself and copy what you see. That's free and a bit slower.
+ Ads and keywords of other companies
+ A week for nothing
- Pricey if you only look once a year
- Easy to end up sounding like the others
overall: Overall, nice for a competitive market. For a small town, your own eyes are enough.
:::

## 3. Write headlines that fit

::: prompt Headlines with limits
Write 15 headlines and 4 descriptions for a responsive search ad about [keyword group].
Headlines: 30 characters at most, with spaces. Descriptions: 90 at most.
Five headlines say what it is, four use a proof from my facts, three name a price or a number, three tell people what to do.
Each headline has to make sense alone and next to any other.
Put the character count after each line. Use no fact that isn't on my sheet.
:::

**Check:** count again. ChatGPT is a good writer and a shaky counter. In Google Sheets, `=LEN(A1)` settles it.

::: tool googleadseditor
best: Getting many ads into the account without typing them
how: Asking for the answer as a CSV and importing it
Tell ChatGPT to give you the same ads as a CSV with columns for campaign, ad group, headline 1 to 15 and so on. Google's free Ads Editor imports it and shows you everything before you post.
Lines that are too long get flagged there as well. So it's also your second counter.
+ Free, from Google
+ You review before anything's live
- Computer only
- Looks like it was made for accountants
overall: Overall, the bridge between a chat and your account.
:::

## 4. Clean up your search terms

This is the prompt with the best return, in my opinion. Download the search terms report for the last 60 or 90 days first.

::: prompt Find the searches I shouldn't pay for
This file has my search terms with cost, clicks and conversions.
Group the terms that got clicks and no conversions by the reason they don't fit: wrong product, wrong place, wants it free, job seeker, just researching, other.
For each group: total cost, three examples, and a suggested negative keyword with match type.
Then check every suggestion against my fact sheet and warn me if it would also block a search I want.
Don't include terms with fewer than [number] clicks. Say when the data is too thin.
:::

**Check:** the warnings first. One careless negative like "cheap" or "near" can switch off good traffic. Add up one group by hand too.

::: tool karooya
best: Accounts with thousands of search terms
how: Letting it look for wasted words every week
Karooya does this one job for a living. It looks through search terms on Google and Microsoft and finds the words that keep costing money. You approve what gets blocked.
It costs $300 for six months for accounts up to $10,000 a month. With 200 terms a month, the prompt is enough.
+ Very good at one thing
+ Microsoft Ads as well
- Six months in one payment
- A small account won't earn it back
overall: Overall, a serious mop for a serious mess.
:::

## 5. Check if the page keeps the promise

::: prompt Ad versus landing page
Here's my ad: [paste]. Here's the text of the page it leads to: [paste or link].
Read them as someone in a hurry on a phone.
1. What did the ad promise, and where on the page is it? Quote the line.
2. What question would I still have before I buy or call?
3. What would make me leave?
Give me three changes to the page, in order of importance. Keep my prices as they are.
:::

**Check:** that it read the page. Ask for the first heading. If it can't tell you, paste the text yourself.

::: tool clarity
best: Watching what visitors did, not what the AI thinks they did
how: Ten recordings of people who came from an ad
The prompt gives you an opinion. Clarity gives you the film. You see where people scroll, get stuck and give up.
Do both and see if they agree. When they don't, believe the film.
+ Free, all of it
+ Shows real visits
- You have to sit and watch
- Needs some traffic
overall: Overall, the honest friend to prompt 5.
:::

## 6. Find the money that's leaking

::: prompt Where does it go
Here's my campaign report for the last 30 days, with cost, clicks, conversions and settings.
List up to five places where I'm spending without getting anything, sorted by cost.
For each: the numbers from the file, how sure you are (low, medium, high) and why, and the smallest change that would test it.
Ignore anything with less than [amount] spent. If conversion tracking looks broken, stop and tell me that first.
:::

**Check:** that last sentence. Zero conversions everywhere usually means broken counting and not broken ads.

::: tool trueclicks
best: A second opinion that doesn't get creative
how: Running it before I ask ChatGPT anything
TrueClicks runs fixed checks on the account, more than 150 of them. It either finds a problem or doesn't. There's no mood involved.
It works with ChatGPT too, so you can ask about what it found. And up to $50,000 a month in ad spend it's free.
+ Same checks every time
+ Finds settings your report doesn't show
- Long lists
- Little help with wording
overall: Overall, facts from this and explanations from ChatGPT. Good couple.
:::

## 7. Ask why something changed

::: prompt Before and after
Conversions went from [number] in [period A] to [number] in [period B]. Attached: both periods by campaign, and my change history.
Give me the possible causes in three groups: things we changed, things that changed outside, and plain chance.
For each cause, say what in the files supports it and what speaks against it.
End with the one thing I should look up to be sure.
:::

**Check:** whether it's too confident. With 11 conversions instead of 14, "plain chance" should be near the top.

::: tool optmyzr
best: Accounts that several people work on
how: Asking who touched what before the drop
Prompt 7 needs a change history, and Optmyzr can read Google's from inside ChatGPT. If ChatGPT wants to change something in return, it becomes a request that a person has to approve.
The price depends on your ad spend, and it's made for professionals. A bakery doesn't need this.
+ Connects changes to results
+ Nothing happens without approval
- Paid plans only
- Lots of buttons
overall: Overall, for teams who ask "who did that?" at least once a month.
:::

## 8. Do the budget math

::: prompt Can this even work?
Use my fact sheet. Build a small table that shows how many clicks, leads and sales I'd get for [budget] at a click price of [low], [middle] and [high] and a conversion rate of [low], [middle] and [high].
Show each formula. Tell me at which click price I start losing money.
Use only the numbers I gave you.
:::

**Check:** one row with a calculator. If the middle row loses money, no headline will save it.

::: tool googlesheets
best: Keeping the math after the chat is closed
how: Asking for formulas and not for results
Ask ChatGPT for the formulas and put them in a sheet. Now you can change the click price yourself and watch the answer move, and nobody has to trust a chat from March.
It's free with a normal Google account.
+ Numbers you can follow
+ Good for all your lists as well
- You build it yourself
- Doesn't know when a number is silly
overall: Overall, math belongs in here.
:::

## 9. Write the weekly report

::: prompt The five-line report
Compare last week with the week before, from the attached file.
Line 1: spent, leads or sales, cost for each. Line 2: the biggest change and its likely reason. Line 3: what went badly. Line 4: what I should do this week, one thing. Line 5: what you're unsure about.
No adjectives. No "overall positive trend".
:::

**Check:** line 5. If it's empty two weeks in a row, it's being polite again.

::: tool windsor
best: Skipping the weekly download
how: Asking for the report directly
Windsor.ai has a plugin in ChatGPT's directory. Connect Google Ads once and the CSV routine is over. After the 30-day trial, one source with one account stays free.
+ Easy to connect
+ Free for one account
- It fetches and doesn't advise
- More sources cost money
overall: Overall, the smallest step from pasting to connecting.
:::

## 10. Check the counting

::: prompt Is my tracking sane?
Here's how many leads or sales Google Ads shows per day for the last 30 days, and how many I really had: [paste both].
Show me the days that don't match. Which pattern is it: always too high, always too low, or broken from a certain date on?
For that pattern, list the usual causes and how I can test each one myself.
:::

**Check:** a small gap is normal. A gap that starts on a Tuesday is somebody's website update.

::: tool googleanalytics
best: Seeing if the visits arrived at all
how: My own test order, watched live
Click through your site and see if Analytics notices you. If the ad platform says 100 clicks and Analytics saw 20 visits, prompt 6 can wait. This goes first.
+ Free
+ Shows the steps in between
- Its numbers never match Google Ads exactly
- You'll need some patience with the menus
overall: Overall, a referee, as long as you know the rules.
:::

## 11. Build a campaign without letting go

This one is for a connected ChatGPT.

::: prompt Build it paused
Using [tool], prepare a Google search campaign for [service] from my fact sheet.
Two ad groups at most, exact and phrase match only, search network only, people *in* [area], [amount] a day.
Show me everything as a list before you create it: keywords, negatives, ads, settings, daily budget.
Wait for my "yes". Create it paused. Then read it back from the account and point out anything that's different from the list.
:::

**Check:** location, network and budget, in the account and not in the chat.

::: tool adspirer
best: Going from chat to finished campaign
how: Running prompt 11 with one small service
Adspirer has a reviewed plugin in ChatGPT and works on every plan. It researches keywords and builds search campaigns, so prompt 11 suits it well. Take the one called Adspirer Advertising Agents.
Fifteen tasks a month are free, and one campaign with questions uses up a good few.
+ Research and building in one plugin
+ No server address to paste
- The free tasks run out quickly
- $40 a month is the yearly price
overall: Overall, the easiest place to try number 11.
:::

## 12. Compare Google with everywhere else

::: prompt One table for all platforms
Look at my connected ad accounts for the last 30 days.
One table: platform, spent, sales or leads, cost for each, rejected ads, links that don't work.
Then: if I had [amount] more, where would it go and why? And where would you stop?
Remind me that the platforms count sales differently.
:::

**Check:** the total. Platforms love to claim the same customer twice.

::: tool mango
best: Google next to Meta, TikTok and the rest
how: Prompt 12 once a month
Punchy Mango reads ten ad platforms through one connection and points out rejected ads, dead links and spending that goes nowhere. If you agree with a fix, it can make it, after your yes.
For the earlier prompts it's the wrong tool. It can't see search terms or add negative keywords, so number 4 stays with your CSV. And you connect it by its address, so in ChatGPT you'd need Business, Enterprise or Edu. In Claude the free plan is enough.
+ All your platforms in one answer
+ Every change waits for you
- No search terms, no negatives
- Not in ChatGPT's directory
overall: Overall, useful once Google isn't your only platform. Before that, skip it.
:::

## If you only copy three

Take the **fact sheet**, **number 4** and **number 6**. The first makes everything better, and the other two pay for your lunch.

For tools, **TrueClicks**, **Ads Editor** and **Keyword Planner** cost nothing and cover most of it. Add **Windsor.ai** when downloading files starts to annoy you, and **Adspirer** when you'd like it to build.

You'll find the step-by-step version, with the connection part, in [how to run Google Ads from ChatGPT](/blog/how-to-run-google-ads-from-chatgpt).

I think prompt lists like this one have an expiry date. The models get better at asking what they need, and one day it'll refuse to write ten ads until you've told it what you sell. Good. But the fact sheet will still be yours to write, since nobody else knows what you *don't* do.

So write that one tonight. And if the word "elevate" shows up in the answer, send it back.
