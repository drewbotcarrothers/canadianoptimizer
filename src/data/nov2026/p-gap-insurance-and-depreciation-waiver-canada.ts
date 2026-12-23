import { batchFooter, batchPost } from './types';

const D = '2026-12-23';
const HUB = '/category/insurance/auto-insurance/';
const OPCF = 'https://www.fsrao.ca/opcf-43-removing-depreciation-deduction';
const FORM = 'https://www.fsrao.ca/media/14976/download';
const FORMS = 'https://www.fsrao.ca/opcf-43a-removing-depreciation-deduction-specified-lessees';
const SEF = 'https://www.alberta.ca/system/files/custom_downloaded_images/insurance-automobile-endorsement-sef-43r.pdf';
const SEFL = 'https://www.alberta.ca/system/files/custom_downloaded_images/insurance-automobile-endorsement-sef-43r%28l%29.pdf';
const AB = 'https://www.alberta.ca/automobile-insurance';
const IBC = 'https://www.ibc.ca/insurance-basics/auto/types-of-auto-coverage';
const SGI = 'https://sgi.sk.ca/basic-auto-damage-insurance';

const disclaimer = `General education, not insurance, lending or legal advice. OPCF 43 terms are from FSRA form AF-074E (2026) and the FSRA form page last updated February 1, 2026, read December 23, 2026. Alberta SEF 43R and SEF 43R(L) terms are from the Superintendent's forms effective January 1, 2022. IBC's note that a write-off amount is listed on the policy, and SGI's actual-cash-value wording, are from those pages. Loan balances, purchase prices, and actual cash values in the examples are labelled illustrations. The OPCF 43 form leaves the month window blank for the policy to fill in. Confirm the certificate, the bill of sale, and the loan payout before you cancel an endorsement or a dealer product.`;

const content = `<div class="container">

    <div class="hook">
        A new car can be written off while the loan is still larger than the insurance cheque. <span class="highlight">OPCF 43 removes depreciation from the settlement. Gap insurance pays a loan shortfall. They solve different holes.</span> The car-coverage map is in the <a href="${HUB}">auto insurance hub</a>.
    </div>

    <p>FSRA describes OPCF 43 as the endorsement that removes the insurer's right to deduct depreciation if the vehicle is a total loss. The 2026 form pays the lowest of purchase price, manufacturer's list price, or the cost of a new replacement, including taxes. A dealer gap product is a separate contract that looks at what you owe. Actual cash value is what SGI says basic coverage pays without such a waiver.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Without a waiver, a total loss is usually settled at actual cash value, less the deductible. IBC says the write-off amount is listed on the policy.</li>
            <li>OPCF 43 requires you to be the original purchaser of a vehicle that was new at delivery. The month window is filled in on the policy. The form itself leaves that number blank.</li>
            <li>The endorsement excludes tires, batteries, and betterment from prior unrepaired damage. The deductible still applies.</li>
            <li>Alberta's equivalent is SEF 43R, effective January 1, 2022, with a lessee form SEF 43R(L). Ontario also has OPCF 43A for specified lessees.</li>
            <li>Gap insurance can still matter after OPCF 43 if you financed tax, fees, negative equity, or add-ons that the endorsement does not pay.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FSRA's OPCF 43 settlement formula and Alberta's SEF 43R, set beside a labelled financed-car shortfall that separates actual cash value, the waiver cheque, and the loan balance gap insurance is asked to fill.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#acv">What does actual cash value pay?</a></li>
            <li><a href="#opcf">What does OPCF 43 pay?</a></li>
            <li><a href="#gap">What does gap insurance pay?</a></li>
            <li><a href="#who">Who qualifies, and for how long?</a></li>
            <li><a href="#example">Worked shortfall example</a></li>
            <li><a href="#cancel">Cancellation and refunds</a></li>
            <li><a href="#decide">Decision framework</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="acv">What does a total-loss cheque pay without a waiver?</h2>
    <p>Usually actual cash value, less the deductible. <a href="${SGI}">SGI</a> says the vehicle is covered for actual cash value: market value compared with similar vehicles, equipment, mileage, and condition. <a href="${IBC}">IBC</a> says that if the insurer writes the car off, the amount you receive is listed on the policy. Neither sentence is the loan balance, and neither is the sticker price.</p>
    <p>Depreciation starts when the car is delivered. A car bought for an illustration $48,000 can be worth less a year later. If the loan was long and the down payment was small, the loan can still be near the purchase price. The insurance cheque and the loan payout then do not match. That mismatch is the problem this page prices.</p>
    <p>Collision or all perils is what triggers the physical-damage settlement after an at-fault crash. Direct compensation can settle a not-at-fault Ontario loss. OPCF 43 sits on top of those coverages. Without the underlying coverage, there is no settlement for the waiver to improve.</p>

    <h2 id="opcf">What does OPCF 43 actually pay in Ontario?</h2>
    <p>It removes the insurer's right to deduct depreciation, then caps the payment. <a href="${OPCF}">FSRA's OPCF 43 page</a>, last updated February 1, 2026, says the endorsement removes the insurer's right to deduct depreciation in the event of a total loss. Form AF-074 is the approved form.</p>
    <p><a href="${FORM}">The 2026 OPCF 43 form</a> says the most the insurer will pay is the lowest of three amounts, including taxes: the actual purchase price of the automobile and its equipment; the manufacturer's suggested list price on the original purchase date; or the cost of replacing the automobile with a new automobile of the same make and model, similarly equipped. The deductible on the certificate still applies.</p>
    <p>If a Direct Compensation property-damage payment is less than the OPCF 43 amount, and you have not elected out of DCPD, the endorsement can pay the difference, but only if you have All Perils or Collision or Upset. The DCPD deductible is not included in that top-up. Read that paragraph on the form before you assume DCPD alone pays replacement cost.</p>
    <p><a href="${FORMS}">FSRA's OPCF 43A page</a>, last updated February 1, 2026, is the specified-lessee form, Removing Depreciation Deduction for Specified Lessee(s). A lease needs the lessee form, not the owner form.</p>

    <h2 id="gap">How is dealer gap insurance different?</h2>
    <p>Gap insurance looks at the loan or lease. OPCF 43 looks at the car. Gap is usually sold by a dealer, a lender, or a separate insurer. It is designed to pay the difference between the auto insurer's settlement and the amount required to discharge the finance contract, subject to its own caps and exclusions.</p>
    <p>This page did not open a national statute that sets gap prices or refund formulas. Those terms are in the gap contract. Read the certificate: waiting period, maximum payout, whether negative equity is covered, and whether a missed payment is excluded. Do not treat a dealer brochure as the contract.</p>
    <p>If OPCF 43 pays close to the purchase price, the remaining gap is often the amount you financed above that price: taxes already in the endorsement's "including taxes" wording may be covered by OPCF 43, while unpaid interest, late fees, or a rolled-in old loan may not. Ask the gap insurer what it subtracts.</p>

    <div class="table-wrapper">
        <table>
            <caption>Three different cheques after a total loss, December 23, 2026</caption>
            <thead>
                <tr><th>Product</th><th>What it measures</th><th>What it does not do</th></tr>
            </thead>
            <tbody>
                <tr><td>Standard total-loss settlement</td><td>Actual cash value, less deductible</td><td>Does not pay the loan balance or replacement cost</td></tr>
                <tr class="highlight-row"><td>OPCF 43 or SEF 43R</td><td>Lowest of purchase price, list price, or new replacement, with taxes, less deductible</td><td>Does not pay tires, batteries, or a used car you did not buy new</td></tr>
                <tr><td>Gap insurance</td><td>Shortfall between the auto settlement and the finance payout, per the gap contract</td><td>Does not repair the car and does not replace OPCF 43</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="who">Who qualifies, and for how long?</h2>
    <p>On OPCF 43, you must be the original purchaser, and the automobile must be new at delivery. The loss must occur before the expiry of the policy in force within the number of months from delivery that the form leaves blank for the insurer to complete. Find that number on your certificate. Do not assume 24, 36, or 48 months.</p>
    <p>Alberta's <a href="${SEF}">SEF 43R</a>, effective January 1, 2022, uses the same original-purchaser test and a blank month window. On a total loss it pays the lesser of actual purchase price including taxes and manufacturer's suggested list price including taxes. <a href="${SEFL}">SEF 43R(L)</a> is the specified-lessee form. <a href="${AB}">Alberta.ca</a> lists both as approved standard endorsements.</p>
    <p>A used car fails the "new at delivery" test on these forms. A second owner cannot buy OPCF 43 as if the car were new. Gap products sometimes cover used vehicles. That is a contract question, not an OPCF 43 question.</p>
    <p>Eligibility windows are why the endorsement is a new-car product. Once the months expire, the policy returns to actual cash value unless a different endorsement applies. Calendar the expiry when you buy the car.</p>

    <h2 id="example">What does a financed shortfall look like?</h2>
    <p>It looks like three numbers: actual cash value, the waiver settlement, and the loan payout. Only the first two are insurance. The third is the lender.</p>

    <div class="example-box">
        <strong>Example: illustration new car, total loss in month 14, loan still open</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration purchase price, taxes included</span><span>$46,000</span></div>
            <div class="line"><span>Illustration manufacturer's list price</span><span>$45,200</span></div>
            <div class="line"><span>Illustration cost of a new replacement</span><span>$47,100</span></div>
            <div class="line"><span>OPCF 43 cap: lowest of the three</span><span>$45,200</span></div>
            <div class="line"><span>Illustration deductible</span><span>$1,000</span></div>
            <div class="line"><span>Illustration OPCF 43 cheque</span><span>$44,200</span></div>
            <div class="line"><span>Illustration actual cash value without waiver</span><span>$36,500</span></div>
            <div class="line"><span>Illustration ACV cheque after deductible</span><span>$35,500</span></div>
            <div class="line"><span>Illustration loan payout</span><span>$41,800</span></div>
            <div class="line total"><span>Shortfall after ACV cheque</span><span>$6,300</span></div>
            <div class="line total"><span>Shortfall after OPCF 43 cheque</span><span>$0, with $2,400 left over</span></div>
        </div>
        <p>Every dollar is an illustration. The OPCF 43 cap uses the form's "lowest of" rule. In this illustration the list price is lowest, so the waiver cheque is $45,200 minus the $1,000 deductible. The ACV cheque leaves a $6,300 hole against the loan. The waiver cheque covers the loan and leaves $2,400. Gap insurance would have been asked to fill the ACV hole. After OPCF 43, this illustration does not need gap. Change the loan to $47,000 and a hole returns even with the waiver.</p>
    </div>

    <div class="example-box">
        <strong>Example: negative equity rolled into the new loan</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration OPCF 43 cheque after deductible</span><span>$44,200</span></div>
            <div class="line"><span>Illustration loan payout, including old shortfall</span><span>$49,500</span></div>
            <div class="line total"><span>Hole gap insurance may be asked to fill</span><span>$5,300</span></div>
        </div>
        <p>OPCF 43 pays for the new car, not for the old loan you rolled in. Gap contracts often cap or exclude negative equity. Read that exclusion before you skip gap because you bought the waiver.</p>
    </div>

    <h2 id="cancel">Can you cancel, and do you get a refund?</h2>
    <p>Usually yes, under the policy or the gap contract, with a refund of unearned premium if the contract provides one. This page did not find a national statutory refund formula for dealer gap or for OPCF 43. Ask for the cancellation clause before you sign, and again when the loan is paid off or the month window ends.</p>
    <p>If you sell the car, the endorsement does not follow you to the next car unless the new policy adds it. If you refinance, tell both the auto insurer and the gap provider. A paid-out loan is the usual moment to cancel gap. Keeping gap after the loan is gone is paying for a shortfall that no longer exists.</p>
    <p>Ontario cancellation of an auto policy can carry a short-rate penalty if you cancel mid-term. FSRA's savings page says not to switch companies midway through the year, to avoid cancellation penalties. The same caution applies to deleting an endorsement mid-term: ask for the refund math in writing.</p>

    <h2 id="decide">When should you buy the waiver, gap, both, or neither?</h2>
    <p>Buy the waiver when the car is new, you are the original purchaser, and a total-loss cheque at actual cash value would not replace the car. Buy gap when the loan can exceed that cheque. Buy neither when you paid cash and can absorb depreciation.</p>

    <div class="table-wrapper">
        <table>
            <caption>Choose the product from the hole you actually have</caption>
            <thead>
                <tr><th>Situation</th><th>Likely fit</th><th>What you give up if you skip it</th></tr>
            </thead>
            <tbody>
                <tr><td>Cash purchase, new car, can replace it</td><td>Waiver optional</td><td>You self-insure depreciation</td></tr>
                <tr class="highlight-row"><td>Financed new car, small down payment</td><td>Waiver first, then gap if the loan still exceeds the waiver cap</td><td>A total loss can leave a loan with no car</td></tr>
                <tr><td>Lease</td><td>OPCF 43A or SEF 43R(L), plus any lease gap the lessor requires</td><td>The lease payout can exceed actual cash value</td></tr>
                <tr><td>Used car</td><td>OPCF 43 generally unavailable; price gap only if the contract allows</td><td>Actual cash value is the usual settlement</td></tr>
            </tbody>
        </table>
    </div>

    <div class="step-section">
        <div class="step"><div class="step-number">1</div><div class="step-title">Get the bill of sale</div><p>Purchase price, taxes, and delivery date. OPCF 43 uses those figures.</p></div>
        <div class="step"><div class="step-number">2</div><div class="step-title">Read the month window</div><p>The form leaves it blank. The certificate fills it in.</p></div>
        <div class="step"><div class="step-number">3</div><div class="step-title">Ask for the loan payout schedule</div><p>Compare it with the waiver cap at 12, 24, and 36 months.</p></div>
        <div class="step"><div class="step-number">4</div><div class="step-title">Read the gap exclusions</div><p>Negative equity, missed payments, and maximum payout.</p></div>
        <div class="step"><div class="step-number">5</div><div class="step-title">Calendar the expiry</div><p>When the waiver ends, decide whether gap or cash reserves replace it.</p></div>
    </div>

    <div class="warning-box">
        <strong>Watch out:</strong>
        <ul>
            <li>Buying gap at the dealer without asking whether OPCF 43 is already on the auto policy.</li>
            <li>Assuming the waiver lasts the whole loan. The month window can end first.</li>
            <li>Assuming the waiver pays the loan. It pays the car, up to the form's cap.</li>
            <li>Skipping Collision because you bought gap. Gap usually needs an auto settlement to exist.</li>
            <li>Using a used-car purchase as if it were "new at delivery."</li>
        </ul>
    </div>

    <ul class="checklist">
        <li>Confirm original purchaser and new-at-delivery status.</li>
        <li>Write down the month window from the certificate.</li>
        <li>Keep the bill of sale with the policy.</li>
        <li>Compare purchase price, list price, and replacement cost.</li>
        <li>Get the loan payout in writing.</li>
        <li>Read gap exclusions before you sign at delivery.</li>
        <li>Cancel gap when the loan is paid, if the contract allows.</li>
    </ul>

    <div class="example-box">
        <strong>Script: questions at delivery</strong>
        <p>"Is OPCF 43 or SEF 43R on this policy, and for how many months from delivery? What purchase price and list price will you use? Does the loan include negative equity? What does the gap contract exclude? What refund do I get if I cancel gap after the loan is paid?" Keep the written answers with the finance contract.</p>
    </div>

    <p>A broker prices the endorsement. The dealer prices gap. A lawyer is rarely needed unless a claim is denied. For whether to keep collision at all, use the comprehensive versus collision guide. For a crash, fault still decides which coverage opens the claim.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What is OPCF 43?</h3>
    <p>It is the Ontario endorsement that removes the insurer's right to deduct depreciation on a covered total loss. FSRA's form page describes that purpose. The 2026 form caps payment at the lowest of purchase price, list price, or new replacement cost, including taxes.</p>
    <h3>Is OPCF 43 the same as gap insurance?</h3>
    <p>No. OPCF 43 changes how the car is valued. Gap insurance addresses a finance shortfall. You can need one, both, or neither.</p>
    <h3>Does OPCF 43 pay the loan?</h3>
    <p>No. It pays a capped settlement for the automobile. If the loan payout is higher, the difference is a gap or a cash problem.</p>
    <h3>How long does OPCF 43 last?</h3>
    <p>For the number of months from delivery written on the policy. The approved form leaves that number blank. Read your certificate. Do not assume a standard term.</p>
    <h3>Can I buy OPCF 43 on a used car?</h3>
    <p>The form requires you to be the original purchaser and the automobile to be new at delivery. A used car fails that test.</p>
    <h3>What is SEF 43R?</h3>
    <p>Alberta's Limited Waiver of Depreciation endorsement, effective January 1, 2022. On a total loss it pays the lesser of purchase price and list price, including taxes. SEF 43R(L) is the lessee form.</p>
    <h3>Does the deductible still apply?</h3>
    <p>Yes. The OPCF 43 form says the coverage is subject to the deductible on the certificate.</p>
    <h3>Can I cancel gap insurance?</h3>
    <p>Usually under the gap contract. This page found no national refund formula. Ask for the cancellation and refund clause, especially after the loan is paid.</p>
    <p>The coverage that pays the write-off is <a href="/blog/comprehensive-vs-collision-car-insurance-canada/">comprehensive versus collision</a>. Loan versus lease cash flow is <a href="/blog/car-loan-vs-lease-canada/">car loan versus lease</a>. Fault after the crash is <a href="/blog/at-fault-accident-car-insurance-canada/">fault determination</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OPCF}">FSRA: OPCF 43 Removing Depreciation Deduction</a>, last update February 1, 2026, reviewed December 23, 2026</li>
        <li><a href="${FORM}">FSRA form AF-074E (2026), OPCF 43</a>, reviewed December 23, 2026</li>
        <li><a href="${FORMS}">FSRA: OPCF 43A Removing Depreciation Deduction for Specified Lessee(s)</a>, last update February 1, 2026, reviewed December 23, 2026</li>
        <li><a href="${SEF}">Alberta SEF 43R Limited Waiver of Depreciation</a>, effective January 1, 2022, reviewed December 23, 2026</li>
        <li><a href="${SEFL}">Alberta SEF 43R(L) Specified Lessee waiver</a>, effective January 1, 2022, reviewed December 23, 2026</li>
        <li><a href="${AB}">Alberta.ca: Automobile insurance endorsements</a>, reviewed December 23, 2026</li>
        <li><a href="${IBC}">Insurance Bureau of Canada: Types of auto coverage</a>, reviewed December 23, 2026</li>
        <li><a href="${SGI}">SGI: Basic auto damage insurance, actual cash value</a>, reviewed December 23, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/comprehensive-vs-collision-car-insurance-canada/">Comprehensive versus collision</a></li>
        <li><a href="/blog/car-loan-vs-lease-canada/">Car loan versus lease</a></li>
        <li><a href="/blog/at-fault-accident-car-insurance-canada/">Fault determination after a crash</a></li>
        <li><a href="/blog/car-insurance-by-province-canada/">Car insurance by province</a></li>
        <li><a href="/blog/lower-car-insurance-canada/">How to lower car insurance</a></li>
        <li><a href="/blog/direct-compensation-property-damage-ontario/">Direct compensation in Ontario</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A waiver values the car. The loan is a second contract.</strong></p>
        <p>The Canadian Insurance Guide covers car coverage beside the household's other policies, and what to read before you decline an endorsement. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const gapInsuranceAndDepreciationWaiverCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'auto-insurance',
  slug: 'gap-insurance-and-depreciation-waiver-canada',
  title: 'Gap Insurance vs OPCF 43 Depreciation Waiver in Canada',
  excerpt:
    'OPCF 43 pays a capped replacement settlement on a new car. Gap insurance fills a loan shortfall. Read the month window on the certificate first.',
  content,
});
