---
title: 13 best MCP servers for making images and video in 2027
keyword: best mcp server image video generation
kind: Best tools
live: 2027-03-09T09:02:00Z
desc: 13 MCP servers that let Claude, ChatGPT or Cursor make images and video, with the address to paste, who pays for each picture and what each one does best.
---
Claude can write you a shot list, a script, and a very moving paragraph about a sandwich. Ask it for a photo of the sandwich, and you'll get a description of a photo of the sandwich.

That's the gap an image and video server fills. You connect one, and the chat you're already in can suddenly make the thing instead of talking about it. No second tab, no copying a prompt from here to there, no downloading `output_final_4.png` and uploading it again.

I got curious about how many of the AI image and video companies have their own official server now, and it turns out to be nearly all of the big ones. So choosing got harder. They look the same from the outside (paste an address, sign in, ask nicely), and they're quite different once you see what's behind the address.

Below you'll find what these servers can do, the money part nobody mentions first, and 13 of them sorted by the job. I read each company's setup page and price list for this. I didn't generate the same sandwich 13 times to compare, so when I say what one is good at, I mean what it's built for.

Hungry? Let's go.

## What an image and video MCP server does

MCP is a shared plug for AI apps. The company runs a server, you give your AI app the address, and the app gets a list of new tools: "make image", "animate image", "remove background" and so on. Your AI decides which one to use when you ask for something.

The pictures aren't made by Claude or ChatGPT. They're made by the company behind the server, on your account there. Which leads straight to the money.

## Who pays for the sandwich?

You do, and in one of three ways:

- **From a plan you already have.** HeyGen, Runway, Recraft and Higgsfield take credits from your normal subscription. Lovely if you're a customer already.
- **Per picture or per second.** fal, WaveSpeedAI and Replicate have no monthly plan to buy. You load some money and it goes down.
- **From a different pocket than you thought.** Krea uses your plan's units if you sign in through the browser, and a separate API balance if you connect with a key. Read that line twice.

An AI in a chat is also generous with your money. "Try a few versions" can mean three or eleven. So I'd start each session with something like this:

::: prompt Put this at the top of every image or video chat
Use only [name of the server] for this.
Before you make anything, tell me which model you'd use, how long or how big the result is, and what it will cost.
Make one version. Wait for me to say yes before you make another.
Keep the product exactly like my photo: same shape, colors, label and text. If you can't, say so.
:::

fal says something honest about this on its own setup page. A prompt like that asks the assistant to wait, but it isn't a lock on their side. The lock is how much credit you load.

## What I looked at before picking

- **Is it official?** For most of these names there are also hobby copies on GitHub. I only took the company's own server.
- **Do you sign in, or paste a secret key?** Signing in through the browser is easier and safer.
- **Can it start from your photo?** For ads, that matters more than anything else.
- **Can you find the result again?** A link that disappears with the chat isn't much of a library.

One practical thing. In ChatGPT, adding a server by its address is for Business, Enterprise and Edu on the web, according to OpenAI. But several companies below have a plugin in ChatGPT's directory, and that opens on every plan. Claude's free plan lets you add one custom connector, so choose well.

## 13 best MCP servers for images and video

Here they are:

::: names
:::

## A whole shelf of models behind one address

::: tool fal
best: Trying many different models without a subscription
how: Asking it to compare two models on price before making anything
fal is a warehouse of image, video and audio models, and its server opens the door to all of them. Your AI can look for a model, read what it needs, check the price, upload your picture and run it.
Say you want your sandwich to rotate slowly for six seconds. You don't have to know which video model is good at slow rotation this month. You ask for three candidates with prices, and choose.
The address is `https://mcp.fal.ai/mcp-relay`, and there's a plugin for ChatGPT and for Cursor. If you find an older guide with an API key in it, skip it. They've moved to a browser sign-in.
+ A huge choice of models
+ You can ask for the price first
+ No monthly plan
- So many models that you need an opinion
- It's a supplier, so there's no friendly studio to browse around in
overall: Overall, this is the first one I'd connect if I liked to experiment.
:::

::: tool wavespeed
best: Knowing the price before the video exists
how: Letting it estimate a ten second clip at two sizes
WaveSpeedAI is a close cousin of fal. Images, video, audio and 3D, lots of models, pay for what you use. What I like is that asking for a price is its own separate tool. For models where length and size change the cost, it works out the estimate from your settings.
One catch to know: the online version can't see files on your computer, so it works with a public link to your photo or a temporary upload. The local version, which you start with a command, takes files straight from a folder.
+ Real price estimates
+ Several models at low prices per second
+ Sign in with the browser or a key
- Local files take an extra step online
- You'll meet a lot of model names
overall: Overall, a good one for people who read the bill before the menu.
:::

::: tool replicate
best: Developers who want odd and open models
how: Looking for a model that does one weird job, like restoring an old photo
Replicate hosts models from companies and from hobbyists, so there's a model for things you didn't know had a name. The server covers everything its normal API can do: search, compare, run, and fetch the result.
You start at mcp.replicate.com and hand it an API key on the way in. Prices are set per model. Some charge per second of video, others for the computer time, and the second kind is hard to guess in advance.
+ Unusual models you won't see elsewhere
+ Can run in the cloud or on your machine
+ Nothing to subscribe to
- Needs an API key
- Costs vary a lot from model to model
overall: Overall, wonderful for tinkerers and a bit much for a Tuesday ad.
:::

::: tool krea
best: A team that shares one pot of credits
how: Connecting it to the shared workspace and not to my own
With Krea you sign in and pick a workspace, and that choice decides who pays and where uploads are kept. For a small team that's really practical. Pick the wrong one and your holiday pictures are paid for by the marketing department.
It makes images, video, 3D and audio, and improves pictures you already have. ChatGPT has an address of its own there, so files you attach in the chat are passed along properly.
Pictures from the free plan can't be used commercially, so an ad needs at least Basic at $9 a month.
+ You choose which workspace pays
+ Attached files work in ChatGPT
+ 100 free units a day for practice
- No commercial use on Free
- Two balances, one for sign-in and one for keys
overall: Overall, a sensible pick for two to five people making things together.
:::

## Ads from start to finish

::: tool higgsfield
best: Ready-made recipes for ads
how: The resize recipe for one picture in three shapes
Higgsfield's server comes with shortcuts for whole jobs. One resizes a still ad for square, tall and vertical. Another translates ads, another builds a creator-style clip, and there's one that adds sound effects to a finished video.
There's even a recipe that looks at your Meta ads, finds the video with the cheapest sales and makes a version with a new opening. That's a clever idea. I'd write "ask me before you change anything in my ad account" in there, like their own example does.
Everything you make costs credits, on every plan.
+ Shortcuts for full jobs and not only single pictures
+ A plugin for ChatGPT
+ Images, video, sound and 3D together
- Unused credits expire each month
- The good recipes can eat a small plan quickly
overall: Overall, the most ad-minded of the big studios.
:::

::: tool creatify
best: Turning a product page into a video ad
how: One link, one 15 second video, three different openings
You give Creatify a product link, and it reads the page, takes the real photos and the logo, and makes a short video ad from them. Runway's examples start from a product page too, but Creatify is built around it.
What I'd use it for is hooks. Its examples include taking a finished ad and changing just the first two seconds, three times. That's how you find out what makes people stop, without wondering if it was the music.
It works with ChatGPT, Claude, Grok, Cursor and others, and they say the free plan is enough to connect.
+ Starts from a link
+ Changes one part and keeps the rest
+ Made for ads
- Less useful for anything that isn't an ad
- Check each label it draws against the real one
overall: Overall, the quickest road from shop page to video.
:::

::: tool mango
best: Making the ad and putting it in the campaign from the same chat
how: Two pictures and one short video, then a paused campaign with the best of them
Punchy Mango is an agent for paid ads that happens to have a studio inside. It makes pictures, video and voice with 29 AI models and shows the price before it starts. The other half is where it differs from this list: the same connection can place the finished ad in a campaign on Meta, TikTok, Pinterest and others. It'll be paused, and nothing is sent without your yes.
As a pure image tool it has limits. Pictures come in four shapes (1:1, 4:5, 9:16 and 16:9), so there's no tall 2:3 pin. You also can't train a model on your own products like you can with Ideogram.
On the free plan you get $1 of credit, once. That's a taste, not a content calendar.
+ Creative and campaign in one connection
+ Price first, every time
+ Voice too, for the ads that need talking
- Only four picture shapes
- Not worth it if you don't run ads
overall: Overall, good if the picture is only step one and you'd like to skip the download folder.
:::

## Mostly video

::: tool runway
best: Short films and commercials with several shots
how: Describing five shots in the same light, and asking for a plan first
Runway wants to be handed the entire idea. A commercial for a coffee pot, a parody, a clip where every shot has the same light. It picks a model for you and returns a finished video with sound.
Your generations use the Runway plan you have, and results land in your Runway library, so they're easy to find again. The free plan has 125 credits, once. After that it's $15 a month for Standard.
+ Thinks in scenes and not single clips
+ Everything is saved in your library
+ Works in ChatGPT, Claude and Cursor
- Ambitious prompts cost ambitious credits
- Overkill for a plain product shot
overall: Overall, for the days when you feel like a director.
:::

::: tool heygen
best: A person talking to the camera
how: One script in English, then the same one in Spanish
HeyGen makes presenters. You bring the script, or let your AI write it, and an avatar reads it out. The server lets you choose an avatar, start the video and ask how it's going. There's also a video agent that does the script and the scenes by itself.
It's available on every plan and uses that plan's credits. On the free one that's three videos a month, with a watermark, so an actual ad needs Creator at $29.
Tell your audience it's an avatar where the platform asks for it. People are fine with it. They're less fine with finding out later.
+ Good at talking heads
+ No key and no extra bill
+ A plugin in ChatGPT
- Free videos have a watermark
- Everything starts to look like a presenter if you only use this
overall: Overall, the one for explainers, training and "hi, I'm Anna from" videos.
:::

::: tool invideo
best: Editing footage you already have
how: Handing it my shaky clips and asking for a 30 second teaser
This one surprised me. invideo gives your AI an actual editing timeline. You get a link, and you watch cuts and titles appear under a cursor with the agent's name on it. Then you grab the same timeline and fix what it got wrong.
It can match colors between clips, put the music lower under a voice, add captions and turn a wide video into a tall one. You can also export a project for Premiere Pro, Final Cut Pro or DaVinci Resolve, which I haven't seen from anybody else here.
+ Edits real footage
+ You can take over at any moment
+ Exports to professional editors
- Starts at $20 a month
- More to learn than "make me a clip"
overall: Overall, the pick for people with a phone full of real videos.
:::

## Mostly pictures, words and sound

::: tool ideogram
best: Pictures with text in them, and big batches
how: Twelve sale posts with the same font and colors
Ideogram has always cared about letters, so posters, prices and headlines are its home. The server can also handle up to 500 prompts in one request, edit and resize pictures, make SVG files, and train a model on photos of your own products.
Say you sell 20 candles. You could train it on them once, and stop explaining the jar in every prompt.
It lists its prices per picture on the page, starting under a cent for the fastest option. Partner models and a few video models are in there as well, all billed in the same credits.
+ Text you can read
+ Large batches
+ Learns your products
- The quality you want costs more than the lowest price
- Video is a side dish
overall: Overall, my choice for anything with a discount written on it.
:::

::: tool recraft
best: Logos, icons and vector files
how: Turning a blurry logo into a clean SVG
Most image tools give you pixels. Recraft gives you vectors as well, which means a logo that stays sharp on a business card and on a truck. The server has 24 tools: make, edit, erase, swap the background, enlarge, and turn a picture into an SVG.
You can also make a style out of a few example images and use it again. That's how ten illustrations end up looking like one person drew them.
Mind the free plan. Its pictures are public and not for commercial use. Basic is $12 a month.
+ Real vector files
+ Styles you can use again
+ Same prices as on its website
- Video is limited to animating a picture
- Free pictures are public
overall: Overall, a designer's tool that behaves well in a chat.
:::

::: tool elevenlabs
best: Voice, music and sound for your video
how: A voiceover first, and the pictures cut to fit it
You know ElevenLabs for voices. Its server does speech, sound effects and music, and by now images and video too. Each result lands on a canvas you can open, change and run again.
Watch out for one thing. The ElevenLabs connector in Claude's own directory is a smaller version that can't make images, video or music. To get everything, add `https://api.elevenlabs.io/v1/mcp` as a custom connector.
The free plan has no commercial license. Starter, at $6, does.
+ The strongest audio on this list
+ Results stay on an editable canvas
+ Low starting price
- Two versions of the connector, and the easy one does less
- Pictures aren't what it's known for
overall: Overall, silent videos are fine. This is for the other kind.
:::

## One, two or five?

One, to start with. Every server adds a pile of tools, and an AI with 80 tools and three ways to make a cat picture will sometimes choose the strange one.

- **"I want to try everything":** fal, or WaveSpeedAI if price is your first question.
- **"I make ads from a shop":** Creatify for product links, Higgsfield for the recipes.
- **"I also run the ads":** Punchy Mango.
- **"Someone should talk":** HeyGen, or ElevenLabs when only the voice matters.
- **"I've got footage":** invideo.
- **"It needs words on it":** Ideogram. For a logo, Recraft.
- **"I'm making a tiny film":** Runway.
- **"There's a team":** Krea.
- **"I like GitHub on a Sunday":** Replicate.

If I was allowed two, I'd take one model shelf (fal) and one specialist for the thing I make every week. That covers a lot of sandwiches.

And before you upload a customer's face, a client's unreleased product or somebody else's logo, look at what the company says about using your uploads. An address that's easy to paste is also easy to paste things into.

If you want to compare the video models themselves, I have a list of [tools with several AI video models in one place](/blog/best-tools-for-using-several-ai-video-models-in-one-place).

I think picking a model will soon feel as strange as picking which power plant makes your electricity. You'll ask for a picture, something will choose, and it'll be fine. What won't go away is knowing what the picture is for. A server can't tell you that your sandwich looks better cut in half.

So cut it in half, take one honest photo of it, and give that to your AI. It's a much better start than a paragraph.
