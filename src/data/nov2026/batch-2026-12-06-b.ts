import type { BlogPostRecord } from '../../lib/post-video';
import { realReturnBondsCanadaPost } from './p-real-return-bonds-canada';
import { treasuryBillsCanadaPost } from './p-treasury-bills-canada';

/** Part b of the 2026-12-06 batch. */
export const batch20261206BPosts: BlogPostRecord[] = [
  treasuryBillsCanadaPost,
  realReturnBondsCanadaPost,
];
