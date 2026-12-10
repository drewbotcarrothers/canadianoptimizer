import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261210APosts } from './batch-2026-12-10-a';
import { batch20261210BPosts } from './batch-2026-12-10-b';
import { batch20261210CPosts } from './batch-2026-12-10-c';
import { batch20261210DPosts } from './batch-2026-12-10-d';
import { batch20261210EPosts } from './batch-2026-12-10-e';

/** Batch for Thursday, December 10, 2026. */
export const batch20261210Posts: BlogPostRecord[] = [
  ...batch20261210APosts,
  ...batch20261210BPosts,
  ...batch20261210CPosts,
  ...batch20261210DPosts,
  ...batch20261210EPosts,
];
