import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261216APosts } from './batch-2026-12-16-a';
import { batch20261216BPosts } from './batch-2026-12-16-b';
import { batch20261216CPosts } from './batch-2026-12-16-c';
import { batch20261216DPosts } from './batch-2026-12-16-d';
import { batch20261216EPosts } from './batch-2026-12-16-e';

/** Batch for Wednesday, December 16, 2026. */
export const batch20261216Posts: BlogPostRecord[] = [
  ...batch20261216APosts,
  ...batch20261216BPosts,
  ...batch20261216CPosts,
  ...batch20261216DPosts,
  ...batch20261216EPosts,
];
