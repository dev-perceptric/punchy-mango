import { render, screen, within } from '@testing-library/react-native';
import { RefreshControl, Text, useWindowDimensions } from 'react-native';

import { Screen } from './Screen';

jest.mock('react-native/Libraries/Utilities/useWindowDimensions');
const textSize = (fontScale: number) => jest.mocked(useWindowDimensions).mockReturnValue({ width: 375, height: 667, scale: 2, fontScale });
beforeEach(() => textSize(1));

test('a screen has its title as a heading, and what’s in it', async () => {
  await render(<Screen title="Today"><Text>Hello</Text></Screen>);
  expect(screen.getByRole('heading', { name: 'Today' })).toBeOnTheScreen();
  expect(screen.getByText('Hello')).toBeOnTheScreen();
});

test('only a screen that can refresh can be pulled down', async () => {
  const onRefresh = jest.fn();
  const { rerender } = await render(<Screen title="Today" refreshing={false} onRefresh={onRefresh}>{null}</Screen>);
  const pull = screen.getByTestId('screen').props.refreshControl;
  expect(pull.type).toBe(RefreshControl);
  pull.props.onRefresh();
  expect(onRefresh).toHaveBeenCalledTimes(1);
  await rerender(<Screen title="Today">{null}</Screen>);
  expect(screen.getByTestId('screen').props.refreshControl).toBeUndefined();
});

test('what’s at the bottom stays there, and scrolls along at the largest text sizes', async () => {
  const page = <Screen title="Connect" footer={<Text>Later</Text>}>{null}</Screen>;
  const { rerender } = await render(page);
  expect(within(screen.getByTestId('screen')).queryByText('Later')).toBeNull();
  expect(screen.getByText('Later')).toBeOnTheScreen();
  textSize(3.1);
  await rerender(<Screen title="Connect" footer={<Text>Later</Text>}>{null}</Screen>);
  expect(within(screen.getByTestId('screen')).getByText('Later')).toBeOnTheScreen();
});

test('one long word in a title grows less, so it doesn’t break in the middle', async () => {
  const { rerender } = await render(<Screen title="Notifications">{null}</Screen>);
  expect(screen.getByRole('heading').props.maxFontSizeMultiplier).toBe(1.5);
  await rerender(<Screen title="Ad accounts in use">{null}</Screen>);
  expect(screen.getByRole('heading').props.maxFontSizeMultiplier).toBeUndefined();
});
