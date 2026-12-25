import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261225APosts } from './batch-2026-12-25-a';
import { batch20261225BPosts } from './batch-2026-12-25-b';

/** Batch for Friday, December 25, 2026. */
export const batch20261225Posts: BlogPostRecord[] = [
  ...batch20261225APosts,
  ...batch20261225BPosts,
];
