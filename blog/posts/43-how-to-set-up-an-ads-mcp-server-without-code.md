---
title: How to set up an ads MCP server without code
keyword: set up ads mcp server
kind: How to
live: 2027-01-08T16:30:00Z
desc: Set up an ads MCP server without code, a terminal or a developer account. How to spot the easy ones, what to click, what to say no to, and 13 that need no code.
---
Here's a little test. Open the setup page of any ads MCP server and look for the word "clone".

If it's there, close the tab. That page is for developers, and it's about to ask you for Python, a config file and most of your Friday.

"MCP server" is a horrible name for something so simple, by the way. You hear "server" and picture a basement with blinking lights. But for most of the good ones, that server is already running on somebody else's computers. All you do is tell ChatGPT or Claude where it is and sign in. That's a web address and a login. If you've ever ordered something online, you're qualified.

So this post is for people who want the result and have no interest in the plumbing. I'll explain the one difference that decides if you need code, translate the words you'll run into, go through the setup, and show you what to refuse along the way. The second half has 13 servers for ads that you can add by clicking.

Close that terminal. You won't need it.

## Hosted or local? That's the only question

An MCP server is a go-between. Your AI app asks it for something ("which ads got rejected?"), it gets that from your ad account, and it passes the answer back. The go-between has to run somewhere, and there are two possibilities.

**Local servers run on your computer.** You download them, install a few things and keep them updated. If your laptop is closed, they're gone. Most projects you find on GitHub are like this.

**Hosted servers run at the company that made them.** They have a web address, usually ending in `/mcp`. You give your AI app that address and log in with your browser. They're also called "remote" servers.

You want a hosted one. That's the whole trick.

Now, "official" doesn't mean "no code", and I think that catches a lot of people out. I went through the setup pages of the big ad platforms, and they're all over the place:

- **TikTok:** hosted, and TikTok itself calls it zero-code.
- **Meta:** hosted. In Claude you add the address and sign in. For ChatGPT, Meta's docs want the ID of a developer app.
- **Microsoft:** hosted, but you register an app with commands in a terminal first.
- **Amazon:** hosted, but you need approved API access and your own app.
- **Google:** you run it yourself, with Python and a Google Cloud project.

Two out of five, and one of those only halfway. That's why other companies make these too.

## Words on the setup page, translated

You'll see these, and none of them should scare you:

- **Server URL** or **endpoint:** the web address you paste.
- **OAuth:** the "sign in with…" window you've used a hundred times.
- **Connector, plugin or app:** three names for the same idea. Claude says connector, and ChatGPT says plugin these days.
- **Read-only:** it can look and not touch. Your favorite word for the first week.
- **Tools:** the list of things it can do, like "pause campaign". More of them isn't automatically better.
- **API key:** a password for software. Most no-code setups never ask for one. If it does, stop and check that you're on the right page.

And these are the ones that mean you've wandered into developer land: `npx`, `pip`, "environment variables", "clone the repo", "JSON config". Go back and look for a "remote" or "hosted" version. There often is one.

## Setting it up

Do this on a computer, in the same browser you use for your ad account. It makes the sign-in much smoother.

### In Claude

1. Open **Customize**, then **Connectors**, and click the plus.
2. **Search the directory first.** If the tool's in there, click Connect and go to step 5.
3. If it isn't, choose **Add custom connector**.
4. Give it a short name and paste the address. Leave the advanced settings alone.
5. **Sign in to the tool,** then connect your ad account when it asks.
6. In a new chat, check in the plus menu that the connector is on.

This works on Claude's free plan as well, with a limit of one custom connector. On Team and Enterprise, an owner has to add it for everybody first.

If you need to change the address later, you can't edit it. Remove the connector and add it again.

### In ChatGPT

1. Open **Plugins** and search for the tool.
2. If it's there, install it and sign in. You're done.
3. If it isn't, click the plus and look for **Add custom MCP server**. According to OpenAI, that's for Business, Enterprise and Edu.
4. Paste the address, keep OAuth, create it and then install it.
5. Start a new chat and pick it with **@**.

If anything goes sideways there, I wrote a longer guide about [connecting Google Ads to ChatGPT](/blog/how-to-connect-google-ads-to-chatgpt), with all the ways it can fail. Most of it is true for any ad platform.

## Three things I'd say no to

Easy to set up also means easy to set up carelessly. So:

**No to giving it every ad account.** Most sign-ins let you choose. Pick the one you're going to use this week. You can add the rest later, and you won't, because nobody does.

**No to typing your password into the tool.** Your Facebook or Google password belongs on Facebook's or Google's page. The window should show their address at the top. And don't paste passwords into a chat, not even when the AI asks nicely.

**No to "always allow" for changes.** Claude and ChatGPT can both ask you before a tool does something. Let reading happen by itself, and keep the question for everything that changes the account.

Look at where the tool keeps its own brakes, too. Some have a read-only setting, some show a preview, some have a spending limit. I'd want at least one of those before I let an AI near a budget.

## Did it work?

Ask for something small that you can check in ten seconds.

::: prompt Is this thing on?
Using only [name of the server]:

1. Which ad platforms and ad accounts are connected right now?
2. What did [ad account] spend yesterday?
3. Can you change things in this account, or only read them? Name two things you could change.

If you can't reach the account, tell me the exact error message. Don't guess.
:::

Compare the spend with the ad platform. Is it the same? Then it works.

If it lists no accounts, you were most likely signed in to a different profile. If it answers with general marketing wisdom, it isn't using the server, so name it in your question. And if it says it has no such tool, start a new chat. Old chats don't always notice that you've added something.

## 13 ads MCP servers you can set up without code

All of these are hosted. I read the setup page of each one to make sure there's a way in without a terminal, but I didn't install all 13 myself. I sorted them by how little you have to do.

::: names
:::

## Click, sign in, done

These have a listing in a directory, so you don't even paste an address.

::: tool tiktokmcp
best: TikTok advertisers who want it straight from the source
how: Adding it in Claude and asking about last week's videos
Who would've thought that TikTok makes the easiest official one? It has a listing for Claude, and TikTok says that you don't need developer access, keys or code.
It can do a lot, from reports to building campaigns and audiences. The full version has around 400 tools, so there's a lighter one that starts with about 40 and looks up the rest when it needs them. Use the light one. Your AI has enough to think about. (For other AI apps, TikTok's help page has the address to paste.)
It's TikTok only, of course. And its text talks happily about AI working "without human intervention at every step", so check your approval setting before you start.
+ Made by TikTok, no code at all
+ Covers nearly everything in Ads Manager
+ A lighter version for normal people
- Only for TikTok
- The approvals are up to your AI app
overall: Overall, if TikTok is where you spend, there's no reason to look further.
:::

::: tool trueclicks
best: Getting useful answers in the first five minutes
how: Asking what's broken, with no clever prompt
Most servers give your AI raw numbers and wish it luck. TrueClicks gives it a finished list of problems in your Google Ads, from over 150 checks. That makes it very forgiving if you don't know what to ask yet.
You have to make a TrueClicks account and connect your ads there first. It's a few more clicks, and still no code. It also reads Microsoft and Meta.
+ You don't need to be good at prompts
+ Free up to $50,000 a month in ad spend
+ Can't change Google Ads without your approval
- Two places to set up
- Its checks are mostly about search ads
overall: Overall, it's the best first server for someone who has Google Ads and no idea where to start.
:::

::: tool windsor
best: Trying this for free on ChatGPT's normal plans
how: One account, one week, only questions
Windsor.ai is a data company, and its plugin is one of the few that say they work with ChatGPT Free. So you can find out if you like this before anyone asks for your card.
It connects to a very long list of other things besides ads, like analytics and shops. On the free plan you choose one source, though, so choose the one that worries you most.
+ Works with ChatGPT's free plan
+ Hundreds of sources if you need more
+ Changing things is a setting you turn on
- One source and one account for free
- It won't tell you what the numbers mean unless you ask well
overall: Overall, it's a good way to dip a toe in.
:::

::: tool opusg
best: People who want everything explained on the way
how: Google first, then Meta, with a preview for every edit
Opus Growth has listings for both apps and separate pages for each ad platform, with every step written down. You tell the AI "connect my Google Ads", it gives you a link, and you choose the account.
It covers lots of platforms, including Microsoft and Apple. You see a change before it's made, and what you build starts paused.
The trial doesn't ask for a card. After a week it's $49 a month, so don't start it right before a holiday.
+ Good step-by-step pages
+ Lots of ad platforms
+ Preview before each change
- No free plan
- One account per platform on Pro
overall: Overall, it's a smooth first experience, if you're fine paying for it later.
:::

::: tool adspirer
best: Making a first campaign from a chat
how: "Here's my website, suggest one search campaign"
Adspirer connects Google, Meta, TikTok, LinkedIn and Amazon, and it's listed for both Claude and ChatGPT. It's made for building campaigns, so you can describe what you sell and get a paused campaign to look at.
Watch out for its name in ChatGPT's directory. You want "Adspirer Advertising Agents", since the other one is an old version.
+ Listed for both apps
+ Builds campaigns, paused
+ 15 free tasks a month
- Two similar names in the directory
- Free tasks go quickly when you're curious
overall: Overall, this is the one I'd hand to a friend who's never made a search campaign.
:::

::: tool paidsync
best: A generous free plan for the curious
how: Using the free tasks to look at every account once
PaidSync gives you 100 tasks a month for free, and that's enough to make a few mistakes and still get something done. It's in ChatGPT's directory, and for Claude there's an address to paste.
It has a crazy number of tools for Google and Microsoft. You won't see them, luckily. You ask, and the AI chooses.
+ 100 tasks a month for free
+ Google's analytics tools connect too
+ New campaigns start paused
- $99 a month is a big step from free
- It's a lot, if you have one small campaign
overall: Overall, it's a very good way to learn what you'd even use this for.
:::

::: tool adkit
best: Being able to say "drafts only"
how: Drafts for a month, then see
AdKit asks how far the AI may go: nothing, reading, drafts or publishing. Set it to drafts and you can play as much as you want, because nothing gets out without you.
I think that's the most understandable safety setting on this list. You don't need to know what a scope is. It's one choice in normal words.
+ Clear levels of access
+ Clean and simple to use
+ One flat price
- Trial only, no free plan
- Yearly billing for the $29 price
overall: Overall, it's lovely for careful people.
:::

## Paste one address

It's one more step, and in ChatGPT you'll need a plan that allows it. In Claude, any plan does.

::: tool pipeboard
best: Turning off changes in the address itself
how: The read-only address, forever, for my accountant
Pipeboard has one address for each ad platform, so there's one for Meta, one for Google, and so on. You add the ones you use.
Put `?read_only=true` at the end and your AI only gets the tools for looking. No setting to remember, no toggle to flip by accident. For something this simple, it's really clever.
On Claude's free plan you only get one custom connector, so you'd have to choose one platform.
+ Read-only by address
+ Free plan with two ad accounts
+ Help pages that answer real problems
- A separate connector for each platform
- 30 runs a week on free
overall: Overall, it's the best pick for people who are a little nervous about this.
:::

::: tool mango
best: Many ad platforms, one address, one spending limit
how: Two ad accounts, the $50 limit left alone, and a question every morning
With Punchy Mango you paste `https://punchymango.com/mcp`, type your email, enter the six-digit code and pick your ad accounts. That's the setup. The same address covers ten ad platforms, which is nice on Claude's free plan with its single spot.
The daily limit is my favorite part for beginners. Each ad account starts at $50 a day, the AI can't raise it, and you'd have to go to the website to do it yourself. So even a bad misunderstanding has a price tag you know.
It's no expert tool. You won't get search term reports, A/B tests or dashboards. And if you stay on the free plan and don't use it for two weeks, it disconnects your ad account.
+ Ten platforms with one connector
+ A daily limit the AI can't change
+ Free plan, no card
- Missing the deeper Google Ads features
- 15 tasks a month on free
overall: Overall, it's a good choice if you want one simple connection for everything. Heavy Google Ads users will want more.
:::

::: tool superscale
best: People who don't have any ads yet
how: Pasting my website link and asking for three ideas
Superscale starts at your website, learns your colors and logo, and makes the ads. Then it can run them on Google and Meta. If your problem is an empty ad account and no designer, that's the right order.
Changes show up as a card with a button. You can't miss it, and I like that much more than typing "yes".
+ Makes the ads, not only the campaigns
+ A button for each change
+ A few free credits every day
- Questions use credits as well
- Prices in euros, plus VAT
overall: Overall, go here if you need something to advertise with first.
:::

::: tool ryze
best: Freelancers with a stack of clients
how: One question across all clients on a Monday
Ryze AI uses one address for Google, Meta, TikTok, analytics and Shopify, and you sign in with Google. It doesn't matter how many ad accounts you have, since the price stays the same.
Changes wait for your approval. There's a trial week and then it's $89 a month, so this is for people who earn money with it.
+ Unlimited ad accounts
+ Ads and shop data together
+ Approval before changes
- $89 a month, no free version
- No need for it with a single account
overall: Overall, it gets cheaper with each client you have, and it's expensive with none.
:::

::: tool markifact
best: Turning a good chat into something that runs weekly
how: Testing a report in Claude, then putting it on a schedule
Markifact connects over 50 marketing platforms and asks before it writes to any of them. If you find yourself asking the same question every Monday, you can build it as a workflow, by dragging blocks and not by coding.
It starts at $79 a month, and you pay for usage with credits.
+ Workflows without code
+ Asks before each change
+ A lot of platforms
- Credits take some getting used to
- No free plan after the trial credits
overall: Overall, it's what you grow into, and I wouldn't start with it.
:::

## Official, with one catch

::: tool metamcp
best: Meta advertisers who use Claude
how: Reports first, and catalogs once I trust it
Meta runs its own server at `https://mcp.facebook.com/ads`. In Claude you add that as a custom connector, sign in with Facebook and choose your business. Meta says you don't need to own a developer app for this.
ChatGPT is the catch. Meta's developer page describes that route with an app ID from your own Meta app, and that isn't no-code any more. If you're on ChatGPT, use one of the others for Meta.
It's worth it if you can get in, though. It does reports, campaigns, catalogs, tests and tracking checks, with nobody in between.
+ Straight from Meta, no middleman
+ Goes further than most other tools
+ No code in Claude
- More work in ChatGPT
- Still in beta, and only for Meta
overall: Overall, it's a great choice for Claude users who only advertise on Facebook and Instagram.
:::

## Which one should you add today?

- **If you don't know what you want yet:** **TrueClicks** for Google Ads, or **PaidSync** for its free tasks.
- **If one platform is most of your spend:** **TikTok's own**, or **Meta's own** in Claude.
- **If you have ads in several places:** **Punchy Mango** or **Opus Growth**.
- **If you're nervous:** **Pipeboard** with the read-only address, or **AdKit** set to drafts.
- **If you have no ads to run:** **Superscale**.
- **If you have clients:** **Ryze AI**, then **Markifact** when you want things to run by themselves.
- **If you're on ChatGPT Free:** **Windsor.ai** or **Adspirer**.

I don't think anyone will say "MCP server" in two years. You'll click "connect my ads" in some menu, and nobody will explain the go-between to you, the same way nobody explains your router.

Until then, now you know the trick: look for "hosted", run from "clone". Set up one, ask it what you spent yesterday, and enjoy the feeling of having done something technical without doing anything technical at all.
