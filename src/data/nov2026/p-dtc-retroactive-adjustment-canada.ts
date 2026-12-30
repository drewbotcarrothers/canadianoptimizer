import { batchFooter, batchPost } from './types';

const D = '2026-12-30';
const disclaimer = "General education, not financial, tax, legal or medical advice. Sources were read on December 30, 2026. Amounts and situations described as examples or illustrations are made up to show the calculation. Confirm the current rules with the government program or land titles office, and consult a qualified professional about your own situation.";

const content = `<div class="container">

<div class="hook">
When the CRA approves your Disability Tax Credit for earlier years, you do not have to leave past refunds on the table. This guide explains how retroactive DTC adjustments work across up to 10 tax years, and connects to our other federal disability guides in the <a href="/category/government-benefits/disability/">disability benefits hub</a>.
</div>

<p>Under Canada Revenue Agency rules, once your Form T2201 is approved for past years, you can adjust prior income tax returns going back up to 10 calendar years to claim the Disability Tax Credit (Line 31600) or transfer unused amounts to a supporting family member (Line 31800). You can ask the CRA to adjust your returns automatically on Form T2201 or request changes later through Change my Return, ReFILE or Form T1-ADJ.</p>

<div class="callout">
<strong>Key takeaways:</strong>
<ul>
<li>CRA's Change a Return window lets you adjust tax returns for any tax year ending in any of the 10 previous calendar years (in 2026, returns back to 2016).</li>
<li>For the 2025 tax year, the federal disability amount on Line 31600 is $10,138 for self, plus a supplement of up to $5,914 if the person was under age 18 at year-end.</li>
<li>Ticking the adjustment request box on Form T2201 Part A asks the CRA to automatically reassess your own eligible past returns after approval.</li>
<li>If you had little or no taxable income in some approved years, unused DTC amounts can be transferred retroactively to a spouse or a supporting family member (Line 31800).</li>
<li>You do not need to pay a contingency-fee promoter a percentage of your refund; CRA's Change my Return tool and Form T1-ADJ are free to use.</li>
</ul>
</div>

<p class="did-you-know" data-info-gain>What this page adds: A complete walkthrough of both retroactive paths — ticking the automatic-adjustment box on Form T2201 versus filing Change my Return or Form T1-ADJ for yourself or a supporting family member on Line 31800 — with a worked multi-year refund illustration.</p>

<nav aria-label="On this page">
<strong>On this page</strong>
<ul>
<li><a href="#how-far-back-can-you-claim-the-disability-tax-credit">How far back can you claim the Disability Tax Credit?</a></li>
<li><a href="#path-1-automatic-retroactive-adjustment-on-form-t2201">Path 1: Automatic retroactive adjustment on Form T2201</a></li>
<li><a href="#path-2-requesting-retroactive-adjustments-manually-change-my-return-refile-or-t1-adj">Path 2: Requesting retroactive adjustments manually (Change my Return, ReFILE or T1-ADJ)</a></li>
<li><a href="#transferring-unused-past-year-dtc-to-a-supporting-family-member">Transferring unused past-year DTC to a supporting family member</a></li>
<li><a href="#special-rules-for-children-under-18-the-disability-supplement">Special rules for children under 18 (the disability supplement)</a></li>
<li><a href="#what-to-include-when-adjusting-a-supporting-family-member-s-returns">What to include when adjusting a supporting family member's returns</a></li>
<li><a href="#watch-out-for-contingency-fee-dtc-promoters">Watch out for contingency-fee DTC promoters</a></li>
</ul>
</nav>

<h2 id="how-far-back-can-you-claim-the-disability-tax-credit">How far back can you claim the Disability Tax Credit?</h2>

<p>Under <a href="https://www.canada.ca/en/services/taxes/income-tax/personal-income-tax/after-you-file/change-return.html">Canada Revenue Agency rules for changing a tax return</a>, you can request an adjustment for any tax year ending in any of the <strong>10 previous calendar years</strong>. That means in 2026, the CRA can process retroactive DTC adjustments going back to the 2016 tax year, provided your approved Form T2201 covers those years.</p>

<p>The exact years you can claim depend on the eligibility period certified by your medical practitioner on <a href="/blog/disability-tax-credit-canada-guide/">Form T2201</a> and accepted by the CRA in your Notice of Determination. If your impairment began in 2019 and was approved from 2019 onward, you can adjust your returns for 2019 through 2025 (7 tax years), even though the statutory ceiling is 10 years.</p>

<table>
<caption>Key federal Disability Tax Credit figures and adjustment windows (CRA)</caption>
<thead><tr><th>Item</th><th>Official CRA rule or 2025 figure</th><th>Primary source</th></tr></thead>
<tbody>
<tr><td>Maximum retroactive adjustment window</td><td>Up to 10 previous calendar years</td><td><a href="https://www.canada.ca/en/services/taxes/income-tax/personal-income-tax/after-you-file/change-return.html">CRA: Changing a tax return</a></td></tr>
<tr><td>2025 federal disability amount for self (Line 31600)</td><td>$10,138</td><td><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31600-disability-amount-self.html">CRA: Line 31600</a></td></tr>
<tr><td>2025 supplement for persons under age 18</td><td>Up to $5,914 (may be reduced if child care or attendant care was claimed)</td><td><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31600-disability-amount-self.html">CRA: Line 31600</a></td></tr>
<tr><td>Transfer to supporting family member</td><td>Line 31800 (dependant) or spouse/common-law partner transfer</td><td><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31800-disability-amount-transferred-a-dependant.html">CRA: Line 31800</a></td></tr>
<tr><td>Free adjustment methods</td><td>T2201 automatic box, CRA My Account Change my Return, ReFILE, or paper Form T1-ADJ</td><td><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/claiming-dtc.html">CRA: Claiming the DTC</a></td></tr>
</tbody>
</table>

<p>Keep in mind that the federal disability amount is indexed to inflation each year, so earlier tax years have slightly lower dollar base amounts than the 2025 figure of $10,138. Your provincial or territorial tax return also includes a parallel provincial disability tax credit for each approved year, which the CRA recalculates automatically when it reassesses a return.</p>

<h2 id="path-1-automatic-retroactive-adjustment-on-form-t2201">Path 1: Automatic retroactive adjustment on Form T2201</h2>

<p>The simplest way to claim past years for yourself is to ask the CRA to adjust your returns automatically when you submit your application. On <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/how-apply-dtc.html">Form T2201 Part A</a>, there is a checkbox asking whether you want the CRA to adjust your prior tax returns for all years that your DTC is approved.</p>

<p>If you tick that box and your application is approved, you do not need to file separate adjustment forms for your own returns. The CRA reassesses each eligible past year automatically and issues Notices of Reassessment along with any refund owed.</p>

<p>However, the automatic checkbox has two common limitations:</p>

<ul>
<li>It only adjusts <strong>your own</strong> tax returns — or the return of the specific supporting family member listed in Part A question 2 if the CRA has enough information on file to verify the transfer.</li>
<li>If you did not have enough taxable income in a past year to use the full credit, or if a different supporting family member (such as a parent or adult child) supported you in some years, you will usually need to request a manual adjustment for the supporting family member's returns.</li>
</ul>

<h2 id="path-2-requesting-retroactive-adjustments-manually-change-my-return-refile-or-t1-adj">Path 2: Requesting retroactive adjustments manually (Change my Return, ReFILE or T1-ADJ)</h2>

<p>If you did not tick the automatic adjustment box on Form T2201, or if you need to adjust a supporting family member's past returns, <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/claiming-dtc.html">CRA's claiming guide</a> and <a href="https://www.canada.ca/en/services/taxes/income-tax/personal-income-tax/after-you-file/change-return.html">Change a Return page</a> offer three free ways to request retroactive adjustments:</p>

<ol>
<li><strong>Change my Return in CRA My Account (fastest).</strong> Sign in to CRA My Account, select Change my Return, choose each approved tax year one by one, and enter the disability amount on Line 31600 (for self) or Line 31800 (for a dependant). Online requests are generally processed far faster than paper forms.</li>
<li><strong>ReFILE through certified tax software.</strong> If you originally filed a past return using NETFILE-certified software that supports ReFILE, you can submit amended returns electronically for recent eligible years.</li>
<li><strong>Paper Form T1-ADJ (T1 Adjustment Request).</strong> If you do not use CRA My Account or need to attach supporting explanations (for example, showing how two supporting family members split Line 31800), fill out a separate Form T1-ADJ for each tax year — or send a signed letter listing your Social Insurance Number, the tax years, the lines to change, and your contact details — to your tax centre.</li>
</ol>

<p>Wait until you receive your <strong>Notice of Determination</strong> approving the DTC before submitting manual adjustments. Sending T1-ADJ forms while your T2201 is still under review can delay processing.</p>

<h2 id="transferring-unused-past-year-dtc-to-a-supporting-family-member">Transferring unused past-year DTC to a supporting family member</h2>

<p>Because the Disability Tax Credit is a <strong>non-refundable</strong> tax credit, it can only reduce income tax you actually paid (or owed) in a given year. If the person with the disability had little or no taxable income during some or all of the approved past years, claiming Line 31600 on their own return produces a $0 refund for those years.</p>

<p>In that situation, <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/claiming-dtc.html">CRA rules</a> allow transferring some or all of the unused disability amount to:</p>

<ul>
<li><strong>A spouse or common-law partner</strong>, or</li>
<li><strong>A supporting family member</strong> (such as a parent, grandparent, child, grandchild, sibling, aunt, uncle, niece or nephew) who was relied on regularly and consistently to provide basic necessities of life — food, shelter and clothing — in that tax year, claimed on <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31800-disability-amount-transferred-a-dependant.html">Line 31800</a>.</li>
</ul>

<p>When requesting a retroactive transfer for a supporting family member who was <strong>not</strong> already named on Part A question 2 of Form T2201, the CRA may send a follow-up letter asking for written confirmation of who supported the individual and how the credit is being claimed or split.</p>

<div class="example-box">
<strong>Example: Illustration — how a 5-year retroactive DTC adjustment works</strong>
<p>Suppose an illustrative adult in Canada is approved for the DTC in 2026 covering 5 past tax years (2021 through 2025). In each of those 5 years, they earned a steady salary and paid more than $3,000 in combined federal and provincial income tax. To keep the arithmetic transparent, suppose their combined federal and provincial non-refundable DTC tax reduction averages an illustrative $2,000 per year across those 5 years.</p>
<div class="example-calculation"><div class="line"><span>Approved retroactive years</span><span>5 years (2021 to 2025)</span></div>
<div class="line"><span>Illustrative combined federal + provincial tax reduction per year</span><span>$2,000</span></div>
<div class="line"><span>Illustrative 5-year total refund before any interest</span><span>$10,000</span></div>
<div class="line"><span>Cost of filing via CRA Change my Return or Form T1-ADJ</span><span>$0</span></div></div>
</div>

<p>If the same person instead had $0 taxable income in 2021 and 2022 while living with and supported by a parent, the person would claim 2023–2025 on their own returns (Line 31600) and the parent would file adjustments for 2021 and 2022 on Line 31800 so those two years are not wasted.</p>

<h2 id="special-rules-for-children-under-18-the-disability-supplement">Special rules for children under 18 (the disability supplement)</h2>

<p>If the approved person was under age 18 at the end of an approved tax year, <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31600-disability-amount-self.html">Line 31600</a> includes an additional <strong>supplement for persons under 18</strong> — up to <strong>$5,914</strong> for the 2025 tax year — on top of the <strong>$10,138</strong> base amount.</p>

<p>Watch one key interaction before calculating a retroactive child claim: under <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31600-disability-amount-self.html">CRA Line 31600 rules</a>, the under-18 supplement is reduced if anyone claimed child care expenses (Line 21400) or attendant care expenses (Line 21500, 33099 or 33199) for that child in the same tax year. When the CRA reassesses a parent's past returns, it applies the Federal Worksheet calculation automatically. Retroactive DTC approval for a child under 18 can also trigger retroactive <strong>Child Disability Benefit</strong> payments through the Canada Child Benefit system.</p>

<h2 id="what-to-include-when-adjusting-a-supporting-family-member-s-returns">What to include when adjusting a supporting family member's returns</h2>

<p>When a parent, adult child, sibling or other supporting family member claims unused Disability Tax Credit amounts retroactively on <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31800-disability-amount-transferred-a-dependant.html">Line 31800</a>, the CRA frequently sends a verification letter before issuing the reassessment. Preparing a short, clear package avoids back-and-forth delays:</p>

<ul>
<li><strong>Proof of the relationship and support:</strong> Be ready to explain how you regularly and consistently provided one or more basic necessities of life (food, shelter or clothing) during each tax year claimed. Simply giving occasional cash gifts does not qualify; paying rent, groceries, utilities or housing the person in your home does.</li>
<li><strong>Confirmation that the person with the disability did not use the full amount:</strong> If the person with the disability had some taxable income in a past year, they must claim as much of <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31600-disability-amount-self.html">Line 31600</a> as needed to bring their own federal tax payable to zero before transferring the remainder to you.</li>
<li><strong>Splitting between two supporting family members:</strong> If two people (for example, two parents or two adult siblings) shared support in the same tax year, the combined total claimed on Line 31800 across both returns cannot exceed the single unused disability amount for that year. Include a brief note stating the exact split so both reassessments match.</li>
<li><strong>Reference number from any CRA letter:</strong> As <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/claiming-dtc.html">CRA's claiming page</a> notes, if the CRA sends a letter requesting confirmation of who is claiming the credit, reply using the reference number printed on that letter through Submit Documents in CRA My Account.</li>
</ul>

<h2 id="watch-out-for-contingency-fee-dtc-promoters">Watch out for contingency-fee DTC promoters</h2>

<p>Because 5- to 10-year retroactive DTC refunds can reach several thousand dollars, third-party promoters frequently offer to file Form T2201 and T1-ADJ requests in exchange for a percentage of the refund. You are never required to use a paid promoter. Your own doctor or nurse practitioner completes Part B of Form T2201, and <a href="https://www.canada.ca/en/services/taxes/income-tax/personal-income-tax/after-you-file/change-return.html">CRA's adjustment tools</a> — Change my Return, ReFILE and Form T1-ADJ — are completely free.</p>

<div class="warning-box"><p><strong>Common mistakes:</strong> Do not wait until the end of December to submit a retroactive request if your earliest approved year is about to fall outside the 10-year calendar window. In 2026, the 2016 tax year closes permanently after December 31, 2026.</p></div>

<h2>Frequently asked questions</h2>

<h3>How long does the CRA take to process retroactive DTC tax adjustments?</h3>

<p>Processing times vary depending on how many years are being reassessed and whether you filed online through CRA My Account or by paper Form T1-ADJ. Online Change my Return requests are generally processed faster than paper T1-ADJ submissions, and multi-year transfers involving a supporting family member can take longer if the CRA requests confirmation of support.</p>

<h3>What if my DTC was approved starting 12 years ago?</h3>

<p>Under <a href="https://www.canada.ca/en/services/taxes/income-tax/personal-income-tax/after-you-file/change-return.html">CRA's 10-year rule</a>, the CRA can only adjust income tax returns for tax years ending in the 10 previous calendar years. Even if your medical practitioner certified an onset date 12 years ago, you can only receive tax refunds for the most recent 10 tax years.</p>

<h3>Does a retroactive DTC refund affect my other government benefits?</h3>

<p>A tax refund from claiming the Disability Tax Credit is a return of income tax you already paid — it is not taxable income. In addition, retroactive DTC approval can actually <strong>increase</strong> certain benefits, such as triggering retroactive Child Disability Benefit payments for eligible children under 18 or opening eligibility for the <a href="/blog/canada-disability-benefit-guide/">Canada Disability Benefit</a>, <a href="/blog/rdsp-grants-bonds-canada/">RDSP grants and bonds</a> and long-term <a href="/blog/rdsp-withdrawals-10-year-rule-canada/">RDSP withdrawal planning</a>.</p>

<h3>Can I claim the DTC retroactively for a deceased family member?</h3>

<p>Yes. A legal representative (executor or administrator) can apply for the DTC and request retroactive adjustments for up to 10 past tax years on behalf of a deceased individual, subject to the same CRA 10-year window and <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31600-disability-amount-self.html">Line 31600</a> rules for final returns.</p>

<h3>Do I need to resubmit Form T2201 when filing Form T1-ADJ?</h3>

<p>No. Once the CRA has issued your Notice of Determination approving the DTC for specific tax years, your eligibility is already on file with the CRA. Simply request the adjustment for the approved years through Change my Return or Form T1-ADJ.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/services/taxes/income-tax/personal-income-tax/after-you-file/change-return.html">Canada Revenue Agency: Changing a tax return</a>, reviewed December 30, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31600-disability-amount-self.html">Canada Revenue Agency: Line 31600 — Disability amount for self</a>, reviewed December 30, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31800-disability-amount-transferred-a-dependant.html">Canada Revenue Agency: Line 31800 — Disability amount transferred from a dependant</a>, reviewed December 30, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/claiming-dtc.html">Canada Revenue Agency: Claiming the disability tax credit</a>, reviewed December 30, 2026</li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/how-apply-dtc.html">Canada Revenue Agency: How to apply for the disability tax credit</a>, reviewed December 30, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
<li><a href="/blog/disability-tax-credit-canada-guide/">Disability Tax Credit: T2201, Transfers, and the RDSP Gate</a></li>
<li><a href="/blog/canada-disability-benefit-guide/">Canada Disability Benefit: Who Qualifies and How It Interacts With the DTC</a></li>
<li><a href="/blog/rdsp-grants-bonds-canada/">RDSP Grants and Bonds: How to Get the Most Government Money</a></li>
<li><a href="/blog/cpp-disability-vs-dtc-vs-ltd/">CPP Disability vs Disability Tax Credit vs Long-Term Disability</a></li>
<li><a href="/blog/cpp-post-retirement-disability-benefit-canada/">CPP Post-Retirement Disability Benefit: Rules &amp; 2027 Rate</a></li>
<li><a href="/blog/odsp-ontario-disability-support-program-canada/">ODSP in Ontario: Monthly Rates, Asset Limits &amp; Work Rules</a></li>
<li><a href="/blog/bc-disability-assistance-pwd-guide/">BC Disability Assistance (PWD): 2026 Rates, Assets &amp; Work</a></li>
</ul>

<div class="cta-section">
<p><strong>Want step-by-step guidance on Canadian disability credits and benefits?</strong></p>
<p>The Canadian Government Benefits Guide walks through federal and provincial disability benefits, credits and application steps. $29 CAD.</p>
<a href="/ebooks/government-benefits-guide/" class="cta-button">Get the Canadian Government Benefits Guide — $29 CAD</a>
</div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const dtcRetroactiveAdjustmentCanadaPost = batchPost({
  date: D,
  category: "Government Benefits",
  categorySlug: "government-benefits",
  subcategory: "disability",
  slug: "dtc-retroactive-adjustment-canada",
  title: "Claiming the Disability Tax Credit Retroactively (10 Years)",
  excerpt: "How to claim the Disability Tax Credit retroactively in Canada: adjusting up to 10 past tax years via T2201, Change my Return or T1-ADJ.",
  content,
});
