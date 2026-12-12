import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261212APosts } from './batch-2026-12-12-a';
import { batch20261212BPosts } from './batch-2026-12-12-b';
import { batch20261212CPosts } from './batch-2026-12-12-c';
import { batch20261212DPosts } from './batch-2026-12-12-d';
import { batch20261212EPosts } from './batch-2026-12-12-e';

/** Batch for Saturday, December 12, 2026. */
export const batch20261212Posts: BlogPostRecord[] = [
  ...batch20261212APosts,
  ...batch20261212BPosts,
  ...batch20261212CPosts,
  ...batch20261212DPosts,
  ...batch20261212EPosts,
];
