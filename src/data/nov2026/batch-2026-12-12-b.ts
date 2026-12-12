import type { BlogPostRecord } from '../../lib/post-video';
import { respAccumulatedIncomePaymentCanadaPost } from './p-resp-accumulated-income-payment-canada';
import { respWithdrawalsEapCanadaPost } from './p-resp-withdrawals-eap-canada';

/** Part b of the 2026-12-12 batch. Registered-account tax: RESP withdrawals and accumulated income payments. */
export const batch20261212BPosts: BlogPostRecord[] = [
  respWithdrawalsEapCanadaPost,
  respAccumulatedIncomePaymentCanadaPost,
];
