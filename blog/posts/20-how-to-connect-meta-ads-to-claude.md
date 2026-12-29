---
title: How to connect Meta Ads to Claude
keyword: connect meta ads to claude
kind: How to
live: 2027-01-01T06:09:00Z
desc: What Claude can reach once you connect Meta Ads, how to limit it by account and action, what Meta's error messages mean, and 12 connectors worth a look.
---
Connecting Claude to your Facebook and Instagram ads is honestly the boring bit. You paste an address, sign in twice, done. What I'd want to know before I press that button is something else: what am I handing over?

Because it could be more than you think. Depending on the connector and the boxes you tick, it might be one ad account, or every account in your business, or every account you'll ever add to it. For your own candle shop, who cares. With eleven clients in there, it's a different story.

So that's what this post is about. I'll show you how to connect it, how to shrink what Claude can reach, how to translate Meta's grumpy error messages, and how to make sure that it's really gone when you remove it. Then there are 12 connectors, grouped by whose ad accounts you'd be trusting them with.

Let's do this one properly.

## What are you actually handing over?

There are three layers between Claude and your ads, and each one can say no:

1. **Meta.** Your Facebook login has certain roles on certain accounts. Nothing further down can get around that.
2. **The connector.** The tool in the middle can limit things as well, like only certain ad accounts, reading only, or a maximum budget.
3. **Claude.** It has a permission for every single tool: always allow, always ask or blocked.

I'd use all three. That may sound paranoid, but each takes a minute, and they cover for each other when you forget something.

Say you look after ads for a dentist, a gym and your own online store. You want Claude to edit the store, only read the gym, and never see the dentist. You'd leave the dentist out in Facebook's window, make the gym read-only in the connector, and have Claude ask before it edits the store.

## Connect it in about five minutes

First, go to business.facebook.com and check which businesses show up in the corner menu. Those are what you'll be choosing from in a moment, and it's much easier if you recognize the names.

Then:

1. In Claude, open **Customize** and then **Connectors**. If your connector is in the directory, click Connect on its page and jump to step 3.
2. If it isn't, choose **Add custom connector** and paste the address. Free accounts have room for one of these. At a company with a Team or Enterprise plan, an owner has to do this step.
3. Sign in to the connector itself. It's normally an email and a code, or a Google login.
4. Let it send you to Facebook. **Now slow down.** You'll be asked which businesses, Pages and ad accounts it may use, and there may be a choice between the current ones and all current and future ones. Choose the current ones, and only those you need.
5. Back in Claude, start a new chat and enable the connector from the plus menu.

It's step 4 that decides everything. If you click through it on autopilot, you've just answered the big question of this post without reading it.

::: prompt Check what Claude can reach
Using only [connector name], show me:

1. Every ad account you can open, with the business it belongs to.
2. Every Facebook Page and Instagram account you can use for ads.
3. For each ad account, whether you can edit or only read.

Mark anything that doesn't belong to [my business]. Don't change anything, and don't open any reports yet.
:::

::: chat Sample chat with made-up numbers
You: Mark anything that isn’t Fern & Co.
Claude: I can open 4 ad accounts. Two belong to Fern & Co. The other two are “Hillside Dental” and “HD Test (old)”, both under a business called Hillside.
You: Those shouldn’t be here.
Claude: Then I’d remove them at the source: reconnect, and leave Hillside out in Facebook’s window. I won’t use them in this chat, but a new chat wouldn’t know that.
:::

See that last line? Telling Claude to ignore an account isn't a limit. It's a polite request with a short memory. Take the account out at the source.

## If you're using Meta's own connector

Meta has an official ads server at `https://mcp.facebook.com/ads`, and you can add it to Claude as a custom connector. There's nobody in the middle, which is great, but have a look at the settings afterwards.

Jon Loomer, who's taught Facebook ads for ages, went through them in August 2026. He found that the sign-in picks whole business portfolios and not single ad accounts, and that every type of action was allowed by default. So creating campaigns, editing budgets, changing targeting, all on.

You can change that. In Meta's Business Settings, look under **Integrations** for the Ads MCP server and open the details. You can switch actions off for each ad account there. Some accounts have rules as well, like a cap on how much a budget may go up.

I'd turn off everything apart from what you came for. You can always come back and flip one on.

## Meta's error messages in plain English

- **"Dynamic registration is not available for this client."** Meta doesn't recognize the app you're connecting from. You see this in apps that Meta doesn't support directly. There, you'd need your own Meta developer app.
- **"It looks like this app isn't available."** The Meta app behind the connection hasn't got the approved access yet. If it's not your app, it's not yours to fix.
- **"You can't connect to Ads MCP server with this account."** You're likely signed in with the wrong Facebook profile, or that profile has no role on an ad account.
- **`is_ads_mcp_enabled: false`.** Your ad account isn't in Meta's rollout yet. Reinstalling won't help. Waiting will, or you use a connector that goes another way.
- **Sign-in works, but there are no tools.** Disconnect, connect again, and restart the Claude app.
- **"Insufficient permissions."** You skipped a permission in the window, or your role is too low for what you asked.

And if everything was fine until this morning, your Facebook sign-in has probably expired. With a lot of connectors that happens around every two months. Changing your Facebook password is another thing I'd suspect.

One more, and it's on Claude's side: you can't edit the address of a custom connector. If there's a typo, delete it and start over.

## Leaving for good

Whether you're switching tools or a client has left, do these on the same day:

1. Open the connector in Claude, use its three-dot menu and choose **Remove**.
2. On the connector's website, delete the Facebook connection. Closing your account there is a separate step.
3. On Facebook, go to **Settings**, then **Your Activity**, then **Business Integrations**, and remove it from the list.
4. If the client was shared with the tool as a partner in Meta's business settings, end that as well. It's not part of step 3.

Meta suggests going through your connected apps every few months and staying read-only unless you really need changes. I'd do it on the first day of a quarter. Which would be… today, I guess.

## 12 Meta connectors for Claude

I haven't connected all of these myself. The list comes from their documentation, setup pages and prices, and I paid extra attention to who can see what:

::: names
:::

## Straight from Meta

::: tool metamcp
best: Keeping your ad data between Meta and Claude
how: Everything off apart from reports for the first two weeks
This is the official one. It knows about parts of Meta that others skip, like catalogs, conversion signals, lift studies and the log of who changed what.
You don't need your own Meta app for Claude. There's a page in your business settings where you decide what it's allowed to do for each account, and that applies no matter what anybody types in a chat.
But it's in beta, so your account may not have it. The first sign-in gives access to a whole business and not to a single account, so don't skip those settings.
+ The rules live in Meta itself
+ Understands catalogs and signals
+ No extra company sees your data
- Starts with all actions switched on
- Not on for all accounts yet
overall: Overall, the best option in theory, and in practice too if your account's been let in.
:::

## Made for more than one client

::: tool ryze
best: Agencies that think in client workspaces
how: One workspace per client, and only choosing the ones Claude needs
Ryze AI keeps each client in their own workspace. When you connect Claude, you tick the workspaces it can use, up to 20 of them. The others don't exist as far as Claude's concerned.
It has a price for unlimited ad accounts, so client number nine doesn't cost more than client number two.
And when you disconnect it in Claude, its access ends straight away, the help page says. You do need to be on the trial or a paid plan to connect in the first place.
+ Pick workspaces at sign-in
+ Unlimited accounts for one price
+ Quick to cut off
- No free plan after the trial
- Pricey for a single shop
overall: Overall, a natural fit if you already sort your life into client folders.
:::

::: tool adsuploader
best: Different rules for each ad account
how: Client accounts on "approval", your own on "allowed"
Ads Uploader gives you a settings page with all your Meta ad accounts. For each one you say if an AI can see it, read it, launch ads and edit things. It's exactly the dentist, gym and store situation from before.
Things that need approval wait in an inbox. It previews edits, can undo them, and wants an extra yes for a budget change of over 50%.
Its main job is launching a lot of ads, so Claude can take a folder of videos and turn it into ads that copy your best one. It won't help you with other platforms.
+ Four switches for every account
+ Edits can be undone
+ No extra cost for more accounts
- Only for Meta
- New accounts can launch until you say otherwise
overall: Overall, I'd look at this first if you do creative testing for clients.
:::

::: tool markifact
best: Building a small, locked-down connector for a client
how: A read-only one that you can hand to the client
With Markifact you make your own little MCP servers. You could build one with just the gym's Meta account in it, set it to read-only and be done. A new client that you add later isn't included, unless you chose "all accounts".
You can limit what it does as well as what it sees, for example only reporting.
It's a big toolbox with a lot of integrations, and Meta is one of them. So expect to spend an evening finding your way around, and keep track of your credits.
+ Smaller doors for each client
+ Later accounts don't sneak in
+ You can restrict single actions
- Takes a while to learn
- Every report costs a credit
overall: Overall, for the careful agency owner who actually enjoys settings pages.
:::

::: tool pipeboard
best: Agencies whose clients come with different Facebook logins
how: Adding each login once, then naming the account in each question
Sometimes a client can't add you to their business, so you end up with a second login. Pipeboard can hold several Facebook logins behind one Claude connector.
It wants the ad account's ID for each request. So "pause the summer campaign" can't land in the wrong client's summer campaign.
Limits for each account are for the Agency plan, though, and limited tokens start on Pro. On the free plan it’s read-only for everything, or edits for everything.
+ Several Facebook logins
+ Always clear which account it's using
+ Teammates can share a connection
- Per-account limits cost extra
- A weekly limit on the free plan
overall: Overall, sturdy and a bit technical, and that's not a bad mix for client work.
:::

::: tool paidsync
best: Agencies with their own Meta business set up
how: A system user for the agency, and a short list of visible accounts
PaidSync lets agencies connect Meta with a system user. That's a sort of robot login that belongs to the business and not to a person. So when your ads manager quits, the connection doesn't quit with them.
Before Claude sees anything, you tick the accounts it can use. Changes are previewed first by default.
If the words "system user" made your eyes glaze over, use the normal Facebook sign-in. That works too.
+ Doesn't depend on one person's Facebook
+ You choose the visible accounts
+ Keeps a log for undoing changes
- System users take some Meta know-how
- Only 100 tasks a month for free
overall: Overall, a grown-up setup for agencies with staff coming and going.
:::

## For your own ad account

::: tool superscale
best: Approving changes by looking at a card
how: Asking which ads are tired, then pressing publish or skip
Superscale is on this list because it makes the yes or no very visible. An edit shows up as a card in Claude, and it stays a suggestion until you press the button.
It also makes ads, and it learns about your brand before it starts. There are free credits every day, so you can play with it for nothing.
Brands count toward your plan, not logins. For your own business that's perfect. For a list of clients it adds up, at €29 a month for every extra brand.
+ Hard to approve something by accident
+ Makes new ads too
+ Free to try, every day
- Extra brands cost extra
- Prices are in euros, before VAT
overall: Overall, a friendly choice for one brand that needs fresh ads.
:::

::: tool mango
best: Owners who want a hard ceiling on spending
how: Leaving the limit at $50 a day until I trust it
With Punchy Mango you choose the ad account in a link that Claude gives you, and Free covers exactly one. For a shop owner, that's a natural limit. There's no way to drag a client in by mistake.
What I'd care about more is the ceiling. An account can't go past $50 a day to begin with, and if Claude wants more, it has to come from you. New campaigns wait on pause, too.
It works on Claude's free plan, it finds rejected ads and broken links, and it can make a new video when an old one fades. It isn't built for teams, though. Your coworkers can't get their own login, and there are no catalogs or customer lists.
+ The AI can't raise its own limit
+ Works with Claude Free
+ Finds broken ads and makes new ones
- No logins for teammates
- No catalog or customer list ads
overall: Overall, made for the person who's the owner, the marketer and the one packing boxes.
:::

::: tool adkit
best: Letting Claude prepare ads but never publish them
how: The draft-only setting
AdKit has four access levels, and "draft only" is the one that I find interesting. Claude can set up the whole ad, but it's a person who presses the last button.
If Claude shows old tools after an update, its docs say to remove AdKit, quit the app completely and add it back. Disconnecting isn't enough.
Its docs also say you need a paid Claude plan. Anthropic's own page says connectors work on Free, so I'm not sure who's right there. Try it before you upgrade for it.
+ Draft-only mode
+ In Claude's directory
+ Signs itself out if you don't use it
- Mixed messages about Claude Free
- Starts with publishing allowed
overall: Overall, a lovely middle way between "just reports" and "go ahead".
:::

::: tool opusg
best: A quick start with only one account
how: Choosing the account on its page, then asking for a weekly summary
Opus Growth uses Facebook's own sign-in, and after that you select which ad accounts and Pages you want to share. Its site says the AI can't change anything in the ones you didn't pick.
There's an activity page where you can see what your AI did. I wish everybody had this. When something looks odd in your account, it's the first place to look.
It also works if a client assigned their account to you. But using more than one at a time is for the larger plans.
+ A log of what the AI did
+ Easy to choose what you share
+ Full features during the trial
- One account per platform at first
- You need to pay after a week
overall: Overall, simple in a good way.
:::

## For one special job

::: tool birch
best: Rules that work while Claude's asleep
how: Asking what fired last night, every morning
Birch isn't really a campaign editor. Its Claude connector is about rules: it can write them, change them, and explain why one paused your best ad set at 3 am.
You connect Meta in Birch, not in the chat, and Claude sees the workspaces that your Birch user can open. New rules get a dry run first, so you'll know what they would do.
This also means that it can act without a yes at the moment itself. You said yes when you made the rule. Keep that in mind.
+ Works around the clock
+ Dry run for new rules
+ Explains what happened and why
- Acts without asking each time, since that's the point
- Rules aren't in the cheapest plan
overall: Overall, a great second connector, but I wouldn't start with it.
:::

::: tool omneky
best: Turning a brand into ads from inside Claude
how: Giving it one brand and asking for three versions
Omneky is for people who mostly need images and videos. At sign-in, you pick the brand it may use, and it knows your colors, fonts and tone from your website.
Its Claude guide says it works from Free to Enterprise. It can launch to Meta too, and it asks you to confirm first.
Reporting is there, but it's not why you'd get it. And what you generate comes out of your plan's credits.
+ Remembers how your brand looks
+ Access to just one brand if you like
+ Nothing launches before you confirm
- Generating uses credits
- Lighter on account checks
overall: Overall, one for the creative side of the house.
:::

## Which connector, for whose account?

- **Your account's in Meta's rollout:** Go with Meta's own, and visit the settings page first.
- **It's only your business, and you'd like a spending limit:** Go with Punchy Mango.
- **You want Claude to do the work and a human to publish:** Go with AdKit.
- **You have lots of clients and lots of new ads:** Go with Ads Uploader.
- **You have lots of clients, each in a neat box:** Go with Ryze or Markifact.
- **People at your agency come and go:** Go with PaidSync.

I think we'll all get a lot pickier about this. Right now it's "connect everything and see what happens". In a few years, I'd expect giving an AI your whole business to feel as strange as giving a new freelancer the keys to all your clients on day one.

If you'd like to put it to work now, I have [a guide on using Claude to find out why Meta results drop](/blog/how-to-run-meta-ads-with-claude). And if someone on your team prefers ChatGPT, send them [this one](/blog/how-to-connect-meta-ads-to-chatgpt).

Whichever one you pick, start with a single ad account. You can always hand over more later.
