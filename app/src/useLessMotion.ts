import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/** Whether Reduce Motion is on. An iPhone only minds it for its own animations, such as a sheet's. The ones of `react-native-screens` have to ask. */
export function useLessMotion() {
  const [isOn, setOn] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setOn, () => {});
    const change = AccessibilityInfo.addEventListener('reduceMotionChanged', setOn);
    return () => change.remove();
  }, []);
  return isOn;
}
