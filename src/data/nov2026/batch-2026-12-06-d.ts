import type { BlogPostRecord } from '../../lib/post-video';
import { foreignTaxCreditCanadaPost } from './p-foreign-tax-credit-canada';
import { usEstateTaxCanadiansPost } from './p-us-estate-tax-canadians';

/** Part d of the 2026-12-06 batch. */
export const batch20261206DPosts: BlogPostRecord[] = [
  usEstateTaxCanadiansPost,
  foreignTaxCreditCanadaPost,
];
