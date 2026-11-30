import type { BlogPostRecord } from '../../lib/post-video';
import { craNoticeOfObjectionPost } from './p-cra-notice-of-objection';
import { lateFilingPenaltyCanadaPost } from './p-late-filing-penalty-canada';
import { craTaxpayerReliefPenaltiesInterestPost } from './p-cra-taxpayer-relief-penalties-interest';

/** Nov 30, 2026 batch, part A. Taxes › Filing, CRA & Disputes. */
export const batch20261130APosts: BlogPostRecord[] = [
  craNoticeOfObjectionPost,
  lateFilingPenaltyCanadaPost,
  craTaxpayerReliefPenaltiesInterestPost,
];
