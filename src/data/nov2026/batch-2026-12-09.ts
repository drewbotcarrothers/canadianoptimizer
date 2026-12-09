import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261209APosts } from './batch-2026-12-09-a';
import { batch20261209BPosts } from './batch-2026-12-09-b';
import { batch20261209CPosts } from './batch-2026-12-09-c';
import { batch20261209DPosts } from './batch-2026-12-09-d';
import { batch20261209EPosts } from './batch-2026-12-09-e';

/** Batch for Wednesday, December 9, 2026. */
export const batch20261209Posts: BlogPostRecord[] = [
  ...batch20261209APosts,
  ...batch20261209BPosts,
  ...batch20261209CPosts,
  ...batch20261209DPosts,
  ...batch20261209EPosts,
];
