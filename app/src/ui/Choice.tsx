import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { createStyles, theme } from '../theme';
import { Group } from './Group';
import type { Icon } from './icons';
import { Row } from './Row';
import { Sheet } from './Sheet';
import { Text } from './Text';

type Option = { id: string; name: string; icon?: Icon; detail?: string; /** On the right, such as a price. */ right?: string };
type Props = { title: string; options: Option[]; picked: string; onPick: (id: string) => void; /** A small pill with only what's picked, for next to others in a field. VoiceOver still says what it's about. */ chip?: boolean };

/** A row with what's picked, which opens the other options. */
export function Choice({ title, options, picked, onPick, chip = false }: Props) {
  const styles = useStyles();
  const [isOpen, setOpen] = useState(false);
  const now = options.find(({ id }) => id === picked)?.name ?? picked;
  const open = () => setOpen(true);
  return (
    <>
      {chip ? (
        <Pressable role="button" accessibilityLabel={`${title}, ${now}`} onPress={open} style={({ pressed }) => [styles.touch, pressed && styles.pressed]}>
          <View style={styles.chip}><Text kind="medium" numberOfLines={1} style={styles.name}>{now}</Text></View>
        </Pressable>
      ) : <Row title={title} right={now} onPress={open} />}
      {isOpen && (
        <Sheet title={title} hasClose onClose={() => setOpen(false)}>
          <Group>
            {options.map(({ id, name, icon, detail, right }) => (
              <Row key={id} icon={icon} title={name} detail={detail} right={right} picked={id === picked} onPress={() => { setOpen(false); onPick(id); }} />
            ))}
          </Group>
        </Sheet>
      )}
    </>
  );
}

const useStyles = createStyles((c) => ({
  // The touch around it is higher than the pill.
  touch: { minHeight: theme.touch, minWidth: theme.touch, justifyContent: 'center' },
  pressed: { opacity: 0.6 },
  chip: { minHeight: 36, paddingHorizontal: 13, paddingVertical: 6, borderRadius: theme.radius.round, alignItems: 'center', justifyContent: 'center', backgroundColor: c.raised },
  name: { fontSize: 15, lineHeight: 20 },
}));
