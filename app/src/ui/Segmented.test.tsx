import { render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { Segmented } from './Segmented';

test('each choice is high enough for a thumb', async () => {
  await render(<Segmented label="Period" options={[{ id: 'a', name: 'Monthly' }, { id: 'b', name: 'Yearly' }]} picked="a" onPick={() => {}} />);
  for (const one of screen.getAllByRole('radio')) expect(StyleSheet.flatten(one.props.style).minHeight).toBeGreaterThanOrEqual(44);
});
