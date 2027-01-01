import { queryOptions } from '@tanstack/react-query';

import { api } from './api';
import { askFresh } from './fresh';
import type { Account } from './types';

export const accountQuery = queryOptions({ queryKey: ['account'], queryFn: async () => (await askFresh(() => api.get<Account>('/api/account'))).said });
/** The credit that's left, from the plan and their own, in cents. Null when the server doesn't say. */
export const creditIn = ({ plan }: Account) => (plan?.own === undefined ? null : plan.own + (plan.monthlyLeft ?? 0));
