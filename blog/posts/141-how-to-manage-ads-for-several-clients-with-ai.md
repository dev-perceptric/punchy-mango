---
title: How to manage ads for several clients with AI
keyword: manage client ads with ai
kind: How to
live: 2027-02-10T17:05:00Z
desc: Manage client ads with AI without mixing anyone up. Access, a one-page file per client, a weekly round, the first month with a new client, and 12 tools.
---
It's Tuesday, 10:15. The kayak rental wants to know why the phone is quiet. The candle shop wants "something with snow". The piano school's credit card has expired, and the vet has approved an ad and then un-approved it.

None of that is hard. What's hard is that it's all in one head, and the head also has to eat lunch.

Looking after ads for several clients is a memory job. You remember that the vet hates exclamation marks. You remember that the candle shop loses money on anything under $30. You remember which login belongs to whom. An AI has none of that in its head, and if you let it into six ad accounts without telling it, it'll be wrong six times in very good English.

But it's fantastic at reading files. So the trick is to get the clients out of your head and into something that it can read before it touches an account.

I'll show you how I'd set that up: the access, the client file, the weekly round, and what happens in the first month with somebody new. Then 12 tools. It works for a freelancer with four clients and for a small team with fifteen.

You can finish your lunch first.

## Tess and her six clients

I made up **Tess** so we have somebody to boss around. She's a freelancer, she works alone, and she's got six clients:

- a kayak rental, $1,800 a month in ads
- a candle shop, $2,500
- a piano school, $600
- a vet, $900
- an accountant, $1,200
- a dog hotel, $700

That's **$7,700 a month** of other people's money in **ten ad accounts**, since four of them use both Google and Meta.

She has about 25 hours a week for all this. The rest goes to invoices, sales and the piano school's credit card.

## Access: every client owns their own stuff

Let's do the boring part properly once.

**On Google,** make a manager account and link the clients to it. You send a request with their customer ID, and they accept it under Admin, "Access and security". You get one login for all of them, and the clients can't see each other. They can remove you whenever they like, and that's how it should be.

There's a practical reason too. One email address can be connected to 20 Google Ads accounts at most. With a manager account you don't have to care.

**On Meta,** the client's business shares the ad account, the page and the pixel with *your* business as a partner. Nobody sends you a password. If somebody does send you a password, send it back with a kind note.

**The card is the client's card.** If you pay for their ads and send an invoice, you're a bank with a laptop. When the dog hotel pays late, you've lent it $700.

And then ask each client for one thing in writing: *may I connect an AI tool to your ad account?* Name the tool. The accountant will have questions, and the accountant is right.

## One page per client, and the AI reads it first

This is the heart of the whole thing. For each client, write one page. In Notion, in a document, in a Claude project, wherever your AI can find it.

::: prompt Fill in the client file with me
Interview me about one client and write a one-page file from it. Ask one question at a time and use my exact words.

- Business: what they sell, to whom, where, and what they won't sell
- Money: price, what's left per sale, the most a customer or lead may cost
- Accounts: the exact name and ID of every ad account, and the monthly budget
- Voice: three sentences that sound like them, and words they hate
- Rules: what needs their OK, who gives it, and how fast they normally answer
- History: what we tried, when, and what came out

Put "I don't know" where I don't know. End with the three gaps I should ask the client about.
:::

The *history* part is the one that pays off in a year. "We tried snow in November. It looked like dandruff." No tool knows that, and you'll have forgotten.

Also write the account ID in there, and not just the name. Half the ad accounts in the world are called "Main account".

## Keep them apart

The mistake you're scared of is a change in the wrong account. A few habits make it really unlikely:

1. **One chat, one client.** When you switch, start a new one. A long chat remembers the candle prices while you're working on the vet.
2. **Say who it is in the first line.** "We're working on Marble Paw Vets, account 123-456-7890. If you're about to touch any other account, stop."
3. **Make it repeat the name.** Before every change: client, account, what exactly, old value and new value.
4. **Name campaigns the same way everywhere.** `VET_Google_Search_Dental_2027-02`. It's ugly, and you'll never again click on "Campaign 4".
5. **If a tool can limit a login to one client, use it.** A rule in the chat is a wish. A locked door is a locked door.

::: chat Sample chat with made-up numbers
You: Raise the budget from $20 to $26 on the dental check-up campaign.
Claude: Marble Paw Vets, account ending in 7890, campaign VET_Google_Search_Dental. Daily budget from $20 to $26, so at most about $790 a month instead of $608. The client file says budget raises over 25% need an OK from Dr. Marble. This one is 30%.
You: Good catch. Make it $25.
Claude: That’s exactly 25%, so it’s inside your rule. Shall I go ahead?
:::

## The weekly round

If you treat all clients equally, the loudest one gets everything. So go through them in the same order, every week.

**Monday, 90 minutes: the round.** One question for all six. Who's off budget, who's got a rejected ad, whose results fell by more than a fifth? You're only sorting them into green, yellow and red.

**Tuesday and Wednesday: the reds, then the yellows.** One client at a time. Finish it, write down what you did, close the chat.

**Thursday: make things.** New ads for two clients. With six clients, everybody gets fresh ones every three weeks.

**Friday, 45 minutes: tell people.** Three lines each. What happened, what I did, what I need from you.

And green clients get left alone. I know that's uncomfortable. You're being paid, and you want to *do* something. But Meta counts a big enough edit as a reason to start learning again, so poking a happy campaign isn't free.

::: prompt The Monday round
Read the client files first. Then go through every client's ad accounts for the last 7 days against the 7 days before. Read only.

For each client, one line: spend against the monthly plan, main result, cost per result against the limit in the file.

Mark them: GREEN, nothing to do. YELLOW, look this week. RED, look today. A client is RED if money is running and nothing is being counted.

Sort by RED first. No suggestions for GREEN ones.
:::

That last rule in there, money running and nothing being counted, catches the worst thing that can happen. Tracking breaks quietly. The client changed the website on Sunday and didn't think it was important.

## A new client: the first month

This is where you win or lose them. Say the dog hotel is new.

**Which platform first?** The one that already has history, if there is one. Read 90 days before you say anything clever. If they've never advertised, pick by how people find them. A dog hotel gets searched for, so it's Google.

**What budget?** Work backwards. Say a booking leaves $60 and they've got space for 20 more a month. Then they can spend up to $1,200 before they break even, and $700 leaves them something. If a client's budget can't buy at least ten bookings, leads or sales a month, tell them. You can't learn anything from three.

**Week one: access, tracking, file.** Change nothing. Book a fake stay and see if it's counted.

**Week two: fix what's broken,** and only that. Dead links, wrong area, two tags counting the same booking.

**Week three: one new campaign,** paused first. They read it, you switch it on.

**Week four: first note,** with one number that matters and one decision for them to make.

**When do you stop?** Agree on it in week one, in writing. For the dog hotel: "if we've spent $300 and nobody's booked, we pause and talk." Clients don't leave because a test failed. They leave because they found out from the credit card bill.

And sometimes the thing to stop is the client. If they won't fix the tracking, won't answer and expect miracles, it's fine to say so and leave the account in good shape.

## What should a client pay you?

Not strictly an AI question, but AI makes it urgent. If you charge by the hour and get twice as fast, you've just cut your own salary.

For orientation, the agency OuterBox lists $500 to $2,000 a month as typical for clients with $1,000 to $5,000 in ad spend. It's a company that sells this service, so it's not a neutral study. But it's a useful range, and the work you leave out (reading, checking, thinking) is still what they pay for. A flat fee for each client fits that better than hours.

## When AI is the wrong helper

- **You've got two clients.** Then open the two accounts. A system for two clients is a hobby.
- **A client's contract forbids it,** or their data is sensitive. Health, law, children. Ask first, and take no for an answer.
- **You don't know the platform yet.** AI makes a good media buyer faster. It makes a beginner faster at things they can't judge, with a client's money.

## 12 tools for several clients

I read the agency pages and help docs for these. I haven't run clients through any of them. Prices are per month, for paying monthly, unless I say so.

::: names
:::

## Where the clients live

::: tool notion
best: The client files
how: One page per client, same headings, and a line in "history" every Friday
It has nothing to do with ads, and I'd set it up first. Six pages with the same headings, and your AI app can read them through a connection.
A folder of documents does the job too. What counts is that it's in one place and that you update it. An old file is worse than none, because the AI believes it.
+ Free for one person
+ The same shape for every client
- Needs a bit of discipline on Fridays
- Won't tell you when a file's out of date
overall: Overall, the cheapest upgrade in this post.
:::

::: tool adkit
best: One project per client, with its own rules
how: Vet and accountant on "drafts only", candle shop on "publish"
In AdKit, a client is a project. Its accounts, ads, drafts and competitors stay in there. For each one you decide what the AI may do: look, draft, or publish.
I like that for Tess, because clients differ. The candle shop wants speed. The accountant wants to be asked about commas.
Multiple Projects is $97, or $49 a month if you pay for the year, and it doesn't count accounts or people.
New projects start with publishing switched on, so change that first.
+ Drafts wait in a queue
+ Rules that fit each client
- No Amazon or Snapchat
- Seven days isn't long to test it with six clients
overall: Overall, the best fit for Tess, I think.
:::

::: tool opusg
best: Asking one question about all clients
how: The Monday round, across every account at once
You connect your Google manager account once, and it's all there. On the Agency plan, for $99, the number of clients doesn't matter.
It also handles search terms and blocking, and most of a freelancer's Google time goes into that. You can send clients a PDF with your name on it.
The accounts sit next to each other in one list, though. So be strict about habit number two.
+ The same price for six clients or sixteen
+ Strong on Google searches
- No separate room per client that I could find
- Doesn't make pictures
overall: Overall, great for the round. Keep your client names clean.
:::

::: tool insightfulpipe
best: Letting a helper into two clients and no others
how: A summer intern who can read the piano school and the dog hotel
At some point Tess goes on holiday. InsightfulPipe lets her give somebody a login that opens exactly the clients she picks, and only for the actions she picks.
Growth is $89.99 for 35 accounts and six people. Starter is $29.99, but it stops at eight accounts, and she's got ten.
+ Very fine control over who sees what
+ Dangerous actions start switched off
- Changes to live ads count at once
- Setting up all the switches takes a while
overall: Overall, for the day when you're not alone anymore.
:::

::: tool hypd
best: Clients with strict data questions
how: Showing the accountant the log before he asks for it
HYPD keeps every client in a separate box, on servers in the EU. Accounts are read-only until the owner opens them for changes, one by one. And the log of who approved what can't be edited, not even by you.
You can save each client's goals in there as well.
Pro costs $119.99 and covers 50 accounts and three teammates.
+ Clean separation
+ A log you can show to anyone
- More than a freelancer with easy clients needs
- Not much for TikTok
overall: Overall, take it if one of your clients has a legal department.
:::

## Doing the work

::: tool mango
best: Freelancers whose clients never send pictures
how: "Something with snow", as three pictures and one paused campaign, before Thursday lunch
Punchy Mango covers ten ad platforms from Claude, ChatGPT or Cursor (now Grok Build), and makes images, video and voice as well. You see the price of a picture before it's made. For a client like the candle shop, that's a whole step you don't have to buy somewhere else.
Every ad account has its own daily limit, which starts at $50 and can't be raised by the AI. With other people's money, I sleep better like that.
Now the reason it isn't for everyone here. There's one login, and no roles, no client portal and no reports with your logo. The accounts aren't put into client folders, so you need the naming habits from above. It also can't block searches on Google, so Tess would do that somewhere else.
Ten accounts fit the $99 plan exactly. The kayak people's TikTok would be number eleven.
+ Makes the ads and the campaign
+ A limit on each client's account
- One person only
- No client reports
- No search terms on Google
overall: Overall, good for a solo freelancer with small clients. With a second person in the team, look at AdKit or InsightfulPipe.
:::

::: tool adloop
best: Freelancers who only do search
how: Sending the vet a list of every change from last month
AdLoop gives each client their own accounts, budget limit and change log. When someone asks "what am I paying you for?", you send the log.
You confirm a change by clicking, so a tired "yes" in the chat isn't enough. I like tools that know I'm tired.
It does Google, Microsoft and Reddit, with LinkedIn for reading. Four of Tess's clients are on Meta, so it'd only cover half.
+ A log per client
+ Careful by design
- Nothing for Meta
- $129 for unlimited clients is steep for six
overall: Overall, lovely for a search specialist.
:::

::: tool trueclicks
best: Checking everyone's Google Ads for free
how: Ten minutes on Monday, sorted by what costs the most
All clients together need to stay under $50,000 a month in ad spend. Tess is at $7,700 with Meta included, so she pays nothing, and gets every check on every account.
It finds the dull stuff you'd miss by client number five. A dead page. A budget that's gone by noon.
+ Unlimited accounts, zero dollars
+ Finds problems in the quiet clients
- Google and Microsoft are the main thing
- Your helper needs an email address at your domain
overall: Overall, a free assistant with a checklist. Take it.
:::

::: tool adpulse
best: Keeping ten budgets on track
how: One monthly number per client, over Google and Meta together
"We said $1,800, why did you spend $2,140?" is an email you only want to get once. Adpulse watches the monthly budgets and can spread one client's money over several platforms.
It costs $33 a month for up to $3,000 in ad spend and grows from there, so check the step for your total.
+ Every client's budget on one screen
+ Unlimited people
- Gets more expensive when your clients grow
- Not a chat, so it's another place to log in
overall: Overall, worth it once you've got more budgets than fingers.
:::

::: tool optmyzr
best: Bigger clients with a second pair of eyes
how: I suggest, the senior approves, and the client never sees a surprise
Optmyzr is professional software for search ads, with rules, reports and a lot of history. If you use it with ChatGPT or Claude, the AI can only *ask* for a change. A person decides.
The price goes with your ad spend, and there's a slider on their site. For $7,700 with a piano school in it, I think it's too much machine.
+ Nobody can change things alone
+ Deep on Google
- Priced for larger accounts
- Takes time to learn
overall: Overall, for when your clients have five-figure budgets.
:::

## Telling the clients

::: tool swydo
best: Reports that go out by themselves
how: One page, three numbers, on the first of the month
Swydo builds a report once and sends it every month. It can put Google and Meta into one number, so the kayak rental sees what a booking costs and not two versions of it.
Write the two sentences at the top yourself. That's the part clients read.
Pro starts at $62 a month if you pay for the year.
+ Saves the worst day of the month
+ One number across platforms
- Doesn't change anything in the ads
- A sheet and an AI chat can do a simple version
overall: Overall, a gift to yourself at around six clients.
:::

::: tool lemonado
best: Clients who want a place to look
how: A link for the dog hotel, so it stops asking for screenshots
With Lemonado, every client gets a page with your brand, where they can see results and leave comments. Behind it, each client is a separate workspace with separate permissions.
But agency mode is part of the $799 plan, for up to 20 clients. For Tess that's $133 per client. The piano school pays $600 for its *ads*.
+ The cleanest separation in this list
+ Clients can help themselves
- Only makes sense with bigger fees
- Credits can run out
overall: Overall, something to look forward to.
:::

## What I'd use as Tess

**Notion** for the files, **TrueClicks** for the Google checks, and **AdKit** for the rest, with different rules for each client. That's under $100 a month for six clients, and nobody gets mixed up.

- If the clients are mostly on Google, take **Opus Growth**, or **AdLoop** if it's search only.
- If clients never send you material and you work alone, take **Punchy Mango**.
- If you've got a helper, take **InsightfulPipe**.
- If someone's lawyer will read this, take **HYPD**.
- If the end of the month hurts, take **Swydo**.

If you're choosing a connection for a team and want to compare the price per client, I did that math in the [MCP servers for agencies](/blog/best-mcp-servers-for-marketing-agencies) post.

My feeling is that clients will soon have their own AI looking at the same account, asking you questions at midnight. That's fine by me. It'll ask why the budget went up by 25%, and you'll have a file with the answer.

Start with one page, for your most complicated client. You know which one it is.
