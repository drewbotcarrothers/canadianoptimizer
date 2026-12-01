import type { BlogPostRecord } from '../../lib/post-video';
import { movingExpensesDeductionCanadaPost } from './p-moving-expenses-deduction-canada';
import { homeOfficeExpensesEmployeesCanadaPost } from './p-home-office-expenses-employees-canada';

/** December 1, 2026 batch, part B. Taxes › Credits & Deductions: moving expenses and employee home office. */
export const batch20261201BPosts: BlogPostRecord[] = [
  movingExpensesDeductionCanadaPost,
  homeOfficeExpensesEmployeesCanadaPost,
];
