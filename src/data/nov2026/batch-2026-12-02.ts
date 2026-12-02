import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261202APosts } from './batch-2026-12-02-a';
import { batch20261202BPosts } from './batch-2026-12-02-b';
import { batch20261202CPosts } from './batch-2026-12-02-c';
import { batch20261202DPosts } from './batch-2026-12-02-d';
import { batch20261202EPosts } from './batch-2026-12-02-e';

/** Batch for Wednesday, December 2, 2026. */
export const batch20261202Posts: BlogPostRecord[] = [
  ...batch20261202APosts,
  ...batch20261202BPosts,
  ...batch20261202CPosts,
  ...batch20261202DPosts,
  ...batch20261202EPosts,
];
