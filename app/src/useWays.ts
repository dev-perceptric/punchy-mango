import { useCanBuy } from './about';
import { useOpen } from './useOpen';

/** The way to the plans, for a line that says the plan has no more, or undefined while nothing can be bought in the app. */
export function useToPlans() {
  const open = useOpen();
  return useCanBuy() ? { title: 'See plans', onPress: () => open('/plans') } : undefined;
}
/** The same for credit. */
export function useToCredit(title: string) {
  const open = useOpen();
  return useCanBuy() ? { title, onPress: () => open('/credit') } : undefined;
}
