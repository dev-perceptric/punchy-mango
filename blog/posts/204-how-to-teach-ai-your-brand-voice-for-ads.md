---
title: How to teach AI your brand voice for ads
keyword: teach ai brand voice ads
kind: How to
live: 2027-03-04T03:24:00Z
desc: Teach AI your brand voice in seven steps: collect examples, write a one-page voice file, adapt it to ad formats and test it. Plus 12 tools compared.
---
Most ads written with AI sound alike because the instructions behind them are alike. "Friendly but professional" describes thousands of companies, so an assistant that receives only those words falls back on its usual phrases.

AI copies a voice from examples and from rules that can be checked. If you give it real sentences, a list of words to avoid and a few before-and-after pairs, the drafts need far less editing.

This guide explains how to build a one-page voice file, adapt it to the limited space of an ad, test the result and store the file where your AI app reads it. At the end, you'll find 12 tools for the different stages. The descriptions rely on what each company published on its website and in its documentation in December 2026.

## What you need before you start

- **Access to old texts:** customer emails, product pages, posts, packaging and invoices. Around 25 sentences are enough.
- **An AI assistant:** the prompts below work in Claude, ChatGPT or a similar app.
- **A list of facts:** prices, delivery times, guarantees and claims you're allowed to make.
- **One person who decides:** someone has to say whether a sentence sounds like the company. If three people vote, the result is usually a compromise.

The examples in this guide use a made-up paint company that sells twelve colors online at $58 a can.

## Step 1: Collect real sentences

Don't begin with the brand book or the slogans. Look for places where somebody wrote quickly and answered a real question:

- replies to customer emails, especially to complaints
- social posts that did well
- product descriptions, packaging and order confirmations
- the founder's own explanation of the product, written down from a call or voice message

Choose 20 sentences that represent the company well. Then choose 5 published sentences that don't. The second group matters as much as the first, because it shows the AI where the voice ends.

For the paint company, a good example from a delivery email could be: "Your paint is still in Ohio. We're sending a new can today." A bad one could be: "We apologize for any inconvenience this may have caused." Both deal with the same problem, and the difference between them is exactly what the AI has to learn.

Remove names, addresses and order numbers before you paste anything into an AI tool.

## Step 2: Turn the examples into rules

Ask the assistant to describe what it sees, and forbid general adjectives. Words such as "bold" or "authentic" can't be checked. "Sentences are shorter than 12 words" can.

::: prompt Describe our voice
Below are 20 sentences that sound like our company and 5 published sentences that don't.

GOOD: [paste]
BAD: [paste]

Describe the voice so that a new colleague could copy it.
- Don't use adjectives such as friendly, bold, authentic or professional.
- Only write rules that can be checked: sentence length, word choice, how we give bad news, how we state a price, when we use humor.
- Quote one GOOD sentence as evidence for each rule.
- List 5 things the BAD sentences do that the GOOD ones don't.

Then ask me up to 5 questions about anything that's unclear.
:::

Read each rule critically. If the assistant claims that you never use exclamation marks, but you do in birthday emails, correct it.

## Step 3: Write a one-page voice file

Keep the file to one page. A short file is easier to maintain, and people actually read it. Use these seven sections:

1. **Speaker:** who is talking and to whom. Example: "The two owners, talking to people who paint their own home."
2. **Six rules:** the most reliable ones from step 2, written as instructions.
3. **Words we use:** for example can, wall, color, two coats.
4. **Words we avoid:** for example curated, premium, transform, palette, discover.
5. **Five before-and-after pairs:** a typical advertising sentence and your version of it.
6. **Facts:** price, coverage, delivery and what the product doesn't do.
7. **Exceptions:** topics that need a neutral tone, such as allergies, refunds and accidents.

The before-and-after pairs have the greatest effect, because the AI sees what was changed. For the paint company:

| Typical ad sentence | The company's version |
|---|---|
| Our premium formula ensures exceptional coverage. | Two coats cover most walls. |
| Discover our curated palette of modern hues. | We have twelve colors. |
| Enjoy fast and reliable shipping. | Order by noon and it ships today. |

::: prompt Create the voice file
Turn the results of this chat into a voice file of no more than one page.

Use these headings: Speaker / Six rules / Words we use / Words we avoid / Five before-and-after pairs / Facts / Exceptions.

Write rules as instructions, for example "State the price in the first two lines". For the five pairs, take a typical advertising sentence about [product] and rewrite it in our voice. Mark every fact you're not sure about with [CHECK].
:::

Correct the pairs by hand. If the AI wrote them and you accept them without changes, the file teaches the AI its own style.

## Step 4: Adapt the voice to each ad format

A voice that works in an email may not fit into an ad. A headline in Google's responsive search ads holds 30 characters and a description 90. LinkedIn recommends about 150 characters of intro text before it's shortened. Decide what remains of your voice in each format and add one line per channel to the file:

- **Google Search headline:** one fact in plain words, no humor. "Wall Paint in 12 Colors" has 23 characters.
- **Meta primary text:** the main point in the first 125 characters, because longer text can be cut off. The voice shows in the word choice, and the price appears early.
- **LinkedIn:** the same rules, with more numbers and less humor for professional buyers.
- **Video script:** spoken sentences. Read them aloud and remove anything a person wouldn't say.

Check that every ad still contains a reason to buy. A text can match your voice and leave out the price or the problem the product solves.

## Step 5: Test the result without knowing the author

After an hour with the file, you'll have trouble judging it. Use a small blind test instead:

1. Take three real sentences from your company and three from the AI on similar topics.
2. Mix them and remove any hints about the source.
3. Ask three colleagues or loyal customers which sentences the company wrote.
4. Ask what gave the others away.

If people identify all the AI sentences, their reasons are your missing rules. A common answer is that AI lists three things in a row or ends with a general statement. Add this to the file and repeat the test. If people can only guess, the file is good enough to use.

You can also have the assistant review its own ads:

::: prompt Review ads against the voice file
Here's our voice file: [paste or attach]
Here are 8 ads: [paste]

Check each ad against the file and mark it keep, fix or delete.
- For fix, quote the exact words that break a rule, name the rule and rewrite only those words.
- For delete, give the reason in one sentence.
- List every claim that isn't in the Facts section.

Don't change ads that already follow the rules.
:::

## Step 6: Store the file where the AI reads it

A voice file only works if it's part of every request. There are three common options:

- **A project in your AI app:** in Claude, add the file to a project and every chat in that project can use it.
- **A skill:** Claude can load a set of instructions by itself when a task matches. This suits teams that write ads in different projects.
- **A shared document:** keep the file in a tool such as Notion and connect it to the AI app. Everyone then works with the same version.

Dedicated writing platforms have a separate field for brand voice. Paste the rules and pairs there, not only a description. Whichever option you choose, keep one master copy with a date, so that nobody works with an old version.

## Step 7: Keep the file up to date

Set a reminder every three months. Add one good sentence that a person on your team wrote recently, and remove an example that no longer fits. Update the facts whenever a price or delivery time changes.

Between those reviews, correct the file and not only the ad. If a word you never use appears in a draft, add it to the list of words to avoid.

## Common problems and fixes

- **The ads still sound generic:** the file probably contains descriptions without examples. Add more before-and-after pairs.
- **The voice disappears in long chats:** start a new chat in the same project, or ask the assistant to read the file again before it continues.
- **Every ad has the same structure:** the AI copies the pairs too closely. Use pairs with different sentence lengths and arguments.
- **The AI invents facts:** tell it to use only the Facts section and to mark missing information.

## 12 tools for building, using and checking a brand voice

::: names
:::

## Tools for finding your voice

::: tool notebooklm
best: Finding typical sentences in a large collection of old texts
Gemini Notebook, called NotebookLM until recently, is Google's research assistant for your own documents. You upload files or add links, ask questions, and get answers that are based on those sources.
For a brand voice, it shortens step 1. Put support replies, newsletters and posts into one notebook and ask how the company explains a delay, or which expressions come up again and again. Each answer points to the place in the source, so you can copy the original sentence and not a summary. A free notebook holds up to 50 sources.
* **Cited answers:** link each finding to the passage it came from.
* **Mixed sources:** combines documents, websites and pasted text in one notebook.
* **Source summaries:** give an overview before you ask detailed questions.
+ **Real wording:** you collect sentences your team wrote, with proof of where they appeared.
+ **No cost to start:** the free version is sufficient for a small archive.
+ **Clear data policy:** Google says individual uploads aren't used for training unless you share feedback.
- **Analysis only:** you'll write the ads in another tool.
- **Preparation needed:** personal details must be removed before you upload customer emails.
overall: Use Gemini Notebook if you have hundreds of old texts and don't know where to start. With only a few pages of material, you can paste them directly into Claude.
:::

::: tool pomelli
best: A quick outside view of how your website sounds
Pomelli is an experiment from Google Labs, made for small businesses. It reads your website, builds a profile with your colors, fonts, images and tone, and uses that profile to suggest campaign ideas and visuals you can download.
In this process, its profile is most useful as a check. Enter your address and compare Pomelli's description of your tone with the rules you wrote in step 2. A description that fits any company in your industry means that the voice isn't visible on your website yet. Update the site first, because other tools, such as Holo, also learn from it.
* **Brand profile:** summarizes tone and visual identity from a web address.
* **Campaign suggestions:** offers themes that match the profile.
* **Matching visuals:** creates images in your colors with short texts.
+ **Fast:** you don't have to prepare documents or write a prompt.
+ **Free for now:** there's no charge while it's a Labs experiment.
+ **Text and design together:** both follow one profile.
- **Limited source:** it only sees what's on the website.
- **Uncertain availability:** Google offers it in selected countries and can change it at any time.
overall: Pomelli is a useful first look for small companies without brand guidelines.
:::

## Tools for writing in your voice

::: tool claude
best: Developing the voice file and writing ads with it
Claude is a general AI assistant from Anthropic for the web, desktop and phone. It reads files, writes and edits text, and connects to other apps.
Claude covers steps 2 to 6. You can discuss each rule, have it create the voice file and save the result in a project. If you work across several projects, turn the file into a skill, which Claude loads when a request matches. You can also correct single words and explain why, which works better than choosing from a list of tones. Unlike Jasper, Claude doesn't enforce rules across a company. Every person has to use the right project or skill.
* **Projects:** keep the voice file, facts and earlier ads together.
* **Skills:** store the instructions once for use in different chats.
* **Detailed feedback:** revises one sentence without rewriting the whole ad.
+ **Complete process in one app:** analysis, file, drafts and review.
+ **Flexible rules:** you decide what the voice file contains and how strict it is.
+ **Free plan available:** you can finish a first version before paying.
- **Rules can fade:** in long chats, words from your avoid list may return.
- **Usage limits:** the free plan can stop you in the middle of a longer session.
overall: Claude is the best starting point for individuals and small teams. Larger marketing departments that need central control should compare it with Jasper.
:::

::: tool jasper
best: Marketing teams that need the same rules for every writer
Jasper is an AI platform for marketing departments. It produces campaign texts, articles and localized content, and offers agents for recurring marketing work. Brand information is stored centrally in a layer called Jasper IQ.
That layer holds the brand voice, style guide, audience profiles and product knowledge, and Jasper applies it to each output. You could enter the rules from your voice file under style, the facts under product knowledge and the examples under Brand Voice. The Pro plan costs $69 a month, or $59 when billed yearly, and includes one seat and two brand voices. More brands or users mean the Business plan, which has a custom price.
* **Brand Voice:** learns from sample texts and applies the style to new content.
* **Style guide:** stores spelling, terms and formatting rules.
* **Product knowledge:** gives every writer the same approved facts.
+ **Central control:** rules don't depend on each person's prompt.
+ **Fewer factual errors:** approved product information is part of each request.
+ **Localization:** supports content in 27 languages under one set of brand rules.
- **High price for one user:** a general assistant with a voice file costs less.
- **Two voices on Pro:** agencies with several clients will need Business.
overall: Jasper is worth the price when several people write for one brand and consistency is a recurring problem. For a single writer, it's more system than necessary.
:::

::: tool copyai
best: Teams of up to five who want to share one brand voice
Copy.ai is an AI platform for marketing and sales. Large companies use it for account research, outreach and content processes. Smaller teams can use the Chat plan, which gives access to models from OpenAI, Anthropic and Google.
To set up a voice, you paste example texts, let Copy.ai analyze them and edit the description it produces. Facts go into the Infobase, a shared library that you can refer to in a request. The Chat plan costs $29 a month for five seats, so a small team pays less than with Jasper. Confirm before buying that Brand Voice is included in the plan to the extent you need, because the website mainly describes the enterprise offer.
* **Brand Voice analysis:** creates an editable description from your samples.
* **Infobase:** stores product details and company information.
* **Choice of models:** lets you compare how different models handle the same voice.
+ **Low cost per person:** five people work with one plan.
+ **Editable result:** you can correct the analysis before the team uses it.
+ **Unlimited words in chat:** long drafting sessions don't raise the bill.
- **Enterprise focus:** advanced functions require a conversation with sales.
- **No ad checks:** character limits and ad policies remain your responsibility.
overall: Copy.ai suits small teams that want a shared voice without a price per seat. If you work alone, choose an assistant such as Claude.
:::

::: tool hyperwrite
best: People who write the ads themselves and want suggestions
HyperWrite helps you write in its own document editor or, through a Chrome extension, on other websites. It completes sentences while you type, rewrites passages and offers a large library of small writing tools for different tasks.
Its approach differs from the rest of this list. You remain the writer, and the AI suggests how a sentence could continue. You can create personas with your personal style, for example one for customers and one for trade buyers. Premium costs $16 a month when billed yearly and includes 250 AI messages and three personas.
* **Autocomplete:** suggests the next words in the browser.
* **Personas:** store different writing styles for different readers.
* **Rewrite tools:** shorten or rephrase a selected passage.
+ **You keep control:** each sentence starts with your own words.
+ **Works where you write:** the extension supports text fields in Chrome.
+ **Several styles:** Ultra raises the limit to ten personas.
- **No ad formats:** it doesn't check platform limits.
- **Message limit:** 250 a month can be tight for daily work on Premium.
overall: HyperWrite fits people who like to write but lose time on individual sentences. If you need 30 variations by the end of the day, Jasper or Claude is faster.
:::

::: tool holo
best: Owners who prefer to approve drafts instead of writing them
Holo is an AI marketing tool for founders and small companies. You enter your website, and it plans and creates ads, social posts, emails and blog articles in more than 99 languages. You review the drafts in a workspace.
Holo calls its brand profile DNA. It learns from your existing website and content, and then applies the style to new drafts. Judge the result with the blind test from step 5. Starter is listed at $20.33 a month with 125 creations, and discounts are common. There's no free trial, and the terms allow Holo to use submitted content for training.
* **Brand DNA:** derives style and visual identity from your website.
* **Workspace:** collects finished drafts for approval, editing or a new attempt.
* **Several channels:** uses the same style for ads, posts, emails and articles.
+ **Little preparation:** a web address is enough to begin.
+ **Regular output:** suggestions appear without a new prompt.
+ **Consistent across channels:** one profile covers paid and organic content.
- **No trial:** you have to pay before you can judge the voice.
- **Less control:** the learned style isn't a file that you can edit rule by rule and take elsewhere.
overall: Holo is suitable for owners who have no time to write and a website that already sounds right. Companies with strict brand rules need a tool with more control.
:::

## Tools for checking the voice

::: tool grammarly
best: Applying spelling, terms and tone rules wherever people write
Grammarly checks spelling, grammar, clarity and tone in browsers, documents and email programs. It serves individual writers as well as teams.
Use it for the parts of the voice file that can be checked automatically. A team can add its own style rules or upload a style guide, and suggestions then appear while people type. This works for product names, banned words and preferred spelling. The free plan covers spelling and tone detection. Pro costs $12 per person a month when billed yearly, or $30 month to month.
* **Style guide:** suggests your approved terms in place of others.
* **Brand tones:** show whether a text matches the tone you selected.
* **Clarity suggestions:** shorten long or complicated sentences.
+ **Automatic reminders:** writers don't have to look up each rule.
+ **Covers more than ads:** support and sales follow the same rules.
+ **Useful free version:** finds mistakes in finished ads at no cost.
- **Conventional suggestions:** short, informal ad lines may be flagged.
- **Doesn't create the voice:** you need to define the rules first.
overall: Grammarly is a good second line of defense for teams with fixed terms. It should follow your voice file and not decide it.
:::

::: tool anyword
best: Checking whether your own style is likely to perform
Anyword is a copywriting platform with performance predictions. It scores texts by channel, audience and goal, based on data from A/B tests. It works in its own editor or inside assistants such as Claude and ChatGPT.
After you've written an ad in your voice, compare it with a conventional version. If your version scores much lower, check whether the benefit, price or next step is missing. If the difference is small, you can keep the more distinctive text. Anyword states an accuracy of 82% for choosing the better of two versions, which is the company's own figure. Starter costs $49 a month and includes one brand voice, one seat and 50 predictions.
* **Performance prediction:** estimates which version will do better for an audience.
* **Personas:** adapt the text to the concerns of different customer groups.
* **Improvement function:** rewrites a weak passage and scores it again.
+ **Useful in discussions:** a score gives your team something besides taste.
+ **Works inside AI apps:** you can score text where you write it.
+ **Unlimited writing:** only the predictions are limited.
- **May favor common styles:** a high score isn't proof that the text sounds like you.
- **Own data costs extra:** learning from your past campaigns requires the Business plan.
overall: Anyword is helpful if you publish enough ads to compare versions regularly.
:::

## Tools for storing and publishing

::: tool notion
best: Keeping one current voice file for people and AI tools
Notion combines documents, databases and project pages in one workspace. Teams use it as an internal knowledge base, and AI apps such as Claude and ChatGPT can read its pages through Notion MCP.
Create one page for the voice file and link it from your campaign templates. When a rule changes, you edit that page and the next AI request reads the new version, as long as you tell the assistant to open it first. The free plan is made for individuals, and Plus costs $10 per seat a month.
* **Page history and comments:** show how a rule developed and why.
* **Notion MCP:** lets connected AI apps read and update selected content.
* **Databases:** organize approved ads by channel, product and date.
+ **One source for everyone:** people and AI use the same page.
+ **Works with several assistants:** you can change the AI app and keep the file.
+ **Free for one person:** enough for a founder or freelancer.
- **Not automatic:** the assistant must be told to read the page.
- **Needs an owner:** outdated pages are copied into new ads.
overall: Notion is a practical home for the voice file if your team already uses it. A single user can store the file directly in a Claude project.
:::

::: tool figma
best: Giving the text a consistent visual frame
Figma is a design tool that runs in the browser. Designers and marketers use it for layouts, templates and shared component libraries, including ad images in different formats.
A voice also depends on how the words look. Calm, factual copy loses its effect in a crowded layout with several badges. Create one template per ad format with your font, text sizes and maximum number of lines. The free plan is enough for a few templates, and a full seat on Professional costs $16 a month.
* **Text styles:** define fonts and sizes once for every template.
* **Components:** update a logo or button in all ads together.
* **Shared files:** let writers and designers comment on the same layout.
+ **Consistent appearance:** ads look related even when different people make them.
+ **Exact text:** no spelling errors caused by image generation.
+ **Free entry:** small companies can begin without a paid seat.
- **Design knowledge required:** someone has to build the first templates.
- **No opinion on copy:** it doesn't check tone or claims.
overall: Figma completes a brand voice for teams that make their own ad images. If you only run text ads, you can leave it out.
:::

::: tool mango
best: Moving an approved text into a campaign without rewriting it
Punchy Mango is an agent for managing and creating ads from ChatGPT, Claude or Cursor (now Grok Build). It works with Meta, Google, TikTok, LinkedIn, Pinterest, Snapchat, Reddit, Microsoft, Amazon and Apple, and can also generate images, video and voiceovers.
Because it runs in your AI app, it can use the voice file you saved there. You write and correct the ad in the chat, approve the final text, and Punchy Mango creates a paused campaign with it. It has no brand voice function of its own. Without a file in your project, it depends on whatever you write in the prompt.
* **Campaign creation from the chat:** uses the approved text for a new paused campaign.
* **Approval before each change:** shows what will be sent to the ad platform.
* **Image and voice models:** produce matching creatives and display the price first.
+ **No copy and paste:** the approved wording is what goes into the ad.
+ **Several channels:** one voice file can serve ten ad platforms.
+ **Free to try:** 15 tasks a month with one connected ad account.
- **No stored voice:** the rules have to come from your AI app.
- **Live Google ads can't be reworded:** check the text before you create the campaign.
overall: Punchy Mango is a sensible last step for small teams that already write in ChatGPT or Claude. For managing brand rules across a department, Jasper is the better fit.
:::

## Which tools do you need?

- **You work alone:** Claude and a one-page file cover most of the process.
- **You have a large archive:** begin with Gemini Notebook to find good examples.
- **You have no guidelines:** use Pomelli for a first description and correct it.
- **Several people write ads:** choose Jasper for central control or Copy.ai for a lower price, and add Grammarly for fixed terms.
- **You prefer writing yourself:** HyperWrite supports you while you type. If you'd rather approve finished drafts, look at Holo.
- **You publish from an AI app:** Punchy Mango turns approved texts into paused campaigns.

Start with the voice file before you pay for a platform. Every tool in this list works better with clear rules and examples, and you can take the file with you if you change tools. If you're still choosing a writing tool, see our comparison of the [best AI ad copy generators](/blog/best-ai-ad-copy-generators).

## FAQ

### How many examples does AI need to learn a brand voice?

About 20 good sentences and 5 bad ones are enough for a first file. Variety matters more than quantity. Include different situations, such as a product description, a complaint and a price.

### Can ChatGPT or Claude remember my brand voice?

Yes, if you store it. In Claude, use a project or a skill, and in ChatGPT, use a project or custom instructions. Don't rely on an earlier chat, because a new conversation may not include it.

### Should I train my own AI model on my texts?

For most companies, that isn't necessary. Current assistants follow a short file with rules and examples well, and you can change it within minutes. A custom model is only worth considering with a very large content volume and technical support.

### Is it safe to upload customer emails to an AI tool?

Remove names, contact details and order information first. Then check the tool's data settings and terms, since some companies use submitted content for training. For confidential material, use a business plan with a clear data agreement.
