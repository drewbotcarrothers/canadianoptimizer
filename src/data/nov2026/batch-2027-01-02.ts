import type { BlogPostRecord } from '../../lib/post-video';
import { batch20270102APosts } from './batch-2027-01-02-a';
import { batch20270102BPosts } from './batch-2027-01-02-b';

/** Batch for Saturday, January 2, 2027. */
export const batch20270102Posts: BlogPostRecord[] = [
  ...batch20270102APosts,
  ...batch20270102BPosts,
];
