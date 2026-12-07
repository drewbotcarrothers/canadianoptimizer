import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261207APosts } from './batch-2026-12-07-a';
import { batch20261207BPosts } from './batch-2026-12-07-b';
import { batch20261207CPosts } from './batch-2026-12-07-c';
import { batch20261207DPosts } from './batch-2026-12-07-d';
import { batch20261207EPosts } from './batch-2026-12-07-e';

/** Batch for Monday, December 7, 2026. */
export const batch20261207Posts: BlogPostRecord[] = [
  ...batch20261207APosts,
  ...batch20261207BPosts,
  ...batch20261207CPosts,
  ...batch20261207DPosts,
  ...batch20261207EPosts,
];
