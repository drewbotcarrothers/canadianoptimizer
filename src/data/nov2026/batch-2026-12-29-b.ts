import type { BlogPostRecord } from '../../lib/post-video';
import { eiBiweeklyReportsCanadaPost } from './p-ei-biweekly-reports-canada';
import { eiWhileTakingTrainingCanadaPost } from './p-ei-while-taking-training-canada';
import { eiOutsideCanadaTravelPost } from './p-ei-outside-canada-travel';
import { combiningEiBenefitsCanadaPost } from './p-combining-ei-benefits-canada';
import { eiForApprenticesCanadaPost } from './p-ei-for-apprentices-canada';

/** Part b of the 2026-12-29 batch. Government Benefits › Employment Insurance. */
export const batch20261229BPosts: BlogPostRecord[] = [
  eiBiweeklyReportsCanadaPost,
  eiWhileTakingTrainingCanadaPost,
  eiOutsideCanadaTravelPost,
  combiningEiBenefitsCanadaPost,
  eiForApprenticesCanadaPost,
];
