---
title: How to add sound effects to ads with AI
keyword: add sound effects to ads ai
kind: How to
live: 2027-04-03T12:37:00Z
desc: Add AI sound effects to a video ad in six steps, with a cue sheet, prompts, mixing levels and checks. Includes licensing rules for ads and 12 tools.
---
Sound effects can make a product feel real. A lid clicks shut, a zipper closes or a machine starts, and the viewer understands what happened before anyone explains it. In a short ad, that saves time.

Effects can also distract. If every cut has a whoosh and every movement has a noise, nothing stands out and the voice becomes harder to follow. The work is mostly about choosing a few sounds, placing them accurately and keeping the rest quiet.

This guide shows how to plan, generate, place and mix sound effects for a video ad. It then explains which licenses cover advertising and compares 12 tools, based on their websites and license information from December 2026. If you only need help choosing a generator, see our comparison of [AI sound effect generators for ads](/blog/best-ai-sound-effect-generators-for-ads).

## What you need before you start

- **A finished picture edit:** add sound once the cuts are final. Every later change moves the effects out of place.
- **A video editor with several audio tracks:** CapCut, Descript and VEED are covered below.
- **A sound source:** a generator, a library or your own recordings.
- **A license for commercial use:** check it before you download the final files.
- **A phone and headphones:** you'll need both for the final checks.

There are two ways to use AI. **Text to sound** creates an effect from a written description and gives you control over single sounds. **Video to sound** analyzes the picture and adds effects where something moves. Text works better for one important product sound, video for many small movements.

The steps use a 15-second ad for a suitcase with quiet wheels as an example.

## Step 1: Write a cue sheet

A cue sheet lists every sound with its time. Watch the ad without audio and note each moment that needs one:

| Time | Picture | Sound |
|---|---|---|
| 0.0 to 3.0 s | An old suitcase rolls over paving stones | Loud, hard wheels |
| 3.0 s | The owner stops | Wheels stop suddenly |
| 4.0 s | The new suitcase closes | Zipper and latch click |
| 5.0 to 10.0 s | The new suitcase rolls over the same stones | Very soft rolling, quiet street |
| 12.0 s | Price and product name | No effect |

Then remove everything that only repeats what the picture already makes clear. For a 15-second ad, three or four effects are usually enough.

## Step 2: Choose the main sound

One effect should carry the message. In this example, it's the noise of the old wheels, because it demonstrates the problem that the new suitcase solves. For a drink, it could be the can opening. For an app, it could be the notification that confirms a payment.

The main sound should belong to the problem or to the product. Avoid using it for a logo animation, since that adds volume but no information. All other effects support it and are mixed lower.

## Step 3: Generate the effects

A useful prompt describes four things: the objects, the place, the length and the ending. "Suitcase sound" leaves too much open. This version is clearer:

::: prompt Main sound effect
Hard plastic suitcase wheels rolling fast over uneven paving stones on a quiet street. Close perspective, outdoors, daytime. Steady rolling for three seconds, then a sudden stop. No voices, no music, no birds, no traffic.
:::

The place influences the echo, and the exclusions stop the model from adding a background you'd have to remove. Create at least four versions of the main sound and two of the others. Judge them together with the picture, because an effect that sounds impressive alone may be too large for the scene.

You can also let an AI assistant prepare the list:

::: prompt Cue sheet and sound prompts
Here is my ad, second by second: [describe each shot with its time].
Length: [X] seconds. The voice-over runs from second [X] to second [X].

1. List the moments where a sound would help the viewer understand the ad.
2. Choose the most important one and explain why.
3. Reduce the list to a maximum of four sounds.
4. Write a prompt for each sound with the objects, place, length and ending. Exclude music, voices and background noise.
5. Mark the seconds that should have no effects.
:::

## Step 4: Place each sound on the correct frame

1. Put every effect on its own track.
2. Zoom in until you can see individual frames.
3. Remove the silence at the beginning of the file. Generated effects often start slightly late.
4. Align the loudest point of the sound with the moment of contact, for example when the latch closes.
5. Play the section at normal speed. If it feels early, move the sound one frame later.
6. Add a very short fade at the end so that it doesn't cut off abruptly.

At 30 frames per second, one frame lasts about 0.03 seconds. A shift of three or four frames is already noticeable for clicks and impacts.

## Step 5: Set the volume

Start with the voice at a comfortable level and mix everything else below it. This order works for most ads:

1. Voice-over
2. Main sound effect, for a short moment
3. Smaller effects
4. Music
5. Background atmosphere

As a starting point, set music about 15 to 20 decibels below the voice and adjust it by ear. Lower the music briefly when the main effect plays. Don't place an important effect under a product name or price.

Leave some quiet sections as well. In the example, the soft rolling between seconds 5 and 10 is convincing because the first scene was loud. Constant sound would remove that contrast.

## Step 6: Check the ad before you publish it

- **Phone speaker:** small speakers reproduce deep sounds poorly. If an impact disappears, choose a version with more high and middle frequencies.
- **Headphones:** listen for clicks, noise and hard cuts.
- **Low volume:** the voice should still be easy to understand.
- **No sound:** the message must also work with captions and pictures, because many social media users watch on mute.
- **Exported file:** check the final file and not only the project. Audio can shift or become too loud during export.

## Which licenses allow sound effects in ads?

"Royalty-free" doesn't always mean that paid advertising is included. This was the situation on the providers' pages in December 2026:

| Source | Use in ads |
|---|---|
| ElevenLabs | Paid plans, from Starter |
| Stable Audio | All plans, including free. Companies with more than $1 million in annual revenue should contact Stability AI |
| Mirelo | Paid plans or purchased credits, not the free plan |
| Krotos Studio | Ad rights are listed from Pro |
| Freesound | Depends on each file. CC0 is the simplest, NonCommercial excludes ads |
| Epidemic Sound | Pro or a business plan for digital ads |
| Libraries inside editors and social apps | Check every platform on which the ad will run |

Save the license page, your invoice and the original file with the project. If a platform questions the audio later, you can show where it came from.

## Common problems

- **The generator adds music or voices:** name them as exclusions and shorten the description.
- **The effect sounds artificial:** search a library for a real recording, or combine two quiet layers.
- **The ad sounds overloaded:** mute all effects and add them back one by one. Stop when the message is clear.
- **The sound and picture drift apart:** check that the project and the recording use the same frame rate.
- **The voice is difficult to understand:** lower music and atmosphere before you raise the voice.

## 12 tools for adding sound effects to ads

::: names
:::

## Creating and finding sounds

::: tool elevenlabs
best: Generating a specific product sound from a description
ElevenLabs is an AI audio platform with sound effects, voices, music and dubbing. The effects can be created from text or selected from a library. It suits marketers who want speech and effects from the same provider.
For Step 3, enter the object, place and ending and choose the length, up to 30 seconds. It returns several versions, so you can compare them with the picture. The result is a file that you place in an editor yourself. Compared with Mirelo, you decide on each sound individually, which is an advantage for short ads. You need Starter at $6 a month to use the results commercially.
* **Text to sound:** follows details about materials, distance and room.
* **Effects library:** offers finished sounds as a starting point.
* **Speech and music:** can be created in the same account.
+ **Precise descriptions:** well suited to one important effect.
+ **Low monthly cost:** effects and voice-over share one plan.
+ **Several results:** the comparison is part of the process.
- **No commercial rights for free:** test files can't go into an ad.
- **No picture reference:** you set the timing manually.
overall: ElevenLabs is the best general choice for ads with a few clearly defined effects. For a video with many small movements, Mirelo saves more time.
:::

::: tool stableaudio
best: Background atmosphere without a production budget
Stable Audio, from Stability AI, generates music and sound from text or an audio reference. You can define the length, and tracks can run for several minutes. It's intended for creators and companies that need licensed audio.
It's particularly useful for continuous sounds such as rain, a train station, an office or the quiet street in our example. You can create a background that lasts exactly as long as the scene. The free plan contains 50 credits a month, about 12 tracks, and also includes a commercial license. Short and precise impacts may need more attempts than in a specialized generator. The company states that its training material is licensed.
* **Length setting:** generates audio to match the scene.
* **Audio reference:** uses a sound as the basis for a new version.
* **Music and effects:** created with the same credits.
+ **Commercial use on the free plan:** unusual among audio generators.
+ **Unlimited downloads:** available on every plan.
+ **Good for longer beds:** reduces the need to repeat a short file.
- **No video analysis:** placement remains manual.
- **Revenue condition:** larger companies need to ask about a license.
overall: Stable Audio is the most economical source for atmosphere and simple music. For a detailed product click, compare the result with ElevenLabs.
:::

::: tool mirelo
best: Adding many synchronized effects to an existing video
Mirelo creates sound effects from video. It recognizes movements and events and adds steps, impacts and background sounds at matching points. It works in the browser, through an API, in ChatGPT and Claude, and as a plugin for editors such as Premiere.
Upload the finished cut to combine Steps 3 and 4. Mirelo can keep dialogue, remove music that's already part of an AI video and maintain a consistent sound across several clips. Review the result critically, because it may add effects to movements you'd prefer to leave silent. Creator costs $20 a month for 20,000 credits. The free plan adds a watermark and doesn't allow commercial use.
* **Video to sound:** synchronizes effects with the picture.
* **Dialogue protection:** retains speech while replacing other audio.
* **Clips up to 10 minutes:** processes a complete edit.
+ **Saves placement time:** useful for scenes with many actions.
+ **Repairs AI video audio:** removes unwanted music from generated clips.
+ **Stereo movement:** follows the direction of the action.
- **Less control over the main effect:** you may need to replace it separately.
- **Paid use for ads:** the free result is only a preview.
overall: Mirelo is a strong option for silent AI videos and detailed product demonstrations. For three effects, a text generator is simpler and cheaper.
:::

::: tool krotos
best: Performing movement sounds in real time
Krotos Studio is sound design software for Mac and Windows. You play footsteps, fabric, impacts, vehicles or atmosphere with a mouse, keyboard or MIDI controller. It can be connected to Premiere Pro and DaVinci Resolve.
The method is useful when speed and intensity change during a shot. For the suitcase, you could follow the rolling movement while the video plays, instead of generating many versions. Video to Sound can also analyze a clip. The Studio plan is described for social and client work, while the license for ads is listed from Pro at $49.99 a month, billed yearly. Sales are frequent, so confirm the renewal price.
* **Live performance:** changes a sound with your movement.
* **Sound library:** includes more than 33,000 WAV files on Studio.
* **Editor plugins:** transfer effects to the timeline.
+ **Natural variation:** movements don't sound like a repeated sample.
+ **Professional control:** single layers can be adjusted.
+ **Full trial:** five days to test the software.
- **High price for occasional use:** ad rights require the more expensive plan.
- **Installation and practice:** it takes longer to learn than a web generator.
overall: Krotos Studio suits editors who design sound regularly. A marketer with one ad a month will be faster with ElevenLabs.
:::

::: tool freesound
best: Finding real recordings of everyday objects
Freesound is a collaborative database of audio recordings. Its users upload nature sounds, machines, rooms, instruments and everyday objects. An account is free, and the project began at the Universitat Pompeu Fabra in Barcelona.
Use it if a generated sound isn't convincing or you need a real location. Search for the object, then filter by license before you listen. CC0 files can be used without naming the author. Attribution requires a credit, which is difficult in a short ad, and NonCommercial files aren't suitable. Quality varies because contributors use different equipment, so listen for wind, noise and echo.
* **License filter:** separates CC0 from restricted files.
* **Detailed descriptions:** often name the object, place and equipment.
* **Collections:** group sounds for a project.
+ **Real recordings:** helpful for unusual materials and places.
+ **Free of charge:** no plan or credits.
+ **Large variety:** covers sounds missing from commercial libraries.
- **Individual licenses:** every file needs a check and a record.
- **Uneven quality:** some files require cleaning.
overall: Freesound is a valuable source if you check the license carefully. Agencies that prefer one standard contract should use Epidemic Sound.
:::

::: tool epidemicsound
best: Professional recordings under one advertising license
Epidemic Sound offers over 250,000 sound effects and variations as well as 55,000 music tracks. The files are prepared for video production and can be searched by category. Plans exist for creators, professionals and companies.
Instead of writing a prompt, you compare finished recordings and download the best one. That's efficient for common sounds such as doors, switches, cloth or city streets. Studio can also suggest music and effects for an uploaded video. For digital ads, choose Pro at $16.99 a month with yearly billing or a business plan. Creator permits boosted posts but not every type of paid ad.
* **Effect categories:** make common sounds easy to find.
* **Studio:** adds a first soundtrack along the video.
* **Plugins:** connect the library with Adobe and DaVinci Resolve.
+ **Consistent quality:** less cleaning than with a community library.
+ **One license for effects and music:** simplifies records.
+ **Coverage continues:** published work stays licensed after cancellation.
- **No completely new sounds:** you depend on the catalog.
- **Advertising requires Pro:** the cheapest plan can be misleading.
overall: Epidemic Sound is a reliable solution for teams that produce ads all year. If you only need one effect, Freesound or a generator costs less.
:::

## Editing and mixing

::: tool capcut
best: Placing a few effects quickly on a phone or computer
CapCut is a free video editor with additional paid AI functions. It runs on mobile devices, desktop computers and the web. Many social media teams already use it for cutting and captions.
Import your effects and place each one on a separate audio track. Zoom into the timeline, trim the start and adjust the volume. You can add text for people who watch on mute in the same project. The free editor is sufficient for Steps 4 and 5. CapCut also has its own sound library, but the permissions can differ by use and platform. For paid ads, files with a separate commercial license are the safer option.
* **Multiple audio tracks:** separate voice, music and effects.
* **Volume points:** lower music during speech.
* **Automatic captions:** support viewers without sound.
+ **No cost for basic editing:** AI plans aren't required.
+ **Available on phones:** useful for quick corrections.
+ **Fast export:** creates the common social formats.
- **Unclear rights for some library sounds:** check before advertising.
- **Precise work is harder on a small screen:** use the desktop version for impacts.
overall: CapCut covers the needs of most short ads. Editors who require detailed audio repair should use specialized software.
:::

::: tool descript
best: Adding effects between spoken sentences
Descript edits recordings through their transcript. It's designed for interviews, podcasts, demonstrations and other videos in which speech leads the story.
Because you see the words, it's easy to find pauses for an effect. Place a click after the sentence that describes it, or remove a pause that slows the ad down. Studio Sound reduces room noise before you add music. The timeline allows further adjustments, but editing single frames is less convenient than in a traditional video editor. The free plan covers one media hour a month, and Hobbyist removes the watermark.
* **Transcript editing:** cuts speech and picture together.
* **Studio Sound:** improves recordings with noise and echo.
* **Layers and timeline:** place additional audio under the speech.
+ **Protects clarity:** effects can be placed around the voice.
+ **Quick cleanup:** filler words and long pauses are easy to remove.
+ **Collaborative review:** colleagues comment directly in the project.
- **Not designed for complex impacts:** fast action needs another editor.
- **Media limit:** long recordings use the monthly hours.
overall: Descript is a good choice for founder videos and testimonials with two or three effects. For ads without speech, use CapCut.
:::

::: tool veed
best: Reviewing captions and sound together in a browser
VEED is an online editor for marketing and social video. It includes subtitles, audio cleaning, brand templates, avatars and generative models. You don't have to install anything.
Upload the video, add the effect files and adjust their position and volume. The strength of VEED is the combination with captions. You can display a sound such as "click" as text when it supports the message for people on mute. A review link makes it easy to ask colleagues whether an effect is too loud. On yearly billing, Creator is $13 a month for each user. For very accurate placement, a desktop timeline gives more control.
* **Subtitle editor:** adjusts words, timing and style.
* **Noise removal:** cleans the original recording.
* **Share links:** collect feedback before export.
+ **Accessible from any computer:** no powerful device is needed.
+ **Good for silent viewing:** text and sound are planned together.
+ **Simple layout:** suitable for occasional editors.
- **Less precise audio work:** advanced mixing options are limited.
- **Yearly price:** month-to-month billing costs more.
overall: VEED is useful for teams that review short captioned ads together. If sound design is the main task, combine it with a specialized generator.
:::

## Producing sound with video or complete audio ads

::: tool flow
best: Generated scenes that need matching natural sound
Google Flow generates video and images with Google's AI models. Veo 3.1 can produce audio together with the picture, including effects and atmosphere. A Google account is required.
If a scene hasn't been produced yet, describe the desired sound in the video prompt. For example, request a suitcase zipper as the only audible sound. The timing usually matches better than with a separate file. However, picture and sound come from the same generation, so changing one can affect the other. For the central product sound, record or generate a separate effect and replace the original. The free tier offers 50 credits a day.
* **Native audio:** creates sound while generating the video.
* **Written clip edits:** change parts of an existing scene.
* **Clip extension:** continues a shot on paid plans.
+ **Synchronized result:** no manual placement for simple scenes.
+ **Free experiments:** daily credits renew automatically.
+ **Useful for atmosphere:** rooms and movement sound connected.
- **Limited separate control:** a good picture may have the wrong sound.
- **Regional and age limits:** users must be at least 18.
overall: Flow makes sense for new AI scenes with simple background sound. For finished footage, use Mirelo or a text generator.
:::

::: tool wondercraft
best: Producing a complete audio ad with speech, music and effects
Wondercraft is an AI studio for video and audio content. It combines voices, music, effects, images and avatars with an editable timeline. Its customers use it for training, promotion, podcasts and advertising.
It fits this guide if you want to turn the video idea into a podcast or streaming audio ad. You can write or import the script, create several speakers and place effects between sentences. Without pictures, the first sound has to identify the situation, so test whether listeners understand it immediately. The free plan includes 150 credits. Creator costs $21 a month, billed yearly, and provides commercial rights.
* **Audio timeline:** arranges speech, music and effects.
* **Several voices:** supports dialogue in one ad.
* **Script generation:** creates a draft from notes or documents.
+ **Complete audio production:** no separate mixing program is required.
+ **Commercial rights on Creator:** suitable for paid campaigns.
+ **Easy script changes:** update a voice without booking a speaker.
- **Not a precise film editor:** frame-level effects belong elsewhere.
- **Few free credits:** enough for a short evaluation only.
overall: Wondercraft is a good option for podcast and radio versions. If the final ad is a video with existing footage, choose CapCut or Mirelo.
:::

::: tool mango
best: Creating effects and the related social campaign in a chat
Punchy Mango is used from ChatGPT, Claude or Cursor (now Grok Build). It manages ads on ten platforms and generates images, video, speech, music and sound effects.
You can describe an effect of 1 to 30 seconds and see its price before production. Short effects start at $0.01. That makes it affordable to create several versions of the main sound. The files still have to be aligned in a video editor, since there's no timeline. After you export the finished ad, you can upload it and have a paused campaign prepared for platforms such as Meta or TikTok. Sending it to the platform requires your approval.
* **Sound generation:** creates single effects from a prompt.
* **Music and voice-over:** available in the same conversation.
* **Campaign preparation:** uses the finished video in a new, paused ad.
+ **Visible cost:** you know the price of each attempt.
+ **Combined workflow:** production files and campaign setup stay together.
+ **Free account for testing:** includes $1 of creative credit once.
- **No audio placement:** another editor is required.
- **No video to sound:** effects aren't matched to movements automatically.
overall: Punchy Mango is practical if you need a few effects and will run the ad on social platforms. For synchronized sound across a full video, use Mirelo.
:::

## FAQ

### How many sound effects should a 15-second ad have?

Three or four are enough for most product ads. Choose one main sound and use the others only where they help viewers understand an action. A calm ad may need just one.

### Can I use AI sound effects in commercial ads?

Yes, if the provider's license includes commercial use. The required plan varies: Stable Audio allows it for free, while ElevenLabs requires a paid plan. Keep a copy of the terms that applied when you created the file.

### Is there AI that adds sound effects to a finished video by itself?

Yes. Mirelo analyzes an uploaded video and places effects along the action. Krotos Studio also offers a Video to Sound function. Check the result for unnecessary sounds and replace the most important effect if it isn't convincing.

### Should ads work without sound effects?

Yes. The offer should be understandable through picture and text, since many people watch social videos on mute. Sound should strengthen the message for everyone who has audio switched on.

### Do I have to label AI-generated sound effects?

A generated click or background noise usually isn't treated like a realistic fake voice or person, but rules differ by platform and country. Check the current policy and use the label setting if the audio could mislead viewers about a real event.
