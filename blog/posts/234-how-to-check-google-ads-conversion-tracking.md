---
title: How to check Google Ads conversion tracking
keyword: check google ads conversion tracking
kind: How to
live: 2027-03-14T02:30:00Z
desc: What each tracking status in Google Ads really means, how to test forms and calls with Tag Assistant, what a green light hides, and 13 tools.
---
Google Ads has a small dictionary that nobody hands you.

"Unverified" doesn't mean that Google doubts your honesty. "No recent conversions" can mean that everything's fine. "Recording conversions" sounds like the finish line, and it's possible that it's recording complete nonsense. And "Tag inactive" is the one you should worry about, though it's the one that sounds like a nap.

If you've ever stared at that column and thought "so... is it working or not?", this is your post.

I'll translate all six status messages first. Then we test one form and one phone number with Google's own test tool, which takes about 15 minutes. And then there's the part I care about most: five questions that a green light doesn't answer. That's where the money gets lost, because Google's automatic bidding believes whatever you count. Tell it that opening the contact page is a customer, and it'll bring you hundreds of people who love opening contact pages.

At the end there are two prompts and 13 tools. The status messages and steps come from Google's help pages, as they are today.

Seat belt on, mirrors, let's go.

## A driving school with too many students

**Left Turn** is a driving school with three cars. Its ads cost $45 a day, and one customer is worth around $600. I've invented the school, along with Rosa, who runs it.

Google Ads says 52 conversions last month. Rosa has 11 new students. She'd love to know who the other 41 are.

## The dictionary

Open **Goals**, then **Summary**. In the **Conversions** dropdown, choose **All conversions**. There's a column called **Tracking status**, and here's what it's telling you:

- **Unverified:** Google hasn't seen the tag yet. If you set it up an hour ago, wait. If it was last week, something's missing.
- **No recent conversions:** The tag's there, Google has seen it, and nobody has converted in the last seven days. For a school with two bookings a month, that's Tuesday. For a busy shop, it's a fire.
- **Recording conversions:** It's counting. What it's counting is another question.
- **Tag inactive:** Google can't find the tag anymore, and nothing came in for a week. Someone has changed the website.
- **Needs attention:** There's a problem with the setup. Hover over it.
- **Removed:** Somebody switched it off.

Always hover. When the tag went missing, the little window shows you when it was last seen. Then ask what happened on the website that day. The usual answer is "the new design".

## Test the form

Google's test tool is **Tag Assistant**. You start it from the same place:

1. Hover over the status and click **Troubleshoot**.
2. Enter the page where people land. Not the thank-you page! You want to walk the whole road.
3. Your site opens in a second window that's connected to the tool.
4. Fill in the form like a new student. Write TEST as the name, so Rosa doesn't call you.
5. Go back to the first window and look for your conversion.
6. Click **Finish**.

After about 30 minutes, the status in Google Ads changes. It might say "No recent conversions" after a successful test. That's okay. The tag's confirmed, and it's waiting for a real person.

If you manage your tags with Google Tag Manager, test the live version. It has happened to better people than us that everything worked in the preview and nobody ever pressed **Publish**.

And if you don't see the conversion:

- Is Google's basic tag on each page, also on the thank-you page?
- Does the form show a thank-you message without a new page? Then a setup that waits for a page address will wait forever.
- Is the form from another service, on another domain?

## Test the phone

Forms are the easy half. For Rosa, two out of three students call.

A call from an ad only counts if it's long enough, and you choose how long. If it says 60 seconds, then a 40-second "do you teach on Saturdays?" isn't counted, and that's probably right.

- Open the call conversion and look at the **minimum call length**.
- Check that call reporting is on for the account.
- Call through the ad and talk for longer than the limit. (Your own ad costs you a click. Once is fine.)
- Look tomorrow, not in five minutes.

One thing that confuses everybody: Google books a conversion on the day of the click, and not of the call. If somebody clicked on Monday and booked on Friday, Monday's number goes up. So last week isn't finished yet, and it'll look better in a few days.

## Five questions that the green light doesn't answer

Rosa's form says "Recording conversions". So do four other things in her list. That's the whole mystery, and we'll solve it now.

**1. What's being counted?**

Read the list aloud. "Booked a trial lesson." Good. "Clicked on phone number." Hm. "Visited the prices page." That's not a student, that's a parent with a calculator.

**2. Which ones does Google aim for?**

Each conversion is **primary** or **secondary**. Primary ones go into the "Conversions" column, and automatic bidding goes after them. Secondary ones are only there for you to look at.

Rosa's prices page was primary. 29 of the 52 came from there. She sets it to secondary and leaves booking and long calls as primary.

**3. Every or one?**

Under **Count**, there's a choice. **Every** is for shops: three orders are three sales. **One** is for leads: if a nervous 17-year-old sends the form three times, it's one student. Rosa's form was on "Every".

**4. Is it counted twice?**

This happens when the website has Google's tag in a plugin, and again in Tag Manager. Google calls it double tagging. Or the same booking gets counted by Google Ads directly, and it's imported from Google Analytics. Pick one and make the other one secondary.

A hint: if your conversion rate looks incredible, don't believe it. It can even go over 100%, when each click counts several times.

**5. What's a customer worth?**

If you sell different things, one fixed value for all of them teaches Google that a $15 theory book is as good as a full course. For different values, the tag has to pass on the real amount. If you've got leads, a careful estimate is better than nothing.

After the cleanup, Left Turn had 14 conversions for that month. 11 students, two who thought about it, and one wrong number who talked for a very long time.

::: prompt Clean up my conversion list
Here are all conversion actions from my Google Ads account: [paste the table: name, source, status, primary or secondary, count, value, conversions in the last 30 days].

My business: [what you sell]. A real customer does this: [e.g. books a trial lesson or calls for more than a minute]. Real customers last month: [number].

1. For each action: is it a customer, a good sign, or noise?
2. Which ones could be counting the same thing twice?
3. Suggest primary or secondary, and "every" or "one", with a reason in half a sentence.
4. How many conversions would last month have had with your suggestion? Compare it with my real number.

Change nothing. If you're unsure about one, ask me what it means.
:::

## After you've changed something

Go slowly here. If you use automatic bidding, it has been learning from the old numbers. When 52 becomes 14, it'll need time to understand its new world. Google says you should judge results over one or two conversion cycles, so the time that people normally take from click to booking. For Rosa that's about two weeks.

If you've set a target cost, it won't fit anymore either. $26 per "conversion" was a fantasy. $96 for a real student is the truth, and with $600 per student it's a really good one.

So change the counting first, then adjust the target, and leave everything else alone for those two weeks.

::: prompt A monthly check in five minutes
Compare these two lists for last month.

Google Ads, per conversion action: [paste: name, conversions, status, last seen].
My own list: [bookings, orders or calls, with date and "came from" if known].

Tell me in at most 8 lines:
- where the two numbers are far apart, and in which direction
- any action that suddenly went to zero, or doubled
- any day with a strange jump
- one thing I should test by hand this week

Remember that Google books conversions on the day of the click, and that the last days aren't complete.
:::

## 13 tools for the check

The first two are all that Rosa needed. The rest are for shops, for agencies, or for people who never want to do this by hand again. I've read about them and haven't tested them on real students.

::: names
:::

## The free ones from Google

::: tool googleads
best: The status, and the settings behind it
how: Goals, Summary, All conversions, on the first of each month
Everything from the dictionary and the five questions is in here. Open each conversion once and read its settings. It takes ten minutes, and hardly anyone has ever done it.
+ Shows when a tag was last seen
+ The primary switch is worth more than most tools
- "Recording" says nothing about sense
- The settings have moved around a lot
overall: Overall, this is where the 41 ghosts were hiding.
:::

::: tool tagassistant
best: Walking the road from ad to thank-you page
how: One test booking after every change to the website
You click through your site, and it writes down which Google tags reacted. If you need help, share the session with somebody who knows more.
It's a bit technical. You can ignore nearly all of it and just look for the name of your conversion.
+ Shows exactly where the road ends
+ Costs nothing
- No idea about Meta or TikTok
- One visit at a time
overall: Overall, the test drive.
:::

::: tool googleanalytics
best: Seeing what happens before the form
how: DebugView during the test, then the numbers a day later
In Analytics you can follow your own test visit live, step by step. That's helpful when the form counts and the numbers still look odd.
If you import from here, remember question 4 and don't count it in two places.
+ Shows people who began and gave up
+ Free
- Counts differently from Google Ads, so they won't be equal
- Imports can take a day or two
overall: Overall, useful as a witness, dangerous as a second counter.
:::

## For the phone

::: tool callrail
best: Finding out what the calls were about
how: Marking each call "student" or "not", for one month
Google knows how long a call was. CallRail also knows which keyword it came from, and can record it or write down what was said. So "a long wrong number" stops being a customer.
The first plan's $55 with 250 minutes. You have to tell callers about recordings.
+ Good and bad calls become different numbers
+ You hear how your own office sounds
- 250 minutes are gone fast with chatty teenagers
- Someone has to do the marking
overall: Overall, a must if most customers call.
:::

## For bookings that come later

::: tool zapier
best: Telling Google who became a real customer
how: New row "paid the first lesson" goes back to Google Ads
A form isn't a student yet. When Rosa ticks "paid" in her list, Zapier can pass that on, and Google learns to look for people who pay.
There's a free plan for small numbers.
+ Teaches bidding the difference
+ No code
- Fails silently if someone renames a column
- You need to keep the click ID from the form
overall: Overall, the step after this post, if you've got leads.
:::

::: tool hubspot
best: Following a lead from click to contract
how: One field called "became a customer", and somebody who fills it in
If three people answer the phone, a paper list won't last. HubSpot keeps contacts and their source together, free for two users.
It won't check your tags. It gives you the honest number to compare them with.
+ The truth for question 1
+ Free for a small office
- As good as the discipline of the people using it
- Big plans cost big money
overall: Overall, a good home for "real customers last month".
:::

## For shops

::: tool elevar
best: Order values that have to be right
how: Looking up five orders and what Google received
For a shop, question 5 is the big one. Elevar sends orders to Google and others from a server, with the real amounts, and logs what arrived.
Free up to 100 orders a month, then $225.
+ You can look up a single order
+ Less gets lost in the browser
- Not for a driving school
- Quite a jump in price
overall: Overall, good for growing Shopify stores.
:::

::: tool stape
best: Moving Google's tags to a server
how: The free check first, and hosting only if there's a gap
If many of your visitors block scripts, some conversions never get counted. Stape hosts Tag Manager on a server, so more of them do.
Small sites can start for $0, and Pro is $20 a month.
+ Cheap for what it does
+ Quick free check
- You need to know Tag Manager, or someone who does
- Not a fix for wrong settings
overall: Overall, a second step. Clean up first.
:::

## For people with an AI app

::: tool adloop
best: Google Ads, Analytics and Tag Manager in one question
how: "Is the booking counted in both Ads and Analytics?"
Question 4 is annoying to answer by hand, because you need to look in three places. AdLoop connects all three to your AI app and can compare them.
One account per platform is free, with 250 operations a month.
+ Looks at the tags and the numbers together
+ Shows you a change before it's made
- Setup takes a while
- Not for TikTok or Pinterest
overall: Overall, the best AI helper here if you live in Google's world.
:::

::: tool mango
best: Noticing tracking trouble while you check the ads
how: "Which of my campaigns spend money without any conversions being recorded?"
Punchy Mango reads your ad accounts in ChatGPT, Claude or Cursor (now Grok Build), and tracking problems are one of the things it looks for. That's good for the first alarm: money going out, nothing coming in.
It doesn't open Tag Manager, and it can't change your conversion settings. For the five questions you'll still go to Google Ads.
+ Same question for ten ad platforms
+ A small free plan
- Finds the symptom, not the broken plugin
- Search campaigns only on Google
overall: Overall, fine as a regular check, and not the tool for the repair.
:::

## For keeping watch

::: tool trueclicks
best: A free audit with tracking in it
how: Reading the tracking section first, before all the rest
It checks a Google Ads account for more than 150 things, and it's free up to $50,000 a month in ad spend. If the tracking is wrong, everything else on its list is based on sand, so start there.
+ Free for nearly everyone
+ Runs again by itself
- Can't know what a real customer is for you
- Won't make a test booking for you
overall: Overall, the easiest safety net.
:::

::: tool trackingplan
best: Websites that change every week
how: An alert when the booking event stops
If a developer changes the site on a normal Thursday, you want to hear about it that day, and not when Google's status turns grey a week later. Trackingplan watches real visits and reports what's different.
From €89 a month.
+ Faster than the status column
+ Watches other platforms, too
- Not worth it for three cars
- Needs time to learn what's normal
overall: Overall, for teams that ship a lot.
:::

::: tool omnibug
best: Finding the second tag
how: One test booking, and then counting Google's lines
Double tagging is easy to see when you look at the raw messages. Omnibug lists them in your browser as you click. Two conversion lines for one booking, and you've found it.
Free and open source, for Chrome, Firefox and Edge.
+ Shows everything that goes out
+ No account needed
- You have to interpret it yourself
- Lives in the developer tools
overall: Overall, a magnifying glass for question 4.
:::

## The short version, for the fridge

Read the status. Test one form and one call. Answer the five questions. Compare with real customers. That's an hour, and I'd do it before spending another dollar.

- **You only do one thing today:** look at which conversions are **primary**, in **Google Ads**.
- **The website is new:** **Tag Assistant**, this afternoon.
- **Most people call:** **CallRail**, or at least a sensible minimum call length.
- **You'd like a free guard:** **TrueClicks**.
- **You ask an AI anyway:** **AdLoop** for Google, **Punchy Mango** if you've got several platforms.

And if tracking turns out to be fine and nobody books, the problem's somewhere else. Then [clicks without conversions](/blog/how-to-fix-google-ads-with-clicks-but-no-conversions) is the next thing to read.

The bidding does more and more of the driving these days. I'm fairly relaxed about that. But a car that drives itself still goes to the address you typed in, and lots of accounts have a typo in there.

Rosa's got 14 on her screen now, and 11 in her cars. She can live with the other three.
