import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261231APosts } from './batch-2026-12-31-a';
import { batch20261231BPosts } from './batch-2026-12-31-b';

/** Batch for Thursday, December 31, 2026. */
export const batch20261231Posts: BlogPostRecord[] = [
  ...batch20261231APosts,
  ...batch20261231BPosts,
];
