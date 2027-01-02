import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { useColors } from '../theme';
import { LOGOS } from './logos';

// Takes an id (`metaads`) or a name (`Meta`), because the server sends one or the other.
// It's hidden from VoiceOver: the platform's name is always written next to it.
export function PlatformLogo({ name, size }: { name: string; size: number }) {
  const { isDark } = useColors();
  const found = Object.entries(LOGOS).find(([id, logo]) => id === name || logo.name === name);
  if (!found) return null;
  const [id, { xml }] = found;
  return (
    <View testID={`logo-${id}`} aria-hidden>
      {/* TikTok and Apple draw theirs in black, and in white on something dark. */}
      <SvgXml xml={isDark ? xml.replace(/#111/g, 'white') : xml} width={size} height={size} />
    </View>
  );
}
