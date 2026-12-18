import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261218APosts } from './batch-2026-12-18-a';
import { batch20261218BPosts } from './batch-2026-12-18-b';
import { batch20261218CPosts } from './batch-2026-12-18-c';
import { batch20261218DPosts } from './batch-2026-12-18-d';
import { batch20261218EPosts } from './batch-2026-12-18-e';

/** Batch for Friday, December 18, 2026. */
export const batch20261218Posts: BlogPostRecord[] = [
  ...batch20261218APosts,
  ...batch20261218BPosts,
  ...batch20261218CPosts,
  ...batch20261218DPosts,
  ...batch20261218EPosts,
];
