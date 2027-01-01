import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import config, { serverAddress } from '../app.config';

test('the app talks to the website’s own address unless it’s told otherwise', () => {
  const page = readFileSync(join(__dirname, '../../index.html'), 'utf8');
  const [, home] = page.match(/<link rel="canonical" href="([^"]+)">/)!;
  expect(serverAddress(undefined, false)).toBe(new URL(home).origin);
  expect(serverAddress('https://test.punchymango.com/', false)).toBe('https://test.punchymango.com');
});

test('http is only for a server on your own computer or network, and never in a build', () => {
  for (const near of ['http://localhost:8787', 'http://127.0.0.1:8787', 'http://192.168.1.20:8787', 'http://10.0.0.4:8787', 'http://172.16.0.9:8787', 'http://my-mac.local:8787']) {
    expect(serverAddress(near, false)).toBe(near);
    expect(() => serverAddress(near, true)).toThrow('https');
  }
  for (const far of ['http://punchymango.com', 'http://172.32.0.1', 'http://10.example.com', 'http://localhost.example.com', 'ftp://punchymango.com']) {
    expect(() => serverAddress(far, false)).toThrow('https');
  }
});

test('an address with more in it is turned down', () => {
  for (const odd of ['punchymango.com', 'https://punchymango.com/api', 'https://me:word@punchymango.com', 'https://punchymango.com/?a=1']) {
    expect(() => serverAddress(odd, false)).toThrow();
  }
});

test('each build says which of Expo’s environments its settings come from', () => {
  const { build } = JSON.parse(readFileSync(join(__dirname, '../eas.json'), 'utf8'));
  expect(Object.entries<{ environment: string }>(build).map(([name, { environment }]) => [name, environment])).toEqual([['preview', 'preview'], ['production', 'production']]);
});

test('the app only ever asks to add to Photos, and every text Apple wants is there', () => {
  const options = (name: string) => config.plugins!.find((plugin) => plugin[0] === name)![1];
  const photos = expect.stringContaining('only get the ones you pick');
  // The packages have code for reading photos and for the camera, so Apple wants a text for both, also when nothing asks.
  expect(options('expo-image-picker')).toEqual({ photosPermission: photos, cameraPermission: expect.stringContaining('doesn’t use your camera'), microphonePermission: false });
  // Both packages write the same text, and the last one counts.
  expect(options('expo-media-library')).toEqual({ photosPermission: options('expo-image-picker').photosPermission, savePhotosPermission: expect.stringContaining('save') });
});

test('nothing in the app asks for the camera or to read photos', () => {
  const files = readdirSync(__dirname, { recursive: true, encoding: 'utf8' }).filter((name) => /\.tsx?$/.test(name) && !name.includes('.test.'));
  const all = files.map((name) => readFileSync(join(__dirname, name), 'utf8')).join('\n');
  expect(all).not.toMatch(/launchCamera|CameraPermission|MediaLibraryPermission|presentPermissionsPicker/);
  // `true` is for only adding.
  expect(all.match(/(?:get|request)PermissionsAsync\((?:true|)\)/g)!.filter((one) => one.includes('true'))).toHaveLength(2);
});
