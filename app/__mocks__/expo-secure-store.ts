// The phone's secure storage, kept in memory. `kept` is for tests to look in.
export const kept = new Map<string, { value: string; options: unknown }>();
export const WHEN_UNLOCKED_THIS_DEVICE_ONLY = 'when-unlocked-this-device-only';
export const getItemAsync = jest.fn(async (key: string) => kept.get(key)?.value ?? null);
export const setItemAsync = jest.fn(async (key: string, value: string, options?: unknown) => { kept.set(key, { value, options }); });
export const deleteItemAsync = jest.fn(async (key: string) => { kept.delete(key); });
