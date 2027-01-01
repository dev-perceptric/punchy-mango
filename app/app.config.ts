import type { ExpoConfig } from 'expo/config';

// Expo's own number for this app, for builds and notifications. Set EAS_PROJECT_ID once there is an Expo account, both at Expo
// and on the computer that starts a build.
// Without it the app works, and says that notifications can't be turned on yet.
const projectId = process.env.EAS_PROJECT_ID;

const HOME = 'https://punchymango.com';
const NEAR = /^(localhost|127\.0\.0\.1|10(\.\d+){3}|192\.168(\.\d+){2}|172\.(1[6-9]|2\d|3[01])(\.\d+){2}|[\w-]+\.local)$/;
// Which server the app talks to. Without https the pass could be read on the way, so http is only for trying things out
// with a server on your own computer or network, and never goes into a build.
export function serverAddress(asked: string | undefined, building: boolean) {
  const { protocol, hostname, origin, href } = new URL(asked || HOME);
  if (href !== `${origin}/`) throw new Error('PUNCHY_SERVER has to be just an address, such as https://punchymango.com');
  if (protocol !== 'https:' && (protocol !== 'http:' || building || !NEAR.test(hostname))) throw new Error('PUNCHY_SERVER has to start with https');
  return origin;
}

// Apple wants a text for whatever the packages have code for, also when the app never asks. These two say that it doesn't.
const READS_PHOTOS = 'You pick photos in the iPhone’s own picker, and we only get the ones you pick. The app doesn’t need to see the rest.';
const CAMERA = 'Punchy Mango doesn’t use your camera. You can say no.';

const config: ExpoConfig = {
  name: 'Punchy Mango',
  slug: 'punchy-mango',
  version: '1.0.0',
  // The web is only there to look at screens while building. The app itself is for iPhone.
  platforms: ['ios', 'web'],
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  scheme: 'punchymango',
  icon: './assets/icon.png',
  ios: {
    bundleIdentifier: 'com.punchymango.app',
    deploymentTarget: '16.4',
    supportsTablet: false,
    config: { usesNonExemptEncryption: false },
  },
  web: { output: 'single' },
  plugins: [
    'expo-router',
    'expo-notifications',
    // Picking a picture goes through the iPhone's own picker, which needs no permission. The app only ever asks to add to Photos.
    ['expo-image-picker', { photosPermission: READS_PHOTOS, cameraPermission: CAMERA, microphonePermission: false }],
    ['expo-media-library', { photosPermission: READS_PHOTOS, savePhotosPermission: 'So the pictures and videos you save here can go into your Photos.' }],
    ['expo-video', { supportsBackgroundPlayback: false, supportsPictureInPicture: false }],
    ['expo-splash-screen', { backgroundColor: '#ffffff', image: './assets/launch.png', imageWidth: 180, dark: { backgroundColor: '#000000', image: './assets/launch-dark.png' } }],
  ],
  extra: {
    // The build service sets EAS_BUILD.
    server: serverAddress(process.env.PUNCHY_SERVER, Boolean(process.env.EAS_BUILD)),
    // The app's number in the App Store, once it's there. “Please update” opens its page.
    appStoreId: process.env.APP_STORE_ID,
    ...(projectId ? { eas: { projectId } } : {}),
  },
};

export default config;
