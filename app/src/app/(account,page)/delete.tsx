import { useQuery } from '@tanstack/react-query';
import { Stack, useRouter } from 'expo-router';
import { use, useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Linking, type TextInputInstance } from 'react-native';

import { accountQuery, creditIn } from '@/account';
import { isConnected, useAds } from '@/ads';
import { Problem } from '@/api';
import { useChanges } from '@/changes';
import { sendDeleteCode, WAIT_MS } from '@/code';
import { readPage } from '@/readPage';
import { credit, many } from '@/say';
import { APPLE_SUBSCRIPTIONS } from '@/server';
import { useSession } from '@/session';
import { usePaysApple } from '@/shop';
import type { Account } from '@/types';
import { Button } from '@/ui/Button';
import { CODE_LENGTH, CodeField, TOO_SHORT } from '@/ui/CodeField';
import { EmailUs } from '@/ui/EmailUs';
import { Group } from '@/ui/Group';
import { Notice } from '@/ui/Notice';
import { Row } from '@/ui/Row';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { TextLink } from '@/ui/TextLink';
import { UNSURE } from '@/useDeletion';
import { InAccount } from '@/useOpen';
import { useReadAgain } from '@/useReadAgain';
import { useSecondsUntil } from '@/useSecondsUntil';
import { useWork } from '@/useWork';

const PAUSE = 'Pause all my ads that run now.';
const NO_PAGE = 'Your iPhone couldn’t open that page. Go to Settings, tap your name and then Subscriptions.';
const DELETING = 'We’re deleting your account. This can take a moment.';
// The server's codes for when it can't email this person at all.
const NO_EMAIL = ['closed', 'blocked'];

/** First what it means, then a code from their email. Nothing of this stays when someone leaves the page. */
export default function Delete() {
  const account = useQuery(accountQuery);
  useReadAgain(account);
  // Null until a code is on its way.
  const [sentAt, setSentAt] = useState<number | null>(null);
  const [needsUs, setNeedsUs] = useState(false);
  const work = useWork();

  const send = async () => {
    setNeedsUs(false);
    try {
      setSentAt(await sendDeleteCode());
    } catch (error) {
      const { code = '' } = error as Problem;
      // An earlier one is on its way, and its answer got lost or the app was closed since.
      if (code === 'slow') setSentAt(Date.now());
      setNeedsUs(NO_EMAIL.includes(code));
      throw error;
    }
  };
  const { data } = account;
  const email = data?.email ?? '';
  const us = needsUs && <EmailUs subject="Delete my account" body={`Please delete my Punchy Mango account: ${email}.`} />;

  if (sentAt !== null) return <Confirm email={email} sentAt={sentAt} send={send} work={work}>{us}</Confirm>;
  const { busy, problem, run } = work;
  return (
    <Screen key="before" title="Delete account">
      {data ? <Text color="mute">This deletes the account of <Text kind="strong">{email}</Text> for good.</Text> : null}
      {!data && account.error && !account.isFetching ? <Notice bad text={account.error.message} action={{ title: 'Try again', onPress: () => { account.refetch(); } }} /> : null}
      <Meaning account={data} />
      {!needsUs && <Text color="mute">To make sure it’s you, we’ll email you a code first.</Text>}
      {problem ? <Notice bad text={problem} /> : null}
      {us}
      {!needsUs && <Button title="Email me a code" busy={busy} disabled={!data} onPress={() => run(send)} />}
    </Screen>
  );
}

/** What goes and what stays. */
function Meaning({ account }: { account?: Account }) {
  const router = useRouter();
  const ads = useAds();
  const { changes } = useChanges();
  const [hasFailed, setFailed] = useState(false);
  const paysApple = usePaysApple(account);
  const left = account ? creditIn(account) : null;
  const waiting = changes.filter(({ status }) => status === 'waiting').length;
  const sending = changes.filter(({ status }) => status === 'sending').length;
  // Also while that isn't known: the ads may be running.
  const canPause = ads.data?.platforms?.some(isConnected) ?? true;
  const openApple = () => Linking.openURL(APPLE_SUBSCRIPTIONS).then(() => setFailed(false), () => setFailed(true));

  return (
    <>
      <Group title="What goes">
        <Row title="Your chats, the files you made and your settings" />
        <Row title="The connections to your ad platforms and AI apps" />
        {left ? <Row title={`The ${credit(left)} of AI credit you have left`} /> : null}
        {waiting ? <Row title={`${many(waiting, 'change')} that ${waiting === 1 ? 'waits' : 'wait'} for your yes`} detail="Never sent once your account is deleted" /> : null}
      </Group>
      <Group title="What stays">
        <Row title="Records of what you paid" detail="For as long as tax law asks" />
        <Row title="A few small records" detail="They’re listed in the Privacy Policy" right={<TextLink small role="link" title="Privacy Policy" onPress={() => readPage('/privacy')} />} />
        {sending ? <Row title={`${many(sending, 'change')} ${sending === 1 ? 'that’s' : 'that are'} being sent now`} detail="Still goes through" /> : null}
      </Group>
      <Notice
        text="Ads that run now keep running, and keep costing you money on their platforms. If you want them to stop, pause them first."
        action={canPause ? { title: 'Pause them in chat', onPress: () => router.dismissTo({ pathname: '/chat', params: { text: PAUSE } }) } : undefined}
      />
      {account?.biller === 'stripe' && <Notice text="Your plan ends right away, without a refund." />}
      {paysApple && (
        <Notice
          text={`Apple keeps charging you for your ${account?.biller === 'stripe' ? 'other plan' : 'plan'} until you cancel it there. Deleting your account doesn’t cancel it.`}
          action={{ title: 'Cancel it at Apple', onPress: openApple }}
        />
      )}
      {hasFailed && <Notice bad text={NO_PAGE} />}
    </>
  );
}

type ConfirmProps = { email: string; sentAt: number; send: () => Promise<void>; work: ReturnType<typeof useWork>; children: ReactNode };

function Confirm({ email, sentAt, send, work: { busy, problem, run, setProblem }, children }: ConfirmProps) {
  const { deleteAccount, findOut, watchDeletion } = useSession();
  const field = useRef<TextInputInstance>(null);
  const [code, setCode] = useState('');
  const [isUnsure, setUnsure] = useState(false);
  const [isDeleting, setDeleting] = useState(false);
  const left = useSecondsUntil(sentAt + WAIT_MS);
  const inAccount = use(InAccount);
  // Going back, or swiping the sheet away, would hide how it ends.
  useEffect(() => {
    if (!isDeleting) return;
    inAccount?.hold(true);
    return () => inAccount?.hold(false);
  }, [isDeleting, inAccount]);

  useEffect(() => watchDeletion((words) => { setUnsure(false); setProblem(words); }), [watchDeletion, setProblem]);

  const again = () => run(async () => {
    await send();
    setCode('');
    field.current?.focus();
  });
  // Both only come back with something to say: otherwise the account is gone, and so is this page.
  const attempt = (ask: () => Promise<void>) => run(async () => {
    try {
      await ask();
    } catch (error) {
      const { status, code: kind } = error as Problem;
      setUnsure(kind === UNSURE);
      // A code that was turned down is no use any more.
      if (status >= 400 && status < 500) setCode('');
      throw error;
    }
  });
  // Unlike signing in, a full code does nothing by itself.
  const remove = () => (code.length !== CODE_LENGTH ? setProblem(TOO_SHORT) : attempt(() => {
    setDeleting(true);
    AccessibilityInfo.announceForAccessibility(DELETING);
    return deleteAccount(code).finally(() => setDeleting(false));
  }));

  return (
    <Screen key="confirm" title="Check your email.">
      <Stack.Screen options={{ headerBackVisible: !isDeleting, gestureEnabled: !isDeleting }} />
      <Text color="mute">Type the 6 numbers we sent to <Text kind="strong">{email}</Text></Text>
      <CodeField ref={field} value={code} onChange={(numbers) => { if (!busy && !isUnsure) setCode(numbers); }} problem={problem} />
      {children}
      {isUnsure ? <Button title="Check again" busy={busy} onPress={() => attempt(findOut)} /> : (
        <>
          <Text color="mute">{isDeleting ? DELETING : 'Deleting your account can’t be undone.'}</Text>
          <Button kind="danger" title="Delete my account" busy={busy} onPress={remove} />
          {!isDeleting && <Button small kind="quiet" title={left ? `Send a new one in ${left}` : 'Send a new one'} disabled={left > 0 || busy} onPress={again} />}
        </>
      )}
    </Screen>
  );
}
