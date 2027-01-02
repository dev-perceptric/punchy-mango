import { AppState } from 'react-native';

import { samePerson } from './api';

// What the server said before someone left the app can be old by the time they're back. So each request gets a place in time,
// and whoever needs an answer from after the last return keeps asking until there is one.

let clock = 0;
/** The next moment, later than all before it. */
export const tick = () => ++clock;

let isAway = false;
const onMove = new Set<(at: number) => void>();
let left = 0;
// This runs before a screen hears that the app is back, because it listens from the start.
AppState.addEventListener('change', (state) => {
  const isBack = state === 'active' && isAway;
  if (state !== 'background' && !isBack) return;
  isAway = !isBack;
  left = tick();
  onMove.forEach((listener) => listener(left));
});
/** Called when the app goes to the background and when it's back. */
export const onLeaveOrReturn = (listener: (at: number) => void) => { onMove.add(listener); };

/** Asks, and asks again when the answer, or the failure, is of a request from before the app came back. `asked` is when. */
export async function askFresh<T>(ask: () => Promise<T>): Promise<{ said: T; asked: number }> {
  const isSame = samePerson();
  for (;;) {
    const asked = tick();
    // In the background it can wait: the screens ask when the app is back.
    const isOld = () => asked < left && !isAway && isSame();
    try {
      const said = await ask();
      if (!isOld()) return { said, asked };
    } catch (problem) {
      if (!isOld()) throw problem;
    }
  }
}
