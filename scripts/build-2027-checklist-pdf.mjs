#!/usr/bin/env node
/**
 * Generates public/downloads/2027-canadian-tax-tfsa-checklist.pdf from verified
 * CRA T4127 (Jan 2027) and CRA/ESDC registered-account constants using headless
 * Chrome. Run with: node scripts/build-2027-checklist-pdf.mjs
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_PDF = path.join(ROOT, 'public', 'downloads', '2027-canadian-tax-tfsa-checklist.pdf');
const LOGO_PATH = path.join(ROOT, 'public', 'assets', 'logo.png');

const logoDataUri = fs.existsSync(LOGO_PATH)
  ? `data:image/png;base64,${fs.readFileSync(LOGO_PATH).toString('base64')}`
  : '';

const html = `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8" />
<title>2027 Canadian Tax &amp; TFSA/RRSP Optimization Checklist — Canadian Optimizer</title>
<style>
  @page {
    size: letter portrait;
    margin: 0.45in 0.5in 0.5in 0.5in;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #22262b;
    font-size: 9.5pt;
    line-height: 1.4;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 2.5px solid #D80621;
    padding-bottom: 10px;
    margin-bottom: 14px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .brand img {
    width: 26px;
    height: 26px;
    object-fit: contain;
  }
  .brand-name {
    font-weight: 800;
    font-size: 13pt;
    color: #22262b;
    letter-spacing: -0.02em;
  }
  .brand-sub {
    font-size: 8pt;
    color: #6b7280;
  }
  .badge {
    background: #fef2f2;
    color: #D80621;
    border: 1px solid #fecaca;
    font-weight: 700;
    font-size: 8pt;
    padding: 4px 10px;
    border-radius: 999px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  h1 {
    margin: 0 0 4px;
    font-size: 17pt;
    line-height: 1.18;
    color: #111827;
    letter-spacing: -0.02em;
  }
  .subtitle {
    margin: 0 0 12px;
    color: #4b5563;
    font-size: 9.5pt;
  }
  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    margin-bottom: 14px;
  }
  .kpi {
    background: #f8f9fa;
    border: 1px solid #e5e7eb;
    border-top: 3px solid #D80621;
    border-radius: 6px;
    padding: 8px 9px;
  }
  .kpi-label {
    font-size: 7.5pt;
    text-transform: uppercase;
    font-weight: 700;
    color: #6b7280;
    letter-spacing: 0.03em;
  }
  .kpi-value {
    font-size: 13pt;
    font-weight: 800;
    color: #111827;
    margin: 2px 0;
  }
  .kpi-note {
    font-size: 7.5pt;
    color: #4b5563;
    line-height: 1.3;
  }
  h2 {
    font-size: 11pt;
    margin: 12px 0 6px;
    color: #111827;
    border-left: 3.5px solid #D80621;
    padding-left: 8px;
  }
  .two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 8px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.5pt;
    margin-bottom: 6px;
  }
  th {
    background: #2b2f36;
    color: #ffffff;
    text-align: left;
    padding: 5px 7px;
    font-weight: 600;
  }
  th.num, td.num { text-align: right; font-variant-numeric: tabular-nums; }
  td {
    padding: 4.5px 7px;
    border-bottom: 1px solid #e5e7eb;
  }
  tr:nth-child(even) td { background: #fafafa; }
  .checklist-box {
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 9px 11px;
    margin-bottom: 9px;
    background: #ffffff;
    break-inside: avoid;
  }
  .phase-title {
    font-size: 9.5pt;
    font-weight: 800;
    color: #D80621;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    margin: 0 0 6px;
  }
  ul.checks {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  ul.checks li {
    display: flex;
    align-items: flex-start;
    gap: 7px;
    margin-bottom: 5px;
    font-size: 9pt;
    line-height: 1.38;
  }
  ul.checks li:last-child { margin-bottom: 0; }
  .box {
    display: inline-block;
    width: 11px;
    height: 11px;
    border: 1.5px solid #6b7280;
    border-radius: 2px;
    flex-shrink: 0;
    margin-top: 2px;
  }
  .page-break { page-break-before: always; }
  .callout {
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 8px;
    padding: 9px 12px;
    margin-top: 10px;
    font-size: 8.8pt;
  }
  .callout strong { color: #991b1b; }
  .footer {
    margin-top: 12px;
    padding-top: 8px;
    border-top: 1px solid #d1d5db;
    font-size: 7.5pt;
    color: #6b7280;
    line-height: 1.4;
  }
  .footer a { color: #D80621; text-decoration: none; }
</style>
</head>
<body>
  <div class="header">
    <div class="brand">
      ${logoDataUri ? `<img src="${logoDataUri}" alt="Canadian Optimizer" />` : ''}
      <div>
        <div class="brand-name">Canadian Optimizer</div>
        <div class="brand-sub">canadianoptimizer.com &middot; Free 2027 Planning Reference</div>
      </div>
    </div>
    <div class="badge">2027 CRA T4127 Verified</div>
  </div>

  <h1>2027 Canadian Tax &amp; TFSA/RRSP Optimization Checklist</h1>
  <p class="subtitle">
    A printable 2-page reference with official 2027 CRA registered-account limits, federal brackets, CPP/QPP/EI payroll maximums, and your step-by-step action calendar.
  </p>

  <div class="kpi-grid">
    <div class="kpi">
      <div class="kpi-label">2027 TFSA Limit</div>
      <div class="kpi-value">$7,500</div>
      <div class="kpi-note">Up from $7,000 (+2.6% indexation). Cumulative since 2009: $116,500.</div>
    </div>
    <div class="kpi">
      <div class="kpi-label">2027 RRSP Cap</div>
      <div class="kpi-value">$35,390</div>
      <div class="kpi-note">Lesser of $35,390 or 18% of 2026 earned income (2026 cap: $33,810).</div>
    </div>
    <div class="kpi">
      <div class="kpi-label">FHSA Annual / Life</div>
      <div class="kpi-value">$8K / $40K</div>
      <div class="kpi-note">Up to $8,000 unused carryforward ($16,000 max in one year).</div>
    </div>
    <div class="kpi">
      <div class="kpi-label">Federal BPA (2027)</div>
      <div class="kpi-value">$16,879</div>
      <div class="kpi-note">Phases down to $15,214 between $186,157 and $265,203.</div>
    </div>
  </div>

  <h2>2027 Federal Tax Brackets &amp; Payroll Maximums (CRA T4127, Jan 2027)</h2>
  <div class="two-col">
    <div>
      <table>
        <thead>
          <tr><th>2027 Federal Taxable Income</th><th class="num">Rate</th></tr>
        </thead>
        <tbody>
          <tr><td>Up to $60,044</td><td class="num"><strong>14.0%</strong></td></tr>
          <tr><td>$60,044 to $120,088</td><td class="num"><strong>20.5%</strong></td></tr>
          <tr><td>$120,088 to $186,157</td><td class="num"><strong>26.0%</strong></td></tr>
          <tr><td>$186,157 to $265,203</td><td class="num"><strong>29.0%</strong></td></tr>
          <tr><td>Over $265,203</td><td class="num"><strong>33.0%</strong></td></tr>
        </tbody>
      </table>
      <div style="font-size:7.6pt;color:#6b7280;">
        Quebec residents receive the 16.5% federal abatement. Check your provincial brackets at <strong>canadianoptimizer.com/2027-combined-marginal-tax-rates/</strong>.
      </div>
    </div>
    <div>
      <table>
        <thead>
          <tr><th>2027 Employee Deduction</th><th class="num">Rate</th><th class="num">Annual Max</th></tr>
        </thead>
        <tbody>
          <tr><td>CPP Tier 1 ($3,500–$76,700)</td><td class="num">5.75%</td><td class="num">$4,209.00</td></tr>
          <tr><td>CPP2 Tier 2 ($76,700–$87,400)</td><td class="num">4.00%</td><td class="num">$428.00</td></tr>
          <tr><td>EI Non-Quebec (to $70,800)</td><td class="num">1.64%</td><td class="num">$1,161.12</td></tr>
          <tr><td>QPP Tier 1 / QPP2 (Quebec)</td><td class="num">6.30% / 4%</td><td class="num">$4,611.60 / $428</td></tr>
          <tr><td>EI QC / QPIP (to $70.8K / $106K)</td><td class="num">1.29% / 0.43%</td><td class="num">$913.32 / $455.80</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <h2>Phase 1 — January 1, 2027 Account Room Reset</h2>
  <div class="checklist-box">
    <div class="phase-title">Priority Actions Starting Friday, January 1, 2027</div>
    <ul class="checks">
      <li><span class="box"></span><span><strong>Calculate your exact 2027 TFSA room before depositing:</strong> Add $7,500 new 2027 room + any unused prior room + total 2026 withdrawals (which return on Jan 1, 2027). Do not rely on CRA My Account alone in January—financial institutions report prior-year activity in spring.</span></li>
      <li><span class="box"></span><span><strong>Open an FHSA if you are an eligible first-time buyer:</strong> Annual participation room ($8,000) only starts accruing once the account is open. Carryforward is capped at $8,000 ($16,000 single-year maximum; $40,000 lifetime).</span></li>
      <li><span class="box"></span><span><strong>Front-load RESP contributions for the 20% CESG match:</strong> Contributing $2,500 per child earns the full $500 basic annual grant ($5,000 earns $1,000 if unused catch-up room exists; $7,200 lifetime grant cap; $50,000 lifetime contribution cap).</span></li>
      <li><span class="box"></span><span><strong>Update automated savings transfers:</strong> Divide $7,500 by 26 bi-weekly pay periods ($288.46) or 12 months ($625.00) so you hit the new 2027 TFSA limit effortlessly.</span></li>
    </ul>
  </div>

  <div class="page-break"></div>

  <div class="header">
    <div class="brand">
      ${logoDataUri ? `<img src="${logoDataUri}" alt="Canadian Optimizer" />` : ''}
      <div>
        <div class="brand-name">Canadian Optimizer</div>
        <div class="brand-sub">Page 2 &middot; 2027 Action Calendar &amp; Account Sequencing</div>
      </div>
    </div>
    <div class="badge">Print &amp; Keep Handy</div>
  </div>

  <h2>Phase 2 — Before the 2026 RRSP Deadline (Monday, March 1, 2027)</h2>
  <div class="checklist-box">
    <div class="phase-title">First 60 Days of 2027 &middot; Applies to Your 2026 Tax Return</div>
    <ul class="checks">
      <li><span class="box"></span><span><strong>Verify your 2026 RRSP deduction limit:</strong> Pull the exact dollar figure from your 2025 Notice of Assessment (NOA) or CRA My Account, and subtract any employer/employee DPSP or RRSP contributions already made from March 3, 2026 onward.</span></li>
      <li><span class="box"></span><span><strong>Check your marginal tax bracket before choosing RRSP vs TFSA:</strong> Run your province and salary in our free calculator at <em>canadianoptimizer.com/calculators/</em>. RRSPs shine when your contribution bracket exceeds your expected retirement withdrawal bracket—or when lowering net income boosts CCB or avoids OAS clawback.</span></li>
      <li><span class="box"></span><span><strong>Consider contributing now and deferring the deduction (if income jumps in 2027):</strong> You can contribute before March 1, 2027 to start tax-sheltered compounding, then claim the deduction on your 2027 return if you expect a higher bracket.</span></li>
      <li><span class="box"></span><span><strong>Reinvest your tax refund—don&rsquo;t spend it:</strong> Direct the RRSP/FHSA refund straight into your 2027 TFSA ($7,500 room), next year&rsquo;s RRSP, or high-interest debt to capture the full after-tax math.</span></li>
    </ul>
  </div>

  <h2>Phase 3 — 2026 Tax Return Filing (April 30 &amp; June 15, 2027)</h2>
  <div class="checklist-box">
    <div class="phase-title">Filing &amp; Balance-Due Deadlines</div>
    <ul class="checks">
      <li><span class="box"></span><span><strong>Gather every slip before filing:</strong> T4, T4A, T5, T3 (often issued late March), T5008 capital gains summary, RRSP first-60-day receipts, T4FHSA slips, charitable receipts, and medical/childcare/tuition records.</span></li>
      <li><span class="box"></span><span><strong>File and pay any balance owing by Friday, April 30, 2027:</strong> Self-employed Canadians (and their spouses) have until Tuesday, June 15, 2027 to file, but any balance owed is still due April 30, 2027 to avoid CRA arrears interest.</span></li>
      <li><span class="box"></span><span><strong>Audit high-value credits &amp; deductions:</strong> Pool medical expenses on the lower-income spouse&rsquo;s return (any 12-month window ending in the tax year), pool charitable donations to maximize the higher-tier credit above $200, and check pension income splitting if age 65+.</span></li>
      <li><span class="box"></span><span><strong>Save your 2026 Notice of Assessment (NOA):</strong> Record your official 2027 RRSP deduction limit (capped at $35,390 or 18% of 2026 earned income minus pension adjustment) and check carryforward capital losses or tuition credits.</span></li>
    </ul>
  </div>

  <h2>Phase 4 — Mid-Year &amp; Year-End 2027 Optimization</h2>
  <div class="checklist-box">
    <div class="phase-title">May Through December 2027</div>
    <ul class="checks">
      <li><span class="box"></span><span><strong>Watch for mid-year CPP/EI paycheque bumps:</strong> Once your 2027 earnings pass $70,800 (EI), $76,700 (CPP/QPP Tier 1), and $87,400 (CPP2), your net paycheque rises—redirect that extra cash into your TFSA or mortgage prepayment.</span></li>
      <li><span class="box"></span><span><strong>Review portfolio asset location &amp; fees:</strong> Keep high-growth assets in your TFSA, hold U.S. dividend ETFs inside an RRSP where treaty withholding exemption applies (U.S.-listed ETFs), and check MERs on legacy mutual funds.</span></li>
      <li><span class="box"></span><span><strong>Plan any TFSA withdrawals before December 31, 2027:</strong> If you need TFSA cash in early 2028, withdrawing in December 2027 restores that room on January 1, 2028 instead of waiting an extra 12 months.</span></li>
      <li><span class="box"></span><span><strong>Complete FHSA, RESP, charitable donations &amp; tax-loss selling before year-end:</strong> Unlike RRSPs, FHSA contributions, RESP deposits, donations, and capital-loss settlement must clear by December 31, 2027 (watch settlement dates and the 30-day superficial loss rule).</span></li>
    </ul>
  </div>

  <div class="callout">
    <strong>Free 2027 Interactive Calculators &amp; Provincial Brackets:</strong> Model your exact 2027 province, salary, CPP/EI, and RRSP refund at <strong>canadianoptimizer.com/calculators/</strong> or compare accounts side-by-side at <strong>canadianoptimizer.com/tfsa-rrsp-fhsa-calculator/</strong>.
  </div>

  <div class="footer">
    <strong>Author:</strong> Andrew &middot; <strong>Published by:</strong> Canadian Optimizer (canadianoptimizer.com) &middot; <strong>Sources reviewed Dec 2026:</strong> CRA T4127 Payroll Deductions Formulas (124th Edition, effective Jan 1, 2027), CRA Indexation Adjustment page (2027 TFSA $7,500 / 2.6%), CRA Registered Plans Limits table (2027 RRSP $35,390), CRA FHSA participation rules, and ESDC CESG rules.
    <br />
    <em>General Canadian financial education only—not personalized tax, legal, or investment advice. Always verify your personal contribution room on CRA My Account and consult a qualified professional for your situation.</em>
  </div>
</body>
</html>`;

fs.mkdirSync(path.dirname(OUT_PDF), { recursive: true });
const tmpHtml = path.join(os.tmpdir(), `co-2027-checklist-${Date.now()}.html`);
fs.writeFileSync(tmpHtml, html, 'utf8');

try {
  execFileSync(
    'google-chrome',
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--no-pdf-header-footer',
      `--print-to-pdf=${OUT_PDF}`,
      `file://${tmpHtml}`,
    ],
    { stdio: 'pipe' }
  );
  const size = fs.statSync(OUT_PDF).size;
  console.log(`Generated ${OUT_PDF} (${Math.round(size / 1024)} KB)`);
} finally {
  fs.rmSync(tmpHtml, { force: true });
}
