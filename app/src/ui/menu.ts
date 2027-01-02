import { ActionSheetIOS } from 'react-native';

export type MenuItem = { title: string; onPress: () => void; /** For what can't be undone. */ danger?: boolean };

/** The iPhone's own menu of things to do. Nothing happens when someone closes it. `title` says what it's about, when that isn't clear. */
export function openMenu(items: MenuItem[], title?: string) {
  ActionSheetIOS.showActionSheetWithOptions(
    { title, options: [...items.map((item) => item.title), 'Cancel'], cancelButtonIndex: items.length, destructiveButtonIndex: items.flatMap(({ danger }, i) => (danger ? [i] : [])) },
    (picked) => items[picked]?.onPress(),
  );
}
