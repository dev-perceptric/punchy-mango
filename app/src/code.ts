import { api, samePerson } from './api';
import type { CodeSent } from './types';

/** How long the server waits before it sends another code to the same address. */
export const WAIT_MS = 25_000;

export type Sent = { email: string; at: number };
let last: Sent | null = null;

/** Emails a code. The same address again within 25 seconds gets no second one, because the first is still on its way. */
export async function sendCode(typed: string): Promise<Sent> {
  if (last && last.email === typed.trim().toLowerCase() && Date.now() - last.at < WAIT_MS) return last;
  const { email } = await api.post<CodeSent>('/api/code', { email: typed });
  last = { email, at: Date.now() };
  return last;
}

let lastToDelete: { at: number; isSame: () => boolean } | null = null;
/** Emails the code to delete this account, with the same wait. Answers when it was sent. */
export async function sendDeleteCode(): Promise<number> {
  if (lastToDelete?.isSame() && Date.now() - lastToDelete.at < WAIT_MS) return lastToDelete.at;
  const isSame = samePerson();
  await api.post('/api/account/delete/code');
  lastToDelete = { at: Date.now(), isSame };
  return lastToDelete.at;
}
