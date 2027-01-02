import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView } from 'react-native';
import { SafeAreaView } from 'react-native-screens/experimental';

import { arrived, takeMessage } from '@/openChat';
import { readOpenChat, readOwner, saveOpenChat } from '@/phone';
import { createStyles } from '@/theme';
import { Conversation } from '@/ui/Conversation';
import { carryDraft } from '@/useDraft';

/** Which chat is open. `n` is another one each time, so nothing of the last one stays. `message` goes right away. */
type Open = { n: number; id: string | null; words: string; message?: string | null; /** Left open last time. */ isOld?: boolean };

export default function Chat() {
  const styles = useStyles();
  const router = useRouter();
  // A message to fill in, from Ads or from a card in this chat, and a chat to open, from Home. Another app can open this too, so
  // neither is ever a reason to send something by itself. Without them it's the chat that was open last.
  // `ticket` is for a message from Home, which only that one can send.
  const { text, here, id: asked, ticket } = useLocalSearchParams<{ text?: string; here?: string; id?: string; ticket?: string }>();
  const first = useRef(asked);
  const given = useRef(ticket);
  const [owner, setOwner] = useState<string | null>(null);
  const [open, setOpen] = useState<Open | null>(null);
  const [fill, setFill] = useState<string | null>(null);

  const isHere = useRef(true);
  useEffect(() => {
    isHere.current = true;
    const message = takeMessage(given.current);
    (async () => {
      const person = (await readOwner().catch(() => null)) ?? '';
      const id = message === null ? first.current ?? await readOpenChat(person) : null;
      if (!isHere.current) return;
      if (message !== null || first.current) saveOpenChat(person, id);
      setOwner(person);
      setOpen((was) => was ?? { n: 0, id, words: '', message, isOld: id !== null });
    })();
    return () => { isHere.current = false; };
  }, []);

  const show = useCallback((id: string | null, words = '') => {
    saveOpenChat(owner!, id);
    setOpen((was) => ({ n: (was?.n ?? 0) + 1, id, words }));
  }, [owner]);

  const from = open?.id ?? null;
  const isOld = open?.isOld;
  const openNew = useCallback(async ({ words = '', carry }: { words?: string; carry?: string } = {}) => {
    if (carry !== undefined) await carryDraft(owner!, from, carry);
    // One that ended while the app was closed isn't worth a word.
    show(null, isOld && !carry ? '' : words);
  }, [owner, from, isOld, show]);
  const shown = useRef(0);
  useEffect(() => { shown.current = open?.n ?? 0; }, [open]);
  const taken = async (n: number, id: string) => {
    if (isHere.current && shown.current === n) {
      saveOpenChat(owner!, id);
      return setOpen((was) => was && { ...was, id, isOld: false });
    }
    // They left before the server had it. By now another chat can be the last one.
    if (!arrived(id) && await readOpenChat(owner!) === null) saveOpenChat(owner!, id);
  };
  const filled = useCallback(() => setFill(null), []);

  const isReady = open !== null;
  // Used up by now.
  useEffect(() => { if (ticket && isReady) router.setParams({ ticket: undefined }); }, [ticket, isReady, router]);
  useEffect(() => {
    if (!text || !isReady) return;
    // The link is used up once, so the same words can be filled in again later.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFill(text);
    // Something from another screen starts a chat of its own.
    if (!here && from) show(null);
    router.setParams({ text: undefined, here: undefined });
  }, [text, here, isReady, from, show, router]);

  return (
    <SafeAreaView edges={{ top: true, bottom: true }} collapsable={false} style={styles.screen}>
      <KeyboardAvoidingView behavior="padding" style={styles.all}>
        {open && owner !== null && (
          <Conversation key={open.n} owner={owner} id={open.id} words={open.words} message={open.message ?? null} fill={fill} onFilled={filled} onTaken={(id) => taken(open.n, id)} onShow={show} onNew={openNew} />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const useStyles = createStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.paper },
  all: { flex: 1 },
}));
