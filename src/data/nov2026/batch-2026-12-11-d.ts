import type { BlogPostRecord } from '../../lib/post-video';
import { chequeHoldPeriodsCanadaPost } from './p-cheque-hold-periods-canada';
import { lowCostBankAccountCanadaPost } from './p-low-cost-bank-account-canada';

/** Part d of the 2026-12-11 batch. */
export const batch20261211DPosts: BlogPostRecord[] = [
  lowCostBankAccountCanadaPost,
  chequeHoldPeriodsCanadaPost,
];
