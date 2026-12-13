import type { BlogPostRecord } from '../../lib/post-video';
import { cryptoEtfsTfsaCanadaPost } from './p-crypto-etfs-tfsa-canada';
import { transferTfsaRrspBetweenBrokeragesPost } from './p-transfer-tfsa-rrsp-between-brokerages';

/** Part e of the 2026-12-13 batch. Registered accounts: transfers and crypto ETFs. */
export const batch20261213EPosts: BlogPostRecord[] = [
  transferTfsaRrspBetweenBrokeragesPost,
  cryptoEtfsTfsaCanadaPost,
];
