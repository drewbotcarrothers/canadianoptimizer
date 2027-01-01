import type { BlogPostRecord } from '../../lib/post-video';
import { creditCardCashAdvancesCanadaPost } from './p-credit-card-cash-advances-canada';
import { missedCreditCardPaymentCanadaPost } from './p-missed-credit-card-payment-canada';
import { creditCardBalanceInsuranceCanadaPost } from './p-credit-card-balance-insurance-canada';
import { creditCardLimitIncreaseDecreaseCanadaPost } from './p-credit-card-limit-increase-decrease-canada';
import { lowInterestVsRewardsCreditCardsCanadaPost } from './p-low-interest-vs-rewards-credit-cards-canada';

/** Part b of the 2027-01-01 batch. Credit Cards › Balance Transfer & Low-Interest Cards. */
export const batch20270101BPosts: BlogPostRecord[] = [
  creditCardCashAdvancesCanadaPost,
  missedCreditCardPaymentCanadaPost,
  creditCardBalanceInsuranceCanadaPost,
  creditCardLimitIncreaseDecreaseCanadaPost,
  lowInterestVsRewardsCreditCardsCanadaPost,
];
