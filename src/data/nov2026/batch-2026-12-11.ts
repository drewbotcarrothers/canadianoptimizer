import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261211APosts } from './batch-2026-12-11-a';
import { batch20261211BPosts } from './batch-2026-12-11-b';
import { batch20261211CPosts } from './batch-2026-12-11-c';
import { batch20261211DPosts } from './batch-2026-12-11-d';
import { batch20261211EPosts } from './batch-2026-12-11-e';

/** Batch for Friday, December 11, 2026. */
export const batch20261211Posts: BlogPostRecord[] = [
  ...batch20261211APosts,
  ...batch20261211BPosts,
  ...batch20261211CPosts,
  ...batch20261211DPosts,
  ...batch20261211EPosts,
];
