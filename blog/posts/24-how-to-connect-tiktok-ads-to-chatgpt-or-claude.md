---
title: How to connect TikTok Ads to ChatGPT or Claude
keyword: connect tiktok ads to chatgpt
kind: How to
live: 2027-01-02T06:21:00Z
desc: TikTok has its own AI connection, with a 30-day catch. How to set it up, what changed on January 1, Spark codes, minimum budgets, and 11 tools compared.
---
TikTok did something nice for once. It built its own connection for ChatGPT and Claude, opened it to everybody, and didn't make us fill in a form.

So this could've been a very short post. Add TikTok's connection, sign in, done, go film something.

But then I read the rest of the docs. Your login stops working every 30 days. There are two addresses, and one of them hands your AI about 400 tools in one go. And TikTok's rules for which campaigns an outside tool can create are different in 2027, so a lot of guides out there are already old.

In this post I'll show you how to add TikTok's own connection, which role you need, what that rule change means, and what I'd ask first. After that come 11 tools, starting with TikTok's.

Phone down, laptop open. Let's go.

## Start with TikTok's own connection

It's called the TikTok for Business MCP Server. (MCP is the standard that lets an AI app use other tools. That's all the theory you're getting.)

TikTok announced it in May 2026. You don't need a developer account or an app of your own, just a TikTok for Business login that can open your ad account. TikTok also says that some features depend on your region.

**In Claude,** go to Customize, then Connectors, and search for TikTok. The listing is called TikTok for Business. Click Connect and sign in. TikTok's guide asks for a Pro or Max plan here.

The directory version leaves a few things out, mostly money ones like transactions and the budget change log. If you need those, add TikTok's address by hand as a custom connector.

**In ChatGPT,** use the website and not the phone app:

1. Go to Settings, then Security and login, and turn on **Developer mode**.
2. Open **Plugins** and press the plus.
3. Give it a name and paste one of the two addresses below.
4. Tick the box that says you understand, and create it.
5. Sign in with TikTok for Business.

TikTok lists Plus, Pro, Business, Enterprise and Edu for this. OpenAI's own help page is stricter about who can add a server by hand, so if the plus isn't there, it's your plan. I wrote down the plugin steps in more detail in [the Google Ads version of this guide](/blog/how-to-connect-google-ads-to-chatgpt), and they're the same buttons.

### Which address should you paste?

- **The full one:** `https://business-api.tiktok.com/open_mcp/tt-ads-mcp-flat`. Every tool loads at the start, around 400 of them.
- **The layered one:** `https://business-api.tiktok.com/open_mcp/tt-ads-mcp-layer`. It starts with about 40 and fetches the others when they're needed.

I'd take the layered one. An AI with 400 tools is a bit like me with a 40-page menu. It'll order something, but I wouldn't bet on it being the right thing.

### The 30-day thing

TikTok's permission lasts 30 days. Then you sign in again, with the same account.

If you check your ads by hand it's a small annoyance. But say you set up a report that runs by itself every Monday. In week five it just stops. Put a reminder in your calendar on day 28 and you'll never think about it again.

## Check your role before you blame the tool

TikTok has three roles on an ad account:

- **Analyst** can look at everything and change nothing.
- **Operator** can create and edit ads and audiences, and read reports.
- **Admin** can do all of it, plus settings, money and people.

If you only want answers, connect with an Analyst login. No clever prompt can get around that, because TikTok itself says no.

If you want it to build ads, Operator is enough. I'd keep Admin away from robots, and maybe from a few humans too.

Your account might also sit inside a Business Center, which has its own Admin and Standard roles. Being in the Business Center doesn't always mean you've been given the ad account. So when a tool connects fine and then finds zero accounts, that's the first place I'd look.

## What changed on January 1, 2027

This is the part most guides haven't caught up with.

TikTok has two ways of building campaigns. In the older manual one, you choose everything yourself. In Smart+, you give TikTok the videos, the budget and the goal, and it works out a lot of the rest.

Since January 1, outside tools can't create or copy manual campaigns for **sales, app promotion or lead generation**. They have to use the newer Smart+ setup. Search campaigns are the exception.

If you only want traffic, reach or video views, nothing changes. You can still build those by hand.

This goes for every tool in this post, because they all go through TikTok's same door. So if you ask for a manual sales campaign with five neat ad groups and get an error, the tool isn't broken.

What you need to check is whether your tool can make Smart+ campaigns. TikTok's own server, Pipeboard, Markifact, Opus Growth, Composio and Punchy Mango all do. I couldn't find Smart+ on the TikTok pages of Adspirer, AdKit or PaidSync, so ask them before you pay for a sales campaign.

Do I love it? Not completely. You're handing more of the choices to TikTok. But it does make your job in the chat simpler, since what you really bring now is the video, the offer and the number you're willing to pay for a sale.

## The minimum budgets (tell your AI!)

TikTok doesn't do tiny tests. These are its floors:

- The campaign budget has to be **more than $50**.
- An ad group needs at least **$20 a day**.
- With a lifetime budget, it's $20 times the number of days. A 31-day ad group needs $620.
- Once an ad group is live, you can't switch it between daily and lifetime.

So "test five audiences with $10 each" will fail, and it won't matter how politely you ask.

Say you've got $600 for the month. That's one ad group at $20 a day for 30 days, and nothing left over. I'd much rather see you run one good test like that than five starving ones.

## Spark Ads need a code, and codes expire

Spark Ads are my favorite thing on TikTok. You take a normal post, yours or a creator's, and put money behind it. The likes and comments stay on the post.

But you need permission. For a creator's video, they open the post's settings and make a **video code**, good for 7, 30, 60 or 365 days. Then you paste that code to your tool. For your own account you can link it instead.

Ask creators for 365 days. If they're not into it, ask for 60. A 7-day code on a video that's just starting to work is a sad way to spend a Tuesday.

::: prompt Find the posts worth paying for
Look at the organic posts on the TikTok account linked to [ad account] from the last 60 days.

Give me the five with the best watch time and shares for the views they got. For each one, tell me:
- what happens in the first two seconds
- if we have permission to run it as a Spark Ad, and when that runs out
- which product or page it would fit

Don't create anything yet.
:::

## Questions that only make sense on TikTok

You can ask about spend and clicks anywhere. These are the ones I'd save for here.

**"Which videos lose people in the first two seconds?"** TikTok counts 2-second and 6-second views, so you can see if a video fails at the start or in the middle. Those are two different problems. A bad start needs a new opening, and a bad middle needs an edit.

**"How much went to Pangle?"** That's TikTok's network of other apps. If you left placements on automatic, some of your money could be going there, and you should know what it bought.

**"Which ads are getting tired?"** Look for frequency going up while the click rate goes down.

**"How many of these sales came from a view and not a click?"** A sale after someone only watched your ad still counts in the total. I'm not saying it's fake. I'd just like to see the two apart.

::: prompt My Monday TikTok check
For [ad account], compare the last 7 full days with the 7 days before.

1. Rank the videos by spend. Show 2-second view rate, 6-second view rate, click rate and cost per purchase.
2. Mark any video where frequency went up and click rate went down.
3. Split purchases into after a click and after a view only.
4. Show spend and purchases by placement, with Pangle on its own line.

Then tell me the one video I should replace first, and why. Don't change anything.
:::

One warning about dates. TikTok gives a sale to the day the ad was seen, and not the day someone bought. So yesterday always looks worse than it'll look next week. Don't let your AI pause something because of one bad day.

## Turn on the "ask me first" setting

TikTok's own page talks about AI agents running campaigns without a human at every step. I couldn't find an approval step on its side, so the asking has to happen in ChatGPT or Claude.

In Claude, open the connector and set everything that writes to ask every time. In ChatGPT, keep it on asking for changes. Some tools below have their own approval step too, and if that's what you care about, there's a [list of tools with human approval built in](/blog/best-ai-ad-tools-with-human-approval-built-in).

## 11 ways to connect TikTok Ads

I'm going by each company's own TikTok page here, and I read them in the last days of December. I didn't run TikTok campaigns through all eleven.

::: names
:::

## The one from TikTok

::: tool tiktokmcp
best: Anyone who only advertises on TikTok
how: On the layered address, with a reminder for day 28
TikTok for Business MCP server is the official one, and it goes deeper than anyone else can. Campaigns, Smart+, audiences, creative tools, Business Center, reports, all of it.
Say you run a small skincare shop and TikTok is your only channel. I honestly can't think of a good reason to put another company in between.
What it doesn't have is a safety net of its own. There's no draft folder and no daily limit that belongs to the tool. It's you, your AI and a very long list of tools.
+ TikTok builds it and keeps it up to date
+ The widest set of tools for TikTok
+ In Claude's directory
- You sign in again every 30 days
- TikTok only, so no comparing with Meta or Google
overall: Overall, try this one first. You'll know in ten minutes if you need something more.
:::

## For making and launching the ads

::: tool markifact
best: Turning organic posts into Spark Ads
how: "Take my three best posts and make them ads, paused"
Markifact is a connector for a lot of marketing tools, and its TikTok side was clearly made by someone who's bought ads there. It lists the organic posts on your account, so you can pick one and promote it from the chat.
It also searches TikTok's Ads Library, finds commercial music, and builds Smart+ and Search campaigns. Anything that writes waits for your OK.
The first paid plan is $79 a month though, and it runs on credits. That's a lot if TikTok is a side thing for you.
+ Goes from organic post to ad in one chat
+ Looks through competitor ads as well
+ Every change stops for approval
- It costs $79 a month once you've used up the trial
- You have to keep an eye on credits
overall: Overall, it's the one I'd choose for Spark Ads if the price is okay for you.
:::

::: tool adspirer
best: Getting your video checked before TikTok rejects it
how: As a second pair of eyes on specs and hooks
Adspirer is an ads plugin for ChatGPT and Claude with 37 tools for TikTok. Before it creates anything, it checks that the video is vertical, between 5 and 60 seconds, and an MP4 or MOV file.
Its way of spotting a tired ad is smart too. It watches the hook rate, meaning how many people stay past the start, because on TikTok that usually drops before the clicks do.
If building a campaign fails halfway, it cleans up what it already made. You'll love that if you've ever found three empty campaigns called "test final 2".
+ Catches bad video files early
+ Cleans up after itself when something fails
+ Has a free plan
- 15 free tasks go quickly
- No word about Smart+ on its TikTok page
overall: Overall, I'd use it if you make your own videos and keep getting errors.
:::

::: tool opusg
best: Small accounts that want limits on the budget
how: Letting it raise budgets, since it can't go crazy
Opus Growth is a hosted connection for ads and marketing. Everything it makes on TikTok is paused, and because TikTok switches new ads on by default, it pauses the ad right after creating it. I like that they thought of that.
You can't raise a budget by more than 50% in one go, or by more than 100% in a day. Say your AI misreads "bump it a little". The damage has a ceiling.
It handles Spark Ads, video, carousels, Smart+ and leads from TikTok's instant forms. Its data is kept in the EU, if your lawyer cares about that. Lawyers usually do.
+ Real caps on budget changes
+ New ads don't start by accident
+ You can read form leads in the chat
- One ad account per platform on the $49 plan
- Only a trial, no free plan
overall: Overall, it's a careful choice for one shop with one account.
:::

::: tool adkit
best: People who want a proper draft to look at
how: Giving it three videos and one sentence about who they're for
AdKit is an ads tool that puts every change from your AI into a drafts page. You open the draft, read it and approve it there. For each ad account you can choose read only, drafts only or full access.
On TikTok it can use a video from your library or a post you've already published, then add the text, button and landing page.
A draft you can see is different from an AI telling you what it's about to do, and I think it's better. You notice the wrong link when it's sitting there on the screen.
+ Drafts live outside the chat
+ Access is set per ad account
+ The sign-up is quick, with no API keys
- Ask about Smart+ first, its TikTok page doesn't mention it
- The $29 plan is one account per platform, billed yearly
overall: Overall, go for it if you want to look at things before they happen.
:::

::: tool mango
best: When you have TikTok ideas and no video yet
how: Asking for three videos from one product page, then a paused traffic campaign
Punchy Mango is a connection for ChatGPT, Claude and Cursor (now Grok Build) that covers ten ad platforms, TikTok too. It can make the video as well, with a voice if you want one, and it shows you the price before it makes anything.
Say you sell dog beds and all you have is four photos on a white background. You could go from that to a video and a paused campaign without leaving the chat. That's the reason I'd pick it here.
Sales and lead campaigns come out as Smart+, so TikTok's rule change isn't a problem. You need a TikTok tag on your site that already counts sales, and it tells you if it doesn't. App campaigns aren't there. Every change needs a yes from you, and there's a daily limit for the account that starts at $50.
+ Makes the video and the campaign in one place
+ A spending limit only you can raise
+ Works the same way on nine other platforms
- No app campaigns
- No A/B tests or customer list audiences
overall: Overall, it's for people whose real problem is the video. For testing lots of versions, use one of the others.
:::

## For the odd jobs

::: tool composio
best: Appeals, Spark codes and other small chores
how: Next to my other apps, for the boring parts
Composio connects ChatGPT and Claude to more than 2,000 apps, and TikTok Ads is one of them. It doesn't feel like an ads product, since it's really a big box of actions.
But some of those actions are hard to find elsewhere. It can send an appeal for a rejected ad, apply a Spark code and check if you're allowed to use a song.
There's nobody holding your hand, and it won't tell you what a good hook rate is. You'll need to know what you want.
+ Big free plan, 10,000 calls a month
+ Can appeal rejected ads
+ The rest of your apps are in there too
- Not made for advertisers in particular
- You should set your own approval rules
overall: Overall, it's a nice extra for tinkerers, and a strange first choice for everybody else.
:::

## For answers only

::: tool twominutereports
best: Finding out why a video works
how: One long question about hooks, tired ads and Pangle
Two Minute Reports is a reporting tool that reads over 460 TikTok fields and can't change your ads. You get how much of each video people watched, purchases after a view or a click, Pangle and app installs.
If you're the kind of person who builds the same custom report every single Monday, this would save you that hour.
It costs a bit more than the others, from $81 a month billed yearly. So I wouldn't buy it for one small account.
+ Very detailed video numbers
+ Can't break anything
+ As many teammates as you like
- Expensive for a single advertiser
- You make the changes somewhere else
overall: Overall, it's for people who love a good breakdown.
:::

::: tool swydo
best: Agencies with a client call at ten
how: Asking for last month's story, per client
Swydo is a client reporting tool, and its connection lets ChatGPT or Claude read the TikTok numbers of every client you've added. You can ask which ads held people longest, then turn the answer into an email.
It covers more than 41 platforms with one connection. So "how did TikTok do next to Meta for this client" is a normal question here.
It only reads. For an agency I'd see that as a plus, because nobody on the team can pause a client's ads by accident.
+ All your clients in one connection
+ Answers are easy to send to people
+ Unlimited users
- No changes to campaigns
- Overkill if you only have your own account
overall: Overall, it's good for the talking part of agency work.
:::

## For TikTok next to everything else

::: tool pipeboard
best: Running TikTok and Meta from the same login
how: Uploading videos straight from a Drive folder
Pipeboard gives your AI 93 TikTok tools, and nine ad platforms on one account. It has a page comparing itself with TikTok's own server, and it's pretty fair. It says that if you only do TikTok, the official one is a good fit.
What you get here is no fixed 30-day renewal, videos uploaded from Google Drive or Dropbox, and help with Spark Ads and TikTok Shop campaigns.
Each platform has its own address, so you'll paste one for TikTok and another for Meta. It takes a minute, no big deal.
+ You don't have to sign in again every month
+ Reads videos from Drive and Dropbox
+ Free plan with 2 accounts
- 30 runs a week is tight on the free plan
- One address per platform
overall: Overall, take this one when TikTok is one of several channels.
:::

::: tool paidsync
best: Trying changes without making them
how: Reading the test run, then saying yes
PaidSync is one connection for 14 marketing platforms. When you ask it to create something on TikTok, it does a test run first and shows you what would happen. Then you confirm, and it still comes out paused.
Pausing, enabling and changing a campaign budget all need a clear confirmation as well. It's a lot of yes-clicking, and with money I'm fine with that.
You get 100 tasks a month for free, which is plenty for checking in a few times a week.
+ Test run before anything is created
+ 100 free tasks a month
+ Keeps a record of every change
- The jump to the paid plan is $99
- I couldn't find Smart+ on its TikTok page
overall: Overall, it's a calm way to start if changes make you nervous.
:::

## So which one do you connect?

- **Go with TikTok's own server if** TikTok is your main channel. It's the obvious start.
- **Go with Pipeboard if** you also run Meta or Google and hate signing in again.
- **Go with Markifact if** your best ads begin as normal posts.
- **Go with Punchy Mango if** you don't have videos yet and want to go from the idea to a paused campaign in one chat.
- **Go with Opus Growth if** you want sales campaigns with a cap on budget changes.
- **Go with Swydo or Two Minute Reports if** nobody should touch the ads, only read them.

I think TikTok will keep taking the settings away from us and giving them to Smart+. So the video is what's left, and that's a good thing to be spending your time on.

Now go ask which of your videos loses people in two seconds. It's probably the one that starts with your logo.
