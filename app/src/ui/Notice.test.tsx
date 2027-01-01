import { render, screen, userEvent } from '@testing-library/react-native';

import { Notice } from './Notice';

test('a notice shows its words and its button', async () => {
  const onPress = jest.fn();
  await render(<Notice text="Connect your ads to see how they’re doing." action={{ title: 'Connect', onPress }} />);
  expect(screen.getByText('Connect your ads to see how they’re doing.')).toBeOnTheScreen();
  await userEvent.press(screen.getByRole('button', { name: 'Connect' }));
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('bad news is an alert, and other news isn’t', async () => {
  const { rerender } = await render(<Notice text="The sign-in ran out. Connect it again." bad />);
  expect(screen.getByRole('alert')).toHaveTextContent('The sign-in ran out. Connect it again.');
  await rerender(<Notice text="Everything is fine." />);
  expect(screen.queryByRole('alert')).toBeNull();
});
