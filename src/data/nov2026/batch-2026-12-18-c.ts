import type { BlogPostRecord } from '../../lib/post-video';
import { bondLadderCanadaPost } from './p-bond-ladder-canada';
import { paidSickDaysCanadaPost } from './p-paid-sick-days-canada';

/** Part c of the 2026-12-18 batch. Bond ladder, then paid sick days. */
export const batch20261218CPosts: BlogPostRecord[] = [
  bondLadderCanadaPost,
  paidSickDaysCanadaPost,
];
