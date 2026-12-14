import type { BlogPostRecord } from '../../lib/post-video';
import { cottageTaxSuccessionCanadaPost } from './p-cottage-tax-succession-canada';
import { usCitizenLivingInCanadaTaxesPost } from './p-us-citizen-living-in-canada-taxes';

/** Part a of the 2026-12-14 batch. Taxes, life events and estates. */
export const batch20261214APosts: BlogPostRecord[] = [
  usCitizenLivingInCanadaTaxesPost,
  cottageTaxSuccessionCanadaPost,
];
