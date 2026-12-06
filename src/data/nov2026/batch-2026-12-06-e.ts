import type { BlogPostRecord } from '../../lib/post-video';
import { lifWithdrawalLimitsCanadaPost } from './p-lif-withdrawal-limits-canada';
import { pensionAdjustmentCanadaPost } from './p-pension-adjustment-canada';

/** Part e of the 2026-12-06 batch. LIF withdrawal limits and the pension adjustment. */
export const batch20261206EPosts: BlogPostRecord[] = [
  lifWithdrawalLimitsCanadaPost,
  pensionAdjustmentCanadaPost,
];
