// Only for looking at screens in a browser, which has none of this. Files ending in .web.ts never go into an iPhone build.
import type { Picked } from './files';

const DOT = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8f4ThPwAHQwL+a0p4WQAAAABJRU5ErkJggg==';
export const pickPictures = async (): Promise<Picked[]> => [{ show: DOT, send: DOT }];
export const saveToPhotos = async () => window.sessionStorage.getItem('web-look-photos') !== 'no';
export const shareFile = async () => {};
export const forgetFiles = async () => {};
export const forgetShown = async () => {};
