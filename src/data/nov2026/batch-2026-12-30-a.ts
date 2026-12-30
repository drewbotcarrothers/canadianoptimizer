import type { BlogPostRecord } from '../../lib/post-video';
import { rdspWithdrawals10YearRuleCanadaPost } from './p-rdsp-withdrawals-10-year-rule-canada';
import { dtcRetroactiveAdjustmentCanadaPost } from './p-dtc-retroactive-adjustment-canada';
import { cppPostRetirementDisabilityBenefitCanadaPost } from './p-cpp-post-retirement-disability-benefit-canada';
import { odspOntarioDisabilitySupportProgramCanadaPost } from './p-odsp-ontario-disability-support-program-canada';
import { bcDisabilityAssistancePwdGuidePost } from './p-bc-disability-assistance-pwd-guide';

/** Part a of the 2026-12-30 batch. Government Benefits › Disability Benefits. */
export const batch20261230APosts: BlogPostRecord[] = [
  rdspWithdrawals10YearRuleCanadaPost,
  dtcRetroactiveAdjustmentCanadaPost,
  cppPostRetirementDisabilityBenefitCanadaPost,
  odspOntarioDisabilitySupportProgramCanadaPost,
  bcDisabilityAssistancePwdGuidePost,
];
