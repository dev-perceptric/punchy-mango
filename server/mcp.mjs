// The connection ChatGPT, Claude and Cursor use: MCP over plain HTTP posts, one answer per post.
import { KINDS, LONGEST_WORDS } from './models.mjs';

const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];
const WAIT_MS = 45_000;
const dollars = (cents) => `$${(cents / 100).toFixed(2)}`;
const text = (value, isError = false) => ({ content: [{ type: 'text', text: value }], ...(isError ? { isError } : {}) });

const string = (description) => ({ type: 'string', description });
const shape = { type: 'string', enum: ['1:1', '4:5', '9:16', '16:9'], description: '1:1 or 4:5 for feeds, 9:16 for stories and reels, 16:9 for YouTube' };
const pictures = { type: 'array', items: { type: 'string' }, description: 'Reference pictures: https links, or ids of pictures made here' };
const model = string('A model id from list_models. Leave out for the usual one');
const prompt = { ...string('What to make, in detail'), maxLength: LONGEST_WORDS };
const words = { ...string('The exact words to say'), maxLength: LONGEST_WORDS };
const seconds = { type: 'integer', description: 'How long, in seconds' };
const makes = (name, title, description, usual, properties, required) => ({ name, title, description: `${description} Costs credit: tell the person the price from list_models first.`, usual, inputSchema: { type: 'object', properties: { ...properties, model }, required } });

const MAKERS = [
  makes('make_picture', 'Make a picture', 'Makes an ad picture, or a new version of one you give it.', 'seedream-5.5', { prompt, shape, size: string('1K, 2K or 4K'), pictures }, ['prompt']),
  makes('make_video', 'Make a video', 'Makes a short video ad with sound, from words or from a first picture.', 'h3-max-turbo', { prompt, shape, seconds, size: string('480p, 720p, 768p or 1080p, depending on the model'), pictures }, ['prompt']),
  makes('make_talking_video', 'Make a talking video', 'Turns one photo and a script into a person talking to camera. Only use a photo of someone who agreed to it.', 'avatar-6', { text: words, pictures, voice: string('A voice from list_models'), prompt: string('How they move and feel') }, ['text', 'pictures']),
  makes('make_voice', 'Make a voiceover', 'Reads words aloud.', 'eleven-v4', { text: words, voice: string('A voice from list_models'), prompt: string('How to say it. Gemini voice only') }, ['text']),
  makes('make_music', 'Make music', 'Makes a song, a jingle or background music.', 'lyria-3.5', { prompt, seconds }, ['prompt']),
  makes('make_sound', 'Make a sound effect', 'Makes a sound effect.', 'eleven-sound', { prompt, seconds }, ['prompt']),
  makes('fix_picture', 'Fix a picture', 'Removes the background (cut-out), doubles the size (sharpen) or turns it into an SVG (to-svg).', 'cut-out', { pictures }, ['pictures', 'model']),
];
const TOOLS = [
  { name: 'list_models', title: 'See models and prices', description: 'Lists what can be made, with prices and settings.', inputSchema: { type: 'object', properties: { kind: { type: 'string', enum: KINDS } } }, annotations: { readOnlyHint: true } },
  { name: 'check', title: 'Check on something', description: 'Waits up to 45 seconds for something being made, then gives its link or says it is still going.', inputSchema: { type: 'object', properties: { id: string('The id from when it was started') }, required: ['id'] }, annotations: { readOnlyHint: true } },
  { name: 'credit', title: 'See credit left', description: 'Says how much credit is left.', inputSchema: { type: 'object', properties: {} }, annotations: { readOnlyHint: true } },
  ...MAKERS.map(({ usual: _usual, ...tool }) => tool),
];

const line = (m) => [`${m.id}: ${m.name} by ${m.maker}, from ${dollars(m.cents)}. ${m.about}`, m.sizes?.length > 1 && `sizes ${m.sizes.join(', ')}`, m.seconds && `${m.seconds[0]} to ${m.seconds[1]} seconds`, m.pictures > 0 && `up to ${m.pictures} picture${m.pictures > 1 ? 's' : ''}`, m.voices && `voices: ${m.voices.join(', ')}`].filter(Boolean).join('; ');

export const createMcp = ({ studio, store, publicUrl }) => {
  const told = (c, account) => {
    if (!c) return text('There’s nothing here with that id.', true);
    if (c.status === 'working') return text(`Still being made (id ${c.id}). Use check to see when it’s ready.`);
    if (c.status === 'failed') return text(`${c.problem} The credit went back.`, true);
    return text(`Done: ${publicUrl}${c.file}\nid ${c.id}. Cost ${dollars(c.cents)}, ${dollars(store.balance(account))} left.`);
  };
  const call = async (account, name, args = {}) => {
    if (name === 'list_models') return text(studio.models().filter((m) => !args.kind || m.kind === args.kind).map(line).join('\n'));
    if (name === 'credit') return text(`${dollars(store.balance(account))} left.`);
    if (name === 'check') return told(await studio.waitFor(account, String(args.id), WAIT_MS), account);
    const maker = MAKERS.find((m) => m.name === name);
    if (!maker) return null;
    try {
      const { creation } = await studio.make(account, { ...args, model: args.model ?? maker.usual });
      return told(await studio.waitFor(account, creation.id, WAIT_MS), account);
    } catch (error) { if (error.problem) return text(error.problem, true); throw error; }
  };
  // Answers one message, or null for one that needs no answer.
  return async (account, message) => {
    const { id, method, params } = message ?? {};
    if (id === undefined || id === null) return null;
    const answer = (result) => ({ jsonrpc: '2.0', id, result });
    const wrong = (code, what) => ({ jsonrpc: '2.0', id, error: { code, message: what } });
    if (method === 'initialize') return answer({ protocolVersion: VERSIONS.includes(params?.protocolVersion) ? params.protocolVersion : VERSIONS[0], capabilities: { tools: {} }, serverInfo: { name: 'punchy-mango', title: 'Punchy Mango', version: '1.0.0' }, instructions: 'Makes ad pictures, videos, voices, music and sounds. Everything costs credit, so say the price before making something. If something is still being made, use check.' });
    if (method === 'ping') return answer({});
    if (method === 'tools/list') return answer({ tools: TOOLS });
    if (method === 'tools/call') { const result = await call(account, params?.name, params?.arguments); return result ? answer(result) : wrong(-32602, 'Unknown tool'); }
    return wrong(-32601, 'Unknown method');
  };
};
