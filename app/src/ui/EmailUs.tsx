import { useState } from 'react';
import { Linking, StyleSheet } from 'react-native';

import { theme } from '../theme';
import { Button } from './Button';
import { Notice } from './Notice';
import { Text } from './Text';

const SUPPORT = 'support@punchymango.com';
export const SUSPENDED_EMAIL = 'My account is suspended';
const NO_EMAIL = 'Your iPhone couldn’t open an email app. Write to us at the address above.';

/** Opens an email to us in the phone's own email app. `hasFailed` is for a phone without one. One without an account in it says that it
 * opened, so `hasTried` is for showing the address after any tap. */
export function useEmailUs(subject: string, body = '') {
  const [hasFailed, setFailed] = useState(false);
  const [hasTried, setTried] = useState(false);
  const write = () => { setTried(true); Linking.openURL(`mailto:${SUPPORT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`).then(() => setFailed(false), () => setFailed(true)); };
  return { write, hasTried, hasFailed };
}

/** Our address, which can be copied. */
export const Address = () => <Text kind="strong" selectable style={styles.address}>{SUPPORT}</Text>;
export const NoEmail = () => <Notice bad text={NO_EMAIL} />;

/** The address always shows, for a phone without an email app. */
export function EmailUs({ subject, body, quiet = false }: { subject: string; body?: string; /** For a page that has something else to do first. */ quiet?: boolean }) {
  const { write, hasFailed } = useEmailUs(subject, body);
  return (
    <>
      <Address />
      {hasFailed && <NoEmail />}
      <Button kind={quiet ? 'quiet' : undefined} title="Email us" onPress={write} />
    </>
  );
}

const styles = StyleSheet.create({ address: { paddingVertical: theme.space.gap } });
