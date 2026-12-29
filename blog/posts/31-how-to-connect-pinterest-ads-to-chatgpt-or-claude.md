---
title: How to connect Pinterest Ads to ChatGPT or Claude
keyword: connect pinterest ads to chatgpt
kind: How to
live: 2027-01-04T17:24:00Z
desc: Pinterest has its own AI connection, but only by invitation. How to connect your ads today, which of seven roles to ask for, and 12 tools sorted by Pins.
---
Pinterest is the only ad platform where people save your ad on purpose.

Think about how strange that is. Someone sees your garden bench, pins it to a board called "Terrace one day", and comes back in April with a credit card. Your report for this week says the ad didn't sell anything. And it kind of did.

So if you connect Pinterest Ads to ChatGPT or Claude and ask the same things you'd ask about Google, you'll get answers that are correct and not very helpful. I think you should set it up a bit differently.

I'll cover Pinterest's own connection (and why you probably can't have it yet), the role to ask for, how to connect today, how budgets behave, and the questions that fit how people use Pinterest. Then I've got 12 tools for you, sorted by one simple thing: what they can do with a Pin.

Got your moodboard ready? Good.

## Pinterest has its own connection, by invitation

In June 2026 Pinterest announced the Pinterest MCP Server. That's an official way for AI apps to read and change things on Pinterest. It started with a few big agency partners.

Since November, Pinterest also lets in developers who ask. There's a post in its community forum with a survey, and if they pick you, you get access and the list of what it can do. The page about it promises Pins, boards, trends and audience info along with the ads side.

If you like being early, fill in the survey. It's free and you've got nothing to lose.

But I wouldn't wait for it. There's no public date, and the tools below work now.

## Ask for the right one of seven permissions

Pinterest splits its ad account permissions into seven, which is a lot. These are the ones you'll care about:

- **Analyst** sees all the reports and can't touch campaigns.
- **Campaigns** can create and edit campaigns, but can't create audiences.
- **Audience** can create audiences, and that's it.
- **Catalogs** looks after your product feed.
- **Finance** comes in two versions, one that reads and one that edits.
- **Admin** gets everything.

Look at the second and third again. If you ask your AI for a campaign with a new audience made from your store visitors, and your login only has Campaigns, the campaign part works and the audience part fails. Ask for both, or have someone make the audience for you.

There's one more. The ad account and the **profile** where your Pins live are separate. If you want a tool to make new Pins, your login needs the right to publish on that profile as well.

Are you an agency? Then you should be added as a **Partner** and not as an employee. And everybody needs a Pinterest business account, even the person who only wants to look at a report.

## Hook it up

Since the official server isn't open, you go through a tool. It takes a few minutes.

1. Choose one from the list below and make an account there.
2. Connect Pinterest inside that tool. You'll land on Pinterest's own sign-in page and see what it's asking for.
3. Add the tool to your AI. In Claude, search for it in the connectors list, or paste its address as a custom connector. In ChatGPT, search the plugins first.
4. Start a new chat and send the message below.

::: prompt First message for a new Pinterest connection
Read only. Don't change anything.

1. List every Pinterest ad account you can reach, with its country and currency.
2. For [ad account], show last week's spend, saves and outbound clicks.
3. Tell me which attribution window those numbers use.
4. Can you create Pins, use Pins I already have, or neither?
:::

If ChatGPT won't let you paste an address, that's about your plan, and [this guide](/blog/how-to-connect-google-ads-to-chatgpt) goes over the ways around it.

## Watch the attribution window

I had you ask about this in the first message, and there's a reason.

If nobody picks anything, Pinterest's reports count sales up to **30 days after a click** and **1 day after somebody only saw the ad**. You can change it to 30, 7 or 1.

So take two people looking at the same campaign. One has it on 30 days and the other on 7. They'll have completely different opinions about it, and they'll both have a screenshot. Put the window in every question and save yourself the meeting.

There's also a limit on how far back things go. Pinterest's normal reports for tools reach back **90 days**. Some tools can order a longer report, but if you ask for "same time last year" and get a blank, that's why.

For a seasonal platform, 90 days is annoying. I'd save an export every month, so next autumn you have something to compare with.

## A daily budget is an average here

Pinterest doesn't show one minimum that fits everyone. For its automated Performance+ campaigns it says there's no fixed minimum, and suggests a daily budget of at least **five times what you want to pay per result**.

If you're happy to pay $12 for a sale, that's $60 a day. If that's too much, you could aim for a cheaper action first, like an add to cart.

With a Performance+ daily budget, $100 a day means "$100 on average, from Sunday to Saturday". Pinterest tries not to go over $125 on any one day, and then it spends less on another. So tell your AI this:

**Judge Pinterest budgets by the week, not by the day.**

Otherwise it'll warn you about overspending every second morning.

## Keywords, and starting early

People search on Pinterest, a lot. So your ads can use keywords, with broad, phrase, exact and negative ones like you'd have in Google.

Pinterest suggests at least 25 for each ad group. An AI is really good at that. Give it a photo and it'll come up with "small balcony ideas", "narrow outdoor table" and 40 more, and you delete the silly ones.

And they start early. Opus Growth's page passes on Pinterest's advice to have campaigns ready a couple of months before the season. Markifact says holiday searches begin to climb in September.

::: prompt Plan my next season
I sell [products] in [country]. For each product, tell me when people start searching for it on Pinterest, and when it peaks.

Then make a calendar:
- when the Pins should be ready
- when the campaign should start
- 25 keywords for each ad group, with match types
- 10 negative keywords

If you don't have real trend data from Pinterest, say so, and mark your guesses.
:::

That last line matters. Not every tool can see Pinterest's trends, and AI apps love to sound sure about July.

## Questions for a platform where people save things

**"Which Pins get saved a lot and hardly get clicked?"** People like the picture, and something stops them from going to your site. Maybe there's no price, or maybe it looks like a photo and not a product.

**"How much free reach did we get from saves?"** When somebody saves your ad to a board, more people can see it and you don't pay for that. Leave it out and Pinterest looks worse than it is.

**"Do people start on the phone and buy on the laptop?"** For furniture and weddings, I'd expect that. Don't cut your phone ads before you've checked.

**"Which of my normal Pins should become ads?"** You already know they work. You don't need a designer for this one.

::: chat Sample chat with made-up numbers
You: The linen curtains ad has a bad return. Should I turn it off?
ChatGPT: On a 7-day window it returned 0.9. On a 30-day window it’s 2.6. It also has the most saves in the account, 1,140 this month.
You: So people are thinking about it.
ChatGPT: That’s how I’d read it. I’d keep it, and look again when this month’s savers have had 30 days.
:::

## 12 tools for Pinterest Ads, sorted by Pins

On Pinterest, the Pin is the ad. So that's how I sorted these: some can make a new Pin, some can use the Pins you have, and some don't touch them at all.

This list comes from the companies' own Pinterest pages. I haven't run a season on each of these (that'd take me 12 years).

::: names
:::

## Can make a new Pin for you

::: tool porter
best: Doing the whole Pinterest job from one chat
how: Saving a photo as a Pin and promoting it, all paused
Porter Metrics is a marketing connection for Claude and ChatGPT, and I think its Pinterest side is the nicest one here. It creates campaigns, keywords, audiences and Pins, with images, carousels or video.
Say you've got a photo and a board called "Spring launch". It can put the Pin on the board, build the ad around it and leave everything paused for you to check.
The free plan has three accounts and doesn't end. The catch is 30 days of history, and you've just read why that hurts on Pinterest.
+ Makes Pins, keywords and audiences
+ Free for 3 accounts
+ Asks before it writes anything
- Only 30 days of history for free
- You pay per account after that
overall: Overall, it's where I'd start with Pinterest.
:::

::: tool pipeboard
best: Shops with a product catalog
how: Checking the preview, then switching on the ads
Pipeboard is a set of connections for ad platforms, and the Pinterest one has more than 40 tools. It makes Pins and shows you a preview of the ad, which I'd never skip on a platform that's all about looks.
It also works with your product catalog, and with sending sales back to Pinterest from your own server. If you've got 800 products, the catalog is the part that counts.
+ Ad previews before launch
+ Works with product catalogs
+ Starts free with 2 accounts
- The free 30 runs a week won't cover a busy shop
- You connect each ad platform by itself
overall: Overall, a solid choice for online stores.
:::

::: tool markifact
best: Single image ads, with someone checking each one
how: Drafting ten Pin ads with titles and links
Markifact is an approval-first connector for marketing tools. For Pinterest it drafts image Pin ads with the title and the link, and none of them exist in your account until you say so.
It checks which numbers Pinterest can really give before it asks. Fewer made-up columns, basically.
If you want video or carousels, its page only talks about single images. And $79 a month is a lot if you only do Pinterest.
+ Nothing is created without a yes
+ Reads saves next to clicks and sales
+ You can switch between several accounts
- Single images only, going by its page
- The most expensive start in this group
overall: Overall, it's good for agencies that use its other platforms too.
:::

::: tool mango
best: People with products and no pretty pictures
how: Making five lifestyle images from one product photo
Punchy Mango is a chat connection for ten ad platforms that also makes images and video. You see what a picture costs before it's made.
On Pinterest, that's most of the work. A bench on a white background gets ignored, and the same bench on a sunny terrace gets saved. You could make a few versions, pick one and have it set up a paused campaign.
It has some real gaps for this platform. It can't work with a product catalog, and it can't add negative keywords. A big shop will hit that wall in the first week.
+ Images made in the same chat as the ads
+ You approve each change
+ Daily spend limit per account
- No catalogs, so no product feed ads
- No negative keywords
overall: Overall, nice for a small brand with ten products, and wrong for one with a thousand.
:::

## Uses the Pins you already have

::: tool opusg
best: Timing the season with Pinterest's trend data
how: Asking when to start, then building it from an old Pin
Opus Growth is an ads connection that can look up when a search picks up on Pinterest. Ask about "patio string lights" and it tells you when people begin looking, so you know when to be ready.
Then it builds the campaign around a Pin you've already published, with keywords in all the match types. You publish the Pin yourself first, it won't do that for you.
It can reach back about two and a half years by asking Pinterest for a special report. For comparing seasons, that's gold.
+ Real trend data
+ Long history when you need it
+ Suggests keywords and negative ones
- You publish Pins yourself
- No free plan after the trial
overall: Overall, it's the one that understands the calendar.
:::

::: tool composio
best: Making 30 ads from 30 Pins
how: Handing it a list of Pins that did well
Composio is a connector for 2,000 apps, and it treats Pinterest Ads as a long menu of single actions. One of them turns up to 30 existing Pins into ads at once. Another makes a preview from a Pin or an image link.
It can also set up Pinterest's own experiments, if you like a proper A/B test.
Nothing here explains Pinterest to you. You bring the plan and it does the typing.
+ Does lots of ads in one go
+ A/B tests and previews
+ Generous free plan
- No advice, only actions
- The paid plan isn't open yet
overall: Overall, great for somebody who knows Pinterest well and hates clicking.
:::

::: tool adkit
best: Copying what works to a new audience
how: "Same ad group, but for women 25 to 44"
AdKit is a draft-first ads tool, and its Pinterest support is still new. You switch on advanced access in your project before you can use it.
It copies campaigns and ad groups, then makes ads from Pins you're already advertising. It can't create new Pins yet, and it says so on the page. I like when a company just says it.
You could use it to move $20 a day from the spring campaign to the gifts one, look at the draft, and press approve.
+ Drafts to look at before anything's live
+ Says clearly what it can't do
+ Compares weeks up to 90 days back
- No new Pins for now
- One extra setting to turn on first
overall: Overall, fine for running what you have, a bit early for starting from zero.
:::

## Doesn't touch your Pins

::: tool paidsync
best: Pausing and moving budgets, and nothing scarier
how: A short check every Monday
PaidSync is a connection for 14 marketing platforms. For Pinterest it's honest that it only manages what's running. It pauses, turns on, changes budgets and edits ad groups, and doesn't create campaigns or upload Pins.
For some people that's perfect. Your designer makes the Pins in Pinterest, and you ask the chat what to turn down.
Big changes show you a test run first.
+ Clear about its limits
+ 100 free tasks a month
+ Google Analytics is in the same connection
- Can't build anything new on Pinterest
- Nothing for catalogs
overall: Overall, a good remote control for campaigns that already exist.
:::

::: tool synter
best: Free reading, with a cheap way to do more
how: A weekly look at spend and outbound clicks
Synter is an open-source connection with a hosted version. Reading your Pinterest numbers costs nothing, and for $20 a month it can make campaigns and ad groups that stay paused.
The Pinterest part is smaller than on its other platforms. It gets you the campaign and the ad group, and you'd add the Pins in Pinterest.
+ Reading is free
+ $20 for the first paid plan
+ Campaigns wait for your approval
- Doesn't go as far as the Pin
- You'll see some code on the setup page
overall: Overall, a cheap one to have around if you're not afraid of a technical page.
:::

::: tool windsor
best: Pinterest numbers next to your shop's numbers
how: Comparing Pinterest's sales with what the store says
Windsor.ai is a data connector with 199 fields for Pinterest alone. You'd use it to put Pinterest next to Shopify or Google Analytics and see if they agree (they won't, but by how much?).
It can pause things, turn them on and set budgets. It doesn't create.
+ Hundreds of other sources
+ Free plan with one source
+ Simple changes are possible
- Comparing two sources needs a paid plan
- No campaign building for Pinterest
overall: Overall, pick it when the question is "is this real?"
:::

::: tool twominutereports
best: Seeing how saves turn into checkouts
how: Asking about free reach and phones in one go
Two Minute Reports is a reporting tool with more than 500 Pinterest fields. It keeps paid and free reach apart, and it can follow people from phone to laptop, with nine different paths.
Those two are the questions I'd most want answered on Pinterest. It also shows where people stop watching your video Pins.
It can't change anything, and it starts at $81 a month on the yearly plan.
+ Best view of saves and free reach
+ Follows people across devices
+ Unlimited teammates
- Not cheap for one shop
- Reading only
overall: Overall, it's for the person who has to prove that Pinterest works.
:::

::: tool swydo
best: Explaining Pinterest to a client
how: A summary of saves, checkouts and free reach
Swydo is a reporting tool for agencies, and it lets Claude or ChatGPT read your clients' accounts. Clients often don't get Pinterest, so a plain summary of what got saved and what got bought is useful.
You can also run the same questions for every client in a row, which is nicer than it sounds.
+ Made for lots of clients
+ Shows free reach from saves
+ 14-day trial without a card
- Can't make changes
- Too much for a single brand
overall: Overall, good for agencies who keep having to defend the Pinterest budget.
:::

## Which one goes on your board?

Start from your Pins, because that's what decides it.

If you **have photos and no Pins**, go with **Porter Metrics**. If you don't even have photos, that's when **Punchy Mango** makes sense.

If you **have a big catalog**, go with **Pipeboard**.

If you've been **pinning for years** and never paid for it, **Opus Growth** or **Composio** will turn the good ones into ads.

If **someone else makes the ads** and you only watch the money, **PaidSync** or **Synter** is plenty.

And if you need to **prove it to somebody**, it's **Two Minute Reports**.

When Pinterest opens its own server to everyone, I'd expect it to be strong on trends and boards, since nobody else has that data. I'll be curious about that one. If you advertise in other places too, my list of [AI tools for paid social](/blog/best-ai-paid-social-tools) has more to look through.

One last thing before you go. Find the Pin that people save the most and check if there's an ad on it. If there isn't, you know what to do this afternoon.
