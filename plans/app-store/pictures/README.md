# App Store pictures

Five pictures in store order, each in the two sizes we send to Apple:

- `1320x2868` for the large iPhones with a Dynamic Island
- `1206x2622` for the medium ones, which Apple requires

| Picture | Headline | What it shows |
| --- | --- | --- |
| `1-home` | Ask about your ads in plain words | Home with this week's numbers, a change that needs a yes, three questions to start with and the field |
| `2-your-yes` | You approve each change first | A chat with an answer and a budget change, with No and Approve |
| `3-ads` | See how your ads are doing | Ads with the spending chart and the same change |
| `4-create` | Create pictures for your next ad | Create with four pictures, the field and the price on the button |
| `5-problems` | Find out when an ad needs fixing | Ads a bit later, with three problems to fix |

Sizes are from [Apple's page](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications), read January 1, 2027. From April 2027, an app made with the iOS 27.1 kit or later needs iPhone Duo pictures too. They aren't here yet.

## Make them again

You need the packages in the main folder and in `app/`, and [Playwright](https://playwright.dev) with Chromium. Playwright isn't one of our packages, so say where it is:

```sh
NODE_PATH=/path/to/node_modules node plans/app-store/pictures/make.mjs
```

This builds the web version of the app, opens each screen and saves the pictures over the old ones. If port 8231 is taken, put `PORT=` and another number in front. If you already have a web build made for the same address (`PUNCHY_SERVER=http://localhost:8231`), add its folder at the end to skip building. To look first, put `OUT=/some/folder` in front, and they're saved there.

If several copies of this project are on one computer, put `TMPDIR=/some/folder` in front too, with a folder of its own. They share Expo's cache otherwise, and old screens can show up.

## Change something

Everything is in `make.mjs`. The headlines are in `PICTURES` at the top, and the made-up shop and its numbers are right under it. The numbers come back in several pictures, so change them together. The days in `DAILY` must add up to the total in the chart, because the real server only sends days that do. The price on the Create button comes from `server/models.mjs`.

## Check them on an iPhone

The screens come from the web version of the app, and the clock, battery and phone frame are drawn around them. Before you send them to Apple, compare them with the app on a real iPhone, and take them again there if anything looks different. Look at these first:

- The letters and the small icons. An iPhone uses Apple's own, which look a little different.
- The top and the lists: on an iPhone with iOS 26 or later the tabs and sheets are glass.
- The chart on Ads. It only shows when the ad platforms give what was spent each day. Check that with a real ad account before you send pictures 3 and 5.
- The tab bar. The iPhone draws its own, so the pictures end just above it.
- The titles under Problems. “Ad turned down” and “Card declined” come from our spec and tests. Real ones come from the ad platform and can be worded differently. “Broken link” is our own.
