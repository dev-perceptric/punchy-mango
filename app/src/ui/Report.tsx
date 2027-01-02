import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Address, NoEmail, useEmailUs } from './EmailUs';
import { Text } from './Text';

const WHAT = {
  answer: { subject: 'Report an AI answer', name: 'Answer' },
  made: { subject: 'Report something made with AI', name: 'Made with AI' },
};

/** Tells us about something the AI made that isn't right. The email only has its id, which `server/find.mjs` looks up.
 * `help` is for under it, after a tap: where to write when no email opened. */
export function useReport(what: keyof typeof WHAT, id: string): { report: () => void; help: ReactNode } {
  const { subject, name } = WHAT[what];
  const line = `${name}: ${id}`;
  const { write, hasTried, hasFailed } = useEmailUs(subject, ['What’s wrong with it?', '', '', '', 'Your chats, pictures and ads aren’t in this email. Add what you want us to see.', line].join('\r\n'));
  const help = hasTried ? (
    <View style={{ gap: 10 }}>
      <Text color="mute">No email open? Write to us at this address, and add the line below it.</Text>
      <Address />
      <Text selectable>{line}</Text>
      {hasFailed && <NoEmail />}
    </View>
  ) : null;
  return { report: write, help };
}
