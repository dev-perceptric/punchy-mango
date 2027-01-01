import { Directory, File, Paths } from 'expo-file-system';
import { Image } from 'expo-image';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { Asset, getPermissionsAsync, requestPermissionsAsync } from 'expo-media-library';
import { Share } from 'react-native';

import { fileSource, samePerson } from './api';

// What people make is private, so a file is only on the phone for as long as it's needed. Shown pictures are kept a little
// longer by expo-image, and `forgetFiles` takes away all of it.

const PICKED = ['ImagePicker', 'ImageManipulator'];
const folder = (name: string) => new Directory(Paths.cache, name);
const OURS = 'made';
// The website makes pictures this big at most, too.
const MOST = 2048;

/** A picture from the phone, small enough to send. It's only in memory, so there's no copy to clean up later. */
export type Picked = { show: string; send: string };

/** Opens the iPhone's own picker, which only gives the app what someone picks. */
export async function pickPictures(most: number): Promise<Picked[]> {
  const { assets } = await launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: most > 1, selectionLimit: most });
  const isSame = samePerson();
  const picked: Picked[] = [];
  try {
    for (const { uri, mimeType } of assets ?? []) {
      const small = await ImageManipulator.manipulate(uri, { maxWidth: MOST, maxHeight: MOST }).renderAsync();
      const save = async (isPng: boolean) => {
        const { base64 } = await small.saveAsync({ base64: true, compress: 0.92, format: isPng ? SaveFormat.PNG : SaveFormat.JPEG });
        return `data:image/${isPng ? 'png' : 'jpeg'};base64,${base64}`;
      };
      // Only a PNG can be see-through. A photo as one is too big to send.
      let one = await save(mimeType === 'image/png');
      if (one.length > 9e6 && mimeType === 'image/png') one = await save(false);
      picked.push({ show: one, send: one });
    }
  } finally {
    PICKED.forEach((name) => remove(folder(name)));
  }
  return isSame() ? picked : [];
}

const remove = (place: Directory | File) => { if (place.exists) place.delete(); };

/** Gets a file from the server for `work`, and takes it off the phone again. */
async function withFile(file: string, work: (uri: string) => Promise<unknown>) {
  const source = fileSource(file);
  if (!source) throw new Error('Not a file of ours');
  const isSame = samePerson();
  folder(OURS).create({ idempotent: true, intermediates: true });
  const copy = new File(folder(OURS), `punchy-mango-${file.split('/').pop()!.slice(-12)}`);
  try {
    await File.downloadFileAsync(source.uri, copy, { headers: source.headers, idempotent: true });
    if (isSame()) await work(copy.uri);
  } finally {
    remove(copy);
  }
}

/** False when someone doesn't let the app add to their Photos. It's asked here, and never before. */
export async function saveToPhotos(file: string) {
  const isSame = samePerson();
  // Only adding, not seeing what's there.
  let { granted, canAskAgain } = await getPermissionsAsync(true);
  if (!granted && canAskAgain) ({ granted } = await requestPermissionsAsync(true));
  if (granted && isSame()) await withFile(file, (uri) => Asset.create(uri));
  return granted;
}

export const shareFile = (file: string) => withFile(file, (url) => Share.share({ url }));

/** Takes every picture, video and sound off the phone. Throws when that doesn't work. */
export async function forgetFiles() {
  [OURS, ...PICKED].forEach((name) => remove(folder(name)));
  await forgetShown();
}
/** The pictures that were on the screen. There's no way to take out just one. */
export const forgetShown = () => Promise.all([Image.clearMemoryCache(), Image.clearDiskCache()]);
