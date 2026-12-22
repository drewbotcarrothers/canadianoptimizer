import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261222APosts } from './batch-2026-12-22-a';
import { batch20261222BPosts } from './batch-2026-12-22-b';

/** Batch for Tuesday, December 22, 2026. */
export const batch20261222Posts: BlogPostRecord[] = [
  ...batch20261222APosts,
  ...batch20261222BPosts,
];
