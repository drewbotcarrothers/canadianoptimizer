import type { BlogPostRecord } from '../../lib/post-video';
import { exDividendDateCanadaPost } from './p-ex-dividend-date-canada';
import { canadianReitDistributionsIncomeCanadaPost } from './p-canadian-reit-distributions-income-canada';
import { splitShareCorporationsCanadaPost } from './p-split-share-corporations-canada';
import { canadianDividendStocksVsEtfsTaxAndIncomePost } from './p-canadian-dividend-stocks-vs-etfs-tax-and-income';
import { canadianLifeInsurerDividendsPost } from './p-canadian-life-insurer-dividends';

/** Part a of the 2026-12-26 batch. Investing › Dividend Investing. */
export const batch20261226APosts: BlogPostRecord[] = [
  exDividendDateCanadaPost,
  canadianReitDistributionsIncomeCanadaPost,
  splitShareCorporationsCanadaPost,
  canadianDividendStocksVsEtfsTaxAndIncomePost,
  canadianLifeInsurerDividendsPost,
];
