import type { BlogPostRecord } from '../../lib/post-video';
import { provincialHealthCoverageWaitingPeriodCanadaPost } from './p-provincial-health-coverage-waiting-period-canada';
import { snowbirdHealthCoverageAbsenceRulesCanadaPost } from './p-snowbird-health-coverage-absence-rules-canada';

/** Part b of the 2026-12-09 batch. */
export const batch20261209BPosts: BlogPostRecord[] = [
  provincialHealthCoverageWaitingPeriodCanadaPost,
  snowbirdHealthCoverageAbsenceRulesCanadaPost,
];
