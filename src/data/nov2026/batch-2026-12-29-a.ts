import type { BlogPostRecord } from '../../lib/post-video';
import { visionCareCoverageCanadaPost } from './p-vision-care-coverage-canada';
import { hearingAidCoverageCanadaPost } from './p-hearing-aid-coverage-canada';
import { ambulanceFeesCanadaPost } from './p-ambulance-fees-canada';
import { physiotherapyMassageCoverageCanadaPost } from './p-physiotherapy-massage-coverage-canada';
import { healthSpendingAccountCanadaPost } from './p-health-spending-account-canada';

/** Part a of the 2026-12-29 batch. Insurance › Health & Dental Insurance. */
export const batch20261229APosts: BlogPostRecord[] = [
  visionCareCoverageCanadaPost,
  hearingAidCoverageCanadaPost,
  ambulanceFeesCanadaPost,
  physiotherapyMassageCoverageCanadaPost,
  healthSpendingAccountCanadaPost,
];
