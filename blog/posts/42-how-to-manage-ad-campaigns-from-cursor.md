---
title: How to manage ad campaigns from Cursor
keyword: cursor mcp ads
kind: How to
live: 2027-01-08T03:24:00Z
desc: How to add your ad accounts to Cursor (now Grok Build), keep clients in separate folders, avoid risky auto-approvals, and pick from 13 ad tools that work there.
---
Managing ads from a code editor sounds like something you'd do to win a bet.

But I've come around to it. A campaign is mostly text: headlines, budgets, landing pages, and a list of things you promised a client. An editor is made for working with text in folders, and the AI in there can read all of it at once. A chat window forgets. A folder doesn't.

Think about it. Your landing page is in the project, and the ad that points at it is one question away. You change the price on the page, and you can ask "which ads still say $49?" without leaving the window. I don't know any ads dashboard that can do that.

So in this post, I'll cover what happened to Cursor's name, the three ways to add an ad platform, how I'd lay out the folders, what may run without asking you, and what tends to break. And then 13 tools that work there, from one-click installs to one that runs on your own machine.

You don't have to write any code, I promise. You'll paste about five lines, at worst.

## First things first: Cursor is called Grok Build now

If you opened Cursor lately and wondered where it went, it's still there. After SpaceX bought the company, the app was renamed Grok Build at the end of November 2026. The announcement says it's the same editor with the same agents.

I'll keep saying Cursor, since that's what most of us still call it. A lot under the hood does too: the settings folder is still named `.cursor`, and many ad tools still have a button that reads "Add to Cursor".

There's a free plan with limits, and Plus is $8 a month. Agents that run in the cloud and automations start with Premium at $30.

## Three ways to plug in an ad account

They all end in the same place. It's just a matter of how much you want to see.

### 1. The marketplace

Open **Customize** in the sidebar, search for the ad tool and add it. You can also type a command in the chat, such as `/add-plugin adspirer`.

It'll ask if you want it for yourself everywhere, or only in this project. The plugin might bring along extra instructions for the agent, so it knows how to go about building a campaign.

### 2. A link on the tool's website

Some companies have an install button on their site. You press it, your browser asks if it can open the app, and you confirm. If nothing happens at all, your browser is probably blocking `cursor://` links.

### 3. The settings file

This one works for nearly everything. Make a file named `mcp.json` in a folder named `.cursor`, and paste this:

::: prompt The mcp.json file, with Punchy Mango as the example
{
  "mcpServers": {
    "mango": {
      "url": "https://punchymango.com/mcp"
    }
  }
}
:::

Save it, open Customize, and you'll see the new server asking you to log in. It opens your browser, you sign in, and you're back in the editor. For a second tool, add a comma after the first block and put the next one below it.

Where you put the file matters:

- **In your project folder** (`.cursor/mcp.json`): the tool only shows up in that project.
- **In your home folder** (`~/.cursor/mcp.json`): it's there in every project you open.

Does the tool give you a secret key? Then don't type it into that file, especially if the folder is shared or on GitHub. Save it as an environment variable on your computer and write `${env:MY_KEY}` in its place.

## Make one folder per client

This is the best reason to do all of this, so I'd set it up before anything else.

Say you do marketing for a bakery and a plumber. Make two folders. Each one gets its own `.cursor/mcp.json` with only the tools that client needs, and a few text files:

- `brand.md` has the tone, the offers, and words the client hates.
- `limits.md` has the monthly budget, the most one sale may cost, and what's off the table.
- `log.md` has each change you made, with the date and the reason.
- `ads/` has headline ideas and old winners.

When you open the plumber's folder, the bakery's notes aren't there. Just be careful with one thing: a folder doesn't separate the logins. If the same ad tool login can reach both clients, it can reach both from either folder. So also choose the accounts inside the ad tool, or write the right account ID into a rule.

A rule is a note that the agent reads every time. They live in `.cursor/rules`, and this is roughly what I'd put in mine:

::: prompt A project rule for one client
This project is for [client] only. The ad account ID is [number]. Never open or change another account, even if you can see it.

Before you suggest a change, read limits.md and brand.md.
Show each change like this: campaign, what it is now, what it'll be, and why.
Wait for my yes before you change anything. New campaigns are always paused.
After a change, add one line to log.md with the date, the change and the reason.
Never write keys or passwords in any file.
:::

A rule is a strong hint and not a lock, though. The lock has to be in the ad tool or in the approval settings. Which brings me to…

## Watch what runs by itself

By default, the agent stops before it uses an MCP tool. There's a little arrow that shows exactly what it's about to send, and then you run it or skip it. Open that arrow. It's where you'll see `"daily_budget": 500` when you meant 50.

The trouble starts once you get impatient. Editors like this have modes where the agent keeps going, and there's a list of tools that are allowed to run right away. That's wonderful for code. If it breaks a file, you undo it. If it doubles an ad budget overnight, you get an invoice.

So I'd only ever put reading tools on that list. Everything that changes, publishes or deletes something can wait for me.

::: chat Sample chat with made-up numbers
You: I changed the emergency call-out price to $89 on the pricing page. Do any live ads still show the old one?
Mango: Yes, two Google ads in “Emergency, evenings” say $79. The Meta ads don’t mention a price.
You: Write new text for those two, and stay inside brand.md.
Mango: Ready. Both now say “Evening call-outs, $89 flat”. brand.md says no exclamation marks, so I took one out. Shall I send the two changes to Google?
You: Yes, and add it to log.md.
:::

I'd love to see anyone do that in Ads Manager in under a minute.

## When something's off

- **The server doesn't show up.** Nine times out of ten I'd bet on a missing comma or bracket in `mcp.json`. Ask the agent to check the file, it's good at that. Then restart the app.
- **It says "Needs authentication".** You haven't signed in, or your sign-in has run out. Click it in Customize.
- **It's on, but the agent isn't using it.** Say the tool's name in your message, and check that you're in agent mode and not one that only answers questions.
- **You have no idea what's going on.** Open the Output panel with Ctrl+Shift+U (Cmd+Shift+U on a Mac) and choose **MCP Logs**. Copy the red part into the chat.
- **It works on your laptop but not in the cloud.** Cloud agents run on another computer. They don't read the file in your home folder, and they have their own sign-ins.
- **Meta's official server says "Dynamic registration is not available for this client".** Meta doesn't support this app directly. You'd need your own Meta developer app and put its ID in the file. For most people, one of the tools below is a lot less work.

## Taking a tool out

In Customize you can switch a server off, and that's enough for a break. To remove it, uninstall the plugin or delete its block from `mcp.json`. Check both files, since the one in your home folder is easily forgotten.

If you used it with cloud agents, log out on the cloud row too. Signing out on your computer doesn't do that for you.

After that, go to the ad tool's website and disconnect the accounts there. And if you ever pasted a key anywhere, delete that key and make a new one. Keys have a habit of sticking around in old versions of a file.

## 13 ad tools that work in Cursor

Okay, the tools. This comes from their install guides, docs and pricing pages, with a note on what I'd do with each:

::: names
:::

## One click from the marketplace or their site

::: tool adspirer
best: A whole marketing setup, not only a connection
how: Installing it for one project and filling in the brand file first
Adspirer has the most complete plugin of the bunch. It comes with 14 skills, two rules and a separate marketing agent, so your main agent hands ads work over to someone who knows the drill.
It can also set up a brand folder for you, which is pretty close to what I described above.
There are smaller versions that only do one job, like a read-only one for analytics. Choose either the main one or a small one, and don't install both.
+ Skills and rules included
+ A read-only version for reports
+ You can read the plugin's code
- 15 free tasks are gone fast in an editor
- A lot to take in at first
overall: Overall, start here if you want Cursor to feel like it was made for ads.
:::

::: tool adkit
best: Founders who build the product and the ads in one place
how: Asking for ads right after shipping a feature
AdKit is in the marketplace as well, so it's a quick `/add-plugin adkit`. Sign in, run its little test prompt, and you'll know if it's working.
You can keep it to drafts in AdKit's own settings. I'd do that here for sure. An agent that's in the middle of a long task can get a bit too excited.
Its help page is also where I found the tip about `cursor://` links, so thanks for that.
+ Quick install
+ Can be limited to drafts
+ Good help when the install fails
- No free plan, only a trial
- Lower plan has one ad account per platform
overall: Overall, it suits a one-person company that ships on Friday and advertises on Saturday.
:::

::: tool adsuploader
best: Turning a folder of videos into Meta ads
how: Dropping new clips in a folder and asking for ads like the best one
This is where an editor beats a chat app. Your videos are already on your computer, and Ads Uploader has a version that runs locally and takes them straight from your disk.
There's a one-click install, or a command line tool that you can run yourself. The local one needs Node.js, so it's a step up in effort.
You get a preview before anything's made, plus settings for each ad account. As usual with this one, it's Meta and nothing else.
+ Uploads files from your computer
+ Copies the settings of your best ad
+ Preview and undo
- The local version takes more setup
- No Google, TikTok or others
overall: Overall, my pick for anyone with a "final_final_v3.mp4" problem.
:::

::: tool synter
best: People who care about approvals as much as I do
how: The read-only permission set, and a dry run before every edit
Synter was clearly made by people who work with agents. It has an install link for Cursor, a dry run for changes, and permissions that you can hand out in small pieces.
New campaigns are paused, and spending needs your approval. Pausing something or lowering a budget goes through immediately, which makes sense to me. Saving money isn't an emergency.
There's a free open-source server you can run on your own, and it only reads. For edits you'd be on Solo, at $20 a month.
+ Permissions in small pieces
+ Low price for editing
+ Free version with public code
- The docs assume you know the lingo
- Lots of settings to go through
overall: Overall, the one a developer will like the most.
:::

::: tool coupler
best: Reports that end up as a file in your project
how: Asking for a weekly summary, saved in the client's folder
Coupler.io can be added from Cursor's directory. You pick the data and the schedule in Coupler.io, and the agent works with the saved copy.
As it can't change an ad account, you could let it run without approval and not lose sleep. Ask it for a chart, a CSV or a page for the client, and it'll make the file right there.
Just don't ask it what's happening this minute. It only knows what was in the last refresh.
+ Safe to leave running
+ Mixes ads with sales data
+ Scheduled updates on paid plans
- Only as new as the last refresh
- No changes to campaigns
overall: Overall, great for the reporting half of the job.
:::

## Paste a few lines

::: tool mango
best: Checking ads and landing pages together
how: The price-change example from above, every time I edit a page
Punchy Mango goes in with the five lines I showed you. Then sign in, ask the agent to connect Google or Meta, and pick an account from the link you get.
It fits this kind of work well since it'll spot a dead link or a tag that stopped firing, and in Cursor the page that's causing it might be open in the next tab. Nothing gets sent without your yes, and each account has a daily limit that the agent can't raise.
It's not one for scripts or big teams. There are no teammate logins, it reads 90 days back at most, and Google is search campaigns only.
+ A budget limit the agent can't change
+ Ten ad platforms with one address
+ Can make images and video too
- Up to 90 days of results
- No logins for your team
overall: Overall, a good fit if you're building the site and running its ads yourself.
:::

::: tool windsor
best: Questions that need data from everywhere
how: Letting the agent join ad costs with orders
Windsor.ai is a single address in `mcp.json`, and then you click "Needs Login". Shops, analytics, CRMs, ad platforms, it'll bring in nearly anything.
In an editor you can do more with that than just read it. The agent can write a small script, clean up the numbers and save the result. It's a bit like having a junior analyst who never gets bored.
Editing campaigns is possible after you've enabled it in your Windsor account. I'd leave that off and let it do the math.
+ Lots of data sources
+ Changes are off to begin with
+ The free plan is enough to try it
- One source on Free
- Doesn't make ads
overall: Overall, the numbers person of this list.
:::

::: tool pipeboard
best: Separate read-only and editing setups
how: Read-only in my home folder, the full version in one project
Here's a trick that works really well with folders. Put Pipeboard's address with `?read_only=true` in the file in your home folder. Now you can ask about any account, wherever you are, and change nothing.
Then, for the one project where you do want edits, add the normal address under a different name.
It also works for Meta in Cursor, without having to make your own Meta app. That's a real plus after reading that error message further up.
+ Read-only with one small addition
+ Meta works without a developer app
+ Has servers for each platform
- 30 tool runs a week on Free
- Feels technical
overall: Overall, the best match for the folder idea.
:::

::: tool paidsync
best: Agents that work on many platforms
how: Leaving the previews on, always
PaidSync covers 14 platforms and has its own guide for Cursor. You add the address, sign in, and choose which accounts it can see.
Changes come back as a preview unless you say otherwise, and big budget moves need a second yes. In an editor, that's a proper safety net, since agents like to do five things in a row.
A hundred tasks a month for free sounds like a lot. But an agent that's exploring can burn through a few for each question.
+ Preview is the normal mode
+ Pick the accounts it sees
+ A log to undo things
- Agents use up tasks quickly
- $99 is the first paid plan
overall: Overall, a safe choice if you're all over the place with your ads (in a good way).
:::

::: tool markifact
best: A separate, limited token for every client folder
how: One server per client, and its token saved outside the project
Markifact's docs say to use a token in Cursor and not the normal sign-in. That's a little more work, but it's also what makes it good here.
You make a server for each client, tick only their accounts and use that token in their folder. Now the folders really are separate, because the bakery's token can't open the plumber's account.
Just keep the token out of the file itself. If somebody gets hold of it, they get whatever that server can do.
+ Real separation between clients
+ Read-only for each account, if you want
+ Ads plus sheets, analytics and more
- You have to look after tokens
- Priced for agencies
overall: Overall, the setup I'd build if I had ten clients and one laptop.
:::

::: tool groas
best: People who only run ads now and then
how: One command, and leaving it on read-only
groas has a page for Cursor and one for Grok Build, so they've kept up with the name change. In the terminal version it's a single command. If you've set it up for Cursor before, the terminal finds it by itself.
It only reads until you tick the box for changes at sign-in. You pay for the work it does, and there's no monthly plan.
I'd set a budget for the credits if you let an agent loose with it. "Look at everything and improve it" could be an expensive sentence.
+ Works in the app and the terminal
+ Reading only by default
+ No subscription
- Costs are harder to guess
- You need a card on file
overall: Overall, handy for a side project with a few ads.
:::

::: tool superscale
best: Letting the agent install it by itself
how: Pasting the install line and watching it work
This one made me smile. Superscale has a line you give to a coding agent, and the agent reads the instructions and does the setup. (Do read what it's planning to do before you say yes. It's a good habit with any instructions from a website.)
Once it's in, it answers questions about your ads and makes new ones. In ChatGPT or Claude you'd get nice cards with buttons. In an editor, you only get text.
So it does work here, but it isn't where it looks its best.
+ The agent does the setup
+ Makes ads as well
+ Free credits every day
- No cards or previews in an editor
- It wants your brand details first
overall: Overall, I'd use it in a chat app, and in Cursor only if I never left it.
:::

## Runs on your own computer

::: tool googlemcp
best: Developers with a Google Ads account
how: Read-only, for writing reports and scripts
If there's one place where Google's own server feels at home, it's here. It's open source, it runs on your machine, and the agent can help you with the setup and the error messages.
You need Python, a Google Cloud project, and the Google Ads API with the right access level. You can turn off its few writing features in a settings file, and then it only reads.
Campaigns and budgets are off limits for it, so it won't manage your ads for you. It's for finding things out.
+ Free and from Google
+ Your data goes directly to your computer
+ Very flexible questions
- Doesn't edit campaigns
- Needs a Google Cloud project
overall: Overall, if you're comfortable in a terminal, add it today.
:::

## Which one goes in your editor?

- **You want everything set up for you:** Go with Adspirer.
- **You build the site and run its ads:** Go with Punchy Mango or AdKit.
- **You have a folder for each client:** Go with Markifact, or Pipeboard if you want something cheaper.
- **Your desktop is full of video files:** Go with Ads Uploader.
- **You want tight permissions for a low price:** Go with Synter.
- **You just need answers and files:** Go with Coupler.io or Google's server.

If you'd rather see how different tools handle that "wait for my yes" moment, I compared them in [this post about approvals](/blog/best-ai-ad-tools-with-human-approval-built-in).

I think ads work is slowly going to look more like this, even for people who'd never call themselves technical. Not because of the code. It's the folder: your brand, your limits and your history in one place, where you and the agent can both read it. Try that with a chat from last March.

So make a folder, write three lines in `limits.md`, and connect one account. If you hate it, you've lost ten minutes and gained a text file.

Now go and close a few of those browser tabs!
