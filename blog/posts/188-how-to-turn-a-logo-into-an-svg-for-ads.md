---
title: How to turn a logo into an SVG for ads
keyword: turn logo into svg
kind: How to
live: 2027-02-26T20:48:00Z
desc: Turn a small, fuzzy logo into a clean SVG, check it, and export the PNGs that Google, Meta and the others really accept. With prompts and 13 tools.
---
There's a file on your computer called *logo_final_small.jpg*. It's 300 pixels wide. It came out of an email signature, and it's the only one you've got.

The person who made it moved to Portugal in 2019.

On a phone it looks okay. Then an ad platform asks for 1200 x 1200, you stretch it, and your logo turns into something you'd see through a shower door.

An SVG fixes that for good. It isn't made of pixels. It's a set of instructions, like "draw a circle here, orange, this big", so the computer can redraw it at any size, for a tiny icon or for the side of a truck.

Before we start, I have to tell you something slightly annoying: you probably can't upload the SVG to your ads. I went through the image specs of Google, Meta, LinkedIn, Pinterest, Snapchat and Reddit, and they ask for JPG or PNG (Reddit takes WebP too, and LinkedIn takes GIF). So why bother? Because the SVG is the *master*. You make it once, and every PNG you'll ever need comes out of it, sharp.

So here's the plan. We trace the logo, clean it up, find the mistakes, and export a small set of files that ad platforms accept. Then 13 tools, and more than half of them cost nothing.

## A snail with a sofa

Our patient is the logo of Slowpoke Moving, a moving company I've just invented. It's a snail, seen from the side. Instead of a shell it carries a small house, and there's a sofa tied to the roof. Two colors: dark green and orange. Under it, the name in round letters.

It's a good test, because it has everything that goes wrong. A spiral. Thin antennae. Letters. And that sofa, which is about eleven pixels wide in the only file they have.

## First, look for the real one

I know you want to start tracing. Give it ten minutes first, because the best SVG is the one that already exists.

- **Search your email** for files ending in .ai, .eps, .svg or .pdf, from the year the logo was made.
- **Ask whoever printed something for you.** Truck lettering, T-shirts, business cards. Print shops ask for vector files, and they often keep them.
- **Open your old PDFs.** An invoice or a menu can have the logo in it as a real vector. Zoom to 800%. If the edge stays sharp, it's in there, and an editor like Inkscape or Affinity can take it out.
- **Write to the designer.** Portugal has internet.

If you find it, you can skip half of this post. Go straight to the exports.

## Get the best bad picture you can

Tracing copies what it sees. If it sees gray fuzz, you get gray fuzz, in high quality.

So pick the largest version you own, even if it's a photo of a sign. Then clean it before you trace it:

1. **Crop it** close to the edge.
2. **Make the background plain white.** No shadow, no paper texture.
3. **Get rid of JPG dirt.** Those are the little gray crumbs around letters.
4. **Make it bigger** if it's under about 1,000 pixels. An AI enlarger can do that, but watch what it does to letters.

::: prompt Clean my logo before tracing
This is my company logo. It's small and has JPG noise around the edges.

Make a clean, flat version at 2000 x 2000 pixels:
- exactly two colors: dark green #1F4D3A and orange #F08A24, on pure white
- hard edges, no gradients, no shadows, no texture
- the same shapes in the same places. Don't redraw it nicer, don't add details, don't straighten anything.

If a part is too blurry to know what it is, leave it as it is and tell me which part.
:::

The last line is for the sofa. If you don't write it, the AI will make a decision about the sofa. It might decide that it's a suitcase.

## Trace it

This is the easy bit. You upload, and a few seconds later you have shapes.

The settings have different names in every tool, but there are really only three that matter for a logo:

- **Colors.** Put in the real number. The snail has two plus white, so I'd allow three. If you leave it open, you may get fourteen greens, because every blurry edge counts as its own color.
- **Detail, or speckles.** Turn it down until the crumbs are gone, and stop before the antennae go too.
- **Corners and curves.** Smoother for the spiral, sharper for the roof. You can't always have both, so choose the one that hurts less. The other one you fix by hand.

And one warning about AI chats. You can ask an image model for "an SVG of my logo", but some of them *draw a new one* that looks similar. For a logo, similar is wrong. You want a trace of yours.

::: prompt Trace, don't redraw
Turn the attached logo into an SVG.

This is a trace, so follow the shapes that are there. Don't invent a new design.
Colors: only #1F4D3A and #F08A24. Transparent background, not a white box.
Keep the holes open: the windows of the house and the insides of the letters.
Afterwards, tell me how many separate shapes there are and how many colors.
:::

For a simple two-color logo, I'd expect a couple dozen shapes. If it says 900, something traced the dirt.

## The letters need different treatment

Here's what I'd do differently from most guides. I wouldn't trace the name at all.

Letters are what people look at most, and traced letters always go a little wobbly. An "o" gets a flat spot. A "g" loses its waist. You can't say what's wrong, it just looks like a photocopy.

So find out which font it is and type it again. Then turn the text into shapes ("convert to path" or "outline" in most editors), so it looks the same on a computer that doesn't have the font.

::: prompt Which font is this?
Look at the words in this logo: "Slowpoke Moving".

Name five fonts that could be it, the most likely one first. For each, say which letter fits and which letter doesn't.
Look closely at the g, the k and the w.
Tell me honestly if it looks drawn by hand, because then I'll trace it after all.
:::

Check the license of the font too, if you're going to install it. Many are free for business use, and some really aren't.

## Zoom in and look for trouble

Open the SVG in any editor, go to 800%, and take five minutes for this. It's a bit like checking an apartment before you sign.

- **Holes.** Are the windows of the house see-through, or filled with white? White looks fine on white. On an orange ad you'd get white windows, and white insides in every "o".
- **Hairlines.** Sometimes there's a very thin gap between two colors that touch.
- **The background.** Is there a big white rectangle at the very back? Click on the corner. If something gets selected, delete it.
- **Hidden pictures.** Some "converters" only wrap your JPG in an SVG file. If it goes blurry when you zoom, you've been had.
- **Crowded points.** A clean circle needs only a few points. If yours has sixty, simplify the path.

Then put it over the old picture at half transparency. If the snail has lost weight, you'll see it here.

## Make four versions, not one

Now the master is ready, and you can do the part that ads are asking for. I'd save these as SVG first:

1. **Full logo:** snail and name.
2. **Only the snail.** For squares and circles. At the size of a fingernail nobody can read "Slowpoke Moving" anyway.
3. **Wide:** snail on the left, name on the right.
4. **One color.** All dark green, or all white, for busy photos.

Don't make the spiral thinner to fit it into the small one. If the antennae disappear at 48 pixels, make a version of the snail with thicker antennae. Big brands do that all the time and nobody tells you.

## Export what the platforms want

Here's what I found in the help pages:

- **Google** wants a square logo, 1200 x 1200 recommended, and for Performance Max an optional wide one at 1200 x 300. Those can be up to 5 MB. For Demand Gen campaigns the logo may only have 150 KB, so check that number before you upload.
- **Meta** has no logo slot in a normal image ad. It shows your page's profile picture, so that's where the snail goes.
- **LinkedIn, Pinterest, Reddit and Snapchat** also show a profile or a brand name next to the ad. Same thing: give them the square one.

And there's a trap that I hadn't thought about. Google says that a logo with a transparent background may be put on white, and it tells you to avoid mostly white logos on transparent. So if you upload the lovely white version, you've uploaded nothing. White snail, white wall.

For Google I'd upload the snail in green on a solid background. Google's display guide also says to stay away from extra flair and colorful backgrounds behind a logo, so white is the boring and correct choice.

::: prompt Export list from my SVG
From the attached SVG, make these PNG files:

- slowpoke-square-1200.png: only the snail, 1200 x 1200, white background, about 10% empty space on each side
- slowpoke-wide-1200x300.png: snail and name, white background
- slowpoke-square-clear-1200.png: only the snail, transparent
- slowpoke-white-clear-2000.png: one-color white, transparent, for dark photos

Sharp edges, exact hex colors #1F4D3A and #F08A24. Tell me the size of each file in KB.
:::

One more thing: please don't paste the logo into the corner of every picture. For its display ads, Google asks you not to lay a logo over the image at all, because it can end up in the ad twice. If the logo is on a real thing in the photo, that's allowed. So for Slowpoke: photograph the truck.

::: chat Sample chat, invented for this post
You: I put the white logo into Google Ads and the preview is empty.
Claude: The file is white on transparent, and Google can place it on a white background. It's there, you just can't see it.
You: Should I put a green square behind it?
Claude: I'd use the green snail on white instead, and keep the white version for dark photos and for the truck.
:::

## Put it somewhere you'll find it

Make a folder with the word *logo* in it, and put the SVG, the four versions, the PNGs and a text file with the two hex codes inside. Send it to one other person.

I'm only half joking about the second part. The next time this happens, *you* might be the one in Portugal.

## 13 tools for getting from JPG to SVG

What you read here comes from their own pages and manuals. I haven't put the snail through all of them. But nearly every one lets you try before you pay, so you can run your own logo through three of them in ten minutes and keep the best one.

::: names
:::

## Upload, wait, done

::: tool vectorizer
best: A clean result from a bad file, without knowing anything
how: The 300-pixel snail, untouched, just to see how far it gets
Vectorizer.AI doesn't only follow the outline. It recognizes circles, stars and rounded rectangles and puts in real ones. For a logo that's a big difference, because a logo usually *is* circles and rectangles.
It takes PNG, JPG, GIF, BMP and WebP, and you get SVG, PDF, EPS or DXF. You can look at the whole result for free, zoom in, compare it with the original and change the palette.
Only the download costs money, $9.99 a month. There isn't a price for a single file. So get everything traced in the same month: the logo, the old stamp, your cousin's band.
+ You see it before you pay
+ Real shapes and few points
+ You can choose which corners stay sharp
- You start a subscription for one logo
- You'll have to remember to cancel it
overall: Overall, the first one I'd upload a really bad file to.
:::

::: tool vectormagic
best: Fixing the trace yourself, without learning to draw
how: Joining the two halves of an antenna with the pixel editor
Vector Magic picks the settings for you and then lets you correct it. The nice idea is how you correct it. You don't push points around, you paint pixels. If a line is broken, you color in the gap and it traces it again.
Online it's $9.95 a month, and you can preview without paying. Pictures can be up to 2 megapixels there, which is plenty for our problem. There's also a desktop version for $295, one payment, that does many files at once and saves AI files.
+ Repairs that anybody can do
+ You can buy it once and keep it
- The desktop price is only worth it if you do this a lot
- SVG, EPS and PDF online, the other formats are desktop only
overall: Overall, good if the trace is 95% right and the last 5% drives you crazy.
:::

::: tool recraft
best: Tracing it, and then making more things in the same style
how: The snail first, and then a snail with a piano and a snail in the rain
Recraft has an SVG converter on its website. You drop in a PNG, JPG or WebP of up to 5 MB, look at before and after, and sign in to download.
What it has over the first two is what happens next. You can bring down the number of colors, recolor everything, or have it draw new vector pictures from a sentence.
Mind the plan, though. The free one is for personal use, and commercial rights start with Basic at $12 a month. A logo for a company is about as commercial as it gets.
+ Traces and draws in one place
+ Reducing colors is one step
- Free isn't for business
- Tempting to "improve" the logo while you're there
overall: Overall, the pick if you need a small family of drawings and not only one file.
:::

::: tool kittl
best: Making a T-shirt and a sticker out of the snail the same afternoon
how: The trace, then the name in a curve above it
Kittl is a design tool in the browser, with templates, mockups and a lot of lettering. A vectorizer and vector editing are part of it, and some of the image models it offers make vectors directly.
So it's more than you need for one conversion. But if you've got the crew shirts to do as well, you can see the logo on a shirt without printing a shirt.
The free plan comes with 100 AI tokens, one time. Pro is $19 a month.
+ Really good with type
+ Mockups included
- A whole design tool for a small job
- The free tokens don't come back
overall: Overall, for people who'll keep going after the logo is done.
:::

::: tool mango
best: Getting the SVG in the same chat where the ads are
how: The "trace, don't redraw" prompt, then the four versions
Turning a logo into an SVG is one of the small jobs that Punchy Mango can do, next to cutting out backgrounds and sharpening. You ask for it in ChatGPT, Claude or Cursor (now Grok Build), it tells you the price, and you say yes or no.
I like it for the boring reason that the logo is where the ads get made afterwards. You can ask for a picture of the truck next and put it in a paused campaign.
But you can't touch anything. If one antenna is crooked, there's no point you could grab. You'd open the file in Inkscape or Figma and do it there.
+ No separate subscription for one file
+ You know the cost before it starts
- No editor, not even a small one
- You have to check the result somewhere else
overall: Overall, handy if you're in that chat anyway. As a pure tracing tool, the first two give you more to look at.
:::

## Free, and it runs on your side of the internet

::: tool vtracer
best: Colored logos, for nothing
how: Three sliders, and stopping when the crumbs are gone
VTracer is free, open source and has a small web app. You drop the picture in and pull at the sliders: how much detail, how big a speckle has to be before it counts, how smooth the curves are.
You watch the result change while you pull. I think that's the best way to understand what tracing does, even if you use something else in the end.
Then you save the SVG. It's a tool by developers, so there's no cheerful robot and no help button either.
+ Free, with no account
+ You see every change right away
- No editing afterwards
- The words on the sliders need some guessing
overall: Overall, what I'd try before paying anybody.
:::

::: tool svgcode
best: A quick trace without installing or signing up
how: One color, for the version on the invoice
SVGcode is a little web app by a developer who built it on top of Potrace, a tracing program that has been around forever. Open the picture, choose color or monochrome, suppress the speckles, save or copy the SVG.
It cleans up the file as well, so there's less junk in it. For a logo with one color it's all you need.
+ Free, and open in five seconds
+ Color and one-color modes
- Looks like a control panel
- With a fuzzy file you'll fiddle for a while
overall: Overall, a very good free tool that hardly anybody knows.
:::

::: tool inkscape
best: Tracing and repairing in one free program
how: Path, Trace Bitmap, and then the node tool for the spiral
Inkscape is a complete drawing program for vectors, free and open source. You import the picture, go to Path and then Trace Bitmap, and play with the settings while the preview updates.
Their own guide is refreshingly honest about it. It says that you'll be disappointed if you expect a 100% faithful copy, and that it's ideal for dark shapes on a light background. With colors, you get one object per color, stacked on top of each other.
A snail in two colors is fine. A sunset isn't.
+ Free forever, for Windows, Mac and Linux
+ You can fix every single point
- Your first hour will be confusing
- Colored logos arrive as a pile of layers
overall: Overall, the one that can do everything, if you give it a Sunday.
:::

::: tool photopea
best: Cleaning the fuzzy picture before you trace it
how: Levels until the gray crumbs are white, then a crop
Photopea is a photo editor that works like the big expensive one, but in a browser tab. Your files stay on your own computer, because it doesn't upload them.
I'd use it for step one: contrast up, dirt away, white background. It has a chapter about turning bitmaps into vectors in its manual too, and it opens AI, EPS, PDF and SVG files. So if you find an old file with a strange ending, throw it in here first and see what's inside.
+ Opens almost any old file
+ Free, nothing to install
- Lots of menus
- As a tracing tool it isn't the obvious choice
overall: Overall, the bench where you clean things before the real work.
:::

## Where you fix it and keep it

::: tool affinity
best: A real design program for zero dollars
how: Image Trace, then typing the name again in the right font
Affinity does vectors, photos and layout, and it's free for individuals on Mac, Windows and iPad. (They write "seriously" next to it, so I guess people keep asking.)
Its Image Trace turns a flat picture into editable curves. After that you're already in a proper editor, so you can swap the letters, fix the roof and export all the sizes.
The AI tools in it need a paid Canva plan. For this job you don't need them.
+ Trace, repair and export in one app
+ You can work on the photo and the vector together
- You have to install it
- It's a professional tool, and it feels like one
overall: Overall, if you want to own one program for your brand, make it this one.
:::

::: tool linearity
best: Doing it on an iPad, with a pencil
how: Basic Shapes mode, because a logo isn't a photo
Linearity Curve used to be called Vectornator. Its Auto Trace has four modes: photo, sketch, illustration and basic shapes. That's smart, because a snail logo and a holiday photo need opposite things. There are sliders for detail and for color.
There's a free plan. Pro, at $10 a month, adds more export options and unlimited use.
+ A mode that fits simple logos
+ Nice if your logo began as a drawing on paper
- Check what the free plan lets you export
- The company talks mostly about its AI design tool now
overall: Overall, for people who'd rather draw than click.
:::

::: tool figma
best: The four versions and all of the exports
how: One page, four frames, and every size with one button
Once you've got an SVG, drag it into Figma. It becomes shapes that you can edit. Make a frame of 1200 x 1200 and one of 1200 x 300, put the snail in, and export both as PNG.
Next year, when some platform wants a new size, you'll open the same file and add a frame. It's free for that.
+ Exact sizes, again and again
+ Easy to share with whoever does your ads
- Not where I'd do the trace
- One more account
overall: Overall, the cupboard where the logo should live.
:::

::: tool svgomg
best: Making the finished file small and tidy
how: Only for the website, and with a copy of the original next to it
SVGs from tracing tools carry junk: comments, hidden layers, numbers with nine decimals. SVGOMG throws it out. You drag in the file, watch it shrink, and check that the picture still looks the same.
Ads don't need this, since you upload a PNG there. But the same logo sits on top of your landing page, and there every bit helps.
Leave the number precision alone, or go down one step at a time. If you overdo it, your spiral gets corners.
+ Free, open source, instant
+ Shows before and after
- Does nothing for the ad itself
- Easy to go too far
overall: Overall, a one-minute job at the very end.
:::

## So, which three would I open?

- **You never want to think about this again:** Vectorizer.AI for a month, download, cancel.
- **You don't want to pay:** Photopea to clean, VTracer to trace, Affinity to repair.
- **Your logo has one color:** SVGcode, and you're done before the coffee is.
- **It was drawn on a napkin:** Linearity Curve.
- **You want new drawings that match:** Recraft, on a paid plan.
- **You're in the middle of making ads in a chat:** Punchy Mango, and then a careful look in Figma.

If the logo is so broken that nothing works, ask a designer to redraw it. For a snail with a sofa, that's a small job, and you can say "please send me the SVG *and* the font name" before you pay.

And once it's sharp, you'll want pictures to go with it. I compared [the AI image generators for ads](/blog/best-ai-image-generators-for-ads) in another post.

I hope that ad platforms start to accept SVGs one day. It would make a lot of sense. Until then, you've got a folder, four versions and two hex codes, and that's more than most companies ten times your size can find on a Monday morning.

Now send a copy to someone. You know why.
