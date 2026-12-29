---
title: How to connect Meta Ads to ChatGPT
keyword: connect meta ads to chatgpt
kind: How to
live: 2026-12-30T15:02:00Z
desc: How to link your Facebook and Instagram ad account to ChatGPT, which plan you need, the permission to set first, how to undo it, and 12 tools that do the job.
---
The hard part of connecting Meta to ChatGPT isn't ChatGPT. It's Facebook.

You press Connect, a Facebook window opens, and suddenly you're being asked about businesses, Pages, portfolios and an Instagram account you forgot you made in 2019. Tick the wrong thing and ChatGPT happily tells you that you have no ad accounts.

I think that's where most people give up, and it's a shame, because it's usually a two-minute fix once you know what Facebook is asking.

So here's what's in this post: what to sort out on the Facebook side first, the two ways into ChatGPT, the one permission I'd change before asking anything, what to do when the connection dies, and how to pull the plug properly. After that, 12 tools that can be the bridge between the two.

Grab the login you use for Ads Manager and let's go.

## Start with Facebook, not ChatGPT

Every tool on this page borrows your Facebook access. It can't see more than you can. So spend a minute checking what you've actually got:

- **The right profile.** Lots of us have a personal Facebook profile and an old work one. The sign-in window will quietly use whichever is already logged in to your browser. Open Ads Manager in that same browser first. If your campaigns are there, you're good.
- **A role on the ad account.** Seeing reports and changing budgets are different levels of access. If you can only look, ChatGPT can only look.
- **A role on the Page too.** Ads run from a Facebook Page, so an ad account without its Page is only half a connection.
- **Whose account it is.** If a freelancer made it under their own business, ask to be added now. Waiting for that person to answer an email is the slowest step in this whole guide.

You don't need a developer account for the ready-made tools, and nobody should ever ask for your Facebook password. You type that into Facebook's own window and nowhere else.

## Which ChatGPT plan do you need?

This depends on how the tool gets into ChatGPT, and there are two doors.

**The plugin directory.** OpenAI says the directory can be opened on every plan, although whether you can install a certain plugin depends on your plan, your region and, at work, your admin. If a tool is listed there, this is the easy door.

**A custom MCP server.** That's where you paste a web address yourself. (MCP is a shared standard, a bit like USB, but for AI apps.) OpenAI's help page gives this to Business, Enterprise and Edu workspaces, on the web. On Business, an admin or owner has to add it. A few tool makers write that Pro can connect as well, but only to read.

So if you're on Free, Go or Plus, look in the directory first. It'll save you hunting for a button that you don't have.

You'll also find older guides, including Meta's own, that tell you to switch on "Developer mode". OpenAI's current steps go through Plugins instead, so follow those if your screen doesn't match the guide.

## Door one: install a plugin

1. Open **Plugins** in the ChatGPT sidebar, or go to Settings and then Plugins.
2. Search for the tool and check the maker's name. Plenty of these are called something like "Meta Ads by…", so look twice.
3. Click **Install plugin**, and then **Connect**. Those are two separate steps, and an installed plugin can sit there without being connected to anything.
4. Sign in to the tool. Then sign in to Facebook when it sends you there.
5. In Facebook's window, choose the business, the ad account, the Page and the Instagram account you want to use.
6. Open a new chat, type **@**, pick the tool and ask your first question.

That @ matters more than you'd think. It applies to the message you're writing, so if a follow-up needs fresh numbers, mention the tool again.

## Door two: paste an address

This is for workspaces where you're the admin (or you're friends with the admin).

1. Go to **Plugins**, click the plus and choose **Add custom MCP server**.
2. Give it a name and a short description. "Reads and edits our Meta ads" is fine.
3. Paste the tool's address, for example `https://punchymango.com/mcp`, and keep OAuth as the sign-in type.
4. Tick the box that says you understand the risk. It's worth reading once.
5. Click **Create as a plugin**, look through the list of things it can do, and install it.
6. Start a new chat, mention it with @ and let it take you to Facebook.

## Change this permission before you ask anything

ChatGPT has a setting for when plugins may act without checking with you. Go to **Settings, Plugins, Permissions** and you'll find four choices: always ask, allow read-only tools, allow low-risk tools, and allow everything (for single apps).

If you've never touched it, low-risk actions can go through without a question. And who decides what's low risk? Not you. I'd rather not find out that "rename 40 campaigns" counted.

So I'd pick **Allow read-only tools**. Your questions get answered without a click each time, and anything that changes the account has to stop and ask you.

You can do this for each connected account too. Open the plugin, find Permission and switch off "Use for all accounts". That's really handy if one ad account is yours and the other belongs to a client.

## Ask something you can check

Before you trust it with anything, ask for a number you can look up yourself:

::: prompt First message after connecting
List every Meta ad account you can see, with its name, ID and currency.

Then take [account name] only. How much did it spend yesterday, and how many active campaigns does it have?

Don't change anything. If you can't see something, say so and don't guess.
:::

Open Ads Manager, set the date to yesterday and compare. Same number? You're connected.

If it's off, look at the time zone before you blame the tool. Say you live in Austin and your account was set up in London time. "Yesterday" ended six hours earlier for the account than it did for you.

::: chat Sample chat with made-up numbers
You: @mango which Meta ad accounts can you see?
Mango: One account: “Clay & Kiln Studio”, in US dollars. It spent $46.20 yesterday and has 3 active campaigns.
You: I have a second one for the wholesale shop. Where’s that?
Mango: I can’t see it from this sign-in. It may not have been picked in Facebook’s window, or your profile has no role on it. Do you want a new link to choose accounts again?
:::

## Why it stops working after two months

You connect everything, it works, and one morning in March it doesn't.

This one's normal. Pipeboard explains in its help pages that Meta's login lasts about 60 days and can't renew itself in the background. When it runs out you sign in again and you're back. Put a reminder in your calendar and it'll never surprise you.

The rest of the usual trouble:

- **"You have no ad accounts."** Wrong Facebook profile, or the account wasn't ticked in the window. Reconnect and look at every screen before you click Continue.
- **"All permissions are required."** You unticked something the tool needs. Press Reconnect and approve the full list, or pick a tool that asks for less.
- **It reads but won't edit.** Check your role in Meta first, then the tool's own read-only setting.
- **The plugin is greyed out.** "Disabled by admin" means exactly that. Send them a nice message.
- **It worked in yesterday's chat.** Start a new one. Old chats can hang on to an old connection.
- **You asked for a change and got an error.** Look in Ads Manager before you ask again. The first try may have gone through, and you really don't want two copies of the same campaign.

## How to take the access away again

There are up to three places to clean up, and people normally do just one of them.

1. **ChatGPT.** Go to Settings, Plugins, open the plugin, find the connected account and choose Disconnect.
2. **The tool.** Sign in on its website and remove the Meta account there. Cancel the plan too, if you pay for one.
3. **Facebook.** In your settings, open Your Activity and then Business Integrations. Pick the tool and remove it. This is the one that shuts the door from Meta's side.

Your old chats don't disappear when you disconnect, so any figures you talked about are still in there. Delete those chats if they bother you. And on Free, Go, Plus and Pro, OpenAI says it may use information from apps for training if "Improve the model for everyone" is switched on, so check that one while you're in Settings.

Once you're connected, [this post on running Facebook ads from ChatGPT](/blog/how-to-run-facebook-ads-from-chatgpt) covers what to actually do with it.

## 12 tools that connect Meta Ads to ChatGPT

I've sorted these by how much they can do to your account on day one, since I think that's the first question to ask. It's all from reading their help pages, docs and prices. I haven't run a campaign through each of them.

::: names
:::

## The ones that start by just looking

If you're nervous, begin here. These either can't edit Meta or won't until you switch it on.

::: tool windsor
best: A free first connection
how: One Meta account on the free plan, for questions only
Windsor.ai moves marketing data around, and ChatGPT is one of the places it can send it. You install the plugin, sign in, link Meta, and ask away.
The bit I like is that editing is a separate switch. You have to go into your Windsor settings and enable write actions before ChatGPT can touch a campaign, so a clumsy sentence can't cost you money in week one.
Free gives you one source, one account and 30 days of history. You'll know within a week whether this way of working suits you.
+ Editing is a switch you control
+ Has a plugin, so there's nothing to paste
+ Lots of other sources if you grow
- Only 30 days of history for free
- It won't make you an ad
overall: Overall, it's the connection I'd suggest to a friend who's a bit scared of all this.
:::

::: tool coupler
best: People who want ChatGPT kept away from the real account
how: A data flow that sends last week's campaigns to ChatGPT every Monday
Coupler.io works differently from the rest. It copies your Meta numbers into a data set, and ChatGPT reads the copy. It never gets its hands on the account itself.
The setup has an extra step because of that. You make a data flow, choose ChatGPT as the destination, and it has to run once before there's anything to ask about.
And remember that answers are only as fresh as the last run. On the free plan you refresh by hand, so it's easy to be looking at Tuesday on a Friday.
+ ChatGPT can't break anything
+ You decide which columns it gets
+ Good for mixing Meta with a spreadsheet
- Numbers aren't live
- More setup than signing in
overall: Overall, it's a very calm way to do this, as long as you only want answers.
:::

::: tool trueclicks
best: Google advertisers who also run some Meta
how: Asking for Google and Meta spend side by side
TrueClicks is a Google Ads checking tool at heart. It added Meta, so ChatGPT can now read your results from both in one conversation.
For Meta you get the performance numbers and nothing you can change. The 150-odd automatic checks it's known for are about search ads, so don't expect it to spot a tired Reel.
The connector comes with every plan, and that includes the free one for accounts under $50,000 a month in spend.
+ Free for most small accounts
+ Meta and Google in one place
+ Can't edit your Meta ads
- Its checks don't cover Meta
- Overkill if you only run Instagram ads
overall: Overall, go for it if Google is your main thing and Meta's the side dish.
:::

::: tool groas
best: Starting read-only with a tool that can do more later
how: Leaving the "allow changes" box empty for the first month
groas asks you one very good question when you sign in: should the assistant be allowed to make changes? If you don't tick that box, it only reads.
The catch is that you can't flip it from the chat. To go from reading to editing, you remove the connection and add it again with the box ticked.
It goes in as a custom server, so you need a workspace plan for the full thing. You also share your Meta ad account with groas in Meta's business settings, and the first sync takes a few minutes. Meta changes don't come with a one-click undo either.
+ Read-only is the starting point
+ No monthly fee
+ Covers a lot more than ads
- You need to share the ad account with them
- Switching to edits means reconnecting
overall: Overall, a sensible default, with a bit more admin than most.
:::

## The ones that can edit, and check with you

These are ready to change things from the start, with some kind of stop in between.

::: tool adsuploader
best: Launching lots of Meta ads without giving up control
how: Agent Launch and Agent Edit both on Approval for every account
Ads Uploader only does Meta, and it's mainly known for uploading big batches of ads. Every new one copies the settings of an ad you already run.
What surprised me in its docs is how fine the permissions are. Seeing an account, reading it, launching in it and editing it are four separate switches, and every ad account has its own set. Launches and edits can go to an inbox where you approve them later.
Do check that page on day one, though. Launching is allowed by default, and I'd change it to need your approval.
Its ChatGPT app isn't limited to the workspace plans, which is great if you're on Plus.
+ Settings for every single ad account
+ Works on the personal ChatGPT plans
+ No limit on ad accounts
- Launching is open unless you change it
- Meta only, and there's no free plan
overall: Overall, I'd pick this one for anybody who puts out dozens of ads a week.
:::

::: tool adkit
best: A tidy plugin for one business
how: Drafts only at first, and publishing after a few weeks
AdKit has an approved app in ChatGPT's directory. You sign in, go through two screens and press Authorize.
You can choose how far it's allowed to go: off, read-only, drafts, or drafts and publishing. It starts on the last one, so knock it down a step if you want to look around first.
A connection that you don't use for 90 days expires. I like that, since most of us never clean up old access.
+ Drafts-only setting
+ Unused connections close by themselves
+ Sample test question in the docs
- Starts with publishing switched on
- One ad account per platform on the cheaper plan
overall: Overall, it's neat and simple, and that's pretty much what a small shop needs.
:::

::: tool opusg
best: People who want a preview of every edit
how: Connecting one Meta account and looking at each preview
Opus Growth has its own "Meta Ads by Opus Growth" plugin. You pick it with @, tell it you want to connect, and it sends you to Facebook. After that you choose the ad account on a page of theirs.
Every change is shown to you first and applied after you confirm. New campaigns are made paused, and it won't raise a budget by more than a set amount in one go.
On the normal plans you choose one account per platform. So the second shop means a bigger plan.
+ You see each change before it happens
+ Limits on budget increases
+ Trial doesn't ask for a card
- One account per platform on most plans
- No free plan after seven days
overall: Overall, a careful option that doesn't make you learn anything new.
:::

::: tool mango
best: Going from "this ad is dying" to a new ad
how: One ad account, with the daily limit left at $50
Punchy Mango links ChatGPT to Meta and nine more ad platforms. You sign in with your email and a six-digit code, ask it to connect Meta, and it gives you a link where you choose the ad account.
Two things stop it from running off with your money. Nothing goes live without your yes, and every ad account starts with a $50 daily limit that only you can raise. It can also make the replacement ad for you, and shows the price of a picture or video first.
Now the honest part. You add it by address, so inside ChatGPT you need Business, Enterprise or Edu on the web. It doesn't do catalogs or customer lists either, which rules it out for bigger stores.
+ You set the daily ceiling yourself
+ Makes images and video in the same chat
+ Free plan for one ad account
- Needs a ChatGPT workspace plan
- No catalog ads
overall: Overall, it's good if you do your own ads and your own creative, and your ChatGPT plan allows it.
:::

::: tool adspirer
best: One plugin for Meta and other platforms
how: Meta first, then Google once the numbers match
Adspirer puts Meta together with Google, TikTok and LinkedIn behind a single plugin. You connect the ad accounts on its website, so ChatGPT and Facebook are two separate steps.
Look for "Adspirer Advertising Agents" in the directory. The company says an older listing, just called Adspirer, doesn't work any more. That's an annoying trap, and I'd have fallen into it.
You get 15 free tasks a month. A good test, but one curious afternoon can use them up.
+ Several platforms with one install
+ Free plan to try it
+ Accounts are easy to manage on the website
- An old listing with nearly the same name
- 15 tasks go quickly
overall: Overall, a solid pick if Meta is only one of the places you advertise.
:::

## The ones that need an admin, or some patience

::: tool metamcp
best: Skipping the company in the middle
how: Asking if your account has it, before anything else
Meta runs its own ads MCP server at `https://mcp.facebook.com/ads`. ChatGPT is one of the apps it's meant to work with, so there's no third party reading along.
It reports, creates ads, looks after catalogs and digs into tracking signals. You can also find it in your business settings and decide there what an AI may do.
It's still an open beta that Meta turns on for accounts bit by bit. If it says your account isn't enabled, there's no secret setting you missed. Try again in a few weeks.
+ Straight from Meta
+ Goes deeper than most
+ You control it inside your business settings
- May not be switched on for you
- Error messages written for developers
overall: Overall, check this one first, and don't take it personally if the answer is no.
:::

::: tool pipeboard
best: Read-only access that can't be talked around
how: The address with read-only added to the end
Pipeboard has a server just for Meta. You paste its address into a ChatGPT workspace, sign in and connect your Facebook login.
Add `?read_only=true` to that address and the tools for changing things aren't even offered. ChatGPT can't be persuaded to use a button it doesn't have.
It uses Meta's regular ads connection, so you don't have to wait until Meta switches on the beta for you. Their troubleshooting pages are the best I've read about all of this, by the way, and they're useful even if you go with somebody else.
+ Real read-only mode
+ Great help pages
+ Works with several Facebook logins
- Needs the custom server option
- The free plan has a weekly limit
overall: Overall, this is what I'd give to a company where the boss is suspicious of AI.
:::

::: tool omneky
best: Teams that need new image and video ads all the time
how: Letting it read the website first, then asking for three ads
Omneky is about making ads. Its ChatGPT connection can read your site, save your logo and colors, make ads in that style and launch them on Meta when you confirm.
When you sign in, you choose which brand ChatGPT can reach. That's a nice touch for agencies.
Their setup page still describes the old developer mode route and lists Plus and Pro, so what it says and what OpenAI says don't quite match. I'd ask support which plans work right now before paying.
+ Makes on-brand ads from your website
+ Access per brand
+ Asks before it launches
- Setup page looks out of date
- Images and videos use up credits
overall: Overall, pick this for the creative work, and see the ad account link as a bonus.
:::

## Which one would I connect?

- **You're on Free, Go or Plus:** Go with Windsor to look, or Ads Uploader to launch.
- **You have two accounts and only trust AI with one:** Go with Ads Uploader.
- **You run a Business workspace and make your own ads:** Go with Punchy Mango.
- **You need proof that it can't change anything:** Go with Pipeboard in read-only mode.
- **You don't want a middleman:** Go with Meta's own server, if it's there for you.
- **You mostly live in Google Ads:** Go with TrueClicks.

I think the Facebook part will get a lot shorter. Meta is already letting people decide what an AI may do inside its own business settings, and I'd guess that one day you'll flip a switch in there and never see a tool's sign-in page at all.

Until then, check your profile, tick the right account, and set that permission before you ask your first question.

Good luck, and don't forget the reminder for day 59!
