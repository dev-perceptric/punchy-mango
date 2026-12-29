---
title: 13 best Meta Ads MCP servers, including Meta's own
keyword: best meta ads mcp server
kind: Best tools
live: 2027-01-05T01:35:00Z
desc: 13 Meta Ads MCP servers for Facebook and Instagram, from Meta's official one to free open source ones, and what to use if your account doesn't have access yet.
---
Meta's official MCP server has one weird problem. You might not be allowed to use it yet.

It's been in open beta since last April, and Meta is switching it on one ad account at a time. So your friend has it, you don't, and there's no button to ask for it. If you get an error with `is_ads_mcp_enabled: false` in it, that's what is going on. You didn't break anything.

I find that kind of funny, because it's one of the best servers any ad platform has made. It's just also the only one with a guest list.

So this post has two jobs. First, to tell you what Meta's server does if you're in. Second, to give you 12 other ways to run Facebook and Instagram ads from ChatGPT or Claude if you're not, or if you want something it doesn't do.

I went through Meta's help pages and developer docs, the product pages, and the GitHub projects. I haven't launched ads with all of these, so where I say "how I'd use it", I mean exactly that.

Ready? Let's go.

## What does a Meta Ads MCP server let you do?

It gives your AI app a set of buttons for your ad account. It can't see the buttons on the Ads Manager website, so the server gives it its own.

You say "which ads have people seen too often?" and it goes and gets the frequency for each one. You say "pause those three" and, if the server allows changes, it does.

Every one of them talks to Meta through the same official door, the Marketing API. What's different is how many buttons you get, and what happens when one gets pressed. (I did a full walkthrough for [ChatGPT](/blog/how-to-run-facebook-ads-from-chatgpt) and for [Claude](/blog/how-to-run-meta-ads-with-claude), if you'd rather start with one app.)

## My little checklist for Facebook and Instagram

- **Does it work on your account today?** Sounds silly, but see above.
- **Is anything new paused?** On Meta that's the difference between "let's have a look" and "why did we spend $90 last night?"
- **Can it copy what works?** Half the job is taking a good ad and trying it on a new audience. Not every server can duplicate things.
- **Advantage+ extras.** Meta likes to touch up your ads with its own AI, like adding music or changing the crop. I want to know whether a server leaves that on or off.
- **Who holds the key?** With the self-run ones, you make a Meta app and an access token, and you look after both.

And one thing that isn't a feature. Meta says that using its MCP server by itself is unlikely to get you banned. What gets accounts in trouble is breaking the ad rules, so read what the AI wrote before you publish it. "The AI wrote that" isn't a defense.

## 13 best Meta Ads MCP servers

Here they are, and yes, Meta's own is in there:

::: names
:::

::: tool pipeboard
best: Anyone who's still waiting for Meta's server, and big testers
how: Copying my best ad set into five new audiences in one go
Pipeboard works on any ad account you can already open, so there's no waiting. It has more than 130 tools for Meta, which is a lot, but two of them would sell it to me.
One is copying. You can duplicate a whole campaign, an ad set or an ad in one step. The other is bulk editing, so you can change the budget or status on up to 200 things together. Meta's list doesn't have either.
It also answers comments and Messenger chats. If you've ever had an ad go well and then spent the evening typing "yes, we ship to Canada", you'll see the appeal.
The good stuff isn't free though. Copying starts on Pro, and bulk editing on Premium for $99.
+ Works right away, no beta needed
+ Copies and edits in bulk
+ Can answer comments on your ads
- Bulk edits need the $99 plan
- You bring the strategy
overall: Overall, it's the strongest one here if you know your way around Ads Manager.
:::

::: tool metamcp
best: Accounts that already have access
how: Setting my own budget ceiling in Business Suite before saying a word to the AI
Meta's own server covers a huge part of Ads Manager. It makes campaigns, ad sets and ads, including carousels, partnership ads and catalog ads. It manages custom audiences, sets up A/B tests and lift studies, checks how healthy your tracking is, and reads the history of who changed what.
My favorite part isn't in the chat at all. In your Business Suite settings, you can block AI agents from creating campaigns, from touching budgets, or from setting a budget above an amount you choose. And since Meta itself enforces that, it doesn't matter how convincing the AI is. No means no.
Claude, ChatGPT and Perplexity connect without any developer stuff. For other apps, you need your own Meta app.
If the settings page doesn't show "Ads MCP server", you don't have it yet.
+ Hard rules that Meta enforces
+ A/B tests, lift studies and catalogs
+ No middleman between you and Meta
- Still rolling out, account by account
- No copying or bulk editing on its tool list
- Only Meta ads
overall: Overall, if you've got it, use it. And set the budget rule on the same day.
:::

::: tool superscale
best: Online stores that want the ads and the sales in one answer
how: Asking which ad to replace first this week
Superscale puts your Shopify sales and your Analytics visits next to your Meta numbers. So when you ask how a campaign did, you hear about orders and not just clicks.
It also looks at ads that used to do well and don't anymore, and tells you which one to replace first. Then it can help you make the new one, because it does ads too.
Say your best photo ad has been running since September and sales are slowly dropping. You'd get told, you'd get ideas for a new version, and you'd get a card with a Publish button. That's a pretty short trip.
There's a free plan with 3 credits a day, and a question about your numbers uses a tiny part of one.
+ Shopify sales next to ad results
+ Finds worn-out ads and helps make new ones
+ Follows competitors' ads for you
- Making lots of ads uses up credits
- Priced in euros
overall: Overall, my pick for small stores. It does the numbers and the pictures.
:::

::: tool opusg
best: People who want to preview everything
how: Checking how an ad looks in Reels before it's live, not after
You know when your headline gets covered by a button in Reels, and you only see it a week later? Opus Growth lets you preview an ad in every placement from the chat.
It keeps Meta's automatic touch-ups off unless you ask for them, which I'm all for. It can compare two campaigns in an A/B test, make instant forms, build audiences from your pixel and turn any ad you like into a copy.
If you're in housing, jobs, finance or politics, it has you declare the special category when you set up the campaign. That's an easy one to forget and a painful one to get wrong.
Leads from your forms still need to be downloaded in Ads Manager.
+ Previews for each placement
+ Leaves Meta's AI touch-ups off
+ Campaigns, ad sets and ads all start paused
- Can't fetch your Meta leads
- $49 a month after a week's trial
overall: Overall, great for careful people, and for anyone who has been burned by a bad crop.
:::

::: tool adkit
best: Making ten versions of one ad
how: Giving it one good product photo and approving the best three drafts
If you hand AdKit an image, it can make new variations and set them up as Facebook and Instagram ads. They all end up as drafts, so you can say no to the ugly ones.
You can also browse what your competitors are running, save the ones you like, and get a message when they start something new. I'd do that before making anything. It's the cheapest research there is.
For a team it's nice as well, since teammates are free and each ad account has its own access level. Do take a minute to look at that level. A new project lets the agent publish when you tell it to, unless you pick "Draft only".
+ Makes image variations for you
+ Alerts about competitors' new ads
+ Drafts you can open and look at
- "Draft only" isn't the starting setting
- No free plan
overall: Overall, a very good one for people who believe more ads means more chances. I'm one of them.
:::

::: tool mango
best: Shop owners who need the ad made as well
how: One picture, one short text, one paused campaign, and a yes when it looks right
With Punchy Mango, you can start with nothing but your website. It writes the text, makes the picture or the video with one of 29 AI models, tells you the price before it does, and builds the campaign on pause.
Then it keeps an eye on the unglamorous things. Which ads were rejected? Which link is dead? Is the tracking doing its job?
For example, you've got a candle shop and $20 a day. You don't want 130 tools, you want an ad for Mother's Day and somebody to tell you if it's not running. It's good at that.
It's not good at everything Meta offers. No A/B tests, no catalogs, no lookalikes from a customer list. If you sell 400 products, go with something that does catalog ads.
+ Makes pictures, video and text
+ A daily limit the AI can't change
+ Checks for rejected ads and dead links
- No catalog ads, A/B tests or customer lists
- Just 15 tasks a month on Free
- Making ads costs extra credit after the first dollar
overall: Overall, a friendly choice for a small business. Not one for a big store.
:::

::: tool windsor
best: Reports on Facebook and Instagram, side by side
how: A Monday question about cost per lead in Feed, Stories and Reels
Windsor.ai is the most boring one on this list, and that's praise. It gets the numbers, and the numbers are right there with the exact field names, so you can ask for something specific and get it.
A free plan covers one ad account, with the last 30 days. It also makes new campaigns and ads (paused) and shows you a preview before it raises a budget or turns something on. Pausing happens without a preview, but pausing the wrong thing is easier to fix than launching it.
In ChatGPT, there's a separate little plugin just for Facebook Ads. Good if you don't want the whole buffet.
+ Very precise reports
+ Free for one account
+ Sends the same numbers to sheets and dashboards
- No help with making the ads
- 30 days of history on Free
overall: Overall, pick this if you mostly want to know what happened.
:::

::: tool groas
best: Freelancers who don't want another subscription
how: Keeping it on read-only until a client says "go"
With groas you pay for credits when you need them. If a client disappears for two months, so does the bill.
For Meta, it reads the results, finds what's off and can build new campaigns. It'll even make image ads based on your own products, which it doesn't do for Google. It can only look around until you tick the box for changes.
Meta is its second language though. There are no catalogs and no A/B tests, and the one-step undo it has for Google isn't there.
+ Pay when you use it
+ Makes image ads from your products
+ Read-only by default
- No undo button on the Meta side
- No catalog ads or A/B tests
overall: Overall, handy when your clients come and go. For full-time Meta work, I'd go with one of the others.
:::

::: tool armavita
best: Developers who want a careful self-run server
how: Running it on my own computer with uploads turned off
ArmaVita is an open source server with 125 tools, and it's the most safety-minded free one I found.
It can show you the plan for a change before you apply it. Deleting something needs an extra "yes, I mean it". It never tries a failed change twice on its own (so no surprise double campaigns), and it can't grab files from your computer unless you point it to a folder.
It covers almost everything: ads, catalogs, lead forms, rules, A/B tests, comments, and even replies on Threads.
Now the small print. It's still marked as a release candidate, you compile it yourself, and you'll need your own Meta access token. If "compile" sounds like something you do with paperwork, this one's not for you.
+ Shows a plan before it changes something
+ Covers Facebook, Instagram and Threads
+ Very light and fast
- Not a finished version yet
- You build and install it yourself
- The license is strict if you want to put it in your own product
overall: Overall, this is the open source one I'd choose for an ad account I care about.
:::

::: tool mikusnuzmcp
best: Developers who want lots of tools with little setup
how: On a sandbox account, with "ask every time" switched on
This is the easy one to install of the self-run bunch. If you have Node on your computer, it's a few lines in a settings file plus your token, and you've got 134 tools.
You can duplicate things, make automatic rules, run experiments, search the Ad Library, get your leads and update thousands of catalog products.
But it does what it's told. Changes happen when they're called. Ad sets have a "just check it" option that asks Meta whether it would work, and most of the rest doesn't. So the only thing between a typo and your budget is your AI app's permission box. Please leave that on.
+ Quick to install
+ Leads, rules, catalogs and experiments
+ Free, with a relaxed license
- Few safety nets
- A small project, with around 100 stars on GitHub
overall: Overall, powerful and a bit wild. Great for testing, not where I'd start with a client's money.
:::

::: tool metaanalyzer
best: Understanding why Meta does the things it does
how: Pasting in a screenshot of a confusing week
This free GitHub project isn't only a connection. It teaches Claude how Meta's system works, using nine guides based on Meta's own documentation.
Why does that matter? Because AI apps love giving confident advice that's wrong. The classic one: Instagram Stories shows a higher cost per sale than Feed, so the AI says to switch Stories off. But Meta often puts money there because the next sale in Feed would've cost even more. Turn it off and your total gets worse. (They call that the breakdown effect.)
You can use it with exported files or screenshots, no connection needed. For live numbers you need a Meta app and a token that you renew every 60 days or so.
It's made for Claude Code, and it's for analysis. Don't expect it to launch ads.
+ Makes the advice smarter, not only the access
+ Works with a CSV or a screenshot
+ Nine clear guides you can read yourself
- Only for Claude Code
- Live data takes some setup, and the token expires
overall: Overall, read those nine guides even if you never install it.
:::

::: tool madgicx
best: Madgicx customers
how: Asking about match quality and tired ads, then pausing from the chat
Madgicx is a full Meta ads platform with its own dashboards, and the MCP server is one more way into it.
From the chat you can look at campaigns, ads, creatives, the change history and how well your events match real people. You can also pause, restart, rename, and change budgets or bids, and it says exactly what it's about to do before you confirm.
You can't make anything new with it. For that you go back to the app.
If you already pay for Madgicx, connect it this afternoon. If you don't, it'd be a strange reason to start.
+ Clear confirmation before each change
+ Shows event match quality
+ The full app is there when you need more
- Can't create campaigns or ads from the chat
- No free plan, only a trial
overall: Overall, a nice extra and not a reason to sign up.
:::

::: tool markifact
best: Catalog ads, plus everything around them
how: A weekly "which ads are getting old?" check that ends with a yes or no
Markifact makes image, video, carousel and catalog ads, works with lookalike audiences, and checks your pixel and your server events for missing pieces.
What I like is that it's connected to so much else. You could ask it to compare Meta's sales with what's in your spreadsheet, then pause the two worst ad sets, and it'll stop right there and ask you first.
Since it charges by credits, a daily "how are my ads?" adds up. Ask bigger questions, less often.
+ Catalog ads and lookalikes
+ Checks pixel and server events
+ Always asks before a change
- Trial credits only, no free plan
- $79 for one person
overall: Overall, good for stores with a catalog and a habit of living in spreadsheets.
:::

## Okay, so which one?

First, check whether you have Meta's. Open Business Suite, go to Settings, then Integrations. If "Ads MCP server" is there, connect **Meta's own**, set a budget rule, and use it for a week before you pay anybody.

If it isn't there, or you need more:

- **Pipeboard** to copy and bulk edit
- **Superscale** if you run a store
- **Opus Growth** if you like to preview and double-check
- **AdKit** if you make lots of versions, or work with a team
- **Punchy Mango** if you need the ad made as well and you're keeping it simple
- **Windsor.ai** if it's just about reports
- **ArmaVita** if you want free and you're technical

And whatever you use, add the ideas from **Meta Ads Analyzer** on top. The access is the easy part. Knowing not to switch off Stories is the hard part.

I think the waiting list goes away this year, and then every account will have Meta's server for whatever Meta decides to charge (right now it doesn't list a price). That's going to be rough for tools that only pass numbers along. The ones worth paying for will be the ones that make ads, bring in your real sales, or work with your other platforms too.

Go check your settings page first though. You might've been on the guest list this whole time.
