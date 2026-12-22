import type { BlogPostRecord } from '../../lib/post-video';
import { foreignCurrencyGainsLossesCanadaPost } from './p-foreign-currency-gains-losses-canada';
import { exchangeRatesForForeignInvestmentsTaxCanadaPost } from './p-exchange-rates-for-foreign-investments-tax-canada';
import { americanDepositaryReceiptsCanadaPost } from './p-american-depositary-receipts-canada';
import { internationalInvestingRisksCanadiansPost } from './p-international-investing-risks-canadians';
import { usdTradedSecuritiesCanadianExchangesPost } from './p-usd-traded-securities-canadian-exchanges';

/** Part b of the 2026-12-22 batch. Investing › US & Global. */
export const batch20261222BPosts: BlogPostRecord[] = [
  foreignCurrencyGainsLossesCanadaPost,
  exchangeRatesForForeignInvestmentsTaxCanadaPost,
  americanDepositaryReceiptsCanadaPost,
  internationalInvestingRisksCanadiansPost,
  usdTradedSecuritiesCanadianExchangesPost,
];
