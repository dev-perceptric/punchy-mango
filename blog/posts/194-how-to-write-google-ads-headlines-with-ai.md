---
title: How to write Google Ads headlines with AI
keyword: write google ads headlines with ai
kind: How to
live: 2027-03-01T14:05:00Z
desc: Write Google Ads headlines with AI that fit in 30 characters and say something. A fact sheet, three prompts, a check for the count, and 12 tools.
---
AI can't count. I know that's a strange complaint about a computer.

Ask for 15 headlines with "maximum 30 characters", and you'll get a neat table with a column that says how long each one is. 28. 29. 30. It looks very professional. Then you paste them into Google Ads and four of them are too long, because the AI guessed the numbers in that column too.

It's a small thing, and it tells you a lot about this job. AI is a fast, cheerful writer who doesn't check its work and has never met your customers. If you know that, it's really useful here. If you don't, you'll get 15 polite lines that could be about anybody.

In this post, I'll go through how I'd do it from start to finish. First a page of facts, then the searches, then three prompts that each have one job, then the count. After that we'll put the headlines into a paused campaign and find out later which ones are pulling their weight. I've also got 12 tools, sorted by step.

Let's go check into a cat hotel.

## Our example has whiskers

**The Quiet Cat** is a hotel in Madison, Wisconsin, for cats only. No dogs, not even in the next room. Eleven suites, $42 a night, and the owner sends you a photo every evening. (I invented it. If you run a real one, please get in touch with my cat.)

They want bookings from people who are about to go on vacation and feel guilty about it.

## Step 1: Write the fact sheet before you open the AI

Most bland headlines come from an empty prompt. "Write headlines for a cat hotel" gives the AI nothing, so it reaches for "Trusted Care for Your Pet", which it's seen ten thousand times.

Take ten minutes and write down what's true:

- **Numbers.** $42 a night, 11 suites, 0 dogs, 6 minutes from the airport road.
- **Things you do that others don't.** A photo each evening. They'll give pills.
- **What people are afraid of.** "He won't eat." "She'll hide for a week."
- **What they say afterwards.** Copy it from your reviews, with the typos.
- **What you must not say.** No "vet-approved", because no vet approved anything.

One rule here: everything in a headline has to be on your page too. Google's own tips say to match the ad to the landing page, and they're right. If the ad says $42 and the page says "contact us for rates", you've lost them.

## Step 2: Get the searches, in the words people type

You may say "feline boarding". Your customers say "cat boarding near me". Guess who's paying for the click.

Get a list of 10 to 20 real searches from Keyword Planner, from your search terms report if you're already running ads, or by asking the person who picks up your phone. Then put them in groups by what the person wants. For The Quiet Cat I'd have three:

1. **Cat boarding** ("cat boarding madison wi", "cat hotel near me")
2. **Special care** ("cat boarding with medication", "boarding for senior cats")
3. **Comparing** ("cat boarding cost", "cat sitter or boarding")

Each group gets its own ad with its own headlines. Someone who searches for medication should see the word "medication". It sounds obvious, and it's the first thing that gets skipped when you're in a hurry.

## Step 3: Three prompts instead of one

Here's the trick that helps the most. Don't ask for 15 headlines. Ask three times, for three different things, and tell it to stay short. I ask for 26 characters when the limit is 30, because the AI is going to miss.

::: prompt Prompt 1: the plain ones
You're writing Google search ad headlines. One group only: [cat boarding in Madison].
Searches in this group: [paste them].
My facts: [paste the fact sheet].

Write 8 headlines that make it clear within one second that I have what they typed.
- 26 characters or fewer, spaces included
- use the words from the searches, not nicer ones
- no exclamation marks, no ALL CAPS, no phone number
- each one has to make sense if it's shown alone

Just the list. No explanations.
:::

::: prompt Prompt 2: the ones only I can say
Same facts. Now write 12 headlines that a competitor could NOT use, because they contain a fact that's only true for me.

- 26 characters or fewer
- one fact per headline
- don't repeat the search words
- use numbers as digits

After the list, tell me which of my facts you didn't use, and why.
:::

::: prompt Prompt 3: the worries
People who search for this are worried. These are real sentences from customers: [paste 5 to 10].

Write 8 headlines, 26 characters or fewer, that answer a worry without naming it in a scary way.
Don't promise anything about health. Don't write "stress-free" or "peace of mind".
If a worry can't be answered with one of my facts, skip it and tell me.
:::

So the first one gets you "Cat Boarding in Madison". The second gets "11 Suites, Zero Dogs". And the third, if you're lucky, gets "A Photo Every Evening".

That last one is the ad, if you ask me. It's the reason why I'd book.

## Step 4: Count them yourself

Paste the list into Google Sheets and type `=LEN(A2)` next to it. Drag it down. Done. A spreadsheet can count, and it never feels creative about it.

Google allows 30 characters for a headline, 90 for a description, and 15 for each of the two little words in the display path. You need at least 3 headlines and 2 descriptions, and you can go up to 15 and 4.

If a line is too long, don't ask the AI to "shorten it". It'll take out the good part. Say what may go: "Keep *11 suites* and *no dogs*, lose the rest."

- Too long: "Your Cat Gets a Photo Taken Every Evening" (41)
- Shortened by an AI in a hurry: "Daily Photo Updates" (19)
- With a hint: "A Photo Every Evening" (21)

The middle one isn't wrong. It just sounds like software.

## Step 5: Look at them next to each other

Google can show up to three headlines together, in any order. It can also pull a headline into the start of the description, or show unused ones as extra links below the ad. So your line could turn up in places that you didn't plan.

Pick random threes from your list and read them. "Cat Boarding in Madison | Cat Hotel in Madison | Madison Cat Boarding" is a stutter. Google's rules are also against repeating the same words for no reason, so clean that up for two reasons.

My mix for one ad would be:

- 4 or 5 plain ones, with the search in them
- 5 or 6 that only you can say
- 2 or 3 for the worries
- 1 or 2 that say what to do next, like "See Free Dates Online"

Vary the length too. If all fifteen are 29 characters, every ad looks like a brick wall.

Should you pin a headline to a spot? Google says it isn't recommended for most advertisers. I'd only do it if something *must* be there. If you do pin, give the spot two or three different lines so there's still something to choose from.

## Step 6: Put them in, paused

You can type them into Google Ads by hand. It takes maybe 15 minutes, and it isn't fun. Or you connect your AI app to the account and let it do the typing, but let it build the thing paused, and read it once more on Google's screen before it goes live.

::: chat Sample chat about a hotel that doesn't exist
You: Here are 15 headlines and 4 descriptions. Make a search campaign for leads with them, Madison only, $15 a day.
Mango: Two are too long. “Boarding for Cats With Medication” and “Your Cat Will Sleep in a Real Bed” are both 33. Want to change those first?
You: “We Give Pills Every Day”, and drop the bed. We don’t have beds.
Mango: Then I’ve got 14, that’s fine. The campaign will be made paused, at $15 a day. Shall I create it?
:::

(That chat is made up. Good catch with the beds, though.)

Now think about a second ad in the same group. Google suggests at least two for each ad group. Don't just shuffle the first one. Send the second ad to a different page or give it a different main idea, for example the photo for one and the price for the other.

## Step 7: Come back in a few weeks

In Google Ads, go to **Ads**, find your ad, and click **View asset details**. You'll see each headline with its impressions, clicks, conversions and so on.

Be careful with this table. Headlines never appear alone, so a line may look like a star because it stood next to one. Google says that click rates and costs for a single headline are only a rough direction.

What you can trust is a zero. If a headline still has no impressions after several weeks, Google doesn't think much of it. Replace it.

::: prompt The monthly swap
Here's the asset report for my ad: [paste or attach it].
Here are the headlines that are live: [paste].
Here are new things customers said this month: [paste].

1. Which headlines have had no or almost no impressions after [5] weeks?
2. What idea is behind the ones that get the most conversions? Careful, they never run alone.
3. Write 4 replacements, 26 characters or fewer. Two that go further with the winning idea, two that try something new.

Don't replace more than 3 at once, and tell me which 3 you'd take.
:::

Three at a time, once a month. That's the whole routine.

## 12 tools that help with the steps

I matched each one with the step it's good for. This comes from their own pages and help docs, so I can't tell you which one gets the most clicks for cat hotels.

::: names
:::

## Finding facts and searches

::: tool googlebusiness
best: The words of your customers, already written down
how: Reading my last 30 reviews with a marker in my hand
Your reviews are the best fact sheet you've got, and they're sitting in your free Google profile. "He came home fatter" is a headline waiting to happen.
Copy them into your AI app and ask it to count what people mention. You'd think it's the clean rooms, and it turns out to be the photos.
+ Free, and in the customers' language
+ Shows what they notice, not what you're proud of
- You need some reviews first
- Don't quote someone by name in an ad without asking
overall: Overall, open this before you open any generator.
:::

::: tool mangools
best: Checking if anybody searches for your favorite phrase
how: Five free lookups on a Monday morning
Mangools has a keyword tool that's friendlier than Google's own. Type in "cat hotel madison" and you get the search volume, the price of a click and a pile of related searches.
You can look up five terms a day for free. That's enough for a small business that's patient. Basic is $37.70 a month if you pay for the year.
+ Easy to read, even on day one
+ A free version without a card
- It's an SEO tool at heart, so it won't write or manage ads
- Small cities show small numbers
overall: Overall, good for step 2 if Keyword Planner scares you.
:::

::: tool semrush
best: Seeing what the hotel across town says in its ads
how: Writing down three competitors' lines, so I don't write them again
You want headlines that nobody else has. For that you need to know what they have. Semrush shows the ads that other companies run on Google and the keywords they pay for.
It can write ads too, 100 a month on the $99 plan. I'd come for the spying and treat the writing as a bonus.
+ Tells you which lines are already taken
+ A week to try it
- $99 a month is too much for eleven suites
- Tempts you to copy, and that's the opposite of the idea
overall: Overall, take the free week, make notes, and cancel if you're small.
:::

::: tool callrail
best: Hearing the question that comes before the booking
how: Listening to ten calls and writing down the first sentence
This one's an odd choice, I know. CallRail tracks which ad made the phone ring, and its higher plans write summaries of the calls.
The first sentence on a call is often a better headline than anything you'll make up. If six out of ten people start with "do you also take cats that need medicine?", there's your line.
+ Real questions from people who are ready to book
+ Shows which ads bring calls
- From $55 a month, so it has to earn its keep in other ways
- You need to tell callers that they're recorded
overall: Overall, only for businesses that live on the phone. For those, it's gold.
:::

## Writing and counting

::: tool claude
best: The three prompts from above
how: A project called "Quiet Cat" with the fact sheet in it
Any good chat app can do this part. I'd pick Claude because it takes a long list of "don'ts" seriously, and this job is mostly don'ts.
Put the fact sheet into a project, and you won't have to paste it again. You can use the free plan for that.
Don't let it do the counting, please. We've been through this.
+ Listens to rules
+ Remembers your facts within a project
- Loves a neat pattern, so watch for 15 lines with the same rhythm
- Gets the character count wrong with a straight face
overall: Overall, the writer in the team. Just give it an editor.
:::

::: tool googlesheets
best: Counting, sorting and saying no
how: One column for the line, one for =LEN, one for "could a competitor say this?"
There's nothing clever about it, and it does two jobs that AI is bad at. It counts, and it remembers what you've tried before.
Add a tab with old headlines and what became of them. In a year, that tab is worth more than any generator.
+ Free with a Google account
+ Always counts right
- Doesn't write
- You have to keep it up to date
overall: Overall, boring in the best way.
:::

::: tool ppcadeditor
best: Seeing the ad before it's an ad
how: Showing the owner how it looks on a phone
A list of 15 lines doesn't look like anything. PPC Ad Editor shows them as a real Google ad, and you can use the editor without an account.
If someone else has to say yes, the paid version gives you a link for approvals. It costs from $149 a month, so that's for agencies.
+ The editor's free and needs no sign-up
+ Stops the "I imagined it differently" talk
- The approval part is expensive for one business
- Looks aren't results
overall: Overall, use the free part for step 5.
:::

## Getting them into Google

::: tool googleads
best: Swapping weak headlines later on
how: The asset report on the first Monday of the month
You'll do step 7 here, no matter where you wrote the lines. The report shows you every headline and what it did, and you can edit or pin right there.
Google may offer to write text for you automatically. It'll use your website for that. If your site is as bland as most, so will be the text. I'd keep it off until your own lines are in.
+ The only place with the real numbers per headline
+ Doesn't cost extra
- The numbers for a single line are easy to misread
- Keeps nudging you towards its own suggestions
overall: Overall, you can't avoid it, so learn where the report is.
:::

::: tool googleadseditor
best: Many ad groups at once
how: Pasting three ads for three groups from the sheet
With three groups and two ads each, you've got 90 headline boxes to fill. The free Editor lets you paste them from a spreadsheet, shows an error if a line is too long, and changes nothing online until you post it.
It isn't pretty. It was built for people who do this all day long.
+ Finds lines over 30 characters before Google does
+ Free
- Takes some getting used to
- Overkill for one ad
overall: Overall, worth learning once you've got more than five ad groups.
:::

::: tool adspirer
best: Going from keywords to a finished search campaign
how: Asking it for click prices first, then for the build
Adspirer plugs into ChatGPT and other AI apps. It looks up keywords with what they cost and builds the search campaign from there, paused.
So steps 2 and 6 happen in the same chat. There are 15 tasks a month for free, and one campaign with some research uses up a few of them.
+ Keyword prices and campaign in one spot
+ Its plugin works on the free ChatGPT plan
- Tasks are counted, so plan before you ask
- If you let it write as well, check for generic lines
overall: Overall, the smoothest one if Google is all you need.
:::

::: tool mango
best: Search ads now, and the same offer on Meta next month
how: Handing over my 15 lines and getting a paused campaign back
With Punchy Mango, your AI app does the writing, and the tool puts the result into a new Google search campaign. It's paused when it arrives, and it's only created after you've said yes. It can go for leads or for traffic.
The advantage is what comes after. The Quiet Cat could turn "A Photo Every Evening" into an Instagram ad in the same conversation, because it covers ten ad platforms.
Two limits matter a lot for this topic. It can't change the words of a Google ad that's already live, so the monthly swap happens in Google Ads. And it can't add negative keywords, so "cat hotel movie" is yours to block.
+ Everything's paused until you turn it on
+ Not only Google
+ Free for one ad account and 15 tasks a month
- Can't edit live Google headlines
- No negative keywords or search terms
- Only search campaigns on Google
overall: Overall, good for the first launch. For the upkeep, you'll be in Google Ads.
:::

::: tool notfair
best: Finding out if the swap helped
how: Changing three headlines, then asking two weeks later
You replaced three lines. Was that good? Most people never check. NotFair compares the time before and after a change, and on Google it can undo it.
The free plan has everything for a week, and then 300 operations a month with two ad accounts.
+ Closes the loop that everyone leaves open
+ An undo for bad ideas
- A small account needs more than two weeks for a clear answer
- $99 a month if you outgrow the free plan and pay monthly
overall: Overall, a nice habit for people who change things a lot.
:::

## If you only do three things

Write the fact sheet. Ask three times and not once. Count in a spreadsheet.

You can do all of that with **Claude** and **Google Sheets**, for free, before dinner. Then choose how the words get into Google:

- **One small campaign:** type it into **Google Ads** yourself. You'll learn something.
- **You also need keyword prices:** **Adspirer**.
- **You'll advertise in more places than Google:** **Punchy Mango**.
- **Lots of ad groups:** **Google Ads Editor**.

If you'd rather compare tools that spit out headlines by themselves, there's a list of [AI headline generators for Google Ads](/blog/best-ai-headline-generators-for-google-ads).

Google writes more and more of these lines on its own, and it's going to get better at it. But it reads your website to do that. So the fact sheet isn't really for the AI you're using today. It's for whatever comes next. If nobody has written down that there are zero dogs, no machine will ever say it.

Good luck. And bring the cat something nice from your trip.
