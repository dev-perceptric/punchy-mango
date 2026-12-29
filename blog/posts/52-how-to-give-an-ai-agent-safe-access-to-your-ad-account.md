---
title: How to give an AI agent safe access to your ad account
keyword: give ai access to ad account safely
kind: How to
live: 2027-01-12T20:41:00Z
desc: Give AI access to your ad account safely. Who should own the login, which role to use on Google, Meta, TikTok and LinkedIn, and 12 tools with their access settings.
---
A new bookkeeper doesn't get your bank card on the first morning. They get to look at the statements, and if that goes well, you talk about the rest.

Most people skip that conversation with AI. They find a tool, click "Continue with Google", click "Allow" on a screen they didn't read, and now something that joined ten seconds ago can edit every campaign in the business. It'll probably be fine! But "probably" is a strange word to use for your ad budget.

The good news is that ad platforms solved this ages ago, for humans. There are roles, there are permissions, and there's a list of who has what. An AI agent has to live inside the same system, because it always gets in through a person's login or a key that somebody made.

So this is a post about doors. Who holds the login, how big a role that login should have, what the permission screen is really asking, and how to lock up again when you're done. I'll finish with 12 tools and the access settings I found in their docs.

Got your admin login somewhere? You'll need it for five minutes, and then we'll try to use it less.

## Your password never leaves the platform

Let's get this one out of the way first.

A decent tool sends you to Google's, Meta's or TikTok's own page to sign in. That's called OAuth. You type your password there, and the tool gets a token, which is more like a visitor badge. Google's own explanation says the app never handles or stores your login details that way.

A badge has three advantages over a password. It only opens certain doors, it can be switched off without changing anything else, and you can see on a list who has one.

So if a tool asks you to type your Facebook password into *its* form, or tells you to paste it into the chat, leave. There's no version of that story with a nice ending.

## The role is the real limit

Here's the part I wish every setup guide said on line one. **An agent that signs in as you can't do more than you can.**

You can write "please never touch the budgets" in every prompt, and that's a request. A login that isn't allowed to touch budgets is a fact.

So before you connect anything, look at the role of the person who's about to sign in.

### Google Ads

Google has five levels. Email-only gets notifications. Billing handles payments. **Read-only** sees campaigns, reports and planning tools. **Standard** can edit campaigns, and also billing details, but can't manage users. **Admin** can do everything, including adding and removing people.

For a first month, I'd sign in with Read-only. When you want changes, move that login to Standard. I can't think of a reason for an agent to use an Admin login, except that it's the one you happened to be signed in with.

### Meta

Meta works with a business portfolio, and people get full or partial access to the things in it. In an ad account the roles are **Analyst** (sees ads and reports), **Advertiser** (creates and edits ads) and **Admin** (payment methods and permissions as well).

There's a neat extra for trying something out, too. You can give temporary access to a portfolio for 3 to 75 days, and Meta removes it for you at the end.

One thing you shouldn't do is invent a second Facebook profile called "Ads Robot". Fake profiles and shared accounts are against Meta's terms, and losing the real account over this would be a terrible trade.

### TikTok

Three roles again. **Analyst** can view ads and reports. **Operator** can create and edit ads, and also manage audiences and finance. **Admin** adds the account settings on top.

Did you see the word "finance" in there? On TikTok, the role that makes ads can reach the money side as well. I'd keep the agent on Analyst a little longer because of that.

### LinkedIn

LinkedIn cuts it into the thinnest slices. **Viewer** looks. **Creative manager** only edits ads. **Campaign manager** creates and edits campaigns. **Account manager** also handles users and details, and the **billing admin** has the payment side.

If your agent's whole job is writing fresh text, Creative manager is a lovely fit. It can't move a cent.

## What the "Allow" screen is asking you

A role belongs to a person. A scope belongs to the app, and it's the line of text you click past at 11 pm.

**Meta** splits its scopes, which is great, because you can tell a lot from them:

- `ads_read` means reports.
- `ads_management` means it can read *and* change ads.
- `business_management` means it can work with the business itself, like claiming ad accounts for it.

If a reporting tool wants the second or the third one, ask why. There can be a reason, but it should be written down somewhere.

**Google Ads** has one scope for everything. There's no "just looking" version of it. So the screen looks equally serious for a harmless report tool and for one that builds campaigns, and you can't tell them apart there. On Google, the brake has to come from the user role or from a read-only setting in the tool.

If you only remember one thing from this post, I'd make it this one. People see the same Google screen every time and assume that they're giving away the same thing every time.

## Who should hold the login?

Say Maya sets everything up. She's good at it, and she signs in with her own profile. In October, Maya gets a better job. Someone removes her from the business, and on Monday the agent has gone blind and nobody knows why.

So pick the owner of the connection on purpose.

- **The business owns the ad account.** Not Maya, not an agency, not your cousin. People and tools get access to it.
- **At least two people are admins.** Google points out accounts that only have one, and it's right to. Admins lose phones.
- **One named person owns the AI connection.** Write down who, which tool and which role. A shared doc is enough.
- **An agency gets partner access, not a login.** On Meta, you share the ad account with the agency's business ID and choose what they can do with it. They can't pass it on to another business.

For developers, Meta has something better than a person: a system user, which is an account for software that doesn't quit in October. Meta's docs prefer it for automation. If you use its MCP server that way, it has to be a system user with the Employee role, since Admin ones aren't accepted.

And Google now has a second lock on this. Adding a user, removing one or changing a role needs a second admin to approve it. The request lives for 20 days, and Google doesn't send an email about it, so tell your other admin to look under Admin, then Access and security.

## The setup I'd go with

Nothing here needs code. For one ad platform, I'd do it in this order.

1. **Look at who's in there now.** Remove the agency from 2024 before you add anyone new.
2. **Turn on two-step sign-in** for everybody with a real role. Meta even demands it before you can give a partner access.
3. **Choose the login** the agent will come in through, and set its role to the lowest one that does the job.
4. **Choose one ad account.** If the sign-in window offers you a list of nine, tick one.
5. **Start with reading.** Use the tool's read-only switch as well, if it has one. Two locks are better than one.
6. **Ask what it can see,** using the prompt below.
7. **After two calm weeks, open one more door.** Editing, not Admin. And set a spending limit before you do. I'd keep that part separate, since access decides who gets in and a limit decides how much it can cost.

::: prompt Show me your badge
You're connected to my ad account through [tool]. Before we do any work, tell me:

1. Which businesses and ad accounts can you open? List every one, also the ones I didn't mention.
2. Whose login are you using, if you can see it?
3. Sort what you can do into three groups: only reading, changing something, and spending money.
4. Is there anything on that list that you wouldn't need for [weekly reports / writing ads / building campaigns]?

Don't change anything. If you can't see one of these, say so.
:::

Question one is where the surprises are. An old client, a test account, the shop you closed in spring.

::: chat Sample chat with made-up numbers
You: Which ad accounts can you open?
Claude: Three. “Bramble Bikes”, “Bramble Bikes Rentals” and “Tomas Personal”, which last spent money 14 months ago.
You: You only need the first one.
Claude: I’ll stay out of the others, but that’s only a promise. If you reconnect and select just “Bramble Bikes”, I won’t be able to open them at all.
:::

## 12 AI ad tools and how they handle access

I went through the docs and settings pages of these and looked for boring things. Can it be read-only? Can you leave accounts out? Can one person have less than another? All of this comes from reading, so check the switches yourself once you're inside.

::: names
:::

::: tool adkit
best: Giving each AI agent its own permission level
how: I'd keep one agent on "Read-only" for reports and give a second one "Draft only" for new ads.
AdKit treats an agent a bit like an employee, and I think that's the right idea.
An agent can be shut out, only read, only write drafts, or also publish them. Each one gets its own setting, so Claude on your laptop and a script on a server don't need the same rights.
People have roles too (owner, admin, write and read only), and an agent never gets past the role of the person it belongs to. Remove that person, and it stops right away.
Two defaults are worth changing. In a fresh project the agent may already publish, and new teammates are invited to all projects.
+ A level for every agent, not one for everything
+ An agent can't outrank its person
- Starts more open than I'd like
- Someone has to be the admin who keeps it tidy
overall: Overall, this is the clearest permission setup on the list, once you've turned two defaults down.
:::

::: tool googlemcp
best: Keeping Google Ads data between you and Google
how: I'd use it with a Read-only Google login, so there's a lock on both ends.
With Google's own server, there's no extra company in the middle. It runs on your machine, and it uses your Google sign-in.
It can only make a few small changes to begin with, like labels, assets and negative keywords, and there's a setting that takes those away as well. Google is open about the fact that this setting is there for accidents and not for security. The user role is the real lock.
You'll need a Cloud project and Python, so this is one for whoever fixes your printer.
+ No outside company holding a token
+ Can't get near budgets or campaigns
- Needs somebody technical
- You look after the keys on that computer
overall: Overall, the smallest circle of trust you can get for Google Ads, if you have the skills to set it up.
:::

::: tool pipeboard
best: Read-only access that you can hand to someone else
how: I'd add its address with `?read_only=true` for the first few weeks.
Pipeboard has a trick I really like. Add a few characters to the end of its address, and everything that could change your account is hidden and refused.
From the Pro plan you can make read-only tokens, and choose which actions a token is allowed to use. Tying a token to certain ad accounts is on the Agency plan, for $199 a month.
It also says your Meta or Google login details aren't passed on to the AI app. The app only ever talks to Pipeboard.
+ Read-only is one short piece of text
+ Tokens you can limit action by action
- Limits per account are on the Agency plan
- You have to choose the safe version yourself
overall: Overall, very good locks, but nobody turns them for you.
:::

::: tool metamcp
best: Rules that Meta itself enforces
how: I'd check Business Suite for agent rules first, and use an Analyst login if they aren't there yet.
With most tools here, the brakes belong to the tool. With Meta's own server, they can sit on Meta's side.
In the Business Suite settings you can forbid agents to create campaigns, change audiences or ads, or switch things on and off. You do it for each ad account. Meta is still handing this out in portions though, so you may not find it.
Claude connects with a normal sign-in. ChatGPT is more work, since Meta's guide there asks for an app ID.
+ A "no" from Meta can't be talked around
+ Separate rules for each ad account
- The rules aren't there for everybody yet
- Meta ads only
overall: Overall, the strongest kind of limit there is, as soon as your account gets it.
:::

::: tool groas
best: Starting read-only without having to remember it
how: I'd leave the box for changes empty at sign-in and come back to it in a month.
groas asks at the right moment. When you connect, there's a box for allowing changes, and if you don't tick it, the connection just reads.
Changing your mind means removing the connection and adding it again. That's a bit clumsy, and I sort of enjoy it. Nobody does that by accident.
The tokens expire after an hour and renew while you're connected. There's an autopilot too, and it's off until you switch it on for a campaign.
+ The careful choice is the default
+ Short-lived tokens
- You reconnect to change the setting
- A card is needed, even if you pay as you go
overall: Overall, a good pick for people who know they'll forget to check the settings.
:::

::: tool mango
best: One owner who wants to choose the accounts and be done
how: I'd connect a single ad account and tell it in the first message that we're only looking.
You add Punchy Mango to Claude, ChatGPT or Cursor (now Grok Build), and when you connect an ad platform, you get a page where you choose which ad accounts it may use. The free plan has room for one, so there isn't much to get wrong.
It doesn't have a read-only switch like Pipeboard. What it does is ask before every change, and stop at a daily limit that only you can raise, on the website and not in the chat. If you want it to be unable to change things, sign in with a viewer role.
The weak spot is teams. There are no logins for teammates, so three people can't have three levels.
+ You choose the accounts at the start
+ The AI can't raise its own limit
- No separate logins or roles for a team
- Reading only depends on your role at the platform
overall: Overall, simple and tidy for one person, and the wrong shape for a department.
:::

::: tool synter
best: Teams that need different rights for different people
how: I'd make the founder the approver for Google and the social person the approver for Meta.
Synter has proper roles: admin, editor and viewer. And you can say who approves what on which ad platform, so the person who knows LinkedIn doesn't have to sign off on Bing.
It keeps an audit log for two years. If someone asks in March who gave the okay for that thing in January, there's an answer.
You can also begin with the free open-source version. It reads, checks and drafts, and it can't launch, which makes it a pretty safe first date.
+ Approvers for each platform
+ A free version that can't go live
- Roles only pay off with a real team
- More setup than a small shop needs
overall: Overall, this is what I'd look at once "who's allowed to do that?" has more than one answer.
:::

::: tool windsor
best: Reports, with changes switched off
how: I'd connect the ad accounts and the store, and never open the setting for changes.
Windsor.ai mostly carries numbers from A to B. Changing things in your ads is possible, but it's a separate switch in the settings, so asking questions doesn't open that door.
If your agent only needs to answer "how did we do last week?", that's really all the access it should have.
The free plan ends up as one source and one account. Tight, but for a trial of the idea it does the job.
+ Changing things is a separate decision
+ Good when you want ads and shop numbers together
- Connects a lot of data, so choose what you add
- Not much help with building ads
overall: Overall, the best fit when an agent should know things and not do things.
:::

::: tool tiktokmcp
best: TikTok access with an end date
how: I'd sign in as an Analyst and let the 30 days remind me to look at it again.
TikTok's official server works with your TikTok for Business login, so your role there decides what's possible.
The sign-in lasts 30 days, and then you do it again. Annoying? Yes. But it also means a forgotten connection dies by itself, and I wish more platforms did that.
Once you're in with a bigger role, it's a huge set of tools with nothing in TikTok's text about a draft-only mode. So take the role seriously here.
+ Old connections switch themselves off
+ Nobody between you and TikTok
- Signing in again every month
- I found no read-only setting of its own
overall: Overall, great as long as your TikTok role does the limiting.
:::

::: tool markifact
best: Making one ad account look-only and leaving the rest open
how: I'd set the big client's account to read-only and let it work on the small test account.
Say you look after a bakery that spends $900 a month and a hotel that spends $40,000. You might be happy to let an agent try things for the bakery. The hotel, not so much.
In Markifact you can make a whole connection read-only, or do it for a single ad account. That's just what this situation needs.
When it does want to change something, its own agent asks first, and you can answer in Slack or WhatsApp.
+ Read-only for a single account
+ Approvals where you already chat
- In Claude or ChatGPT, that app's settings do the asking
- No free plan, only trial credits
overall: Overall, my pick for people with several accounts and different levels of nerves about each.
:::

::: tool gomarble
best: A plan that can't change anything
how: I'd take Copilot, connect the accounts and let the whole team ask questions.
Most tools have a read-only mode. GoMarble has a read-only *plan*. Copilot costs $139 a month and can look at five ad accounts, and changes only begin with Operator at $399.
If your boss or your client is scared of AI in the ad account, "we didn't buy the part that can do that" is a wonderful sentence.
On Scale you can also decide who's allowed to act on which account.
+ Nothing to switch off on Copilot
+ Control over who acts, on the higher plan
- Expensive for reading
- A big step up when you do want changes
overall: Overall, it's a costly way to be calm, but for some companies calm is worth it.
:::

::: tool jumon
best: Letting the role you already have do the work
how: I'd invite the intern as an Analyst on the platform and connect Jumon with that login.
Jumon follows the rights you have on the ad platform. If you can only view there, that's all it can do too.
That's not special, strictly speaking. What I like is that it's explained in plain words, so you know what you'll get before you connect.
Changes ask for a yes, and they end up in a change log. The free plan has one account on each of six platforms, and 15 changes a week once the first week is over.
+ Clear about following your role
+ A log of what was changed
- Few changes on the free plan
- The next step up is $79 a month
overall: Overall, an easy way to try all this with a small role and no bill.
:::

## Locking up again

You'll stop using at least one of these tools. Everybody does. Deleting the app from your chat isn't enough, because the platform might still list it.

So do both ends:

- **In the AI app,** remove the connector or plugin.
- **At Google,** open your Google Account and look for the apps with access. Remove it there.
- **At Meta,** check the business integrations of the profile that signed in, and the partners in your portfolio.
- **In the tool,** disconnect the ad account before you cancel the plan.

I'd put this in the calendar every three months. Open the user list, read the names out loud, and remove everything that makes you say "who's that?". It takes ten minutes, and I promise you'll find one.

## So how much access is enough?

Enough to do this week's job. That's the entire rule.

Go with **GoMarble Copilot** or **Windsor.ai** if you only want answers. Go with **AdKit** or **Synter** if there are several people or agents and they shouldn't all have the same rights. If you're one person with one account, **Punchy Mango** or **Jumon** is less to think about. And if you don't want anyone in the middle, use what **Google**, **Meta** and **TikTok** made themselves.

If you're still choosing, I wrote about [picking an ads MCP server](/blog/how-to-choose-an-ads-mcp-server) with a few more things to compare.

My guess is that before long, the platforms will have a proper "this is an agent" role, next to Admin and Analyst. Meta is already moving that way. Until then you have to build it yourself out of a small role and one ad account, and honestly, that works pretty well.

Now go and see who else is on that user list.
