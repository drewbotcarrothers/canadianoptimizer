import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261220APosts } from './batch-2026-12-20-a';
import { batch20261220BPosts } from './batch-2026-12-20-b';

/** Batch for Sunday, December 20, 2026. */
export const batch20261220Posts: BlogPostRecord[] = [
  ...batch20261220APosts,
  ...batch20261220BPosts,
];
