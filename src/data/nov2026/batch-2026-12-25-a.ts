import type { BlogPostRecord } from '../../lib/post-video';
import { openVsClosedMortgageCanadaPost } from './p-open-vs-closed-mortgage-canada';
import { collateralChargeMortgageCanadaPost } from './p-collateral-charge-mortgage-canada';
import { variableRateMortgageTriggerRateCanadaPost } from './p-variable-rate-mortgage-trigger-rate-canada';
import { mortgageBlendAndExtendCanadaPost } from './p-mortgage-blend-and-extend-canada';
import { assumableMortgageCanadaPost } from './p-assumable-mortgage-canada';

/** Part a of the 2026-12-25 batch. Real Estate › Mortgages & Renewal. */
export const batch20261225APosts: BlogPostRecord[] = [
  openVsClosedMortgageCanadaPost,
  collateralChargeMortgageCanadaPost,
  variableRateMortgageTriggerRateCanadaPost,
  mortgageBlendAndExtendCanadaPost,
  assumableMortgageCanadaPost,
];
