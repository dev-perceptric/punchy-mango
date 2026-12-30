---
title: How to get clean text on AI ad images
keyword: clean text on ai images
kind: How to
live: 2027-02-24T20:49:00Z
desc: Learn when AI should write the text in an ad image and when to add it yourself, how to correct one wrong word, and which 12 tools can help.
---
AI image models now spell short headlines correctly most of the time. For a paid ad, that isn't enough. One wrong letter or digit is shown to everyone who sees the campaign, and a wrong price is worse than a spelling mistake.

The companies behind these models say the same. OpenAI's documentation lists exact text placement and clarity among the limits of its image model. Ideogram's guide warns that every additional word raises the risk of an error.

This guide shows how to decide which words the AI should write, how to add the rest with a real font, how to repair a single word and how to check the result. It then compares 12 tools by the way they handle text. The product facts come from the companies' guides and pricing pages, read in December 2026.

## What you need before you start

- **The final wording:** write the headline, price and offer in a text file first, and copy from there.
- **A list of target formats:** a line that fits a 4:5 image may not fit a wide banner.
- **An image generator:** choose one that lets you edit part of an image.
- **An editor with text layers:** Figma, Photopea or a similar design tool.
- **Your brand font:** image models can imitate a style but can't load your font file.

The examples use an online store that sells insulated steel bottles. The offer is *3 bottles for $48*.

## Step 1: Decide whether the image needs text

An image without text can't contain a typing error, and some placements work better that way.

- **Google display ads:** Google advises against placing text over the image, because it shows your headline next to it. Text that's naturally part of the photo, such as a sign, is acceptable. For Performance Max, include at least one version without text in each format.
- **Google Shopping:** the main product image can't contain a price or a promotional message. Such images are rejected.
- **Meta:** text on images is allowed. Use a clear font, enough contrast and one message, and keep it away from the edges.
- **Pinterest and Snapchat:** a short line can help if it's readable at phone size.

Many teams need two sets: one image with an offer for social platforms and one clean image for Google.

## Step 2: Separate scene text from ad text

There are two types of text in an ad image, and they need different methods.

**Scene text belongs to an object.** Examples are chalk on a board, a handwritten note or a street sign. It follows the light, angle and surface of the object, so the image model should create it.

**Ad text lies on top of the image.** Headlines, prices, dates and buttons belong here. They need to be sharp, and they change often. Add them as text layers in a design tool.

| Text | Method | Reason |
|---|---|---|
| Sign or note in the scene | AI model | Must match light and perspective |
| Headline | Text layer | Must be exact and use your font |
| Price, date or discount | Text layer | Changes often |
| Your product label | Real product photo | Must match what you sell |
| Legal note | Text layer | Must be exact and readable |

Treat your product label as a special case. Even a correctly spelled AI label may use the wrong font or layout, so use a real photo of the packaging.

## Step 3: Write a prompt for scene text

Ideogram's text guide recommends several rules that also help with other models:

1. Put the exact words in quotation marks.
2. Mention the text early in the prompt.
3. State where it should appear.
4. Limit each piece of text to three to five words.
5. Keep the rest of the scene simple.

Describe how the letters look, for example "thick white chalk capitals", and don't rely on a font name. Say as well which surfaces must stay blank. Otherwise the model may add unreadable writing to labels, books or packaging.

::: prompt Text as part of the scene
A small blackboard stands on a wooden shop counter. It fills the left half of the image. On it, in thick white chalk capitals, are two lines:

"STEEL BOTTLES"
"3 FOR $48"

On the right are three plain steel bottles without logos or writing. Soft daylight and a simple, out-of-focus background.
There is no other text anywhere: no signs, price tags, labels or books.
Vertical format, 4:5.
:::

Generate three or four versions and keep those with correct text, even if another detail is wrong. Ideogram notes that it's often easier to correct the scene around accurate letters than the letters themselves.

## Step 4: Leave space for ad text

For a headline or price, generate an image without any letters and reserve an area for the text layer.

::: prompt Background with space for a headline
Three brushed steel bottles stand on a light stone surface in the lower half of the image.

The upper 40% is a plain, evenly lit, light gray wall without shadows, plants or objects. Dark text will be added there later.
Use no text, letters or logos anywhere, including on the bottles.
Vertical format, 4:5.
:::

If you have a real product photo, attach it and ask the model to keep the bottle's shape, color and label unchanged. Compare the result with the original.

## Step 5: Add the headline and price as layers

Open the image in Figma, Photopea or another editor and add the text:

1. Paste the wording from your text file, so you don't introduce a new error.
2. Use one font in two sizes. Make the offer or product name about twice as large as the supporting line.
3. Choose dark text on a light area or white text on a dark one. If the contrast is weak, move the text or darken the background.
4. Keep a margin on every side. In vertical Story and Reels formats, leave the areas covered by the app's buttons empty.
5. Reduce the design to the width of a phone screen. If you can't read the price at that size, increase it.
6. Save the editable file, and export a PNG for sharp letters.

The editable file is important. When the price changes, you update one layer and export again.

## Step 6: Correct a single word

If a scene is good and one word is wrong, edit that word only. A complete regeneration may fix the spelling and change the light, product or background.

1. Select the word with a brush or box if your tool supports it.
2. State the wrong word, the correct word and its spelling.
3. Ask for everything else to stay unchanged.
4. Compare the new image with the previous version at full size.

::: prompt Correct one word
The first line on the blackboard contains a spelling error. It says "BOTTELS".

Change only this word to "BOTTLES", spelled B-O-T-T-L-E-S. Use the same chalk texture, size, angle and brightness.
Leave the second line, the products, the background and the light exactly as they are.
:::

After three failed attempts, change the method. Have the model remove the word completely, and then add it as a text layer with a suitable font, a slight rotation and slightly reduced opacity.

## Step 7: Check every word before you publish

People read what they expect to see, so mistakes in your own ad are easy to miss. Ask an AI assistant to transcribe the finished image, and don't tell it what the text should be.

::: prompt Transcribe the image
Look at the attached image and transcribe all visible text.

1. Write every word, number and symbol exactly as it appears, including small text on labels, in the background and near the edges.
2. Mark letters that are deformed, doubled, missing or unclear.
3. List any shapes that look like writing but aren't readable.

Don't correct errors and don't guess the intended text.
:::

Compare the transcript with your text file. Check the price, currency, date and web address yourself, because an assistant can also misread them. Then view the image at full size and look for false letters on secondary objects.

## Common problems and fixes

- **The model adds text you didn't ask for:** name the objects that must be blank, such as labels and signs, and remove other printed items from the scene.
- **Long lines contain errors:** divide them into separate short phrases, or move most of the wording to the ad copy.
- **Accents or non-Latin characters are wrong:** Ideogram says its text is most accurate in English. Use a text layer for every other language.
- **The text looks soft after upload:** export at the platform's recommended size and use PNG for graphics with sharp edges.
- **A repaired word looks pasted in:** match its angle, texture and brightness, or replace the whole line.
- **Text is cut off in another format:** rearrange the layers for each size and don't crop the finished image.

## 12 tools for text on ad images

Check two things first: whether the text stays editable, and whether you can change one area without affecting the rest.

::: names
:::

| Tool | Best for | Starting price | Type of text |
|---|---|---|---|
| Ideogram | Text within a scene | $10 in credits | Generated, can be split into layers |
| GPT Image | Prompts with many conditions | About $0.025 an image | Generated |
| Gemini | Changing text in a real photo | Free, then $4.99 a month | Generated |
| Recraft | Posters and vector graphics | $12 a month for commercial use | Generated, vector export |
| Punchy Mango | Comparing models in a chat | Free, then $29 a month | Generated |
| Figma | Exact headlines and prices | Free | Text layers |
| Sivi | AI layouts with editable text | Free, then $16 a month, billed yearly | Text layers |
| Snappa | Edits by written instruction | Free, then $10 a month, billed yearly | Generated |
| Photoroom | Product cutout plus one line | $12.99 a month | Text added in the app |
| Photopea | Repairing a finished image | Free | Text layers |
| Placid | Many products and prices | $19 a month | Template fields |
| The Brief (Creatopy) | Several banner sizes | $39 a month | Text layers |

## Image models that generate text

Use these for signs, notes, packaging mockups and lettering that's part of the image.

::: tool ideogram
best: Generating readable scene text and correcting it later
Ideogram is an AI platform for image generation and editing with a strong focus on readable text. It offers its own models and others, including GPT Image and Nano Banana. You can use it on the web, through an API or from assistants such as Claude.
It covers most of the process in this guide. You generate the scene, correct a selected word in Ideogram Studio and use Layerize to turn recognized text into editable layers. That function doesn't detect every decorative font, so check the result. Pay-as-you-go credits start at $10 and last a year. Private generation requires a subscription, which matters for unreleased products or offers.
* **Text editing:** replaces a word in an existing image.
* **Layerize:** separates painted text into editable elements.
* **Reference images:** guide the look of products and characters.
+ **Detailed text guide:** explains prompt structure and common errors.
+ **No subscription required:** suitable for occasional ads.
+ **Correction in the same place:** you don't have to start with a new image.
- **English works best:** accents and other scripts need more checks.
- **Paid plan for privacy:** Plus costs $20 a month.
overall: Ideogram should be the first choice for signs, notes and posters inside an AI scene. For changing prices, a text layer is still safer.
:::

::: tool gptimage
best: Scenes with many instructions about objects and blank areas
GPT Image is OpenAI's family of image models. You can use it in ChatGPT or through the developer API. It creates images from text, edits existing images and accepts reference photos.
It's useful when a prompt contains conditions such as "text only on the board" and "no writing on the bottles". Edits can be made in a conversation or limited to a masked area. OpenAI recommends more careful settings for dense text, which take longer. The documentation also says that precise placement can still fail, so generate the background first if the layout must be exact. API images cost roughly $0.025 to $0.053 in square format, with input charged separately.
* **Conversation-based editing:** refines an image over several requests.
* **Masks:** indicate which area should change.
* **Quality settings:** balance detail, speed and cost.
+ **Good with complex prompts:** follows several conditions at once.
+ **Flexible access:** usable without code in ChatGPT.
+ **Low cost per version:** several attempts remain affordable.
- **Known text limits:** placement and clarity need to be reviewed.
- **Unwanted changes possible:** small brand details may shift during an edit.
overall: GPT Image fits detailed scenes with a few words. Add longer copy and exact prices in an editor.
:::

::: tool gemini
best: Replacing words in a photo you took yourself
Gemini is Google's AI assistant. Its Nano Banana image models create and edit pictures from written requests and reference images. It's available with a free Google account and on paid plans.
For text, start with a real photo of a sign or board and ask Gemini to change only the wording. The surface, light and perspective then come from the original. Google's developer guide also suggests settling the text before you request the image. Free downloads are limited to 1K resolution. The Google AI Plus plan at $4.99 a month increases this to 2K, which gives more room for cropping.
* **Photo editing by instruction:** changes named objects or text.
* **Reference images:** combine a product with a separate scene.
* **Multi-step chat:** lets you develop the wording and image together.
+ **Realistic starting point:** a real photo avoids many lighting errors.
+ **Free access:** enough for a first test.
+ **Low upgrade price:** higher resolution doesn't require a professional plan.
- **No text layers:** each change creates a new image.
- **Manual organization:** you need to save and label versions yourself.
overall: Gemini is a good choice if you already have a suitable photo. Teams that need templates or many sizes should use a design tool.
:::

::: tool recraft
best: Illustrated posters and lettering as vector graphics
Recraft generates images, editable vectors and mockups for design work. It combines its own models with others and offers a web studio, an API and a connection to Claude, ChatGPT and Cursor.
The main benefit for text is vector output. You can open an SVG in an editor and correct the outline of a letter, which isn't possible in a normal image file. This suits graphic posters, badges and packaging concepts. Letters become shapes, however, so you can't simply retype a price. The free plan makes images public and doesn't permit commercial use. Ads therefore require Basic, at $12 a month.
* **Vector generation:** creates editable SVG graphics.
* **Style control:** applies a consistent look to several designs.
* **Mockups:** place a graphic on products and surfaces.
+ **Sharp at any size:** useful for banners and print.
+ **Editable shapes:** small lettering errors can be repaired.
+ **Commercial rights from Basic:** the entry price is moderate.
- **Free plan unsuitable for ads:** it only allows a visual test.
- **Not normal text:** wording changes need new shapes or a font.
overall: Recraft is best when lettering is a central part of the design. For a product photo with a headline, Figma is simpler.
:::

::: tool mango
best: Testing the same text with different models before launching the ad
Punchy Mango adds an advertising agent to ChatGPT, Claude and Cursor (now Grok Build). It generates images, video and audio with 29 AI models and manages campaigns on ten ad platforms. Ideogram and GPT Image are among the available models.
You can request one scene from two models, compare the lettering and ask your assistant to transcribe the result. The price appears first, and images start at $0.02. It doesn't have a text layer, font selection or alignment tools. Export the image without a price, add the copy elsewhere and bring the finished file back for the campaign. Formats are limited to 1:1, 4:5, 9:16 and 16:9.
* **Choice of models:** compares text quality within one conversation.
* **Image corrections:** edits, sharpens and cuts out images.
* **Paused campaigns:** can use the approved image in a new ad.
+ **Cost shown in advance:** each attempt can be approved separately.
+ **Creation and launch connected:** useful for small teams.
+ **Free test:** includes $1 of creative credit once.
- **No typographic editor:** exact ad text requires another program.
- **No automatic text control:** you have to request and verify the transcript.
- **Limited formats:** 1.91:1 and 2:3 aren't available.
overall: Punchy Mango is useful for scene text and campaign setup in one chat. Designers who need precise typography should start in Figma.
:::

::: tool snappa
best: Changing a simple graphic with short written instructions
Snappa creates graphics for social media, ads and blogs from a prompt or template. You describe the purpose and wording, and it returns a finished design. It's aimed at people who don't want to work with layers and layouts.
To correct an ad, write a request such as "make the headline bigger" or brush over the relevant area first. The rest of the graphic is supposed to remain unchanged. Snappa can also rearrange a design for another size. Because the output is generated and not built from text layers, transcribe it again after every edit. One creation, edit or resize uses one credit.
* **Written edits:** change text, background or size through instructions.
* **Brush selection:** identifies the area to edit.
* **Resizing:** adapts the composition for feeds, Stories and wide formats.
+ **Easy for beginners:** no design knowledge is required.
+ **Commercial use on Free:** 10 credits a month are included.
+ **Failed runs aren't charged:** the credit is returned.
- **Every correction costs credits:** several small edits add up.
- **Limited precision:** there's no exact control over fonts and spacing.
overall: Snappa suits simple offers and users without design skills. Choose an editor with text layers for regulated or frequently changing information.
:::

## Design tools with editable text

These are the safer choice for headlines, prices and legal information.

::: tool figma
best: Exact headlines, prices and brand fonts
Figma is a collaborative design tool that runs in the browser and as a desktop app. It's used for interfaces, presentations and marketing graphics. You can place any AI image on a frame and add text, shapes and logos above it.
Create a frame for each ad size and save text styles for the headline, price and small print. For the next campaign, replace the image and wording while the formatting stays the same. Components help you update a repeated logo or button. The free Starter plan is sufficient for individual ads with a manageable number of files. Figma doesn't tell you whether a placement is suitable for an ad platform, so set up guides yourself.
* **Text styles:** apply consistent sizes and spacing.
* **Components:** update repeated elements together.
* **Comments:** let colleagues review a specific part of the design.
+ **Exact spelling and typography:** the wording is stored as text.
+ **Reusable files:** new prices take little time.
+ **Free entry:** one person can begin without a subscription.
- **Manual layout:** you need basic design knowledge.
- **No built-in ad safe zones:** margins must be added by hand.
overall: Figma is the most dependable general solution for ad text. If you don't want to arrange a layout, try Sivi.
:::

::: tool sivi
best: Generating a complete ad layout without flattening the text
Sivi is a design generator that creates ads and banners from a prompt, product details or a web page. Its designs contain separate elements for text, images and buttons. It supports more than 72 languages.
This combines a fast AI layout with editable copy. Upload the product photo, enter the offer and choose up to three sizes on the Free or Plus plan. Then select the price or headline and correct it directly. Your original product photo can remain unchanged. Plus costs $16 a month when billed yearly and includes 100 credits. Custom fonts require Pro, which is relevant if your brand uses its own typeface.
* **Editable components:** keep text and images separate.
* **Multi-size sets:** create several formats in one job.
* **Brand settings:** store colors, logos and other assets.
+ **Less layout work:** the first version is arranged for you.
+ **Suitable for other languages:** text can be corrected after generation.
+ **Usable free plan:** 12 credits a month for testing.
- **Custom fonts cost more:** Pro starts at $48 a month, billed yearly.
- **Graphic appearance:** less suitable for ads that should look like a phone photo.
overall: Sivi is a strong option for small teams that want speed and editable prices. Designers with fixed templates may prefer Figma.
:::

::: tool photoroom
best: A clean product image with a short headline
Photoroom is a photo and video editor for ecommerce on the web, iOS and Android. It removes backgrounds, creates product scenes and resizes images. Text, logos and layouts can be added in the editor.
It's a direct solution when the ad consists of one product, a simple background and a short offer. Cut out the bottle, choose a plain color, add the line and export the image. A saved brand library helps with colors and logos. Pro costs $12.99 a month and includes 1,000 exports, with a free trial available. For detailed typography or long copy, a design program offers more control.
* **Background removal:** prepares the product for a new layout.
* **Batch editing:** applies the same treatment to many images.
* **Instant Resize:** creates versions for several platforms.
+ **Quick on a phone:** photo and design work happen in one app.
+ **Real product preserved:** a cutout keeps the original label.
+ **Useful for catalogs:** repeated edits can be processed together.
- **Basic text design:** it isn't intended for complex layouts.
- **Subscription after the trial:** occasional users have free alternatives.
overall: Photoroom works well for sellers who need product images and simple offers. Use Figma or Sivi when text plays a larger role.
:::

::: tool photopea
best: Repairing incorrect words in a finished JPG or PNG
Photopea is a free photo editor that runs in the browser. It supports layers, masks, vector shapes and many file formats, including PSD, PNG, SVG and PDF. Files are processed on your device and aren't uploaded.
It's helpful when the original editable file is missing. Remove the wrong word with the clone, healing or AI replacement tools, restore the background and place a new text layer over it. You can rotate the layer, distort it and reduce its opacity to match a sign. Flat surfaces are manageable, while text on a curved bottle takes more time. Save a PSD so that later changes are easier.
* **Text layers:** support fonts, effects and transformations.
* **Retouching tools:** rebuild the area behind a removed word.
* **PSD support:** exchanges files with designers who use Photoshop.
+ **No cost:** repairs don't need a subscription.
+ **Local processing:** unreleased images stay on your computer.
+ **Works with any generator:** a flat image is enough.
- **Editing experience helps:** beginners need time to learn layers.
- **Slow for large batches:** each image is repaired individually.
overall: Photopea is the best backup when one element of an otherwise finished ad is wrong. It isn't the quickest way to create many versions.
:::

## Tools for many products or sizes

::: tool placid
best: Filling one approved design with many names and prices
Placid generates images, videos and PDFs from templates. You design the layout once and define which text, image or color fields may change. Data can come from an API, automation tools or an AI assistant.
For a store with 50 products, the headline position and font stay fixed while the product name, photo and price come from your data. Text boxes can resize so that longer names still fit. Unlimited previews let you check the longest name and highest price before using credits. Basic costs $19 a month for 500 credits, and one image uses one. The quality of the source data is decisive, because an incorrect price will be copied to the design.
* **Dynamic templates:** separate fixed branding from changing content.
* **Automatic text fitting:** adjusts text to the available space.
* **MCP connection:** lets an AI assistant fill approved templates.
+ **Consistent wording and layout:** no text is painted by an AI model.
+ **Free previews:** problems can be found before export.
+ **Credits roll over:** unused capacity isn't lost.
- **Template work first:** you need to create a suitable design.
- **Errors can multiply:** source data must be checked carefully.
overall: Choose Placid when several products share the same layout. For a single ad, an editor is faster.
:::

::: tool creatopy
best: Adapting text to many banner sizes
The Brief, previously called Creatopy, is an ad design platform for marketers, agencies and production teams. It creates static and animated ads, adapts them to different sizes and exports them for ad networks.
It helps when a headline fits a vertical image but not a wide banner. Smart Resize adjusts the layout, while text remains editable in each version. You can then shorten a line, change a break or increase the font for one size only. Pro costs $39 a month, or $29 with yearly billing, and doesn't count credits. Direct publishing to Meta and Google starts with Ultra.
* **Smart Resize:** repositions elements for each format.
* **Animated exports:** include GIF, MP4 and HTML5.
* **Brand controls:** store approved fonts, colors and logos.
+ **Editable versions:** each size can be corrected separately.
+ **No credit system:** the number of exports is easier to plan.
+ **7-day trial:** no payment card is required.
- **More than a single ad needs:** the monthly price suits regular production.
- **One seat on Pro:** teamwork needs a different plan.
overall: The Brief is suited to teams that produce display and social ads in many sizes. For one or two formats, Figma is enough.
:::

## Which method should you use?

- **Text on a sign or note:** generate it with Ideogram or GPT Image and keep it under five words.
- **A headline, price or date:** use an image without text and add layers in Figma. Choose Sivi if you want an automatic layout.
- **Text in an existing photo:** edit it with Gemini or repair it in Photopea.
- **Many products:** connect approved data to a Placid template.
- **Several banner sizes:** use The Brief and check each line break.
- **Google display ads:** prepare at least one version without text.

For ideas on the visual itself, see our guide to [making Facebook ad images with AI](/blog/how-to-make-facebook-ad-images-with-ai).

## FAQ

### Why do AI image generators misspell words?

They create an image of letters and don't store the wording as text. Letters can therefore be missing, doubled or deformed. Newer models are more accurate, but the risk increases with longer text, small type and languages other than English.

### Which AI model writes text in images most accurately?

Ideogram focuses on readable text and offers tools for correcting it. GPT Image is a good alternative for scenes with many instructions. Test your exact phrase in both, because results depend on length, style and placement.

### Can I edit text in an AI-generated image?

Yes, but usually not like text in a document. You can replace the word with an AI edit, convert it with a function such as Layerize, or remove it and add a new layer in Photopea. Tools such as Sivi keep the text editable from the beginning.

### How much text should an ad image contain?

One short message is usually enough, such as a product name and an offer. Put additional details in the platform's headline and description fields. If the image is unreadable at phone size, remove words before you reduce the font.

### Does Meta still limit text to 20% of the image?

Meta no longer rejects ads under the former 20% rule. It still recommends short, readable text. Extra wording can make the image harder to understand on a small screen, even though it's permitted.
