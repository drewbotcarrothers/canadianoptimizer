import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261223APosts } from './batch-2026-12-23-a';
import { batch20261223BPosts } from './batch-2026-12-23-b';

/** Batch for Wednesday, December 23, 2026. */
export const batch20261223Posts: BlogPostRecord[] = [
  ...batch20261223APosts,
  ...batch20261223BPosts,
];
