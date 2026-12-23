import { batchFooter, batchPost } from './types';

const D = '2026-12-23';
const HUB = '/category/insurance/auto-insurance/';
const FDR = 'https://www.ontario.ca/laws/regulation/900668';
const DCPD = 'https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/what-standard-auto-insurance-policy';
const GAA = 'https://gaa.qc.ca/en/direct-compensation-agreement/at-a-glance/';
const ICBC = 'https://icbc.com/enhanced-care-overview';
const ICBC_AT = 'https://icbc.com/claims/crash-responsibility-fault/If-you-are-responsible';
const ICBC_NOT = 'https://icbc.com/claims/crash-responsibility-fault/if-you-are-not-responsible';
const SGI = 'https://sgi.sk.ca/basic-auto-damage-insurance';
const MPI = 'https://www.mpi.mb.ca/whos-at-fault/';
const IBC = 'https://www.ibc.ca/insurance-basics/auto/types-of-auto-coverage';

const disclaimer = `General education, not legal or insurance advice. Ontario fault rules are from Regulation 668, e-Laws currency date December 9, 2026. Quebec Direct Compensation Agreement points are from the GAA page. ICBC Enhanced Care figures are from ICBC pages read December 23, 2026, including the $122,500 income-replacement ceiling and the statement that fault still affects records and premiums. SGI's $700 passenger-vehicle deductible and MPI's five-level Driver Safety Rating move are from those insurers' pages. Repair and premium examples use labelled illustration dollars. Confirm the current page, the adjuster's letter, and your declaration before you pay a repair yourself or accept a fault finding.`;

const content = `<div class="container">

    <div class="hook">
        After a crash, "who pays" and "who is at fault" are not the same question in every province. <span class="highlight">Ontario uses Fault Determination Rules. Quebec uses the Direct Compensation Agreement. B.C. pays injury benefits regardless of fault, and still records fault.</span> The province map is in the <a href="${HUB}">auto insurance hub</a>.
    </div>

    <p>Ontario Regulation 668 requires an insurer to set fault with the Fault Determination Rules, including 100 percent fault for the driver who rear-ends another vehicle in the same lane. Quebec's Direct Compensation Agreement has each driver paid by their own insurer. ICBC Enhanced Care gives injury benefits regardless of fault, and ICBC still determines responsibility because it can affect records and premiums.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Ontario fault for property damage is a regulation, not a negotiation. If no rule fits, ordinary rules of law apply.</li>
            <li>Quebec's DCA applies to a collision in Quebec between at least two identified vehicles. It does not apply to a hit and run or a collision with a tree or post.</li>
            <li>ICBC Enhanced Care started May 1, 2021. Injury benefits are available regardless of who is responsible. Fault still matters for premiums and vehicle damage.</li>
            <li>SGI says most passenger vehicles on basic plate insurance have a $700 deductible, and you pay it if you are responsible. MPI says an at-fault collision moves you down five levels on the Driver Safety Rating.</li>
            <li>Paying a small repair yourself can make sense when the repair is near the deductible. It does not erase a duty to report where the policy or the law requires a report.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: Ontario Regulation 668, Quebec's Direct Compensation Agreement, ICBC Enhanced Care, and SGI and MPI fault pages, set beside a labelled pay-or-claim example that uses only deductibles and fines those pages print.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#ontario">How does Ontario decide fault?</a></li>
            <li><a href="#quebec">How does Quebec's DCA work?</a></li>
            <li><a href="#bc">Does fault still matter in B.C.?</a></li>
            <li><a href="#prairies">What do SGI and MPI do?</a></li>
            <li><a href="#record">How does an at-fault claim affect premiums?</a></li>
            <li><a href="#forgive">What is accident forgiveness?</a></li>
            <li><a href="#pay">When does paying yourself beat a claim?</a></li>
            <li><a href="#examples">Worked examples</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="ontario">How does Ontario decide who is at fault?</h2>
    <p>The insurer applies the Fault Determination Rules. <a href="${FDR}">Regulation 668</a> says an insurer shall determine the degree of fault of its insured for loss or damage arising from the use or operation of an automobile in accordance with these rules. Fault is determined without reference to weather, road conditions, visibility, or the actions of pedestrians, and without reference to where on the car the contact happened.</p>
    <p>If more than one rule applies, the rule that attributes the least fault to the insured is the only rule that applies. If two rules apply and one says 100 percent and the other says not at fault, the insured is deemed 50 percent at fault. If the incident is not described, or information is insufficient, ordinary rules of law apply.</p>
    <p>Section 6 is the rear-end rule. When automobile A is struck from the rear by automobile B, both travelling in the same direction and the same lane, and A is stopped or moving forward, A is not at fault and B is 100 percent at fault. The same 100 percent result applies when A is turning into a side road or entering a parking place.</p>
    <p>Ontario direct compensation then pays your car from your own insurer, based on the degree you were not at fault. That mechanism is covered in the DCPD guide. <a href="${DCPD}">FSRA's standard-policy page</a> is the consumer description of what a standard Ontario policy includes. Fault still feeds the rating. A not-at-fault finding is not a promise that the premium will never move, but an at-fault finding is the one that usually does.</p>

    <div class="table-wrapper">
        <table>
            <caption>Ontario Fault Determination Rules: three patterns from Regulation 668, read December 23, 2026</caption>
            <thead>
                <tr><th>Pattern</th><th>Who the rule names</th><th>Fault result on the regulation</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Rear-end, same lane, A stopped or moving forward</td><td>B strikes A from behind</td><td>A not at fault; B 100 percent</td></tr>
                <tr><td>Two rules conflict, one 100 percent and one not at fault</td><td>Same insured</td><td>Deemed 50 percent</td></tr>
                <tr><td>Incident not described, or facts insufficient</td><td>Either driver</td><td>Ordinary rules of law</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a reading of the regulation, not a finding on your crash. Diagrams in the regulation are illustrative. The words of the section control.</p>

    <h2 id="quebec">How does fault work in Quebec?</h2>
    <p>For property damage, each driver is paid by their own insurer under the Direct Compensation Agreement. <a href="${GAA}">The GAA page</a> says the DCA is binding on the insurers that use it. Liability is established with the Driver's Fault Chart. The agreement applies when a collision occurs in Quebec between at least two vehicles whose owners are identified.</p>
    <p>The GAA lists examples where the DCA does not apply: a collision in the United States, a hit and run, and a collision with a tree or post. If you are at fault, you are compensated only if the policy covers collision, and you pay the deductible. If you are not at fault, you are compensated even without collision coverage, and you do not pay a deductible.</p>
    <p>Bodily injury in Quebec is the SAAQ public plan, on a no-fault basis. That is a different contract from the DCA. A Quebec driver can be paid for injury by the SAAQ and still have a fault finding on the property-damage file. Do not mix the two letters.</p>

    <h2 id="bc">Does fault still matter under ICBC Enhanced Care?</h2>
    <p>Yes, for records, premiums, and vehicle damage. No, for basic injury benefits. <a href="${ICBC}">ICBC's Enhanced Care overview</a> says anyone injured in a crash has access to Enhanced Accident Benefits regardless of who is responsible. It also says ICBC still determines responsibility, which can affect driver records and insurance premiums, and that people who cause crashes are held accountable through higher rates.</p>
    <p>The same overview says Enhanced Care launched on May 1, 2021. Income replacement can pay up to 90 percent of net income based on a maximum gross income of up to $122,500. Catastrophic permanent impairment compensation is up to approximately $313,918, with rates current as of April 2026 and adjusted each April 1. Pre-approved treatment runs for the first 12 weeks.</p>
    <p><a href="${ICBC_AT}">ICBC's "if you are responsible" page</a> says that if you are 100 percent responsible, the other party's Basic Vehicle Damage coverage pays their repairs, and your Collision coverage pays yours if you bought it, subject to a deductible. <a href="${ICBC_NOT}">The not-responsible page</a> says Basic Vehicle Damage pays your repairs up to $200,000 if you are not responsible for a crash in B.C., and that the claim will not impact premiums because you were not responsible. One ICBC page still prints a $119,000 income figure. This article uses the $122,500 figure on the Enhanced Care overview and the responsible-driver page, and notes the conflict so a reader can re-open both pages.</p>

    <h2 id="prairies">How do SGI and MPI treat fault?</h2>
    <p>Both public insurers still assign responsibility, and the deductible follows that finding. <a href="${SGI}">SGI's basic damage page</a> says most vehicles with basic plate insurance have a $700 deductible. If you are responsible, you pay the deductible. If you are not responsible and the other vehicle is identified, you do not. If both drivers are equally responsible, you pay half. Theft, vandalism, hail, animal collisions, and single-vehicle collisions still carry the full deductible because there is no other party to collect from. SGI also notes that deductibles on basic plate insurance increase on January 1, 2027.</p>
    <p>SGI's page says plate insurance covers the vehicle at actual cash value. Basic liability is $200,000. Injury coverage is no-fault unless the resident chose tort. Fault still decides the deductible on the metal.</p>
    <p><a href="${MPI}">MPI's who's-at-fault page</a> says adjusters try to settle the way a court would, using The Highway Traffic Act. If the other driver was 100 percent at fault, you get back 100 percent of your deductible from that driver's liability coverage. If the other driver was 25 percent at fault, you get back 25 percent. An at-fault collision moves you down five levels on the Driver Safety Rating. You can buy back a claim so it does not hurt the rating, though it still appears on the abstract. MPI says icy-road rear-ends are still the following driver's fault, because drivers must adjust for conditions.</p>

    <div class="table-wrapper">
        <table>
            <caption>Who decides fault, and what the cited page says it changes, December 23, 2026</caption>
            <thead>
                <tr><th>System</th><th>Fault tool</th><th>Injury benefits</th><th>What fault still changes</th></tr>
            </thead>
            <tbody>
                <tr><td>Ontario private</td><td>Regulation 668</td><td>Accident benefits, with 2026 optionality on some benefits</td><td>DCPD share, collision deductible, rating</td></tr>
                <tr><td>Quebec</td><td>DCA Driver's Fault Chart</td><td>SAAQ, no-fault</td><td>Whether collision coverage and a deductible apply</td></tr>
                <tr><td>B.C. ICBC</td><td>ICBC responsibility finding</td><td>Enhanced Care, regardless of fault</td><td>Records, premiums, whose coverage repairs the car</td></tr>
                <tr><td>Saskatchewan SGI</td><td>SGI responsibility</td><td>No-fault unless tort chosen</td><td>$700 deductible on most passenger vehicles</td></tr>
                <tr><td>Manitoba MPI</td><td>Adjuster, court-like</td><td>Basic Autopac injury</td><td>Deductible recovery and five Driver Safety Rating levels</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="record">How does an at-fault claim affect a driving record and premiums?</h2>
    <p>It can raise the premium at renewal and stay visible to the next insurer. The exact surcharge is a filed rating rule, not a national percentage. This page does not invent one. MPI is the public insurer that prints a specific rating move: five levels down for an at-fault collision. ICBC says responsibility can affect records and premiums. Ontario private insurers rate on claims history under their approved rules.</p>
    <p>A conviction is a separate record from a fault finding. A traffic court acquittal does not automatically clear MPI fault, on MPI's own FAQ. Tell the insurer about tickets and claims the application asks about. Shopping for a new insurer does not delete the record.</p>
    <p>Not-at-fault claims are treated differently by system. ICBC says a not-responsible claim will not impact premiums. Other insurers may still ask about the claim. Read the renewal letter. Ask whether the claim is rated as chargeable.</p>

    <h2 id="forgive">What does accident forgiveness actually forgive?</h2>
    <p>It is an optional endorsement or a loyalty feature that can stop the first at-fault claim from raising the premium. <a href="${IBC}">IBC's coverage page</a> lists collision forgiveness among additional coverages a driver may select. The wording is the insurer's. Forgiveness usually does not erase the claim from the file, does not forgive a second at-fault crash, and does not travel automatically to a new insurer.</p>
    <p>Ask four questions: is it on this policy today, does it apply to the principal driver only, does a minor conviction cancel it, and does it survive a move to another company? If the answers are not in writing, treat forgiveness as absent.</p>

    <h2 id="pay">When does paying out of pocket beat a claim?</h2>
    <p>When the repair is at or below the deductible, a claim pays nothing and can still create a record. When the repair is a little above the deductible, compare the unpaid slice with the likely premium change. No regulator page cited here prints that premium change, so the comparison uses labelled illustration dollars.</p>
    <p>Do not skip a required report. Injury, a third-party claim, a police report, or a lease can force notice even if you pay the bumper yourself. FSRA and public insurers expect accurate disclosure. Hiding an at-fault crash is a misrepresentation risk that can cost more than the repair.</p>

    <div class="example-box">
        <strong>Example: Saskatchewan passenger vehicle, illustration repair $650, deductible $700</strong>
        <div class="example-calculation">
            <div class="line"><span>SGI passenger deductible, most vehicles</span><span>$700</span></div>
            <div class="line"><span>Illustration repair cost</span><span>$650</span></div>
            <div class="line total"><span>Amount basic insurance would pay</span><span>$0</span></div>
        </div>
        <p>The $700 is SGI's published deductible for most passenger vehicles. The $650 repair is an illustration. Because the repair is below the deductible, a claim does not pay the shop. Paying the shop yourself is the arithmetic. You may still need to report the crash if someone else was involved.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration repair $2,400, illustration deductible $1,000, illustration three-year premium increase $900</strong>
        <div class="example-calculation">
            <div class="line"><span>Repair</span><span>$2,400</span></div>
            <div class="line"><span>Deductible you pay on a claim</span><span>$1,000</span></div>
            <div class="line"><span>Insurer pays</span><span>$1,400</span></div>
            <div class="line"><span>Illustration premium increase over three years</span><span>$900</span></div>
            <div class="line total"><span>Claim cost to you, deductible plus illustration increase</span><span>$1,900</span></div>
        </div>
        <p>All dollars except the method are illustrations. Paying the $2,400 repair yourself costs $2,400. Claiming costs $1,900 in this illustration. The claim is cheaper here. Change the premium increase and the answer can flip. Get the insurer's rating explanation before you choose.</p>
    </div>

    <div class="example-box">
        <strong>Example: Ontario rear-end, illustration repair $3,200, you are driver B</strong>
        <p>Regulation 668 section 6 puts 100 percent fault on the rear driver when the front car is stopped or moving forward in the same lane. Your collision or all-perils coverage, if you bought it, is what repairs your car, subject to the deductible on the declaration. Direct compensation does not repair your car when you are fully at fault. The $3,200 is an illustration, not a typical repair.</p>
    </div>

    <h2 id="steps">What should you do in the first week?</h2>
    <p>Get care, record the scene, report the crash, and ask which fault rule the adjuster is using before you pay a repair yourself.</p>
    <ol>
        <li>Get medical care. Injury benefits have their own clocks, including ICBC's 12-week pre-approval window.</li>
        <li>Photograph the scene, the plates, and the damage. Write the other driver's insurer.</li>
        <li>Report to your insurer on the timeline the policy requires.</li>
        <li>Ask which fault rule or chart the adjuster is using.</li>
        <li>Ask whether the claim is chargeable and whether forgiveness applies.</li>
        <li>Get a repair estimate before you decide to pay yourself.</li>
        <li>If you disagree, use the insurer's complaint path. MPI describes supervisor review, a Customer Relations Officer, and Small Claims Court.</li>
    </ol>

    <div class="warning-box">
        <strong>Watch out:</strong>
        <ul>
            <li>Treating B.C. Enhanced Care as "no-fault, so fault does not matter." ICBC says fault still affects records and premiums.</li>
            <li>Using Ontario's pedestrian and weather exclusion as if it applied in Manitoba. MPI says icy roads do not excuse a rear-end.</li>
            <li>Assuming Quebec's DCA covers a single-car slide into a pole. The GAA says a collision with a tree or post is outside the DCA.</li>
            <li>Paying a third party privately without telling the insurer when the policy requires notice.</li>
        </ul>
    </div>

    <ul class="checklist">
        <li>Identify the province whose policy covers the car.</li>
        <li>Separate injury benefits from vehicle damage.</li>
        <li>Ask for the fault percentage in writing.</li>
        <li>Compare the deductible with the repair estimate.</li>
        <li>Ask whether forgiveness is on the policy.</li>
        <li>Keep the adjuster's letter with the renewal papers.</li>
    </ul>

    <p>If the car is financed, the lender may require collision coverage even after a small at-fault crash. That requirement is in the gap and depreciation-waiver guide. If you are deciding whether to keep collision at all, use the comprehensive versus collision guide. A licensed broker can explain a rating. A lawyer is the person for a lawsuit or a disputed injury claim.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Who decides fault after a car accident in Ontario?</h3>
    <p>Your insurer, using Regulation 668. If no rule describes the crash, ordinary rules of law apply. Weather and the point of contact do not change the rule's result.</p>
    <h3>Is the driver who rear-ends always 100 percent at fault in Ontario?</h3>
    <p>Under section 6, when both cars are in the same lane and the front car is stopped or moving forward, yes. Other sections cover different patterns. Read the section that matches the crash.</p>
    <h3>Does Quebec pay me even if I caused the crash?</h3>
    <p>For property damage, only if you bought collision coverage, and you pay the deductible. If you are not at fault, the GAA says you are paid without a deductible even without collision coverage. Injury is the SAAQ plan.</p>
    <h3>If ICBC pays my injury claim, am I not at fault?</h3>
    <p>No. Enhanced Care pays injury benefits regardless of fault. ICBC still determines responsibility, and that finding can affect records and premiums.</p>
    <h3>What is the SGI deductible if I cause a crash?</h3>
    <p>Most passenger vehicles on basic plate insurance have a $700 deductible, on SGI's page read December 23, 2026. SGI says deductibles increase on January 1, 2027. Re-read the page before a 2027 claim.</p>
    <h3>How much does an at-fault crash move MPI's rating?</h3>
    <p>MPI says an at-fault collision moves you down five levels on the Driver Safety Rating. Buying back the claim can protect the rating, but the claim still appears on the abstract.</p>
    <h3>Should I pay a $900 repair myself?</h3>
    <p>If the deductible is $700, a claim would pay $200 in this illustration, and the claim can still be rated. Compare that $200 with the premium effect. If the repair is below the deductible, a claim pays nothing.</p>
    <h3>Does accident forgiveness hide the crash from the next insurer?</h3>
    <p>Usually no. Forgiveness is a rating feature on the policy that grants it. The next insurer can still ask about claims. Get the wording in writing.</p>
    <p>Ontario's property-damage path is <a href="/blog/direct-compensation-property-damage-ontario/">direct compensation</a>. Optional physical-damage cover is <a href="/blog/comprehensive-vs-collision-car-insurance-canada/">comprehensive versus collision</a>. The province map is <a href="/blog/car-insurance-by-province-canada/">car insurance by province</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FDR}">R.R.O. 1990, Regulation 668, Fault Determination Rules</a>, e-Laws currency date December 9, 2026, reviewed December 23, 2026</li>
        <li><a href="${DCPD}">FSRA: What is in a standard auto insurance policy?</a>, reviewed December 23, 2026</li>
        <li><a href="${GAA}">GAA: Direct Compensation Agreement at a glance</a>, reviewed December 23, 2026</li>
        <li><a href="${ICBC}">ICBC: Enhanced Care overview</a>, reviewed December 23, 2026</li>
        <li><a href="${ICBC_AT}">ICBC: If you are responsible</a>, reviewed December 23, 2026</li>
        <li><a href="${ICBC_NOT}">ICBC: If you are not responsible</a>, reviewed December 23, 2026</li>
        <li><a href="${SGI}">SGI: Basic auto damage insurance</a>, reviewed December 23, 2026</li>
        <li><a href="${MPI}">MPI: Who's at fault</a>, reviewed December 23, 2026</li>
        <li><a href="${IBC}">Insurance Bureau of Canada: Types of auto coverage</a>, reviewed December 23, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/direct-compensation-property-damage-ontario/">Direct compensation in Ontario</a></li>
        <li><a href="/blog/car-insurance-by-province-canada/">Car insurance by province</a></li>
        <li><a href="/blog/comprehensive-vs-collision-car-insurance-canada/">Comprehensive versus collision</a></li>
        <li><a href="/blog/winter-tire-discount-car-insurance-canada/">Winter tire discounts</a></li>
        <li><a href="/blog/ontario-auto-insurance-accident-benefits-changes/">Ontario accident benefits after July 1, 2026</a></li>
        <li><a href="/blog/lower-car-insurance-canada/">How to lower car insurance</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Fault decides the claim. The rest of the household's cover is a separate set of contracts.</strong></p>
        <p>The Canadian Insurance Guide covers car, disability, health and home coverage, and what to read before you decline a section. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const atFaultAccidentCarInsuranceCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'auto-insurance',
  slug: 'at-fault-accident-car-insurance-canada',
  title: 'How Fault Determination Works After a Car Accident in Canada',
  excerpt:
    'Ontario uses Fault Determination Rules. Quebec uses the Direct Compensation Agreement. ICBC still records fault under Enhanced Care. Compare deductibles.',
  content,
});
