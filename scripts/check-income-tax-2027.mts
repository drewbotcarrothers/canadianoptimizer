import {
  calculateIncomeTax2027,
  calculatePayroll2027,
  federalBasicPersonalAmount2027,
  ontarioSurtax2027,
  PROVINCES_2027,
} from '../src/lib/income-tax-2027.ts';

function assertClose(name: string, actual: number, expected: number, tolerance = 0.02) {
  const delta = Math.abs(actual - expected);
  if (delta > tolerance) {
    throw new Error(`${name}: got ${actual}, expected ${expected} (delta ${delta})`);
  }
  console.log(`ok  ${name}: ${actual}`);
}

// 1. Federal BPA 2027 phase-out checks (CRA T4127 Jan 2027)
assertClose('Federal BPA at $100,000', federalBasicPersonalAmount2027(100_000), 16_879);
assertClose('Federal BPA at $186,157', federalBasicPersonalAmount2027(186_157), 16_879);
assertClose('Federal BPA at $265,203', federalBasicPersonalAmount2027(265_203), 15_214);
assertClose('Federal BPA midpoint ($225,680)', federalBasicPersonalAmount2027(225_680), 16_046.5, 0.05);

// 2. Payroll maximums 2027 (CRA T4127 Jan 2027 Tables 8.3–8.8)
const onPay100 = calculatePayroll2027(100_000, 'ON');
assertClose('ON $100K CPP base max', onPay100.cppBase, 3_477.0);
assertClose('ON $100K CPP enhanced max', onPay100.cppEnhanced, 732.0);
assertClose('ON $100K CPP2 max', onPay100.cpp2, 428.0);
assertClose('ON $100K CPP total max', onPay100.cppTotal, 4_637.0);
assertClose('ON $100K EI max', onPay100.ei, 1_161.12);
assertClose('ON $100K QPIP', onPay100.qpip, 0);

const qcPay110 = calculatePayroll2027(110_000, 'QC');
assertClose('QC $110K QPP base max', qcPay110.cppBase, 3_879.6);
assertClose('QC $110K QPP enhanced max', qcPay110.cppEnhanced, 732.0);
assertClose('QC $110K QPP2 max', qcPay110.cpp2, 428.0);
assertClose('QC $110K EI max', qcPay110.ei, 913.32);
assertClose('QC $110K QPIP max', qcPay110.qpip, 455.8);

// 3. Ontario 2027 surtax threshold check ($5,940 / $7,603)
assertClose('ON surtax at $5,940', ontarioSurtax2027(5_940), 0);
assertClose('ON surtax at $6,040', ontarioSurtax2027(6_040), 20.0);

// 4. Manitoba 2027 BPA phase-out ($15,780 -> $0 over $200K-$400K)
const mb300 = calculateIncomeTax2027(300_000, 'MB', { includePayroll: false });
assertClose('MB $300K BPA midpoint', mb300.provincialBasicAmount, 7_890);
const mb450 = calculateIncomeTax2027(450_000, 'MB', { includePayroll: false });
assertClose('MB $450K BPA zeroed', mb450.provincialBasicAmount, 0);

// 5. All 13 jurisdictions sanity + RRSP savings positive check
for (const prov of PROVINCES_2027) {
  const base = calculateIncomeTax2027(100_000, prov.code, { includePayroll: true });
  const withRrsp = calculateIncomeTax2027(100_000, prov.code, {
    includePayroll: true,
    rrspDeduction: 10_000,
  });
  if (base.totalTax <= 0 || base.afterTaxIncome <= 50_000 || base.afterTaxIncome >= 90_000) {
    throw new Error(`Unexpected $100K result for ${prov.code}: ${JSON.stringify(base)}`);
  }
  if (withRrsp.rrspTaxSavings <= 2_000 || withRrsp.rrspTaxSavings >= 5_500) {
    throw new Error(`Unexpected $10K RRSP savings for ${prov.code}: ${withRrsp.rrspTaxSavings}`);
  }
  console.log(
    `ok  ${prov.code} $100K: tax=$${base.totalTax.toFixed(2)}, payroll=$${base.payroll?.totalPayroll.toFixed(2)}, net=$${base.afterTaxIncome.toFixed(2)}, marginal=${(base.marginalRate * 100).toFixed(2)}%, $10K RRSP refund=$${withRrsp.rrspTaxSavings.toFixed(2)}`
  );
}

console.log('\nAll 2027 income tax & payroll assertions passed.');
