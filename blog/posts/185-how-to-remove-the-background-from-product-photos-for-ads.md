---
title: How to remove the background from product photos for ads
keyword: remove background product photo ads
kind: How to
live: 2027-02-25T22:00:00Z
desc: Cut a product out of its photo without losing the fine edges, give it a real shadow, and know when Google wants a background after all. With 12 tools.
---
Removing a background takes about three seconds now. You drop in a photo, you blink, the kitchen's gone.

Then you put the product on a nice orange square and it looks like a sticker somebody peeled off a truck. There's a gray line around it. It floats. A piece of the kitchen is still visible through the handle.

So the button isn't the hard part. The hard part is what happens in the ten minutes before it and the ten minutes after it, and that's what this post is about. I'll take one difficult product through all of it: the photo, the cut, the edges, the shadow, and which kind of ad needs which file. At the end there are 12 tools, some free, one with actual humans.

And there's a twist in the middle, because for some ads Google would rather you *didn't* do this.

## A broom, of all things

Dustworth makes brooms by hand. Wooden handle, natural straw, tied with red thread, and a leather loop at the top to hang it up. $54. You could sweep with it, but people mostly put it on the wall and get compliments. I made the company up, before you go looking for it.

I chose a broom because it's nearly the worst thing you can cut out. There are hundreds of thin straws with air between them, a small hole in the loop, and a pale handle that hides in front of any pale wall. If you can do a broom, you can do a mug.

## Take the photo with the cut in mind

A good cutout is mostly decided here. The software has to guess where the product ends, so make it easy to guess.

- **Contrast.** Pale straw goes in front of something dark or strongly colored. Not black velvet and not neon, because strong colors shine back onto the edges. A plain gray-blue sheet is fine.
- **Distance.** Put the product a big step away from the wall. Its own shadow on the wall is the thing that confuses software the most.
- **Light from two sides.** Bright edges are clear edges.
- **Sharp all the way.** If the ends of the straw are blurry, no tool can find them. Go back a bit, zoom in a bit.
- **The real size.** Shoot larger than you need. You can always throw pixels away.

For the broom I'd hang it on a thread from a door frame, with a dark bedsheet two steps behind it. The thread you can erase. A hand around the handle you can't.

## Press the button, then don't trust it

Now do the three-second thing, with any tool below. I'd start with the plainest request possible.

::: prompt Cut it out and change nothing else
Remove the background from this photo of a broom.

Keep every single straw, also the loose ones at the ends. Keep the leather loop, and make the hole in the loop see-through.
Don't smooth, sharpen, recolor or repair the product. Don't fill gaps between the straws.
Transparent background, PNG, same size as the original.
No shadow for now.
:::

"Don't repair" is there for a reason. Some AI tools don't cut your photo. They paint a new picture of your product without a background, and it'll be a lovely broom with slightly different straw. For an ad where people can order the thing, you want the cut and not the painting.

An easy way to find out which one you got: put both pictures on top of each other and switch between them. In a real cut, nothing moves.

## The check that takes one minute

Put the cutout on three backgrounds: black, white and a loud color. You'll see something different on each one.

- **On black** you see bright leftovers, the famous white line.
- **On white** you see dark ones, and bits of the shadow.
- **On pink** you see all the places where the old background is still shining through. Look inside the loop!

Then look at the thin parts. Did the loose straws survive, or did the broom get a haircut?

::: prompt Check my cutout
Picture A is the original photo. Picture B is the cutout, on a pink background so you can see the edges.

Go around the outline and list:
1. parts of the product that are missing in B
2. pieces of the old background that are still there, also inside holes and gaps
3. edges with a light or dark line
4. anything in B that isn't in A

For each one, say where it is ("lower left, about a third up") and if you'd see it on a phone.
Don't fix anything yet.
:::

The question about the phone matters. One missing straw at 1080 pixels is nobody's problem. A halo around the whole thing is.

### Fixing the three classics

**The halo.** Nearly every tool has something called edge, feather, shift or contract. Move the edge inwards by one or two pixels. It's the first thing to try, and usually the last.

**The color on the edges.** If the straw looks bluish at the ends, that's the bedsheet. Look for "color decontaminate" or "remove color cast", or lower the saturation just along the edge.

**The straw.** Hair, fur, brushes and straw need a tool that can make a pixel *half* see-through. Those are called hair tools or refine edge. If yours only cuts hard, take another one for this photo.

## Give it a floor

Here's why cutouts look fake: nothing in the world stands somewhere without a shadow.

There are two shadows, and you need both. A thin dark one right where the product touches the ground. And a big soft one that goes away from the light. Most tools have a button that adds the second one and forgets the first.

::: prompt A shadow that makes sense
Place this cutout on a flat, warm gray background, #D9D2C7. The broom leans against a wall that you can't see, with its straw on the floor.

The light in the photo comes from the upper left. So:
- a dark, thin contact shadow where the straw touches the floor
- a soft shadow falling to the lower right, getting lighter with distance
Shadows in a dark brown tone, not pure black.
Don't change the broom itself. 4:5, with space on the right for a line of text.
:::

Check that the light on the product and the shadow agree with each other. If the broom's bright side is on the left and the shadow also falls to the left, people won't know what's wrong. They'll just trust it a little less.

## Now the twist: does your ad even want this?

Not every ad does, and I'd decide it by where the ad runs.

**Shopping ads and catalogs: yes.** This is what a cutout was made for. Google's rules for the main product image say no text, no logos on top, no "sale" stickers and no borders. From January 31, 2027 it has to be at least 500 x 500 pixels, and Google recommends about 1500 x 1500. The broom on a plain background, big, done.

**Amazon: yes, and strictly.** On its own seller forum, the main image is described as pure white, RGB 255, with the product filling about 85% of the picture. Off-white isn't white there. Look at the current rule in Seller Central before you do 200 of them.

**Google display ads: careful.** I found this in their guide for responsive display ads, and it surprised me. Google recommends *against* showing a product over a digital background, "including an all-white background". It'd rather see a photo in a real place with natural shadows. So there the broom belongs on a real wall.

**Facebook, Instagram, Pinterest: it depends on the idea.** A cutout on a strong color is great for one clear message. A broom on a kitchen wall is better for "I want that in my home". Try both. They're really two different ads.

**TikTok: no.** It wants a video, and a cutout sliding from left to right isn't one.

So think of the cutout as an *ingredient*. You need it for the catalog, for the picture with the price, and as the thing you hand to an AI that puts it in a scene. The finished ad is often something else.

## Put it back somewhere nice

If you've got the clean cutout, a new background is easy. And you can be much more specific than "in a kitchen".

::: prompt A real place for the broom
Use the attached cutout. Keep it exactly like it is: number of straws, red thread, leather loop, color of the wood.

It hangs from a small black nail on an old plaster wall, in a hallway. Next to it, a yellow raincoat on a hook, only half in the picture. Daylight from a door on the left. A real shadow of the broom on the wall, falling to the right.
Slightly untidy. No text. 4:5.
:::

Meta may put "AI info" on an ad with an AI-made background, and Google's product feed wants AI pictures to keep the data inside the file that says so. Don't strip that out. It's a small label and not a crime.

::: chat Sample chat, invented for this post
You: The broom looks pasted on. I can't say why.
Claude: Two things. The wall is lit from the left, but the bright side of the handle is on the right. And there's no shadow behind the straw, so it seems to hover.
You: Flip the broom?
Claude: That fixes the light. Check the red thread first, it's knotted on one side only. If people notice the knot, move the light in the scene and leave the broom alone.
:::

## If you've got sixty products

Do three first. One easy, one normal, and the worst one you have. Look at them on pink. If those are fine, run the rest with the same settings, and then look at all of them in one big grid. You don't check sixty pictures one by one. You look for the one that's different.

And name the files like a person who'll need them again: *broom-red-cutout.png*, *broom-red-hallway-4x5.jpg*. Keep the originals. A better cutting tool comes along every few months, and it'll want the original.

## 12 tools that take the background away

What follows comes from what each company says about its own tool, and I haven't sent the broom through all twelve. So I can tell you what they cost and what they're good for on paper. Who's best with straw, you'll have to find out with your own straw. Most let you try for free.

::: names
:::

## The quick ones

::: tool pixelcut
best: One photo, right now, without an account
how: The hanging broom, then the Refine brush along the ends
Pixelcut lets you remove a background on its website without signing up, and there's no watermark on the result. It takes JPG, PNG and HEIC, up to 50 MB, so a photo straight from an iPhone works.
If the edge is wrong, there's a brush called Refine. Their page shows fur, jewelry and thin glasses frames as examples, which is at least the right neighborhood for a broom.
For bigger jobs it can do up to 10,000 pictures in a batch, they say. For ads I'd go with Pro at $10 a month, because that's where the commercial license is listed.
+ No sign-up for a quick one
+ Takes iPhone photos as they are
+ A brush for fixing edges
- For business, plan on paying
- Lots of other AI tools want your attention
overall: Overall, I'd start here to see how hard my photo really is.
:::

::: tool photoroom
best: Doing it on the phone, right after taking the picture
how: Photo in the hallway, cut, warm gray, export, next broom
Photoroom takes your photo, removes what's behind it and offers you transparent, white or a color. You can save as PNG, JPEG or WebP. And then it goes on: AI backgrounds that try to match the light and angle of the photo, staging, even ironing for clothes.
That's why shops like it. The cut is step one of five, and all five are in the same app.
There's a free trial, and then Pro from $12.99 a month.
+ Very quick, also in batches
+ The next step is already there
- Easy to end up with the same look as everyone else
- 4K pictures aren't in the small plan
overall: Overall, the most comfortable way for a shop with new products every week.
:::

::: tool claid
best: Photos that also need better light
how: The cutout and the light in the same go
Claid does only product photography, and it says it's trained to leave logos, labels and shapes alone. You can remove the background, fix dark pictures and make small ones larger.
If your photos come from five different suppliers, that combination is worth more than a perfect edge, because they'll look like one shop afterwards.
50 free credits, then from $9 a month.
+ Cut, light and size in one place
+ Made for products and nothing else
- No fun extras
- A few photos a year don't need a plan
overall: Overall, good for making a messy pile of photos look related.
:::

## The ones for difficult edges

::: tool clippingmagic
best: Hair, straw, fur, and people who want to have the last word
how: Auto-Clip first, then the hair tool on the lower third of the broom
Clipping Magic cuts automatically, and then hands you the tools: keep, remove, a hair brush and a scalpel for places where the product and the background have the same color.
There's also a cleaner for color cast, so that's the blue bedsheet solved. And it makes shadows: oval, drop, cast, and reflections.
The hair tool works from clean backgrounds that are clearly different in color, they say. In other words, hang up the dark sheet.
You can edit for free, and pay when you download. $3.99 a month gets you 15 pictures.
+ The most control of all the quick tools
+ Downloading the same picture again is free
- No price for just one picture
- Fees aren't refunded
overall: Overall, this is where I'd take the broom.
:::

::: tool photopea
best: Free, careful work by hand
how: Select, Refine Edge, and painting the straw gray
Photopea is a full photo editor in a browser tab. It has a one-click background removal, but the good thing is called Refine Edge. You paint the product white, the background black and the difficult part gray, and it works out how see-through the gray part should be.
Their manual uses a glass of water, trees, hair and fur as examples, and explains why a simple mask fails on blurry edges. Ten minutes of reading, and you'll understand cutouts better than most people who sell them.
Your photo doesn't get uploaded, by the way. It all happens on your computer.
+ Free, with a real edge tool
+ Files stay with you
- One photo at a time
- You need patience and a mouse
overall: Overall, the best free option for one really important picture.
:::

::: tool affinity
best: Building the whole ad around the cutout
how: Cutout, two shadows on two layers, one line of text
Affinity is a design program for photos, vectors and layouts, free for individuals. You'd use it after the cut, or do the cut by hand in it with a mask. Automatic AI tools need a paid Canva plan.
I'd take it for the shadows. Two layers, one small and dark, one big and soft, and you can change them next week without starting over.
+ Free, and you keep every layer
+ Text stays real text
- No one-click cut in the free version that I could find
- Has to be installed and learned
overall: Overall, for the picture that will run for half a year.
:::

## The ones that give you a new place as well

::: tool pebblely
best: From cutout to scene with two clicks
how: One of the wall templates, and nothing with water
Pebblely removes the background and puts the product somewhere new. There are over 100 templates to start from, or you describe the place yourself.
It likes things that stand on something. Many of the scenes are stones, silk and tables, and a broom on silk is a strange evening. So write your own sentence for anything tall.
From $9 a month for 30 pictures. The $19 plan has 200 and makes many at once.
+ Hardly anything to learn
+ Simple price per picture
- Made for small, standing things
- You can't correct a single straw
overall: Overall, better for a candle than for a broom, and really good for a candle.
:::

::: tool productstudio
best: Shops that are on Google anyway
how: Clean cut for the listing, and one scene to try
If you've got a Merchant Center account, Product Studio is included. It can take backgrounds away, make pictures larger and build scenes, and Google suggests it on the same page where it explains the image rules.
You also find it in the Google & YouTube app on Shopify. So the picture goes back to the product without a detour over your desktop.
+ Costs nothing
+ Follows the rules it was made for
- You need Merchant Center
- Little control over edges
overall: Overall, look here first if your ad is a Shopping ad.
:::

::: tool mango
best: When the cutout is on its way into an ad
how: Cut, check on pink, one scene, and a paused campaign with it
Punchy Mango cuts out backgrounds from ChatGPT, Claude or Cursor (now Grok Build). It starts at $0.03 a picture, and you hear the price before. From there you can ask for the hallway scene, and then for a Meta or Pinterest campaign that stays paused until you've looked at it.
But there's no brush. You can't point at the lower left straw and say "that one". If the first cut isn't clean, you'll describe the problem in words, or take the photo to Clipping Magic. It also won't do sixty products in one go.
+ A few cents, no plan needed for that
+ The scene and the ad happen in the same chat
- No way to paint on the edge
- One picture after the other
overall: Overall, fine for clean shapes and a single ad. Not my choice for hair and straw.
:::

## For teams and for developers

::: tool figma
best: Cutting out right inside the ad layout
how: Three brooms in a row, selected together, one click
In Figma you select one or several pictures and choose Remove background. That's it. The cutout is already in your design, next to the text and the price.
It uses Figma's AI credits, and on the free plan the image tools only work in Figma Design. Perfectly okay for some ads.
+ Several pictures at once
+ No exporting and importing
- No special tool for fine edges
- Credits are shared with everything else that's AI in there
overall: Overall, very practical if your ads are made in Figma already.
:::

::: tool bria
best: Companies that have to ask legal first
how: The API for the cut, then packshots with a shadow
Bria trains its models only on licensed pictures, and says so loudly. You get background removal, packshots, shadows and product scenes through an API, and there's a plugin for Figma.
The first 100 pictures are free. After that you pay per picture, from $0.018.
You wouldn't open an account here for three brooms. You'd do it because you have 3,000 and a lawyer.
+ Clean story about training data
+ Cheap for each picture
- Made for developers
- No friendly editor
overall: Overall, serious and a bit dry. Some companies need exactly that.
:::

::: tool soona
best: Getting a photo that doesn't need rescuing
how: One booking, three angles, plain background
And sometimes the photo is just bad, and no button helps. Soona has real studios. You send in the broom, watch the shoot online, and say what you'd like.
A booking is $149, plus $39 for each photo you keep. Three good pictures of your best seller come to $266. You'll use them for years, and every AI tool on this list works better with them.
+ Photographers who know how to light an edge
+ You keep the license
- Real money and real shipping
- Slower than three seconds
overall: Overall, worth it for the one product that pays your rent.
:::

## What I'd do with your photo

- **One product, simple shape:** Pixelcut, and you're done in a minute.
- **New products all the time:** Photoroom, or Claid if the light is bad.
- **Hair, fur, straw, lace:** Clipping Magic, or Photopea if you've got time and no budget.
- **It's for Shopping ads:** Product Studio.
- **It's for one ad on Instagram, tonight:** Punchy Mango, if the edges are clean.
- **Nothing works:** take the photo again. I'm serious. A dark bedsheet is the best tool in this post.

If you'd like to build whole scenes with your product next, there's a longer post on [making product photos for ads with AI](/blog/how-to-make-product-photos-for-ads-with-ai).

Cutting things out used to be a job. People sat in rooms and did it for days, with a little pen tool, and they were good at it. That job is a button now, and what's left over is taste. Where does it stand, where does the light come from, should it be cut out at all?

So look inside the loop. There's always a bit of kitchen left in there.
