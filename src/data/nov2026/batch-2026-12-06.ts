import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261206APosts } from './batch-2026-12-06-a';
import { batch20261206BPosts } from './batch-2026-12-06-b';
import { batch20261206CPosts } from './batch-2026-12-06-c';
import { batch20261206DPosts } from './batch-2026-12-06-d';
import { batch20261206EPosts } from './batch-2026-12-06-e';

/** Batch for Sunday, December 6, 2026. */
export const batch20261206Posts: BlogPostRecord[] = [
  ...batch20261206APosts,
  ...batch20261206BPosts,
  ...batch20261206CPosts,
  ...batch20261206DPosts,
  ...batch20261206EPosts,
];
