// One turn of our own chat: what the person asked, the AI's look at their ads, and its answer.
// Three rules hold everywhere here: nothing goes to the AI before the person agreed, the AI has no way to approve a change or make something,
// and a turn always ends as done or failed, whoever is still listening. A failed one gives the message or credit back.
import { randomBytes } from 'node:crypto';
import { costOf, costSoFar, forChat, LONGEST_PICTURE, modelFor, PICTURE_CODE, pictureTool, sizeOf, systemFor, tokensIn, TOOLS } from './chat-words.mjs';
import { sorryForAI, whyNot } from './filter.mjs';
import { adPictureModels, readAsk } from './models.mjs';
import { EXTRA_MESSAGE } from './plans.mjs';
import { SUSPENDED } from './store.mjs';

const LONGEST_TEXT = 4000;
const LONGEST_KEY = 100;
const MOST_SIZE = 80_000;
const MOST_REQUESTS = 8;
const MOST_TOOLS = 12;
const MOST_MS = 4 * 60_000;
// How long a tool may go on after its turn ended before its chat is let go. The slowest one, a new ad with a picture and a video
// to upload, can take over 20 minutes when everything is slow.
const LEFT_MS = 30 * 60_000;
const MOST_TOKENS = 8000;
// How many answers someone can have on their way at the same time.
const MOST_RUNNING = 3;
// About how many tokens our words, the tools and a long message add to a chat. It leans high.
const AROUND = 10_000;
// A usual answer in tokens, for one that was lost before anyone knew how long it got.
const USUAL_TOKENS = 1000;
// An answer that's under way may go on for this many dollars past the day's cap, so most of them still get finished.
const FINISH_USD = 0.5;
const LONGEST_NOTE = 400;
const MOST_PICTURES = 3;
const FILES = ['picture', 'video'];

const no = (problem, code = 'bad') => Object.assign(new Error(problem), { problem, code });
const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });
const dayOf = (at) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' }).format(at);
const dateOf = (at) => new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(at);

// Why a message isn't taken. `plan` is what the person has now.
const REFUSED = {
  missing: () => 'That chat isn’t here any more.',
  suspended: () => SUSPENDED,
  busy: () => 'Your last message is still being answered.',
  long: () => 'This chat is getting long. Start a new one to keep going.',
  slow: () => 'Three answers are on their way already. Let one finish first.',
  daily: () => 'Chat is taking a break today. Your ads and approvals still work.',
  limit: (plan) => `You’ve used your ${plan.messages} messages. ${plan.id === 'free' ? `You get new ones on ${dayOf(plan.next)}.` : `Go on for $${(EXTRA_MESSAGE / 100).toFixed(2)} each from your AI credit?`}`,
  not_enough: (plan) => `There isn’t enough AI credit left for another message. You get new messages on ${dayOf(plan.next)}.`,
};
// Why a turn failed. The name is what's logged, the problem is what the person sees.
const PROBLEMS = {
  refused: 'I can’t help with that one, and the message wasn’t counted.',
  cut: 'The answer got too long and was cut off, and the message wasn’t counted. Try asking for less at once.',
  steps: 'That took too many steps, and the message wasn’t counted. Try asking for less at once.',
  late: 'That took too long, and the message wasn’t counted. Try asking for less at once.',
  busy: 'The AI is too busy right now, and the message wasn’t counted. Try again in a minute.',
  gone: 'That chat was removed, and the message wasn’t counted.',
  unsaid: 'You said no to using AI, so this stopped. The message wasn’t counted.',
  deleted: 'This account is being deleted, so this stopped.',
  suspended: SUSPENDED,
  daily: 'Chat is taking a break today, and the message wasn’t counted. Your ads and approvals still work.',
  empty: 'That didn’t work, and the message wasn’t counted.',
  stopped: 'That didn’t work, and the message wasn’t counted.',
};
// What one step can cost, in dollars, when everything that's asked is read anew and the answer is as long as it may be, so many at once
// can't go past what a day may cost. `lost` is for when nobody hears how it ended: what was asked, and a usual answer.
const guess = (model, tokens) => { const [most, lost] = [MOST_TOKENS, USUAL_TOKENS].map((output) => costOf(model, { cache_creation_input_tokens: tokens, output_tokens: output })); return { most, lost }; };
const stop = (why) => Object.assign(new Error(why), { name: why, why });
const STOPS = { refusal: 'refused', max_tokens: 'cut', model_context_window_exceeded: 'cut' };
// Trouble that often passes by itself. Once an answer has begun, it comes as a type without a status.
const isBusy = (error) => [429, 500, 529].includes(error?.status) || ['rate_limit_error', 'api_error', 'overloaded_error'].includes(error?.type);
// What a log may say about an error: what kind it was, and the number Anthropic can find it by. Never its message.
const kindOf = (error) => [error.status, error.type, error.requestID].filter(Boolean).join(' ') || error.name;

// Haiku has no model to hand over to, so it must not get `fallbacks`. Without `drop_block`, a change to the system words or a tool would break every open chat.
const BINDING = 'thinking-binding-controls-2026-08-01';
const settingsFor = (model, system) => ({
  model, max_tokens: MOST_TOKENS, system, cache_control: { type: 'ephemeral' }, output_config: { effort: 'low' },
  thinking: { type: 'adaptive', block_binding: { prefix_mismatch_behavior: 'drop_block' } },
  ...(model.startsWith('claude-sonnet') ? { betas: [BINDING, 'server-side-fallback-2026-07-01'], fallbacks: 'default' } : { betas: [BINDING] }),
});
// An answer goes back exactly as it came. Only when another model took over halfway, the first one's thoughts and tools must stay out.
// The switch can also leave empty words behind, and the API doesn't take those.
const echoed = (content) => {
  const last = content.findLastIndex((block) => block.type === 'fallback');
  return last < 0 ? content : content.filter((block, i) => (block.type === 'text' ? block.text.trim() : i >= last || block.type === 'fallback'));
};
const wordsIn = (content) => content.filter((block) => block.type === 'text').map((block) => block.text).join('');

const ENDED = { sending: 'was approved and is being sent', done: 'was approved and sent', failed: 'was approved but didn’t work', dropped: 'was dropped', unknown: 'was approved, but we’re not sure it worked' };
const MADE = { working: 'is being made', done: 'is ready', failed: 'didn’t work, and its credit went back unless it had ended with the plan', deleted: 'was deleted and can’t be used any more' };
const PICTURE_GONE = 'That model isn’t here any more. Ask for the picture again.';
const isPlain = (x) => typeof x === 'object' && x !== null && !Array.isArray(x);
const only = (x, names) => Object.keys(x).every((name) => names.includes(name));
// The person has to see every word they pay for, so what doesn't show on a card is taken out: controls, everything Unicode says to ignore,
// and the letters and signs that are only a blank. An emoji's own U+FE0F stays, and so does a joiner between two emoji or inside a script that needs it.
// The flags of England, Scotland and Wales are the only emoji made of tag signs. Those exact three stay, and no other tag sign does.
const FLAGS = ['gbeng', 'gbsct', 'gbwls'].map((place) => `\u{1f3f4}${[...place].map((letter) => String.fromCodePoint(0xe0000 + letter.charCodeAt(0))).join('')}\u{e007f}`).join('|');
// Unicode calls some Arabic signs for numbers and verses controls, but they do show.
const HIDDEN = /(?![\n\u200c\u200d\ufe0f\u0600-\u0605\u06dd\u0890\u0891\u08e2])[\p{Cc}\p{Cf}\p{Co}\p{Cn}\p{Default_Ignorable_Code_Point}\u2800\u{1d159}\u{13441}\u{13442}\u{16fe4}]/gu;
const JOINING = ['Arabic', 'Syriac', 'Nko', 'Mongolian', 'Devanagari', 'Bengali', 'Gurmukhi', 'Gujarati', 'Oriya', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Sinhala', 'Khmer', 'Myanmar'].map((script) => `\\p{Script_Extensions=${script}}`).join('');
const UNSEEN = new RegExp(`(${FLAGS})|${HIDDEN.source}`, 'gu');
// The sign that joins two letters in Indian scripts. A joiner right after it counts at the end of a word too, as in Malayalam.
const VIRAMA = '\\u094d\\u09cd\\u0a4d\\u0acd\\u0b4d\\u0bcd\\u0c4d\\u0ccd\\u0d4d\\u0dca';
const IDLE = new RegExp([
  '(?<!\\p{Extended_Pictographic}|[0-9#*](?=\\ufe0f\\u20e3))\\ufe0f',
  `(?<![${JOINING}])\\u200c|\\u200c(?![${JOINING}])`,
  `(?<![${JOINING}]|\\p{Extended_Pictographic}\\ufe0f?|\\p{Emoji_Modifier})\\u200d|(?<![${VIRAMA}])\\u200d(?![${JOINING}]|\\p{Extended_Pictographic})`,
].join('|'), 'gu');
const visible = (words) => words.toWellFormed().replace(/[^\S\n]+/g, ' ').replace(UNSEEN, '$1').replace(IDLE, '').replace(/ {2,}/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
// Reads what the AI filled in for a picture, as strictly as Make does, and only for a picture that an ad can use.
const readPicture = (input) => {
  if (!isPlain(input) || !only(input, ['model', 'ask']) || !isPlain(input.ask) || !only(input.ask, ['prompt', 'shape', 'size'])) throw no('Give only model and ask, and in ask only prompt, shape and size. A card can’t start from another picture: the person can do that in Make.');
  const models = adPictureModels(); const id = input.model ?? models[0];
  if (!models.includes(id)) throw no(`There’s no picture model called that here. Use one of ${models.join(', ')}.`);
  const words = typeof input.ask.prompt === 'string' ? visible(input.ask.prompt) : '';
  if (!/[\p{L}\p{N}\p{P}\p{S}]/u.test(words)) throw no('The prompt has no words that can be read. Say what the picture shows.');
  if (Array.from(words).length > LONGEST_PICTURE) throw no(`That prompt is too long for a card. Keep it under 100 words and ${LONGEST_PICTURE} characters.`);
  const why = whyNot(words); if (why) throw no(`There’s no card. ${sorryForAI(why)} You can suggest a picture of something else.`);
  const { ask: { prompt, shape, size } } = readAsk({ ...input.ask, model: id, prompt: words });
  return { model: id, ask: { prompt, shape, size } };
};
// Whether the person typed this whole address, and not only a part of it. Signs around it, such as brackets or a full stop, are fine.
const typed = (text, address) => {
  for (let at = text.indexOf(address); at >= 0; at = text.indexOf(address, at + 1)) if (/(?:^|[\s(<["'“‘:*])$/.test(text.slice(0, at)) && /^[)>\]"'”’*.,;:!?]*(?:\s|$)/.test(text.slice(at + address.length))) return true;
  return false;
};
const FROM_PERSON = (what) => `Nothing was prepared. A ${what} here has to be one made here, by its id, or a link the person typed in this chat themselves, letter for letter. Ask them to paste the link, or to make one first.`;
// A page as it's compared, letter for letter. Only http or https, a slash at the end and capitals in the name of the site make no
// difference. Null when it's no normal web page.
const pageOf = (address) => {
  const rest = address.replace(/^https?:\/\//i, ''); if (/\s/.test(rest) || !URL.canParse(`https://${rest}`)) return null;
  const at = new URL(`https://${rest}`); const [site] = /^[^/?#]*/.exec(rest); return at.username || at.password ? null : (site.replace(/[A-Z]+/g, (letters) => letters.toLowerCase()) + rest.slice(site.length)).replace(/\/$/, '');
};
// The pages someone typed, with or without https://. Only whole ones, so a page inside a longer address isn't one. What's at the end can belong to the page or to the sentence.
const pagesTyped = (text) => text.split(/\s+/).map((word) => word.replace(/^\p{L}+:(?=https?:\/\/)/iu, '').replace(/^[(<["'“‘*]+/, '')).flatMap((word) => [word, word.replace(/[)>\]"'”’*.,;:!?]+$/, '')]).map(pageOf).filter(Boolean);
// Every page in what the AI filled in: whole fields that are a link, and addresses inside other words. Pictures have their own rule.
const LINKED = /(?:[a-z][a-z\d+.-]*:\/\/|\bwww\.)\S+/gi;
const pagesIn = (value, name = '') => {
  if (FILES.includes(name) || value === undefined || value === null || value === '') return [];
  if (/link$/.test(name)) return [typeof value === 'string' && /^https?:\/\//i.test(value.trim()) ? value.trim() : ''];
  if (typeof value === 'string') return [...value.matchAll(LINKED)].map(([address]) => address.replace(/[)>\]"'”’*.,;:!?]+$/, ''));
  return typeof value === 'object' ? Object.entries(value).flatMap(([key, inner]) => pagesIn(inner, Array.isArray(value) ? name : key)) : [];
};
const PAGE_FROM_PERSON = 'Nothing was prepared. A page here has to be one the person typed in this chat, or one their own ads already use (list_ads shows those), exactly as it is and with nothing added. Ask the person for the page’s address.';
const cardIds = (turns) => [...new Set(turns.flatMap((turn) => turn.shown ?? []).filter((part) => part.type === 'changes').flatMap((part) => part.changes))];

// `publicUrl` is the address the tools put in their links, so those can be changed to words.
export const createChat = ({ store, ads, studio, mcp, ai, publicUrl, dailyUsd = 50, now = Date.now, againMs = 1000 }) => {
  if (!publicUrl) throw new Error('The chat needs publicUrl.');
  // The same for everyone and for as long as the server runs, so the AI's cache keeps working.
  const own = studio?.on ? [pictureTool(adPictureModels())] : []; const system = systemFor(own.length > 0);
  // Chats with a tool that was still going when its turn ran out of time, and until when they wait for it.
  const settling = new Map();
  const isSettling = (chat) => { const left = settling.get(chat); if (left && left.until <= now()) settling.delete(chat); return settling.has(chat); };
  const toolsFor = async (account) => {
    const { result } = await mcp(account, { jsonrpc: '2.0', id: 1, method: 'tools/list' });
    const tools = [...result.tools.map(({ name, description, inputSchema }) => ({ name, description: forChat(description, publicUrl), input_schema: inputSchema })), ...own];
    const ad = tools.find((tool) => tool.name === 'suggest_campaign'); if (ad) { const { properties } = ad.input_schema; ad.input_schema = { ...ad.input_schema, properties: { ...properties, ...Object.fromEntries(FILES.filter((what) => properties[what]).map((what) => [what, { ...properties[what], description: `The id of a ${what} made here, or a link the person typed in this chat` }])) } }; }
    return TOOLS.map((name) => tools.find((tool) => tool.name === name)).filter(Boolean);
  };
  // A platform can open a picture or video before anyone says yes, so the AI can't come up with its address. It's one this person made
  // here, or an address they typed in this chat. Answers what the tool gets, or throws words for the AI.
  const withChosenFiles = (account, chat, input) => {
    const chosen = { ...input };
    for (const what of FILES) {
      const value = typeof input?.[what] === 'string' ? input[what].trim() : input?.[what]; if (value === undefined || value === null || value === '') continue;
      const own = typeof value === 'string' && (store.get(account, value) ?? store.byFile(account, value.replace(`${publicUrl}/`, '/').replace(/^\/files\//, '')));
      if (own) chosen[what] = own.id;
      else if (typeof value === 'string' && /^https:\/\/\S+$/.test(value) && store.chat(account, chat).turns.some((turn) => typed(turn.asked, value))) chosen[what] = value;
      else throw no(FROM_PERSON(what));
    }
    return chosen;
  };
  // A platform can look at a page before anyone says yes too, and an address can carry what the AI read here. So it can't make one up, and
  // another page on a site we know doesn't count either, as a path or the start of a name can carry just as much.
  const checkPages = (account, chat, input) => {
    const asked = pagesIn(input).map(pageOf); if (!asked.length) return;
    const known = new Set([...store.chat(account, chat).turns.flatMap((turn) => pagesTyped(turn.asked)), ...ads.pagesOf(account).map(pageOf)]);
    if (!asked.every((page) => page && known.has(page))) throw no(PAGE_FROM_PERSON);
  };
  // Changes as they are now, in the order asked for.
  const changesNow = (account, ids) => {
    const listed = new Map(ads.changes(account).map((c) => [c.id, c]));
    return ids.map((id) => listed.get(id) ?? ads.changeOf(account, id)).filter(Boolean)
      .map(({ id, text, status, problem, costs }) => ({ id, text, status, problem: problem && forChat(problem, publicUrl), costs }));
  };
  // A picture's card as it is now: what its tap made, or else what it costs today. Without a price it can't be made, and `problem` says why.
  const pictureNow = (account, part) => {
    const { creation, isGone } = studio?.madeBy(account, part.key) ?? {}; const now = { ...part, made: creation ?? null, ...(isGone ? { isGone } : {}), problem: null };
    if (creation || isGone) return now;
    if (!studio?.on) return { ...now, cents: null, problem: 'The studio isn’t switched on yet.' };
    try { return { ...now, cents: studio.price({ model: part.model, ...part.ask }) }; } catch (error) { if (!error.problem) throw error; return { ...now, cents: null, problem: PICTURE_GONE }; }
  };
  // The app's own note before each message: the date, and a line for each card that ended and that the AI hasn't heard about.
  // What it has heard is in the history, so a line from a turn that failed is told again.
  // The app puts a picture's code in the message that asks to use it, because a new chat knows nothing about it yet.
  const noteFor = (account, chat, history, asked) => {
    const told = history.filter((message) => message.role === 'user' && message.content[0]?.type === 'text').map((message) => message.content[0].text).join('\n');
    const turns = store.chat(account, chat)?.turns ?? [];
    const changes = changesNow(account, cardIds(turns)).filter((c) => ENDED[c.status]).map((c) => ({ start: `Change ${c.id} ${ENDED[c.status]}: `, text: `${c.text}${c.problem ? `. ${c.problem}` : ''}` }));
    const pictures = turns.flatMap((turn) => turn.shown ?? []).filter((part) => part.type === 'make').map((part) => ({ part, ...studio?.madeBy(account, part.key) })).filter(({ creation, isGone }) => creation || isGone)
      .map(({ part, id, creation, isGone }) => ({ start: `Picture ${id} ${MADE[isGone ? 'deleted' : creation.status]}: `, text: part.ask.prompt }));
    const known = [...new Set([...asked.matchAll(/\(([0-9a-f]{8})\)/g)].map(([, code]) => code))].slice(0, MOST_PICTURES).map((code) => studio?.pictureWith?.(account, code)).filter(Boolean);
    const named = known.map(({ id, status }) => ({ start: `Picture ${id} ${MADE[status]}: `, text: 'the one this message is about' })).filter(({ start }) => !pictures.some((one) => one.start === start));
    const lines = [...changes, ...pictures, ...named];
    return [`Today is ${dateOf(now())}.`, ...lines.filter((line) => !told.includes(line.start)).map((line) => line.start + line.text.replace(/\s+/g, ' ').slice(0, LONGEST_NOTE)), ...(known.length ? [PICTURE_CODE] : [])].join('\n').toWellFormed();
  };

  // Runs one turn and answers what to save. `spent` is filled in along the way, so it's right even when this throws.
  // `leave` gets the rest of a tool that was still going when the time ran out.
  const answer = async ({ account, id: turn, chat, model, asked, spent, say, signal, within, leave }) => {
    const history = store.history(chat); const tools = await within(toolsFor(account)); let requests = 0; let calls = 0; let retried = false; let begun = false;
    const fresh = [{ role: 'user', content: [{ type: 'text', text: noteFor(account, chat, history, asked) }, { type: 'text', text: asked }] }];

    // Much can change while waiting, so this comes before everything that asks or does something.
    const check = () => {
      if (signal.aborted) throw stop('late');
      if (store.isDeleting(account)) throw stop('deleted');
      if (store.isSuspended(account)) throw stop('suspended');
      if (!store.agreedAi(account)) throw stop('unsaid');
      if (!store.chat(account, chat)) throw stop('gone');
    };

    const request = async () => {
      check();
      if (requests >= MOST_REQUESTS) throw stop('steps');
      requests += 1; let stream; const params = { ...settingsFor(model, system), tools, messages: [...history, ...fresh] };
      const step = guess(model, tokensIn([system, tools, params.messages])); if (!store.holdTurn(turn, { spent: spent.usd, most: spent.usd + step.most, lost: spent.usd + step.lost }, { dailyUsd, extra: FINISH_USD })) throw stop('daily');
      try {
        stream = ai.beta.messages.stream(params, { signal, maxRetries: 0 });
        stream.on('text', (text) => { begun = true; say({ type: 'text', text }); });
        const message = await within(stream.finalMessage());
        spent.usd += costOf(message.model ?? model, message.usage); store.countTurn(turn, spent.usd);
        return message;
      } catch (error) {
        // One that was turned down before anything came costs nothing.
        if (stream && (stream.currentMessage || !error.status)) spent.usd += costSoFar(model, params, stream.currentMessage);
        // One more try for the whole turn, and none once the person saw words.
        if (retried || begun || !isBusy(error)) throw error;
      }
      await within(wait(againMs));
      retried = true; return request();
    };

    const use = async ({ id, name, input }) => {
      const result = (content, wrong) => ({ type: 'tool_result', tool_use_id: id, content: content.toWellFormed(), ...(wrong ? { is_error: true } : {}) });
      if (!TOOLS.includes(name)) return result('There’s no tool with that name here.', true);
      check(); say({ type: 'tool', name });
      if (name === 'suggest_picture') {
        if (!own.length) return result('The studio isn’t switched on, so there are no pictures here.', true);
        if (spent.shown.filter((part) => part.type === 'make').length >= MOST_PICTURES) return result('There are already three picture cards in this answer, and that’s the most. Let the person look at those first.', true);
        try {
          // The key is the card's own, so however often and wherever it's tapped, it makes and costs one picture. The AI never hears it.
          const picture = readPicture(input); const cents = studio.price({ model: picture.model, ...picture.ask }); const card = { type: 'make', key: randomBytes(18).toString('base64url'), ...picture, cents };
          spent.shown.push(card); say(card);
          return result(`The card is in the chat: one picture with ${picture.model}, ${picture.ask.shape}, for $${(cents / 100).toFixed(2)} of their AI credit. Nothing is made yet. Only the person’s own tap on the card makes it.`);
        } catch (error) { if (error.problem) return result(error.problem, true); throw error; }
      }
      if (name.startsWith('suggest_')) try { checkPages(account, chat, input); if (name === 'suggest_campaign') input = withChosenFiles(account, chat, input); } catch (error) { if (error.problem) return result(error.problem, true); throw error; }
      const before = new Set(ads.waiting(account).map((c) => c.id));
      // Shows what the tool held since the last look. When it answered well, its words name its own changes, so one from another chat stays out.
      const show = (said, hear) => {
        if (!name.startsWith('suggest_')) return;
        const words = said && !said.isError ? `\n${said.content.map((part) => part.text).join('\n')}` : null;
        const made = ads.waiting(account).filter((c) => !before.has(c.id) && (words === null || words.includes(`\n${c.id}: `))).reverse();
        if (!made.length) return;
        for (const c of made) before.add(c.id);
        spent.shown.push({ type: 'changes', changes: made.map((c) => c.id) }); hear({ type: 'changes', changes: made.map(({ id: change, text, status, costs }) => ({ id: change, text, status, costs })) });
      };
      const work = mcp(account, { jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: input } }); let said = null;
      try {
        ({ result: said } = await within(work));
        return said ? result(forChat(said.content.map((part) => part.text).join('\n'), publicUrl), said.isError) : result('There’s no tool with that name here.', true);
      } catch (error) {
        // The time ran out, but the tool goes on. Nobody listens any more, so what it still holds is only saved.
        if (error.why) { leave(work.then((late) => late.result, () => null).then((late) => show(late, () => {}))); throw error; }
        console.error('A chat tool failed:', error.name);
        return result('That didn’t work. Something broke on our side.', true);
      } finally {
        // Whatever was held is shown, even when the tool broke after that, because it was really made.
        show(said, say);
      }
    };

    for (;;) {
      const message = await request(); const content = echoed(message.content); const words = wordsIn(content);
      if (!['end_turn', 'tool_use'].includes(message.stop_reason)) throw stop(STOPS[message.stop_reason] ?? 'stopped');
      if (words) spent.shown.push({ type: 'text', text: words });
      fresh.push({ role: 'assistant', content });
      if (message.stop_reason === 'end_turn') {
        if (!words.trim()) throw stop('empty');
        return { messages: fresh, size: sizeOf(message.usage) };
      }
      const wanted = content.filter((block) => block.type === 'tool_use'); calls += wanted.length;
      if (!wanted.length) throw stop('stopped');
      if (calls > MOST_TOOLS || requests >= MOST_REQUESTS) throw stop('steps');
      // One after the other, so two suggestions are both checked against the daily limit and their cards come in order.
      const results = []; for (const block of wanted) results.push(await use(block));
      fresh.push({ role: 'user', content: results });
    }
  };

  return {
    // Takes one message and sees it through. What happens on the way goes to `tell`, which may stop listening at any time.
    // The same `key` again answers with the turn it already has, without any events.
    async send(account, { key, chat = null, text, pay = false }, tell = () => {}) {
      const asked = typeof text === 'string' ? text.trim().toWellFormed() : '';
      if (!asked) throw no('Type a message first.');
      if (Array.from(asked).length > LONGEST_TEXT) throw no('That message is too long. Keep it under 4,000 characters.');
      if (typeof key !== 'string' || !key || key.length > LONGEST_KEY) throw no('That didn’t come through right.');
      if (!store.agreedAi(account)) throw no('Say yes to using AI first.', 'agree');
      if (chat !== null && typeof chat !== 'string') throw no(REFUSED.missing(), 'missing');
      // A chat that waits for a tool takes no message. The store still says first whether this one was sent before or isn't theirs:
      // with a size every chat is over, it opens nothing.
      const held = chat !== null && isSettling(chat);
      const opened = store.startTurn({ account, key, chat, model: modelFor(store.planOf(account).id), asked, pay: pay === true }, { dailyUsd, mostSize: held ? -1 : MOST_SIZE, mostRunning: MOST_RUNNING, guess: (model, size) => guess(model, size + AROUND) });
      if (opened.why === 'again') return { chat: opened.chat, turn: opened.id };
      const why = held && opened.why === 'long' ? 'busy' : opened.why;
      if (!opened.ok) throw no(REFUSED[why](store.planOf(account)), why);

      const say = (event) => { try { Promise.resolve(tell(event)).catch(() => {}); } catch { /* The phone left. The answer is saved for later. */ } };
      const sent = { chat: opened.chat, turn: opened.id }; const spent = { usd: 0, shown: [] };
      const stopper = new AbortController(); let timer;
      const late = new Promise((_, reject) => { timer = setTimeout(() => { reject(stop('late')); stopper.abort(); }, MOST_MS); }); late.catch(() => {});
      // When even this can't be saved, the turn is given back later, like one lost to a restart.
      const fail = (problem) => {
        const cards = spent.shown.filter((part) => part.type !== 'text');
        try { store.failTurn(opened.id, problem, spent.usd, cards.length ? cards : null); } catch (error) { console.error('A failed chat answer wasn’t saved:', error.name); }
      };
      const leave = (rest) => {
        const mark = { until: now() + LEFT_MS }; settling.set(opened.chat, mark);
        rest.then(() => fail(PROBLEMS.late)).catch((error) => { console.error('A late chat tool’s changes weren’t shown:', error.name); }).finally(() => { if (settling.get(opened.chat) === mark) settling.delete(opened.chat); });
      };
      say({ type: 'start', ...sent });
      let end = { type: 'done' };
      try {
        const { messages, size } = await answer({ account, id: opened.id, chat: opened.chat, model: opened.model, asked, spent, say, signal: stopper.signal, leave, within: (work) => Promise.race([work, late]) });
        // The store gives up on a turn that seems lost. When it did, the message was already given back.
        if (!store.finishTurn(opened.id, { messages, shown: spent.shown, usd: spent.usd, size })) throw stop('stopped');
      } catch (error) {
        console.error('A chat answer failed:', kindOf(error));
        const problem = PROBLEMS[error.why ?? (isBusy(error) ? 'busy' : 'stopped')]; fail(problem);
        end = { type: 'problem', problem };
      } finally { clearTimeout(timer); }
      say(end);
      return sent;
    },
    // A whole chat to look at, with its changes and pictures as they are now. Null when it isn't this person's or isn't there.
    read(account, id) {
      const found = store.chat(account, id);
      if (!found) return null;
      const current = new Map(changesNow(account, cardIds(found.turns)).map((c) => [c.id, c]));
      return { ...found, turns: found.turns.map((turn) => ({ ...turn, shown: turn.shown?.map((part) => (part.type === 'changes' ? { ...part, changes: part.changes.map((change) => current.get(change)).filter(Boolean) } : part.type === 'make' ? pictureNow(account, part) : part)) ?? null })) };
    },
  };
};
