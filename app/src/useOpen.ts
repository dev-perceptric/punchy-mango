import { useRouter } from 'expo-router';
import { createContext, use } from 'react';

/** Inside Account's sheet. `hold` keeps it from being swiped away while something there has to end first. */
export const InAccount = createContext<{ hold: (isHeld: boolean) => void } | null>(null);

/** The pages in `app/(account,page)`. Each is there twice, under the same address: once in Account's sheet and once by itself. */
export type Page = '/accounts' | '/apps' | '/changed' | '/connect' | '/credit' | '/delete' | '/help' | '/limit' | '/notifications' | '/plans' | '/privacy';

/** Opens one of those pages: on top of the last one in Account's sheet when that's where someone is, and otherwise as a page of its own.
 * Never with `router.push('/limit')`, as that always takes the sheet. */
export function useOpen() {
  const router = useRouter();
  const isInAccount = use(InAccount) !== null;
  return (page: Page) => router.push(`/(${isInAccount ? 'account' : 'page'})${page}`);
}
