---
title: How to add a voiceover to a video ad with AI
keyword: ai voiceover for video ads
kind: How to
live: 2027-02-22T14:22:00Z
desc: Add an AI voiceover to a video ad step by step. Time the words to the cut, direct the voice, mix it with the music, and pick from 12 tools.
---
Film somebody fixing a bike without sound and it's oddly calm. A hand, a wrench, a wheel going round.

Now imagine a voice on top that says, "In this video, you can see a bicycle being repaired."

Yes. We can. Thank you, voice.

That's what goes wrong with most voiceovers. The voice itself is fine. AI voices are good enough by now that you often can't tell. But it says what we're already seeing, it talks from the first frame to the last, and the music fights with it the whole way.

So this post is less about *which* voice and more about getting one onto a video, properly. Where it speaks, where it shuts up, how loud it is, and what to do when a sentence is half a second too long. We'll do it with one short ad, and then I'll go through 12 tools, with their licenses, because the free ones often don't let you run the result as an ad.

## The Spokesperson

It's a van. A bike mechanic called Noor drives it to your house, fixes your bike in front of the garage, and leaves. A tune-up costs $69. The van is called The Spokesperson, and yes, she's proud of that.

(The van, Noor and the pun are invented by me. The pun I'd like to apologize for.)

Her video's already cut. It's 15 seconds, upright, filmed on a phone:

- **0 to 3:** a rusty bike in a garage, behind a lawn mower
- **3 to 7:** the van pulls up, the back door opens, tools everywhere
- **7 to 12:** hands, wrench, chain, wheel spinning
- **12 to 15:** somebody rides off, then the name and "Book your street"

And that's the first rule. **Finish the picture first.** If you make the voice and then change the cut, you'll do the voice again.

## Step 1: Write down what the picture already says

Take your video and make two columns. On the left, what we see. On the right, what we *can't* see.

We see a rusty bike. We can't see that it's been there since you moved in. We see a van. We can't see that you don't have to go anywhere. And nobody can see $69.

The right side is your script. That's really all there is to it.

::: prompt Find what the voice should say
Here's my finished 15-second video ad, shot by shot:
[paste the times and what's in each shot]

The offer: [what, price, where].

1. For each shot, list what a viewer understands without any sound.
2. List what they can't know from the picture but need to know.
3. Pick the three most important things from list 2. Only these may go into the voiceover.
4. Tell me which shot is best without any words.

Don't write the script yet.
:::

Number 4 matters. In Noor's ad it's the spinning wheel. That sound is *lovely*. Why would anybody talk over it?

## Step 2: Fill in a time map, not a script

A normal script is a block of text. Somebody reads it, it takes 17 seconds, and then you start squeezing.

I'd do it the other way round. First decide where there's room to talk, then write lines that fit in there.

- **0.5 to 3:** talk
- **3 to 7:** talk, but only half of it
- **7 to 10:** shut up, wheel
- **10 to 13:** talk
- **13 to 15:** nothing, only the name

How many words is that? Two and a half per second is a relaxed pace. So the first gap has room for six words, the second one for about five, the third for seven.

And here's what comes out:

*"That bike's not dead."* (four words)
*"It just needs a visit."* (five)
wheel, wheel, wheel
*"Tune-up at your door. Sixty-nine dollars."* (seven, if you're nice)

Sixteen words in 15 seconds. It feels like far too little when you read it. In the video it'll be exactly enough.

::: prompt Write lines for the gaps
Write a voiceover for my video ad. It has to fit into these gaps:
[0.5 to 3 s] [3.5 to 5.5 s] [10 to 13 s]

Rules:
- At most 2.5 words per second in each gap. Count them and write the number behind each line.
- Every line is a full thought. No sentence runs across two gaps.
- Only use these facts: [three facts].
- Never describe what's on the screen.
- Write numbers the way they're spoken, "sixty-nine dollars".
- Give me three versions: dry, warm, and one where the voice is talking to the bike.
:::

I want to hear the one where it's talking to the bike.

## Step 3: Cast the voice, then give it a job

Don't scroll through 1,000 voices. You'll like all of them after ten minutes. Write one sentence about who's talking, and listen to four.

For Noor: *a neighbor who knows about bikes, mid-thirties, a bit amused, in no hurry.* So no radio announcer and no "HEY GUYS".

Then give directions. Every tool does that differently. In ElevenLabs you write notes in square brackets inside the text, like *[whispers]* or *[sighs]*. In Google's newest speech model the mood goes into a separate field, and only short things like a pause go in the text, in angle brackets. Its guide explains why: the text gets read out word for word. So if you write "say this warmly" in the wrong box, somebody will warmly say "say this warmly".

Make **each line as its own file**. Three lines, three files. It's the most useful thing in this post. You can move them around, and when line two sounds odd, you only do line two again.

And take three tries of each. They're always a little different, and the second one often has the better pause.

### Words it'll get wrong

Brand names, streets, prices, short forms. Listen to those first.

"Noor" could come out like "nor". Write it the way it sounds, "Noo-r", and try again. Some tools also understand phonetic spelling, which is great if you're the kind of person who can write it. For the price, use words and not the $ sign.

## Step 4: Put it on the video

Now open the video in an editor and set up four tracks. Any normal editor can do that.

1. **The video**, with its own sound (the wrench, the van door)
2. **The voice**, three files, each in its gap
3. **The music**
4. **The captions**

Start each line a tiny bit *after* the cut, not right on it. A quarter of a second is enough. We look first, then we listen. If picture and voice change at the same moment, it feels like a slideshow.

If a line is too long, there are three things to try, in this order. Cut a word. Move the line a bit earlier. Speed it up by 5%. More than that, and she sounds like the end of a radio ad for a bank.

## Step 5: Make the music polite

Most ads with a voice have the same mistake: the music's too loud. You don't hear it yourself, because you know the words by now.

What you want is called **ducking**. The music goes down when somebody talks and comes back up after. Many editors have a button for it. If yours doesn't, lower the music by hand under each line.

I don't have a magic number, because every song is different. But I have a test. Play the ad on your phone, quite low, with the tap running. If you can still understand the $69, it's good.

About the music itself: a popular song from inside an app usually isn't cleared for ads. TikTok wants businesses to take music from its Commercial Music Library, and that license only counts on TikTok. If you want to make your own, there's a [list of AI music generators for video ads](/blog/best-ai-music-generators-for-video-ads).

## Step 6: Watch it without sound

You've just spent an hour on sound. Now turn it off.

Many people will see your ad like this. Meta says it itself, most video ads in the feed on phones play without audio. So put captions on it, and read them as if you'd never heard the voice. "It just needs a visit" makes sense with the van behind it. Good.

Look at where the captions are, too. If they're all the way at the bottom, the app puts its own buttons on top of them. On TikTok and in Reels, keep them somewhere around the middle.

::: chat Sample chat, invented for this post
You: Here are my captions with the times. Could a person with the sound off understand the offer?
Claude: Mostly. They'd get that a van comes to them, and the price. They wouldn't know what a tune-up costs *for*, because "Sixty-nine dollars" appears alone, two seconds after "at your door".
You: So put them on screen together?
Claude: Yes. And write $69 in the caption. Words are for the ear, digits are for the eye.
:::

## Step 7: The two honest questions

**Do you have to say that it's AI?** On TikTok, realistic AI audio needs a label. Its rules for AI content name sound together with images and video. Other platforms and countries have their own rules, and there are more every few months, so look before you upload. If there's a switch for it, I'd use it.

**Is the voice pretending to be somebody?** "Tune-up at your door" is fine. "I've used Noor for years and she's amazing" isn't, because that voice has never owned a bike. And never copy the voice of a real person who hasn't agreed to it in writing. That includes your neighbor.

By the way, Noor could simply say it herself. Three lines into a phone, under a blanket, against the echo. (It looks ridiculous and works.) She'd have no license question and nothing to label. If you've got somebody like Noor, try that first.

## 12 tools for the voice, the cut, or both

I read the pages about features, prices and licenses for these. I haven't directed The Spokesperson in twelve studios, so please trust your ears more than my list. And if you want to dig deeper into the voices, there's a whole post with [AI voice generators for ads](/blog/best-ai-voice-generators-for-ads).

::: names
:::

## Editors that can speak

::: tool capcut
best: Doing all seven steps on one timeline
how: Typing the three lines, and sliding them under the shots
CapCut has more than 200 AI voices built in. You type a line, it lands on the timeline, and you push it where you want it. You can change speed and volume and fade things in and out right there.
The free version covers the basic editing, and Pro is $19.99 a month. Before you spend money on the ad, check the license for the voice and for every sound you've used, because its regular sounds are for personal use only.
+ Voice, cut, captions, all in one place
+ On the phone or the computer
- You need to look closely at what's cleared for ads
- Everybody knows its most popular voices
overall: Overall, the shortest way from three lines to a finished ad.
:::

::: tool descript
best: Changing one word after everything is finished
how: "Sixty-nine" becomes "seventy-nine", and nobody has to record again
Descript shows your video as text. You type a new word and an AI voice says it. That's handy when the price changes in spring.
It has stock voices in more than 20 languages, or a copy of your own voice. For Noor that'd be neat: she records it once, and small fixes are typed.
There's a free plan to look around. Hobbyist is $24 a month and exports without a watermark.
+ Corrections in seconds
+ Good at cleaning up your own recording
- Fast cuts to music are easier elsewhere
- Voices use up AI credits
overall: Overall, my pick if your ads often change by one word.
:::

::: tool veed
best: Voice and subtitles in a browser tab
how: Upload the 15 seconds, open the audio menu, paste a line
You upload your video to VEED, choose text to speech, and get a clip on the timeline. It does more than 50 languages. The subtitles are one of its strong sides, and you'll need those for step 6 anyway.
Creator is $13 a month if you pay for the year.
+ Nothing to install
+ Subtitles are quick
- The good price is yearly
- Less acting than in the special voice tools
overall: Overall, comfortable and quick, as long as the voice doesn't have to be a star.
:::

## Tools that are all about the voice

::: tool elevenlabs
best: A line with a real mood in it
how: "[amused] That bike's not dead." and three tries
Here you direct with notes in brackets. Amused, whispering, sighing, all of that works, although its guide says that some voices are better at it than others. So pick a voice that already sounds close to what you want.
There are sound effects as well, if your wheel didn't make a nice noise.
The free plan has no commercial license. Starter is $6 a month and has one.
+ The most acting
+ You can fix how a name is spoken
- Too many voices, honestly
- You still need an editor
overall: Overall, the first place I'd look for the voice of a brand.
:::

::: tool geminitts
best: Describing the voice instead of searching for it
how: "Neighbor, mid-thirties, amused, in no hurry" goes in the style field
In Google AI Studio you can use Google's own speech models. There are 30 ready voices, and you say in normal words how they should talk.
The price is almost silly. Google calculates it as less than half a cent for ten seconds, and there's a free tier with limits.
But it's a workshop for developers. You get a sound file and nothing else.
+ Directions in plain words
+ Costs nearly nothing
- Looks technical, because it is
- No timeline, no music, no captions
overall: Overall, great if a plain page with a few fields doesn't scare you.
:::

::: tool typecast
best: Listening to twenty versions and paying for one
how: Trying the bike line in six moods, then downloading the best
Typecast only counts what you download. That fits step 3 so well, because the tries are the work.
Basic is $5 a month and has a commercial license. But its page points companies to the Business plan at $69, so ask which one you need for ads. What you make for free has to name Typecast.
+ Being picky is free
+ Moods to choose from
- It's not obvious which plan is right for a small business
- The one for companies is expensive
overall: Overall, nice for people who can't decide.
:::

::: tool narakeet
best: Two ads a year and no subscription
how: $6, three lines, done until autumn
Narakeet lets you pay once. $6 gives you 30 minutes, and Noor's ad needs about seven seconds of talking.
Its rights page is easy to understand. Files from a free account are for personal use and for trying. After you've bought any plan, you can use what you make online, offline and on the radio. Make the files *after* paying.
+ No monthly payment
+ Clear rules, radio included
- It reads more than it acts
- Not much to adjust
overall: Overall, honest and cheap, for clear and friendly lines.
:::

::: tool altered
best: Your own timing with another voice
how: Noor's brother says it perfectly, but sounds twelve
In Altered Studio you speak the line yourself, and it swaps the voice. The little pause before "It just needs a visit" stays where you put it. No brackets, no style notes.
The plan that says "commercial license" is Professional, at $90 a month when paid yearly. That's a lot for one van.
+ You act, it only changes the sound
+ The timing already fits your cut
- Expensive for ads
- You have to perform a bit
overall: Overall, the best idea of them all, with a price for people who do this for a living.
:::

::: tool murf
best: Voices where you know the actors got paid
how: Choosing an actor's voice and setting the speed and pitch
Murf has a page on how it works with its voice actors. They've agreed, and they earn money when their voice gets used. I think that's worth something, especially if your ad talks about being fair.
There's a studio to click in and an API to build with. The API starts with $10 of credit, and studio quality is $0.03 for 1,000 characters.
+ Open about where the voices come from
+ Good for calm, explaining lines
- Plan prices aren't easy to find
- I wouldn't pick it for jokes
overall: Overall, a decent one, in both meanings.
:::

## Voice plus the rest of the ad

::: tool wondercraft
best: Turning the same ad into a radio spot
how: Three lines, a wheel sound and some music, and no picture at all
In Wondercraft you've got voices, music and sound effects together, with an editor to mix them. So if Noor wants to be on the local podcast too, she can do it there. (Then you *do* have to say that there's a van.)
Creator is $21 a month, paid by the year, with full commercial rights.
+ Mixing is part of it
+ Rights are clear once you pay
- Yearly payment
- A big machine for 16 words
overall: Overall, good when you need sound without a video.
:::

::: tool mango
best: Voice lines for a few cents while you're already planning the campaign
how: Asking for line one, dry and warm, and hearing both in the chat
With Punchy Mango, you ask for a voiceover in ChatGPT, Claude or Cursor (now Grok Build). The voices come from ElevenLabs, HeyGen and Google, and the Google ones can be described in your own words. A line costs from one cent, and it tells you the price before. You can order a sound effect there too.
As the same connection runs ads on ten platforms, the finished video can go into a campaign that's paused until you've looked at it.
What it doesn't have is a timeline. You can't slide a line half a second to the left, and it won't copy your own voice. For step 4 you'll be back in an editor.
+ Script, voice and campaign in one conversation
+ Pennies for a second try
- No editing of the video or the mix
- You can't clone your voice
overall: Overall, handy for the lines, and not a place to mix them.
:::

::: tool edits
best: Doing it yourself, with a phone and a blanket
how: Noor talks over her own video, three times, and keeps the third
Edits is Instagram's free video app. You put your clips together, talk over them, add captions and export without a watermark.
No AI voice needed, no plan to compare. The songs in there are another matter, so leave them out of paid ads.
+ Free, and the voice is really you
+ No watermark
- You'll hate your own voice for a day
- Nice lines need a quiet room
overall: Overall, try this before you pay for anything.
:::

## Which one gets the microphone?

- **You want one app for everything:** CapCut, and read the sound licenses.
- **Your prices change a lot:** Descript.
- **It has to be funny or tender:** ElevenLabs.
- **You make two ads a year:** Narakeet.
- **You're going to run the ad from a chat anyway:** Punchy Mango for the lines, any editor for the cut.
- **You have a Noor:** Edits. And a blanket.

I guess that soon you'll tell your editor "a bit drier, and wait for the wheel", and it'll do it. We're close. But somebody still has to notice that the wheel sounds better than any sentence you could write.

So leave a gap in there. Let it spin.
