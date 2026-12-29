---
title: How to connect Snapchat Ads to ChatGPT or Claude
keyword: connect snapchat ads to chatgpt
kind: How to
live: 2027-01-07T04:07:00Z
desc: How to set up Snap's official AI connection, with the client ID most people miss and the admin approval it needs, plus 11 tools for when reading isn't enough.
---
If you've already tried to connect Snapchat Ads and got an error that says `invalid_client`, hi. You're in the right place, and you didn't do anything stupid.

Snap has an official connection for ChatGPT and Claude. There's no price on it that I could find, and you don't need to apply. But it wants a special ID that you have to type in yourself, and an admin at your company has to say yes first. Skip one of those and it just won't work.

It also only reads. You can ask it anything about your ads and it can't change one of them.

So this post has two halves. First, how to get Snap's own connection running, step by step, with the ID, the admin part and the errors. And then what to use when you want your AI to do more than look, with 11 tools in total.

Open Snapchat's Ads Manager in another tab, you'll need it.

## Before you start: who has to say yes

Two people have to agree, though they can both be you.

1. **An admin approves the app** for the whole organization. That's an Organization Admin or a Business Admin. They do this once for each app, so a yes for Claude isn't a yes for ChatGPT.
2. **You approve your own access.** Everyone on the team does that with their own Snapchat login.

If you're not an admin, message them now. It takes them a minute, and then you won't be sitting there with a half-finished setup.

And one trap. A Business Admin can manage the business, but that doesn't open any ad accounts. Someone has to give them the ad account separately. I can imagine a founder spending an hour on that one.

For the ad account itself, **Data Analyst** is enough to see your numbers. **Campaign Manager** is for people who edit. Careful with **Data Manager**, it sounds right and it isn't. It's for audiences and doesn't show any results.

## Set it up in Claude

1. Go to Settings, then Connectors, and choose **Add custom connector**.
2. Paste `https://mcp.snapchat.com/ads`.
3. Open the advanced settings. For the client ID, type `claude-snap-ads`. Leave the secret empty.
4. Add it, press Connect, and sign in with Snapchat.
5. Choose your organization and allow access.

Step 3 is the one people miss. Most connections work out the ID by themselves, and Snap's doesn't.

This does use up the single custom connector you get on Claude's free plan.

**With Claude Code,** it's two lines:

- `claude mcp add --transport http --client-id claude-snap-ads snap-ads https://mcp.snapchat.com/ads`
- `claude mcp login snap-ads`

## Set it up in ChatGPT

Do this in the browser. Snap says the desktop app doesn't have the field you need, but once it's added on the web it shows up there too.

You add it as a custom server under Plugins, and OpenAI gives that to Business, Enterprise and Edu. (If you've never been on that page, [my post about Google Ads and ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt) shows how to get there.) Then choose a **user-defined OAuth client** and fill it in like this:

- **Server address:** `https://mcp.snapchat.com/ads`
- **Client ID:** `chatgpt-snap-ads`
- **Client secret:** empty
- **Token authentication:** none
- **Scope:** `snapads.read`
- **Authorization URL:** `https://mcp.snapchat.com/authorize`
- **Token URL:** `https://mcp.snapchat.com/token`
- **Resource:** `https://mcp.snapchat.com/ads`
- **Registration URL:** empty

Yeah, it's a lot of boxes. Copy and paste them, don't type. And look at Snap's page before you start, in case one of them has changed.

## When it doesn't work

- **`invalid_client`:** the client ID is wrong or missing. The Claude one doesn't work in ChatGPT, and you can't make up your own.
- **Your organization isn't in the list:** it hasn't been approved, and you're not an admin. Send them a message.
- **It's connected but your ad account isn't there:** your Snapchat user has no role on it.
- **It won't pause an ad:** it can't. Snap says changes are planned, and hasn't given a date that I could find.

To remove it, open the connected apps page in your Snapchat account and take away the access. Be careful, because that removes all your AI apps at once. An admin can also revoke an app for the whole team.

## Snapchat words your AI will use

You'll see these in the answers, so here they are:

- **Ad squad** is an ad set. Same thing, better name.
- **Swipe up** is a click. Nobody has to swipe anywhere, the name just stayed.
- **eCPSU** is what you pay for one of those.
- **Story open** is when somebody opens your Story ad. A **complete** is when they watch the whole thing.

::: prompt Snapchat check after connecting
Use the Snapchat Ads connection only.

1. Which organizations and ad accounts can you see?
2. For [ad account], show spend, swipe ups and purchases for the last 7 full days, for every ad squad.
3. Which attribution window are you using?
4. List ads that are still in review or were rejected.

If you can't get one of these, say which one and why.
:::

## The numbers: swipes, views and 28 days

By default, Snapchat counts a sale if it happens within **28 days after a swipe** or **1 day after a view**.

That's generous. On Snapchat people see a lot of ads very quickly, so many of your sales could be from people who only saw it. Ask for the two separately before you get excited (or sad).

Fresh numbers come in about every 15 minutes, but a day isn't final until 48 hours after it ends. So the last two days are always a bit wrong.

Some breakdowns only show delivery. You can see how much you spent by region or device, but no sales. If your AI gives you "purchases by region", ask where it got that.

::: prompt Did they swipe or just see it?
For [ad account], look at the last 30 days and leave out the last 2 days.

For each ad squad show spend, purchases after a swipe, purchases after a view only, and the cost of each.

Then do it again with a 1-day window after the swipe. Which ad squads look great at 28 days and bad at 1 day?

Finish with the one I should look at first. Don't suggest more than one.
:::

Other things I'd ask on Snapchat:

- "Which videos get shared or saved from the camera?" Those are free views, and a hint about what to film next.
- "Is an app install cheaper on iPhone or Android?" If they're in the same ad squad, you're paying for the average.
- "Do people who open our Story ad finish it?" If they don't, cut it shorter.

## Budgets and formats, quickly

You can start with **$5 a day**. Snapchat recommends **$20 to $50 a day** so the system can learn who reacts. There's been a credit for new advertisers as well, $75 back when you spend $50, so look for that when you sign up.

If you put a cap on the whole campaign, it has to be at least 20 in your currency.

Everything's **vertical**. Your video should be 9:16, at least 720 by 1280, and between 3 and 180 seconds long. The headline has room for 34 characters, which is shorter than you think. This sentence wouldn't fit.

Besides normal pictures and videos there are Story ads, Collections, Commercials, AR Lenses and Filters. There are also Sponsored Snaps, which land in the Chat tab. I'd start with a plain video and leave the Lenses for later.

One date to know: Opus Growth's page says Snapchat folds the Spotlight placement into another one on **February 15, 2027**. Ad squads that only use Spotlight will stop running. Ask your AI if you've got one of those.

::: chat Sample chat with made-up numbers
You: Do any of our ad squads run only on Spotlight?
Claude: One does, “Teens UK, Spotlight test”. It spent $210 last month.
You: Can you add another placement to it?
Claude: I can’t, this connection only reads. Open it in Ads Manager, or connect a tool that can edit.
:::

And that's exactly why the rest of this list exists.

## 11 tools for Snapchat Ads

There aren't as many as for Google or Meta, and some companies that say "all platforms" don't mean this one. These eleven have something written about Snapchat that I could check. I've read about them, and haven't tried them on a live account.

::: names
:::

## They only read

::: tool snapmcp
best: Anyone who wants answers from Snapchat directly
how: For questions, with changes done in Ads Manager
Snapchat Ads MCP server is Snap's own connection, the one I just explained. Nobody else sees your data, and it's made by the people who own the numbers.
Say you run ads for an app and check them twice a day on your phone. Asking a question is much nicer than fighting with tables.
It covers Snapchat and nothing else, so it can't tell you if TikTok is cheaper.
+ Straight from Snap
+ Can't spend or break anything
+ No waiting list
- The setup is fiddly
- No changes, for now
overall: Overall, start here. If you only have questions, you can stop here too.
:::

::: tool twominutereports
best: Story ads, camera shares and app installs
how: Asking what's stuck in review and what got shared
Two Minute Reports is a reporting tool that knows Snapchat's odd little details. It reads Story opens and completes, camera saves and shares, and installs on iPhone and Android.
It also shows you which ads are still waiting for review. That's handy the day before a launch.
You won't get around the price if you only have one account. $81 a month on the yearly plan, for something that reads.
+ Snapchat details the others miss
+ Easier to connect than Snap's own
+ Shows the review status
- A lot of money for one account
- Can't edit
overall: Overall, great for app companies that spend serious money here.
:::

::: tool swydo
best: Agencies with Snapchat clients
how: "Which age group bought the most for this client?"
Swydo is a client reporting tool with a connection for Claude and ChatGPT. For Snapchat it can sort purchases by age group and compare one month with the last.
All your clients are in there once you've added them, so you don't go through Snap's admin approval for each new AI app.
It's from $26 a month for the plan that's only about the AI part.
+ Cheap for an agency
+ Lots of other platforms in the same place
+ You can try it for 14 days
- Reading only
- Doesn't help you make anything
overall: Overall, a practical one for the monthly report.
:::

## They can switch things on and off

::: tool windsor
best: A simple remote control with good data
how: Pausing an ad squad in the middle of a report
Windsor.ai is a data connector for hundreds of sources, and it has a few buttons for Snapchat too. It pauses and turns on campaigns, ad squads and ads, and it sets budgets.
It knows Snapchat's rules, like the $5 minimum for an ad squad. If your AI tries $3, it won't go through.
You can't build a campaign with it. But for "this one's too expensive, stop it", it's enough.
+ Reads and does the simple changes
+ Has a free plan
+ Mixes in your shop or analytics data
- Doesn't create Snapchat ads
- The free plan is one source and one account
overall: Overall, a nice step up from only reading.
:::

::: tool paidsync
best: People who'd like to be asked twice
how: Lowering budgets with a test run first
PaidSync is a connection for 14 platforms that keeps things tight on Snapchat. It reads, pauses, turns on and changes budgets, and that's it. You make new campaigns in Ads Manager.
If a budget changes by more than half, it wants a second confirmation. I'm a fan of anything that stops an extra zero.
It needs no client ID or list of boxes. You sign in with Snapchat and go.
+ Extra check for big budget changes
+ 100 tasks a month for free
+ Simple sign-in
- No new campaigns on Snapchat
- Paid starts at $99 a month
overall: Overall, the careful option, and probably free for a small account.
:::

## They can build campaigns

::: tool opusg
best: Finding problems before Snapchat does
how: Uploading a video and asking if anything's wrong with it
Opus Growth is an ads connection that checks a lot before it sends anything. If your video isn't vertical, it tells you. If your pixel doesn't have enough data for a purchase goal, it tells you that too and shows which goals you can use.
New campaigns, ad sets and ads are all paused, and you switch on each of the three. It's a bit of clicking and I'd still take it.
It'll also stop you if you type a bid of 3500 when you meant 3.5. Someone must have done that once.
+ Checks video, pixel and bids first
+ Lookalike audiences from your lists
+ Warns about the Spotlight change
- You make the pixel in Ads Manager
- One account per platform on the small plan
overall: Overall, my first choice for building on Snapchat.
:::

::: tool markifact
best: Lenses, Collections and the less common ads
how: Making a Collection ad without the long form
Markifact is an approval-first connector, and it makes more kinds of Snapchat ads than anything else I read about. It does pictures, video, Story and Collection ads, plus Lens, call, message and lead ads.
You approve every write, and new work stays paused. It can also change a bunch of ad squads at once.
For one plain video ad it's a bit much. It's $79 a month and you count credits.
+ The most ad formats here
+ Bulk changes with approval
+ In Claude's directory
- Too big for a simple test
- The credits run out if you ask a lot
overall: Overall, choose it if you really use Snapchat's special formats.
:::

::: tool pipeboard
best: Copying a good ad into many ad squads
how: One winner, six audiences, a single message
Pipeboard has more than 60 tools for Snapchat. It can copy an ad into lots of ad squads at once, change many budgets in one go, and make lookalikes from your customers.
Say your spring video works for one audience and you want it in five more. By hand that's half an hour of clicking.
Do be careful with "raise all budgets by 20%". Bulk changes are wonderful until they're wrong, so ask for a list first.
+ Fast with lots of ad squads
+ Works with several Snapchat logins
+ $29.90 is a fair price
- Easy to change too much at once
- Free plan is only 30 runs a week
overall: Overall, it's for people who have found what works and want more of it.
:::

::: tool supermetrics
best: App campaigns in bigger companies
how: Installs and budgets, with a cap for the team
Supermetrics is a marketing data tool that can also build Snapchat campaigns. It reads swipe up rate, installs and Story opens, and you turn on the editing separately for each account.
There's a budget cap for the team, levels of approval and a history. If four people share one ad account, that's what keeps you friends.
Its page also says when Snap's own connection is the better choice, which I appreciate.
+ Editing is off until you turn it on
+ Good for teams with rules
+ Reads your CRM as well
- Two sources on the cheapest plan
- More than a small shop needs
overall: Overall, the grown-up option for teams.
:::

::: tool mango
best: A shop that has photos and needs vertical video
how: Making three short clips, then launching one paused
Punchy Mango is a chat connection for ten ad platforms that can also make the video. Snapchat wants vertical and a lot of shops only have square photos, so that part's useful here.
It shows the price before it makes anything. Changes wait for your yes, and there's a daily limit on the account that only you can raise.
It isn't a Snapchat specialist, though. If you want Lenses or lookalikes from a customer list, go with Markifact or Pipeboard. It also only reads 90 days back.
+ Makes the vertical video for you
+ Hard daily limit
+ Free plan for one ad account
- No customer list audiences
- The free 15 tasks go quickly
overall: Overall, it's good for a first test when you've got nothing to post.
:::

::: tool synter
best: Checking Snapchat against TikTok and Meta for free
how: One question a week, comparing all three
Synter is an open-source ads connection for more than 30 platforms. Reading is free, so "how does Snapchat compare with TikTok this month" costs you nothing.
For $20 a month it can stage new campaigns, paused, and change budgets. The Snapchat part is small compared to the tools above, only a handful of actions.
+ Reading costs nothing
+ Many platforms with one address
+ New campaigns are paused
- Not many Snapchat actions
- Feels technical
overall: Overall, a cheap way to see if Snapchat deserves more money.
:::

## So, which one?

Start with **Snap's own connection**. It can't hurt anything, and after a week you'll know what you're missing.

If you miss a pause button, add **PaidSync** or **Windsor.ai**. If you want to build ads, go with **Opus Growth**, or **Markifact** for the special formats. If you've got a winner and want to copy it everywhere, that's **Pipeboard**. No video? **Punchy Mango**. And if you're not sure you want to pay for anything, I keep [a list of tools with a free plan](/blog/best-ai-ad-tools-with-a-free-plan).

You can have two connected, by the way. Snap's for reading and another one for changes works fine. Just tell your AI which one to use, or it'll pick for you.

Snap says it'll add changes to its own connection. When that happens, I'd look at this list again, because a few of these will have to come up with a better reason to exist.

So get past that client ID, and then ask how many of your sales came from people who never swiped. It might be a bigger number than you think.
