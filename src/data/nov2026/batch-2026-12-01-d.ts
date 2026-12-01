import type { BlogPostRecord } from '../../lib/post-video';
import { eiCaregivingBenefitsCanadaPost } from './p-ei-caregiving-benefits-canada';
import { eiSicknessBenefitsCanadaPost } from './p-ei-sickness-benefits-canada';

/** December 1, 2026 batch, part D. Employment Insurance: sickness benefits, and caregiving benefits. */
export const batch20261201DPosts: BlogPostRecord[] = [
  eiSicknessBenefitsCanadaPost,
  eiCaregivingBenefitsCanadaPost,
];
