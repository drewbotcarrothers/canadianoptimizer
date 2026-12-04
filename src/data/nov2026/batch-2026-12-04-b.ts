import type { BlogPostRecord } from '../../lib/post-video';
import { fhsaTransferToRrspCanadaPost } from './p-fhsa-transfer-to-rrsp-canada';
import { inKindContributionsTfsaRrspCanadaPost } from './p-in-kind-contributions-tfsa-rrsp-canada';

/** Part b of the 2026-12-04 batch. */
export const batch20261204BPosts: BlogPostRecord[] = [
  fhsaTransferToRrspCanadaPost,
  inKindContributionsTfsaRrspCanadaPost,
];
