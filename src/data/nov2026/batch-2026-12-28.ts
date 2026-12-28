import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261228APosts } from './batch-2026-12-28-a';
import { batch20261228BPosts } from './batch-2026-12-28-b';

/** Batch for Sunday, December 28, 2026. */
export const batch20261228Posts: BlogPostRecord[] = [
  ...batch20261228APosts,
  ...batch20261228BPosts,
];
