import type { BlogPostRecord } from '../../lib/post-video';
import { cppSurvivorBenefitCanadaPost } from './p-cpp-survivor-benefit-canada';
import { respGrantsCesgClbCanadaPost } from './p-resp-grants-cesg-clb-canada';

/** Nov 30, 2026 batch, part C (drafter C adds its post imports here; merged into batch-2026-11-30.ts before the PR). */
export const batch20261130CPosts: BlogPostRecord[] = [respGrantsCesgClbCanadaPost, cppSurvivorBenefitCanadaPost];
