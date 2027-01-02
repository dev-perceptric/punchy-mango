import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react-native';

import { LOGOS } from './logos';
import { PlatformLogo } from './PlatformLogo';

const root = join(__dirname, '../../..');
// The server's files are plain Node modules, so Node reads them instead of Jest.
const script = "import('./server/ads.mjs').then((ads) => console.log(JSON.stringify(ads.PLATFORMS)))";
const PLATFORMS: { id: string; name: string }[] = JSON.parse(
  execFileSync(process.execPath, ['--no-warnings', '-e', script], { cwd: root, encoding: 'utf8' }),
);

test('every ad platform has a logo', async () => {
  expect(PLATFORMS).toHaveLength(10);
  for (const { id, name } of PLATFORMS) {
    for (const asked of [id, name]) {
      const { unmount } = await render(<PlatformLogo name={asked} size={30} />);
      expect(screen.getByTestId(`logo-${id}`, { includeHiddenElements: true })).toBeOnTheScreen();
      await unmount();
    }
  }
});

test('the logos are the website’s own', () => {
  const page = readFileSync(join(root, 'ads.html'), 'utf8');
  for (const { id } of PLATFORMS) {
    const [, viewBox, drawing] = page.match(new RegExp(`<symbol id="i-${id}" viewBox="([^"]+)">(.*?)</symbol>`, 's'))!;
    expect(LOGOS[id].xml).toBe(`<svg viewBox="${viewBox}">${drawing}</svg>`);
  }
});

test('a platform the app doesn’t know yet shows no logo', async () => {
  await render(<PlatformLogo name="Newads" size={30} />);
  expect(screen.toJSON()).toBeNull();
});
