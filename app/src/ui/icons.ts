import type { SymbolViewProps } from 'expo-symbols';

export type Icon = SymbolViewProps['name'];
/** The iPhone's own icon, and the one that stands in for it in a browser, where screens are looked at while building. */
const icon = (ios: Extract<Icon, string>, web: Extract<Exclude<Icon, string>['web'], string>): Icon => ({ ios, android: web, web });

export const ICONS = {
  back: icon('chevron.left', 'chevron_left'),
  more: icon('chevron.right', 'chevron_right'),
  close: icon('xmark', 'close'),
  add: icon('plus', 'add'),
  check: icon('checkmark', 'check'),
  menu: icon('ellipsis', 'more_horiz'),
  send: icon('arrow.up', 'arrow_upward'),
  chats: icon('list.bullet', 'format_list_bulleted'),
  newChat: icon('square.and.pencil', 'edit_square'),
  copy: icon('square.on.square', 'content_copy'),
  share: icon('square.and.arrow.up', 'ios_share'),
  warning: icon('exclamationmark.triangle', 'warning'),
  picture: icon('photo', 'image'),
  video: icon('video', 'videocam'),
  trend: icon('chart.line.uptrend.xyaxis', 'trending_up'),
  waste: icon('drop', 'water_drop'),
  launch: icon('paperplane', 'rocket_launch'),
  link: icon('link', 'link'),
  plan: icon('sparkle', 'auto_awesome'),
  credit: icon('creditcard', 'credit_card'),
  accounts: icon('rectangle.stack', 'layers'),
  limit: icon('shield', 'shield'),
  clock: icon('clock', 'schedule'),
  bell: icon('bell', 'notifications'),
  apps: icon('square.grid.2x2', 'grid_view'),
  help: icon('questionmark.circle', 'help'),
  privacy: icon('hand.raised', 'back_hand'),
  save: icon('square.and.arrow.down', 'download'),
  talking: icon('person.wave.2', 'record_voice_over'),
  voice: icon('mic', 'mic'),
  music: icon('music.note', 'music_note'),
  sound: icon('waveform', 'graphic_eq'),
  fix: icon('wand.and.stars', 'auto_fix_high'),
  cut: icon('scissors', 'content_cut'),
};
