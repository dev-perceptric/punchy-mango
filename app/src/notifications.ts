import { requireOptionalNativeModule } from 'expo';
import * as Notifications from 'expo-notifications';

// Everything the app asks the iPhone about notifications. What to do with the answers is in push.ts.
/** `ask` is before the iPhone ever asked. After a no, only its Settings can change it. */
export type Permission = 'yes' | 'no' | 'ask';
/** The phone's address at Apple. */
export type Native = Notifications.DevicePushToken;

const permissionIn = ({ granted, canAskAgain }: { granted: boolean; canAskAgain: boolean }): Permission => (granted ? 'yes' : canAskAgain ? 'ask' : 'no');
export const readPermission = async () => permissionIn(await Notifications.getPermissionsAsync());
export const askPermission = async () => permissionIn(await Notifications.requestPermissionsAsync({ ios: { allowAlert: true, allowSound: true, allowBadge: false } }));

// Without a signal Apple answers much later, maybe after someone signed out. So stopping never waits for an answer, and an
// answer that comes while nobody wants one stops it again. That's also for what the package asks by itself when the app starts.
let isStopped = false;
let stopping: Promise<unknown> = Promise.resolve();
function stop() {
  const now = [Notifications.setAutoServerRegistrationEnabledAsync(false), Notifications.unregisterForNotificationsAsync()];
  stopping = Promise.allSettled([stopping, ...now]);
}
Notifications.addPushTokenListener(() => { if (isStopped) stop(); });

/** The phone's address at Apple. From here on notifications arrive. */
export async function register(): Promise<Native> {
  const wasStopped = isStopped;
  isStopped = false;
  await stopping;
  if (isStopped) throw new Error('Stopped meanwhile');
  // The package has everyone wait for the same answer, and the last person's may never come. So the iPhone itself is asked again.
  // That isn't a documented part of the package, so when it fails the package is asked after all.
  if (wasStopped) {
    try {
      const data = await requireOptionalNativeModule<{ getDevicePushTokenAsync: () => Promise<string> }>('ExpoPushTokenManager')?.getDevicePushTokenAsync();
      if (data) return { type: 'ios', data };
    } catch {}
    if (isStopped) throw new Error('Stopped meanwhile');
  }
  return Notifications.getDevicePushTokenAsync();
}
/**
 * No notification arrives on this phone any more, whatever the server still sends, until the next `register`.
 * The package would register the phone again at the next start, so that's switched off too.
 */
export function unregister() {
  isStopped = true;
  stop();
}
/** The phone's address at Expo, which our server sends to. */
export const readAddress = async (projectId: string, native: Native) => (await Notifications.getExpoPushTokenAsync({ projectId, devicePushToken: native })).data;
/** Also called with the address that `register` just answered. */
export const onNewAddress = (listener: (native: Native) => void) => Notifications.addPushTokenListener(listener);

/** Decides whether one that comes in while the app is open shows. Without this none do. */
export const showWhen = (isWanted: () => boolean) => Notifications.setNotificationHandler({
  handleNotification: async () => {
    const shows = isWanted();
    return { shouldShowBanner: shows, shouldShowList: shows, shouldPlaySound: shows, shouldSetBadge: false };
  },
});
/** Takes away the ones that still show on the phone. */
export const clearShown = () => Notifications.dismissAllNotificationsAsync();

/** Calls the listener once for each tap on a notification, also for the one that opened the app. */
export function onTap(listener: (notification: Notifications.Notification) => void) {
  let last = '';
  const hear = (tap: Notifications.NotificationResponse | null) => {
    if (tap?.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
    const { request, date } = tap.notification;
    // The first one can come both ways.
    const name = `${request.identifier} ${date}`;
    if (name === last) return;
    last = name;
    Notifications.clearLastNotificationResponse();
    listener(tap.notification);
  };
  const taps = Notifications.addNotificationResponseReceivedListener(hear);
  hear(Notifications.getLastNotificationResponse());
  return taps;
}
