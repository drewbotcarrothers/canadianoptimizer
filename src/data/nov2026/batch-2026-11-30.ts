import type { BlogPostRecord } from '../../lib/post-video';
import { batch20261130APosts } from './batch-2026-11-30-a';
import { batch20261130BPosts } from './batch-2026-11-30-b';
import { batch20261130CPosts } from './batch-2026-11-30-c';
import { batch20261130DPosts } from './batch-2026-11-30-d';

/** Batch for Monday, November 30, 2026. */
export const batch20261130Posts: BlogPostRecord[] = [
  ...batch20261130APosts,
  ...batch20261130BPosts,
  ...batch20261130CPosts,
  ...batch20261130DPosts,
];
