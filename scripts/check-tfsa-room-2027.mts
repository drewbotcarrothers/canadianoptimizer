import assert from 'node:assert/strict';
import {
  ALL_TFSA_BIRTH_YEAR_SUMMARIES,
  calculateTfsaRoom2027,
  getTfsaBirthYearSummary,
} from '../src/lib/tfsa-room-2027';

// 1. Verify exact number of cohorts (1991 through 2009 inclusive = 19)
assert.equal(ALL_TFSA_BIRTH_YEAR_SUMMARIES.length, 19);

// 2. Spot-check key birth-year cumulative totals through 2027
const expectedTotals: Record<number, number> = {
  1991: 116_500, // 2009–2027 (19 years)
  1992: 111_500, // 2010–2027 (-$5,000)
  1995: 96_500,  // 2013–2027 (-$20,000 for 2009-2012)
  1997: 85_500,  // 2015–2027 (-$31,000)
  1998: 75_500,  // 2016–2027 (-$41,000)
  2000: 64_500,  // 2018–2027 ($5,500 + 4*$6,000 + $6,500 + 3*$7,000 + $7,500)
  2005: 35_000,  // 2023–2027 ($6,500 + 3*$7,000 + $7,500)
  2008: 14_500,  // 2026–2027 ($7,000 + $7,500)
  2009: 7_500,   // 2027 only ($7,500)
};

for (const [yearStr, expected] of Object.entries(expectedTotals)) {
  const year = Number(yearStr);
  const summary = getTfsaBirthYearSummary(year);
  assert.equal(
    summary.maxCumulativeRoom2027,
    expected,
    `Birth year ${year}: expected $${expected}, got $${summary.maxCumulativeRoom2027}`
  );
  console.log(`ok  Born ${summary.label}: $${summary.maxCumulativeRoom2027.toLocaleString('en-CA')} (${summary.eligibleYearsCount} years: ${summary.firstEligibleYear}–2027)`);
}

// 3. Verify monotonically decreasing totals from 1991 to 2009
for (let i = 1; i < ALL_TFSA_BIRTH_YEAR_SUMMARIES.length; i++) {
  assert.ok(
    ALL_TFSA_BIRTH_YEAR_SUMMARIES[i].maxCumulativeRoom2027 <
      ALL_TFSA_BIRTH_YEAR_SUMMARIES[i - 1].maxCumulativeRoom2027
  );
}

// 4. Verify newcomer arrival year (born 1990, arrived in Canada 2024 -> 2024+2025+2026+2027 = $28,500)
const newcomer = calculateTfsaRoom2027({
  birthYear: 1990,
  arrivedYear: 2024,
  priorContributions: 10_000,
});
assert.equal(newcomer.cumulativeEligibleRoom, 28_500);
assert.equal(newcomer.remainingRoom2027, 18_500);
console.log(`ok  Newcomer 2024–2027: cumulative=$${newcomer.cumulativeEligibleRoom}, remaining=$${newcomer.remainingRoom2027}`);

// 5. Verify non-resident year exclusion (born 1991, non-resident in 2015 ($10,000) -> $106,500)
const expat = calculateTfsaRoom2027({
  birthYear: 1991,
  excludedYears: [2015],
});
assert.equal(expat.cumulativeEligibleRoom, 106_500);
console.log(`ok  Expat excluding 2015: cumulative=$${expat.cumulativeEligibleRoom}`);

// 6. Verify 2026 vs 2027 withdrawals & over-contribution 1%/mo penalty
const over = calculateTfsaRoom2027({
  birthYear: 2008, // $14,500 max ($7,000 + $7,500)
  priorContributions: 7_000,
  priorWithdrawals: 2_000, // restored Jan 1, 2027 -> available = $9,500
  contributions2027: 11_500, // over by $2,000!
  withdrawals2027: 3_000, // does NOT help 2027 room; restores Jan 1, 2028
});
assert.equal(over.remainingRoom2027, -2_000);
assert.equal(over.isOverContributed, true);
assert.equal(over.excessAmount, 2_000);
assert.equal(over.estimatedMonthlyPenalty, 20);
assert.equal(over.withdrawalRoomRestored2028, 3_000);
console.log(`ok  Over-contribution & 2027 withdrawal timing: excess=$${over.excessAmount}, penalty=$${over.estimatedMonthlyPenalty}/mo, restored2028=$${over.withdrawalRoomRestored2028}`);

console.log('\nAll 2027 TFSA room engine assertions passed.');
