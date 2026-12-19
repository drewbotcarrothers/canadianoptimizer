import type { BlogPostRecord } from '../../lib/post-video';
import { paidSickDaysCanadaPost } from './p-paid-sick-days-canada';
import { overtimePayRulesCanadaPost } from './p-overtime-pay-rules-canada';
import { finalPaychequeRulesCanadaPost } from './p-final-paycheque-rules-canada';
import { wrongfulDismissalVsTerminationWithoutCauseCanadaPost } from './p-wrongful-dismissal-vs-termination-without-cause-canada';
import { maternityParentalJobProtectedLeaveCanadaPost } from './p-maternity-parental-job-protected-leave-canada';

/** Part a of the 2026-12-19 batch. Earning More › Employment standards. */
export const batch20261219APosts: BlogPostRecord[] = [
  paidSickDaysCanadaPost,
  overtimePayRulesCanadaPost,
  finalPaychequeRulesCanadaPost,
  wrongfulDismissalVsTerminationWithoutCauseCanadaPost,
  maternityParentalJobProtectedLeaveCanadaPost,
];
