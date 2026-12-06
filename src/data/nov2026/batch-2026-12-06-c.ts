import type { BlogPostRecord } from '../../lib/post-video';
import { bankComplaintProcessCanadaPost } from './p-bank-complaint-process-canada';
import { unclaimedBankBalancesCanadaPost } from './p-unclaimed-bank-balances-canada';

/** Part c of the 2026-12-06 batch. Banking: unclaimed balances and bank complaints. */
export const batch20261206CPosts: BlogPostRecord[] = [
  unclaimedBankBalancesCanadaPost,
  bankComplaintProcessCanadaPost,
];
