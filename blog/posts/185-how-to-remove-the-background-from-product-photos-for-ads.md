---
title: How to remove the background from product photos for ads
keyword: remove background product photo ads
kind: How to
live: 2027-02-25T22:00:00Z
desc: Remove a product photo background step by step, fix halos and fine edges, add realistic shadows, meet ad platform rules and compare 12 tools.
---
Most photo tools can remove a background in a few seconds. The result still often looks wrong in an ad: a light line surrounds the product, small parts are missing, or it appears to float because the shadow is gone.

These problems usually come from the original photo or from steps that were skipped after the automatic cut. Another common mistake is using a cutout where the ad platform prefers a real scene.

This guide explains how to take a suitable photo, make and check the cutout, repair the edges, add a shadow and choose the right version for each platform. It then compares 12 tools, based on the features, documentation and prices the companies published as of December 2026.

## What you need before you start

- **The original photo:** use the largest file available and not a compressed copy from a website or chat.
- **A background removal tool:** a simple one is enough for solid shapes. Hair, fur, glass and fibers need edge controls.
- **A PNG or WebP export:** JPG files can't store transparency.
- **The placement list:** Shopping ads, display ads and social ads have different image requirements.
- **Ten minutes for checking:** most visible mistakes can be corrected quickly.

The example product is a woven basket with a handle. It has thin fibers, small gaps and an opening, so it shows more difficulties than a box or bottle.

## Step 1: Take a photo that's easy to cut out

Software has to decide where the product ends. A clear original improves every later step.

1. **Create contrast.** Place a light product in front of a medium or dark neutral surface. Avoid bright colors, because they reflect onto the edges.
2. **Add distance.** Keep three feet or more between the product and the wall, so its shadow doesn't merge with the outline.
3. **Light both sides.** Even light makes the edges easier to recognize.
4. **Keep the full product sharp.** Move back slightly and zoom in if the front and back can't be in focus together.
5. **Leave space around it.** Don't let handles or fibers touch the frame.

Retake the photo if part of the product is blurred or has the same color as the background. A few minutes here often save a longer repair.

## Step 2: Remove the background without changing the product

Start with the automatic function in your tool. In a simple editor, upload the image, choose **Remove background** and export a transparent PNG.

In an AI assistant, be more specific. Some image models redraw the product, which can change its shape, color or material.

::: prompt Create a transparent cutout
Remove the background from the attached photo of a woven basket.

Keep all visible fibers, the handle and the original shape. Make the openings between the handle and basket transparent.
Don't redraw, smooth, sharpen, recolor or repair the product.
Return a transparent PNG with the same dimensions as the original. Don't add a shadow.
:::

To confirm that the product wasn't redrawn, place the cutout exactly over the original in an editor and switch the top layer on and off. The product shouldn't move or change.

## Step 3: Check the cutout on three backgrounds

A transparent image can look clean in the editor and show errors in the finished design. Place it on three solid backgrounds:

- **Black:** reveals a light outline around the product.
- **White:** shows dark remains and pieces of the old shadow.
- **A bright color:** makes missed areas inside handles, gaps and holes visible.

View the image at 100% and then at the size of a phone screen. Correct errors that are visible at normal size first. An AI assistant can help you make a list:

::: prompt Inspect a product cutout
Image A is the original product photo. Image B is the cutout on a bright background.

Compare them and list:
1. Product parts that are missing in B.
2. Remains of the original background, including inside openings.
3. Light or dark lines along the edges.
4. Shapes or details in B that don't exist in A.

Describe the position of each problem and say whether it would be noticeable on a phone. Don't change the image.
:::

## Step 4: Repair the edges

**Light or dark outline.** Use a function called edge, shift, contract or refine. Move the edge inward by one or two pixels, then check it again. A larger value can remove details.

**Color from the old background.** Look for "decontaminate colors", "remove color cast" or a similar option. Without one, reduce the saturation along the affected edge only.

**Hair, fur and fibers.** Use a hair brush or refine-edge tool. These functions create partly transparent pixels, which a hard cut can't do.

**Holes and handles.** Zoom in and remove the background from each opening separately. Automatic tools often miss small enclosed areas.

**Glass and other transparent material.** The old background is visible through the object. Take a new photo against white or a neutral color if the original background is distracting.

## Step 5: Add a realistic shadow

A product standing on a surface needs two shadows. The contact shadow is narrow and dark and sits directly below the object. The cast shadow is wider, softer and falls away from the light source.

::: prompt Add a natural shadow
Place the attached basket cutout on a plain, warm gray surface, #D9D2C7.

In the product photo, light comes from the upper left. Add a narrow contact shadow where the basket touches the surface and a soft cast shadow toward the lower right. The cast shadow should become lighter with distance. Use dark brown tones and not pure black.
Don't change the basket. Use a 4:5 format and leave space at the top for a headline.
:::

Compare the light direction on the product with the shadow. If they disagree, move the shadow. Mirroring the product can create new errors in labels, stitching or asymmetrical shapes.

## Step 6: Choose the right background for the ad

| Placement | Recommended image | What to check |
|---|---|---|
| Google Shopping | Product on a plain background | No promotional text, borders or added logos |
| Amazon main image | Product on pure white | Current category rules in Seller Central |
| Google responsive display ads | Photo in a real setting | Avoid a product on a digital background |
| Meta and Pinterest | Color background or lifestyle scene | Clear product at phone size |
| TikTok | Video | Use the cutout only as one element |

Google Merchant Center will require images of at least 500 x 500 pixels from January 31, 2027. Google recommends about 1500 x 1500. For Amazon, white is commonly specified as RGB 255, 255, 255, with the product filling about 85% of the image. Check both platforms before you process a large catalog, because requirements can vary by category.

Google's advice for responsive display ads is different. It recommends against placing products over digital backgrounds, including plain white. Use a photo with a real surface and natural shadows there.

## Step 7: Place the product in a new scene

If a lifestyle image suits the placement, use the approved cutout as the reference.

::: prompt Create a realistic product scene
Use the attached basket exactly as shown. Keep its shape, weave, handle and color unchanged.

Place it on a light wooden bench in a simple hallway. Daylight comes from a window on the left, and the basket casts a soft shadow to the right. A folded gray blanket is partly visible in the background.
Don't add text, labels or extra products. Use a 4:5 vertical format.
:::

Compare size, proportions and material with the real product before you publish. AI-generated or edited images can receive a label on some platforms. Google also asks merchants to preserve the metadata that identifies AI-generated images in a product feed.

## Step 8: Process several products consistently

1. Test one simple product, one average product and the most difficult one.
2. Save the crop, margin, background and shadow settings that work for all three.
3. Process a small batch and view the results together in a grid.
4. Correct products that differ in size, color or position.
5. Name files by product, version and format, such as *basket-natural-cutout.png* and *basket-natural-hallway-4x5.jpg*.
6. Keep the originals and transparent versions.

## 12 tools for removing product photo backgrounds

Free tests are useful here, because edge quality depends strongly on the product. Try the most difficult photo you have.

::: names
:::

| Tool | Best for | Starting price | Edge correction |
|---|---|---|---|
| Pixelcut | Quick single images | Free, then $10 a month | Refine brush |
| Photoroom | Regular product photography | $12.99 a month | Editor tools |
| Claid | Cutouts plus light correction | $9 a month | Mostly automatic |
| Clipping Magic | Hair, fur and fibers | $3.99 a month | Hair brush and scalpel |
| Photopea | Free manual work | Free | Refine Edge and masks |
| Affinity | Detailed layouts and shadows | Free | Manual masks |
| Pebblely | New product scenes | $9 a month | Limited |
| Product Studio | Google Shopping images | Free | Limited |
| Punchy Mango | Cutout and ad in one chat | Free, then $29 a month | Written instructions |
| Figma | Work inside an ad design | Free, with limits | Basic |
| Bria | Automated catalog work | $0.018 an image | API options |
| Soona | New professional photos | $149 a booking | Studio editing |

## Tools for quick cutouts

::: tool pixelcut
best: Removing the background from one photo without an account
Pixelcut is an AI image and video platform for online sellers. It includes background removal, resizing, shadows, retouching and AI product scenes. The web tool accepts JPG, PNG and HEIC files, so iPhone photos can be uploaded directly.
For a quick test, upload the image and use the Refine brush where the automatic edge is wrong. Free exports don't carry a watermark. For commercial ads, compare the license terms, because the commercial license is listed under Pro. That plan costs $10 a month and includes unlimited background removal and 1,000 batch exports. Photoroom offers more functions for a consistent store catalog, while Pixelcut is faster to try.
* **Refine brush:** adds or removes areas along the edge.
* **Shadow generation:** gives the cutout a surface.
* **Batch editing:** processes several product photos on paid plans.
+ **Quick access:** a simple test doesn't require registration.
+ **HEIC support:** phone photos don't need conversion.
+ **Clean free export:** quality can be checked without a logo on the file.
- **License on Pro:** business users should plan for the subscription.
- **Many AI functions use credits:** product scenes and videos can add costs.
overall: Pixelcut is a good first test for individual photos. For difficult hair or fiber edges, Clipping Magic provides more control.
:::

::: tool photoroom
best: Editing new product photos every week
Photoroom is an ecommerce image editor for the web, iOS and Android. It removes backgrounds and offers templates, retouching, AI scenes, resizing and catalog functions. Images can be exported with transparency or a new background.
It covers most steps in this guide in one place. Take the photo on a phone, remove the background, add a preset shadow and save the store's usual layout. Batch editing then applies it to similar products. Pro costs $12.99 a month with 1,000 exports. Adjustable AI shadows and 4K output require a higher plan, so check these if you work on large or premium images.
* **Batch Edit:** applies backgrounds and layouts to groups of photos.
* **Brand library:** saves colors, logos and image styles.
* **AI Backgrounds:** build a matching scene behind the product.
+ **Mobile and desktop access:** editing can start where the photo was taken.
+ **Consistent catalog style:** products share size, background and layout.
+ **Direct resizing:** prepares several ad formats.
- **No permanent free plan listed:** paid use begins after the trial.
- **Advanced output costs more:** 4K isn't included in Pro.
overall: Photoroom suits stores that add products regularly. For a one-time image, a free editor is sufficient.
:::

::: tool claid
best: Correcting supplier photos with different light and quality
Claid is an AI photo suite for product and fashion images. It removes backgrounds, increases resolution, corrects light and color and creates product scenes. You can use it on the web or integrate its API.
It's most useful when a store receives images from several suppliers. A workflow can remove the background, brighten a dark photo and give each product the same margins. Claid says that its models are designed to preserve labels, textures and shapes, but compare a sample with the originals. Essentials costs $9 a month for 500 credits. Different operations use different amounts, so calculate a typical image before you start a large batch.
* **Light and color correction:** improves dark or faded photos.
* **Upscaling:** raises the resolution of small files.
* **Combined workflows:** apply several edits in one process.
+ **Made for product images:** functions address common catalog problems.
+ **Low monthly entry price:** 500 credits are included for $9.
+ **API available:** an online store can automate the process.
- **Less manual edge control:** complex outlines may need another editor.
- **Credits vary by function:** scenes cost more than basic edits.
overall: Claid is a good choice when background removal is only one part of a photo repair. It isn't the best option for careful manual cutouts.
:::

## Tools for difficult edges

::: tool clippingmagic
best: Keeping hair, fur and thin fibers
Clipping Magic specializes in background removal. It combines an automatic cut with manual tools for keeping or removing areas. The browser editor also includes crop, color cast correction and shadow functions.
For the woven basket, begin with the automatic version, use the Hair tool along loose fibers and apply the scalpel where the product and background have similar colors. The live preview shows how the edge changes. You can upload and edit without paying, but downloads need a subscription. Light costs $3.99 a month for 15 images. Standard provides 100 images and bulk clipping for $7.99.
* **Hair tool:** creates partly transparent details.
* **Scalpel:** separates areas with little contrast.
* **Shadow options:** include drop, cast and reflection effects.
+ **Precise correction:** combines automatic and manual work.
+ **Low-cost plans:** suited to small product ranges.
+ **Credits roll over:** unused monthly credits can be kept up to a limit.
- **No clean free download:** trial images contain a watermark.
- **Few design functions:** finished ad layouts need another program.
overall: Choose Clipping Magic when automatic tools damage fine edges. For simple bottles or boxes, a broader image editor offers better value.
:::

::: tool photopea
best: Detailed background removal without a subscription
Photopea is a free browser-based photo editor. It includes layers, masks, selections, color correction and one-click background removal. It works with PSD, PNG, JPG and many other formats.
For precise edges, create a selection and open Refine Edge. You mark areas as product, background or uncertain, and the tool calculates transparency in the uncertain part. This works for hair, fur and fibers. Use a layer mask so that you can restore missing parts later. Files stay on your computer, which is helpful for products that haven't been released. The process takes more time than an automatic service and is done image by image.
* **Refine Edge:** handles soft and partly transparent outlines.
* **Layer masks:** hide the background without deleting it.
* **Color tools:** correct tint along the product edge.
+ **Professional controls at no cost:** no monthly plan is needed.
+ **Private processing:** images aren't uploaded for editing.
+ **Editable PSD files:** a designer can continue the work.
- **Requires practice:** selections and masks aren't self-explanatory.
- **Inefficient for catalogs:** it doesn't replace a batch tool.
overall: Photopea is the best free option for a small number of important photos. Stores with hundreds of products should automate the work.
:::

::: tool affinity
best: Combining a cutout, shadows and typography in one design
Affinity is a desktop design application for photo editing, vector graphics and page layout. Individuals can use it at no cost on Mac, Windows and iPad. AI functions are connected to a paid Canva plan.
You can create the cutout with selection tools and masks, then build the complete ad in the same document. Put the contact and cast shadows on separate layers to adjust their strength and direction. Text and vector elements remain editable. The free version is therefore useful for finishing and precise manual work, but it isn't the quickest background remover. Import a PNG from another service if speed matters.
* **Pixel tools:** provide selections, brushes and masks.
* **Layer effects:** give detailed control over shadows and color.
* **Layout tools:** create several ad formats in one file.
+ **Free professional application:** suitable for regular design work.
+ **Non-destructive editing:** changes can be adjusted later.
+ **Offline work:** large files don't depend on a browser.
- **AI removal needs Canva:** the free version relies on manual selection.
- **More to learn:** it's a complete design program.
overall: Affinity suits designers who want full control over an important ad. Beginners who only need a transparent PNG should use a specialist tool.
:::

## Tools that also create a new scene

::: tool pebblely
best: Placing small packaged products in simple scenes
Pebblely is an AI product photo generator. It removes the original background and places the item in a new environment. You can choose from ready-made themes or write a description.
It works best when the product stands on a clear surface, such as cosmetics, candles, jars or packaged food. Upload the photo, adjust the size and position, and generate several backgrounds. Lite costs $9 a month for 30 images. Bulk generation starts with Basic, which includes 200 images for $19. For products with openings or fibers, prepare the cutout in another program first, because Pebblely has little manual edge correction.
* **Background themes:** provide more than 40 starting points on Lite.
* **Custom prompts:** describe materials, colors and light.
* **Bulk generation:** applies scenes to several products on Basic and Pro.
+ **Easy to learn:** a photo, a theme and a position are enough.
+ **Clear monthly limits:** plans count finished images.
+ **Useful for seasonal variations:** one product photo can support several themes.
- **Limited edge editing:** defects need another tool.
- **Not suited to every shape:** large, tall or hanging products can be difficult.
overall: Pebblely is a good option for small shops with packaged goods. It isn't intended for precise background removal alone.
:::

::: tool productstudio
best: Improving images for products in Google Merchant Center
Product Studio is a set of AI tools within Google Merchant Center. It removes backgrounds, creates scenes, increases image resolution and can generate videos in selected countries. It's also available through the Google & YouTube app on Shopify.
You can edit an image where the product data is already managed. For Shopping ads, remove a distracting background, check the product and save the new image to the listing. Google notes that results can vary and that product details need review. The scene function works best with items centered in the frame. Use another editor if you need to paint edges or place text.
* **Background removal:** prepares a plain product image.
* **Resolution increase:** improves small source images.
* **Scene creation:** offers several versions from a text prompt.
+ **No additional price:** a Merchant Center account is free too.
+ **Close to the product feed:** fewer files need to be moved.
+ **Shopify access:** store owners can use a familiar workspace.
- **Requires a Google product setup:** it isn't a general photo editor.
- **Little manual control:** fine fibers are difficult to correct.
overall: Try Product Studio first if the image is for Google Shopping. For social ads or complex products, use a more flexible editor.
:::

::: tool mango
best: Preparing a cutout, scene and paused ad in one conversation
Punchy Mango is used inside ChatGPT, Claude or Cursor (now Grok Build) and is mainly built for advertising. In addition to managing campaigns on ten platforms, it edits and generates images, videos and audio.
Send the product photo, request a cutout and review it on a contrasting background. A cutout costs $0.03, shown before the work starts. You can then create a scene in 1:1, 4:5, 9:16 or 16:9 and prepare a campaign. Every campaign stays paused until you review it. There's no brush for correcting individual fibers, and photos are handled one at a time. Repair complex outlines in Photopea or Clipping Magic first.
* **Background removal:** creates a transparent product file.
* **Sharpening:** doubles image size for $0.24.
* **Ad setup:** uses the approved image in a new campaign.
+ **Low cost per cutout:** suitable for occasional work.
+ **Fewer handovers:** the image and campaign stay in one chat.
+ **Approval at each stage:** you check the result before launch.
- **No manual edge editor:** corrections depend on written requests.
- **Not made for catalogs:** there's no batch process for product photos.
overall: Punchy Mango is useful when a simple cutout is part of making an ad. For catalog photography or fine edges, choose a specialist.
:::

## Tools for teams and larger projects

::: tool figma
best: Removing a background without leaving the ad layout
Figma is a collaborative design platform. Its image tools can remove backgrounds directly within a design file, where text, logos and other formats are already prepared. Several selected images can be processed together.
Select the photo, choose Remove background and place the result behind or in front of other elements. That saves an export when a team already builds ads in Figma. The function uses AI credits, and availability depends on the plan. Fine-edge correction is limited. If the outline of the basket shows errors, repair the PNG in Photopea and replace the image in the existing layout.
* **Remove background:** creates a cutout within the canvas.
* **Multiple selection:** edits several placed images.
* **Shared design files:** let teammates review the ad in context.
+ **Fits existing workflows:** no additional image app for simple shapes.
+ **Immediate visual check:** the cutout appears in the final layout.
+ **Easy format changes:** the same image can be reused in several frames.
- **Uses shared AI credits:** other functions draw on the same allowance.
- **Not a retouching program:** hair and fibers need specialist tools.
overall: Figma is efficient for teams that already design their ads there. It isn't a reason to change tools if background removal is your only need.
:::

::: tool bria
best: Automated image processing with documented training data
Bria is a visual AI platform for companies and developers. Its models are trained on licensed material, and its APIs cover background removal, scene generation, enhancement and image extension. A Figma integration is also available.
A development team can connect it to a product database and process new images automatically. Background removal costs $0.018 per image on the pay-as-you-go plan. Guided removal costs $0.025. For 3,000 standard images, the basic removal cost would be $54, before development and quality checks. The first 100 generations are free. Bria is therefore more relevant to large catalogs than to a store owner with a few photos.
* **Background removal API:** processes images within another system.
* **Product shots and shadows:** prepare catalog visuals.
* **Content attribution:** provides information about licensed training sources.
+ **Predictable unit price:** large batches are easy to calculate.
+ **Focus on commercial rights:** relevant for companies with legal requirements.
+ **Free technical test:** no payment card is needed for the first generations.
- **Developer-oriented:** integration requires technical work.
- **Limited throughput on Free:** 10 requests a minute are allowed.
overall: Bria is suited to companies with large catalogs and strict licensing rules. Small stores will find Photoroom easier to use.
:::

::: tool soona
best: Replacing a photo that can't be repaired well
Soona provides professional product photography and video from studios in the United States. You plan a shoot online, send the product and approve images during the live session. AI editing tools are also included in its platform.
This is the better route when the original is blurred, badly lit or missing important details. Photographers can prepare clear edges, controlled reflections and several angles from the beginning. A booking without membership costs $149, and each selected photo costs $39. Three photos would cost $266 before models, styling or shipping. Those originals can then be used for cutouts and many later ads.
* **Live shoot review:** lets you comment while photos are taken.
* **Studio and lifestyle photos:** cover catalog and social needs.
* **Editing services:** prepare the selected files.
+ **New source material:** solves problems that software can only hide.
+ **Real product and light:** important for glass, metal and detailed materials.
+ **Pay per selected photo:** you don't have to buy every shot.
- **Higher cost:** it makes sense for products with regular sales.
- **More time required:** shipping and booking take longer than an edit.
overall: Consider Soona for main products that you'll advertise repeatedly. For a usable existing photo, start with a background removal tool.
:::

## Which tool fits your photo?

- **A simple shape and one image:** use Pixelcut or Photopea.
- **New products every week:** use Photoroom, or Claid if light and quality also vary.
- **Hair, fur, fibers or lace:** start with Clipping Magic.
- **Google Shopping:** try Product Studio within Merchant Center.
- **An ad prepared in a chat:** Punchy Mango can combine a cutout with the campaign.
- **Thousands of images:** compare Bria's API with Photoroom's batch functions.
- **A poor original:** retake the photo or book a studio.

For complete scenes after the cutout, read our guide to [making product photos for ads with AI](/blog/how-to-make-product-photos-for-ads-with-ai).

## FAQ

### How can I remove a background without losing quality?

Use the original high-resolution photo and export a PNG in the same dimensions. Avoid repeated saving as JPG. Check that the tool doesn't reduce the size on its free plan.

### Why does my cutout have a white line around it?

The edge still contains pixels from the old background. Move the edge inward by one or two pixels and use color decontamination if it's available. Check the result on a dark background before you export it.

### Should product ads use a white background?

It depends on the placement. A plain background is appropriate for product listings and Shopping ads. Lifestyle scenes are often better for display and social ads, where people need to understand the product's use or size.

### What file format should I use for a transparent background?

PNG is the safest choice because most editors support it. WebP also supports transparency and creates smaller files. Use JPG only after you've placed the product on its final background.

### Can AI background removal change the product?

A normal cutout should keep the original pixels. Generative models may redraw the item, so compare labels, shape, color and material with the source image. Don't publish a version that shows features the customer won't receive.
