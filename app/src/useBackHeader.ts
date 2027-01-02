import { useColors } from './theme';

/** Only a way back at the top, because these pages have their title in the page. */
export function useBackHeader() {
  const { paper, ink } = useColors();
  return {
    headerShown: true,
    title: '',
    // What VoiceOver says for the arrow.
    headerBackTitle: 'Back',
    headerBackButtonDisplayMode: 'minimal',
    headerShadowVisible: false,
    headerStyle: { backgroundColor: paper },
    headerTintColor: ink,
  } as const;
}
