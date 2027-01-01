import { usePathname, useRouter } from 'expo-router';
import { use } from 'react';

import { InAccount } from './useOpen';

/** Opens a new chat with a message filled in, or fills it in in the chat that's on the screen. Sending it is up to the person. */
export function useAskInChat() {
  const router = useRouter();
  const isHere = usePathname() === '/chat';
  const isInAccount = use(InAccount) !== null;
  return (text: string) => {
    const chat = { pathname: '/chat', params: { text, ...(isHere && { here: '1' }) } } as const;
    // A page can't open below a sheet, so the chat comes in the sheet's place.
    if (isInAccount) router.dismissTo(chat);
    else router.navigate(chat);
  };
}
