// What the server answers. Only what the app uses is listed, and anything else in an answer is ignored.
/** `make` says whether pictures, videos and sound can be made, and `buy` whether plans and credit can be bought in the app. */
export type About = { oldest: string; make?: boolean; buy?: boolean };
export type StudioModel = {
  id: string;
  kind: string;
  name: string;
  maker: string;
  /** Other companies that get the words or photos too. */
  also: string[];
  about: string;
  /** What it can't do without: `prompt`, `text` or `picture`. */
  needs: string[];
  /** How many pictures it takes. */
  pictures: number;
  shapes?: string[];
  sizes?: string[];
  size?: string;
  /** The shortest and the longest, and `second` is the usual. */
  seconds?: [number, number];
  second?: number;
  voices?: string[];
  voice?: string;
  takesStyle?: boolean;
  /** The lowest price. */
  cents: number;
};
export type Studio = { models: StudioModel[] };
/** Something they made. `file` is where it is on our server. */
export type Creation = {
  id: string;
  /** The one it was asked for with, or null for one from the website or an AI app. */
  key: string | null;
  kind: string;
  model: string;
  status: 'working' | 'done' | 'failed';
  cents: number;
  refunded: boolean;
  problem: string | null;
  file: string | null;
  mime: string | null;
  at: number;
};
/** The newest first. `cents` is the credit that's left. */
/** `agreed` is their yes to sending words and photos to the companies that make things. */
export type Creations = { agreed: boolean; cents: number; creations: Creation[] };
/** `again` is there when that key had already made it. */
export type Made = { creation: Creation; cents: number; again?: boolean };
export type Price = { cents: number };
/** `id` is the number of the account. After a deletion, the same email gets another one. */
export type Entered = { id?: string; pass: string };
/** What came of a deletion. The server doesn't know one that never arrived, or had a wrong code. */
export type DeletionState = { state: 'done' | 'going' | 'unknown' };
export type CodeSent = { email: string };
/** What the server says once it has a purchase. `plan` is the plan they're on now, which isn't always the one they bought: some start later. */
export type PurchaseTaken = { plan: string; cents: number } & Waits;
/** A plan that's paid, but that another account still has until its paid time ends. `next` is the plan's id. Both are missing when nothing waits. */
export type Waits = { next?: string; starts?: number };
export type Account = {
  /** The number of the account, which goes along with every purchase. */
  id?: string;
  email: string;
  /** Money is in cents. `monthly` comes with the plan and `own` is theirs until it's used. `next` is when the next month starts. `waiting` is only there while a plan waits. */
  plan?: { id: string; name?: string; messages?: number; messagesUsed?: number; monthly?: number; monthlyLeft?: number; own?: number; next?: number; waiting?: Waits };
  /** Who bills for the plan. Nobody does on Free. */
  biller?: 'stripe' | 'apple' | null;
  /** What to cancel when someone pays for two plans. It can have a web address in it. */
  twice?: string | null;
  /** The AI apps that can use this account. */
  connections?: { id: string; name: string }[];
};
export type Platform = {
  id: string;
  name: string;
  also: string | null;
  /** `ok` is false for a login that has to be connected again. */
  logins: { id: string; name: string; ok: boolean }[];
};
export type Ads = {
  /** In the order to show them. */
  platforms: Platform[];
  /** `platform` is the platform's name. `used` is false when the plan has no room for it. */
  adAccounts: { id: string; platform: string; name: string; used: boolean; currency?: string | null }[];
  plan: { adAccounts: number };
  /** We disconnected everything, because nobody used it for two weeks. */
  asleep: boolean;
  /** The most each ad account can be set to spend in a day, in its own currency. */
  dailyLimit?: number;
};
export type NewLimit = { dailyLimit: number };
export type ConnectPage = { url: string };
export type Change = {
  id: string;
  /** Starts with the platform's name, such as “Meta: Pause the ad “Old banner””. */
  text: string;
  status: 'waiting' | 'sending' | 'done' | 'failed' | 'unknown' | 'dropped' | 'old';
  /** Why it didn't go, or a note with a `done` one. */
  problem: string | null;
  /** Whether it can spend money. An older server doesn't say. */
  costs?: boolean;
  at: number;
};
export type Changes = { changes: Change[] };
export type Numbers = {
  days: number;
  /** One for each currency. */
  /** `daily` is there when what was spent is known for every day, the oldest first. `date` is like 2027-02-01. */
  totals: { currency: string; spend: number; results: number; daily?: { date: string; spend: number }[] }[];
  /** Names of the platforms that couldn't be read. What's theirs isn't in `totals`. */
  missing: string[];
  /** When the numbers were read, or null when they couldn't be. */
  checkedAt: number | null;
};
export type TodayAnswer = Numbers & {
  /** How many changes wait for a yes. */
  waiting: number;
  alerts: { adAccount: string; name: string; key: string; title: string; text: string; at: number }[];
  /** When every ad account in use was last checked for problems, or null when that never worked. */
  watchedAt: number | null;
  /** Something couldn't be checked for problems. An older server doesn't say. */
  unchecked?: boolean;
  /** Only there when no numbers could be read. */
  problem?: string;
  code?: string;
};
/** A change in a chat, as it was when the chat was read. */
export type ChatChange = Pick<Change, 'id' | 'text' | 'status' | 'costs'> & { problem?: string | null };
/** A picture that the chat suggested, with every word that goes to the company that makes it. `key` is the card's own: whatever happens, it makes
 * one picture. `cents` is null when it can't be made, and `problem` says why. The last three are only there when the chat was read. */
export type MakeCard = { type: 'make'; key: string; model: string; ask: { prompt: string; shape?: string; size?: string }; cents: number | null; made?: Creation | null; isGone?: boolean; problem?: string | null };
export type Part = { type: 'text'; text: string } | { type: 'changes'; changes: ChatChange[] } | MakeCard;
export type Turn = {
  id: string;
  /** What the person sent. */
  asked: string;
  /** Null while it's being answered. */
  shown: Part[] | null;
  status: 'working' | 'done' | 'failed';
  problem: string | null;
  at: number;
};
export type Chat = { id: string; title: string; turns: Turn[] };
export type Chats = {
  /** Whether this person said yes to sending messages to the AI. */
  agreed: boolean;
  /** The newest first. `at` is when the last message was. */
  chats: { id: string; title: string; at: number }[];
};
/** What the server says back to a message: which chat and turn it's in. */
export type Sent = { chat: string; turn: string };
/** One event in a chat answer. There can be others, which are skipped. */
export type ChatEvent = { type: string; chat?: string; turn?: string; name?: string; text?: string; changes?: ChatChange[]; problem?: string } & Partial<Pick<MakeCard, 'key' | 'model' | 'ask' | 'cents'>>;
