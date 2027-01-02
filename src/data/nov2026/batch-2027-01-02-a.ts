import type { BlogPostRecord } from '../../lib/post-video';
import { jointBankAccountsCanadaPost } from './p-joint-bank-accounts-canada';
import { switchingBanksCanadaPost } from './p-switching-banks-canada';
import { preAuthorizedDebitsCanadaPost } from './p-pre-authorized-debits-canada';
import { bankOverdraftCanadaPost } from './p-bank-overdraft-canada';
import { prepaidCardsCanadaPost } from './p-prepaid-cards-canada';

/** Part a of the 2027-01-02 batch. Budgeting & Saving › Banking & Accounts. */
export const batch20270102APosts: BlogPostRecord[] = [
  jointBankAccountsCanadaPost,
  switchingBanksCanadaPost,
  preAuthorizedDebitsCanadaPost,
  bankOverdraftCanadaPost,
  prepaidCardsCanadaPost,
];
