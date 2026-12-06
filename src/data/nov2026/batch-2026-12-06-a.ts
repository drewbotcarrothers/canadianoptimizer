import type { BlogPostRecord } from '../../lib/post-video';
import { terminationPayNoticeCanadaPost } from './p-termination-pay-notice-canada';
import { vacationPayCanadaPost } from './p-vacation-pay-canada';

/** Part a of the 2026-12-06 batch. */
export const batch20261206APosts: BlogPostRecord[] = [
  vacationPayCanadaPost,
  terminationPayNoticeCanadaPost,
];
