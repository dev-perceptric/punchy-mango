import { render, screen } from '@testing-library/react-native';

import { theme } from '../theme';
import { Text } from './Text';

test.each(Object.entries(theme.type))('%s grows like its iPhone text style', async (kind, { ramp }) => {
  await render(<Text kind={kind as keyof typeof theme.type}>Hello</Text>);
  expect(ramp).toBeTruthy();
  expect(screen.getByText('Hello').props.dynamicTypeRamp).toBe(ramp);
});
