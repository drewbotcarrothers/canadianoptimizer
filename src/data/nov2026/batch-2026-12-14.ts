import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261214APosts } from './batch-2026-12-14-a';
import { batch20261214BPosts } from './batch-2026-12-14-b';
import { batch20261214CPosts } from './batch-2026-12-14-c';
import { batch20261214DPosts } from './batch-2026-12-14-d';
import { batch20261214EPosts } from './batch-2026-12-14-e';

/** Batch for Monday, December 14, 2026. */
export const batch20261214Posts: BlogPostRecord[] = [
  ...batch20261214APosts,
  ...batch20261214BPosts,
  ...batch20261214CPosts,
  ...batch20261214DPosts,
  ...batch20261214EPosts,
];
