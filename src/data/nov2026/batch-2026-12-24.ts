import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261224APosts } from './batch-2026-12-24-a';
import { batch20261224BPosts } from './batch-2026-12-24-b';

/** Batch for Thursday, December 24, 2026. */
export const batch20261224Posts: BlogPostRecord[] = [
  ...batch20261224APosts,
  ...batch20261224BPosts,
];
