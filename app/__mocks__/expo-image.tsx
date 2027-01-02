import { View, type ViewProps } from 'react-native';

type Props = ViewProps & { source?: unknown; onLoad?: unknown; onError?: unknown; contentFit?: string; cachePolicy?: string };
/** Only remembers what it would show. */
export function Image(props: Props) { return <View {...props} />; }
Image.clearMemoryCache = jest.fn(async () => true);
Image.clearDiskCache = jest.fn(async () => true);
