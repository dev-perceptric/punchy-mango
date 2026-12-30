---
title: How to remove an AI app's access to your ads
keyword: remove ai app access to ad account
kind: How to
live: 2027-02-17T05:18:00Z
desc: How to remove an AI app's access to your ad account for good. Steps for Google, Meta, ChatGPT and Claude, a check at the end, and how 13 tools handle it.
---
You cancelled the subscription. You deleted the app from ChatGPT. You even unsubscribed from the emails, which took three tries.

And the tool can probably still get into your ad account.

That's not a scandal, it's just how these things are wired. When you connected it, you did up to four separate things: you added it to an AI app, you made an account with the tool, you gave that tool permission at Google or Meta, and you started paying. Those are four different locks, at four different companies, and turning one doesn't turn the others. Nobody calls Google to say that you've cancelled.

So let's do all four. It takes about 15 minutes for one tool. I'll go through it in the right order (there's one, and it matters), with the menu names as they are on the help pages now, and a little check at the end so you know that it worked. Then you'll find 13 tools, and what each one says about leaving.

One thing first, in case you're here with a fast heartbeat: **if you think somebody's in your account right now, skip to lock 3.** That's the one that counts. Do the rest later.

## The example: three tools, one bike shop

Cobalt Cycles is a bike shop, invented for this post. Last year Nia, who runs it, tried three AI tools for her Google and Facebook ads. She liked one of them.

The other two are still connected. One was a trial in March. The other was set up by a freelancer named Theo, with *his* Facebook login, and Theo lives in Portugal now.

Remember Theo. He'll be a problem in a minute.

## Before you lock anything

Leaving is easy. Leaving without breaking something needs ten minutes of looking around.

- **Your ads keep running.** Campaigns live at Google and Meta. If a tool made one, it's still yours and it'll keep on spending after the tool's gone. If you want it to stop, pause it in the ad account.
- **The tool's rules stop working.** If it paused ads at a certain cost, or stopped the budget at the end of the month, nobody's doing that now. Write down what it did for you.
- **Its reports stop.** Someone may be waiting for that Monday email.
- **The history might go.** Some tools keep a log of who changed what. If you need it, export it before you leave.

An AI can help with the list, as long as it's still connected:

::: prompt Moving-out list
I'm going to disconnect [tool name] from my ad accounts. Look, and don't change anything.

1. Which of my campaigns, ad sets or ads that are running now were made or changed with this tool? If you can't tell, say so.
2. Which of its rules, schedules, budget limits or reports are active? For each: what does it do, and what happens when it stops?
3. Which ad accounts and platforms are connected to it, and with which login if you can see that?
4. What should I download first?

Finish with a checklist in the right order. Mark everything that I need to look up myself.
:::

For Nia it turns up a rule that lowers the budget on Mondays, because the shop's closed. She sets that up again in Google Ads. Without the list she'd have noticed in about six weeks.

## Lock 1: The AI app

This stops ChatGPT or Claude from using the tool. It's the easiest one, and the one people think is the only one.

**In ChatGPT:**

1. Open **Settings**, then **Plugins**.
2. Choose the plugin.
3. Find the connected account, open the menu with the three dots or **Connection**, and click **Disconnect**.
4. Uninstall the plugin if you don't want it in there at all.

OpenAI's help page is clear about two things. Changing what a plugin is *allowed* to do isn't the same as removing it. And your old chats stay, with everything that was said about your ads in them. If that bothers you, delete the chats too.

Also look under **Scheduled** for a task that uses the plugin. It'd only run into a wall each week, but still.

**In Claude:**

1. Go to **claude.ai/customize/connectors**.
2. Open the tool and choose **Disconnect**.
3. If you added it by its link, use the three-dot menu and **Remove**.

On a company plan, an owner may have added it for everybody. Then it's in the organization's settings, and you need that person.

Claude says that it doesn't delete your account at the other service. Which brings us to the next lock.

## Lock 2: The tool itself

Log in to the tool one last time. In most of them there's a page called Connections, Integrations or Data sources.

1. **Disconnect every ad account** you find there. Also the one from the client you had for two weeks.
2. **Delete any API keys** you've made. A key works without your login, so it's easy to forget and nice to find.
3. **Remove your teammates,** or at least know who they are.
4. **Then delete the account,** if you're sure. Look for how long they keep your data.

Do numbers 1 to 3 *before* you cancel the plan, while you're sure that you can still get in. For number 4 it can be the other way round. Markifact, for example, wants the subscription cancelled before you can delete the account.

## Lock 3: The ad platform

Here's the real one. When you clicked "Allow", Google or Meta gave the tool a key. If you take it back here, it's over, and it doesn't matter what the tool thinks about that.

**At Google:**

1. Go to **myaccount.google.com/connections**, signed in with the Google account you used for the tool.
2. Click the app and then **See details**.
3. Under access to your Google Account, choose **Remove access** and confirm.

There may also be an option to stop using "Sign in with Google" for the same app. That's a different thing. It's about how you log in to the tool, and not about your ads.

**In Google Ads itself,** look for people and managers, too. Some companies don't use the Allow button. They get invited.

1. Open **Admin**, then **Access and security**.
2. On the **Users** page, look for email addresses that you don't know, and remove their access.
3. On the **Managers** page, look for manager accounts that you don't work with anymore. Remove access there as well.

**At Meta:**

1. On Facebook, click your profile picture, then **Settings & privacy**, then **Settings**.
2. Open **Business integrations**.
3. Under **Active**, find the tool and click **Remove**.

There's something in Meta's help that surprised me. After 90 days without use, an app loses access to your personal info. But that doesn't take away its access to *business* things like ad accounts. So waiting won't do it. You have to click.

And here's Theo. This page only shows what **you** connected, with **your** profile. If Theo clicked Allow, it's on Theo's page. You've got two options:

- Ask Theo to remove it. (Theo's nice. He'll do it in a day or eight.)
- Take Theo's own access to the ad account away. The tool came in with his rights, so it can't get further than he can.

I'd do the second and send him a friendly message about the first.

Some tools were added as a **partner** and not through somebody's profile. Look in the settings of Meta Business Suite, under **Partners**. You'll need full control of the business portfolio to remove one.

**Other platforms, in one line each:**

- **LinkedIn:** Settings & Privacy, then Data privacy, then Other applications, then Permitted Services.
- **Microsoft:** the apps with access to your account are listed at account.live.com/consent/Manage, for personal Microsoft accounts.

## Lock 4: The money

Cancelling isn't disconnecting, and disconnecting isn't cancelling. Do both.

- **Cancel the plan** inside the tool, and take a screenshot of the page that says so.
- **Look at your card** next month.
- **Check how you signed up.** If you paid through an app store or another marketplace, you have to cancel it there.
- **Ask for your data to be deleted,** if you want that. An app can keep what it already has after you disconnect. Google and Meta both say this, and that you have to ask the company itself.

::: prompt Please delete my data
Write a short, friendly email to [tool name] from [my name, my business].

I've cancelled and disconnected my ad accounts. Ask them to:
1. Delete my account and my stored ad data, including saved login keys for [Google Ads, Meta].
2. Tell me what they have to keep, why, and for how long.
3. Confirm in writing when it's done.

Mention the email address I signed up with: [address]. Under 100 words. No legal threats, they haven't done anything wrong.
:::

## Did it work?

This takes two minutes, and I'd always do it.

1. **Ask your AI app** for yesterday's ad spend. It should say that it can't see the account.
2. **Open the tool** if you still have a login. The ad account should be gone or show an error.
3. **Open the change history in Google Ads** in a week. Look for changes that you or your team didn't make. On Meta, look at the activity history of the account.
4. **Reload the pages from lock 3** and see that the name isn't there.

::: chat Sample chat with made-up numbers
You: What did we spend on Google Ads yesterday?
ChatGPT: I don’t have a connection to your Google Ads account, so I can’t look that up.
You: Great, that’s what I wanted to hear.
ChatGPT: Happy to disappoint! That only tells you about me, though. The tool itself could still have access. Did you remove it in your Google Account as well?
You: Yes. And on Facebook. And I’ve written to Theo.
ChatGPT: Then put a note in your calendar for next week to look at the change history. If nothing unknown shows up there, you’re done.
:::

## How 13 tools handle goodbyes

I read their help and privacy pages with one question in mind: what happens when somebody leaves? This isn't a ranking. A tool can be great and still have a confusing exit, and I haven't walked through these exits myself.

::: names
:::

## The platforms and the AI app

::: tool googleads
best: Taking back the key, and finding people you forgot
how: The connections page first, then Users, then Managers
You need two places: your Google Account for apps, and Access and security for people and manager accounts. It's a bit annoying that they aren't connected.
The upside is that Google has the last word. If it's gone here, it's gone.
+ Works even if the tool doesn't exist anymore
+ A change history to check afterwards
- Two different places to look
- You have to be signed in with the right Google account
overall: Overall, the most important five minutes of the whole post.
:::

::: tool metaads
best: Finding out how many apps you've said yes to since 2016
how: Business integrations, from top to bottom, reading each name
You'll find old quizzes in there, probably. For ads, it's the Business integrations page of the person who connected the tool, and the Partners list of the company.
+ One click removes it
+ You can look at what it was allowed to do
- Each person only sees their own
- Being quiet for 90 days doesn't end access to business things
overall: Overall, do it together with everyone who ever had access.
:::

::: tool claude
best: A clean list of everything that's connected
how: Going through the connectors page twice a year
Claude has one page with all your connectors. You disconnect there, or set single tools to "Blocked" if you'd only like to take away a part.
That second thing is good for a tool that you want to keep, but only for reading.
+ Easy to find
+ You can block one action and keep the rest
- Doesn't delete anything at the other company
- Connectors from your organization need an owner
overall: Overall, lock 1 at its best, and still only lock 1.
:::

## Tools that work from a chat

::: tool adspirer
best: A clear warning about the most common mistake
how: Connections page, then the ad platforms, then Claude
Adspirer's docs say it directly: disconnecting your AI app doesn't disconnect your ad accounts. I wish that everyone wrote that sentence. You do the second part on its Connections page, and it recommends removing it at the platform, too.
They say that your data's deleted within 90 days.
+ Explains the difference
+ Says how long it takes
- 90 days is on the long side
- API keys are on another page
overall: Overall, a good example of telling people the truth.
:::

::: tool notfair
best: Knowing which button does what
how: Disconnecting the ad platform in NotFair, not only in ChatGPT
NotFair makes the same point. If you disconnect in ChatGPT or Claude, you only stop that one app. For the ad account you go to NotFair itself. And it has its own page about deleting data.
+ A page only for data deletion
+ Clear wording
- Two steps where most people expect one
- If you leave, its notes on what your changes did aren't with you anymore
overall: Overall, easy to leave, if you know where.
:::

::: tool mango
best: Leaving in two clicks on two pages
how: Ad accounts on the ads page, AI apps on the account page
With Punchy Mango you disconnect ad accounts on its ads page and AI apps on its account page. If you ask for your account to be deleted, that happens within 30 days, and it doesn't keep copies of your campaigns or results.
Two things that are easy to trip over. In Google's or Meta's list of apps you may see another name, the connection company that's named on its privacy page. So don't be confused if there's no "Punchy Mango". And on the free plan, your ad accounts get disconnected after 14 quiet days. That's nice for safety, and surprising if you only went on vacation.
+ Little to clean up
+ Ads keep running after you've left
- Another name in the list at Google or Meta
- Its daily limit stops protecting you as soon as you go
overall: Overall, a simple exit, with one confusing sign on the door.
:::

::: tool pipeboard
best: Leaving from the platform's side
how: Removing it at Google and Meta, then deleting the account
Pipeboard says that its saved keys are deleted when you take away the access at Facebook or Google, or when you delete your account. The delete button is in the settings, in an area called Danger zone.
+ Taking the key back at the platform is enough to clear it
+ You can delete your account by yourself
- "Danger zone" sounds scarier than it is
- Google and Meta are separate connections, so check both
overall: Overall, straightforward.
:::

::: tool adkit
best: People who want to know the right order
how: Unassign the ad accounts, then remove the login
In AdKit you first take the ad accounts out of your projects, and then remove the login on the Integrations page. If it doesn't let you remove something, that's probably why. AI apps and keys have their own page, Devices & Keys.
An app that isn't used for 90 days loses its access by itself.
+ Unused AI apps get locked out
+ Keys and devices in one list
- Two steps in a fixed order
- Trial goes over into a paid plan, so cancel in time
overall: Overall, tidy, with a small puzzle at the start.
:::

::: tool hypd
best: Businesses that need dates for their paperwork
how: Disconnecting, then writing the date of deletion into my files
HYPD says that access stops right away when you disconnect, and that saved data's deleted within 30 days, or 10 days for LinkedIn. The log of changes is kept separately, which you'd want if someone asks questions later.
+ Exact numbers of days
+ Access ends at once
- The log stays longer than the rest
- You have to know that LinkedIn has its own rule
overall: Overall, the one that a data protection person would like.
:::

## Data tools and connectors

::: tool windsor
best: Remembering that unticking isn't removing
how: Accounts off in Windsor.ai, then straight to Google and Facebook
In Windsor.ai you switch off the accounts of a source. The sign-in itself can stay there, though, so do lock 3 as well.
This is a good reason not to stop after lock 2, with any tool.
+ Easy to switch off a single account
+ You could keep one source and drop the other
- The sign-in isn't gone after that
- You need the platform's page to finish
overall: Overall, fine, as long as you don't stop halfway.
:::

::: tool supermetrics
best: Changing your mind
how: Disconnecting one source and waiting to see who complains
At Supermetrics you disconnect a data source in the Hub. The reports with that source stop. For 30 days you can bring it back, and after that it's deleted.
In a company that's really handy. You'll find out who was using that report on the first Monday.
+ 30 days to undo it
+ One place for all sources
- "Disconnected" isn't "deleted" for the first month
- Will break sheets that you've forgotten
overall: Overall, a gentle way out.
:::

::: tool coupler
best: Finding connections that a colleague made
how: Asking the owner of the workspace to look with me
In Coupler.io, you remove a connection from its three-dot menu under Sources or Destinations. It can't be brought back. If it's private, only the person who made it or the owner of the organization can remove it.
So this is Theo again. Before a colleague leaves, have them clean up.
+ Removing is final
+ The owner can step in
- No way back if you clicked the wrong one
- Data in your spreadsheets stays there
overall: Overall, good, if you know who's the owner.
:::

::: tool zapier
best: Cleaning out a drawer full of old connections
how: App Connections, sorted, and everything unused goes at once
Zapier probably has the longest list, since you've connected it to everything at some point. You delete connections on the App Connections page, up to 100 at a time. Zaps that used one stop working until you give them a new one.
So look at which Zaps use it first. A lead form that quietly stops sending leads is worse than an old connection.
+ Many at once
+ All apps on one page
- Can break something important
- Needs a careful look first
overall: Overall, the best place for spring cleaning, slowly.
:::

## The short version

- **You're worried right now:** lock 3. Google's connections page, Meta's business integrations. Then change your passwords.
- **You're just switching tools:** connect the new one, wait a week, and then remove the old one with all four locks.
- **A colleague or freelancer left:** remove *their* access to the ad account first, and then look for the tools they connected.
- **You're keeping the tool, but want less risk:** give it less. I wrote about that in [safe access for AI agents](/blog/how-to-give-an-ai-agent-safe-access-to-your-ad-account).

I hope we'll get one page for all of this at some point, with every app, every login and one big "off" button. It'd be a boring product. I'd use it twice a year and love it.

Until then, it's four locks and a message to Theo. How many did you find? Nia found five, and she'd only remembered three.
