import type { BlogPostRecord } from '../../lib/post-video';
import { esppCanadaTaxPost } from './p-espp-canada-tax';
import { onlineSellerTaxesCanadaPost } from './p-online-seller-taxes-canada';

/** Part b of the 2026-12-14 batch. Taxes: ESPP discount, then online-seller income. */
export const batch20261214BPosts: BlogPostRecord[] = [esppCanadaTaxPost, onlineSellerTaxesCanadaPost];
