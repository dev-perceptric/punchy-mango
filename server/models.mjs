// Every model the studio can use, with what it takes and what fal charges for it.
// Settings and prices come from https://fal.ai/models/<endpoint>/llms.txt, read 2026-12-28. Read them again when a model changes.

// fal's own safety check, for every model whose page has a setting for it (read 2027-01-01). It's fal's default too, and saying it here keeps
// it on if that ever changes. Muse, Seedance, Kling 4, Omni Flash and Bria have none, so nothing is sent there.
const SAFE = { enable_safety_checker: true };

// What a person pays: fal's price times this, rounded up to a whole cent.
export const MARKUP = 1.5;
export const centsFor = (usd, markup = MARKUP) => Math.max(1, Math.ceil(usd * markup * 100 - 1e-9));

const ALL_SHAPES = ['1:1', '4:5', '9:16', '16:9'];
// Leans short, so a voice is priced a little long rather than a little cheap.
const LETTERS_PER_SECOND = 11;
export const speechSeconds = (text) => Math.max(1, Math.ceil([...(text ?? '')].length / LETTERS_PER_SECOND));

// Width and height for a shape at about this many pixels, in steps of 32.
export const sizeFor = (shape, area) => {
  const [w, h] = shape.split(':').map(Number);
  const step = (n) => Math.floor(n / 32) * 32;
  return { width: step(Math.sqrt((area * w) / h)), height: step(Math.sqrt((area * h) / w)) };
};

const letters = (r) => [...(r.text ?? '')].length;
const PIXELS = { '1K': 1_500_000, '2K': 4_100_000, '4K': 8_200_000 };
const SEEDREAM = { '1K': 0.03, '2K': 0.0525, '4K': 0.1185 };
// Billed by tokens, so these are set a little above what test pictures came to.
const NANO = { '1K': 0.055, '2K': 0.08, '4K': 0.16 };
// Measured too: $0.050 and $0.068 at medium quality.
const GPT = { '1K': 0.06, '2K': 0.08 };
const FLUX = { '1K': 0.015, '2K': 0.04, '4K': 0.11 };
const TURBO = { '480p': 0.025, '768p': 0.04, '1080p': 0.08 };
const KLING = { '720p': 0.157, '1080p': 0.235 };
const KLING45 = { '480p': 0.066, '1080p': 0.246 };
const OMNI = { '720p': 0.0819, '1080p': 0.1229 };
// The full price. fal takes half off until 2027-01-14.
const WAN = { '480p': 0.068, '720p': 0.14, '1080p': 0.28 };
const PIXVERSE = { '480p': 0.03552, '720p': 0.07104, '1080p': 0.14208 };
// For models that make 3:4 where ads use 4:5.
const tall = (shape) => (shape === '4:5' ? '3:4' : shape);
// Seedance bills (width x height x seconds x 24) / 1024 tokens. A little is added because the size it returns varies.
const seedance = (rates) => (r) => (((r.size === '1080p' ? 2_073_600 : 921_600) * 24) / 1024 / 1000) * rates[r.size] * r.seconds * 1.03;

const seedanceInput = (path) => (r) => ({
  path: `bytedance/${path}/${r.pictures.length ? 'image' : 'text'}-to-video`,
  input: { prompt: r.prompt, resolution: r.size, duration: String(r.seconds), generate_audio: true, ...(r.pictures.length ? { image_url: r.pictures[0] } : { aspect_ratio: tall(r.shape) }) },
});

const HEYGEN = ['Nadine', 'Tabitha', 'Elowen', 'Jocelyn', 'Marielle', 'Corinne', 'Noelle', 'Iona', 'Cecily', 'Felicity', 'Meredith', 'Sabrina', 'Jonah', 'Soren', 'Vincent', 'Lucian', 'Kieran', 'Hugh', 'Bram', 'Ewan', 'Simon', 'Weston', 'Gareth', 'Rory'];
const ELEVEN = ['Rachel', 'Sarah', 'Jessica', 'Laura', 'Charlotte', 'Alice', 'Matilda', 'Lily', 'Aria', 'Adam', 'Brian', 'Chris', 'Daniel', 'Eric', 'George', 'Liam', 'Roger', 'Will', 'Charlie', 'Callum', 'Bill', 'River'];
const eleven = (path) => (r) => ({ path, input: { text: r.text, voice: r.voice, ...SAFE } });

// `also` names any other company that gets the words or photos. The privacy page and the iPhone app have to name it too.
// `pictures` is how many reference pictures a model takes. `needs` lists what it can't start without.
export const MODELS = [
  { id: 'seedream-5.5', kind: 'picture', name: 'Seedream 5.5', maker: 'ByteDance', about: 'Product shots and scenes that look real. Keeps your product the same.', needs: ['prompt'], pictures: 10, shapes: ALL_SHAPES, sizes: ['1K', '2K', '4K'], size: '2K',
    usd: (r) => SEEDREAM[r.size] + 0.012 * r.pictures.length,
    order: (r) => ({ path: `bytedance/seedream/v5.5/${r.pictures.length ? 'edit' : 'text-to-image'}`, input: { prompt: r.prompt, image_size: sizeFor(r.shape, PIXELS[r.size]), output_format: 'png', ...SAFE, ...(r.pictures.length ? { image_urls: r.pictures } : {}) } }) },
  { id: 'nano-banana-3', kind: 'picture', name: 'Nano Banana 3', maker: 'Google', about: 'Follows long, fussy instructions and edits a picture you give it.', needs: ['prompt'], pictures: 10, shapes: ALL_SHAPES, sizes: ['1K', '2K', '4K'], size: '1K',
    usd: (r) => NANO[r.size] + 0.003 * r.pictures.length,
    order: (r) => ({ path: `google/nano-banana-3${r.pictures.length ? '/edit' : ''}`, input: { prompt: r.prompt, aspect_ratio: r.shape, resolution: r.size, output_format: 'png', safety_tolerance: '4', ...(r.pictures.length ? { image_urls: r.pictures } : {}) } }) },
  { id: 'gpt-image-2.6', kind: 'picture', name: 'GPT Image 2.6', maker: 'OpenAI', about: 'Gets busy layouts and long headlines right.', needs: ['prompt'], pictures: 10, shapes: ALL_SHAPES, sizes: ['1K', '2K'], size: '1K',
    usd: (r) => GPT[r.size] + 0.015 * r.pictures.length,
    order: (r) => ({ path: `openai/gpt-image-2.6/flare/${r.pictures.length ? 'edit' : 'text-to-image'}`, input: { prompt: r.prompt, image_size: sizeFor(r.shape, PIXELS[r.size]), quality: 'medium', output_format: 'png', ...SAFE, ...(r.pictures.length ? { image_urls: r.pictures } : {}) } }) },
  { id: 'ideogram-4.6', kind: 'picture', name: 'Ideogram 4.6', maker: 'Ideogram', about: 'Best when the ad has words on it.', needs: ['prompt'], pictures: 0, shapes: ALL_SHAPES, sizes: ['2K'], size: '2K',
    usd: () => 0.06,
    order: (r) => ({ path: 'ideogram/v4.6', input: { prompt: r.prompt, image_size: sizeFor(r.shape, PIXELS['2K']), quality: 'medium', ...SAFE } }) },
  { id: 'flux-3.1-fast', kind: 'picture', name: 'FLUX 3.1 Fast', maker: 'Black Forest Labs', about: 'Quick, cheap ideas.', needs: ['prompt'], pictures: 0, shapes: ALL_SHAPES, sizes: ['1K', '2K', '4K'], size: '1K',
    usd: (r) => FLUX[r.size],
    order: (r) => ({ path: 'blackforestlabs/flux-3.1/fast/text-to-image', input: { prompt: r.prompt, aspect_ratio: r.shape, resolution: r.size.toLowerCase(), output_format: 'jpeg', safety_tolerance: 2 } }) },
  { id: 'muse-image-2', kind: 'picture', name: 'Muse Image 2', maker: 'Meta', about: 'The cheapest way to try ten versions.', needs: ['prompt'], pictures: 0, shapes: ALL_SHAPES, sizes: ['2K'], size: '2K',
    usd: () => 0.01,
    order: (r) => ({ path: 'meta/muse-image-2', input: { prompt: r.prompt, aspect_ratio: r.shape, output_format: 'png' } }) },
  { id: 'grok-image-2', kind: 'picture', name: 'Grok Imagine 2.0', maker: 'xAI', about: 'Bold, punchy scenes that stop the scroll.', needs: ['prompt'], pictures: 5, shapes: ALL_SHAPES, sizes: ['1K', '2K'], size: '1K',
    usd: (r) => (r.size === '2K' ? 0.08 : 0.06) + 0.01 * r.pictures.length,
    order: (r) => ({ path: `xai/grok-imagine-image/v2.0/${r.pictures.length ? 'edit' : 'text-to-image'}`, input: { prompt: r.prompt, aspect_ratio: tall(r.shape), resolution: r.size.toLowerCase(), quality: 'medium', output_format: 'png', ...SAFE, ...(r.pictures.length ? { image_urls: r.pictures } : {}) } }) },
  { id: 'krea-3', kind: 'picture', name: 'Krea 3', maker: 'Krea', about: 'Magazine looks, without the plastic AI shine.', needs: ['prompt'], pictures: 0, shapes: ALL_SHAPES, sizes: ['1K', '2K'], size: '1K',
    usd: (r) => (r.size === '2K' ? 0.06 : 0.03),
    order: (r) => ({ path: 'krea/v3/text-to-image', input: { prompt: r.prompt, image_size: sizeFor(r.shape, r.size === '2K' ? PIXELS['2K'] : 1_048_576), output_format: 'png', ...SAFE } }) },
  { id: 'recraft-vector', kind: 'picture', name: 'Recraft 4.1 Vector', maker: 'Recraft', about: 'Logos, icons and stickers as SVG.', needs: ['prompt'], pictures: 0, shapes: ['1:1', '9:16', '16:9'], sizes: ['SVG'], size: 'SVG',
    usd: () => 0.08,
    order: (r) => ({ path: 'fal-ai/recraft/v4.1/text-to-vector', input: { prompt: r.prompt, image_size: { '1:1': 'square_hd', '9:16': 'portrait_16_9', '16:9': 'landscape_16_9' }[r.shape], ...SAFE } }) },

  { id: 'h3-max-turbo', kind: 'video', name: 'H3 Max Turbo', maker: 'MiniMax', about: 'The best value. Fast, with sound.', needs: ['prompt'], pictures: 1, shapes: ALL_SHAPES, sizes: ['480p', '768p', '1080p'], size: '768p', seconds: [3, 15], second: 5,
    usd: (r) => TURBO[r.size] * r.seconds,
    order: (r) => ({ path: `minimax/h3-max-turbo/${r.pictures.length ? 'image' : 'text'}-to-video`, input: { prompt: r.prompt, duration: r.seconds, resolution: r.size.toUpperCase(), ...SAFE, ...(r.pictures.length ? { image_url: r.pictures[0] } : { aspect_ratio: tall(r.shape) }) } }) },
  { id: 'seedance-2.6-flash', kind: 'video', name: 'Seedance 2.6 Flash', maker: 'ByteDance', about: 'Busier scenes, up to 30 seconds, with sound.', needs: ['prompt'], pictures: 1, shapes: ALL_SHAPES, sizes: ['720p', '1080p'], size: '720p', seconds: [4, 30], second: 5,
    usd: seedance({ '720p': 0.0094, '1080p': 0.0084 }), order: seedanceInput('seedance-2.6/flash') },
  { id: 'kling-4', kind: 'video', name: 'Kling 4.0', maker: 'Kling', about: 'Smooth camera moves and people who move like people.', needs: ['prompt'], pictures: 1, shapes: ALL_SHAPES, sizes: ['720p', '1080p'], size: '1080p', seconds: [3, 30], second: 5,
    usd: (r) => KLING[r.size] * r.seconds,
    order: (r) => ({ path: `kling/v4/${r.pictures.length ? 'image' : 'text'}-to-video`, input: { prompt: r.prompt, duration: r.seconds, resolution: r.size, ...(r.pictures.length ? { start_image_url: r.pictures[0] } : { aspect_ratio: tall(r.shape) }) } }) },
  { id: 'seedance-2.6', kind: 'video', name: 'Seedance 2.6', maker: 'ByteDance', about: 'The top shelf, for the ad you put money behind.', needs: ['prompt'], pictures: 1, shapes: ALL_SHAPES, sizes: ['720p', '1080p'], size: '720p', seconds: [4, 30], second: 5,
    usd: seedance({ '720p': 0.0234, '1080p': 0.0256 }), order: seedanceInput('seedance-2.6') },
  { id: 'kling-4.5', kind: 'video', name: 'Kling 4.5 Preview', maker: 'Kling', about: 'Kling’s newest, up to 45 seconds. Try it at 480p first, it’s a quarter of the price.', needs: ['prompt'], pictures: 1, shapes: ALL_SHAPES, sizes: ['480p', '1080p'], size: '480p', seconds: [3, 45], second: 5,
    usd: (r) => KLING45[r.size] * r.seconds,
    order: (r) => ({ path: `kling/v4.5-preview/${r.pictures.length ? 'image' : 'text'}-to-video`, input: { prompt: r.prompt, duration: r.seconds, resolution: r.size, ...SAFE, ...(r.pictures.length ? { start_image_url: r.pictures[0] } : { aspect_ratio: tall(r.shape) }) } }) },
  { id: 'omni-flash', kind: 'video', name: 'Gemini Omni Flash 1.2', maker: 'Google', about: 'Speech, sound and picture made together.', needs: ['prompt'], pictures: 1, shapes: ['9:16', '16:9'], sizes: ['720p', '1080p'], size: '720p', seconds: [3, 15], second: 5,
    usd: (r) => OMNI[r.size] * r.seconds,
    order: (r) => ({ path: `google/gemini-omni-flash/v1.2/${r.pictures.length ? 'image' : 'text'}-to-video`, input: { prompt: r.prompt, duration: r.seconds, resolution: r.size, aspect_ratio: r.shape, ...(r.pictures.length ? { image_url: r.pictures[0] } : {}) } }) },
  { id: 'muse-video-2', kind: 'video', name: 'Muse Video 2', maker: 'Meta', about: 'Everyday scenes that feel filmed on a phone.', needs: ['prompt'], pictures: 1, shapes: ALL_SHAPES, sizes: ['720p'], size: '720p', seconds: [4, 30], second: 5,
    usd: (r) => 0.08 * r.seconds,
    order: (r) => ({ path: `meta/muse-video-2/${r.pictures.length ? 'image' : 'text'}-to-video`, input: { prompt: r.prompt, duration: r.seconds, aspect_ratio: tall(r.shape), ...(r.pictures.length ? { image_url: r.pictures[0] } : {}) } }) },
  { id: 'happywan-prime', kind: 'video', name: 'HappyWan Prime', maker: 'Alibaba', about: 'Long takes, up to 45 seconds, with sound.', needs: ['prompt'], pictures: 1, shapes: ALL_SHAPES, sizes: ['480p', '720p', '1080p'], size: '720p', seconds: [2, 45], second: 5,
    usd: (r) => WAN[r.size] * r.seconds,
    order: (r) => ({ path: `alibaba/happy-wan/prime/${r.pictures.length ? 'image' : 'text'}-to-video`, input: { prompt: r.prompt, duration: r.seconds, resolution: r.size, ...SAFE, ...(r.pictures.length ? { start_image_url: r.pictures[0] } : { aspect_ratio: tall(r.shape) }) } }) },
  { id: 'pixverse-7', kind: 'video', name: 'PixVerse V7', maker: 'PixVerse', about: 'Brings one picture to life, for up to a minute.', needs: ['prompt', 'picture'], pictures: 1, sizes: ['480p', '720p', '1080p'], size: '720p', seconds: [3, 60], second: 5,
    usd: (r) => PIXVERSE[r.size] * r.seconds,
    order: (r) => ({ path: 'pixverse/v7/image-to-video', input: { prompt: r.prompt, image_url: r.pictures[0], duration: r.seconds, resolution: r.size, generate_audio_switch: true, ...SAFE } }) },

  // Two steps: the words become a voice, then the voice moves the person in the picture.
  { id: 'avatar-6', kind: 'talking', name: 'Avatar 6 Turbo', maker: 'HeyGen', also: ['ElevenLabs'], about: 'One photo and a script become a person talking to camera.', needs: ['text', 'picture'], pictures: 1, voices: ELEVEN, voice: 'Jessica',
    usd: (r) => (letters(r) / 1000) * 0.08 + speechSeconds(r.text) * 0.05,
    order: eleven('elevenlabs/tts/eleven-v4'),
    then: (r, sound) => ({ path: 'heygen/avatar-6/turbo/image-to-video', input: { image_url: r.pictures[0], audio_url: sound, ...SAFE, ...(r.prompt ? { motion_prompt: r.prompt } : {}) } }) },

  { id: 'eleven-v4', kind: 'voice', name: 'Eleven v4', maker: 'ElevenLabs', about: 'The most natural read. Takes cues like [whispering] or [laughs].', needs: ['text'], pictures: 0, voices: ELEVEN, voice: 'Jessica',
    usd: (r) => (letters(r) / 1000) * 0.08, order: eleven('elevenlabs/tts/eleven-v4') },
  { id: 'eleven-v4-turbo', kind: 'voice', name: 'Eleven v4 Turbo', maker: 'ElevenLabs', about: 'Half the price, nearly as good.', needs: ['text'], pictures: 0, voices: ELEVEN, voice: 'Brian',
    usd: (r) => (letters(r) / 1000) * 0.04, order: eleven('elevenlabs/tts/eleven-v4-turbo') },
  { id: 'heygen-voice', kind: 'voice', name: 'HeyGen Voice', maker: 'HeyGen', about: 'Clear, friendly presenters for longer scripts.', needs: ['text'], pictures: 0, voices: HEYGEN, voice: 'Nadine',
    usd: (r) => (letters(r) / 1000) * 0.03, order: (r) => ({ path: 'heygen/heygen-voice', input: { text: r.text, voice: r.voice, ...SAFE } }) },
  // Priced at Google's rate from 2027-01-01, which is double the 2026 one.
  { id: 'gemini-voice', kind: 'voice', name: 'Gemini 3.8 Flash', maker: 'Google', about: 'Tell it how to say the line, in plain words.', needs: ['text'], pictures: 0, takesStyle: true, voices: ['Kore', 'Puck', 'Zephyr', 'Leda', 'Aoede', 'Charon', 'Fenrir', 'Orus', 'Sulafat', 'Achird'], voice: 'Puck',
    usd: (r) => 0.0006 * speechSeconds(r.text) + 0.0001,
    order: (r) => ({ path: 'google/gemini-3.8-flash-tts', input: { prompt: r.text, voice: r.voice, ...SAFE, ...(r.prompt ? { style_instructions: r.prompt } : {}) } }) },

  { id: 'lyria-3.5', kind: 'music', name: 'Lyria 3.5', maker: 'Google', about: 'Full songs and jingles, with or without singing.', needs: ['prompt'], pictures: 0,
    usd: () => 0.1, order: (r) => ({ path: 'google/lyria-3.5', input: { prompt: r.prompt, ...SAFE } }) },
  { id: 'eleven-music', kind: 'music', name: 'Eleven Music 2.5', maker: 'ElevenLabs', about: 'An exact length, to fit the cut. Billed by the started minute.', needs: ['prompt'], pictures: 0, seconds: [5, 180], second: 30,
    usd: (r) => 0.6 * Math.ceil(r.seconds / 60), order: (r) => ({ path: 'elevenlabs/music/v2.5', input: { prompt: r.prompt, music_length_ms: r.seconds * 1000, ...SAFE } }) },

  { id: 'eleven-sound', kind: 'sound', name: 'Sound Effects 3', maker: 'ElevenLabs', about: 'A sizzle, a pop, a crowd going wild.', needs: ['prompt'], pictures: 0, seconds: [1, 30], second: 4,
    usd: (r) => 0.002 * r.seconds, order: (r) => ({ path: 'elevenlabs/sound-effects/v3', input: { text: r.prompt, duration_seconds: r.seconds, ...SAFE } }) },

  { id: 'cut-out', kind: 'fix', name: 'Cut Out', maker: 'Bria', about: 'Removes the background.', needs: ['picture'], pictures: 1,
    usd: () => 0.018, order: (r) => ({ path: 'bria/rmbg-3', input: { image_url: r.pictures[0] } }) },
  { id: 'sharpen', kind: 'fix', name: 'Sharpen', maker: 'Bria', about: 'Doubles the size and cleans up the detail.', needs: ['picture'], pictures: 1,
    // $0.08 up to 24 megapixels, $0.24 at most. A picture that doubles past 24 costs more, so the middle price is used.
    usd: () => 0.16, order: (r) => ({ path: 'bria/upscale/image/exact', input: { image_url: r.pictures[0], upscale_factor: 2 } }) },
  { id: 'to-svg', kind: 'fix', name: 'Turn Into SVG', maker: 'Recraft', about: 'Makes a flat picture or logo sharp at any size.', needs: ['picture'], pictures: 1,
    usd: () => 0.04, order: (r) => ({ path: 'recraft/vectorize/pro', input: { image_url: r.pictures[0], ...SAFE } }) },
];

export const KINDS = ['picture', 'video', 'talking', 'voice', 'music', 'sound', 'fix'];
export const LONGEST_WORDS = 5000;

const isPicture = (s) => typeof s === 'string' && (/^data:image\/(png|jpeg|webp);base64,/.test(s) || /^https:\/\//.test(s));
const problem = (text) => { throw Object.assign(new Error(text), { problem: text }); };

// Checks what was asked and fills in what was left out. Throws an error whose `problem` can be shown to the person.
export const readAsk = (body) => {
  const model = MODELS.find((m) => m.id === body?.model) ?? problem('Pick a model first.');
  const words = (value) => (typeof value === 'string' && value.trim() ? value.trim() : undefined);
  const pick = (value, list, usual, what) => (value === undefined || value === null ? usual : list.includes(value) ? value : problem(`${model.name} can’t do that ${what}.`));
  const pictures = Array.isArray(body.pictures) ? body.pictures.filter(Boolean) : [];
  const ask = { prompt: words(body.prompt), text: words(body.text), pictures };
  if (!pictures.every(isPicture)) problem('Pictures need to be PNG, JPG or WebP.');
  if (pictures.length > model.pictures) problem(model.pictures ? `${model.name} takes ${model.pictures} picture${model.pictures > 1 ? 's' : ''} at most.` : `${model.name} doesn’t take pictures.`);
  if (model.needs.includes('prompt') && !ask.prompt) problem('Say what you want first.');
  if (model.needs.includes('text') && !ask.text) problem('Write the words to say first.');
  if (model.needs.includes('picture') && pictures.length === 0) problem('Add a picture first.');
  if ([ask.prompt, ask.text].some((w) => w && [...w].length > LONGEST_WORDS)) problem('That’s too long. Keep it under 5,000 characters.');
  if (model.shapes) ask.shape = pick(body.shape, model.shapes, model.shapes[0], 'shape');
  if (model.sizes) ask.size = pick(body.size, model.sizes, model.size, 'size');
  if (model.voices) ask.voice = pick(body.voice, model.voices, model.voice, 'voice');
  if (model.seconds) {
    ask.seconds = body.seconds === undefined || body.seconds === null ? model.second : Number(body.seconds);
    if (!Number.isInteger(ask.seconds) || ask.seconds < model.seconds[0] || ask.seconds > model.seconds[1]) problem(`${model.name} makes ${model.seconds[0]} to ${model.seconds[1]} seconds.`);
  }
  return { model, ask };
};

// The models for a picture in an ad, the usual one first. Ad platforms take only PNG and JPG, so a model that can't be asked for one of
// those stays out. Ideogram has no setting for it, and Recraft Vector makes SVG.
const formatOf = (m) => m.order({ prompt: 'x', shape: m.shapes[0], size: m.size, pictures: [] }).input.output_format;
export const adPictureModels = () => MODELS.filter((m) => m.kind === 'picture' && ['png', 'jpeg'].includes(formatOf(m))).map((m) => m.id);

// A price before anything is written, for the list.
export const fromCents = (model, markup) => {
  const usual = { pictures: model.needs.includes('picture') ? ['x'] : [], text: 'x'.repeat(150), size: model.size, seconds: model.second };
  return centsFor(model.usd(usual), markup);
};

export const listed = (markup) => MODELS.map((m) => ({
  id: m.id, kind: m.kind, name: m.name, maker: m.maker, also: m.also ?? [], about: m.about, needs: m.needs, pictures: m.pictures, shapes: m.shapes, sizes: m.sizes, size: m.size,
  seconds: m.seconds, second: m.second, voices: m.voices, voice: m.voice, takesStyle: m.takesStyle ?? false, cents: fromCents(m, markup),
}));
