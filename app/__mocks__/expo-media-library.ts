type Said = { granted: boolean; canAskAgain: boolean };
/** What the iPhone says about adding to Photos, and what someone answers when it asks. */
export const photos: { now: Said; answer: Said } = { now: { granted: false, canAskAgain: true }, answer: { granted: true, canAskAgain: false } };
export const getPermissionsAsync = jest.fn(async (_?: boolean) => photos.now);
export const requestPermissionsAsync = jest.fn(async (_?: boolean) => (photos.now = photos.answer));
export const Asset = { create: jest.fn(async (_: string) => ({})) };
