import { render, screen, userEvent, within } from '@testing-library/react-native';
import { StyleSheet, useWindowDimensions } from 'react-native';

import { Button } from './Button';
import { PlatformLogo } from './PlatformLogo';
import { Row } from './Row';

jest.mock('react-native/Libraries/Utilities/useWindowDimensions');

const textSize = (fontScale: number) =>
  jest.mocked(useWindowDimensions).mockReturnValue({ width: 375, height: 667, scale: 2, fontScale });
const direction = () => StyleSheet.flatten(screen.getByTestId('row-words').props.style).flexDirection;

beforeEach(() => textSize(1));

test('a row that opens something is one button that says it all', async () => {
  const onPress = jest.fn();
  await render(<Row title="Daily limit" detail="For each ad account" right="$50.00" onPress={onPress} />);
  await userEvent.press(screen.getByRole('button', { name: 'Daily limit, For each ad account, $50.00' }));
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('a check says in words what it means', async () => {
  await render(<Row title="Meta" detail="Hot sauce" done="Connected" onPress={() => {}} />);
  const row = screen.getByRole('button', { name: 'Meta, Hot sauce, Connected' });
  expect(within(row).getByTestId('row-done')).toBeOnTheScreen();
  expect(within(row).getByTestId('row-arrow')).toBeOnTheScreen();
});

test('a row with its own button isn’t a button itself', async () => {
  await render(<Row title="TikTok" detail="Video ads" right={<Button title="Connect" small onPress={() => {}} />} />);
  expect(screen.getAllByRole('button')).toHaveLength(1);
  expect(screen.getByRole('button', { name: 'Connect' })).toBeOnTheScreen();
});

test('the value moves below the name at the largest text sizes', async () => {
  const { rerender } = await render(<Row title="Daily limit" right="$50.00" />);
  expect(direction()).toBe('row');
  textSize(3.1);
  await rerender(<Row title="Daily limit" right="$50.00" />);
  expect(direction()).toBe('column');
});

test('the logo stays next to the name when the row gets tall', async () => {
  const row = <Row left={<PlatformLogo name="Meta" size={28} />} title="Meta" detail="Facebook and Instagram" />;
  const { rerender } = await render(row);
  const side = () => StyleSheet.flatten(screen.getByTestId('row-left', { includeHiddenElements: true }).props.style)?.alignSelf;
  expect(side()).toBeUndefined();
  textSize(3.1);
  await rerender(<Row left={<PlatformLogo name="Meta" size={28} />} title="Meta" detail="Facebook and Instagram" />);
  expect(side()).toBe('flex-start');
});

test('a long value leaves room for the name', async () => {
  await render(<Row title="Email" right="a.very.long.name.for.an.address@a-long-shop-name.example" />);
  const value = screen.getByText(/a\.very/, { includeHiddenElements: true });
  expect(StyleSheet.flatten(value.props.style).maxWidth).toBe('55%');
});

test('a value below its name can use the whole width', async () => {
  textSize(3.1);
  await render(<Row title="Email" right="maya@shop.example" />);
  expect(StyleSheet.flatten(screen.getByText('maya@shop.example', { includeHiddenElements: true }).props.style).maxWidth).toBeUndefined();
});

test('a row that does something right away has no arrow', async () => {
  const { rerender } = await render(<Row title="Help" onPress={() => {}} />);
  expect(screen.queryByTestId('row-arrow', { includeHiddenElements: true })).not.toBeNull();
  await rerender(<Row title="Sign out" onPress={() => {}} arrow={false} />);
  expect(screen.queryByTestId('row-arrow', { includeHiddenElements: true })).toBeNull();
});

test('a row that can be pressed can’t hold a button, which VoiceOver couldn’t reach', () => {
  // @ts-expect-error The typecheck fails here if this is ever allowed.
  const row = <Row title="TikTok" onPress={() => {}} right={<Button title="Connect" small onPress={() => {}} />} />;
  expect(row).toBeTruthy();
});
