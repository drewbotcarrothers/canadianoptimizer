import type { BlogPostRecord } from '../../lib/post-video';
import { separationDivorceTaxesCanadaPost } from './p-separation-divorce-taxes-canada';
import { craPaymentArrangementTaxDebtCanadaPost } from './p-cra-payment-arrangement-tax-debt-canada';

/** December 2, 2026 batch, part C. The orchestrator merges this export into the day's batch file. */
export const batch20261202CPosts: BlogPostRecord[] = [
  separationDivorceTaxesCanadaPost,
  craPaymentArrangementTaxDebtCanadaPost,
];
