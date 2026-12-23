import { batchFooter, batchPost } from './types';

const D = '2026-12-23';
const HUB = '/category/insurance/auto-insurance/';
const IBC = 'https://www.ibc.ca/insurance-basics/auto/types-of-auto-coverage';
const FSRA = 'https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/how-save-auto-insurance';
const SGI = 'https://sgi.sk.ca/basic-auto-damage-insurance';
const ICBC = 'https://icbc.com/claims/crash-responsibility-fault/If-you-are-responsible';
const ICBC_NOT = 'https://icbc.com/claims/crash-responsibility-fault/if-you-are-not-responsible';
const MPI = 'https://www.mpi.mb.ca/basic-all-perils-coverage/';

const disclaimer = `General education, not a quote or insurance advice. Coverage definitions are from the Insurance Bureau of Canada's types-of-auto-coverage page, read December 23, 2026. FSRA's note that collision or comprehensive may not be cost-effective on a vehicle worth less than $2,000 is from FSRA's savings page, read the same day. SGI's actual-cash-value wording and $700 passenger deductible are from SGI's basic damage page. ICBC's statement that Collision pays your repairs when you are responsible, and that Basic Vehicle Damage pays up to $200,000 when you are not responsible, are from ICBC. MPI's Basic all-perils wording is from MPI. Vehicle values, deductibles, and premiums in the examples are labelled illustrations unless a cited page prints them. Confirm the declaration, the lender's insurance clause, and a current actual-cash-value estimate before you drop a coverage.`;

const content = `<div class="container">

    <div class="hook">
        Collision and comprehensive both repair your car, and they repair different events. <span class="highlight">Collision pays when you hit something or roll over. Comprehensive pays for theft, fire, hail, vandalism, and other non-collision losses.</span> The coverage map sits in the <a href="${HUB}">auto insurance hub</a>.
    </div>

    <p>The Insurance Bureau of Canada says collision or upset coverage pays for damage caused by a collision with another object or vehicle, or if the vehicle rolls over. Comprehensive includes all perils except collision, upset, and theft by a person who lives with you or repairs the car. FSRA says optional collision or comprehensive may not be cost-effective on a vehicle worth less than $2,000.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>IBC treats collision, specified perils, comprehensive, and all perils as additional coverages. They are similar across Canada, and the policy wording still controls.</li>
            <li>Specified perils is a named list: fire, theft, hail, windstorm, rising water, and the other perils IBC prints. It is narrower than comprehensive.</li>
            <li>All perils combines collision and comprehensive, and IBC says it also covers theft by someone in the household or hired to drive.</li>
            <li>A lease or loan often requires collision and comprehensive even when the province does not. Dropping them can breach the contract.</li>
            <li>The break-even test is the premium you save versus the actual cash value you would have to replace, after the deductible.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: IBC's collision, comprehensive, specified perils, and all perils definitions, set beside FSRA's $2,000 vehicle note and a labelled break-even test against actual cash value, deductible, and the premium you would save.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#defs">What do collision and comprehensive cover?</a></li>
            <li><a href="#narrow">How do specified perils and all perils differ?</a></li>
            <li><a href="#deduct">How does the deductible change a claim?</a></li>
            <li><a href="#lender">What if the car is financed or leased?</a></li>
            <li><a href="#drop">When can you drop coverage?</a></li>
            <li><a href="#examples">Worked break-even examples</a></li>
            <li><a href="#province">Provincial differences</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="defs">What is the difference between comprehensive and collision?</h2>
    <p>Collision is crash and upset. Comprehensive is almost everything else that happens to the car. <a href="${IBC}">IBC</a> gives collision examples such as a parking-garage door closing on the car, or sliding off an icy road. It says theft is not a collision loss. Comprehensive examples include flying debris and vandalism.</p>
    <p>IBC also says that if the car is leased or financed, collision is likely a mandatory requirement of the lender. If you own the car, you may decide not to buy collision. If the insurer writes the car off, the amount you receive is listed on the policy. Property stolen from the car may be a home, condo, or tenant claim instead.</p>
    <p>Comprehensive excludes collision, upset, and damage caused by theft by a person who resides with you or who repairs the car. That household-theft exclusion is why all perils exists as a wider package. Read the exclusion before you assume a family member's unauthorized use is covered.</p>

    <div class="table-wrapper">
        <table>
            <caption>IBC physical-damage coverages, page read December 23, 2026</caption>
            <thead>
                <tr><th>Coverage</th><th>What IBC says it pays</th><th>What it leaves out</th></tr>
            </thead>
            <tbody>
                <tr><td>Collision or upset</td><td>Collision with another object or vehicle, or rollover</td><td>Theft and other non-collision losses</td></tr>
                <tr><td>Specified perils</td><td>Named perils such as fire, theft, hail, windstorm, rising water</td><td>Perils not on the list, including collision</td></tr>
                <tr class="highlight-row"><td>Comprehensive</td><td>All perils except collision, upset, and certain household or repairer theft</td><td>Collision and upset</td></tr>
                <tr><td>All perils</td><td>All causes except listed exclusions, including some household theft</td><td>The exclusions printed in the policy</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table follows IBC's headings. A provincial owner's policy can use slightly different words. Ontario, Alberta, and the public insurers each have their own form. Ask for the form name on the declaration.</p>

    <h2 id="narrow">When is specified perils enough, and when is all perils the package?</h2>
    <p>Specified perils is enough only if you can live without vandalism, glass, and collision, and the named list matches the risks you actually face. IBC's specified-perils list includes earthquake, explosion, fire, hail, lightning, riot, rising water, theft, windstorm, and falling aircraft or a transporting conveyance. It does not include collision.</p>
    <p>All perils is the wide package. IBC says it responds to all causes of loss except listed exclusions, and that it covers theft or use by someone else in the household or someone hired to drive. One deductible often applies. Price all perils against buying collision and comprehensive separately. The cheaper package is not automatically the wider one.</p>
    <p>A driver who parks on the street in a hail city and never drives far may care more about comprehensive than collision. A driver who commutes on icy highways may care more about collision. The split is a risk choice, not a slogan.</p>

    <h2 id="deduct">How do deductibles change the claim math?</h2>
    <p>You pay the deductible first. The insurer pays the rest, up to the settlement basis on the policy. <a href="${FSRA}">FSRA</a> says raising deductibles means you contribute more toward a loss, and it can mean a lower premium. SGI says the deductible is the amount you pay before basic plate insurance covers the rest, and most passenger vehicles have a $700 deductible.</p>
    <p>A higher deductible is a self-insurance slice. If you cannot write a cheque for that slice, the lower premium is not a saving. If you can, and claims are rare, the higher deductible can be rational. Price both deductibles on the same coverage, not on a thinner policy.</p>

    <div class="example-box">
        <strong>Example: illustration comprehensive claim, hail, $4,800 damage, $500 deductible</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration repair</span><span>$4,800</span></div>
            <div class="line"><span>Illustration deductible</span><span>$500</span></div>
            <div class="line total"><span>Illustration insurer payment</span><span>$4,300</span></div>
        </div>
        <p>The $4,800 and $500 are illustrations. Hail is on IBC's specified-perils list and is typically a comprehensive or specified-perils loss, not a collision loss. If you dropped comprehensive, the $4,800 is yours.</p>
    </div>

    <h2 id="lender">What do lenders and lessors require?</h2>
    <p>They usually require physical-damage coverage so their collateral stays insured. IBC says collision is likely mandatory if the car is leased or financed. The loan or lease is the document. A provincial minimum policy does not override it.</p>
    <p>If you drop collision while a loan is outstanding, the lender can force-place insurance and add the cost to the loan. Force-placed coverage often protects the lender more than you. Read the insurance clause before you call the insurer to delete a coverage.</p>
    <p>A total loss on a financed car can leave a shortfall between actual cash value and the loan balance. That shortfall is the gap-insurance decision, covered in the OPCF 43 guide. Dropping collision does not erase the loan.</p>

    <h2 id="drop">When does dropping collision or comprehensive make sense?</h2>
    <p>When you own the car, no contract requires the coverage, and you can replace the car from cash if it is stolen or written off. <a href="${FSRA}">FSRA</a> says it may not be cost-effective to keep optional collision or comprehensive on a vehicle worth less than $2,000, because a claim would not substantially exceed the deductible.</p>
    <p>The $2,000 figure is FSRA's example, not a national cutoff. A $3,500 car can still be a bad candidate for expensive collision coverage if the premium is a large share of the car's value. A $12,000 car that you cannot replace is a poor candidate for dropping coverage, even if the premium feels high.</p>
    <p>SGI settles vehicle damage at actual cash value: market value compared with similar vehicles, equipment, mileage, and condition. A write-off cheque is not the price of a new car. If you need replacement cost, that is a depreciation-waiver endorsement on a newer car, not a reason to keep collision on a 15-year-old car.</p>

    <div class="flowchart">
        <div class="flow-node decision">Is the car financed or leased?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: keep the coverages the contract requires.</div>
            <div class="flow-node result">No: compare premium saved with cash needed to replace the car.</div>
        </div>
    </div>
    <p>The flowchart stops at the contract. After that, the break-even examples do the arithmetic.</p>

    <h2 id="examples">How does the break-even test work?</h2>
    <p>Add the annual premium for the coverage. Divide the car's actual cash value, minus the deductible, by that premium. The result is how many claim-free years it takes for the premium to equal one total loss. If you cannot fund the total loss, the years-to-break-even number is not permission to drop the coverage.</p>

    <div class="example-box">
        <strong>Example: illustration car worth $2,000, illustration collision premium $420, deductible $1,000</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration actual cash value</span><span>$2,000</span></div>
            <div class="line"><span>Illustration deductible</span><span>$1,000</span></div>
            <div class="line"><span>Most a collision claim would pay</span><span>$1,000</span></div>
            <div class="line"><span>Illustration annual collision premium</span><span>$420</span></div>
            <div class="line total"><span>Years of premium to equal one maximum claim</span><span>About 2.4 years</span></div>
        </div>
        <p>FSRA's under-$2,000 note is the regulatory hook. The $420 premium and $1,000 deductible are illustrations. After 2.4 claim-free years you have paid $1,000 in premium, equal to the most a claim would pay. If you can replace a $2,000 car from savings, dropping collision is the FSRA-style trade. If you cannot, keep it.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration car worth $18,000, illustration comprehensive premium $280</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration actual cash value</span><span>$18,000</span></div>
            <div class="line"><span>Illustration deductible</span><span>$500</span></div>
            <div class="line"><span>Most a theft claim would pay</span><span>$17,500</span></div>
            <div class="line"><span>Illustration annual comprehensive premium</span><span>$280</span></div>
            <div class="line total"><span>Years of premium to equal one theft cheque</span><span>About 62 years</span></div>
        </div>
        <p>Theft is a comprehensive or specified-perils loss on IBC's page. The dollars are illustrations. Sixty-two years of premium equalling one theft is why comprehensive is often kept even when collision is dropped on an older car. Confirm the actual cash value with a local valuation, not with this example.</p>
    </div>

    <div class="example-box">
        <strong>Example: drop collision, keep comprehensive, illustration savings $510 a year</strong>
        <p>An owned car, no lender, illustration collision premium $510, illustration comprehensive premium $240. Dropping collision saves $510. Keeping comprehensive still covers theft, fire, and hail. If the car is written off in an at-fault crash, you replace it yourself. <a href="${ICBC}">ICBC</a> says Collision pays your repairs even if you are 100 percent responsible. Without Collision, that repair is yours. The $510 is an illustration, not a quote.</p>
    </div>

    <h2 id="province">How do the provinces differ?</h2>
    <p>The physical-damage names are similar. Who sells them is not. In B.C., <a href="${ICBC_NOT}">ICBC</a> says Basic Vehicle Damage pays repairs up to $200,000 if you are not responsible for a crash in B.C., and Collision is optional for at-fault damage. In Saskatchewan, basic plate insurance already includes collision damage subject to the deductible. In Manitoba, <a href="${MPI}">MPI</a> says Basic all-perils coverage insures the vehicle against accidental loss or damage, including collision, upset, vandalism, theft, hail, and fire. In Ontario and Alberta, collision and comprehensive are optional add-ons to a private policy.</p>
    <p>That is why "drop collision" is not the same sentence in Regina and Toronto. In Saskatchewan you may be talking about an extension policy that lowers a deductible, not about deleting collision entirely. Read the public insurer's page for the plate, then the optional quote.</p>
    <p>Direct compensation in Ontario can pay your car when you are not at fault, even without collision, subject to the DCPD rules. Collision is what pays when you are at fault. Dropping collision in Ontario is a decision about at-fault and single-vehicle crashes, not about every crash.</p>

    <div class="table-wrapper">
        <table>
            <caption>Where physical damage sits, using pages already cited on this site's province map</caption>
            <thead>
                <tr><th>Place</th><th>Basic physical damage</th><th>What "drop collision" usually means</th></tr>
            </thead>
            <tbody>
                <tr><td>Ontario, Alberta, Atlantic private markets</td><td>Optional collision and comprehensive</td><td>Delete the optional coverage if no lender requires it</td></tr>
                <tr><td>British Columbia</td><td>Basic Vehicle Damage if not responsible; Collision optional</td><td>Decline optional Collision; keep the not-at-fault basic cover</td></tr>
                <tr><td>Saskatchewan</td><td>Basic plate includes collision subject to deductible</td><td>Usually a deductible choice, not a full delete</td></tr>
                <tr><td>Manitoba</td><td>Basic Autopac includes broad physical damage</td><td>Read MPI's deductible options before you assume a delete exists</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="mistakes">Which mistakes show up at claim time?</h2>
    <p>The usual mistakes are dropping the wrong coverage, ignoring a lender, and treating purchase price as the write-off cheque.</p>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <ul>
            <li>Dropping comprehensive because you "never crash." Theft and hail are not crashes.</li>
            <li>Dropping collision on a leased car. The lessor can treat that as a default.</li>
            <li>Using the purchase price as the claim value. SGI and most policies pay actual cash value unless a waiver endorsement applies.</li>
            <li>Raising the deductible above the cash you can pay this month.</li>
            <li>Assuming glass is always comprehensive. Read the form. Some policies put glass under a separate deductible.</li>
        </ul>
    </div>

    <ul class="checklist">
        <li>Copy the actual cash value from a current valuation, not from the loan balance.</li>
        <li>Copy both deductibles from the declaration.</li>
        <li>Copy the annual premium for collision and for comprehensive separately.</li>
        <li>Read the loan or lease insurance clause.</li>
        <li>Ask whether glass, rental, and waiver endorsements sit on the coverage you plan to drop.</li>
        <li>Keep comprehensive if theft or hail would force a car you cannot replace.</li>
        <li>Revisit the choice when the car's value falls through FSRA's $2,000 example, or through your own replacement number.</li>
    </ul>

    <div class="example-box">
        <strong>Script: what to ask at renewal</strong>
        <p>"What is the annual premium for collision, and for comprehensive, on this car? What are the deductibles? If I drop collision and keep comprehensive, what premium remains? Does my lender require both? If the car is written off, do you pay actual cash value?" Write the answers next to the declaration.</p>
    </div>

    <p>A broker can price the drop. A lender can refuse it. This page does not recommend a deductible. For a new car, read the depreciation-waiver guide before you assume actual cash value is the only settlement. For a crash, fault still decides which coverage is asked to pay.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does comprehensive cover a collision?</h3>
    <p>No. IBC says comprehensive includes all perils except collision, upset, and certain theft by a household member or repairer. Collision is the crash coverage.</p>
    <h3>Does collision cover theft?</h3>
    <p>No. IBC says non-collision damage, such as theft, is not covered by collision. Theft sits under comprehensive, specified perils, or all perils.</p>
    <h3>What is specified perils coverage?</h3>
    <p>It pays only for the perils named in the policy. IBC's list includes fire, theft, hail, windstorm, rising water, and several others. It is narrower than comprehensive.</p>
    <h3>What is all perils coverage?</h3>
    <p>IBC describes it as coverage for all causes of loss except listed exclusions, including some household theft that comprehensive excludes. It is usually collision and comprehensive in one package.</p>
    <h3>When does FSRA say collision may not be worth it?</h3>
    <p>FSRA says optional collision or comprehensive may not be cost-effective on a vehicle worth less than $2,000, because a claim would not substantially exceed the deductible.</p>
    <h3>Can I drop collision on a financed car?</h3>
    <p>Usually not without the lender's consent. IBC says collision is likely a mandatory requirement if the car is leased or financed. Read the contract.</p>
    <h3>Does a write-off pay what I paid for the car?</h3>
    <p>Not unless a waiver endorsement applies. SGI says basic coverage is actual cash value. IBC says the write-off amount is listed on the policy. Depreciation is the gap.</p>
    <h3>Should I drop comprehensive on an old car?</h3>
    <p>Only if you can replace the car after theft, fire, or hail. Comprehensive is often cheaper than collision. Price it separately before you delete both.</p>
    <p>A newer financed car raises a different total-loss question in <a href="/blog/gap-insurance-and-depreciation-waiver-canada/">gap insurance versus a depreciation waiver</a>. Fault still decides who pays in <a href="/blog/at-fault-accident-car-insurance-canada/">fault determination after a crash</a>. Deductible shopping sits in <a href="/blog/lower-car-insurance-canada/">how to lower car insurance</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${IBC}">Insurance Bureau of Canada: Types of auto coverage</a>, reviewed December 23, 2026</li>
        <li><a href="${FSRA}">FSRA: How to save on auto insurance</a>, $2,000 vehicle note and deductibles, reviewed December 23, 2026</li>
        <li><a href="${SGI}">SGI: Basic auto damage insurance</a>, actual cash value and $700 deductible, reviewed December 23, 2026</li>
        <li><a href="${ICBC}">ICBC: If you are responsible</a>, Collision coverage, reviewed December 23, 2026</li>
        <li><a href="${ICBC_NOT}">ICBC: If you are not responsible</a>, Basic Vehicle Damage up to $200,000, reviewed December 23, 2026</li>
        <li><a href="${MPI}">MPI: Basic all-perils coverage</a>, reviewed December 23, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/gap-insurance-and-depreciation-waiver-canada/">Gap insurance versus OPCF 43</a></li>
        <li><a href="/blog/at-fault-accident-car-insurance-canada/">Fault determination after a crash</a></li>
        <li><a href="/blog/lower-car-insurance-canada/">How to lower car insurance</a></li>
        <li><a href="/blog/car-insurance-by-province-canada/">Car insurance by province</a></li>
        <li><a href="/blog/direct-compensation-property-damage-ontario/">Direct compensation in Ontario</a></li>
        <li><a href="/blog/car-loan-vs-lease-canada/">Car loan versus lease</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Dropping a coverage is a cash decision. The rest of the policy still has to fit the household.</strong></p>
        <p>The Canadian Insurance Guide covers car, home, health and disability coverage, with checklists for renewal. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const comprehensiveVsCollisionCarInsuranceCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'auto-insurance',
  slug: 'comprehensive-vs-collision-car-insurance-canada',
  title: 'Comprehensive vs Collision Car Insurance in Canada',
  excerpt:
    'Collision pays for a crash or rollover. Comprehensive pays for theft, fire, hail and vandalism. FSRA flags cars worth less than $2,000. Price each cover.',
  content,
});
