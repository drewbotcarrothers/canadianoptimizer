import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261215APosts } from './batch-2026-12-15-a';
import { batch20261215BPosts } from './batch-2026-12-15-b';
import { batch20261215CPosts } from './batch-2026-12-15-c';
import { batch20261215DPosts } from './batch-2026-12-15-d';
import { batch20261215EPosts } from './batch-2026-12-15-e';

/** Batch for Tuesday, December 15, 2026. */
export const batch20261215Posts: BlogPostRecord[] = [
  ...batch20261215APosts,
  ...batch20261215BPosts,
  ...batch20261215CPosts,
  ...batch20261215DPosts,
  ...batch20261215EPosts,
];
