import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261205APosts } from './batch-2026-12-05-a';
import { batch20261205BPosts } from './batch-2026-12-05-b';
import { batch20261205CPosts } from './batch-2026-12-05-c';
import { batch20261205DPosts } from './batch-2026-12-05-d';
import { batch20261205EPosts } from './batch-2026-12-05-e';

/** Batch for Saturday, December 5, 2026. */
export const batch20261205Posts: BlogPostRecord[] = [
  ...batch20261205APosts,
  ...batch20261205BPosts,
  ...batch20261205CPosts,
  ...batch20261205DPosts,
  ...batch20261205EPosts,
];
