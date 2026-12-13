import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261213APosts } from './batch-2026-12-13-a';
import { batch20261213BPosts } from './batch-2026-12-13-b';
import { batch20261213CPosts } from './batch-2026-12-13-c';
import { batch20261213DPosts } from './batch-2026-12-13-d';
import { batch20261213EPosts } from './batch-2026-12-13-e';

/** Batch for Sunday, December 13, 2026. */
export const batch20261213Posts: BlogPostRecord[] = [
  ...batch20261213APosts,
  ...batch20261213BPosts,
  ...batch20261213CPosts,
  ...batch20261213DPosts,
  ...batch20261213EPosts,
];
