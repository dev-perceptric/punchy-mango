---
title: How to connect Google Ads to Claude
keyword: connect google ads to claude
kind: How to
live: 2026-12-31T19:38:00Z
desc: How to hook Google Ads up to Claude, even on the free plan, which Google access level to use, how to fix a stuck connection, and 12 connectors to choose from.
---
Claude's free plan gives you one custom connector. One!

I find that kind of brilliant. On a paid plan you'd add six, forget about four, and have no clue which one just changed your keywords. With a single spot, you have to decide what you really want Claude to do with your Google Ads.

But here's what most guides leave out: connectors from Claude's own directory aren't custom ones. So for a bunch of tools you don't need that precious spot at all.

In this post, I'll explain how the two kinds of connectors work, how much Google access to hand over, the exact clicks, the settings that decide if Claude asks first, and what I'd try when it gets stuck. Then I'll go through 12 connectors, sorted by whether they take up your spot or not.

Alright, coffee ready? Here we go.

## Directory, custom or local: the three kinds

**Directory connectors** are listed inside Claude. You search the name, click Connect and sign in. Anthropic has them in its list, but that doesn't mean it checks every change they make for you.

**Custom connectors** are ones you add with a web address. They work on every Claude plan, Free too, with that limit of one. On Team and Enterprise, an owner adds the connector for the company, and then each person connects their own login.

**Local servers** run on your own computer, inside the Claude desktop app. Google's official one works like this out of the box. You'll be typing commands for that one.

The first two run through Anthropic's cloud. So you can set them up on your laptop and use them on your phone afterwards.

## Decide how much Google access to give

People rush this step, and I think it's the most important one.

Whatever tool you choose, it gets the powers of the Google login you sign in with. Google Ads has a few levels, and these are the ones that matter here:

- **Read-only:** can open campaigns and reports. This is enough for asking questions.
- **Standard:** can edit campaigns. You need it if Claude is going to make changes.
- **Admin:** can do all that and also decide who else gets in. I wouldn't use this one for an AI tool if I could avoid it.

So here's a neat trick. Say you have a spare Google login, one you made only for reports. An admin invites it to the ad account with read-only access, and you connect Claude with that one. Now it doesn't matter what any tool promises, because Google itself will refuse the edit.

When you trust the setup, raise that login to Standard. Nobody has to reinstall anything, though you may have to sign in again.

**Do you have a manager account?** That's the one agencies use to hold many clients. Sign in with it and then choose the client account underneath. The manager account has no campaigns of its own, so asking about it gets you a row of zeros and a small panic.

## The clicks, one by one

For a connector from the directory:

1. Open **claude.ai/customize/connectors** in your browser. (Some accounts show a Plugins menu in the sidebar as well, and a few tools now live there.)
2. Look for the tool by name and open its page.
3. Click **Connect**, sign in to the tool, then to Google.
4. On Google's screen, read what it's asking for. You may be able to limit how long the access lasts, too.
5. Pick the ad account, if the tool lets you choose.

For a custom one, steps 1 and 2 change. Click **Add**, then **Add custom connector**, and paste the full address, including any ending like `/mcp`. Claude checks which sign-in it uses. Check the name, add it, and then carry on from step 3.

Now open a chat, press the plus, go to Connectors and switch it on for that conversation. A connector can be connected and still be off in the chat you're looking at.

::: prompt Test message with no risk
Which Google Ads accounts can you reach through [connector name]? Give me the customer ID and the currency for each.

For [customer ID], list the campaigns that are on, with their daily budgets. Then tell me which of your tools could change something in this account.

Only read. Don't edit, add or pause anything.
:::

That last question is my favorite. It makes Claude list its own dangerous buttons, and you'll want to know them for the next step.

## Set "ask me" on the right tools

Open the connector's page in Claude and you'll see its tools, with the reading ones apart from those that write or delete. Each can be on **Always allow**, **Always ask** or **Blocked**.

I'd set all the reading tools to always allow, so you aren't clicking through ten pop-ups for one report. Everything that writes goes on always ask. And if you only want reports, block those completely.

There are two more things to look at:

- **Auto or Manual.** The message box can have a mode switch. Windsor's docs point out that new chats often start on Auto on paid plans, and then Claude may run a writing action without stopping. Choose Manual when you're working on budgets.
- **Research.** Claude's Research feature can call your connectors by itself while it's digging. Anthropic suggests switching off tools that write before you use it. I agree, a report shouldn't be able to pause a campaign.

Picture a Friday at 5 pm. You ask Claude to "clean up" the search campaign, close the laptop and go to dinner. With the right settings, there's a question waiting for you on Monday. With the wrong ones, there's a surprise.

## Stuck? Try these in this order

1. **It's connected but Claude acts like it isn't.** Check the switch under the plus button, then ask for the connector by name.
2. **"You already have a connector with this URL."** It's been added before, perhaps with a different name. Scroll through your list.
3. **You pasted the wrong address.** You can't edit a custom connector. Remove it and add it again.
4. **The sign-in window goes in circles.** Disconnect, close your other Claude tabs and try in a private window. If that doesn't help, remove Claude's access on the tool's side as well and start fresh.
5. **Coupler.io connects but shows no tools.** The company says this happens with its directory listing on Free and Pro. Its fix is to add it as a custom connector with a plain name, no dots.
6. **Your client's account is missing.** Your Google login doesn't have access, or you chose the manager account and not the one below it.
7. **Google's own server says `USER_PERMISSION_DENIED`.** That usually means the login has no access or the manager ID isn't filled in. With `invalid_grant`, sign in to Google's command line tool again.
8. **Two ads connectors are on.** Claude can mix them up. Turn one off for that chat.

::: chat Sample chat with made-up numbers
You: Pull yesterday’s spend for the bike repair account.
Claude: I see two connectors that can read Google Ads. One shows $61.80 and the other $0.00. The second is looking at your manager account, which has no campaigns.
You: Use the first one, and ignore the other.
Claude: Okay. Yesterday “Tune-ups, Leeds” spent $38.10 and “Emergency repairs” spent $23.70.
:::

## Undo it all in two places

In Claude, open the connector, press the three dots and choose **Disconnect** or **Remove**. Disconnect keeps it in your list for later. Remove frees up that one spot on the free plan.

Then go to your Google Account and find the page with your third-party connections. Choose the tool, open its details and take away its access.

Do this second part even if you're only swapping tools. Otherwise your old one can still reach the account, long after you've stopped thinking about it.

Google also says that removing access doesn't delete what a company already saved. If that's important to you, write to them and ask.

And if you're done with the setup and just want ideas for questions, I've got a [post about running Google Ads with Claude](/blog/how-to-run-google-ads-with-claude).

## 12 connectors for Google Ads and Claude

Here they are. I went through everyone's setup guides and pricing for this, so take it as homework done for you, and not as a lab report:

::: names
:::

## In the directory, so your free spot stays open

::: tool trueclicks
best: Getting findings, and not raw numbers
how: "What's broken across my accounts?" every Monday
TrueClicks checks your account all by itself, over 150 checks, and hands Claude the results. So Claude doesn't have to do the math on thousands of rows (it's not great at that, to be honest).
It's listed in Claude's directory. You press Connect, sign in, and there's no address to copy. The free plan covers accounts up to $50,000 a month in spend and includes the connector.
Edits to Google Ads have to be approved by you, and everything else can only be read. You do have to set up TrueClicks itself first, and it won't write ads or build a campaign from nothing.
+ The checking is already done
+ The free plan is really generous
+ Also reads Microsoft and Meta
- Not for building new campaigns
- One more account to set up first
overall: Overall, it'd be my first connector for an account that's already running.
:::

::: tool opusg
best: Google and Meta with no manager account headaches
how: Signing in with a read-only login first
Opus Growth has a verified listing in the directory. Once it's on, tell Claude you want to connect Google Ads, and you'll get a sign-in link that works for one hour.
Its guide is refreshingly clear about access. Read-only is enough for reports, Standard is for changes. If you use a manager account, it explains that you need to choose the client below it.
You pick one account for each platform unless you're on the bigger plans, and it's paid after the first week. The company hosts in Germany, which may matter if you're in the EU.
+ Clear help on access levels
+ Hosted in the EU
+ New campaigns start paused
- One Google account on the basic plans
- Paid once the trial's over
overall: Overall, great for one business that wants someone to explain each step.
:::

::: tool markifact
best: Agencies that want a separate door for each client
how: One server for each client, with only their account ticked
Markifact calls each connection a server, and you can make several. For every one you choose which accounts it can see, and if they're read-only or not.
So you could have one that reads all your clients, and another that can edit just a single account. Smaller settings can only narrow the access and never widen it, so it's pretty hard to get wrong.
Its docs even say not to put the writing tool on Always allow. Respect for that. You pay in credits, though, and one report or change is one credit.
+ Limits per client account
+ Works with lots of marketing tools
+ Clear advice on Claude's settings
- Credits to keep an eye on
- More than a single shop needs
overall: Overall, probably the best thought-out access control in this whole list.
:::

::: tool supermetrics
best: Marketing teams with reports in ten places
how: Asking Claude about Google Ads next to web analytics
Supermetrics has been getting marketing data into spreadsheets for years, and Claude is one more place it can go. Sign in, pick your team, and your connected sources are there.
It isn't only for reading any more. It can make and update campaigns as well, and new ones come in paused.
Watch out if you belong to more than one team. Claude sticks to the team you chose at sign-in, and to change it you disconnect and connect again.
+ Huge choice of sources
+ Companies often have it already
+ New campaigns are paused
- Changing teams means reconnecting
- Expensive for Google Ads alone
overall: Overall, a no-brainer if work is already paying for it.
:::

::: tool paidsync
best: Several Google logins in one connection
how: Ticking the three accounts Claude needs and leaving out the rest
PaidSync works with more than one Google login, and with manager accounts too. After connecting, you tick the accounts that the AI is allowed to see.
It's cautious with changes. You get a preview by default, deleting something needs a yes, and if a budget moves by more than half, it asks a second time. There's also a log for undoing things.
The free plan comes with 100 tasks a month, which is a decent amount of poking around. After that it's a big jump to $99.
+ You choose which accounts are visible
+ Second question for big budget moves
+ 100 free tasks every month
- Nothing between free and $99
- Fourteen platforms is a lot of menu
overall: Overall, very good if your accounts are spread over different logins.
:::

::: tool windsor
best: Reports first, edits maybe later
how: Leaving write actions switched off in the settings
With Windsor.ai, Claude gets to your Google Ads data through a listing in the directory. The write actions are there, dozens of them for Google, but each user has to enable them in Windsor's own settings.
When something would add spend, it needs a second confirmation. So that's two locks before a budget goes up.
After the 30-day trial, free means one source and one account. If you want to compare Google with Meta, you'll need the paid plan.
+ Editing is off by default
+ Cheap first paid plan
+ Docs for almost every situation
- Free plan has just one source
- More of a data tool than an ads helper
overall: Overall, a low-stress start for the kind of person who loves reports.
:::

::: tool groas
best: Paying only when it does something
how: A read-only month, then deciding
groas is in the directory too. The permission to make changes is a box on the sign-in page, and it's empty until you tick it. Changed your mind? Remove the connector and sign in again.
There's no subscription, since you buy credits. It does need a card on file, and you connect the ad accounts in its own dashboard before Claude can see them.
One thing for teams: only certain people in the account can link an assistant. If your sign-in is refused, ask whoever set it up.
+ No monthly bill
+ Reads only, unless you say so
+ Can also help with your website
- Card needed to start
- You'll have to reconnect to allow edits
overall: Overall, nice if you use Claude for ads twice a month and hate subscriptions.
:::

## Worth giving your one spot to

These go in with an address. On Claude Free you can have one of them at a time, so pick the one you'd miss the most.

::: tool superscale
best: Seeing changes as cards you can press
how: Asking about search terms, then adding the bad ones as negatives
Superscale shows a card in the chat for each change, and you either publish or skip it. It reads search terms and impression share, and it can prepare negative keywords. A lot of simpler tools can't.
If you signed in with a login that can't edit, the card says "Reconnect to allow changes". So you'll know right away what's wrong.
Give it some time on day one. A new connection starts with the last 30 days and fills in the rest later, so don't ask for a yearly review straight away.
+ Clear cards for every edit
+ Works with negative keywords
+ Free credits every day
- Older data takes a while
- Needs some brand info first
overall: Overall, the nicest one to use if you want to see what you're agreeing to.
:::

::: tool pipeboard
best: Fitting all your platforms in a single connector
how: The All Ads address, not the Google one
Pipeboard has a different address for each platform. On Claude Free that'd be a problem, but it also has one that covers all of them, `https://ads.mcp.pipeboard.co/`. That's a clever way to use your one spot.
Keep the slash at the end, it's needed. And add `?read_only=true` if you want it to refuse all changes.
You'll name the account in your questions, since it wants an account ID for everything. A bit stiff, but it means that Claude can't edit the wrong client by accident.
+ One address for every platform
+ Proper read-only version
+ Has a free plan
- You need to know your account IDs
- Limited runs per week for free
overall: Overall, the smartest use of a single connector that I've come across.
:::

::: tool mango
best: Small businesses on Claude Free with search campaigns
how: One Google account, a $50 limit, and a weekly check
Punchy Mango works on Claude's free plan and has a free plan itself, so you can link up Google Ads without paying anybody. Add `https://punchymango.com/mcp`, sign in with your email and a code, then ask Claude to connect Google.
It'll look for rejected ads, dead links, broken tracking and money going nowhere. When it finds something it proposes a fix, and you say yes or no.
It's not for Google nerds, and I mean that nicely. It runs search campaigns only, with no negative keywords, search term reports or bid strategies. If you know what those are and you use them, choose Superscale or Pipeboard.
+ Free on both sides
+ A daily limit only you can raise
+ Meta and eight more platforms on the same connector
- No search terms or negative keywords
- 15 tasks a month on Free
overall: Overall, lovely for a simple account, and too light for a complicated one.
:::

::: tool adspirer
best: Teaching Claude how to use the tool
how: Uploading its skill right after connecting
Adspirer goes in by address, and then you can upload a skill, which is a file with instructions for Claude. It tells Claude in which order to do things, so you get fewer weird detours.
You link the ad accounts on Adspirer's website and not in the chat. If Claude says there's no account, that's the page to visit.
It's got a wide range of platforms and a small free plan. For Google alone it's quite a lot of tool.
+ Comes with a guide for Claude
+ Good for building campaigns
+ You can try it for free
- Accounts are linked somewhere else
- Uses up your custom spot
overall: Overall, worth it if you want Claude to build campaigns and not just talk about them.
:::

## The one that stays on your computer

::: tool googlemcp
best: Technical people who don't want another company involved
how: Read-only, in the Claude desktop app
Google shares the code of its Ads MCP server for free. It isn't something you can click on in Claude's website, though. You need Python and a Google Cloud project to run it, and then you add it to the desktop app's settings file. (Or you host it, if that's your idea of fun.)
You no longer need a developer token, that ended in September 2026. You do need the Google Ads API switched on, with the right level of access for real accounts.
It's mostly for reading. It can add a few things like labels, images and negative keywords after asking, but it won't touch budgets, bids or campaigns.
+ Free, from Google, code is public
+ No middleman
+ Can't mess with your budgets
- An afternoon of setup if you're new to this
- Doesn't come along to your phone
overall: Overall, perfect for a developer, and a rough evening for everyone else.
:::

## So who gets your spot?

- **You want to keep it free for something else:** Go with TrueClicks, since it's in the directory.
- **You run a small account and pay for nothing:** Go with Punchy Mango.
- **You live in the search terms report:** Go with Superscale.
- **You advertise in lots of places:** Go with Pipeboard and its All Ads address.
- **You have clients who'd panic if you mixed them up:** Go with Markifact.
- **You read code for fun:** Go with Google's server.

My guess is that this whole "one custom connector" puzzle won't matter in a year or two. More tools are moving into the directory, and Claude will probably just suggest the right one. If your office is on ChatGPT, the steps there are a bit different, and I've written [those down here](/blog/how-to-connect-google-ads-to-chatgpt).

For now, make that spare read-only login. It takes five minutes, and it lets you be as curious as you want.

Have fun in there!
