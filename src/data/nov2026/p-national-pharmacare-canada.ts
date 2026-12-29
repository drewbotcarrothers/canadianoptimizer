import { batchFooter, batchPost } from './types';

const D = '2026-12-09';
const HUB = '/category/insurance/health-dental/';
const ACT = 'https://laws-lois.justice.gc.ca/eng/acts/P-13.2/FullText.html';
const ABOUT = 'https://www.canada.ca/en/health-canada/services/health-services-benefits/national-pharmacare/about.html';
const WHAT = 'https://www.canada.ca/en/health-canada/services/health-services-benefits/national-pharmacare/whats-covered.html';
const WHO = 'https://www.canada.ca/en/health-canada/services/health-services-benefits/national-pharmacare/whos-covered.html';
const INDEX = 'https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements.html';
const BC = 'https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/british-columbia.html';
const MB = 'https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/manitoba.html';
const PE = 'https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/prince-edward-island.html';
const YT = 'https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/yukon.html';
const YTNEWS = 'https://yukon.ca/en/news/yukon-launches-national-pharmacare-program-improving-access-contraception-and-diabetes-medication';
const YTPROG = 'https://yukon.ca/en/health-and-wellness/care-services/learn-about-yukon-national-pharmacare-program';
const MBHOME = 'https://www.gov.mb.ca/health/pharmacare/index.html';

const disclaimer = `General education, not insurance, tax or legal advice. The Pharmacare Act citation, the payment rule, and the agreement dates are from Justice Laws and the Health Canada agreement pages read on December 9, 2026. Yukon's launch date is from the Government of Yukon news release read the same day. Health Canada's cost ranges for metformin, insulin and other diabetes drugs are that department's published estimates, not a pharmacy quote. No province is described as having signed unless its agreement is linked below. A group benefits booklet can still be the plan that pays for every drug this list does not name. Confirm the annex and the pharmacy claim before you drop coverage.`;

const content = `<div class="container">

    <div class="hook">
        A national pharmacare law is in force, and a pharmacy counter in most of the country still runs on a provincial card. <span class="highlight">The Act pays for a short list, and only where a province or territory has signed.</span> How that list sits beside a workplace plan is part of the <a href="${HUB}">health and dental insurance hub</a>.
    </div>

    <p>The <a href="${ACT}">Pharmacare Act</a>, cited on Justice Laws as S.C. 2024, c. 24, does not by itself pay a pharmacy claim. It requires federal payments only where a province or territory has an agreement, and only for specified contraception and diabetes products at first dollar. Health Canada's pages list four agreements: British Columbia, Manitoba, Prince Edward Island and Yukon. Every other jurisdiction is absent from that list.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Section 6 of the Act is a payment duty that exists only after an agreement. The agreement has to provide universal, single-payer, first-dollar coverage of specific contraception and diabetes products.</li>
            <li>Health Canada's covered-products page names four jurisdictions and says dispensing fees on listed products are included. Delivery fees and pharmacist prescribing fees are not.</li>
            <li>You do not drop a group plan because of this list. Health Canada says private and public plans still cover products outside it. Quebec's duty to join a private drug plan, where you have access, is a provincial rule and is not repealed by this Act.</li>
            <li>A national formulary that pays for essential medicines beyond these agreements is not a benefit you can use at the counter on the pages read for this article. The Act required advice and a list. It did not turn that list into coverage by itself.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#act">What the Act does</a></li>
            <li><a href="#force">What is a benefit today</a></li>
            <li><a href="#who">Who is covered</a></li>
            <li><a href="#table">Signed agreements</a></li>
            <li><a href="#products">What the list includes</a></li>
            <li><a href="#group">Group benefits</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="act">What does the Pharmacare Act actually do?</h2>
    <p>It sets a purpose, a set of principles, and a payment duty that switches on only when the Minister of Health has an agreement with a province or territory. It does not create a federal drug card you apply for on Canada.ca the way you apply for a dental plan.</p>
    <p><a href="${ACT}">The consolidated Pharmacare Act</a> on Justice Laws is cited there as S.C. 2024, c. 24, assented to on October 10, 2024. The page's date-modified line is November 26, 2026. The short title is the Pharmacare Act. "Pharmacare" in the Act means a program that provides coverage of prescription drugs and related products. A "pharmaceutical product" means a prescription drug or related product funded, in whole or in part, through an agreement the Government of Canada is a party to. The full-text page read for this article did not mark a section as not in force. A proposal that is only in a news release, and not in this text or in a signed agreement, is not treated as a benefit below.</p>
    <p>Section 3 says the purpose is to guide work on access, affordability and appropriate use, with provinces, territories, Indigenous peoples and other partners, toward national universal pharmacare. It also supports a national formulary of essential prescription drugs and related products, and a national bulk-purchasing strategy. Section 4 tells the Minister to consider accessibility, affordability, appropriate use and universal coverage, and the Canada Health Act, in that collaboration. Section 5 commits the government to long-term funding for provinces, territories and Indigenous peoples, beginning with drugs for rare diseases, and says funding for provinces and territories must be provided primarily through agreements. That sentence is a funding commitment. It is not a list of rare-disease products you can fill tomorrow.</p>
    <p>Section 6 is the operational part. If the Minister has entered an agreement with a province or territory to do so, the Minister must make payments so the province or territory can increase existing public coverage and provide universal, single-payer, first-dollar coverage for specific prescription drugs and related products intended for contraception or the treatment of diabetes. Subsection 6(2) says any such agreement is to provide first-dollar coverage to patients. The duty is conditional. No agreement, no payment under that subsection. The Act does not, in the text read here, require an agreement with every province. Health Canada's public pages simply list the agreements that exist.</p>
    <p>Later sections are duties to ask for work, not duties to pay a claim. Section 8 requires the Minister, after talking with provinces and territories, to ask the Canadian Drug Agency for a list of essential prescription drugs and related products, no later than the first anniversary of royal assent, to inform a national formulary. Section 9 requires a request for a national bulk-purchasing strategy on the same anniversary. Section 10 requires the Minister to publish a pan-Canadian appropriate-use strategy on the Department of Health website by that anniversary. Section 11 requires a committee of experts within 30 days of royal assent, and a written report to the Minister by the first anniversary. <a href="${ABOUT}">Health Canada's about page</a> says that, as set out in the Act, the government has received the committee's advice, has received the agency's advice on a bulk-purchasing strategy and on a list of essential drugs, and has published the appropriate-use strategy. This article does not summarize recommendations that were not printed on that page.</p>

    <h2 id="force">What is a pharmacy benefit today, and what is not?</h2>
    <p>A listed contraception or diabetes product in a province or territory with a signed agreement is the benefit. Everything else on a national essential-medicines list is not, on these pages, something the pharmacist bills to "national pharmacare."</p>
    <p><a href="${WHAT}">Health Canada's page on what is covered</a> says pharmacare covers a range of birth control options and diabetes medications, including the dispensing fee, and only the listed products. It will not cover delivery fees or pharmacist prescribing fees. Only provinces or territories that have reached an agreement are listed. If yours is not listed, the page tells you to contact the provincial or territorial ministry. The list on that page is British Columbia, Manitoba, Prince Edward Island and Yukon, each pointing at the agreement's annex.</p>
    <p><a href="${ABOUT}">The about page</a> says funding agreements with four provinces and territories make a range of contraception and diabetes medications free at the pharmacy counter. You may still pay delivery fees or prescribing fees. You will not need to coordinate benefits with private insurance for the covered products. Private and public drug plans still cover products outside that set. The same page gives Health Canada's own cost context, which is an estimate, not a claim form: about 3.8 million people in Canada have been diagnosed with diabetes; costs to the health system related to diabetes were estimated at $27 billion in 2018 and could surpass $39 billion by 2028. It says someone in an agreeing province will generally have free access to drugs such as metformin, which can cost about $100 a year, insulin, which can cost between $900 and $1,700 a year, and sulfonylureas and SGLT-2 inhibitors, which can cost from $100 to over $1,000 a year. Those ranges are the department's illustrations of cost, not a promise that every brand is free. The annexes still apply a lower-cost alternative to some brands.</p>
    <p><a href="${INDEX}">The agreements index</a> repeats that products in a signing province or territory are free or at low cost, that you will not need to coordinate benefits with private plans for them, and that other fees such as prescribing or delivery may still apply. It also says the agreements fund supplies to manage and monitor diabetes and to administer medication. That second stream is not identical in every agreement. Read the agreement for the devices, not this sentence, before you assume a sensor is included.</p>

    <h2 id="who">Who is covered under a signed agreement?</h2>
    <p>A resident of a signing province or territory who has that place's public health coverage and a valid prescription for a listed product. Age, income and a workplace plan do not, on Health Canada's page, take you off the list. A federal drug program can.</p>
    <p><a href="${WHO}">The who's-covered page</a> says you generally qualify if you live in a province or territory with an agreement, you are eligible for public health insurance there, and you have a valid prescription and any authorization the product needs. It says you are covered no matter your age, your income, or your private or workplace insurance. If you are covered under a federal public drug benefit program, you keep that program. The page says there may be differences by province and tells you to check the agreement.</p>
    <p>Those differences are real. <a href="${BC}">British Columbia's agreement</a> defines a resident as a person covered under the Medicare Protection Act, including someone eligible for BC PharmaCare's Plan W, and says residents on a federal drug benefit plan keep getting the annex products from that federal plan. <a href="${YTPROG}">Yukon's program page</a> says you are not eligible for the Yukon National Pharmacare Program if you are covered by Indigenous Services Canada's Non-Insured Health Benefits, the Canadian Armed Forces drug plan, Veterans Affairs treatment benefits, Correctional Service Canada, or the Interim Federal Health Program. The pharmacist is told to ask. Automatic enrolment on that page applies only if you are not on one of those federal programs.</p>

    <h2 id="table">Which provinces have signed, and when does coverage start?</h2>
    <p>Four agreements were on Health Canada's list on the day this page was checked. Each one prints an implementation date or, in Yukon's case, a window that the territory later announced as a single day. No other jurisdiction is on the federal list. That absence is "not on the list," not a guess about negotiations.</p>
    <p class="did-you-know" data-info-gain>Status read from the signed agreements and Yukon's own launch notice: <a href="${BC}">British Columbia</a> signed March 6, 2025 and set coverage for March 1, 2026; <a href="${MB}">Manitoba</a> signed February 27, 2025 and set April 15, 2025; <a href="${PE}">Prince Edward Island</a> signed March 5 and March 7, 2025, with coverage from May 1, 2025; <a href="${YT}">Yukon</a> signed March 19 and March 20, 2025, and <a href="${YTNEWS}">the territory announced</a> a launch on April 15, 2026. The other jurisdictions are not on Health Canada's list.</p>
    <table>
        <caption>Pharmacare agreements as of December 9, 2026. Start dates are the implementation dates in the agreements, plus Yukon's launch notice.</caption>
        <thead>
            <tr>
                <th>Jurisdiction</th>
                <th>Signatures on the agreement</th>
                <th>Coverage start</th>
                <th>What the agreement adds</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>British Columbia</td>
                <td><a href="${BC}">Both parties signed March 6, 2025</a></td>
                <td>March 1, 2026</td>
                <td>Universal, single-payer, first-dollar coverage of annex contraception and diabetes products. A separate clause, effective the same day, has B.C. provide free public coverage of hormone replacement therapies the province identifies. Devices and supplies are a second stream under existing PharmaCare rules.</td>
            </tr>
            <tr>
                <td>Manitoba</td>
                <td><a href="${MB}">Both parties signed February 27, 2025</a></td>
                <td>April 15, 2025</td>
                <td>The same first-dollar structure for annex products. The second stream expands public coverage of insulin pumps and advanced glucose monitors. <a href="${MBHOME}">Manitoba's pharmacare page</a> says the Enhanced Pharmacare Program was implemented effective April 15, 2025.</td>
            </tr>
            <tr>
                <td>Prince Edward Island</td>
                <td><a href="${PE}">The province signed March 5, 2025. Canada signed March 7, 2025.</a></td>
                <td>May 1, 2025</td>
                <td>First-dollar coverage of annex products. The second stream expands insulin pumps and blood glucose test strips, or lowers co-pay amounts, under the agreement's wording.</td>
            </tr>
            <tr>
                <td>Yukon</td>
                <td><a href="${YT}">The territory signed March 19, 2025. Canada signed March 20, 2025.</a></td>
                <td>The agreement set a window of April 15 to May 5, 2026, with written confirmation at least 45 days ahead. <a href="${YTNEWS}">Yukon's news release</a>, published April 15, 2026, says the program launches that day.</td>
                <td>First-dollar coverage of annex products. The second stream expands insulin pumps and advanced glucose monitors. The news release says Pacific Blue Cross administers claims and the program is the primary payer even when private insurance exists.</td>
            </tr>
            <tr>
                <td>Alberta, Saskatchewan, Ontario, Quebec, New Brunswick, Nova Scotia, Newfoundland and Labrador, Northwest Territories, Nunavut</td>
                <td>Not listed on <a href="${WHAT}">the covered-products page</a> or <a href="${WHO}">the who's-covered page</a></td>
                <td>Not published as a national-pharmacare start date</td>
                <td>No annex on those federal pages. Public drug coverage remains the provincial or territorial plan. That map is <a href="/blog/provincial-drug-plans-canada/">provincial drug plans</a>.</td>
            </tr>
        </tbody>
    </table>
    <p><a href="${BC}">British Columbia's agreement</a>, and the Manitoba, Prince Edward Island and Yukon agreements linked in the table, each end on March 31, 2029 unless terminated earlier under their own sections. An end date is not a promise that coverage at the pharmacy stops that day. It is the date printed on the funding agreement. First-dollar, in the British Columbia and Yukon agreements, means the listed products are available at no cost at the point of sale, subject to the annex, and the costs named include deductibles, co-payments, premiums and dispensing fees the province recognizes. Single-payer means the provincial or territorial government pays that cost. Universal means the products are available to residents, subject to the limits the agreement itself states. A brand-name exception in an annex is one of those limits.</p>

    <h2 id="products">Which contraceptives and diabetes products are in scope?</h2>
    <p>The categories in each agreement's annex, not every diabetes drug and not every birth-control brand. A lower-cost alternative can leave you paying the gap on a brand the annex names.</p>
    <p><a href="${BC}">British Columbia's annex</a>, which is the one walked here as the pattern, splits diabetes and contraception into tables of active ingredients. Diabetes tables include insulins, metformin, sulfonylureas and several other oral agents. Contraception tables include combined oral products, progestin-only products, an injection, an implant, levonorgestrel, a copper IUD, a hormonal IUD and a vaginal ring. Several lines say a low-cost alternative applies to a named brand, and that the resident may pay a portion for that brand while other free options exist. Some lines need special authority. The other three annexes are the binding list in those places. Do not assume a B.C. line is automatic in Manitoba, PEI or Yukon. Health Canada's covered-products page links each annex for that reason.</p>
    <p><a href="${ABOUT}">The about page</a> describes the contraception range in ordinary language: oral contraceptives, copper and hormonal IUDs, rings, implants and injections, for people in a province or territory with an agreement. It describes diabetes medications such as metformin, insulin, sulfonylureas and SGLT-2 inhibitors, plus supplies to give the drug and to monitor it. The supply stream is where the agreements diverge. British Columbia's second stream names hybrid closed-loop systems, lancets, and extra supplies for pump and monitor users, on existing coverage plans. Manitoba names insulin pumps and advanced glucose monitors. Prince Edward Island names insulin pumps and test strips, including the possibility of a lower co-pay rather than a new free category. Yukon names insulin pumps and advanced glucose monitors. A sensor that is free in one agreement can still be a provincial deductible somewhere else.</p>
    <p><a href="${YTPROG}">Yukon's own program page</a>, updated October 19, 2026, is blunter about exclusions. Covered medications on the Yukon Drug Formulary are free. The lower-cost alternative is what the program pays, and the brand difference is yours. The page says the program does not cover diabetes equipment, supplies or glucose monitors, pain or anti-anxiety drugs for an IUD insertion, GLP-1 receptor agonists such as Ozempic, or anything not listed. It sends those items to the Chronic Disease and Disability Benefits Program or the territorial Pharmacare program. Insulin-pump eligibility on that page is granted every 5 years. Fills are limited to a 100-day supply, with a refill once 66 percent has been used. Those operating rules are Yukon's. They are not printed as national rules on the Health Canada about page.</p>
    <p>Hormone replacement therapy is easy to misfile. <a href="${BC}">British Columbia's agreement</a> says that, effective March 1, 2026, the province will provide free public coverage of hormone replacement therapies it identifies for menopausal symptoms, for all residents. That clause is a B.C. commitment inside the agreement. It is not Annex A, and it is not repeated as a national contraception benefit on Health Canada's covered-products page. If you live outside British Columbia, do not budget on that sentence.</p>

    <h2 id="group">What should you do if you already have group benefits?</h2>
    <p>Keep the group plan unless a specific drug on a specific annex is the only reason you were paying, and even then read the annex and the provincial private-plan rule before you cancel. The bilateral list was not written as a replacement for a full formulary.</p>
    <p>Use this order. It is a decision list, not a benefits determination.</p>
    <ol>
        <li>Confirm the province or territory. If it is not British Columbia, Manitoba, Prince Edward Island or Yukon on <a href="${WHO}">Health Canada's list</a>, this program is not your payer. The public drug plan is the provincial one, and the group plan still matters for the deductible. The provincial rules are <a href="/blog/provincial-drug-plans-canada/">provincial drug plans</a>.</li>
        <li>If you are in one of the four, ask the pharmacist to check the annex or the territorial formulary for that active ingredient, not the brand you hope is covered. A low-cost alternative can leave a difference.</li>
        <li>Ask whether a federal program already covers you. If it does, Health Canada says you keep it, and Yukon's page says you are not on the territorial pharmacare program.</li>
        <li>Do not cancel the group plan to "qualify." Health Canada says private insurance status does not block these products, and that private plans still cover everything outside the list. Cancelling can also breach a provincial rule that is not this Act. Quebec's requirement to join a private plan you are eligible for is described in the provincial article, not repealed here.</li>
        <li>Separate the drug from the device. A free metformin claim does not mean a sensor, a pump or a strip is free. That answer is the second stream of your agreement, or the provincial plan if there is no agreement.</li>
        <li>Budget the fees the federal page excludes: delivery, and a pharmacist prescribing fee. First-dollar in the agreements is aimed at the product, the deductible, the co-payment and the dispensing fee the province recognizes. It is not a promise about every line on a delivery invoice.</li>
        <li>If the group plan is also your dental plan, leaving it can affect a different federal test. Dental eligibility is <a href="/blog/canadian-dental-care-plan-eligibility/">the Canadian Dental Care Plan</a>, not this annex. What a private health policy is for, once the public drug gap is known, is <a href="/blog/private-health-dental-insurance-canada/">private health and dental insurance</a>.</li>
    </ol>
    <p>People who are retiring, or losing a workplace plan in later life, still need the provincial senior rules for every drug the annex does not list. Those co-payments did not vanish in provinces that have not signed. The longer bill, including dental and travel, is <a href="/blog/healthcare-costs-retirement/">healthcare costs in retirement</a>. Out-of-country care is <a href="/blog/travel-medical-insurance-canada/">travel medical insurance</a>. A facility co-payment is <a href="/blog/long-term-care-costs/">long-term care</a>. The order of policies around a group plan is the <a href="/blog/canadian-insurance-planning-guide/">insurance planning guide</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the Pharmacare Act chapter 22 or chapter 24?</h3>
    <p>Chapter 24. <a href="${ACT}">Justice Laws</a> cites the Pharmacare Act as S.C. 2024, c. 24, assented to on October 10, 2024. A citation of chapter 22 does not match that consolidation.</p>
    <h3>Does national pharmacare cover every prescription?</h3>
    <p>No. The payment section is limited to specific products for contraception or diabetes, and only through an agreement. Health Canada's about page says other products stay on private and public plans. Yukon's program page names GLP-1 receptor agonists such as Ozempic as not covered by that program.</p>
    <h3>Which provinces have a start date?</h3>
    <p><a href="${BC}">British Columbia's agreement</a> sets March 1, 2026. <a href="${MB}">Manitoba's</a> sets April 15, 2025, and <a href="${MBHOME}">the province's pharmacare page</a> uses the same day for the Enhanced Pharmacare Program. <a href="${PE}">Prince Edward Island's</a> sets May 1, 2025. <a href="${YT}">Yukon's agreement</a> set a window from April 15 to May 5, 2026, and <a href="${YTNEWS}">the territory's news release</a> says the program launches April 15, 2026. Other jurisdictions have no start date on Health Canada's list.</p>
    <h3>Does a person have to cancel private insurance to get it?</h3>
    <p>No. Health Canada says coverage does not depend on private or workplace insurance, and that you do not coordinate benefits for the covered products. Yukon says the program pays first even if you have private insurance. A federal drug plan is the exception the who's-covered page and the Yukon page both describe: you stay on the federal plan. Cancelling a group plan can still drop drugs, devices and dental that this list does not include.</p>
    <h3>Are diabetes devices free everywhere the drugs are free?</h3>
    <p>No. Each agreement has a second stream, and the products are not the same. Yukon's program page says diabetes equipment, supplies and glucose monitors are not covered by the Yukon National Pharmacare Program and points to other territorial programs. Read the annex and the device clause for your province before you treat a sensor as included.</p>
    <h3>Is a full national formulary in force as coverage?</h3>
    <p>Not as a benefit you can bill. The Act required a list of essential drugs to inform a formulary, a bulk-purchasing strategy, an appropriate-use strategy and an expert report, on deadlines tied to royal assent. Health Canada says that advice has been received and the strategy has been published. The pages read for this article do not turn that list into first-dollar coverage outside the four agreements. Treat any wider list that is only proposed as not in force until an agreement or the Act says a pharmacy can bill it.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ACT}">Justice Laws: Pharmacare Act, S.C. 2024, c. 24</a>, reviewed December 9, 2026</li>
        <li><a href="${ABOUT}">Health Canada: About national pharmacare</a>, reviewed December 9, 2026</li>
        <li><a href="${WHAT}">Health Canada: What's covered by national pharmacare</a>, reviewed December 9, 2026</li>
        <li><a href="${WHO}">Health Canada: Who's covered under national pharmacare</a>, reviewed December 9, 2026</li>
        <li><a href="${INDEX}">Health Canada: National pharmacare bilateral agreements</a>, reviewed December 9, 2026</li>
        <li><a href="${BC}">Health Canada: Canada–British Columbia pharmacare funding agreement</a>, reviewed December 9, 2026</li>
        <li><a href="${MB}">Health Canada: Canada–Manitoba pharmacare funding agreement</a>, reviewed December 9, 2026</li>
        <li><a href="${PE}">Health Canada: Canada–Prince Edward Island pharmacare funding agreement</a>, reviewed December 9, 2026</li>
        <li><a href="${YT}">Health Canada: Canada–Yukon pharmacare funding agreement</a>, reviewed December 9, 2026</li>
        <li><a href="${YTNEWS}">Government of Yukon: Yukon National Pharmacare Program launch, April 15, 2026</a>, reviewed December 9, 2026</li>
        <li><a href="${YTPROG}">Government of Yukon: Learn about the Yukon National Pharmacare Program</a>, reviewed December 9, 2026</li>
        <li><a href="${MBHOME}">Government of Manitoba: Pharmacare Program, including the Enhanced Pharmacare Program</a>, reviewed December 9, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/provincial-drug-plans-canada/">Provincial drug plans</a> — the deductible, co-payment or premium that still applies to drugs this list does not name.</li>
        <li><a href="/blog/private-health-dental-insurance-canada/">Private health and dental insurance</a> — what a workplace plan is for once a short public list exists.</li>
        <li><a href="/blog/canadian-dental-care-plan-eligibility/">Canadian Dental Care Plan</a> — a different federal benefit, with a private-coverage test this drug list does not use.</li>
        <li><a href="/blog/healthcare-costs-retirement/">Healthcare costs in retirement</a> — the bill after a provincial plan and a short federal list.</li>
        <li><a href="/blog/provincial-benefits-programs-canada/">Provincial benefits</a> — how to separate a provincial test from a federal one.</li>
        <li><a href="/blog/travel-medical-insurance-canada/">Travel medical insurance</a> — care outside Canada, which an annex does not pay.</li>
        <li><a href="/blog/long-term-care-costs/">Long-term care costs</a> — facility charges, not a drug co-payment.</li>
        <li><a href="/blog/canadian-insurance-planning-guide/">Insurance planning guide</a> — which policy to keep when a public list grows.</li>
    </ul>

    <div class="cta-section">
        <p><strong>A short public list does not replace the rest of the plan.</strong></p>
        <p>The Canadian Insurance Guide walks through health, dental, disability, life and travel coverage, including what a workplace plan still pays. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">See the Insurance Guide</a>
    </div>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/vision-care-coverage-canada/">Vision care coverage</a></li>
        <li><a href="/blog/ambulance-fees-canada/">Ambulance fees</a></li>
        <li><a href="/blog/health-spending-account-canada/">Health spending accounts</a></li>
    </ul>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const nationalPharmacareCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'health-dental',
  slug: 'national-pharmacare-canada',
  title: 'National Pharmacare in Canada: What the Pharmacare Act Covers So Far',
  excerpt:
    'The Pharmacare Act, S.C. 2024, c. 24, funds contraception and diabetes drugs only where a province has signed. Who is covered, start dates, and what is still not a benefit.',
  content,
});
