---
title: How to Run Google Ads From ChatGPT
keyword: run google ads from chatgpt
kind: How to
date: 2026-12-29
desc: Connect Google Ads to ChatGPT, find wasted spend, build a campaign and approve it safely. With prompts to copy and 12 tools compared.
---
ChatGPT knows a lot about Google Ads and nothing about yours.

Ask it why your cost per click went up and it'll give you eight sensible reasons, all of them true for somebody. It can't see that your budget ran out by 2 pm yesterday, or that you've paid for the word "jobs" since August. Most guides stop at this point and hand you forty prompts for writing headlines.

Headlines are useful, but they aren't running your ads. To run them, ChatGPT needs a connection to your account, and you need a way to stop it doing something silly with your card.

**To run Google Ads from ChatGPT, add an app that connects ChatGPT to your Google Ads account, sign in on Google's own page, and ask it to check your campaigns. Then have it suggest changes or build a new campaign, and approve each one before it goes live.** Keep new campaigns paused until you've looked at them in Google Ads yourself.

- For writing headlines and keywords, plain ChatGPT is enough.
- For checking results and making changes, you need a connected app.
- Start by asking questions only. Let it change things in the second week.

## Three Ways to Use ChatGPT With Google Ads

| Way | Good for | What to watch |
|---|---|---|
| Plain ChatGPT | Headlines, descriptions, keyword ideas | It can't see your account, and it guesses numbers |
| Upload a report | A one-time look at search terms or campaigns | The file is old by tomorrow, and you still make every change |
| A connected app | Checking, changing and building | Who approves, and what it's allowed to touch |

### 1. Plain ChatGPT and a good prompt

If you run one campaign and change it once a month, you may not need anything else. The trick is to give it facts, because without them it writes "Quality You Can Trust" and moves on.

Google search ads take up to 15 headlines of 30 characters each and 4 descriptions of 90. ChatGPT is bad at counting characters, so ask it to show the count and then check the ones that look long.

::: prompt Prompt for writing a Google search ad
You write Google search ads for [business], which sells [product or service] in [place].

Use only these facts:
[prices, delivery times, guarantees, years in business, opening hours]

People will see this ad when they search for: [3 to 5 searches]

Write 15 headlines of 30 characters or fewer and 4 descriptions of 90 characters or fewer.
- Put the search words in at least 4 headlines.
- Put a real fact or number in at least 5 headlines.
- Every headline has to make sense next to any other one, because Google mixes them.
- Show the character count after each line.
If you need a fact I haven't given you, write [CHECK: what's missing].
:::

### 2. Upload a report

In Google Ads, open your search terms report, download the last 30 days, and drop the file into ChatGPT. Ask it to group the searches into ones that match what you sell, ones that don't, and ones it isn't sure about.

This is the best free hour you can spend on a Google Ads account. A search terms report shows what people really typed before they clicked, and it's nearly always stranger than your keyword list. You still have to go back and block the bad ones by hand, though, and next month you do it all again.

### 3. A connected app

A connected app lets ChatGPT read your account and, if you allow it, change things. You'll see these called plugins, apps, connectors or MCP servers. They're the same idea: a safe door between ChatGPT and another service. MCP (Model Context Protocol) is the name of the standard they use.

The rest of this guide is about this way, because it's the only one where you can fairly say you're running your ads from ChatGPT.

## Connect Google Ads to ChatGPT

We'll use Punchy Mango, our own app, for the steps. The other tools further down work in much the same way, and a few are already in ChatGPT's list, so you can skip the address.

1. **Open ChatGPT on a computer.** Go to chatgpt.com/plugins. You can't add a custom app from the phone.
2. **Add a custom MCP server.** Press the plus button, choose "Add custom MCP server", name it Punchy Mango, and paste `https://punchymango.com/mcp` as the server URL. Leave authentication on OAuth, which means you'll sign in instead of pasting a key.
3. **Tick the warning and create it.** ChatGPT asks you to confirm that you understand the risk. That's a fair question, because you're giving an app access to something that spends money.
4. **Install it and sign in.** We email you a 6-digit code, so there's no password.
5. **Connect Google Ads.** Ask ChatGPT to connect your Google Ads account. It gives you a link, you sign in on Google's page, and you pick the account to share.
6. **Ask something you already know.** "How much did I spend last week?" is perfect. If the answer matches Google Ads, you're ready.

If you use ChatGPT at work, an admin may have to allow custom apps first. That's worth finding out before you plan your afternoon around it.

## A Worked Example: Fixing One Campaign

Let's follow a made-up company, Dora's Boiler Repair in Leeds. Dora spends about £40 a day on one Google search campaign and gets phone calls from it. This month there were fewer.

She starts with a question and no instructions to change anything.

::: chat Sample chat with made-up numbers
You: @mango check my Google Ads for the last 30 days. What’s costing me money without bringing calls?
Mango: Your campaign “Boiler repair” spent £1,190 and brought 31 calls, so about £38 each. The ad group “Boiler installation” spent £310 of that and brought 1. One ad also sends people to a page that no longer opens.
You: Pause that ad group, and send the broken ad to dorasboilers.example/repairs instead.
Mango: Both changes are ready and nothing is sent yet. 1. Pause the ad group “Boiler installation”. 2. Change the link on the ad “Boiler broken today?”. Shall I send them?
:::

Look at what happened there. Dora asked, looked at the answer, and then decided. The AI found the broken page, which nobody had noticed in three weeks. But it was Dora who knew that installation jobs were booked up until March anyway, so losing them was fine.

She says yes to both. The next morning she asks for the same check again, which takes about a minute.

## Build a New Google Campaign From ChatGPT

A new campaign needs more from you than a fix does. Give it five things: what you're selling, where, the page people should land on, how much a day, and what counts as success.

::: prompt Prompt for building a Google search campaign
Build a Google search campaign for [business]. Keep it paused.

Selling: [one product or service]
Where: [city, region or country]
Landing page: [link]
Budget: [amount] a day
Success means: [a call, a form, a sale]

Before you build it, show me:
1. The keywords you'd use, and which searches each one should catch
2. The headlines and descriptions
3. Anything you had to guess
Wait for my yes before you make anything.
:::

Read the list of guesses first. It's the shortest part and it's where the trouble is. If it guessed your phone hours or your delivery area, it'll be wrong in a way that sounds completely normal.

Once you say yes, the campaign appears in Google Ads, paused. Open it there and check the location, the budget and the landing page with your own eyes. Then switch it on.

## What ChatGPT Gets Wrong With Google Ads

- **It judges too early.** Four days without a sale can be bad luck. Ask it how many clicks it's basing an opinion on, and be suspicious of anything under a hundred.
- **It believes your tracking.** If your thank-you page counts a visit twice, you'll get confident advice built on double numbers.
- **It loves more keywords.** Ten good ones beat eighty hopeful ones on a £40 budget, because the money gets spread thin.
- **It forgets last week.** A new chat doesn't always remember what you changed. Ask for the recent changes, or keep a short note yourself.
- **It treats a daily budget as a ceiling.** Google can spend up to twice your daily budget on a busy day and evens it out over the month. Don't panic, and don't let the AI panic either.

## The 12 Best Tools to Run Google Ads From ChatGPT

All twelve connect ChatGPT to Google Ads. They differ in how much they're allowed to change, and in how they charge. We read their websites and pricing pages in December 2026.

| If you want | Start with |
|---|---|
| To approve every change, and advertise on other platforms too | Punchy Mango |
| Campaigns researched and built for you | Adspirer |
| Google's own free tool, and you're technical | Google Ads MCP server |
| Drafts you publish yourself | AdKit |
| The widest controls | Pipeboard |
| Blocked searches, with a preview | Opus Growth |
| To pay only for the work done | groas |
| Ads made as well as bought | Superscale |
| A ranked list of fixes | PaidSync |
| The cheapest paid plan that reads and changes | Windsor.ai |
| Reports that already run on Supermetrics | Supermetrics |
| Tools made for full-time PPC people | Optmyzr |

::: tool mango
best: small businesses that want to approve every change
Punchy Mango is our own app, and it's the one in the steps above. It checks your campaigns, finds broken links and rejected ads, suggests pauses, budgets and new wording, and builds a search campaign with keywords that starts paused.

It doesn't add negative keywords or read your search terms report, and that's a real gap for Google. If you want to clean up searches, use Opus Growth or PaidSync, or do it by hand once a month. We'd pick ours when Google is one of several places you advertise.
+ Every change waits for your yes
+ A daily limit that only you can raise
+ Nine other ad platforms in the same chat
- No negative keywords or search terms report
- One ad in each new campaign to start with
:::

::: tool adspirer
best: people who want keyword research and a finished campaign from one sentence
Adspirer is already in ChatGPT's app list, so you search for it, press Connect and sign in. It then does the slow part of a Google campaign: finding keywords, grouping them and writing the ads. It leaves the result paused.

You're buying tasks, and the free plan has 15. One proper campaign build with a few questions afterwards can use a good part of that, so save the free ones for a real job.
+ Installs from ChatGPT's own list
+ Real keyword research
+ Campaigns start paused
- 150 tasks a month on the first paid plan
- Paid prices need a yearly payment
:::

::: tool googlemcp
best: developers who want a free, official way to read their data
Google makes its own MCP server for Google Ads. It's free, and the code is open for anyone to read. It can answer detailed questions about your account and prepare a few kinds of changes, such as negative keywords and labels, which you confirm.

It can't create a campaign or change a budget. And ChatGPT needs the version that runs on a server, so you'd be setting up a Google Cloud project, Python and a sign-in screen. If that sentence was fine, you'll enjoy it. If it wasn't, choose anything else here.
+ Free and made by Google
+ Very detailed answers
+ Can add negative keywords
- Can't create campaigns or change budgets
- You host it yourself for ChatGPT
:::

::: tool adkit
best: anyone who wants the AI to leave drafts and nothing more
AdKit connects ChatGPT to Google and eight other platforms. Everything ChatGPT does becomes a draft in AdKit, where you read it and publish it. It looks at search terms that never convert, and it can use Keyword Planner and Search Console to check its ideas.

The extra step is the point. It does mean you'll have a second tab open, so it feels a bit less like "from ChatGPT" than the others.
+ Drafts first, for every change
+ Uses Keyword Planner and Search Console
+ Access is set for each account
- You publish in AdKit, outside the chat
- No free plan
:::

::: tool pipeboard
best: people who know Google Ads well and want full control by typing
Pipeboard gives ChatGPT a very long list of Google Ads actions, from bids to assets. It suits someone who already knows what they want changed and is tired of clicking through to it.

It won't suggest much by itself, so the quality depends on what you ask. The free plan has two ad accounts and 30 tool runs a week, and one question can use several of those.
+ Almost everything in Google Ads is available
+ Read-only access if you prefer
+ Free plan with two accounts
- No advice of its own
- 30 free runs go quickly
:::

::: tool opusg
best: cleaning up search terms without leaving the chat
Opus Growth is in ChatGPT's plugin list and does the job we can't: it reads your search terms, picks the ones that don't fit, and prepares them as negative keywords. You see the list first and confirm it.

It also handles campaigns, budgets, bids and targeting, all with a preview. At $49 a month for one Google account, it makes sense when Google is most of what you do.
+ Negative keywords with a preview
+ Explains which words it left out
+ Trial without a card
- $49 a month to start
- One Google account on that plan
:::

::: tool groas
best: a few big jobs a month
groas works in ChatGPT and charges for each job, with the price shown before it starts. You could ask it to find wasted keywords in January, do nothing in February and pay nothing in February.

It also has an autopilot for Google Ads. If you turn that on, give it a clear target and look at the log every few days, because "keep my cost per lead under $40" can be reached by switching off almost everything.
+ No monthly fee
+ Price shown before each job
+ Can also work on the landing page
- Costs are hard to predict in a busy month
- Autopilot needs a clear target
:::

::: tool superscale
best: Performance Max and other campaigns that need lots of pictures
Superscale makes ads and buys media on Google and Meta from inside ChatGPT. For plain search campaigns it's more than you need. For the kinds of Google campaigns that want images and video, it saves you hiring someone to make them.

You get free credits every day, so you can judge the ads before paying. Pro is €49 a month plus VAT.
+ Makes the images and videos
+ Nothing goes live until you publish
+ Free daily credits
- More than you need for text ads
- Media buying messages use credits too
:::

::: tool paidsync
best: a weekly tidy-up with the biggest savings on top
PaidSync gives your Google account a scored audit and a ranked list: wasted searches, tight budgets, weak ads. In ChatGPT, new things are previewed first, and pauses and budget changes need a clear yes.

Its best feature lives in its own app, where each fix is a card you approve and most can be undone. So you may end up doing the thinking in ChatGPT and the approving there.
+ Ranks fixes by money saved
+ Undo where Google allows it
+ 100 free tasks a month
- The best approvals are in its app
- $99 a month after the free plan
:::

::: tool windsor
best: people who mainly want answers and sometimes want a change
Windsor.ai began as a way to move marketing data into spreadsheets and dashboards. It connects more than 350 sources to ChatGPT, and now it can pause campaigns, change budgets and launch ads from the same chat.

At $19 a month for three sources, it's the cheapest paid plan here. It's still a data company at heart, so expect great answers and fewer opinions.
+ $19 a month for three sources
+ Joins ads with store and analytics data
+ Has its own ChatGPT app
- Little guidance on what to change
- Changes are newer than the reporting
:::

::: tool supermetrics
best: teams that already use Supermetrics for reports
Supermetrics feeds marketing data into the reports a lot of companies already have. It now works in ChatGPT as well, where you can ask about Google Ads, then move spend or pause a campaign.

If your team pays for it already, try this before you buy something new. If you don't, $44 a month for two sources and one person is a lot when Windsor.ai starts at $19.
+ Trusted data that matches your reports
+ Can move budget and pause from chat
+ 14-day trial without a card
- One user on Starter
- Two data sources on Starter
:::

::: tool optmyzr
best: people who manage Google Ads for a living
Optmyzr is a professional PPC platform with its own AI assistant and an MCP connection for ChatGPT. Its Rule Engine lets you write rules like "if a keyword spends $80 with no sale, pause it" and run them on a schedule.

It's built for people with many accounts and strong opinions. If you have one campaign, you'd be buying a workshop to hang a picture. Prices depend on your ad spend, so check the slider on their page.
+ Rules that run on a schedule
+ Deep Google Ads tools
+ Trial without a card
- A lot to learn
- Price depends on your spend
:::

## What It Costs

You pay twice: once for ChatGPT, if you use a paid plan, and once for the connected app. The app is the part that varies. Free plans from Punchy Mango, Adspirer, PaidSync and Pipeboard are enough to check a small account every week.

Dora would be fine on a free plan for the first month. If she starts asking every day, she'd pay $29 for ours, $29.90 for Pipeboard or $49 for Opus Growth. Compare that with what one bad ad group cost her, which was £310.

## Run Google Ads With Mango

In Punchy Mango, our own product, you can do everything in the worked example. It looks back over up to 90 days, finds spend without sales, broken links, rejected ads and tracking trouble, and lines up the fixes. New campaigns are search campaigns with your keywords, and they're made paused.

What it won't do is block a search word, choose your bids for you or tell you what a competitor pays. And it won't send a change because a web page or an ad told it to. Only you can say yes.

If you also advertise on Facebook, the same chat works there. We wrote that up in [how to run Facebook ads from ChatGPT](/blog/how-to-run-facebook-ads-from-chatgpt).

## Conclusion

ChatGPT is good at the part of Google Ads that people put off: looking through everything, noticing what's odd and writing it up clearly. It's not good at knowing that you're booked until March.

So let it look, and keep the yes for yourself. After two weeks you'll know which suggestions you approve without thinking, and those are the ones you can ask for in one sentence.

## FAQ

::: faq
Can ChatGPT manage my Google Ads account?
Yes, once you connect it through an app. It can then read your results and suggest or make changes. Without a connected app, it can only give general advice and write ads for you to paste in.

Does Google have an official connection for ChatGPT?
Google publishes an open-source MCP server for Google Ads. It reads data and prepares a few kinds of changes. To use it in ChatGPT you have to run it on a server yourself, so most people pick a ready-made app.

Will Google ban me for using AI on my ads?
Using a tool that signs in through Google's own page is normal, and agencies have done it for years. What gets accounts suspended is the ads themselves, such as false claims or a misleading landing page. Read what the AI writes before it runs.

Can ChatGPT find negative keywords?
Yes. Upload your search terms report and ask, or use an app that reads it directly, such as Opus Growth, PaidSync or AdKit. Check the list before you apply it, since a word like "used" might be exactly what your customers want.

Is this different from ads inside ChatGPT?
Yes. ChatGPT Ads are ads that appear in ChatGPT, and you buy them like any other. This guide is about using ChatGPT to look after your Google Ads.
:::
