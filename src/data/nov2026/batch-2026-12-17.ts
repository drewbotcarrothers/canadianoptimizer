import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261217APosts } from './batch-2026-12-17-a';
import { batch20261217BPosts } from './batch-2026-12-17-b';
import { batch20261217CPosts } from './batch-2026-12-17-c';
import { batch20261217DPosts } from './batch-2026-12-17-d';
import { batch20261217EPosts } from './batch-2026-12-17-e';

/** Batch for Thursday, December 17, 2026. */
export const batch20261217Posts: BlogPostRecord[] = [
  ...batch20261217APosts,
  ...batch20261217BPosts,
  ...batch20261217CPosts,
  ...batch20261217DPosts,
  ...batch20261217EPosts,
];
