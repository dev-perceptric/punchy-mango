// The connection to Anthropic, for our own chat. The key only ever goes there, in a header.
import Anthropic from '@anthropic-ai/sdk';

// The chat decides itself when to try again, so a retry is never paid for without being counted. And the client never logs, whatever
// ANTHROPIC_LOG says, because its logs can hold what people typed.
export const createAi = (key, fetchImpl) => new Anthropic({ apiKey: key, authToken: null, maxRetries: 0, logLevel: 'off', ...(fetchImpl ? { fetch: fetchImpl } : {}) });
