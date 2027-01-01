import { useEffect, useState } from 'react';

import { WAIT_MS } from './code';

/** How long until another code can be asked for. It counts from the clock, so it's still right after the app was in the background. */
export function useSecondsUntil(time: number) {
  const [now, setNow] = useState(Date.now);
  const left = Math.min(WAIT_MS / 1000, Math.max(0, Math.ceil((time - now) / 1000)));
  const waiting = left > 0;
  useEffect(() => {
    if (!waiting) return;
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(tick);
  }, [waiting]);
  return left;
}
