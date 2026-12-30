import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261230APosts } from './batch-2026-12-30-a';
import { batch20261230BPosts } from './batch-2026-12-30-b';

/** Batch for Wednesday, December 30, 2026. */
export const batch20261230Posts: BlogPostRecord[] = [
  ...batch20261230APosts,
  ...batch20261230BPosts,
];
