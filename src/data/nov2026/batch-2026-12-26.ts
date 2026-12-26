import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261226APosts } from './batch-2026-12-26-a';
import { batch20261226BPosts } from './batch-2026-12-26-b';

/** Batch for Saturday, December 26, 2026. */
export const batch20261226Posts: BlogPostRecord[] = [
  ...batch20261226APosts,
  ...batch20261226BPosts,
];
