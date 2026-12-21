import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261221APosts } from './batch-2026-12-21-a';
import { batch20261221BPosts } from './batch-2026-12-21-b';

/** Batch for Monday, December 21, 2026. */
export const batch20261221Posts: BlogPostRecord[] = [
  ...batch20261221APosts,
  ...batch20261221BPosts,
];
