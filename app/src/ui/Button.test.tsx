import { render, screen, userEvent } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { Button } from './Button';

test('a button can be pressed', async () => {
  const onPress = jest.fn();
  await render(<Button title="Approve" onPress={onPress} />);
  await userEvent.press(screen.getByRole('button', { name: 'Approve' }));
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('a busy button can’t be pressed', async () => {
  const onPress = jest.fn();
  await render(<Button title="Approve" onPress={onPress} busy />);
  const button = screen.getByRole('button', { name: 'Approve' });
  await userEvent.press(button);
  expect(onPress).not.toHaveBeenCalled();
  expect(button).toBeBusy();
  expect(button).toBeDisabled();
});

test('a button that’s switched off can’t be pressed, and isn’t busy', async () => {
  const onPress = jest.fn();
  await render(<Button title="Connect" onPress={onPress} disabled />);
  const button = screen.getByRole('button', { name: 'Connect' });
  await userEvent.press(button);
  expect(onPress).not.toHaveBeenCalled();
  expect(button).toBeDisabled();
  expect(button).not.toBeBusy();
});

test('a button can say more to VoiceOver than it shows', async () => {
  await render(<Button title="Approve" label="Approve: pause the ad Old banner" onPress={() => {}} />);
  expect(screen.getByRole('button', { name: 'Approve: pause the ad Old banner' })).toHaveTextContent('Approve');
});

test.each([[false], [true]])('a button is at least 44 points high and can grow (small: %s)', async (small) => {
  await render(<Button title="Connect" small={small} onPress={() => {}} />);
  const style = StyleSheet.flatten(screen.getByRole('button').props.style);
  expect(style.minHeight).toBeGreaterThanOrEqual(44);
  expect(style.height).toBeUndefined();
});
