export const SaveFormat = { JPEG: 'jpeg', PNG: 'png', WEBP: 'webp' };
export const saveAsync = jest.fn(async ({ format }: { format: string }) => ({ uri: `file:///cache/ImageManipulator/one.${format}`, width: 1, height: 1, base64: 'AAAA' }));
export const ImageManipulator = { manipulate: jest.fn((_: string, __?: object) => ({ renderAsync: async () => ({ saveAsync }) })) };
