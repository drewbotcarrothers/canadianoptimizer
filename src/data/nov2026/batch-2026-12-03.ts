import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261203APosts } from './batch-2026-12-03-a';
import { batch20261203BPosts } from './batch-2026-12-03-b';
import { batch20261203CPosts } from './batch-2026-12-03-c';
import { batch20261203DPosts } from './batch-2026-12-03-d';
import { batch20261203EPosts } from './batch-2026-12-03-e';

/** Batch for Thursday, December 3, 2026. */
export const batch20261203Posts: BlogPostRecord[] = [
  ...batch20261203APosts,
  ...batch20261203BPosts,
  ...batch20261203CPosts,
  ...batch20261203DPosts,
  ...batch20261203EPosts,
];
