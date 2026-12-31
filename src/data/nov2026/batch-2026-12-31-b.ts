import type { BlogPostRecord } from '../../lib/post-video';
import { ontarioChildBenefitGuidePost } from './p-ontario-child-benefit-guide';
import { quebecFamilyAllowanceGuidePost } from './p-quebec-family-allowance-guide';
import { novaScotiaChildBenefitGuidePost } from './p-nova-scotia-child-benefit-guide';
import { newBrunswickChildTaxBenefitGuidePost } from './p-new-brunswick-child-tax-benefit-guide';
import { newfoundlandLabradorChildBenefitGuidePost } from './p-newfoundland-labrador-child-benefit-guide';

/** Part b of the 2026-12-31 batch. Government Benefits › Family & Child Benefits. */
export const batch20261231BPosts: BlogPostRecord[] = [
  ontarioChildBenefitGuidePost,
  quebecFamilyAllowanceGuidePost,
  novaScotiaChildBenefitGuidePost,
  newBrunswickChildTaxBenefitGuidePost,
  newfoundlandLabradorChildBenefitGuidePost,
];
