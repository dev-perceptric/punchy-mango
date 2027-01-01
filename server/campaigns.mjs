// What each ad platform wants to hear when a new campaign, one more ad or a lead form is made. Every platform takes different
// fields and turns down the ones it doesn't know, so this builds exactly the right ones, and says what's missing in plain words.
// Nothing here talks to anyone. Rules: https://docs.zernio.com
const no = (problem) => Object.assign(new Error(problem), { problem, code: 'bad' });
const words = (value) => (typeof value === 'string' && value.trim() ? value.trim() : undefined);
const list = (value) => [...new Set((Array.isArray(value) ? value : []).map(words).filter(Boolean))];
const clean = (body) => JSON.parse(JSON.stringify(body));
const said = (options) => options.join(', ').toLowerCase().replaceAll('_', ' ');

const MOST = {
  google: { headline: 30, body: 90 }, microsoft: { headline: 30, body: 90 }, snapchat: { headline: 34 }, pinterest: { headline: 100, body: 500 },
  facebook: { headline: 255 }, reddit: { headline: 300 }, linkedin: { headline: 400 },
};
const GOALS = {
  facebook: ['traffic', 'conversions', 'lead_generation', 'awareness', 'engagement', 'video_views'],
  tiktok: ['traffic', 'conversions', 'lead_generation', 'awareness', 'engagement', 'video_views'],
  linkedin: ['traffic', 'conversions', 'lead_generation', 'awareness', 'engagement', 'video_views'],
  google: ['traffic', 'conversions', 'lead_generation', 'awareness', 'engagement'],
  reddit: ['traffic', 'conversions', 'lead_generation', 'awareness', 'video_views'],
  snapchat: ['traffic', 'conversions', 'awareness', 'engagement', 'video_views'],
  pinterest: ['traffic', 'awareness', 'engagement'], microsoft: ['traffic'], amazon: ['conversions'], apple: ['app_installs'],
};
const CALLED = { traffic: 'visits', conversions: 'sales', lead_generation: 'leads', awareness: 'being seen', engagement: 'engagement', video_views: 'video views', app_installs: 'app installs' };
// What the tracking tag counts as a result, in each platform's own word for it.
const EVENTS = {
  purchase: { facebook: 'PURCHASE', tiktok: 'SHOPPING', snapchat: 'PURCHASE', reddit: 'PURCHASE' },
  lead: { facebook: 'LEAD', tiktok: 'FORM', reddit: 'LEAD' },
  sign_up: { facebook: 'COMPLETE_REGISTRATION', tiktok: 'ON_WEB_REGISTER', snapchat: 'SIGN_UP', reddit: 'SIGN_UP' },
  add_to_cart: { facebook: 'ADD_TO_CART', tiktok: 'ON_WEB_CART', snapchat: 'ADD_TO_CART', reddit: 'ADD_TO_CART' },
  checkout: { facebook: 'INITIATED_CHECKOUT', tiktok: 'INITIATE_ORDER' },
  page_view: { facebook: 'CONTENT_VIEW', tiktok: 'ON_WEB_DETAIL', snapchat: 'PAGE_VIEW', reddit: 'PAGE_VISIT' },
};
export const EVENT_NAMES = Object.keys(EVENTS);
export const GOAL_NAMES = Object.keys(CALLED);
export const SPECIAL = ['housing', 'employment', 'credit'];
const BUTTONS = {
  form: ['APPLY_NOW', 'BOOK_TRAVEL', 'DOWNLOAD', 'GET_IN_TOUCH', 'GET_OFFER', 'GET_QUOTE', 'LEARN_MORE', 'SEE_DETAILS', 'SIGN_UP', 'SUBSCRIBE'],
  linkedin: ['LEARN_MORE', 'SIGN_UP', 'DOWNLOAD', 'SUBSCRIBE', 'REGISTER', 'JOIN', 'ATTEND', 'REQUEST_DEMO', 'VIEW_QUOTE', 'APPLY', 'SEE_MORE', 'SHOP_NOW', 'BUY_NOW'],
  reddit: ['LEARN_MORE', 'SHOP_NOW', 'SIGN_UP', 'CONTACT_US', 'DOWNLOAD', 'GET_QUOTE', 'SUBSCRIBE', 'APPLY_NOW', 'BOOK_NOW', 'BUY_TICKETS', 'DONATE_NOW', 'GET_DIRECTIONS', 'GET_SHOWTIMES', 'LISTEN_NOW', 'ORDER_NOW', 'SEE_MENU'],
  snapchat: ['LEARN_MORE', 'SHOP_NOW', 'SIGN_UP', 'APPLY_NOW', 'BOOK_NOW', 'BUY_TICKETS', 'DONATE', 'DONATE_NOW', 'DOWNLOAD', 'GET_OFFER', 'GET_QUOTE', 'GET_SHOWTIMES', 'LISTEN_NOW', 'ORDER_NOW', 'PLAY_GAME', 'SEE_MENU', 'WATCH_MORE'],
};
const own = (platform) => (platform === 'instagram' ? 'facebook' : platform);

// What a campaign is for, and what it needs looked up before it can be built.
export const aimOf = (home, name, asked) => {
  const platform = own(home.platform); const can = GOALS[platform]; const joins = Boolean(words(asked.ad_set));
  const goal = words(asked.goal) ?? (can.includes('traffic') ? 'traffic' : can[0]); const form = words(asked.form);
  if (!can.includes(goal)) throw no(`On ${name}, a campaign here can go for ${can.map((g) => `${CALLED[g]} (${g})`).join(', ')}. Pick one of those.`);
  if (form && (goal !== 'lead_generation' || !['facebook', 'linkedin', 'tiktok'].includes(platform))) throw no('A lead form goes with the goal lead_generation, on Meta, LinkedIn or TikTok.');
  if (platform === 'linkedin' && goal === 'lead_generation' && !form) throw no('LinkedIn collects leads with a form. List the lead forms, or suggest a new one first.');
  const counts = !joins && !form && ['conversions', 'lead_generation'].includes(goal) && ['facebook', 'tiktok', 'reddit', 'snapchat'].includes(platform);
  const event = counts ? words(asked.event) ?? (goal === 'conversions' ? 'purchase' : 'lead') : undefined;
  if (counts && !EVENTS[event]?.[platform]) throw no(`${name} can’t count “${event}”. Pick one of: ${EVENT_NAMES.filter((e) => EVENTS[e][platform]).join(', ')}.`);
  return { platform, goal, form, joins, event, code: counts ? EVENTS[event][platform] : undefined, picks: counts && ['facebook', 'tiktok'].includes(platform) };
};

// The person says yes to what the card says, so every field of a body that someone chose has to be in its words. `campaigns.test.mjs` checks that.
const keywordSaid = (word) => (word.matchType ? `${word.text} (${word.matchType.toLowerCase()})` : word.text ?? word);
// A picture or video as the card shows it: its whole address, or the code of one made here.
const fileSaid = (given, url) => (given === url ? url : `one made here (${words(given).slice(0, 8)})`);

// One after the other, with a full stop in between where there isn't one yet.
export const inSentences = (parts) => parts.filter(Boolean).reduce((all, next) => `${all}${/[.!?…]$/.test(all) ? '' : '.'} ${next}`);

const keywordOf = (platform) => (word) => {
  const match = /^\[.+\]$/.test(word) ? 'exact' : /^".+"$/.test(word) ? 'phrase' : null; const text = match ? word.slice(1, -1).trim() : word;
  if (text.length > 80) throw no(`The keyword “${text}” is too long. 80 letters at most.`);
  if (match === 'phrase' && platform === 'apple') throw no('Apple takes keywords as they are, or in [brackets] for only that exact search.');
  return match ? { text, matchType: platform === 'microsoft' ? match.toUpperCase() : match } : text;
};
const buttonFor = (name, { platform, goal, form, event }, wanted) => {
  if (['google', 'microsoft', 'pinterest', 'amazon', 'apple'].includes(platform) || (platform === 'tiktok' && form)) return undefined;
  const can = platform === 'facebook' && form ? BUTTONS.form : BUTTONS[platform]; const asked = words(wanted)?.toUpperCase().replace(/[\s-]+/g, '_');
  if (asked && can && !can.includes(asked)) throw no(`${name} has no “${wanted}” button here. Pick one of: ${said(can)}.`);
  return asked ?? (form || event === 'sign_up' || (goal === 'lead_generation') ? 'SIGN_UP' : goal === 'conversions' ? 'SHOP_NOW' : 'LEARN_MORE');
};

// The whole request for a new campaign with one ad, or one more ad for an ad set, and the words that say what it does.
export const campaignBody = ({ platformName, aim, asked, name, link, budget, picture, video, interests = [], ages = [], pixel, set }) => {
  const { platform, goal, form, joins, event, code } = aim; const need = (value, what) => { if (!value || (Array.isArray(value) && !value.length)) throw no(`${platformName} needs ${what}.`); return value; };
  const fits = (value, most, what) => { if (most && value?.length > most) throw no(`${platformName} takes ${what} of up to ${most} letters. “${value}” has ${value.length}.`); return value; };
  const headline = words(asked.headline) ?? list(asked.headlines)[0]; const text = words(asked.body) ?? list(asked.descriptions)[0]; const keywords = list(asked.keywords).map(keywordOf(platform));
  const [asins, skus] = [list(asked.asins), list(asked.skus)]; const bid = Number(asked.max_bid); const app = /(?:^|\/id)(\d{5,})/.exec(words(asked.app) ?? '')?.[1]; const special = words(asked.special_category)?.toLowerCase();
  const countries = (list(asked.countries).length ? list(asked.countries) : ['US']).map((c) => (c.toUpperCase() === 'UK' ? 'GB' : c.toUpperCase()));
  if (countries.some((c) => !/^[A-Z]{2}$/.test(c))) throw no('Countries are two-letter codes, such as US.');
  if (interests.length && ['microsoft', 'amazon', 'apple'].includes(platform)) throw no(`${platformName} doesn’t pick people by interests here. Leave them out.`);
  if (ages.some(Boolean) && ['reddit', 'microsoft', 'amazon', 'apple'].includes(platform)) throw no(`${platformName} doesn’t pick people by age here. Leave the ages out.`);
  if (platform === 'snapchat' && (ages[0] > 35 || (ages[1] > 55 && ages[1] < 65))) throw no('On Snapchat, ages start at 35 at most and end at 55 at most.');
  if (special && (!SPECIAL.includes(special) || !['facebook', 'tiktok', 'reddit'].includes(platform))) throw no(`Ads about housing, jobs or credit can be marked here on Meta, TikTok and Reddit. On ${platformName}, set this one up on the platform itself.`);
  if (special && ages.some(Boolean)) throw no('Ads about housing, jobs or credit can’t pick people by age. Leave the ages out.');
  if (joins && ['microsoft', 'apple'].includes(platform)) throw no(`One more ad can’t be added to an ad set on ${platformName} from here. Make a new campaign instead.`);

  const body = { name, status: 'PAUSED', ...(joins ? { adSetId: set.platformAdSetId } : { goal, budgetAmount: budget, budgetType: 'daily' }) };
  if (platform === 'amazon') {
    if (Boolean(asins.length) === Boolean(skus.length)) throw no('Amazon needs the products: skus if you sell in your own name, or asins if Amazon buys from you. Not both.');
    if (!joins && !(bid > 0)) throw no('Amazon needs max_bid: the most to pay for one click.');
    Object.assign(body, joins ? {} : { keywords: keywords.length ? keywords : undefined }, { platformSpecificData: { adProduct: 'SPONSORED_PRODUCTS', ...(asins.length ? { asins } : { skus }), ...(joins ? {} : { targetingType: keywords.length ? 'MANUAL' : 'AUTO', defaultBid: bid }) } });
  } else if (platform === 'apple') {
    need(app, 'the app: its App Store page or number'); if (!(bid > 0)) throw no('Apple needs max_bid: the most to pay for one tap.');
    Object.assign(body, { goal: 'app_promotion', countries, keywords: keywords.length ? keywords : undefined, platformSpecificData: { appId: app, defaultBid: bid, searchMatch: !keywords.length } });
  } else {
    const most = MOST[platform] ?? {}; const search = ['google', 'microsoft'].includes(platform); const wantsLink = !form && (['facebook', 'google', 'microsoft', 'pinterest', 'reddit'].includes(platform) || ['traffic', 'conversions', 'lead_generation'].includes(goal));
    if (platform === 'tiktok') need(video, 'a video'); else { need(fits(headline, most.headline, 'a headline'), 'a headline'); if (!search) need(platform === 'pinterest' ? picture : picture ?? video, platform === 'pinterest' ? 'a picture' : 'a picture or a video'); }
    if (goal === 'video_views' && !joins) need(video, 'a video for the goal video_views'); if (platform === 'reddit' && video) need(picture, 'a picture too, to show before the video plays');
    if (wantsLink) need(link, 'the page it sends people to');
    Object.assign(body, { headline: platform === 'tiktok' ? undefined : headline, body: platform === 'snapchat' ? undefined : fits(text, most.body, 'a text'), linkUrl: form ? undefined : link, callToAction: link || form ? buttonFor(platformName, aim, asked.button) : undefined });
    if (!joins) Object.assign(body, { countries, ...(interests.length ? { interests } : {}), ageMin: ages[0], ageMax: platform === 'snapchat' && ages[1] > 55 ? undefined : ages[1], specialAdCategories: special ? [special.toUpperCase()] : undefined });
    if (search) {
      const heads = [...new Set([headline, ...list(asked.headlines)])]; const texts = [...new Set([text, ...list(asked.descriptions)])].filter(Boolean);
      if (heads.length < 3 || heads.length > 15) throw no(`${platformName} needs 3 to 15 headlines. There ${heads.length === 1 ? 'is' : 'are'} ${heads.length}.`); if (texts.length < 2 || texts.length > 4) throw no(`${platformName} needs 2 to 4 descriptions. There ${texts.length === 1 ? 'is' : 'are'} ${texts.length}.`);
      heads.forEach((h) => fits(h, most.headline, 'headlines')); texts.forEach((d) => fits(d, most.body, 'descriptions')); if (!joins) need(keywords, 'keywords: what people search for');
      Object.assign(body, { headline: heads[0], body: texts[0], additionalHeadlines: heads.slice(1), additionalDescriptions: texts.slice(1), ...(joins ? {} : { keywords }), ...(platform === 'google' ? { campaignType: 'search', ...(joins ? {} : { goal: ['conversions', 'lead_generation'].includes(goal) ? 'engagement' : goal }) } : {}) });
    } else if (platform === 'tiktok') {
      // TikTok takes the video where the others take a picture. From 2027 it only makes sales and lead campaigns as Smart+.
      Object.assign(body, { imageUrl: video, ...(!joins && ['conversions', 'lead_generation'].includes(goal) ? { smartPlus: true } : {}), identityId: words(asked.profile), brandIdentity: words(asked.brand) && picture && !words(asked.profile) ? { displayName: fits(words(asked.brand), 40, 'a brand name'), imageUrl: picture } : undefined });
    } else Object.assign(body, video ? { video: { url: video, thumbnailUrl: picture } } : { imageUrl: picture });
    if (platform === 'snapchat') Object.assign(body, { identityId: words(asked.profile), businessName: fits(words(asked.brand), 32, 'a brand name') });
    if (platform === 'linkedin') body.organizationId = words(asked.page);
    if (platform === 'facebook') Object.assign(body, { pageId: words(asked.page), dsaBeneficiary: joins ? undefined : words(asked.advertiser), dsaPayor: joins ? undefined : words(asked.advertiser), ...(joins ? {} : { goal: goal === 'lead_generation' && !form ? 'lead_conversion' : goal === 'conversions' && event === 'lead' ? 'lead_conversion' : goal }) });
    if (form) { body.leadGenFormId = form; if (joins) body.goal = 'lead_generation'; }
    if (joins && form && platform === 'tiktok') throw no('An ad added to a TikTok ad set uses the form that ad set already has. Leave the form out.');
    if (code) body.promotedObject = { pixelId: pixel?.id, customEventType: code };
  }
  const sends = (url) => url && [body.imageUrl, body.video?.url, body.video?.thumbnailUrl, body.brandIdentity?.imageUrl].includes(url); const page = body.pageId ?? body.organizationId; const brand = body.businessName ?? body.brandIdentity?.displayName;
  // What people see and where it comes from goes first, as a phone folds a long card.
  const extra = [
    sends(picture) && `Picture: ${fileSaid(asked.picture, picture)}`, sends(video) && `Video: ${fileSaid(asked.video, video)}`, page && `Runs as the ${platform === 'linkedin' ? 'LinkedIn' : 'Facebook'} page ${page}`, body.identityId && `Runs as the ${platformName} profile ${body.identityId}`, brand && `Brand name: ${brand}`,
    body.dsaBeneficiary && `Says the ad is for ${body.dsaBeneficiary}, who also pays for it`, body.callToAction && `Button: ${said([body.callToAction])}`,
    !joins && `Goal: ${CALLED[goal]}${code ? `, counting “${event.replaceAll('_', ' ')}”${pixel?.id ? ` with the tag “${pixel.name ?? pixel.id}”` : ''}` : ''}${platform === 'google' && body.goal === 'engagement' && goal !== 'engagement' ? ', so Google goes for the most results it can count' : ''}${body.smartPlus ? ', as Smart+, where TikTok picks who sees it' : ''}`,
    form && `Opens the lead form ${form}`, app && platform === 'apple' && `App ${app}`, (asins.length || skus.length) && platform === 'amazon' && `Products: ${[...asins, ...skus].join(', ')}`,
    body.keywords && `Keywords: ${body.keywords.map(keywordSaid).join(', ')}`, bid > 0 && ['amazon', 'apple'].includes(platform) && !joins && `At most ${bid} for one ${platform === 'apple' ? 'tap' : 'click'}`,
    body.headline && `Headline: ${[body.headline, ...(body.additionalHeadlines ?? [])].join(' / ')}`, body.body && `Text: ${[body.body, ...(body.additionalDescriptions ?? [])].join(' / ')}`, special && `Marked as ${special}`,
  ].filter(Boolean);
  return { body: clean(body), countries: body.countries, extra };
};

// Questions the platform can fill in for people by itself. LinkedIn only lets us ask in our own words.
const READY = { email: 'EMAIL', 'work email': 'WORK_EMAIL', phone: 'PHONE', 'phone number': 'PHONE', name: 'FULL_NAME', 'full name': 'FULL_NAME', 'first name': 'FIRST_NAME', 'last name': 'LAST_NAME', company: 'COMPANY_NAME', 'company name': 'COMPANY_NAME', 'job title': 'JOB_TITLE' };
export const formBody = ({ home, asked }) => {
  const name = words(asked.name); const privacy = words(asked.privacy_link); const headline = words(asked.headline); const intro = words(asked.intro);
  if (!['facebook', 'instagram', 'linkedin'].includes(home.platform)) throw no('New lead forms can be made on Meta and LinkedIn.');
  if (!name) throw no('Give the form a name.');
  if (!privacy || !URL.canParse(privacy) || new URL(privacy).protocol !== 'https:') throw no('A lead form has to link to your privacy policy. Give its https page.');
  const questions = (Array.isArray(asked.questions) ? asked.questions : []).map((q) => ({ ask: words(q?.question ?? q), choices: list(q?.choices) })).filter((q) => q.ask);
  if (!questions.length || questions.length > 15) throw no('Give 1 to 15 questions, such as email and full name.');
  const fits = (value, most, what) => { if (value?.length > most) throw no(`A lead form takes ${what} of up to ${most} letters. This one has ${value.length}.`); return value; }; fits(name, 200, 'a name');
  const page = words(asked.page); const link = words(asked.link); const thanks = words(asked.thanks);
  const first = `Make the lead form “${name}”, asking ${questions.map((q) => `${q.ask}${q.choices.length ? ` (${q.choices.join(', ')})` : ''}`).join('; ')}. It links to ${privacy}`; const top = [headline && `Headline: ${headline}`, intro && `Intro: ${intro}`];
  const shown = (...more) => inSentences([first, ...more]);
  if (home.platform === 'linkedin') {
    if (!headline || !intro) throw no('LinkedIn needs a headline and an intro on the form.');
    return { shown: shown(...top), body: { platform: 'linkedin', name, privacyPolicyUrl: privacy, adAccountId: home.platformAdAccountId, headline: fits(headline, 255, 'a headline'), description: fits(intro, 1500, 'an intro'), state: 'PUBLISHED',
      questions: questions.map((q, i) => ({ ...(q.choices.length ? { kind: 'multipleChoice', choices: q.choices.map((text, n) => ({ id: n + 1, text })) } : { kind: 'text' }), name: `q${i + 1}_${q.ask.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 30)}`, question: q.ask, required: true })) } };
  }
  return { shown: shown(link && `Afterwards people can go on to ${link}`, page && `Runs as the Facebook page ${page}`, ...top, thanks && `Once it’s sent, it says “Thank you” and “${thanks}”`), body: clean({ platform: 'meta', name, privacyPolicyUrl: privacy, pageId: page, followUpActionUrl: link, thankYouTitle: thanks && 'Thank you', thankYouBody: thanks, contextCard: headline || intro ? { title: headline, content: intro ? [intro] : undefined, style: 'PARAGRAPH_STYLE' } : undefined,
    questions: questions.map((q, i) => { const type = !q.choices.length && READY[q.ask.toLowerCase().replaceAll('_', ' ')]; return type ? { type } : { type: 'CUSTOM', key: `q${i + 1}`, label: q.ask, ...(q.choices.length ? { options: q.choices.map((value, n) => ({ key: `a${n + 1}`, value })) } : {}) }; }) }) };
};
