import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261201APosts } from './batch-2026-12-01-a';
import { batch20261201BPosts } from './batch-2026-12-01-b';
import { batch20261201CPosts } from './batch-2026-12-01-c';
import { batch20261201DPosts } from './batch-2026-12-01-d';
import { batch20261201EPosts } from './batch-2026-12-01-e';

/** Batch for Tuesday, December 1, 2026. */
export const batch20261201Posts: BlogPostRecord[] = [
  ...batch20261201APosts,
  ...batch20261201BPosts,
  ...batch20261201CPosts,
  ...batch20261201DPosts,
  ...batch20261201EPosts,
];
