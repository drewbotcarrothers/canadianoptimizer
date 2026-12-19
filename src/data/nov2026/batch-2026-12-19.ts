import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261219APosts } from './batch-2026-12-19-a';
import { batch20261219BPosts } from './batch-2026-12-19-b';

/** Batch for Saturday, December 19, 2026. */
export const batch20261219Posts: BlogPostRecord[] = [
  ...batch20261219APosts,
  ...batch20261219BPosts,
];
