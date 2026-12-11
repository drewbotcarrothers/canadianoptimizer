import type { BlogPostRecord } from '../../lib/post-video';
import { basicPersonalAmountCanadaPost } from './p-basic-personal-amount-canada';
import { quebecAbatementCanadaPost } from './p-quebec-abatement-canada';

/** Part a of the 2026-12-11 batch. */
export const batch20261211APosts: BlogPostRecord[] = [
  basicPersonalAmountCanadaPost,
  quebecAbatementCanadaPost,
];
