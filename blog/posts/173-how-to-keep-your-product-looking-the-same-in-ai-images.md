---
title: How to keep your product looking the same in AI images
keyword: keep product consistent ai images
kind: How to
live: 2027-02-21T14:39:00Z
desc: Keep one product the same across ten AI images. Which reference photos to give, how to stop the slow drift, a way to catch changes, and 13 tools.
---
Did you ever play the telephone game as a kid? One person whispers "the dog ate my homework" and at the end of the row it's "the frog has a motorboat".

That's what happens to a product in AI images. Picture one is great. Picture two is made from picture one, and a pocket has moved. Picture three is made from picture two, and now there's a second zipper. By picture eight you've got a very nice backpack, and you don't sell it.

Every single step looked fine. That's the nasty part.

If you only need one picture, this isn't your problem. But ads come in sets. Ten pictures for one campaign, five more next month, a new color in spring. People see three of them in one evening, and if the product changes a bit each time, it feels off, even if nobody can say why.

So this post is about picture two to fifty. I'll show you what to feed the AI, how to stop the whispering, and how to find the changes that you can't see anymore because you've been staring for an hour. Then we'll go through 13 tools, from "free in a chat" to "train your own model".

## Meet the hardest backpack in the world

It's called the Ninepatch, from a brand that I invented for this. A backpack sewn from nine squares of old canvas, each in another color. The middle one is always mustard yellow. One strap buckle is brass, the other one's black, because the founder ran out of brass once and people liked it. $120.

Nine colors in a certain order, and a "mistake" that's on purpose. An AI will want to tidy that up so badly.

## Why it changes at all

You don't need theory, just this one idea. The AI doesn't *move* your product into a new picture. It looks at it and paints it again, from scratch, every time. What it remembers well, comes out well. What it isn't sure about, it fills in with what backpacks normally look like.

So all changes go in one direction: **toward average**. Two buckles become the same. A crooked seam gets straight. Your odd mustard patch turns into a pleasant beige.

Which means that the special things about your product are the first to go. They're also why people pay $120.

OpenAI is open about it in its own guide. It says the model can sometimes struggle to keep brand elements the same over several pictures. So it isn't you, and it isn't your prompt.

## Step 1: Build a reference kit

Most people upload one photo. Then they wonder why the back of the backpack looks like a different company made it.

Make a small folder instead. For the Ninepatch, I'd put in six:

1. **Front, straight on.** All nine patches, flat light.
2. **Front corner.** So it understands how deep it is.
3. **Side and back.** Straps, both buckles.
4. **Close-up of the two buckles.** One brass, one black. Next to each other.
5. **Someone wearing it.** For the size. Otherwise you'll get a backpack for a giant.
6. **A color chart.** Nine squares of plain color in the right order, with the names under them. You can make it in five minutes.

Number six is my favorite. A photo has light and shadow on it, so the AI has to guess which yellow is *the* yellow. The chart tells it.

Take them all in the same light, with a plain background. And how many can you use? It depends on the tool. By their own docs, Google's Nano Banana takes up to 14 pictures (up to ten of them objects), and FLUX 3 up to ten. Ideogram's newest model takes five. More isn't automatically better. Six clear ones beat fourteen blurry ones.

## Step 2: Write the ID card

This is a short text that goes into every prompt, word for word. It has two parts: what it *is*, and what people always get wrong.

::: prompt Write an ID card for my product
Here are six photos of one product. Write its ID card.

Part 1, five short lines: type, shape and size, material, colors in order (row by row, left to right), hardware.
Part 2, "Looks like a mistake, but isn't": every detail that an image model would be tempted to correct.
Part 3, "Never add": things that similar products often have and this one doesn't.

Maximum 90 words in total. Plain words and no advertising language.
Ask me about anything that you can't see clearly. Don't guess.
:::

For the Ninepatch, part 2 says: *left buckle brass, right buckle black. Middle patch always mustard. Seams don't line up perfectly.* And part 3: *no logo, no side pockets, no zipper on the front.*

I think part 3 does more than the rest. Backpacks have side pockets. It's what backpacks do. If you don't forbid them, they'll grow.

## Step 3: Always go back to the original

Here's the rule that ends the telephone game.

**Never make a picture from a picture.** Each new image starts from the reference kit, not from the last good result. Even if the last one is gorgeous. *Especially* then.

I know why people do it. You've got a great scene in a train station, and you only want it to rain. So you say "now make it rain" and keep going, eight messages deep. Each round, the product gets painted again.

If you really want to keep the scene, then give both: the scene as one picture, and the kit again next to it.

::: prompt New scene, same product
Images 1 to 6 are my product. They're the truth. Image 7 is only for the place and the light.

[Paste the ID card.]

Put the product from images 1 to 6 into the place from image 7. If image 7 also shows the product, ignore that version, because it may be wrong.
What's new: it's raining, and the platform is wet.
The backpack stands on a bench, front corner view, about 40% of the picture height.
Nine patches in the right order, one brass buckle, one black buckle.
4:5, no text.
:::

OpenAI does something like this under the hood, by the way. Its guide describes edits over several rounds where the original image is sent along each time, because that helps to keep a face or the shape of a product. And right behind that it says that details can still change. So, helpful, but no magic.

## Step 4: Change one thing at a time

A new place, a person, rain, evening light and another angle, all in one prompt. If the backpack comes out wrong, which one was it?

I'd go in this order, because it's from easy to hard:

- **New background, same angle.** Nearly always works.
- **New light.** Watch the colors. In evening light, mustard may look orange, and that's okay. It's not okay at noon.
- **Someone holding or wearing it.** Hands cover things, and then the AI invents what's behind.
- **New angle.** That's the hard one. Only ask for angles that are in your kit. If you haven't photographed the bottom, don't ask for the bottom.

### The cheat that works every time

If the product must be exact, don't let the AI paint it at all.

Cut the backpack out of a *real* photo. Let the AI make only the empty scene, with the light from the same side. Then lay the cutout on top and add a shadow. Your product is now a photo, so it's 100% right, because it's the real one.

It doesn't work for a person wearing it. But for shelves, benches, tables and floors, it's what I'd use for the most important ads.

::: prompt An empty stage for a real cutout
Make a scene without any product in it.

A wooden bench on a train platform, early morning, light from the right, wet floor. Camera at bench height, front corner view, so an object of about 45 cm would fit in the middle of the bench.
Leave the middle of the bench empty and evenly lit. I'll place a real photo of my product there.
No bags, no people nearby, no text. 4:5.
:::

## Step 5: Look for drift with a grid

Single pictures always look okay. Drift shows up when they're next to each other.

Put your real front photo in the top left, and then all the new pictures in a grid of the same size. Now squint. The one that's off will jump at you.

Then have it checked, one detail at a time.

::: prompt Find the drift
Picture 1 is a real photo of my product. The others are AI images.
Here's the ID card: [paste].

Make a table. One row for each picture. Columns:
- patches: how many, and are the colors in the right order?
- left buckle, right buckle: color
- anything added (pockets, logos, zippers, labels)
- anything missing or hidden
- shape: wider, taller or rounder than the real one?
- verdict: use, repair or throw away

Count, don't estimate. If something's hidden behind a hand or cut off, write "can't see".
:::

::: chat Sample chat, invented for this post
You: Which ones can I use?
Claude: 1, 2, 4 and 7. In number 3, both buckles are brass. Number 5 has ten patches, there's an extra row at the bottom. In 6 the middle patch is hidden by an arm, so I can't tell.
You: I looked at number 5 for two minutes and didn't see that.
Claude: It's a very neat extra row. That's why it's easy to miss.
:::

Let the AI count, and then you count the ones you're going to publish. Both of you miss things, but usually not the same things.

And if one spot is wrong, repair the spot. Mark the buckle, say "black, like image 4", and leave the rest alone.

## Step 6: Save the recipe

When you've got a picture that works, save four things together: the kit, the ID card, the exact prompt, and the name of the model with its version.

The last one sounds nerdy. But tools change their models all the time, often without asking. If your October pictures look different from your December ones, it's good to know that it wasn't your fault. For a campaign I'd make the whole set in one go, with one model.

New color of the backpack? New kit, new card. Please don't write "same but blue".

## How exact does it have to be?

Honestly, it depends on the job of the picture.

- **Product page and Shopping ads:** exact. Use real photos.
- **Ads where the product is big:** as exact as you can. This is where people make up their mind.
- **Ads where it's small, in a scene:** colors and shape have to be right. Nobody counts seams at 60 pixels.
- **A drawing or a joke picture:** relax.

The line that I wouldn't cross: if a customer could order because of something that isn't there, it's wrong. A side pocket for the water bottle, for example. "I bought it for the pocket" is a fair complaint.

## 13 tools that try to keep it the same

I went through what each company says about references, limits and prices. I haven't made the Ninepatch in all of them, and I'd be careful with anybody who tells you that one of them *always* gets it right. Give your two favorites the same kit and the same prompt, and count.

::: names
:::

## Upload references and ask

::: tool gemini
best: Starting tonight with a kit of photos
how: Six photos, the ID card, and one new background at a time
Google's Nano Banana models take up to 14 reference pictures, and the docs say that up to ten of them can be objects. That's room for the whole kit, with the color chart.
In the Gemini app you just drop them into the chat. A fresh chat for every scene is a good habit, so it doesn't drag old mistakes along.
Free pictures come in 1K. The $4.99 plan gives you 2K.
+ Lots of references
+ Easy to try
- Long chats slowly wander off
- You keep your own records
overall: Overall, my first stop for finding out how hard my product is.
:::

::: tool gptimage
best: Fixing one part and leaving the rest
how: Circling the wrong buckle and pointing to photo four
With OpenAI's picture model you can draw on the image, "this here, wrong color", and it treats that as an instruction. For a product with one stubborn detail that's exactly what you want.
There's also a high limit for references. In Ideogram's docs it's listed with up to 16.
It's from about 2 cents a picture through the developer side, or it's in your ChatGPT plan.
+ You can point instead of describe
+ Made for several rounds of edits
- Says itself that brand details may shift
- Slower with complicated pictures
overall: Overall, strong at repairs.
:::

::: tool flux
best: Many tries for little money
how: Ten versions of one scene, and throwing eight away
FLUX 3 combines up to ten references, and you can draw boxes to say what goes where. "Backpack in this box, bench in that one."
With small prices for each picture, you can afford to be strict. Make ten, count the patches, keep two.
You pay by use, from about $0.015 for the fast version. The website and the documents are made for people who write code, so many use FLUX inside other tools.
+ Boxes for the position
+ Cheap enough to be picky
- Not a cozy app
- Read the terms on what they may do with your pictures
overall: Overall, the workhorse, if you or a friend can handle an API.
:::

::: tool ideogram
best: Telling the AI what each photo is for
how: @ the product, @ the place, and one sentence
In Ideogram you add references and call them by name in the prompt: put the bag from this one on the bench from that one. Their guide recommends giving every picture a role, and I agree. It's the difference between "here are six photos" and "this is the buckle".
The newest model takes up to five. On top of that, you can train your own model on a style or a product.
Credits from $10, no subscription needed.
+ Clear roles for each picture
+ Good guides
- Five isn't much for a complicated product
- Costs add up with references in high quality
overall: Overall, the tidiest way to work with references.
:::

## Teach it your product

::: tool krea
best: Training it once and then stopping the explaining
how: 20 photos of the backpack from everywhere, and one training
In Krea you can train on your own pictures. Three's the minimum, and they recommend 10 to 30. Afterwards your product has a code that you use in prompts.
There's something new too, called Elements. You save an object with up to eight photos and written notes, and then you only type its @ name. The ID card and the kit in one! But at the moment that only works in the video part, and the rest is "coming soon".
From $9 a month with a commercial license.
+ Training without technical stuff
+ Elements is a really good idea
- Elements isn't in the image tool yet
- Training takes good photos and a few tries
overall: Overall, worth it if you'll make pictures of the same thing all year.
:::

::: tool openart
best: Brands with a mascot next to the product
how: The backpack, always carried by the same badger
OpenArt is best known for characters that stay the same. You build one, save it, and use it in picture after picture. If your ads have a figure in them, a person or a badger, that solves the second half of your problem.
For the backpack itself you'd still go with references.
Commercial rights begin with Plus, at $34 a month. Not with the $14 plan.
+ The same face every time
+ Many models to pick from
- The cheap plan isn't for ads
- Made for characters more than for objects
overall: Overall, for the badger, yes. For the buckles, no.
:::

::: tool comfy
best: People who want every screw in their own hand
how: One workflow that never changes, only the background does
Comfy is open source. You build your own chain: product in, mask around it, only paint outside the mask, shadow, done. As the product is masked, it can't change. The rest is up to you.
It's free on your own computer with a good graphics card, or from $20 a month in the cloud.
+ The product can be locked for real
+ The same recipe in two years
- It takes a weekend to learn, and that's optimistic
- When it breaks, you're the support
overall: Overall, the most control and the most swearing.
:::

## Don't paint it, place it

::: tool flair
best: Arranging the scene around your real photo
how: Dragging the cutout onto a bench and choosing the props
You get a canvas in Flair. Your product is an object that you put where you want it, with props around it, and the AI turns it into a photo. As you've placed it yourself, the angle and the size are what you decided.
A scene can be saved as a template. So all nine colors of the backpack get the same bench.
Pro is $8 a month if you pay for a year. Pictures on small plans can end up in a public gallery.
+ Position and size stay fixed
+ Templates for a whole series
- Not for secret products on the small plans
- You need cutouts in the right angle
overall: Overall, the nicest way to do the cheat from step 4.
:::

::: tool claid
best: Shops where a logo mustn't bend
how: The clean photo in, a calm scene out
Claid says that its AI is trained on product photos and keeps logos, labels and shapes. It's a narrow tool, and here that's a good thing.
I'd trust it with bottles and boxes. A patchwork backpack with two different buckles I'd check twice.
From $9 a month, 50 credits to try.
+ Made for this one problem
+ Light and size are fixed as well
- Quiet scenes, nothing wild
- Less freedom than with a chat
overall: Overall, reliable by design, a bit plain by design too.
:::

::: tool photoroom
best: Forty products that should look like one family
how: One background, one shadow, one size, for everything
Being consistent also means that all your products stand on the same floor. Photoroom works in batches, so the backpack, the pouch and the belt get the same light gray and the same distance to the edge.
It has staging too, where your product gets worn or held. That's the painting kind, so count again.
Pro's $12.99 a month after the trial.
+ A calm, equal look for a whole shop
+ No prompts for the simple things
- Staged pictures need a check
- 4K isn't in Pro
overall: Overall, for the look of the shop and not for the crazy idea.
:::

## Keep the whole recipe

::: tool figmaweave
best: The same steps every month, with new products
how: Kit on the left, scene in the middle, check on the right
In Figma Weave you connect boxes. The references go in on the left, every time the same ones, so nobody can accidentally start from last week's picture. Next month you swap the background box.
That's step 6 of this post as software.
The free plan has 150 credits a month and lets you use the results commercially.
+ The recipe is saved, not only the result
+ Business use on the free plan
- A canvas with cables isn't for everybody
- Only pays off from the second month
overall: Overall, for the person in the team who loves order.
:::

::: tool runway
best: Taking the finished picture into a video
how: The best image of the set as the first frame
Runway lets you save references, give them a name and call them with an @. Up to three at once in its Gen-4 images. But its own course says that this is mainly for people and places, and that objects are supposed to come later.
So for pictures of a product, others are ahead. For moving a picture that's already right, it's a strong choice.
$15 a month for 625 credits.
+ Goes on where the picture ends
+ References with names
- Not made for objects first
- Video finds new ways to change your product
overall: Overall, step two, when the pictures are done.
:::

::: tool mango
best: A set of ads with the same product, started from one chat
how: Up to ten kit photos, three scenes, and a look at each before the next
Punchy Mango takes up to ten reference photos, and one of its picture models is there for keeping a product the same. You use it from ChatGPT, Claude or Cursor (now Grok Build), so the ID card stays in the chat or in your project, and the "find the drift" prompt can run right there.
Each picture costs from $0.02, shown first. The good ones can go into a campaign, which stays off until you say yes.
There's no training, though, no saved product and no mask that you paint by hand. You upload the kit again in a new chat. If one patch is wrong, you describe it.
+ Room for a complete kit
+ Several models, so you can compare
- Nothing gets locked for sure
- No library for your products
overall: Overall, fine for sets of three to ten. For a catalog, use something with templates.
:::

## So who keeps it together?

- **You want to try it for free:** Gemini, a fresh chat for every scene.
- **One detail is always wrong:** GPT Image, and circle it.
- **It has to be exact:** a real cutout, placed in Flair.
- **You'll make this product all year:** train it in Krea.
- **It's going straight into ads:** Punchy Mango, with the drift check before every yes.
- **Forty products, one look:** Photoroom.
- **You enjoy cables:** Comfy or Figma Weave.

Haven't got good photos for the kit yet? Then start with [how to make product photos for ads with AI](/blog/how-to-make-product-photos-for-ads-with-ai), because the shooting part is explained there.

I think "remember my product" will be a normal button soon. You upload it once, and it's just known. Until then, it's a folder, a card with 90 words, and somebody who counts to nine.

And if both buckles come out in brass, it's not a big deal. Mark it, fix it, next. Just don't let picture nine whisper to picture ten.
