import { useEffect, useState } from 'react';
import { AccessibilityInfo, Clipboard, Share, View } from 'react-native';

import { createStyles } from '../theme';
import { IconButton } from './IconButton';
import { ICONS } from './icons';
import { openMenu } from './menu';
import { useReport } from './Report';

// How long the check shows after copying.
const COPIED_MS = 2000;

/** Small icons under a finished answer. `words` is empty for one with only cards, which has nothing to copy. */
export function AnswerActions({ id, words }: { id: string; words: string }) {
  const styles = useStyles();
  const { report, help } = useReport('answer', id);
  const [isCopied, setCopied] = useState(false);
  useEffect(() => {
    if (!isCopied) return;
    const over = setTimeout(() => setCopied(false), COPIED_MS);
    return () => clearTimeout(over);
  }, [isCopied]);
  const copy = () => {
    Clipboard.setString(words);
    setCopied(true);
    AccessibilityInfo.announceForAccessibility('Copied');
  };
  return (
    <>
      <View style={styles.all}>
        {words ? (
          <>
            <IconButton plain icon={isCopied ? ICONS.check : ICONS.copy} color={isCopied ? 'ok' : 'mute'} label="Copy this answer" size={18} onPress={copy} />
            {/* Closing the iPhone's own sheet is fine. */}
            <IconButton plain icon={ICONS.share} color="mute" label="Share this answer" size={18} onPress={() => { Share.share({ message: words }).catch(() => {}); }} />
          </>
        ) : null}
        <IconButton plain icon={ICONS.menu} color="mute" label="More" size={18} onPress={() => openMenu([{ title: 'Report this answer', onPress: report }])} />
      </View>
      {help}
    </>
  );
}

// The icons line up with the words, and the touch around them may be wider.
const useStyles = createStyles(() => ({ all: { flexDirection: 'row', marginLeft: -13, marginTop: -8 } }));
