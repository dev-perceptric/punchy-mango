import { onPersonSwitch } from './api';

// What Home asked for. It goes from screen to screen in here and never in an address: another app can open those, and a message
// is only ever sent by someone's own tap.
// Each has a ticket that only the chat made for it knows, so words that were left behind are never sent in another one.
const waiting = new Map<string, string>();
onPersonSwitch(() => waiting.clear());

// The chat that's on screen hears of a message that arrives after its own screen was left.
let showing: ((chat: string) => void) | null = null;
export function onArrived(hear: (chat: string) => void) {
  showing = hear;
  return () => { if (showing === hear) showing = null; };
}
/** Answers whether a chat is on screen, which then decides for itself. */
export function arrived(chat: string) {
  showing?.(chat);
  return showing !== null;
}

/** Right before going to the chat, which starts a new one with this. Answers the ticket for it. */
export function sendInNewChat(text: string) {
  const ticket = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  waiting.set(ticket, text);
  return ticket;
}
/** Once. Whatever else waits is from taps that came to nothing. */
export function takeMessage(ticket?: string) {
  const text = ticket === undefined ? undefined : waiting.get(ticket);
  waiting.clear();
  return text ?? null;
}
