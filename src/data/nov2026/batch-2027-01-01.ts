import type { BlogPostRecord } from '../../lib/post-video';
import { batch20270101APosts } from './batch-2027-01-01-a';
import { batch20270101BPosts } from './batch-2027-01-01-b';

/** Batch for Friday, January 1, 2027. */
export const batch20270101Posts: BlogPostRecord[] = [
  ...batch20270101APosts,
  ...batch20270101BPosts,
];
