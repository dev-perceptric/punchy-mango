---
title: How to create Microsoft Ads with AI
keyword: create microsoft ads with ai
kind: How to
live: 2027-01-22T06:32:00Z
desc: Create Microsoft Ads with AI from scratch. Keywords, headlines, location setting, tracking, budget and the Google import, with one example and 12 tools.
---
Some office computers have never been asked which search engine they'd like.

Somebody in IT set them up. The browser is Edge and the search is Bing. The person using it has a job to do and doesn't care one bit about any of this. They need a new part, or a repair, or a quote by Friday, so they type it into the bar at the top and click something.

Those are the people I'd build a Microsoft Ads campaign for. Not "everyone on the internet, but cheaper". People at a desk, with a work problem and sometimes with a company card.

The usual advice is to copy your Google campaigns over and be done with it. I'll show you that too, because it's often the right move! But if you don't have Google campaigns, or they're a mess you wouldn't wish on another platform, you can build a small good one from zero. With AI helping, that's an afternoon.

We'll do keywords, ads, the one location setting that costs people money, tracking, the budget, and a paused campaign at the end of it. Then 12 tools, and who I'd use them for.

## Who's behind the desk

This is for **Fixed Point**, a company of three people near Minneapolis. They repair and calibrate the precise scales you find in labs, pharmacies and food factories. A scale that's off by a hair can stop a whole production line. I made the company up, but look around any lab and you'll find a sticker from a real one.

- An average job brings **$420**, and about **$170** of it is left.
- They win one out of every three quotes they send.
- They've got **$600** for the first month.

$600 divided by $170 is 3.5, so four jobs pay for it. Four jobs means twelve quote requests. So a request can cost up to **$50**.

Why Microsoft for these people? The buyer is a lab manager or somebody in quality control. They search for this at work, on a work computer, during work hours. It's about as Bing as a person can get.

And be careful with the opposite case. If your customers are 19 and shop on their phones, I'd put the money elsewhere.

## Have you got Google Ads already? Then stop here

If you've got a Google Ads campaign that works, don't build a new one with AI. **Import it.** That's the fastest thing in this whole post, and it's made by Microsoft.

You sign in to your Google account from inside Microsoft Advertising, choose the campaigns, and it copies them over with keywords and ads. You can do it once, or let it repeat every day, week or month.

Then use your AI for the part that people skip, which is checking what arrived:

::: prompt Check what the import brought
I imported these campaigns from Google Ads into Microsoft Ads: [names].
Compare both, and tell me what's different:
- daily budgets (Microsoft may have raised ones that were too low)
- bids and the bidding method
- locations, and the setting for who counts as being in the location
- negative keywords
- tracking links, and anything that still says "google" in them
- whether the import repeats, and when it runs next

Only tell me. Don't change anything yet.
:::

That line about the links is worth a look on its own. If your links say `utm_source=google`, all your Bing visitors are going to show up as Google visitors. And then Bing "doesn't work", and you switch it off.

If the import repeats, changes you make in Microsoft can be overwritten by the next one. Set it to run once, unless you really want a copy.

Still here? Then you're starting fresh, like Fixed Point.

## Pick words that mean "I need someone to come"

For a repair company there are three kinds of searches:

1. **"scale calibration service minneapolis".** They want someone to come. Yes, please.
2. **"how to calibrate a lab scale".** They want to do it themselves. No.
3. **"lab scale 0.1 mg".** They want to buy one. Also no.

They share nearly all of their words, and that's why a lazy keyword list gets expensive. AI is good at telling them apart if you ask it to sort and not only to list.

::: prompt Sort the searches
We do: [service], for [who], in [area]. We don't do: [list].

Give me 40 searches people might type about this. Sort them into:
A: wants to hire someone now
B: wants to do it themselves
C: wants to buy the product
D: looking for a job, a course or a definition

Turn A into keywords, phrase and exact match, in groups where one ad fits all of the words.
Turn B, C and D into negative keywords. Check that none of the negatives would block something from A.
Don't make up search volumes.
:::

For Fixed Point I'd end up with two groups:

- **Calibration:** "scale calibration service", "balance calibration near me", "lab balance calibration", "pharmacy scale calibration"
- **Repair:** "lab scale repair", "analytical balance repair", "industrial scale repair"

And a list of words to keep out: *how to, DIY, weights for sale, jobs, course, free, bathroom, kitchen, jewelry.*

("Bathroom scale repair" is a real sort of search. I don't want to know the story behind it.)

Seven lab phrases in one city won't bring crowds, and that's okay. We only need twelve requests.

## Fifteen headlines, 30 letters each

The ad is a **responsive search ad**. You write a bunch of headlines and descriptions, and Microsoft mixes them.

- **Headlines:** 3 to 15, with up to **30 characters** each. Microsoft suggests at least eight to ten different ones.
- **Descriptions:** 2 to 4, with up to **90 characters** each.

"Different" is the word people miss. "Scale Calibration Service", "Scale Calibration Services" and "Best Scale Calibration" are one headline wearing three hats.

::: prompt Headlines that don't repeat each other
Write 12 headlines for this ad group: [keywords]. Up to 30 characters, with the count behind each one.

Two each of: what we do, where we are, how fast we come, proof (only from the facts below), price or quote, and what happens if they wait.
Any three of them can appear next to each other, so check that no combination sounds silly or says the same thing twice.
Then 4 descriptions up to 90 characters. Each has to make sense alone.

Facts: [list]. If you need a fact I didn't give you, ask me.
:::

A few that I'd keep:

- *Lab Scale Calibration* (21)
- *Twin Cities, On Site* (20)
- *We Come to Your Lab* (19)
- *Certificate the Same Day* (24)
- *Audit Coming Up? Call Us* (24)
- *Quote Within One Workday* (24)

"Audit coming up?" is my favorite. It's the moment when nobody's comparing prices anymore.

Only write "same day" if it's true, of course. AI loves a promise that it doesn't have to keep.

Add the free extras as well: a phone number, links to the two services, and a few short facts. They make your ad bigger and don't cost anything.

## The location setting I'd check twice

You choose Minneapolis and St. Paul, plus 40 miles. Easy. But there's a second setting behind it that asks *who counts*.

One option is **people in your targeted locations**. The other also takes in people who are *searching for* your location or looking at pages about it.

For a hotel, that's great. For three people with a van, it isn't. A lab in Arizona that has a sister company in Minneapolis doesn't need Fixed Point to come over. So choose the first one: people who are really there.

Then two smaller ones:

- **Hours.** Monday to Friday, 7 am to 6 pm. That's when the labs are open, and when somebody at Fixed Point picks up the phone.
- **Language.** It has to match the language that you write the ads in.

## Tag first, money second

Microsoft's tracking code is called the **UET tag**. You make it once, and it goes on every page of your website. After that you tell Microsoft what counts: in our case somebody sending the quote form, or tapping the phone number.

If you build your site with a common website builder, look for a field for tracking codes. If someone else takes care of your website, send them this exact sentence: "Please add this to the head of every page." Done.

Then send yourself a quote request and see if it's counted. I can't tell you how many people find out in week three that it never was. (I can't, really. But it's a lot, I'm sure.)

## Twenty dollars a day, more or less

$600 over 30 days is **$20 a day**. I'd use one budget for the campaign and let the two ad groups share it.

How much per click? Work backwards again. If one in twelve visitors asks for a quote, and a request can cost $50, then a click can cost a bit over **$4**. I'd set the limit there and see if I get shown at all. If not, either the page has to work better or the word is too expensive for us.

I'd start by hand with the bids, or with a setting that aims for clicks under a limit. Microsoft also has bidding that aims for conversions, but it needs conversions to learn from, and we've got zero. Come back to that after the first fifteen or so.

## Ask for the whole thing, paused

::: prompt One search campaign, switched off
Create a search campaign in Microsoft Ads. Paused.

Name: Search - Calibration - Twin Cities
Budget: $20 a day. Highest bid: $4.
Locations: Minneapolis and St. Paul plus 40 miles, only people who are IN that area
Schedule: Monday to Friday, 7:00 to 18:00
Two ad groups with these keywords: [lists]
Negative keywords for the campaign: [list]
One responsive search ad for each group: [headlines, descriptions, page]
Tracking: ?utm_source=bing&utm_medium=cpc&utm_campaign=calibration

Before you start: is there anything here you can't set? I'll do those by hand. Afterwards, read the campaign back to me.
:::

I'd never skip the "anything you can't set". Tools are different on Microsoft. One can't do schedules, another can't do locations or negatives. That's no drama if you *know*. It's a drama if it quietly leaves it out and your van gets a call from Tucson.

::: chat Sample chat, everything in it is invented
You: Anything you can't set?
Claude: Two things. I can't set the schedule, and the location comes out as the default, which includes people searching about Minneapolis. You can change both in the campaign settings.
You: Fine, I'll do those. Build the rest.
Claude: It's there and it's paused, with 2 ad groups, 7 keywords and 2 ads.
:::

After you switch it on, the ads go through an editorial review. Microsoft says most are done within **48 hours**. If yours is still waiting after two business days, contact support. That's their own advice, and it's better than staring at it.

## Two weeks later, on a Monday

Ask for the **search terms**. Those are the exact words that people typed before they clicked. That's where the truth is.

You'll find five or six that make you laugh, and those go on the list of negatives. You may find one that you hadn't thought of. "Balance out of tolerance", for example, is what a lab person would say, and no AI and no marketing person would ever come up with it. That one gets its own headline.

Then look at where the ads were shown. Microsoft also puts search ads on partner sites, and not only on Bing. If the partners bring clicks and no requests, you can cut them back.

And be patient with the numbers. This is a small campaign on a quiet platform. A week with one request isn't a trend, it's a Tuesday.

## 12 tools that can help with it

I sorted these by what you'd use them for. I went by what the companies write about Microsoft in particular, since a lot of them get vague at that point. I didn't build a campaign with every one.

::: names
:::

## If you're building from nothing

::: tool paidsync
best: Setting up nearly all of it from the chat
how: I'd paste the big prompt from above and see how short the "I can't do that" list gets.
PaidSync takes Microsoft seriously. It has 82 actions that can change something there, and it builds search and Performance Max campaigns. You see each change first, and new ones are paused.
100 tasks a month are free. Building Fixed Point's campaign would use some of those, and there'd be enough left for two or three check-ups.
+ Goes further on Microsoft than most
+ A free plan that's enough for one small campaign
- The first paid plan is $99
- Can't make Shopping campaigns
overall: Overall, the first one I'd open for a new campaign.
:::

::: tool adloop
best: Local companies with a van
how: I'd have it build the search campaign and then check who counts as "in Minneapolis".
Remember the location setting? AdLoop can show you how many clicks came from people who are in your area, and how many only searched *about* it. It also has a look at whether your UET tag works.
And before it adds a negative, it tells you which of your own keywords that would block.
It does search campaigns and nothing else on Microsoft. For us that's everything we need.
+ Catches the location problem
+ Checks the tag before you spend
- Only search
- The free plan covers one account
overall: Overall, if you drive to your customers, take this one.
:::

::: tool synter
best: A cheap paid plan with real building
how: I'd let it set up both ad groups and add an audience for watching only.
Synter builds Microsoft campaigns from $20 a month and can add audiences on top. Microsoft lets you see how different groups do without limiting your ad to them, and that's a nice way to learn who your lab people are.
Its pages feel like they're written for developers. The chat itself is normal.
+ Low price for a tool that builds
+ Audiences are covered
- Reading about it takes longer than using it
- You need to bring the plan
overall: Overall, a fair deal once the free plans get too tight.
:::

::: tool mango
best: A light start on Bing, without learning a new screen
how: I'd ask for a paused search campaign that goes for visits, and set the location and the negatives myself in Microsoft.
Punchy Mango covers Microsoft together with nine other ad platforms. There's a limit you should know about, though. On Microsoft it makes search campaigns for traffic only. So it brings visitors, and it won't aim for quote requests.
For our first month that's okay, because we don't have any requests to learn from. It just means you've outgrown it by month two.
It doesn't do negative keywords or search terms either. You'd be back in Microsoft's own screens on that Monday.
You say yes to each change, and the daily limit of $50 is plenty for us.
+ Simple start with a firm yes or no
+ Good if Google and Meta are in the same chat
- Traffic only on Microsoft
- No negatives, no search terms, no bidding strategies
overall: Overall, okay for a small first try. For a business that depends on Bing, use PaidSync or AdLoop.
:::

::: tool insightfulpipe
best: Checking and fixing with the same tool
how: I'd have it read the finished campaign back to me and compare it with my plan.
InsightfulPipe started with reports and by now has 103 actions for Microsoft. You can decide which ones your AI is allowed to use, so I'd switch off everything with "remove" in its name.
It's $29.99 a month, which sits nicely between free and serious.
+ You choose what it may touch
+ Reads and changes
- No opinion on your keywords
- Lots of actions to scroll through
overall: Overall, good for careful people who like switches.
:::

::: tool adkit
best: Showing the ads to your boss before they exist
how: I'd draft both ads here and send them to the technician who knows what labs worry about.
AdKit makes drafts that a normal human can read and comment on. The technician will tell you that nobody says "precision weighing solutions".
Its Microsoft part is marked as a beta, and you need its Advanced Platform Access for it. For search ads we don't need pictures, which is lucky, because it can't upload those to Microsoft yet.
+ Drafts for people who don't do ads
+ Nothing's published without you, if you set it that way
- Microsoft is still a beta
- Extra access needed
overall: Overall, nice for the words. I'd wait a bit before trusting it with the whole account.
:::

## If you're coming from Google

::: tool pipeboard
best: Setting up and watching the import
how: I'd ask it when the next import runs, and what it'll overwrite.
Pipeboard can manage Microsoft's import jobs. That's rarer than it should be, since the import is how most accounts begin. You can start one, look at the schedule and check the result, all from the chat.
It also creates search campaigns directly, if you'd like to add something that Google doesn't have.
+ Understands the import
+ Builds new ones too
- Expects you to know the Microsoft words
- 30 free runs a week, then $29.90 a month
overall: Overall, my pick if your Microsoft account is a copy of your Google account.
:::

::: tool jumon
best: Seeing if Bing is worth it, for free
how: I'd put the same service on both platforms and compare the price of a request after a month.
Jumon's free plan takes one account on each platform. So you can hold Google and Microsoft next to each other and pay nothing for it.
You get 50 changes in week one. That's about when you'd need them. After that it's 15 a week.
+ A free, fair comparison
+ Only does what your login is allowed to
- 15 changes a week isn't much
- Big step up to the paid plan
overall: Overall, the best way to answer "should we even bother with Bing?"
:::

::: tool opusg
best: People who log in to Microsoft with Google
how: I'd use it for the Monday search terms, and for rejected ads.
It sounds silly, but the login is where many people give up. Microsoft Advertising lets you sign in with a Google account, and lots of tools can't deal with that. Opus Growth has a button for each.
It reads search terms, finds rejected ads, and asks before it changes anything.
+ Both kinds of login
+ Search terms and rejections in one place
- $49 a month after a week of trial
- One account per platform on the normal plan
overall: Overall, easy to live with, if you'll use it for more than Bing.
:::

## To keep it alive afterwards

::: tool opteo
best: Agencies with a drawer full of small Bing accounts
how: I'd click through its suggestions once a week, coffee in hand.
Opteo looks at the account for you and puts suggestions in a list. You approve or skip. For one campaign with seven keywords that's way too much tool. For 20 clients that all have a forgotten Microsoft account, it's a good business.
It starts at $129 a month for ten accounts.
+ Suggestions you can act on
+ Made for several accounts
- Out of proportion for Fixed Point
- You still have to understand what you click
overall: Overall, for agencies, and not for a company with one van.
:::

::: tool microsoftads
best: The settings nobody else reaches
how: I'd do the import, the schedule and the location right here.
Microsoft Advertising is free to use, and it has Copilot built in to help with texts and questions. You can also type in your website and get suggestions for a campaign.
Everything from the "I can't set that" list ends up here. So make yourself at home.
+ The import from Google
+ All the settings, with AI help included
- A lot of menus for a small campaign
- It suggests things that make you spend more
overall: Overall, if you've got a good Google campaign, this is the only one you need.
:::

::: tool microsoftadsmcp
best: Asking Microsoft directly, if you're a bit technical
how: I'd connect it just for reports, and only if I'd already done the registration.
Microsoft has its own free server that your AI can read from. It doesn't change anything, so there's no building with it. And the setup has a step where you register an app, and that's the point where normal people close the window.
+ Free and from Microsoft
+ It can't break anything
- Reads only
- The registration is a small adventure
overall: Overall, good for reports in a company that has an IT person.
:::

## Where I'd put the $600

If you've got a decent Google campaign: **Microsoft's own import**, today, and then **Pipeboard** if you'd like someone to keep an eye on it.

If you're starting at zero like Fixed Point: **AdLoop** if you work in one area, or **PaidSync** if you want the most done for you. **Jumon** is the free way to compare it with Google. **Punchy Mango** is fine for a light start, if you know that it only goes for visits. And I'd leave **Opteo** to the agencies.

The login part has its own post, with the steps for each way in: [how to connect Microsoft Ads to ChatGPT or Claude](/blog/how-to-connect-microsoft-ads-to-chatgpt-or-claude).

What I find interesting is where Microsoft is heading with this. Copilot sits on the same office computers, and Microsoft already shows ads in there. So the lab manager may soon just *ask* for someone to fix the scale. I'd guess that the companies with clear, boring, honest ads have the best chance of being the answer.

Until then, there's a person at a desk with an audit on Friday. Go and be easy to find.
