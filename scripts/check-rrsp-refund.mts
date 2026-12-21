import assert from 'node:assert/strict';
import {
  ALL_PROVINCE_RRSP_SUMMARIES,
  calculateRrspRefund,
  RRSP_DOLLAR_LIMIT_2026,
} from '../src/lib/rrsp-refund';
import { RRSP_DOLLAR_LIMIT_2027 } from '../src/data/registered-account-limits';

assert.equal(RRSP_DOLLAR_LIMIT_2026, 33_810);
assert.equal(RRSP_DOLLAR_LIMIT_2027, 35_390);
assert.equal(ALL_PROVINCE_RRSP_SUMMARIES.length, 13);

// Zero contribution => zero refund
const zero = calculateRrspRefund({
  year: 2026,
  provinceCode: 'ON',
  income: 100_000,
  contribution: 0,
});
assert.equal(zero.estimatedRefund, 0);
assert.equal(zero.netOutOfPocketCost, 0);
assert.equal(zero.effectiveRefundRate, 0);

// 2026 & 2027 Ontario $10k RRSP at $100k income should yield positive refund < $10k
for (const year of [2026, 2027] as const) {
  const res = calculateRrspRefund({
    year,
    provinceCode: 'ON',
    income: 100_000,
    contribution: 10_000,
  });
  assert.ok(res.estimatedRefund > 2_500 && res.estimatedRefund < 5_000, `Unexpected ON refund ${res.estimatedRefund}`);
  assert.equal(res.netOutOfPocketCost, Number((10_000 - res.estimatedRefund).toFixed(2)));
  assert.ok(res.marginalRateAfter <= res.marginalRateBefore);
}

// Monotonicity across all 13 provinces: higher contribution never lowers refund
for (const summary of ALL_PROVINCE_RRSP_SUMMARIES) {
  const small = calculateRrspRefund({
    year: 2026,
    provinceCode: summary.code,
    income: 120_000,
    contribution: 5_000,
  });
  const large = calculateRrspRefund({
    year: 2026,
    provinceCode: summary.code,
    income: 120_000,
    contribution: 15_000,
  });
  assert.ok(large.estimatedRefund > small.estimatedRefund, `${summary.code} refund not monotonic`);
}

console.log('RRSP refund engine checks passed for all 13 provinces and territories.');
