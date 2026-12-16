import type { BlogPostRecord } from '../../lib/post-video';
import { minimumWageByProvinceCanadaPost } from './p-minimum-wage-by-province-canada';
import { paidSickDaysCanadaPost } from './p-paid-sick-days-canada';

/** Part b of the 2026-12-16 batch. Earning More › Employment standards. */
export const batch20261216BPosts: BlogPostRecord[] = [
  minimumWageByProvinceCanadaPost,
  paidSickDaysCanadaPost,
];
