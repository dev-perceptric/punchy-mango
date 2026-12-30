---
title: How to get clean text on AI ad images
keyword: clean text on ai images
kind: How to
live: 2027-02-24T20:49:00Z
desc: Why AI spells your ad wrong, when to let it draw the letters, when to type them yourself, how to fix one bad word, and 12 tools that help.
---
Rhubarb. Rhubrab. Rhuburb. Rhubbarb.

I'm fine, thanks. That's what a jam jar can look like after an AI has tried to write on it four times.

It's gotten a lot better, to be fair. A few years ago, every AI picture had letters like a doctor's prescription. Now a short headline usually comes out right. *Usually.* And if you're paying to show a picture to 10,000 people, "usually" is a terrible word.

OpenAI says about its own picture model that it can still have trouble with exact text placement and clarity. Ideogram, which is known for good text, writes that every extra word raises the odds of a typo. When the companies who sell it say that, I believe them.

So here's how I'd get the words right every time. The trick is to decide *who writes them*. Sometimes that's the AI, and often it's you, with a normal font, like it's 2015. I'll show you both, how to repair a single wrong word, and how to check a picture before it goes out. Then I've got 12 tools, sorted by how they handle letters.

## Three jars, one ugly word

The example is a jam company that I've made up, called Low Sunday. Their best one is rhubarb and ginger. They sell three jars for $24, and that's the ad: a picture of the jars, and the words

*Rhubarb & Ginger. 3 jars, $24.*

That's a mean little line. A word that nobody can spell, an "&", two numbers and a dollar sign. If it works with that, it works with "Summer sale".

## First question: does the text belong to the scene?

There are two kinds of words in a picture, and almost everybody mixes them up.

**Words that are part of the world.** The label on the jar. Chalk on a board in a farm shop. A note that's stuck to the fridge. They have light on them, they bend, they're a bit crooked. Here the AI should draw the letters, because a font on top would look fake.

**Words that lie on top of the picture.** The headline, the price, "until Sunday". They need to be sharp, straight and correct, and you'll want to change them next week. Those should be typed, with a real font, on their own layer.

If you only remember one thing from this post, take that one. **Scene words get drawn, ad words get typed.** Half of the ugly text I see in AI ads is a price that somebody asked the AI to paint.

## Should there be words on it at all?

A quick check, since the cleanest text is no text.

- **Google:** for display ads, Google asks you not to put text over the picture, because your headline is added next to it anyway. Text that's really in the photo, like on a sign, is allowed. Performance Max takes pictures with text, but it'd like at least one without in every shape.
- **Shopping ads:** no price and no "sale" on the main product picture. It gets rejected.
- **Meta:** text on the picture is fine. Their advice is a clean font, big enough, with good contrast, not too many messages, and away from the edges.
- **Pinterest and Snapchat:** a short line helps, as long as it's readable at the size of a playing card.

So for Google, Low Sunday uses the jars without a word. And the label on the jar is okay, because it's on the jar.

## When the AI writes: five rules

Let's do the chalkboard version. It's a scene, so the AI may draw the letters.

These rules are mostly from Ideogram's own guide, and they work in other tools too:

1. **Put the exact words in quotation marks.** Everything inside gets written, nothing else.
2. **Say the text early** in the prompt. Not at the very end, after the lighting.
3. **Say where it goes.** "On the board, in the upper half."
4. **Keep it short.** Three to five words. Every word is another chance to fail.
5. **Keep the rest calm.** A busy picture leaves no room for clean letters.

And describe the lettering, not a font name. "Thick white chalk, all capitals, a bit uneven" gives you more than "Helvetica", because it can't really load Helvetica. It only knows what it looks like.

::: prompt Words that are part of the scene
A small blackboard leans on a wooden counter in a farm shop. On it, in thick white chalk capitals, two lines, exactly:

"RHUBARB & GINGER"
"3 JARS, $24"

Spelling: R-H-U-B-A-R-B. The board fills the left half of the picture. On the right, three small jars of pink jam with plain white labels and no writing on them.
Soft window light, calm background, nothing else with letters on it: no price tags, no signs, no books.
Vertical, 4:5.
:::

Did you see "plain white labels and no writing on them"? Without that, you'll get six small labels full of alien poetry. Tell it where letters go, and also where they *don't* go.

## When you write: leave a hole in the picture

For the normal ad, I'd make the picture without a single letter, and plan the space for the words.

::: prompt A picture with room for a headline
Three jars of pink rhubarb jam on a pale stone counter, in the lower half of the picture. One is open, with a spoon in it.

The upper 40% is a plain, slightly warm cream wall, with nothing in it. No shadows, no plants. I'll put dark text there later, so keep it light and even.
No text, no letters and no logos anywhere. The labels are blank.
Vertical, 4:5.
:::

Then you add the headline in any design tool. It takes two minutes:

- **One font, two sizes.** Big for *Rhubarb & Ginger*, half of that for *3 jars, $24*.
- **Dark on light or white on dark.** If the background's busy, move the text. Don't add a glow. Please don't add a glow.
- **Big.** Shrink the ad to the width of your thumb. If you can't read it, neither can they.
- **Away from the edge.** Meta says that on 4:5 and square ads the bottom and the sides should be free of important things, too.

The label on the jar is different. That's your real product, so it should come from a real photo of your jar. An AI label that says "Rhubrab" on your real product is a bug. But a label that says it correctly in the wrong font is also a bug, and that one's harder to see.

## One word is wrong. Don't start over!

You've got the perfect chalkboard, the light is lovely, and it says GINGRE. Your finger is already on "generate again". Stop.

If you make it again, you might get GINGER and lose the light. So change just that spot:

1. **Mark the word** with a brush or a box, if your tool has that.
2. **Say what it should read,** and that everything else stays.
3. **Compare with the old picture,** because other things like to move a little as well.

::: prompt Repair one word
In this picture, the second word on the blackboard is spelled wrong. It says "GINGRE".

Change only this word to "GINGER": G-I-N-G-E-R. Same chalk, same size, same angle, same slightly uneven look.
Everything else stays exactly as it is, also the first line, the jars and the light.
Then read me every word in the finished picture, letter by letter.
:::

Ideogram says in its guide that it's often easier to keep a picture where the text is right and to fix the scene around it. I think that's clever. So if you get one with perfect letters and an ugly jar, keep it! Jars are easy.

And if it fails three times, use the other way: have the word wiped off the board, and type it on with a chalk font. Nobody will ever know.

## The spelling check that finds everything

Your brain is bad at this. It knows what the line *should* say, so it reads what it wants to. That's why you'll find the typo a week later, together with 9,000 other people.

So let somebody read who doesn't know the answer.

::: prompt Read what's really there
Look at this picture. Don't guess what it's supposed to say.

1. Write down every word, number and symbol you can see, exactly like it's drawn. Also the tiny ones on labels, in the background and on the edges.
2. Mark letters that are deformed, doubled or missing.
3. Tell me where there are shapes that look like writing but aren't.

I'll compare it with my text myself.
:::

I leave the correct text out of that prompt on purpose. If you tell the AI what it should say, it's just as polite as your brain.

After that, compare the *facts*. A wrong price is worse than a wrong letter.

::: chat Sample chat, invented for this post
You: Read me the words in this picture.
Claude: On the board: "RHUBARB & GINGER" and "3 JARS, $24". The dollar sign has two lines through it and the 4 is open at the top. On the third jar there's something like "Lcw Surday", quite small.
You: Would anybody notice that?
Claude: On a phone, probably not. In a full-screen Story, yes, and it's your own name. I'd blank out that label or put your real one on.
:::

Last step: turn the picture upside down, or mirror it. Sounds silly. But strange letters jump out when you can't read them.

## Other languages, and other alphabets

Ideogram writes that its text is most accurate in English, and that accents and other alphabets can come out wrong or not at all. So as soon as you sell *Rhabarber* and *confiture*, type it. With a layer, the German version is a two-minute job. With a painted one, it's another lottery ticket for each country.

## 12 tools, sorted by how they write

I've read their guides, prices and small print. I didn't have all of them paint the same chalkboard, so there's no "winner of the rhubarb test" here. It'd be a fun Sunday, though.

::: names
:::

## They draw letters, and they're good at it

::: tool ideogram
best: Letters inside a picture, and turning them into real text afterwards
how: The chalkboard prompt, then Layerize if I want to change the price
Ideogram has thought about this problem more than most. There's a whole page in their guide only about text, and it's worth reading even if you use something else.
What I find really useful is the second half. In its Studio you can fix a word by saying what it should be, and a feature called Layerize tries to turn painted words into editable ones. It doesn't always find every fancy letter, and they say so.
To make pictures you need credits: from $10 without a subscription, or Plus at $20 a month.
+ Best guide on the topic, by far
+ Can repair one word
+ Real text layers in the same place
- Marking an area by hand needs a paid plan
- English works better than the rest
overall: Overall, the first one I'd open for words that belong in the scene.
:::

::: tool gptimage
best: Long instructions, like "this here, that there, and nothing on the labels"
how: The blackboard with all of my "no letters here" rules
OpenAI's picture model listens well, and that's half the battle. It keeps lots of small rules in mind at once. You can also mark a place in the picture and have only that changed.
For developers there's a setting for how much it plans before it draws, and OpenAI recommends the higher one for dense text. It's slower then, and may change things that you didn't ask for.
From about 2 cents a picture, or as part of ChatGPT.
+ Follows a list of rules
+ You can point at what's wrong
- OpenAI itself warns about precise placement
- Small details of your brand can wander
overall: Overall, good for complicated pictures with few words.
:::

::: tool gemini
best: Swapping the words in a photo that you took
how: My real blackboard, with the old price on it
Take a photo of a real sign, and ask Gemini to change what it says. The wood, the light and the scratches are real, and only the chalk is new. That often looks better than anything you could make up.
Google has a tip for this in its developer guide, too: work out the text first, and then ask for a picture with that text in it. Two steps.
You can use it for free, but in 1K. For an ad I'd take the $4.99 plan with 2K.
+ Starts from something real
+ Cheap
- Reading and checking is on you
- For one picture at a time
overall: Overall, lovely if you own a blackboard.
:::

::: tool recraft
best: Posters and labels where the letters are the picture
how: A flat drawing of the jar with big letters around it
Recraft comes from the design side. It makes drawings, icons and vectors, so letters look like they were planned and not like they were painted by accident. And with a vector file you can still correct the shape of a letter in an editor.
For ads you need at least Basic, at $12 a month, since the free plan isn't for commercial use.
+ Looks designed
+ Vector files can be edited afterwards
- Not my pick for a photo look
- Free is only for private use
overall: Overall, when the ad is a poster, start here.
:::

::: tool mango
best: Choosing the right model for the letters, in the chat
how: The calm picture first, and then one version with chalk letters
Punchy Mango lets you use several picture models from ChatGPT, Claude or Cursor (now Grok Build). Ideogram and GPT Image are both in there, so you can give the chalkboard to one and the jars to the other. A picture costs from $0.02, and it says the price first.
And because you're in a chat, the "read what's really there" check happens in the same place.
What it can't do is the typed kind. There's no text layer, no font menu, no ruler. For *3 jars, $24* on a cream wall, you'd take the picture and finish it in Figma. Then you bring it back for the campaign.
+ Try the same words with two models for a few cents
+ The ad can be set up afterwards, switched off
- No real fonts, so half of this post happens elsewhere
- You find mistakes by looking, not with a tool
overall: Overall, good for scene words. For ad words you need a second tool.
:::

## They type, so it's always right

::: tool figma
best: Prices, dates and anything you'll change next week
how: Picture at the bottom, two text layers on top, done
Real letters from a real font. They can't be misspelled by anyone but you.
Make a small set of styles once: headline, price, small print. After that, every ad takes five minutes, and all of them look related. If you've got a brand font, that works as well, which no picture model can promise.
Free is enough for one person.
+ Sharp in every size
+ Your own font
- It won't suggest where the text should go
- You need a bit of an eye
overall: Overall, boring, free, and it never writes Rhubrab.
:::

::: tool sivi
best: A finished layout where every word is still a word
how: The jar photo, the line, and then moving the price myself
Sivi makes the whole ad with AI, but not as one flat picture. The headline is a text, the button is a button, the photo's a photo. So you get the speed of AI, and you can click on the word and fix it.
It speaks more than 72 languages, they say. After what I wrote about accents, that's a good reason to look at it.
A small free plan is there to try. Plus is $16 a month when you pay for the year.
+ AI layout with real text
+ Many sizes and languages
- It has a certain "ad" look
- Free credits are gone quickly
overall: Overall, the middle way, and for prices maybe the best one here.
:::

::: tool snappa
best: Offers that you change by typing a sentence
how: "Put the price under the jars and make it twice as big"
You tell Snappa what the graphic is for, and it designs it. Want something different? You write that too. It follows rules about text size and about places that get covered on a phone, and that's the kind of care I like in software.
Free includes ten credits a month, and Pro is $10 a month, paid yearly.
+ Checks if text is big enough
+ No design skills needed
- Each little change uses a credit
- Less control than with a real editor
overall: Overall, for people who'd never open Figma.
:::

::: tool photoroom
best: A clean product and one line, on your phone
how: The three jars, a cream background, the headline, and out
Not every ad needs an art director. Photoroom cuts out the jars, gives them a calm background, and lets you put normal text on top. On the train, if you like.
Pro is $12.99 a month after a trial.
+ Photo and text in one small app
+ Fast for many products
- Its templates are known by now
- Not for lots of text
overall: Overall, good enough for more ads than designers would like to admit.
:::

::: tool photopea
best: Repairing a flat picture by hand
how: Erase the wrong word, paint the board back, type it new
You've got a JPG with a mistake in it and nothing else. In Photopea, you paint over the word with the surrounding board, put a text on top, choose a rough font, tilt it by two degrees, and lower the opacity a little.
It's old-fashioned, and it works on everything. It's free, in the browser, and your picture stays on your computer.
+ Fixes any picture from any tool
+ Costs nothing
- Takes ten minutes and some patience
- Curved text on a jar is a pain
overall: Overall, the plan B that always works.
:::

## They fill in the blanks

::: tool placid
best: Lots of jars with lots of prices
how: One template, and a sheet with names and prices
If Low Sunday has 25 jams, you don't want to type 25 pictures. Placid keeps the design and changes the photo, name and price. Long names get handled by rules that you set once.
From $19 a month for 500 pictures, and you can try it for free. Previews don't cost credits.
+ The same clean look every time
+ Prices come from a list and not from somebody's memory
- You design the template
- A mistake in your list is a mistake in 25 ads
overall: Overall, as soon as it's more than ten products.
:::

::: tool creatopy
best: The same words in every size
how: The 4:5 first, and then the wide one, where the line breaks differently
Text gets ugly when you change the shape. A headline with two lines in 4:5 suddenly needs one in the wide banner. In The Brief (Creatopy, until it was renamed) text stays text in each size, so you can fix the line breaks one by one.
Pro is $39 a month, or $29 by the year.
+ All sizes with real text
+ Also exports moving banners
- More than you need for one picture
- A monthly plan
overall: Overall, for companies that make ads every week.
:::

## Which way should you go?

- **It's a sign, a note or a label in the scene:** Ideogram, five words at the most.
- **It's a price, a date or an offer:** picture without letters, and then Figma. Or Sivi, if you don't want to do the layout.
- **It's a real sign that you already have:** a photo, and Gemini.
- **You're making the ad in a chat:** Punchy Mango for the picture, and type the price afterwards.
- **One wrong letter, no time:** Photopea.
- **It's for Google:** no words. You're finished. Go outside.

If you're looking for ideas on what the picture should *show*, my post about [making Facebook ad images with AI](/blog/how-to-make-facebook-ad-images-with-ai) starts there.

In a year or two this will sound like advice about fax machines. The spelling gets better every few months, and soon nobody will check anymore. And that's the moment when a $24 will turn into a $42 and run for three days.

So keep the habit, even when it's boring. Read it letter by letter. Out loud, if you have to.

R, H, U, B...
