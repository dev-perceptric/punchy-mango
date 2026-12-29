---
title: How to connect Microsoft Ads to ChatGPT or Claude
keyword: connect microsoft ads to chatgpt
kind: How to
live: 2027-01-03T14:12:00Z
desc: Two ways to connect Microsoft Ads to ChatGPT or Claude, what Microsoft's free read-only server can do, the Google Import trap to check, and 13 tools for the job.
---
Be honest, when did you last open your Microsoft Ads account?

If it's one of those accounts, you imported your Google campaigns a while ago, saw a few cheap conversions, felt clever, and haven't been back since. It's still running, though. It's still spending. And the import might still be copying things over from Google every week without telling you.

That makes it a perfect job for ChatGPT or Claude. It's an account that deserves ten minutes a month, and nobody wants to log in for those ten minutes.

Below I'll cover which login to use, Microsoft's own free server and its one annoying step, the shortcut that skips it, and the questions that only make sense on Microsoft. The import gets its own section, because it can quietly undo whatever you change. Then it's on to 13 tools.

(It's called Microsoft Advertising these days. Everyone still says Bing Ads, and I'm not going to correct anybody.)

## Sort out your login

This trips people up more than the AI part does.

**Which account do you sign in with?** Microsoft Ads works with a work or school account and with a personal one, like an old Outlook address. Some people signed up through Google instead, and then not every tool can sign them in. Opus Growth is one that says it can.

**What's your role?** There are four worth knowing:

- **Super Admin** can do everything.
- **Standard** can run campaigns, but can't touch payment methods.
- **Advertiser Campaign Manager** can edit campaigns in the accounts it was given.
- **Viewer** can only look.

If you just want answers, make a user with the Viewer role and connect that one. I love this setup for a neglected account. You can let the AI poke around as much as it likes, and it can't break a thing.

**Customer or account?** Microsoft has both. The customer is the company on top and the accounts sit below, and each has its own ID number. When a tool asks for a customer ID and an account ID, it isn't asking you the same thing twice. You'll find both in the web address when you have the account open.

## Way one: Microsoft's own server

Microsoft opened a pilot of its MCP server in June 2026. (MCP is the thing that lets an AI app use other services.) It's free, and it only reads. The docs say that the tools never change account data, so there's no way for a chat to spend your budget by accident.

I think it covers the right things, too. It sees campaigns, ads and keywords, but also disapproval reasons, your conversion goals, your UET tag, performance trends, and the last 180 days of changes, including who made them.

The annoying step is that ChatGPT and Claude need an "app registration" with Microsoft. You make it yourself:

1. **Install the Azure CLI** and run `az login`. It works without an Azure subscription if you add `--allow-no-subscription`.
2. **Create the app** with `az ad app create --display-name "Ads MCP App" --sign-in-audience AzureADandPersonalMicrosoftAccount`. Keep the app ID that it gives you.
3. **Add the callback address** of your AI app to it. ChatGPT makes one for you to copy, and Microsoft's setup guide has a short command for adding it.
4. **Add the server** at `https://partner.api.bingads.microsoft.com/ext/mcp/vnext`. In Claude you add a custom connector, choose to use your own OAuth client and paste the app ID. In ChatGPT it goes in as a custom server.
5. **Sign in** with the Microsoft account that has your ads.

It's a handful of commands, and a person who's comfortable in a terminal will be done before their tea is cold. If you've never opened a terminal, this isn't the day to start.

There's a funny little loophole. In VS Code with GitHub Copilot, Microsoft already did the registration for you. So if your developer uses that, they can connect it right now.

About ChatGPT plans: Microsoft's guide lists Plus, Pro, Business, Enterprise and Edu. OpenAI's own help page says custom servers are for Business, Enterprise and Edu. When those two disagree, I'd believe the screen in front of you. If you see the button, you're in.

## Way two: a tool that did the registration for you

Every other tool on this page has its own approved access, so you skip steps one to three. You make an account, press connect, sign in with Microsoft, and choose your ad accounts. That's it.

You also get something Microsoft's server doesn't have yet, which is changing things. Pausing a keyword, adding a negative, building a campaign. If you need that, this is the way to go.

The ChatGPT and Claude side is the same as for any other ad account. I wrote out every click in [how to connect Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt), so I won't make you read it twice.

## Look at your Google Import before anything else

This is the thing I'd check first on any Microsoft account, and most guides don't mention it.

If you imported your campaigns from Google, there's a good chance it's on a schedule. Every time it runs, it can overwrite your bids and budgets with the ones from Google. So you ask Claude to lower a bid on Monday, it does it, you're happy, and on Thursday the import puts the old one back. Then you blame Claude.

You have three options. You can turn the schedule off, you can keep it and tell it to leave bids and budgets alone, or you can accept that Google is the boss and only make changes there. Any of them is fine. Not knowing which one you have is the problem.

The change history helps with that. Ask who changed your budgets in the last few months. If it was the import, now you know.

## What to ask a Microsoft account

::: prompt The ten-minute checkup for a forgotten Microsoft Ads account
Don't make any changes.

1. List the accounts you can reach, with customer ID, account ID and currency.
2. Show spend, conversions and cost per conversion for each campaign over the last 30 days.
3. Go through the change history. What changed, when, and was it a person or an import?
4. List every disapproved ad with the reason.
5. Check that the UET tag is active and that each conversion goal recorded something this month.
6. Finish with the three things you'd look at first, and why.
:::

After that, there are a few questions that you can't really ask anywhere else:

- **"Which job functions and industries convert best?"** Microsoft owns LinkedIn, so you can target and bid by company, industry and job function on search ads. If you sell to businesses, that's gold.
- **"How do my results on Bing compare with the search partners?"** Partner sites can be wonderful or terrible, and the average hides it.
- **"Which campaigns were copied from Google, and which of those cost more per conversion here?"** Needs a tool that reads both.
- **"Which search terms do I have here that never show up on Google?"** You could find people you've been missing.

If a change you made doesn't show up right away, give it time. Optmyzr's help page says it can take between 20 minutes and 6 hours before Microsoft's data catches up. And if a keyword isn't in the answer at all, it might just have had no traffic.

## 13 tools that connect Microsoft Ads to ChatGPT or Claude

I read setup guides, permission pages and prices for these, and I've noted where they disagree with each other. I haven't tried each of them on a real Microsoft account, so take the first week slowly.

::: names
:::

## The ones that only look

There's nothing to undo when it can't change anything. These are great for a Viewer login too.

::: tool microsoftadsmcp
best: Free answers from the source, if you can handle a terminal
how: A monthly look at disapprovals and the change history
You've seen the setup, so let's talk about what you get for it. The change history goes back 180 days and shows names. For an account that three people and an import have been touching, that could solve a lot of mysteries.
Policy reviews are nice as well. It tells you why an ad was rejected and if you can appeal.
Because it's a pilot, don't build your whole week around it. Microsoft could rename things or change how you sign in.
+ Free and run by Microsoft
+ Can't change your account
+ Sees disapprovals, tags and goals
- You register an app first
- Won't fix what it finds
overall: Overall, it's better than I expected. If the registration step ever goes away, it'll be my first answer for everybody.
:::

::: tool trueclicks
best: Google people who check Microsoft now and then
how: The same audit question for both accounts
TrueClicks runs its own checks on your Microsoft account and gives the AI the finished results, next to your Google ones. The Microsoft part is for reading only.
It's free up to $50,000 a month in ad spend, and I don't think many Microsoft accounts get near that. The AI connection is part of every plan.
+ Comes with ready-made checks
+ Free for most accounts
+ Reads Google in the same chat
- Can't edit anything on Microsoft
- You set up TrueClicks first, then the AI
overall: Overall, this is my pick if you want to know what's wrong and you'll fix it yourself.
:::

::: tool coupler
best: Seeing Microsoft and Google as one search budget
how: Both accounts in one table, by month
Coupler.io has more than 40 Microsoft Ads report types, and it can stack Google's numbers under them. Then you ask your question once and get an answer for all of your search ads.
There's also a separate feature, Coupler.io Actions, that can pause things or move budget once you approve it. I'd leave that for later. The combined table is why you'd come here.
+ A huge choice of reports
+ Google and Microsoft in one table
+ Approval and limits if you use Actions
- Building the data flow takes a bit
- Free plan has one account, and you'd want two
overall: Overall, it's the best way to answer "is Microsoft worth it for us?"
:::

## The ones that read and fix

These can also change your campaigns.

::: tool pipeboard
best: Getting the Google Import under control
how: Listing my import jobs, then pausing the one I forgot
Pipeboard is the only one here I found that can work on the import itself. It can list your import jobs, pause them, and limit what they're allowed to overwrite. After everything I said above, you can guess how I feel about that.
It has its own Microsoft address, `https://microsoft-ads.mcp.pipeboard.co/`. It reads and writes, makes Search campaigns, and works with more than one Microsoft login.
+ Controls import jobs from the chat
+ Several logins in one place
+ Has a free plan
- Makes Search campaigns only
- Free stops at 30 runs a week
overall: Overall, start here if your account came from Google and nobody remembers the settings.
:::

::: tool paidsync
best: Doing nearly everything from the chat
how: A new campaign, shown to me first and created paused
PaidSync has 173 tools for Microsoft, and 82 of them can change something. That's an awful lot, and it covers Search and Performance Max.
You see a preview, and new campaigns are created paused. The free plan has 100 tasks a month, which should be plenty for an account you visit twice.
Tasks go faster than you'd think when you do real cleanup work, though. And the next step up is a big one.
+ Goes really deep on Microsoft
+ Paused campaigns and previews
+ 100 tasks a month for free
- From $0 straight to $99
- More tools than a small account needs
overall: Overall, it's the most complete choice, and free is enough to find out if you need complete.
:::

::: tool opusg
best: Accounts that sign in with Google
how: Search terms first, disapprovals second
Opus Growth is in ChatGPT's plugin list and in Claude's directory, so there's no address to paste. It lets you connect with a Microsoft account, or with Google if that's how you log in to your ads.
You can go through search terms, rejected ads and up to 90 days of changes, and it asks for your OK before it edits.
It's one ad account per platform on the normal plan. There's no free version after the trial week.
+ Microsoft or Google sign-in
+ Nothing to paste in either app
+ Shows the change before it's made
- $49 a month for one account per platform
- Change history is shorter than Microsoft's own
overall: Overall, it's a comfortable choice, and it might be the only easy one if you use Google to sign in.
:::

::: tool opteo
best: Search specialists with a pile of clients
how: Bulk edits, checking the before and after on each
Opteo has been doing Google Ads work for a long time, and it covers Microsoft too. Its connector comes with every plan and can make just about any change, with a before and after so you can see what's different.
It also looks at the live account before it changes something. That matters here, since an import could have moved things since you asked.
+ Before and after for each change
+ Up to 10 accounts on the smallest plan
+ Handles bulk uploads
- $129 a month is a lot for one Bing account
- Search only, so no social channels
overall: Overall, it's for people whose job is search ads. You know who you are.
:::

::: tool markifact
best: Cleaning up Search and Performance Max campaigns
how: Finding negatives, then approving them as one batch
Markifact works on Microsoft's Search and Performance Max campaigns. It can add negatives and exclusions, and read the change history. Nothing is written until you approve it.
You could also have it do the checkup every week by itself, since it runs workflows. That's a good fit for an account no one likes to open.
+ Approval on every write
+ Can run the same check every week
+ Works with Performance Max
- Credits make the bill harder to guess
- $79 a month is steep if Microsoft is small for you
overall: Overall, it makes sense once Microsoft is a real budget for you, and not leftovers.
:::

::: tool adkit
best: Making drafts and publishing them later
how: Drafts for a test campaign, published by hand
AdKit can prepare Microsoft campaigns as drafts, and you decide when they go live. It's calm and tidy, and I like that you can look at a draft for a day before anything happens.
One detail that could cost you time: for campaign work on Microsoft you need to turn on "Advanced Platform Access" in your project settings. If the AI says it can't build anything, that's probably it.
+ Drafts first, publishing second
+ Flat price without credits
+ Other platforms on the same plan
- One extra switch to find for Microsoft
- No free plan, only a 7-day trial
overall: Overall, a nice fit for one company that wants to try new campaigns here without surprises.
:::

::: tool synter
best: Bringing your customer list to Bing
how: Syncing my best customers, then a paused campaign for them
Synter can create paused campaigns on Microsoft, handle keywords and negatives, and sync audiences. That last one is less common in this list.
There's a free read-only version, and changes start at $20 a month. If you only have a small budget on Bing, that's one of the few prices that makes sense next to it.
+ Syncs audiences
+ $20 gets you editing
+ New campaigns wait for you
- A very wide tool, so there's some learning
- Only one seat on Solo
overall: Overall, it does a lot for the price. Just give yourself an evening to find your way around.
:::

::: tool mango
best: Checking Bing in the same chat as your other ads
how: "Anything rejected or broken on any of my platforms?"
Punchy Mango is for the person with four or five ad accounts who'd never open Microsoft on its own. You ask one question, and it looks at Microsoft together with Google, Meta, LinkedIn and the rest.
It finds rejected ads, broken links and tracking problems, and it asks before each change. A campaign it makes starts paused, and it can't set budgets past your daily limit.
It's not a search specialist, though. It doesn't change bid strategies, add negatives or show you search terms. You also can't invite a teammate.
+ One question for ten ad platforms
+ Spots broken links and tracking trouble
+ You say yes to every change
- Can't add negatives or change bid strategies
- Only one person can log in
overall: Overall, a good way to stop Bing from being forgotten. For deep keyword work, use Pipeboard or Opteo.
:::

## The ones that start with your reports

::: tool windsor
best: The simplest free connection
how: One Microsoft account and a few questions a week
Windsor.ai lets you connect one source for free, and that can be Microsoft Ads. It has a ChatGPT plugin, so you don't need one of the business plans.
It can also create a paused Search campaign, change bids and set daily budgets. But it has no action for locations on Microsoft. A new campaign without them can show everywhere, so add those in Microsoft Ads before you turn it on. (Points to their docs for saying so out loud.)
If your conversions look odd, ask it for "qualified conversions". Its docs say the old conversions field is on its way out.
+ Free for one account
+ Easy to add to ChatGPT
+ Can make small changes
- Can't set the locations of a campaign
- The free plan only goes back 30 days
overall: Overall, it's plenty for a small account that just needs someone to look at it.
:::

::: tool supermetrics
best: Bigger teams with strict rules about who can edit
how: Impression share for my brand, month by month
Supermetrics reads Microsoft Ads in detail, including impression share, and can put it next to your CRM. So you could follow a click from Bing to a signed contract.
Editing is off by default. Somebody has to switch it on for each account and can put a cap on budgets, and new campaigns start paused. If your boss needs to approve this kind of thing, those are the words they'll want to hear.
+ Editing is switched on per account
+ Budget cap
+ Connects ads with your CRM
- Starter has only two data sources
- Too much for a single small account
overall: Overall, it's the grown-up choice, and it's priced like one.
:::

## Where I'd start

- **For a quick look, for free:** **Windsor.ai**, or **TrueClicks** if you'd like it to do the thinking.
- **For an account you imported from Google:** **Pipeboard**, and check those import jobs today.
- **For real campaign work:** **PaidSync** on the free plan, then see how far you get.
- **For search agencies:** **Opteo**.
- **For one chat with all your platforms:** **Punchy Mango**, or **AdKit** if you like working with drafts.
- **For developers:** **Microsoft's own server**. It's free, and it can't hurt anything.

I hope Microsoft drops the app registration step and lets its own server make changes one day. It already sees everything, so it's a bit like having a mechanic who only points.

For now, run the checkup prompt once. If your forgotten account turns out to be your cheapest source of customers, treat it to a visit. And if you sell on Amazon too, I did the same kind of guide for [Amazon Ads](/blog/how-to-connect-amazon-ads-to-chatgpt-or-claude).
