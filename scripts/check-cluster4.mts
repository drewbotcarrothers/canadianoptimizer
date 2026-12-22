import assert from 'node:assert/strict';
import {
  ALL_RRSP_INCOME_SCENARIOS,
  compareProvinces2027,
  PROVINCE_COMPARISON_PAIRS,
} from '../src/lib/province-comparison-2027';

assert.equal(PROVINCE_COMPARISON_PAIRS.length, 12);
assert.equal(ALL_RRSP_INCOME_SCENARIOS.length, 20);

// ON vs AB: ON slightly edges AB at $100k, while AB wins at $200k (no ON surtax)
const onVsAb = compareProvinces2027('ON', 'AB', 100_000);
assert.equal(onVsAb.winnerCode, 'ON');
assert.ok(onVsAb.annualSavings > 400);

const onVsAb200 = compareProvinces2027('ON', 'AB', 200_000);
assert.equal(onVsAb200.winnerCode, 'AB');
assert.ok(onVsAb200.annualSavings > 2_000);

// ON vs QC at $100k: ON has higher take-home than QC
const onVsQc = compareProvinces2027('ON', 'QC', 100_000);
assert.equal(onVsQc.winnerCode, 'ON');
assert.ok(onVsQc.annualSavings > 4_000);

// Symmetry check: comparing (A, B) vs (B, A) yields identical annualSavings
const abVsOn = compareProvinces2027('AB', 'ON', 100_000);
assert.equal(abVsOn.annualSavings, onVsAb.annualSavings);
assert.equal(abVsOn.winnerCode, 'ON');

console.log('Cluster 4 (12 province comparisons + 20 RRSP income scenarios) checks passed.');
