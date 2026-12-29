import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261229APosts } from './batch-2026-12-29-a';
import { batch20261229BPosts } from './batch-2026-12-29-b';

/** Batch for Tuesday, December 29, 2026. */
export const batch20261229Posts: BlogPostRecord[] = [
  ...batch20261229APosts,
  ...batch20261229BPosts,
];
