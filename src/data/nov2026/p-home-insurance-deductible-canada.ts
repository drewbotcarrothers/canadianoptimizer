import { batchFooter, batchPost } from './types';

const D = '2026-12-24';
const HUB = '/category/insurance/home-tenant/';
const FCAC_HOME = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html';
const FCAC_HOW = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/determining-insurance-needs.html';
const FCAC_CLAIM = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/make-claim.html';
const FCAC_DIS = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/unexpected-events-disasters.html';
const FSRA = 'https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance';
const IBC_GLOSS = 'https://www.ibc.ca/insurance-basics/glossary';
const IBC_FAQ = 'https://www.ibc.ca/stay-protected/severe-weather-centre/severe-weather-insurance-faqs';
const AMF = 'https://lautorite.qc.ca/grand-public/assurance/assurance-habitation';

const disclaimer = `General education, not insurance or legal advice, and not a quote. Deductible definitions and the claim example are from Financial Consumer Agency of Canada pages. FSRA's consumer questions and the AMF franchise example are from those regulators' pages. IBC's glossary defines a deductible. Dollar results in the labelled examples are illustrations, including the $1,000, $2,500 and $5,000 deductible choices, which are not a published national menu. Confirm the current declarations page and a written quote before you change a deductible.`;

const content = `<div class="container">

    <div class="hook">
        A higher deductible lowers the premium and raises the cash you need after a loss. <span class="highlight">The right deductible is the largest amount you can pay without borrowing, and some claims are not worth filing.</span> The property map sits in the <a href="${HUB}">home and tenant insurance hub</a>.
    </div>

    <p>A home insurance deductible in Canada is the amount you pay on a claim before the insurer pays the rest. The Financial Consumer Agency of Canada says a higher deductible may mean a lower premium, and that a claim only a little above the deductible may not be worth filing. FSRA tells buyers to ask how much the deductibles are, because a policy can have more than one.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>FCAC: you always pay the deductible on a claim. The insurer pays the rest, subject to the policy.</li>
            <li>FSRA: a larger deductible may result in lower premiums. Ask for every deductible on the form, not only the first one.</li>
            <li>Water, wind, hail and earthquake can carry separate deductibles. FCAC says flood deductibles are usually higher, and earthquake deductibles are usually a percentage of the limit.</li>
            <li>FCAC's claim example: a $600 claim with a $500 deductible pays $100, and the premium may still rise later.</li>
            <li>This page does not print a national claims-free discount. Ask the insurer, in writing, what a claim does to the renewal premium.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's claim-versus-deductible test, FSRA's instruction to raise the deductible, and labelled $1,000, $2,500 and $5,000 break-even examples that keep water and earthquake deductibles separate from the base deductible.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#define">What is a home insurance deductible?</a></li>
            <li><a href="#choose">How do you choose the deductible?</a></li>
            <li><a href="#separate">Why do water, wind and hail have separate deductibles?</a></li>
            <li><a href="#claim">When should you not file a claim?</a></li>
            <li><a href="#examples">Worked deductible examples</a></li>
            <li><a href="#quebec">What does Quebec call the deductible?</a></li>
            <li><a href="#decide">Decision framework</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
            <li><a href="#checklist">Checklist</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="define">What is a home insurance deductible?</h2>
    <p>It is the first slice of a covered loss that you pay. <a href="${FCAC_HOME}">FCAC's home-insurance page</a> defines a deductible as the amount of the claim you agree to pay before the insurance company pays the rest. The agency lists the deductible among the factors that affect the premium, with the type of home, location, claims history and coverage chosen. When you make a claim, you are always responsible for paying the deductible.</p>
    <p><a href="${IBC_GLOSS}">IBC's glossary</a> says a deductible is an agreed specified amount the insured must pay on a claim before the insurer covers the rest, and that the obligation does not depend on whether the insured is at fault. <a href="${FCAC_HOW}">FCAC's "how insurance works" page</a> uses a $2,000 claim and a $500 deductible: the insurer covers $1,500. Those two figures are the agency's illustration, not a recommended deductible.</p>
    <p><a href="${FSRA}">FSRA</a> tells Ontario buyers to ask how much the deductibles are, in the plural, and lists "increase your deductible" as a way to reduce the premium. A larger deductible may result in lower premiums. The regulator does not print a recommended dollar amount. The AMF uses the word franchise for the same idea.</p>

    <h2 id="choose">How do you choose a home insurance deductible?</h2>
    <p>Choose the largest deductible you can pay in cash after a loss, then get quotes that change only that number. FCAC says the higher the deductible, the less you may pay in premiums. That trade is only rational if the cash is actually available. A $5,000 deductible that forces a credit-card balance after a kitchen fire is not a saving.</p>
    <p>Get at least two written quotes from the same insurer, same coverages, with only the deductible changed. Compare the annual premium difference with the extra cash you would pay on a claim. If raising the deductible from $1,000 to $2,500 saves a small premium and you cannot fund $2,500, keep the lower deductible. If you can fund $2,500 and the saving is meaningful over several claim-free years, the higher deductible can be the better buy. This page does not invent a typical saving, because FSRA and FCAC do not publish one.</p>
    <p>Claims history also prices the policy. FCAC lists claims history as a premium factor. A small claim can cost more in later premium than it pays today. That is a reason to keep a deductible you will not trip over for minor damage, and a reason not to file every small loss. Ask the insurer how a claim affects a claims-free discount and the renewal premium. If the insurer will not put the answer in writing, treat the discount as unknown.</p>
    <p>Mortgage lenders sometimes set a maximum deductible. Condo corporations can assess a unit owner for the corporation's deductible after a building loss. Those constraints sit outside the household's preference. Read the mortgage commitment and the condo declaration before you raise the unit or home deductible. The condo guide covers loss assessment. This page stays on the deductible you choose.</p>

    <h2 id="separate">Why can water, wind and hail have separate deductibles?</h2>
    <p>Because some perils are priced apart from the base deductible. <a href="${FCAC_DIS}">FCAC's disaster page</a> says the flood deductible is usually higher than for many other types of damage, and may be a fixed dollar amount or a percentage of the claim. The same page says earthquake deductibles are usually a percentage of the coverage limit, ranging from 5% to 20%. A declarations page that shows only the base deductible is incomplete.</p>
    <p>Sewer backup endorsements often carry their own deductible and their own limit. Wind or hail can do the same in some regions. Ask the broker to list every deductible: base, water, sewer backup, overland flood, wind, hail, and earthquake. Then ask which deductible applies if two perils happen in one storm. The wording decides whether you pay one deductible or two.</p>
    <p>FSRA's question list includes floods and sewer backup as separate coverage questions. A household that raises the base deductible to $2,500 and leaves a $5,000 water deductible has not simplified the cash need. Write every deductible on one page and keep that page with the emergency fund.</p>

    <div class="table-wrapper">
        <table>
            <caption>Deductible types to list from the declarations page, December 24, 2026</caption>
            <thead>
                <tr><th>Deductible</th><th>Usual shape</th><th>What to ask</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Base property deductible</td><td>Flat dollar amount you can often choose</td><td>What premium applies at each amount the insurer offers</td></tr>
                <tr><td>Sewer backup or overland flood</td><td>Often a separate dollar amount, sometimes higher</td><td>The amount, and whether it replaces or adds to the base deductible</td></tr>
                <tr><td>Wind or hail</td><td>Dollar or percentage, depending on the form and region</td><td>Whether it differs from the base deductible</td></tr>
                <tr><td>Earthquake</td><td>Usually a percentage of the coverage limit, FCAC: 5% to 20%</td><td>The percentage, and which limit it uses</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a reading list. It is not a statement that every Canadian policy uses every row. If a row is blank on your declarations page, ask whether that peril is covered at all.</p>

    <h2 id="claim">When should you not file a home insurance claim?</h2>
    <p>When the payment would be small and the later premium cost could be larger. <a href="${FCAC_CLAIM}">FCAC's claims page</a> says making a claim may increase future premiums, that some insurers offer a discount if you make no claims, and that if the claim is only a little more than the deductible, you should consider paying the loss yourself. The agency's example is a $600 claim with a $500 deductible: the insurer reimburses $100, and premiums may rise enough that you pay more over the long term than the $100 you saved.</p>
    <p>That test has three numbers: the repair cost, the deductible, and the likely premium change over the next few renewals. Only the first two are on the invoice and the declarations page. The third is the insurer's. Ask before you file, unless the loss is large, someone is injured, or the policy requires prompt notice. FCAC also says most insurers have time limits for submitting a claim, usually from 90 days to 12 months. Waiting to decide is not the same as missing the notice deadline. Report the facts if the policy requires notice, and still decide whether to pursue payment.</p>
    <p>Liability claims are different. If someone is injured, notify the insurer. A liability claim is not a contents repair you can quietly pay. The do-not-claim test is mainly for small property damage that you can fund and that sits close to the deductible.</p>

    <h2 id="examples">What do labelled deductible examples look like?</h2>
    <p>They use illustration premiums and illustration losses. The $1,000, $2,500 and $5,000 deductibles are common shopping choices, not a published FCAC menu. The $600 and $500 figures in the first example are FCAC's own illustration.</p>

    <div class="example-box">
        <strong>Example: FCAC's small-claim illustration</strong>
        <div class="example-calculation">
            <div class="line"><span>Claim amount, FCAC illustration</span><span>$600</span></div>
            <div class="line"><span>Deductible, FCAC illustration</span><span>$500</span></div>
            <div class="line total"><span>Insurer reimbursement</span><span>$100</span></div>
        </div>
        <p>FCAC says the premium may increase enough that you pay more over the long term than the $100 saved. Ask the insurer what this claim would do to the renewal before you file.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration choice among $1,000, $2,500 and $5,000 deductibles</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration annual premium at $1,000 deductible</span><span>$1,800</span></div>
            <div class="line"><span>Illustration annual premium at $2,500 deductible</span><span>$1,560</span></div>
            <div class="line"><span>Illustration annual premium at $5,000 deductible</span><span>$1,380</span></div>
            <div class="line"><span>Illustration saving, $1,000 to $2,500</span><span>$240 a year</span></div>
            <div class="line total"><span>Illustration extra cash needed on a claim, $1,000 to $2,500</span><span>$1,500</span></div>
        </div>
        <p>Every dollar here is an illustration, not a quote. The $240 saving would take more than six claim-free years to recover the extra $1,500 cash outlay on one claim. If a claim is likely, the higher deductible can cost more. If claims are rare and the cash is available, the higher deductible can win. Use your own quotes.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration repair just above a $2,500 deductible</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration repair cost</span><span>$2,800</span></div>
            <div class="line"><span>Illustration deductible</span><span>$2,500</span></div>
            <div class="line total"><span>Illustration insurer payment</span><span>$300</span></div>
        </div>
        <p>A $300 payment can be smaller than a later premium increase. FCAC's advice is to consider paying the loss yourself when the claim is only a little more than the deductible. Confirm the notice rules before you stay silent.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration water deductible separate from the base deductible</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration base deductible</span><span>$1,000</span></div>
            <div class="line"><span>Illustration sewer-backup deductible</span><span>$5,000</span></div>
            <div class="line"><span>Illustration backup loss</span><span>$18,000</span></div>
            <div class="line total"><span>Illustration payment if the water deductible applies</span><span>$13,000</span></div>
        </div>
        <p>If the household planned only for the $1,000 base deductible, the cash shock is the $5,000 water deductible. Read both numbers before the storm, not after.</p>
    </div>

    <h2 id="quebec">What does Quebec call the deductible?</h2>
    <p>The AMF calls it a franchise. The <a href="${AMF}">AMF home-insurance page</a> defines the franchise as the first amount of damage the insurer does not pay. Its example: with a $500 franchise, insured damage of $20,000 produces a payment of $19,500. The AMF also lists raising the franchise as a way to pay less, if you can afford it. That is the same trade FCAC describes, in Quebec's vocabulary.</p>
    <p>Quebec policies still need the same reading: base franchise, water franchise, and any catastrophe franchise. Do not assume an Ontario dollar deductible is the Quebec franchise on a similar house. Get a local quote.</p>

    <h2 id="decide">Which deductible fits?</h2>
    <p>The deductible that fits is the largest amount the emergency fund can pay, after every separate peril deductible is listed. A higher base deductible is not a saving if a water or earthquake deductible is the one that will actually apply.</p>
    <div class="table-wrapper">
        <table>
            <caption>Choose the deductible from cash, claims and separate peril deductibles</caption>
            <thead>
                <tr><th>Situation</th><th>Likely fit</th><th>What you give up</th></tr>
            </thead>
            <tbody>
                <tr><td>Thin emergency fund</td><td>Lower deductible you can pay tomorrow</td><td>A lower premium</td></tr>
                <tr class="highlight-row"><td>Cash reserve covers a higher deductible</td><td>Higher deductible, after comparing written quotes</td><td>More cash out on the next claim</td></tr>
                <tr><td>Small loss near the deductible</td><td>Consider paying it yourself, after checking notice rules</td><td>A small reimbursement</td></tr>
                <tr><td>Water deductible much higher than the base</td><td>Fund the water deductible, not only the base</td><td>A surprise cash need after a backup</td></tr>
                <tr><td>Earthquake endorsement</td><td>Fund the percentage deductible</td><td>A cash need far above the base deductible</td></tr>
            </tbody>
        </table>
    </div>

    <div class="flowchart">
        <div class="flow-node decision">Is the repair only a little more than the deductible?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: ask what a claim does to the premium, and consider paying the repair yourself.</div>
            <div class="flow-node result">No: notify the insurer within the policy deadline and keep receipts.</div>
        </div>
    </div>
    <p>The flowchart is FCAC's small-claim test. It does not apply to injuries or to losses the policy requires you to report immediately.</p>

    <h2 id="mistakes">Common mistakes</h2>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>The expensive mix-up is raising the base deductible and ignoring a higher water or earthquake deductible. Another mix-up is filing a $300 net claim and losing a claims-free discount for several years. A third is choosing a deductible the emergency fund cannot pay. A fourth is comparing quotes that change both the deductible and the coverage, so the premium difference is not a deductible difference. A fifth is missing the claim-notice deadline while deciding whether to file.</p>
    </div>
    <p>A licensed broker can reprice the policy at each deductible. A claims adjuster can explain which deductible applies after a loss. This page is education. Shopping without over-insuring is the wider decision about which losses to buy at all.</p>

    <h2 id="checklist">Checklist</h2>
    <ul class="checklist">
        <li>List every deductible on the declarations page.</li>
        <li>Confirm the emergency fund can pay the highest deductible that could apply.</li>
        <li>Get written quotes that change only the deductible.</li>
        <li>Ask what a claim does to any claims-free discount and the renewal premium.</li>
        <li>Keep receipts and photos even if you decide not to claim.</li>
        <li>Notify the insurer within the policy deadline if notice is required.</li>
        <li>Do not file a liability claim as if it were a small contents repair.</li>
        <li>Recheck deductibles at renewal, after renovations, and after a move.</li>
    </ul>

    <div class="example-box">
        <strong>Script: what to ask at renewal</strong>
        <p>"What is the premium at a $1,000, $2,500 and $5,000 base deductible? What are the sewer-backup, overland-flood, wind, hail and earthquake deductibles? If I file a claim just above the deductible, what happens to my claims-free discount and the next three renewals? Which deductible applies if wind and sewer backup happen in the same storm?" Fill the blanks with written answers.</p>
    </div>

    <p>The deductible is one lever. Water endorsements, vacancy conditions and catastrophe cover are the others. A higher deductible does not repair a missing <a href="/blog/sewer-backup-insurance-canada/">sewer-backup endorsement</a>. Read <a href="/blog/earthquake-insurance-canada/">earthquake insurance</a> and <a href="/blog/vacant-home-and-snowbird-home-insurance-canada/">vacant-home rules</a> before you treat the deductible as the whole shopping list.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What is a deductible on home insurance in Canada?</h3>
    <p>It is the amount of a claim you agree to pay before the insurer pays the rest. FCAC uses that definition. You always pay it when you make a claim.</p>
    <h3>Does a higher deductible lower the premium?</h3>
    <p>Usually yes. FCAC says the higher the deductible, the less you may pay in premiums. FSRA lists increasing the deductible as a way to reduce the premium. Get a written quote.</p>
    <h3>Should I choose a $1,000 or a $2,500 deductible?</h3>
    <p>Choose the amount you can pay in cash, then compare quotes. This page's $1,000 and $2,500 figures are illustration shopping choices, not a recommended national pair.</p>
    <h3>When should I not file a home insurance claim?</h3>
    <p>FCAC says that if the claim is only a little more than the deductible, consider paying the loss yourself, because a claim may raise future premiums. Check notice rules first.</p>
    <h3>Can a policy have more than one deductible?</h3>
    <p>Yes. FSRA asks buyers how much the deductibles are. Water, flood and earthquake often have separate deductibles. FCAC says earthquake deductibles are usually 5% to 20% of the coverage limit.</p>
    <h3>What is a franchise in Quebec?</h3>
    <p>It is the deductible. The AMF's example is a $500 franchise on $20,000 of insured damage, producing a $19,500 payment.</p>
    <h3>Does a deductible apply if I am not at fault?</h3>
    <p>Yes, on a property claim. IBC's glossary says the obligation to pay a deductible is not based on whether the insured is at fault.</p>
    <h3>How long do I have to submit a claim?</h3>
    <p>FCAC says the limit usually varies from 90 days to 12 months from the date of the loss. Check your policy. <a href="${IBC_FAQ}">IBC's severe-weather claims FAQ</a> says most homeowner policies have a two-year time limit to report or settle a claim, and still recommends reporting as soon as possible.</p>

    <p>A deductible decision is easier after the coverage itself is right. Missing endorsements and vacancy conditions can deny a claim entirely, which no deductible choice can fix.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_HOME}">Financial Consumer Agency of Canada: Home insurance</a>, deductible definition, reviewed December 24, 2026</li>
        <li><a href="${FCAC_HOW}">Financial Consumer Agency of Canada: How insurance works</a>, $2,000 and $500 illustration, reviewed December 24, 2026</li>
        <li><a href="${FCAC_CLAIM}">Financial Consumer Agency of Canada: Making an insurance claim</a>, $600 and $500 illustration, reviewed December 24, 2026</li>
        <li><a href="${FCAC_DIS}">Financial Consumer Agency of Canada: Unexpected events and disasters</a>, flood and earthquake deductibles, reviewed December 24, 2026</li>
        <li><a href="${FSRA}">FSRA: Helping you navigate property insurance</a>, reviewed December 24, 2026</li>
        <li><a href="${IBC_GLOSS}">Insurance Bureau of Canada: Glossary</a>, deductible, reviewed December 24, 2026</li>
        <li><a href="${IBC_FAQ}">Insurance Bureau of Canada: Severe weather insurance FAQs</a>, two-year claim window, reviewed December 24, 2026</li>
        <li><a href="${AMF}">AMF: Assurance habitation</a>, franchise example, reviewed December 24, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/sewer-backup-insurance-canada/">Sewer backup insurance</a> — a water endorsement that often has its own deductible.</li>
        <li><a href="/blog/earthquake-insurance-canada/">Earthquake insurance</a> — the percentage deductible.</li>
        <li><a href="/blog/overland-flood-insurance-canada/">Overland flood insurance</a> — flood deductibles, which FCAC says are usually higher.</li>
        <li><a href="/blog/home-tenant-insurance-coverage-gaps-canada/">Home and tenant coverage gaps</a> — coverage first, deductible second.</li>
        <li><a href="/blog/tenant-insurance-canada-guide/">Tenant insurance</a> — the same deductible test on a renter's form.</li>
        <li><a href="/blog/insurance-shopping-without-over-insuring-canada/">Shopping without over-insuring</a> — which losses to buy at all.</li>
    </ul>

    <div class="cta-section">
        <p><strong>A deductible you cannot pay is not a saving.</strong></p>
        <p>The Canadian Insurance Guide covers home, tenant and condo deductibles, claims and water endorsements. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const homeInsuranceDeductibleCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'home-tenant',
  slug: 'home-insurance-deductible-canada',
  title: 'Home Insurance Deductibles in Canada: When Not to Claim',
  excerpt:
    'A home insurance deductible is what you pay before the insurer pays. FCAC says a claim only a little above the deductible may not be worth filing.',
  content,
});
