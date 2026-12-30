---
title: How to turn a logo into an SVG for ads
keyword: turn logo into svg
kind: How to
live: 2027-02-26T20:48:00Z
desc: Turn a small JPG or PNG logo into a clean SVG, correct the shapes and lettering, and export files for Google and social ads. Includes prompts and 13 tools.
---
A small logo from a website or email signature may look acceptable on a phone and still become blurry in an ad. Enlarging the JPG only makes its compressed edges more visible.

An SVG solves this by storing the logo as shapes, lines and colors. It can be scaled to any size without losing sharpness. Most ad platforms ask for JPG or PNG files, however, so the SVG serves as the master from which you export every required version.

This guide shows how to find or create that master, correct a traced logo and prepare the right files for ads. It also compares 13 tools. Format and price information was taken from official product pages and platform help pages in December 2026.

## What you need before you start

- **The best available logo:** a large PNG, PDF or original design file is better than a screenshot.
- **The brand colors:** use the exact hex codes if you have them.
- **The name of the font:** it saves you from tracing text.
- **A vector editor:** Inkscape, Affinity or Figma can open and correct the SVG.
- **Permission to change the file:** if an agency owns the logo, clarify the usage rights first.

The example in this guide is a logo for a garden service: a dark green leaf with a thin orange stem in a circle, and the company name beside it. It contains curves, narrow lines, openings and letters.

## Step 1: Look for an original vector file

An original is more accurate than any trace. Before you convert the image, check these places:

1. Search old emails and shared folders for files ending in **.svg**, **.ai**, **.eps** or **.pdf**.
2. Ask the designer who created the logo.
3. Contact a print shop that has produced signs, clothing or business cards for you.
4. Open old invoices, brochures and presentations as PDF. Zoom to 800%. Edges that remain sharp may be vector shapes.

Open a vector PDF in Inkscape, Affinity or another compatible editor and copy the logo. If this gives you clean paths, continue with Step 6.

## Step 2: Clean the image before tracing

Tracing software follows the pixels it receives. Gray compression marks and shadows can become extra shapes.

1. Crop the image closely, but leave a small margin.
2. Replace a photographed or textured background with plain white.
3. Increase contrast and remove gray marks around the edges.
4. Reduce the logo to its real colors.
5. Enlarge a very small image to at least 1,000 pixels on the longer side, then check that the shapes haven't changed.

::: prompt Clean a logo image before tracing
The attached image is our existing company logo. Create a clean version for vector tracing at 2000 x 2000 pixels.

Use only dark green #1F4D3A and orange #F08A24 on a pure white background.
Keep every shape, opening, proportion and position unchanged. Use hard edges without gradients, shadows or texture.
Don't improve or redesign the logo. If a detail is too unclear to identify, leave it unchanged and describe where it is.
:::

Compare the cleaned file with the original before you continue. An image model may complete a missing detail incorrectly.

## Step 3: Trace the symbol

Upload the cleaned image to a tracing tool. The names differ, but these settings matter most:

- **Number of colors:** enter only the colors in the logo, plus white if necessary. A two-color logo doesn't need 16 shades.
- **Speckle filter:** increase it until small dirt disappears. Stop before thin lines are removed.
- **Detail:** use enough to preserve the design, but not every irregular pixel edge.
- **Corners and curves:** smooth settings suit a leaf or circle. Sharper settings suit squares and pointed symbols.
- **Layer method:** "cutout" shapes sit next to each other, while "stacked" shapes overlap. Stacked layers often avoid thin gaps between colors.

::: prompt Trace the existing logo
Convert the attached logo to SVG.

Trace the visible shapes accurately. Don't create a new or similar design.
Use only #1F4D3A and #F08A24. Make the background transparent and keep openings transparent.
After the conversion, report the number of colors and paths and describe any detail that couldn't be traced clearly.
:::

If an AI assistant generates a new interpretation, use a dedicated tracing tool. A logo that is only similar isn't suitable as a master file.

## Step 4: Replace traced letters with real type

Automatic tracing often makes letters uneven. The edges can become wavy, and the inside of letters such as "o" or "e" may close.

1. Identify the font, using old design files if possible.
2. Check that the license permits commercial use.
3. Type the name again and match size, weight and letter spacing.
4. Place it over the original logo at 50% transparency.
5. Convert the finished text to outlines. In many editors, the command is **Convert to path**, **Convert to curves** or **Create outlines**.

::: prompt Identify the logo font
Look at the company name in the attached logo. Suggest five fonts that could match, beginning with the closest one.

For each font, name two letters that match and one letter that differs. Say clearly if the lettering appears custom-made. Don't claim certainty if the image resolution is too low.
:::

Trace the letters only if they were drawn individually or no suitable font can be found. Then correct their curves by hand.

## Step 5: Inspect the SVG

Open the file in a vector editor and zoom to 800%. Check the following points:

- **Transparent openings:** place a bright color behind the logo. White areas become visible if they should have been open.
- **Hidden background:** click outside the symbol and delete any white rectangle.
- **Thin gaps:** look for lines between two shapes that should touch.
- **Unnecessary points:** simplify jagged curves carefully. A smooth circle needs only a few points.
- **Embedded pixels:** some files have an SVG extension but only contain a PNG or JPG. If the image becomes blurry when enlarged, it wasn't converted.
- **Exact colors:** remove small variations of the same green or orange.

Finally, put the SVG over the original at half transparency. Narrow stems, corners and gaps reveal differences most clearly.

## Step 6: Prepare four logo versions

Save these versions as separate SVG files:

1. **Complete logo:** symbol and company name.
2. **Symbol only:** for profile images and square placements.
3. **Wide logo:** symbol on the left and name on the right.
4. **Single-color logo:** one dark and one white version for different backgrounds.

Test the symbol at 48 x 48 pixels. If a thin line disappears, create a simplified small version with a slightly thicker line. Keep the original for larger uses.

## Step 7: Export files for ad platforms

| Use | Recommended file | Important detail |
|---|---|---|
| Google, square logo | 1200 x 1200 PNG | Leave space around the symbol |
| Google Performance Max, wide logo | 1200 x 300 PNG | Optional format |
| Google Demand Gen | Square PNG | Check the 150 KB file limit |
| Meta image ads | Square profile image | The page profile appears with the ad |
| LinkedIn, Pinterest, Reddit and Snapchat | Square profile image | Requirements differ by account |

Google allows larger logo files in several campaign types, but its Demand Gen specification lists a much smaller limit. Read the requirement next to the upload field, since it can change.

Be careful with transparent white logos. Google may place them on white, which makes them invisible. A dark logo on a solid white background is the safer file. Avoid adding a logo to every image as well. Google advises against overlaid logos in display images, because the ad can show the logo separately.

::: prompt Export logo files for ads
Create these PNG files from the attached SVG:

- logo-square-1200.png: symbol only, 1200 x 1200, white background, 10% margin
- logo-wide-1200x300.png: symbol and name, white background
- logo-square-transparent.png: dark symbol, 1200 x 1200, transparent
- logo-white-transparent.png: white version, 2000 pixels wide, for dark photos

Keep the shapes and hex colors unchanged. Report the dimensions and file size of every export.
:::

Upload one file as a test and open the ad preview. Check that the logo is centered, visible and not cropped to a circle in an important area.

## Step 8: Organize the final files

Create one folder for the master SVGs, PNG exports, font information and color codes. Give each file a descriptive name. Share the folder with a second person and keep a backup, so the vector file doesn't have to be recreated.

## 13 tools for creating and preparing an SVG logo

Dedicated converters are fastest for a simple logo. Editors take more time, but let you repair paths, replace letters and export several versions.

::: names
:::

| Tool | Best for | Price | Main function |
|---|---|---|---|
| Vectorizer.AI | Accurate automatic conversion | Free preview, $9.99 a month to download | Tracing |
| Vector Magic | Correcting a trace visually | Free preview, $9.95 a month or $295 once | Tracing |
| Recraft | Logo variations and illustrations | Free, business use from $12 a month | Generation and tracing |
| Kittl | Merchandise and typography | Free, then $19 a month | Design |
| Punchy Mango | Conversion before ad creation | Free, then $29 a month | Conversion in chat |
| VTracer | Free multicolor tracing | Free | Tracing |
| SVGcode | Free simple tracing | Free | Tracing |
| Inkscape | Tracing and path correction | Free | Vector editing |
| Photopea | Cleaning the original image | Free | Photo editing |
| Affinity | Complete logo work on a desktop | Free for individuals | Vector editing |
| Linearity Curve | Work on an iPad | Free plan, Pro from $10 a month | Vector editing |
| Figma | Versions and PNG exports | Free, with limits | Design and export |
| SVGOMG | Smaller SVG files for websites | Free | Optimization |

## Online converters and design tools

::: tool vectorizer
best: Turning a low-resolution logo into precise shapes
Vectorizer.AI is an online converter for PNG, JPG, GIF, BMP and WebP images. It produces SVG, PDF, EPS and DXF files. The software recognizes geometric shapes, smooth curves and sharp corners.
This is useful for logos, since a circle can become an actual circle and not an irregular outline with many points. Upload the image, limit the palette and compare the full preview with the original. You can view results without paying. Downloading requires the $9.99 monthly plan, which includes unlimited web conversions. For the example logo, correct the lettering in another editor after the symbol has been converted.
* **Shape recognition:** fits circles, stars and rounded rectangles.
* **Palette control:** combines unwanted color variations.
* **Shared edges:** avoid narrow gaps between neighboring areas.
+ **Accurate basis for editing:** clean paths require less correction.
+ **Complete preview:** the result can be inspected before payment.
+ **Several export formats:** useful for print and digital files.
- **No single-file price:** a download requires a subscription.
- **Lettering still needs attention:** automatic curves don't replace the original font.
overall: Vectorizer.AI is the best first choice for a poor but recognizable logo. For occasional conversion without a subscription, use VTracer.
:::

::: tool vectormagic
best: Repairing broken areas during the conversion
Vector Magic converts JPG, PNG, BMP and GIF images to vector files. It's available in a browser and as a desktop application. The online edition creates SVG, EPS and PDF, while the desktop edition also exports AI and DXF.
The program selects suitable settings automatically and lets you adjust the result. You can correct missing connections or incorrect areas before the image is traced again. This helps with compressed logos where a thin line has been interrupted. Online files are limited to two megapixels, which is sufficient for most small logos. Unlimited online use costs $9.95 a month. The desktop license is a one-time $295 purchase.
* **Automatic analysis:** suggests trace settings.
* **Pixel correction:** repairs shapes before vectorization.
* **Side-by-side view:** compares the bitmap with the vector.
+ **Easy correction process:** no Bézier skills are required for basic repairs.
+ **Permanent license available:** useful for frequent conversions.
+ **Suitable for print exports:** EPS and PDF are included.
- **Expensive desktop edition:** hard to justify for one logo.
- **Limited design functions:** new logo versions need another editor.
overall: Choose Vector Magic if an automatic trace is nearly correct and you want to repair it. Inkscape is free but takes more practice.
:::

::: tool recraft
best: Creating additional graphics that match the logo
Recraft is an AI design platform for images, vector graphics and mockups. It can convert raster images and generate editable SVG artwork. An MCP connection makes selected functions available in AI assistants.
For an existing logo, use the vectorizer and avoid creating a new interpretation. Recraft becomes more valuable once the original is ready. You can produce icons, patterns or illustrations with a similar style for landing pages and ads. The free plan doesn't include commercial rights, so a business should begin with Basic at $12 a month. Compare the new paths with the source, especially if small details or custom lettering are present.
* **Image vectorization:** turns raster artwork into paths.
* **Vector generation:** creates new icons and illustrations.
* **Style consistency:** helps related graphics share a visual style.
+ **Useful after conversion:** one tool supports further brand graphics.
+ **Editable output:** SVG files can be corrected elsewhere.
+ **AI connection:** suitable for teams that work in chat applications.
- **Business use requires payment:** Free is intended for personal work.
- **Risk of redesign:** generation prompts can change an existing logo.
overall: Recraft is a good option when you need a family of vector graphics. A dedicated tracer is more direct for one existing logo.
:::

::: tool kittl
best: Using the finished logo on products and promotional designs
Kittl is a browser-based design platform for logos, clothing, packaging and social graphics. It includes an AI vectorizer, text effects, templates and product mockups. The editor is focused on typography and illustration.
After converting the symbol, you can rebuild the text and create a wide, stacked or single-color version. Mockups help you review readability on a shirt, sticker or package. This is practical when an ad campaign includes merchandise. For the conversion alone, the platform offers more than necessary. The free plan contains 100 AI tokens once. Pro costs $19 month to month and includes a monthly allowance.
* **Vectorizer:** converts simple raster artwork within the editor.
* **Typography tools:** provide detailed control over lettering.
* **Mockups:** show the design on products.
+ **Good for new logo layouts:** text and symbol can be combined easily.
+ **Broad template choice:** helps with stickers, clothing and posters.
+ **No installation:** projects are available online.
- **Limited free AI use:** tokens aren't renewed each month.
- **More than a converter:** the interface takes time to learn.
overall: Kittl suits brands that will create merchandise from the logo. Use a smaller tool if you only need an SVG.
:::

::: tool mango
best: Preparing a simple logo file before creating an ad
Punchy Mango is an AI agent for advertising that works in ChatGPT, Claude and Cursor (now Grok Build). It can convert images to SVG and also create ads, edit photos and prepare campaigns on ten platforms.
You attach the cleaned logo and request an SVG with the correct colors. The conversion costs $0.06, and the price is shown before you approve it. Afterward, you can use the logo while preparing an image for a paused campaign. There's no visual path editor, so inspect the SVG in Inkscape or Figma. If the lettering is inaccurate, replace it there before you create further files.
* **SVG conversion:** turns simple artwork into scalable shapes.
* **Image preparation:** can sharpen a small source or remove its background.
* **Connected ad work:** uses the approved file in later creatives.
+ **Low individual cost:** suitable for one simple conversion.
+ **No file handover:** logo and ad can be prepared in the same chat.
+ **Price approval:** you decide before the conversion begins.
- **No manual points:** curves can't be corrected directly.
- **Separate inspection required:** a chat preview isn't sufficient.
overall: Punchy Mango is convenient if you already use it for ads. For a complex logo, choose a dedicated converter with a detailed preview.
:::

## Free tracing and editing tools

::: tool vtracer
best: Converting a multicolor logo without an account
VTracer is an open-source image-to-vector tool from Vision Cortex. Its web version opens an image, displays the trace and saves an SVG. It supports color and black-and-white artwork.
The live settings make it easy to compare detail and simplicity. For the garden logo, reduce color precision, increase Filter Speckle gradually and choose Spline for smooth curves. Switch between Stacked and Cutout to see how adjacent shapes are created. If the result has too many layers, clean the source and repeat the trace. VTracer doesn't let you correct individual paths, so finish the file in Inkscape or Affinity.
* **Color clustering:** groups similar colors into shapes.
* **Curve modes:** offer pixel, polygon and spline results.
* **Speckle filter:** removes small unwanted areas.
+ **No cost or account:** suitable for quick comparisons.
+ **Immediate preview:** every setting changes the visible trace.
+ **Open-source code:** developers can use it in their own process.
- **Technical labels:** beginners need to compare settings.
- **No path editor:** corrections happen in another program.
overall: VTracer is the best free starting point for a logo with several colors. SVGcode is simpler for basic artwork.
:::

::: tool svgcode
best: Creating a quick SVG from a simple one-color logo
SVGcode is a free web app that converts raster images to SVG. It uses the Potrace engine and offers color and monochrome modes. Images can be opened, dragged into the browser or pasted from the clipboard.
For a black or dark symbol on white, use monochrome mode and adjust the threshold until the shape is complete. Speckle suppression can remove marks from a scan or JPG. Save the SVG and inspect its paths before use. Color logos are possible, but more shades create more layers. The tool is most effective when the source is already clean and has clear contrast.
* **Monochrome mode:** produces compact single-color artwork.
* **Color channels:** control how shades are separated.
* **SVG optimization:** reduces unnecessary code.
+ **Fast access:** no installation or registration is necessary.
+ **Good for scanned symbols:** contrast can be adjusted.
+ **Copy or download:** useful for designers and developers.
- **No detailed repairs:** a vector editor is still needed.
- **Weak results from blurry color images:** clean the source first.
overall: SVGcode is a useful free option for simple symbols. For multicolor logos or poor sources, compare VTracer and Vectorizer.AI.
:::

::: tool inkscape
best: Tracing, correcting and exporting a logo in free software
Inkscape is an open-source vector editor for Windows, Mac and Linux. Its Trace Bitmap function converts images into paths. The program also includes precise shape, text and node tools.
Import the cleaned image, select it and open **Path > Trace Bitmap**. Use a single scan for one color or multiple scans for a color logo. Then move the trace away from the original and correct paths with the node tool. Inkscape's documentation explains that a trace isn't an exact copy, so a careful comparison is important. It can also remove the background, convert text to paths and export PNG files.
* **Trace Bitmap:** supports brightness, edges and several colors.
* **Node editing:** changes individual curves and corners.
* **PNG export:** creates exact pixel dimensions.
+ **Complete free workflow:** conversion and correction use one program.
+ **Full control over paths:** suitable for damaged logos.
+ **Long-term access:** files don't depend on a subscription.
- **Requires practice:** node editing is difficult at first.
- **Layered color results:** stacked paths may need cleanup.
overall: Inkscape is the best free choice for a careful logo repair. If you only need a quick conversion, begin with an online tracer.
:::

::: tool photopea
best: Improving a small logo before tracing
Photopea is a free image editor that runs in the browser. It opens common image files as well as SVG, PDF, AI, EPS and PSD documents. Files are processed on your device.
Use Levels to increase contrast, paint over compression marks and replace the background with white. Set exact brand colors, then export a clean PNG for tracing. Photopea can also help you inspect an old AI or PDF file that another program won't open. It includes vector functions, but Inkscape and Affinity offer a more suitable workspace for extensive path correction.
* **Levels and selections:** separate a logo from its background.
* **Broad file support:** opens many old design formats.
* **Layers and paths:** support basic vector work.
+ **No installation:** useful for occasional preparation.
+ **Local processing:** logo files aren't uploaded.
+ **Free commercial-grade tools:** precise image cleanup is possible.
- **Many menu options:** new users need clear instructions.
- **Not the best tracing workspace:** use a dedicated tool for conversion.
overall: Photopea is ideal for the preparation step. Combine it with VTracer or Inkscape for the actual SVG.
:::

## Design applications for corrections and exports

::: tool affinity
best: Rebuilding a logo in a professional desktop application
Affinity combines vector drawing, photo editing and page layout. It's free for individuals on Mac, Windows and iPad. Paid access is mainly relevant for organizations and Canva's additional AI functions.
Image Trace creates editable curves from a simple picture. You can place those curves over the original, rebuild the circle with an actual shape and replace the company name with text. The same document can contain square and wide versions with separate export settings. This is a good route when the source is damaged and more than a quick conversion is required. Keep a copy of the editable text before you convert it to curves.
* **Image Trace:** creates a base for manual correction.
* **Vector and pixel tools:** clean and rebuild within one file.
* **Artboards:** organize all logo versions.
+ **Free for individual designers:** no monthly plan is needed for core functions.
+ **Full desktop features:** suited to precise brand work.
+ **Common design imports:** old AI files can be opened in many cases.
- **More complex than a converter:** installation and practice are needed.
- **AI functions aren't free:** they require a paid Canva plan.
overall: Affinity is an excellent choice if you'll maintain the logo yourself. For a single automatic trace, it takes longer than Vectorizer.AI.
:::

::: tool linearity
best: Converting and correcting a drawn logo on an iPad
Linearity Curve, formerly Vectornator, is a vector design application for Apple devices. It includes Auto Trace, drawing tools, shape operations and text. Linearity's wider platform also creates AI-based marketing designs.
Auto Trace has different modes for photos, sketches, illustrations and basic shapes. For a flat logo, begin with basic shapes and reduce the number of colors. Then use the Apple Pencil or touch controls to correct the paths. This suits logos that began as a hand drawing. The free version is enough to evaluate the process, while Pro at $10 a month adds advanced exports and unlimited use of Curve and Move.
* **Auto Trace modes:** match the conversion to the source image.
* **Touch and pencil input:** allow direct drawing on an iPad.
* **Shape tools:** combine and subtract clean geometry.
+ **Comfortable for illustrators:** corrections feel closer to drawing.
+ **SVG support:** files can be used in other vector editors.
+ **Affordable Pro plan:** animation is included as well.
- **Limited device choice:** Curve is mainly relevant for Apple users.
- **Export conditions vary:** check the free plan before starting a large project.
overall: Linearity Curve suits logos drawn on paper or an iPad. Windows users should choose Affinity or Inkscape.
:::

::: tool figma
best: Managing logo versions and exporting exact sizes
Figma is an online design application that imports SVG files as editable vector layers. It's widely used by marketing and product teams. Components make it possible to reuse a master logo across several designs.
Once the trace is clean, create frames for 1200 x 1200 and 1200 x 300 pixels. Add the correct spacing, check the symbol at small sizes and set PNG or SVG exports. Colleagues can comment on the same file. Figma isn't primarily a tracing application, so complete the conversion elsewhere. The free Starter plan is suitable for a small collection of logo files.
* **Editable SVG imports:** retain shapes and colors.
* **Components:** update repeated logos from a master.
* **Export presets:** save several formats and scales.
+ **Reliable size control:** useful for ad platform requirements.
+ **Simple collaboration:** designers and marketers use one source.
+ **Easy additions:** a new frame can be created when requirements change.
- **Tracing needs another tool:** it isn't the best starting point for a JPG.
- **Online account required:** files are organized in Figma's workspace.
overall: Figma is a good place to maintain and export the finished logo. Use a converter first if your only source is a pixel image.
:::

::: tool svgomg
best: Reducing the size of the final SVG
SVGOMG is a free browser interface for the SVGO optimization tool. It removes comments, editor data, hidden elements and unnecessary code from an SVG. It doesn't trace images or change a JPG into vector shapes.
Open the finished logo, enable one optimization at a time and compare it with the original view. Reducing decimal places can make the file smaller, but may also change curves. Keep a separate unoptimized master for future edits. The result is mainly useful on landing pages, because most ad platforms receive PNG or JPG. Check the logo in several browsers after you publish it on a website.
* **Code cleanup:** removes unnecessary editor information.
* **Precision settings:** control the detail of coordinates.
* **Original comparison:** makes visible changes easier to detect.
+ **Free and quick:** no registration is needed.
+ **Useful for website speed:** reduces a repeated page element.
+ **Detailed control:** each optimization can be switched on or off.
- **No benefit for PNG uploads:** ads don't use the SVG code directly.
- **Possible visual changes:** strong optimization can distort details.
overall: Use SVGOMG as an optional final step for website files. It isn't needed for the ad export itself.
:::

## Which tool should you use?

- **You want a quick, accurate conversion:** start with Vectorizer.AI.
- **You don't want to pay:** clean in Photopea, trace in VTracer and correct in Inkscape.
- **The logo has one color:** try SVGcode first.
- **You need to repair the shape:** choose Vector Magic or Affinity.
- **The original was drawn by hand:** use Linearity Curve on an iPad.
- **You'll create matching illustrations:** choose Recraft on a commercial plan.
- **You're preparing an ad in chat:** use Punchy Mango for a simple logo, then inspect it in a vector editor.

If important details can't be recognized, ask a designer to rebuild the logo. Request the SVG, single-color versions, font name and color codes. For the ad images themselves, see our comparison of [AI image generators for ads](/blog/best-ai-image-generators-for-ads).

## FAQ

### Can I convert a JPG logo to SVG for free?

Yes. VTracer, SVGcode and Inkscape can create an SVG without a paid plan. Clean the JPG first and correct the result in Inkscape or Affinity.

### Is renaming a PNG to SVG enough?

No. Renaming only changes the file extension. A true conversion replaces pixels with vector paths. Some files also contain a PNG inside an SVG document, which still becomes blurry when enlarged.

### Can I upload an SVG to Google or Meta ads?

Use PNG or JPG for the ad upload. Keep the SVG as the master and export the size shown in the current specifications.

### Why does my traced logo have too many colors?

Blurry edges contain many shades. The tracing tool may turn each one into a separate shape. Reduce the source to its real colors and lower the color setting before you trace it again.

### Should I use a transparent logo in ads?

A transparent logo is useful when the background is known. For Google ads, a dark logo on white is often safer, because the platform may display the file on different backgrounds. Always check the preview.
