import type { BlogPostRecord } from '../../lib/post-video';
import { canadaTrainingCreditCanadaPost } from './p-canada-training-credit-canada';
import { tuitionTaxCreditCanadaPost } from './p-tuition-tax-credit-canada';

/** December 1, 2026 batch, part C. The orchestrator merges this export into the day's batch file. */
export const batch20261201CPosts: BlogPostRecord[] = [
  tuitionTaxCreditCanadaPost,
  canadaTrainingCreditCanadaPost,
];
