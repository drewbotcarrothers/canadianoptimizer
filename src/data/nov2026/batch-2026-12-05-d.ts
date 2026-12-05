import type { BlogPostRecord } from '../../lib/post-video';
import { departureTaxCanadaPost } from './p-departure-tax-canada';
import { lifetimeCapitalGainsExemptionCanadaPost } from './p-lifetime-capital-gains-exemption-canada';

/** Part d of the 2026-12-05 batch. */
export const batch20261205DPosts: BlogPostRecord[] = [
  departureTaxCanadaPost,
  lifetimeCapitalGainsExemptionCanadaPost,
];
