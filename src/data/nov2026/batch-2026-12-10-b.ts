import type { BlogPostRecord } from '../../lib/post-video';
import { debtCollectionRulesCanadaPost } from './p-debt-collection-rules-canada';
import { debtManagementPlanCanadaPost } from './p-debt-management-plan-canada';

/** Part b of the 2026-12-10 batch. */
export const batch20261210BPosts: BlogPostRecord[] = [
  debtManagementPlanCanadaPost,
  debtCollectionRulesCanadaPost,
];
