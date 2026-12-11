import type { BlogPostRecord } from '../../lib/post-video';
import { nationalPharmacareCanadaPost } from './p-national-pharmacare-canada';
import { provincialDrugPlansCanadaPost } from './p-provincial-drug-plans-canada';

/** Part a of the 2026-12-09 batch. */
export const batch20261209APosts: BlogPostRecord[] = [
  provincialDrugPlansCanadaPost,
  nationalPharmacareCanadaPost,
];
