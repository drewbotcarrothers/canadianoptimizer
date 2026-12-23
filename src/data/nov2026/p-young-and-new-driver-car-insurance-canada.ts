import { batchFooter, batchPost } from './types';

const D = '2026-12-23';
const HUB = '/category/insurance/auto-insurance/';
const FSRA = 'https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/how-save-auto-insurance';
const BDE = 'https://www.ontario.ca/page/government-approved-driving-schools';
const HANDBOOK = 'https://www.ontario.ca/document/official-mto-drivers-handbook/getting-your-drivers-licence';
const UBI = 'https://www.fsrao.ca/announcements/fsra-has-removed-ubi-guidance-allow-more-competition-and-innovation-auto-insurance-market';
const CERT = 'https://www.fsrao.ca/media/14991/download';

const disclaimer = `General education, not insurance or licensing advice. Occasional-driver, driver-training, graduated-licence, and student-discount points are from FSRA's savings page, read December 23, 2026. Beginner Driver Education hours, the eight-month G1 path, and the $12 driver's licence history fee are from ontario.ca pages, including the driving-school list updated December 21, 2026. FSRA's 2020 usage-based insurance announcement is the telematics source. Premium examples use labelled illustration dollars. Graduated licensing in provinces other than Ontario was not re-opened for this page; confirm the current handbook where the driver is licensed. Confirm the application, the certificate of insurance, and the school list before you list a driver or pay for a course.`;

const content = `<div class="container">

    <div class="hook">
        A newly licensed driver can be listed two ways, and the cheaper way is only honest if it matches who actually drives the car. <span class="highlight">FSRA says occasional-driver premiums for young drivers are much lower than principal-driver premiums. Misstating that fact is a disclosure problem.</span> The shopping rules sit in the <a href="${HUB}">auto insurance hub</a>.
    </div>

    <p>FSRA says young occasional-driver premiums are much lower than principal-driver premiums. Ontario's approved Beginner Driver Education course is at least 40 hours and can shorten G1 from 12 months to eight. FSRA also describes a 10 percent reduction for one year at G2 and again at G, if the record is clean.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The principal driver is the person who drives the car most. An occasional driver drives it less. FSRA's certificate data elements include Principal, Secondary, Occasional, and Excluded.</li>
            <li>Listing a daily driver as occasional to save premium is a misrepresentation risk. FSRA says to tell the insurer about changes, including different drivers.</li>
            <li>An MTO-approved BDE course is at least 20 hours classroom, 10 hours in-vehicle, and 10 hours flexible instruction, completed within one year. The school certifies online. Proof is a driver's licence history, $12.</li>
            <li>FSRA says most companies discount recognized driver training. Completing BDE does not guarantee a discount. ontario.ca says so.</li>
            <li>Usage-based insurance in Ontario can discount or, if the filed program allows, surcharge. Every new or amended UBI program needs FSRA approval.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FSRA's occasional-versus-principal guidance and graduated-licence 10 percent reductions, set beside Ontario's 40-hour BDE rules and labelled premium examples that do not invent a young-driver rate.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#class">What is occasional versus principal?</a></li>
            <li><a href="#misrep">What happens if the listing is wrong?</a></li>
            <li><a href="#bde">What does an MTO-approved course change?</a></li>
            <li><a href="#gdl">How does graduated licensing affect the rate?</a></li>
            <li><a href="#ubi">How does telematics work in Ontario?</a></li>
            <li><a href="#examples">Parent policy versus separate policy</a></li>
            <li><a href="#other">Other provinces</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="class">What is the difference between an occasional driver and a principal driver?</h2>
    <p>The principal driver uses the car most. The occasional driver uses it less. <a href="${FSRA}">FSRA's savings page</a> tells young drivers to consider gaining experience as a named occasional driver under a parent or guardian's policy, rather than as a principal driver, because premiums for young occasional drivers are much lower than premiums for young principal drivers.</p>
    <p><a href="${CERT}">FSRA's certificate data elements</a> include an assignment field: Principal, Secondary, Occasional, or Excluded. That is the classification the insurer rates. There is no kilometre number on the FSRA savings page that automatically creates occasional status. Frequency, access, and who drives to school or work are the facts.</p>
    <p>A parent can own the car and still not be the principal driver. If the newly licensed child drives it to school every day, the child is the principal driver. The application has to say so.</p>

    <h2 id="misrep">What is the risk of listing a principal driver as occasional?</h2>
    <p>The insurer can re-rate, deny a claim, or cancel, depending on the policy and the facts. FSRA tells drivers to tell the broker, agent, or company about changes, including different drivers, and says that in some cases the premium will drop. The same duty runs the other way: if the young driver becomes the main user, the listing has to change.</p>
    <p>Household disclosure is broader than the principal driver. Licensed people who live in the home and can use the car generally need to be declared. An excluded-driver listing is a formal restriction. Letting an excluded person drive can void coverage for that trip. Read the exclusion before you use it.</p>
    <p>A claim is the expensive moment to discover a wrong listing. The premium saved for a year can be smaller than one denied collision. Honest classification is cheaper than a coverage fight.</p>

    <h2 id="bde">What does an MTO-approved driver-training certificate change?</h2>
    <p>It can shorten G1 and may support an insurance discount. <a href="${BDE}">ontario.ca's driving-school page</a>, list updated December 21, 2026, says government-approved courses must include 40 hours of instruction and be completed in one year. Classroom instruction is at least 20 hours, in person or digital. In-vehicle training is at least 10 hours, after classroom work starts, and not more than 2 hours of in-vehicle training per day.</p>
    <p>Flexible instruction is another 10 hours. When the student completes the course, the school certifies online and the Ministry updates the driver record. Proof is a driver's licence history, and ontario.ca prints a $12 fee. Paper certificates are no longer the proof.</p>
    <p><a href="${HANDBOOK}">The MTO handbook</a> says Level One lasts 12 months, and a passed approved course can complete Level One in eight months. ontario.ca says completing BDE does not guarantee an insurance discount. FSRA says most companies offer a discount or reduced premium for new drivers who completed a recognized program. Ask the insurer whether this school is recognized.</p>
    <p>ontario.ca warns against fraudulent offers, including a guaranteed licence or a BDE certification without the full hours. Use the approved-school list and the revoked-school list.</p>

    <h2 id="gdl">How do graduated licensing stages affect insurance?</h2>
    <p>In Ontario, G1, G2, and G are different rating facts. FSRA says a driver who progresses through graduated licensing should receive a 10 percent rate reduction on all coverages when entering G2, if there were no chargeable convictions or at-fault accidents, and that reduction lasts one year. The same 10 percent, for one year, applies when the driver becomes fully licensed, if Level Two was clean.</p>
    <p>Those 10 percent figures are FSRA's "should receive" wording for Ontario. They are not a national rate. Other provinces run their own learner, novice, and full-privilege stages, with their own night, passenger, and alcohol rules. This page did not re-open every provincial handbook. A driver licensed in Alberta or British Columbia should read that province's current graduated-licensing page, then ask the insurer how each stage is rated.</p>
    <p>A clean record is the long lever. FSRA says building a history free of at-fault accidents and convictions is the best way for a young driver to keep future premiums lower. Tickets follow the driver, not the parent's postal code.</p>

    <div class="table-wrapper">
        <table>
            <caption>Ontario young-driver facts from FSRA and ontario.ca, read December 23, 2026</caption>
            <thead>
                <tr><th>Item</th><th>What the page prints</th><th>What it does not print</th></tr>
            </thead>
            <tbody>
                <tr><td>Occasional vs principal</td><td>Young occasional premiums much lower than young principal premiums</td><td>A dollar rate</td></tr>
                <tr><td>BDE</td><td>40 hours; G1 can be 8 months; $12 history fee</td><td>A guaranteed insurance discount</td></tr>
                <tr><td>G2 and G reductions</td><td>10 percent for one year at each step, if clean</td><td>A promise every insurer files the same way</td></tr>
                <tr><td>Student discount</td><td>Some companies discount good grades or living away</td><td>A required discount</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="ubi">What are the telematics rules for a new driver?</h2>
    <p>Usage-based insurance is optional, and in Ontario the program must be approved. <a href="${UBI}">FSRA's November 23, 2020 announcement</a> says it removed earlier UBI guidance to allow more flexible programs, including pay-as-you-go or pay-per-kilometre. UBI collects where, how, and when the vehicle is driven. Programs can charge less for safe driving and low kilometres, and more for risky driving and high kilometres. All new or amended UBI programs must be approved by FSRA before they take effect.</p>
    <p>A young driver who drives carefully and little can benefit. A young driver who brakes hard, speeds, or drives late can lose the discount or, if the filed program allows, pay a surcharge. Read the program terms: enrolment discount, monitoring period, whether a surcharge exists, and what happens if the app is turned off.</p>
    <p>Telematics does not replace listing the driver correctly. A tracked occasional driver who is actually the principal driver is still a classification problem. The app measures driving. The application describes who drives.</p>

    <h2 id="examples">Should the new driver join a parent's policy or buy a separate policy?</h2>
    <p>Join the parent's policy when the driver lives in the household, drives a household car less than the principal driver, and the insurer will list them as occasional. Buy a separate policy when the driver owns the car, is the principal driver, or lives elsewhere. FSRA's occasional-driver tip is the starting point, not a requirement to stay on a parent's policy forever.</p>

    <div class="example-box">
        <strong>Example: illustration household, one car, parent principal, child occasional</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration parent premium, child not listed</span><span>$1,900</span></div>
            <div class="line"><span>Illustration premium with child as occasional</span><span>$2,450</span></div>
            <div class="line"><span>Illustration cost of adding the child</span><span>$550</span></div>
            <div class="line"><span>Illustration separate policy, child as principal</span><span>$4,800</span></div>
            <div class="line total"><span>Illustration difference, occasional vs separate</span><span>$2,350</span></div>
        </div>
        <p>All dollars are illustrations. FSRA says occasional premiums are much lower, and does not print these amounts. The $550 add-on is honest only if the child is actually occasional. If the child drives the car most days, the $4,800-style principal rating is the honest quote, whether it sits on the parent's policy or a separate one.</p>
    </div>

    <div class="example-box">
        <strong>Example: child buys a car and becomes principal driver</strong>
        <p>The child is now the principal driver of that car. Listing the parent as principal to keep a lower rate is the misrepresentation case. Get a quote with the child as principal, including liability limits FSRA suggests considering, $1 million or $2 million rather than the $200,000 minimum. The illustration premium will be higher. The coverage is the one a claim will test.</p>
    </div>

    <div class="example-box">
        <strong>Example: G2 reduction, illustration premium $3,600</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration premium before the G2 reduction</span><span>$3,600</span></div>
            <div class="line"><span>FSRA 10 percent reduction</span><span>$360</span></div>
            <div class="line total"><span>Illustration premium for that one year</span><span>$3,240</span></div>
        </div>
        <p>The 10 percent is FSRA's figure. The $3,600 is an illustration. The reduction lasts one year and requires no chargeable convictions or at-fault accidents when entering G2. Ask whether your insurer applies it automatically.</p>
    </div>

    <h2 id="other">What changes outside Ontario?</h2>
    <p>The disclosure duty is general. The 10 percent G2 and G figures, the 40-hour BDE rule, and FSRA's UBI approval rule are Ontario facts. British Columbia, Alberta, and other provinces license drivers and rate insurance under their own rules. Public insurers list household drivers on their own forms. ICBC, SGI, and MPI pages should be read for the province of the plate.</p>
    <p>A student who moves to another province for school may need a new policy or a listed-driver update. ontario.ca's student-discount note is about living away, not about skipping disclosure. Tell both insurers if two policies exist.</p>

    <div class="table-wrapper">
        <table>
            <caption>Choose the listing from the facts, not from the cheaper quote</caption>
            <thead>
                <tr><th>Fact</th><th>Listing to discuss</th><th>Listing to avoid</th></tr>
            </thead>
            <tbody>
                <tr><td>Child drives the family car a few times a month</td><td>Occasional, fully declared</td><td>Leaving the child off the policy</td></tr>
                <tr><td>Child drives the family car to school daily</td><td>Principal on that car</td><td>Occasional, to save premium</td></tr>
                <tr><td>Child owns a car</td><td>Principal on the child's car</td><td>Parent as principal of a car the child drives</td></tr>
                <tr><td>Child away at school, rarely drives</td><td>Ask about occasional and student discounts</td><td>Assuming the discount without asking</td></tr>
            </tbody>
        </table>
    </div>

    <div class="warning-box">
        <strong>Watch out:</strong>
        <ul>
            <li>Buying a non-approved driving course and expecting the G1 reduction or an insurance discount.</li>
            <li>Letting a G1 driver use the car outside the handbook's conditions and assuming the policy ignores that.</li>
            <li>Turning off a telematics app after the enrolment discount posts, if the program treats that as a breach.</li>
            <li>Waiting until renewal to add a newly licensed household driver. FSRA says to report changes.</li>
        </ul>
    </div>

    <ol>
        <li>List every licensed person in the household.</li>
        <li>Write down who drives each car most, and for what trips.</li>
        <li>Check the ontario.ca approved-school list before paying for BDE.</li>
        <li>Order the $12 driver's licence history after certification if the insurer wants proof.</li>
        <li>Ask for the G2 and G reductions in writing.</li>
        <li>Read the UBI terms before you enrol.</li>
        <li>Re-quote when the young driver buys a car or moves out.</li>
    </ol>

    <ul class="checklist">
        <li>Application matches who drives each car most.</li>
        <li>BDE school is on the approved list.</li>
        <li>Insurer confirmed whether the course is recognized.</li>
        <li>G2 or G reduction asked for, if eligible.</li>
        <li>Liability limit chosen on purpose, not left at the minimum by default.</li>
        <li>Telematics surcharge rules read, if enrolling.</li>
    </ul>

    <div class="example-box">
        <strong>Script: adding a new driver</strong>
        <p>"Please quote this car with the new driver as occasional, and again as principal. Which classification matches daily school trips? Is the BDE school recognized? Will the 10 percent G2 reduction apply? What liability limit are you quoting?" Keep both quotes. Choose the classification that matches the driving, not the lower number.</p>
    </div>

    <p>A broker can shop the classification. A parent cannot rewrite who drives the car. Winter tires and a clean record are separate levers, covered in the winter-tire and lowering-premium guides. Professional help means a licensed broker for the quote, and a lawyer if a claim is denied over disclosure.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is it cheaper to list a young driver as occasional?</h3>
    <p>FSRA says premiums for young occasional drivers are much lower than for young principal drivers. The listing still has to match who drives the car most.</p>
    <h3>What happens if we list our teen as occasional when they drive every day?</h3>
    <p>That is a disclosure problem. The insurer can re-rate or dispute a claim. FSRA says to report driver changes. Use the principal classification if the teen is the main driver.</p>
    <h3>Does an MTO-approved course guarantee cheaper insurance?</h3>
    <p>No. ontario.ca says completing BDE does not guarantee a discount. FSRA says most companies offer a training discount. Ask the insurer.</p>
    <h3>How long is Ontario's BDE course?</h3>
    <p>At least 40 hours: 20 classroom, 10 in-vehicle, and 10 flexible, completed within one year, on the ontario.ca page updated December 21, 2026.</p>
    <h3>Can BDE shorten the G1 wait?</h3>
    <p>Yes. The MTO handbook says Level One lasts 12 months and can be completed in eight months after a passed approved course.</p>
    <h3>What graduated-licence discount does FSRA describe?</h3>
    <p>A 10 percent reduction on all coverages for one year when entering G2, and again when becoming fully licensed, if the driver had no chargeable convictions or at-fault accidents at those steps.</p>
    <h3>Can telematics raise a young driver's premium in Ontario?</h3>
    <p>FSRA's 2020 announcement says UBI can charge more for risky driving and high kilometres, and that programs must be approved. Read the filed terms. A surcharge is not automatic on every program.</p>
    <h3>Should a new driver buy a separate policy?</h3>
    <p>Usually when they own the car or are its principal driver. An occasional listing on a parent's policy fits only while that description is true.</p>
    <p>Discount shopping is <a href="/blog/lower-car-insurance-canada/">how to lower car insurance</a>. Winter tires are a separate lever in <a href="/blog/winter-tire-discount-car-insurance-canada/">winter tire discounts</a>. After a first crash, read <a href="/blog/at-fault-accident-car-insurance-canada/">fault determination after a car accident</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FSRA}">FSRA: How to save on auto insurance</a>, occasional driver, training, graduated licence, student discounts, reviewed December 23, 2026</li>
        <li><a href="${BDE}">ontario.ca: Government-approved driving schools</a>, list updated December 21, 2026, reviewed December 23, 2026</li>
        <li><a href="${HANDBOOK}">MTO Driver's Handbook: Getting your driver's licence</a>, reviewed December 23, 2026</li>
        <li><a href="${UBI}">FSRA: UBI guidance removed</a>, November 23, 2020, reviewed December 23, 2026</li>
        <li><a href="${CERT}">FSRA: Certificate of automobile insurance data elements</a>, driver assignment field, reviewed December 23, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/lower-car-insurance-canada/">How to lower car insurance</a></li>
        <li><a href="/blog/winter-tire-discount-car-insurance-canada/">Winter tire discounts</a></li>
        <li><a href="/blog/at-fault-accident-car-insurance-canada/">Fault determination after a crash</a></li>
        <li><a href="/blog/car-insurance-by-province-canada/">Car insurance by province</a></li>
        <li><a href="/blog/comprehensive-vs-collision-car-insurance-canada/">Comprehensive versus collision</a></li>
        <li><a href="/blog/ontario-auto-insurance-accident-benefits-changes/">Ontario accident benefits changes</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The cheaper listing is only cheaper if it is true.</strong></p>
        <p>The Canadian Insurance Guide covers car coverage beside disability, health and home, with checklists for household changes. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const youngAndNewDriverCarInsuranceCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'auto-insurance',
  slug: 'young-and-new-driver-car-insurance-canada',
  title: 'Car Insurance for New and Young Drivers in Canada',
  excerpt:
    'FSRA says young occasional drivers pay much less than principal drivers. Ontario BDE is 40 hours. List the person who actually drives the car most.',
  content,
});
