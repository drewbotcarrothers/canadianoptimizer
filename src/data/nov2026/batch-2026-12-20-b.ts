import type { BlogPostRecord } from '../../lib/post-video';
import { t2202TuitionEnrolmentCertificateCanadaPost } from './p-t2202-tuition-enrolment-certificate-canada';
import { t5007StatementOfBenefitsCanadaPost } from './p-t5007-statement-of-benefits-canada';
import { rrspContributionReceiptExplainedCanadaPost } from './p-rrsp-contribution-receipt-explained-canada';
import { t5013PartnershipIncomeSlipCanadaPost } from './p-t5013-partnership-income-slip-canada';
import { t5018ContractPaymentsSlipCanadaPost } from './p-t5018-contract-payments-slip-canada';

/** Part b of the 2026-12-20 batch. Taxes › Forms, lines and slips. */
export const batch20261220BPosts: BlogPostRecord[] = [
  t2202TuitionEnrolmentCertificateCanadaPost,
  t5007StatementOfBenefitsCanadaPost,
  rrspContributionReceiptExplainedCanadaPost,
  t5013PartnershipIncomeSlipCanadaPost,
  t5018ContractPaymentsSlipCanadaPost,
];
