type Listener = (state: { isConnected?: boolean }) => void;
const listeners = new Set<Listener>();
export const addNetworkStateListener = (listener: Listener) => {
  listeners.add(listener);
  return { remove: () => { listeners.delete(listener); } };
};
/** For tests: the phone finds or loses its signal. */
export const signal = (isConnected: boolean) => listeners.forEach((listener) => listener({ isConnected }));
