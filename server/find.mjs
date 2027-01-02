// Finds a chat answer or something made by its id, for when someone reports it. It only reads. Run: node server/find.mjs <id> [--words]
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { parseArgs } from 'node:util';

const stop = (why = 'Use: node server/find.mjs <id> [--words]') => { console.error(why); process.exit(1); };
let given; try { given = parseArgs({ allowPositionals: true, options: { words: { type: 'boolean', default: false } } }); } catch { stop(); }
const { values: { words }, positionals } = given; const id = positionals[0]?.trim().toLowerCase();
if (!id || positionals.length !== 1) stop();
const data = process.env.DATA_DIR ?? join(import.meta.dirname, '..', 'data'); const file = join(data, 'punchy.db');
if (!existsSync(file)) stop(`There’s no database in ${data}. Set DATA_DIR to the server’s own folder.`);
const db = new DatabaseSync(file, { readOnly: true }); const one = (sql, ...values) => db.prepare(sql).get(...values);

// The words come from people and the AI, so signs that could steer the terminal are left out.
const say = (text) => console.log(text.replace(/(?!\n)[\p{Cc}\p{Cf}]/gu, ''));
const head = (what, row) => say(`${what} ${row.id}\nAccount: ${row.account}\nDate: ${new Date(row.at).toISOString().slice(0, 16).replace('T', ' ')} UTC\nModel: ${row.model}\nStatus: ${row.status}`);
const wordsOf = (part) => (part.type === 'text' ? part.text : part.type === 'make' ? `[Picture card] ${part.ask.prompt}` : part.type === 'changes' ? part.changes.map((change) => `[Change] ${one('select text from changes where id = ?', change)?.text ?? change}`).join('\n') : '');

const turn = one('select turns.*, chats.model, chats.title from turns join chats on chats.id = turns.chat where turns.id = ?', id);
const made = turn ? null : one('select *, created_at as at from creations where id = ?', id);
if (turn) {
  head('Chat answer', turn);
  if (words) say(turn.title ? `\nAsked:\n${turn.asked}\n\nAnswered:\n${JSON.parse(turn.shown ?? '[]').map(wordsOf).join('\n\n')}` : '\nThe words are gone: the chat was deleted.');
} else if (made) {
  head(`Made with AI (${made.kind})`, made);
  if (words) {
    const card = made.key && db.prepare('select shown from turns where account = ? and shown is not null').all(made.account).flatMap(({ shown }) => JSON.parse(shown)).find((part) => part.type === 'make' && part.key === made.key);
    say(`\n${card ? `Asked for on a card in the chat:\n${card.ask.prompt}` : 'Its words aren’t here. Words typed in Make are never kept, and a card’s words go with its chat.'}${made.file ? `\n\nFile: ${join(data, 'files', made.file)}` : ''}`);
  }
}
db.close();
if (!turn && !made) stop('Nothing here has that id.');
