import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261204APosts } from './batch-2026-12-04-a';
import { batch20261204BPosts } from './batch-2026-12-04-b';
import { batch20261204CPosts } from './batch-2026-12-04-c';
import { batch20261204DPosts } from './batch-2026-12-04-d';
import { batch20261204EPosts } from './batch-2026-12-04-e';

/** Batch for Friday, December 4, 2026. */
export const batch20261204Posts: BlogPostRecord[] = [
  ...batch20261204APosts,
  ...batch20261204BPosts,
  ...batch20261204CPosts,
  ...batch20261204DPosts,
  ...batch20261204EPosts,
];
