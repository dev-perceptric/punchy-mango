---
title: How to connect Google Ads to ChatGPT
keyword: connect google ads to chatgpt
kind: How to
live: 2026-12-30T02:45:00Z
desc: Three ways to connect Google Ads to ChatGPT, which ChatGPT plan you need, what to do when it won't connect, and 13 tools sorted by setup.
---
Connecting Google Ads to ChatGPT takes about two minutes. Unless you pick the wrong way to do it, and then it takes your whole afternoon.

What usually happens is this. You find a guide, it says "click Add custom MCP server", and that button isn't there. So you try another browser. Then you start wondering if it's you.

It's probably not you. There are three different ways to connect the two, and one of them depends on which ChatGPT plan you have. Most guides skip that part.

So this post is only about the connecting. I'll go over what you need, the three ways to do it, how to check that it worked, and what to do when it didn't. Then I'll go through 13 tools, sorted by how you install them.

If you're already connected and want to know what to ask, I have a separate guide on [how to run Google Ads from ChatGPT](/blog/how-to-run-google-ads-from-chatgpt).

Okay, let's do this.

## What you need first

Two things, and it's worth checking both before you sign up for anything.

**The right access in Google Ads.** Open Google Ads and check which access level your login has. If you have Standard or Admin, you can edit campaigns. If you have Read-only, you can look at everything and change nothing.

A connected tool works with the Google login you give it. So if you only want ChatGPT to answer questions, signing in with a read-only user is a simple way to keep it that way. If you want it to make changes, you'll need Standard or Admin.

**A ChatGPT plan that fits the way you connect.** If you install a plugin from ChatGPT's own directory, you're usually fine. Adspirer, for example, says its plugin works on every ChatGPT plan, even Free.

If you want to add a server by pasting its address, it gets messy. OpenAI's help page says it's for Business, Enterprise and Edu, on the web only. Superscale and groas say the same, and add that Pro can only read. TrueClicks says paid plans, including Plus. Pipeboard has the most practical answer: if your account shows the button, you can use it.

So go to chatgpt.com/plugins, click the plus, and look for "Add custom MCP server". If it's there, you have all three options. If it isn't, use the directory.

(MCP is just the standard that lets AI apps talk to other tools. You won't need to know more than that.)

## Option 1: Install a plugin from ChatGPT's directory

This is the easy one, and it's where I'd start. OpenAI used to call these apps, so don't worry if a guide says "app" and your screen says "plugin".

1. **Open ChatGPT in a browser** and click Plugins in the sidebar.
2. **Search for the tool** and open its page. Check the full name, because some companies have more than one listing.
3. **Click "Install plugin"** and sign in. Most let you make a free account right there.
4. **Connect Google Ads.** You sign in on Google's page and choose the account. The tool never sees your Google password.
5. **Finish every screen.** Some tools have a sign-in and then a second page with an Authorize button. If you close the tab after the first one, nothing gets connected.
6. **Start a new chat,** type @ and pick the plugin.

If you use ChatGPT at work, your admin decides which plugins you can install. If the button is missing, that's who to ask.

## Option 2: Paste the tool's address

Some tools aren't in the directory, so you add them yourself. It sounds technical and it really isn't.

1. **Go to chatgpt.com/plugins on a computer.** This isn't in the phone app.
2. **Click the plus, then "Add custom MCP server".**
3. **Give it a name and paste the server URL** from the tool's website. Copy the whole thing, including the `/mcp` at the end if there is one.
4. **Set authentication to OAuth.** That's the normal "sign in with your account" kind of login.
5. **Read the warning,** select "I understand and want to continue", and click "Create as a plugin".
6. **Install it.** This is the step people miss. Creating it and installing it are two different things.
7. **Sign in, connect Google Ads,** and start a new chat with @ and the name.

Take the warning seriously. ChatGPT shows it for every server you add by hand, and it's a good moment to check that you copied the address from the company's real website.

## Option 3: Run Google's own server

Google has a free, open-source server for Google Ads. If you're a developer, this might be all you need.

You'll need a Google Cloud project with the Google Ads API turned on, plus the right access level for real accounts. Then you run the server. On your own computer that means Python, and to use it with ChatGPT you'd put it online, for example on Google Cloud Run.

One bit of good news here. Google got rid of developer tokens in September 2026, so if an older guide tells you to apply for one, you can skip that part.

But if you've read this far and you're thinking "what's a Cloud project", go back to option 1. You're not missing much.

## Check that it worked

Don't ask it to do anything yet. Send this first:

::: prompt First message to send after connecting
Use only the [name of the tool] plugin for this. Don't search the web and don't change anything.

1. List every Google Ads account you can see, with its name and ID.
2. For [account name], tell me what I spent yesterday and in the last 7 days.
3. Tell me if you can make changes in this account or only read it.

If any of this fails, show me the exact error.
:::

Now open Google Ads and compare the spend. Use the same dates, and check the time zone if it's a little off.

The third question is my favorite. It's nice to know if ChatGPT can spend your money before you find out by accident.

## If it doesn't connect

Here's what goes wrong most, and what to try:

- **There's no "Add custom MCP server" button.** You're on your phone, your plan doesn't include it, or your admin turned it off. Use a plugin from the directory.
- **ChatGPT acts like the plugin isn't there.** Start a new chat, type @ and pick it. Pipeboard and AdKit both suggest this, and it's the easiest fix to try.
- **It gives you general advice.** It's answering from memory. Tell it to use the plugin, by name.
- **You signed in but it finds no accounts.** You probably used a different Google login than the one with your ads. It happens to everyone with three Gmail accounts.
- **It worked last month and now it doesn't.** Sign-ins expire. AdKit's docs say theirs runs out after 90 days without use. Remove the plugin, add it back and sign in again.
- **Tools fail halfway.** Check that you don't have the same tool installed twice. Two copies confuse ChatGPT.

If none of that helps, uninstall it, start over and don't rush the sign-in screens. It fixes more than you'd think.

## How to disconnect it

You should know how to do this before you need it.

Uninstall the plugin in ChatGPT, and then remove your ad account inside the tool. After that, open your Google Account, go to the page with your linked apps, find the tool and remove its access. That last one is how you make sure, because it takes the key back on Google's side.

Do this whenever you finish a free trial. I'd bet you'll find an old tool in that list that you forgot about.

Okay, let's get to the tools.

## 13 tools that connect Google Ads to ChatGPT

I went through the setup guides for each of these, and I'll tell you what they say. I haven't installed all 13 on a live account.

::: names
:::

## In ChatGPT's plugins directory

You can search for these seven and install them.

::: tool adspirer
best: The quickest setup if you also want to build campaigns
how: Connecting it and asking for keyword ideas right away
Adspirer has a reviewed plugin in ChatGPT and says it works on every ChatGPT plan, even the free one. You install it, sign in, and new accounts connect their first ad platform on the way.
But watch the name. There are two, and the one that shows up first in search is the old one, where some tools don't work. The one you want is called Adspirer Advertising Agents. (They say this themselves in their docs, so I'm not being mean.)
Once you're in, it does keyword research with real click prices and builds search campaigns for you.
+ Works on every ChatGPT plan
+ You connect Google Ads while you sign up
+ 15 free tasks a month
- Easy to install the wrong plugin
- 15 tasks don't last long
overall: Overall, this is the first one I'd try. Just read the name twice.
:::

::: tool paidsync
best: Connecting Google Ads and your analytics together
how: Asking where my money went in the last 30 days
PaidSync is in the directory too, so there's nothing to paste. You can even skip making an account first, because the sign-in screen does that for you.
Besides Google Ads, the same connection covers Google Analytics, Tag Manager, Search Console and Merchant Center. If you've ever tried to get two Google products to agree with each other, you'll see why that's useful.
After you install it, keep ChatGPT's permission on "Always ask". Their guide recommends that for anything that changes your account.
+ Nothing to paste
+ Covers most of Google's marketing tools
+ 100 free tasks a month
- The next plan is $99 a month
- You get more careful approvals in its own app
overall: Overall, it has the best free allowance of the easy ones.
:::

::: tool opusg
best: People who want clear limits from the first minute
how: Sending "Connect my Google Ads account" and following along
With Opus Growth you install the plugin, type @, pick it and write "Connect my Google Ads account". It gives you the Google sign-in and you choose the account. That's a really nice way to do it, because you never leave the chat for long.
It also won't let a budget jump by more than 50% in one step, which is comforting when you've been connected for four minutes.
+ You connect from inside the chat
+ Limits on budget changes
+ Trial without a card
- No free plan after 7 days
- One account per platform on the $49 plan
overall: Overall, it's a very smooth start, especially for a small account.
:::

::: tool adkit
best: Choosing how much ChatGPT is allowed to do
how: Setting it to read-only for the first week
AdKit is an approved plugin, and if your work blocks it, there's a manual way too. Connect your ad accounts in AdKit first, then install it in ChatGPT.
Before you ask it anything, open the agent permissions in AdKit. New projects let the agent publish when you tell it to. You can switch that to read-only or drafts only.
Their troubleshooting page is also really good. A few of the fixes above come from it.
+ Read-only and drafts-only settings
+ Clear help when something breaks
+ Nine ad platforms with one connection
- 7-day trial, and then your card gets charged
- You have to change the permission yourself
overall: Overall, go with AdKit if you want to decide exactly what ChatGPT can touch.
:::

::: tool windsor
best: Only asking questions, for free
how: Connecting one account and asking about last week
Windsor.ai is in the directory as a plugin. You connect Google Ads on their site first, then add the plugin and start asking.
The free plan gives you one source and one account once the 30-day trial is over. If you have one Google Ads account and you just want to ask about it, that's all you need.
It can make changes too, after you confirm each one. But I'd get it for the answers.
+ Free for one account
+ Simple to install
+ 350+ other sources if you need them
- You won't get much advice
- The trial is bigger than the free plan you end up with
overall: Overall, it's the cheapest way to find out if you even like doing this.
:::

::: tool supermetrics
best: Companies that already have an account
how: Asking the question my boss will ask on Monday
Supermetrics has its own plugin. You connect your data sources there, add the plugin and ask away.
If your company already uses it for reports, check with whoever manages it, because Google Ads might be connected already. In that case you're done in a minute.
+ Uses the sources you've already connected
+ Good for reports and summaries
+ 14-day trial
- From $44 a month, paid yearly
- Two sources and one user on Starter
overall: Overall, great if it's already there. I wouldn't buy it just for this.
:::

::: tool optmyzr
best: PPC people who want ChatGPT to suggest and not touch
how: Asking what changed in the account before the numbers dropped
Optmyzr is in the ChatGPT directory and you sign in with your Optmyzr account. No API key.
Anything ChatGPT wants to change becomes a request that a person has to approve in Optmyzr. And it can read Google's change history, so you can ask what your team did right before things got better or worse. I love that question. It can start a few arguments, though.
+ Changes always need a person
+ Can read the change history
+ No API key for ChatGPT
- You need a paid plan
- Too much if you have one campaign
overall: Overall, it's the serious option for people who do this all day.
:::

## Paste the address yourself

For these five you'll need the "Add custom MCP server" button.

::: tool pipeboard
best: A connection that can't change anything
how: Adding the read-only address first and the normal one later
Pipeboard has separate addresses for Google Ads and Meta Ads, so you add the one you need. You sign in to Pipeboard, connect Google Ads there, and paste the address into ChatGPT.
There's a neat trick in their guide. If you add `?read_only=true` to the end of the address, everything that creates, edits, pauses or deletes gets hidden and refused. So you're safe because of the address and not because you remembered a setting.
+ A read-only address
+ Very detailed Google Ads control when you want it
+ Free plan with two ad accounts
- You need the custom server button
- Google and Meta are two separate plugins
- 30 runs a week on the free plan
overall: Overall, this is my favorite setup for people who are nervous about it.
:::

::: tool mango
best: Google Ads plus nine other ad platforms with one address
how: Connecting Google first and adding Meta a week later
Punchy Mango isn't in ChatGPT's directory, so you paste `https://punchymango.com/mcp` as the server URL and sign in with your email and a 6-digit code. Then you ask ChatGPT to connect Google Ads, and it gives you a link.
You only do that once. If you add Meta or TikTok later, it's the same plugin.
The catch is the one from the beginning of this post. If your ChatGPT plan doesn't show the custom server button, or only lets you read, you won't get the full thing there. You could use it from Claude instead, or go with Adspirer.
+ One address for ten ad platforms
+ No password to make up
+ Every change waits for your yes
- Not in the plugins directory
- Can't add negative keywords
- Only makes search campaigns on Google
overall: Overall, it's a good pick if Google isn't the only place you advertise and your ChatGPT plan allows it.
:::

::: tool superscale
best: Connecting Google Ads when you also need ads made
how: Giving it my website first, then the ad account
Superscale's setup page is probably the clearest one I read. It shows each ChatGPT screen and tells you which plans can add it.
You paste the address, sign in, and start by giving it your website so it learns your logo and colors. When it wants to edit something in Google Ads, you get a card with a Publish button.
+ Really clear instructions
+ A button for every change
+ First five ads are free
- Business, Enterprise or Edu in ChatGPT for the full version
- Asking about your ads uses credits
overall: Overall, it's worth it if you need the creative side as well.
:::

::: tool trueclicks
best: Google Ads accounts that need a check-up
how: Asking for broken landing pages first
You add TrueClicks as a custom connector. It checks your account by itself, more than 150 things, and ChatGPT reads the results. So you're not relying on ChatGPT to do the math.
It's free up to $50,000 a month in ad spend, and the connection is included in that. For Google Ads changes, it does a dry run and waits for you.
+ Free for most small accounts
+ The checks are already done when you ask
+ Finds landing pages that don't work
- You have to add it by hand in ChatGPT
- Made for Google and Microsoft more than Meta
overall: Overall, it's a lot of tool for zero dollars.
:::

::: tool groas
best: Trying it once without a monthly bill
how: Putting in $10 and asking for one check
groas works with a pasted address and a sign-in. It's read-only until you say otherwise, which is a good default to have.
Their page is also honest about ChatGPT: full use, with changes, is for Business and Enterprise or Edu plans, and on Business only an admin can add it. If that's not you, you can still use it from Claude.
There's no subscription. $10 gets you 100 credits, and you see what a job costs before it runs.
+ Read-only to begin with
+ No subscription
+ Shows the cost first
- Limited on personal ChatGPT plans
- No free plan
overall: Overall, it's a fair way to try this without another monthly charge.
:::

## Set it up yourself

And then there's this one.

::: tool googlemcp
best: Developers who don't want a company in the middle
how: Running it on Cloud Run for my own team
Google's server is free, and your data goes from Google Ads to your own server to ChatGPT. Nobody else is involved. If your company is strict about that, it might be your only option.
It can answer very detailed questions, and it can add negative keywords, labels and assets. It can't change campaigns, budgets or bids.
You'll set up a Cloud project, a sign-in and a server that's online. The guide is good, but it's written for developers.
+ Free
+ No other company sees your data
+ You can make it read-only
- You host and update it yourself
- No changes to campaigns or budgets
overall: Overall, it's the right choice for a small group of people, and they already know who they are.
:::

## So which way should you connect?

Start with the button. Open chatgpt.com/plugins and see what your plan lets you do.

- **If you don't have the custom server button,** go with **Adspirer** to build campaigns, **PaidSync** for the free tasks, or **Windsor.ai** if you only have questions.
- **If you do have it,** **Pipeboard** with the read-only address is a really safe first step. **Punchy Mango** makes sense if you'll add more platforms.
- **If you want the most control over permissions,** pick **AdKit**.
- **If you spend most of your money on Google,** add **TrueClicks**. It's free, so why not.
- **If you're a developer,** use **Google's own server**.

Connect one tool, not four. When something looks wrong, you want to know which one did it.

I think this whole post will be shorter in a year. ChatGPT's apps already got renamed to plugins, and I wouldn't be surprised if the plan rules change too. If your screen looks different from what I described, trust your screen.

And once you see your own numbers show up in the chat, ask it which campaign it would turn off first. That's when it gets fun.
