---
title: How to find wasted spend in Google Ads
keyword: find wasted spend google ads
kind: How to
live: 2027-02-02T17:16:00Z
desc: Find wasted spend in Google Ads with one number, four places to look and a waste list you approve line by line. Prompts to copy and 12 tools that help.
---
Somebody typed "free piano to give away" into Google, clicked an ad for piano lessons, and cost a music school $3.10.

Nobody did anything wrong there. The person wanted a piano. Google saw the word "piano". And the school paid for a click from someone who was never going to book a lesson.

One of those is funny. Two hundred of them a year is a decent digital piano.

What I find interesting about wasted spend is that you can't see it from the outside. There's no column called "waste". Every bad click looks like every good click, and they only separate when you hold them against a number that you've chosen yourself. Most people skip that number, so they scroll through tables until something looks expensive, and turn that off. Sometimes it was the best thing in the account.

So we'll pick the number first. Then I'll show you the four places where I'd look, how to write down what you find in dollars, and how to get from a list to fixes that you've said yes to. The prompts are there to copy, and after that come 12 tools, sorted by which part of the job they take off your hands.

Get yourself a notebook. It's that kind of post.

## A piano school with a leak

Our example is called Bright Keys. It's a piano school in Columbus, Ohio, with three teachers and a very patient receptionist, and I invented it. They put $1,800 a month into Google Ads, and what they want is trial lessons.

A trial costs them about $60 in ads. Some months it's 50, some months 75. They're fine with that, since a student who stays pays $140 a month.

What bugs the owner is a feeling. "I think a chunk of this is nonsense, but I couldn't tell you which chunk."

By the end she can.

## First, draw your waste line

Waste is money that had a fair chance and brought nothing. The "fair chance" part is where people go wrong, because three clicks without a booking isn't waste. It's Tuesday.

So make a line. Take the most you'd happily pay for a customer, a booking or a lead, and double it. Anything that has spent more than that without a single result goes on the list. Anything under it stays off the list, however ugly it looks.

Bright Keys would pay $70 for a trial, so the line is **$140**. A keyword that spent $155 with no trial? On the list. One that spent $38 with no trial? Leave it alone and come back in a month.

It isn't science, and you can pick 1.5 or 3 if you prefer. What matters is that you choose the line before you see the table, because afterwards you'll bend it to fit your mood.

One condition, though. This only works if your conversions are real. If a visit to the contact page counts as a "lead" in your account, nothing will ever look wasted. When you aren't sure, do the first part of [the Google Ads audit](/blog/how-to-audit-google-ads-with-ai) before you go on.

## Place 1: What people really typed

This is where most of the leaks are in a search account, and it's the most entertaining part too.

In Google Ads, click **Campaigns**, open **Insights and reports**, and choose **Search terms**. You see the searches, not your keywords. Set the date to the last 90 days and sort by cost.

At Bright Keys you'd find things like these:

- free piano sheet music
- piano movers columbus
- piano teacher jobs
- used piano for sale near me
- piano tuner

None of them is a mean trick by Google. Each one has "piano" in it. But they're four or five different businesses, and Bright Keys is only one of them.

Here's the thing that a waste line by itself won't catch. Every one of those searches may have cost only $9. No row gets anywhere near $140. But put all the "free" searches in a pile and the pile has spent $210. So group by *word*, and then hold the group against the line.

::: prompt Group the searches by what they wanted
Here are my Google Ads search terms from the last 90 days: [connected account, or paste the download].

I sell [piano lessons for kids and adults, in person, in Columbus]. My waste line is [$140] without a conversion.

1. Sort every term into a group by what the person wanted, for example: lessons, buying a piano, a job, free music, repairs.
2. For each group: total cost, clicks, conversions, and the word that shows up in most of them.
3. Which groups are over my line? Which single words are over it?
4. Show me any word from those groups that ALSO appears in a search that brought a conversion.

Don't suggest negatives yet. If the list looks incomplete, tell me how much of the cost you can't see.
:::

Question 4 is the important one. "Free" looks like a word to block. But the school offers a *free trial lesson*, and people search for exactly that.

About the last line in the prompt: Google leaves out searches that only a few people made, for privacy reasons, so the report never adds up to your full spend. That's normal. It's just good to know how big the dark part is.

### Blocking them without blocking yourself

Tick the boxes next to the bad searches and click **Add as negative keyword**. You can put them on an ad group, a campaign or a negative keyword list.

There's a trap here, and Google writes about it in its own help. Negatives you add from this report come in as **exact match**. So you've blocked "piano teacher jobs", and tomorrow somebody types "piano teaching jobs" and you pay again. And negatives don't cover close variants the way normal keywords do. If you want the whole family gone, change it to a phrase or broad negative, using the word itself: *jobs*, *movers*, *sheet music*.

For words you'll never want in any campaign, there's one list for the whole account. It's in the account settings under **Negative keywords**, and it holds up to 1,000.

## Place 2: Where they were sitting

Open **Insights & reports**, then **When and where your ads showed**, then the **Matched locations** tab.

You're looking for places that you don't serve. A piano school that teaches in person has no business in Cleveland. (No offense to Cleveland.)

If you see them, it's usually because of a default. Google shows your ads to people in your area *and* to people who've shown interest in it. So a grandmother in Florida who's looking up things in Columbus can count.

To change that, go to the campaign's **Settings**, open **Locations** and then **Location options**, and choose **Presence: People in or regularly in your targeted locations**.

But think for ten seconds before you do. If you run a hotel, a wedding venue or a moving company, the person from far away *is* your customer. For Bright Keys it's a clear yes. And that same grandmother might be paying for the lessons, which is why I'd check for bookings from outside first.

## Place 3: Which network they came from

Search campaigns also run on Google's search partners, which are other sites with a search box or with listings. They're included by default.

Partners aren't bad as such. Google itself says that clicks from some of those sites may not be highly targeted, and that you should consider if they fit your goals. So look at your own numbers: in the tables, use **Segment** and split by network.

Bright Keys has spent $168 on partners in 90 days, with zero trials. That's over the line. The checkbox is in the campaign settings under **Networks**.

If the partners brought you bookings at a normal price, leave them. I know that some people switch them off everywhere on principle, and I think that's just another way of not looking.

## Place 4: Keywords that have had their chance

Now the keywords themselves. Filter for zero conversions and a cost above your line, over 90 days.

There's a difference between two kinds, and they need different fixes.

**It attracts the wrong searches.** Then the keyword isn't guilty, the matching is. Negatives or a tighter match type will help, and place 1 already gave you the list.

**It attracts the right searches and they still don't book.** "Adult piano lessons Columbus" with $180 and no trial isn't a wasted keyword. It might be a page that only shows six-year-olds. Pausing it would hide a problem that you could fix.

An AI will happily suggest pausing both. So ask it to tell them apart.

## Write it down in dollars

You've got four little piles now. Put them in one list with a price on each line.

::: prompt Make my waste list
Take everything we found in the last 90 days and write a waste list.

For each line: what it is, dollars spent, conversions, and that cost per month (divide by 3).
Put each line in one of three boxes:
CLEAR: over my line, and I can't think of a reason to keep it
MAYBE: over my line, but it could be the page, the season or the tracking
TOO EARLY: under my line, look again next month

For the CLEAR lines, write the exact fix with old and new setting, and one sentence on what I could lose.
Don't add the boxes together. Don't promise me that I'll save the total.
:::

::: chat Sample chat with made-up numbers
Claude: CLEAR: “movers”, “jobs”, “for sale” searches, $291 in 90 days, no trials. Fix: three broad negatives on the account list. CLEAR: search partners, $168, no trials. Fix: untick the box. MAYBE: “adult piano lessons”, $180, no trials.
You: What about the free ones?
Claude: I left those out. “Free” is in 14 searches, and one of them, “free trial piano lesson”, brought two bookings. I’d block “sheet music” and “free piano to” instead.
You: Good catch. Yes to the first two, and yes to those. Leave the adult one, I’ll look at the page.
:::

That's $459 in the clear box, or about $153 a month. It's 8% of what Bright Keys spends. Is that a lot? It's two extra trial lessons every month, forever, for one evening of work.

And it's the honest number. When a tool tells you that 60% of your budget is wasted, ask it what line it used.

Also: turning off waste doesn't always lower your bill. If your campaign is limited by its budget, Google spends the money on other searches. That's fine, it's what you wanted. Just don't sit there waiting for a smaller invoice.

## 12 tools that help you find it

Everything below comes from the companies' own pages and docs. I haven't let these loose on one shared account to see who finds the most, and I'd be careful with anyone who shows you such a number without the line behind it.

::: names
:::

## They read the searches

::: tool karooya
best: Finding the one word behind forty bad searches
how: The n-gram view on a rainy Sunday, then one click per group
That trick from place 1, where you group by word, is what Karooya does for a living. It breaks search terms into words and phrases and shows what each one cost you over all the searches it was in.
Before it recommends blocking something, it looks at whether the word ever helped to sell. So "free" wouldn't slip through at Bright Keys.
It covers Google and Microsoft Ads. You pay $300 for six months if you spend up to $10,000 a month.
+ Sees patterns that a sorted table hides
+ Blocks can be taken back
- Half a year is the shortest you can buy
- Won't look at places or networks
overall: Overall, a great fit if place 1 is where your money goes.
:::

::: tool adloop
best: A second opinion on every word you're about to block
how: Asking "which of my own keywords would this negative hurt?" each time
AdLoop does something I'd want on bad days. Before it adds a negative keyword, it checks if that would block one of the keywords you're bidding on.
It can also split your clicks into people who are in your area and people who only showed interest in it, so it's helpful for place 2 as well. And it reads Analytics and Tag Manager next to the ads.
Free gets you one account per platform and 250 operations a month.
+ Warns you before you shoot yourself in the foot
+ Looks at location the way we did above
- Nothing for Meta or TikTok
- Changes need a real click from you, which is good, but slower
overall: Overall, the careful friend on this list.
:::

::: tool groas
best: Doing the whole search once, without signing up for a month
how: $10 of credit, my line in the first message, four questions
groas only does Google Ads, and it'll go as deep into searches as you let it. You see what a job costs in credits before it starts, and it can't change anything until you allow it.
I'd paste in the waste line at the start. Otherwise you get its idea of expensive and not yours.
+ Nothing to cancel afterwards
+ Can block the bad searches once you say so
- Long questions eat credits
- Full use in ChatGPT needs a business plan there
overall: Overall, right for a clean-up you'll do twice a year.
:::

## They go through the account for you

::: tool trueclicks
best: Having most of the list written before you ask
how: Reading its findings first, and only then opening Google Ads
TrueClicks runs more than 150 checks on your Google and Microsoft accounts, so a lot of what you'd search for by hand is already sitting there. You can ask about it from ChatGPT or Claude.
If you spend under $50,000 a month, you pay nothing. Bright Keys would be somewhere around 4% of that limit.
+ Free at nearly any normal size
+ Finds dead landing pages, which are waste as well
- 150 checks means plenty of small stuff to skip
- Written for people who know their way around Google Ads
overall: Overall, connect this first, because it costs you ten minutes and no money.
:::

::: tool seiso
best: A long report that you can't break anything with
how: Printing it and marking only what's above $140
SEISO signs in to Google Ads, goes through the last year and sends you a big written report. After that you get another every month. It's free, for any number of accounts, and it only reads.
A whole year of data is a nice contrast to our 90 days. If "piano movers" has been in there since last winter, you'll see it.
+ Looks back further than we did
+ Zero risk
- The fixing is all yours
- It has its own idea of what's bad, so keep your line next to it
overall: Overall, good reading for owners who like paper.
:::

::: tool opteo
best: Turning each finding into a button
how: Only the suggestions about searches and keywords for the first two weeks
Opteo keeps looking at the account and prepares changes, with the numbers that made it think so. You push one live or you wave it away.
For waste that's really practical. The boring step between "this is bad" and "it's off" just disappears.
But at $129 a month, a school that wastes $153 a month would mostly be moving the money to someone else. I'd want at least $5,000 in monthly spend.
+ You see the reasoning
+ Google, Microsoft, Meta and LinkedIn
- Hard to justify for small accounts
- It doesn't know that you offer a free trial
overall: Overall, strong once your account is big enough to leak every week.
:::

## They answer and fix in a chat

::: tool mango
best: Seeing if Google or one of your other platforms is leaking more
how: Asking which campaigns are past my waste line on every platform at once
I'll start with what it can't do, since it's half of this post. Punchy Mango doesn't show search terms and doesn't add negative keywords. So places 1 and 4 have to happen somewhere else.
What it does find is the other waste: campaigns and ads that spend without results, links that go nowhere, rejected ads and tracking problems. It reads up to 90 days, lines up the fix, and waits for your yes. And it does that for ten ad platforms, so you might learn that the real leak is on Pinterest.
+ Every fix waits for you
+ Compares Google with your other ads
- Useless for search terms
- No breakdown by place or keyword
overall: Overall, a good second pair of eyes if Google is only one of your platforms. For Bright Keys I'd choose something else.
:::

::: tool notfair
best: Checking in three weeks if the clean-up helped
how: Blocking on the 1st, asking on the 22nd
In NotFair you ask for bad searches, see the change it wants to make, and approve it in the chat. On Google you can undo it.
The part I like most comes later. It looks back at a change and tells you what happened to the numbers. Without that, you'd just *feel* that the account is cleaner.
The free plan has 300 operations a month and two ad accounts.
+ Follows up on what you did
+ Undo for Google
- Heavy weeks can use up the free plan
- Growth is $99 when you pay by the month
overall: Overall, the one that closes the loop.
:::

::: tool paidsync
best: Looking for waste a little bit every week, for free
how: One question each Monday, with the same line every time
PaidSync's agent goes looking for money that isn't working and prepares the repair. You've got 100 free tasks a month, and one step is one task.
It connects to Analytics, Search Console and Tag Manager too, so it can help with the MAYBE box. Is it the keyword, or is it the page?
+ Free, with changes included
+ Sees the site as well as the ads
- Between free and $99 there's nothing
- When the tasks are gone, you wait
overall: Overall, better for a weekly habit than for one long night.
:::

## They help with the odd jobs

::: tool googleads
best: Doing all four places yourself, tonight
how: Search terms with coffee, the other three before dinner
Everything I described is in Google Ads itself, and there's no charge for looking. You can download the search terms and give the file to whichever AI you already use.
The Recommendations page is in there too. Read it with one eyebrow up. Its ideas are often about reaching more people, and today you want to reach fewer.
+ The original numbers
+ The only place with every setting
- Won't group words for you
- Nobody tells you when to stop
overall: Overall, you can do the entire post with this and a spreadsheet.
:::

::: tool googleadseditor
best: Adding 80 negatives to six campaigns in one go
how: Pasting the list, reading it out loud once, posting it
Once your list is long, clicking gets silly. In Google Ads Editor you paste negatives in bulk, check them offline, and nothing is live until you post.
Reading them out loud sounds strange. Do it anyway. You'll hear it when "trial" is on the list.
+ Free
+ A last look before anything changes
- One more program to install and update
- Has no opinion about your list
overall: Overall, the tool for the last 15 minutes of the job.
:::

::: tool clickcease
best: Waste that comes from the same few devices
how: Only after I've seen strange clicks in my own numbers
Some clicks aren't the wrong person, they aren't a person. ClickCease checks each visit and keeps fake or repeated ones from clicking again, on Google, Meta and Microsoft.
It's $149 a month for 10,000 visits to your site. For a piano school with $3 clicks that makes no sense at all. For a lawyer with $90 clicks, two blocked clicks pay for it.
+ Handles something that negatives can't
+ Works at night
- Every visit to your site counts, not only the ones from ads
- Google already filters some invalid clicks for free
overall: Overall, solve the four places first. This is number five, for expensive clicks.
:::

## What would I use?

- **You want to spend nothing:** **TrueClicks** for the checks, **Google Ads** for the four places.
- **The searches are your problem:** **Karooya**, or **AdLoop** if you want to try it for free.
- **You want one deep clean and no subscription:** **groas**.
- **You find things and never get around to fixing them:** **Opteo** from a few thousand a month, **NotFair** below that.
- **You advertise in five places and don't know which one leaks:** **Punchy Mango**.

Put a date in your calendar for the second round. Four weeks is about right, because new silly searches show up all the time.

Google is matching more loosely every year, and I don't see that turning around. It'll be less about which keywords you pick, and more about what you tell it to leave out. So the list of words you *don't* want is slowly becoming the most valuable thing in your account.

Bright Keys' list starts with "movers". What's the first word on yours?
