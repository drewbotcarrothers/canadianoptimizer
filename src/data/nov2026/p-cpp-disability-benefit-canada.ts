import { batchFooter, batchPost } from './types';

const D = '2026-12-01';
const HUB = '/category/government-benefits/disability/';
const OVER = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html';
const ELIG = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/eligibility.html';
const AMT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/benefit-amount.html';
const PAY = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html';
const APPLY = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/apply.html';
const AFTER = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/after-apply.html';
const RECV = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html';
const PRDB = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-post-retirement-disability-benefit.html';
const CHILD = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html';
const TOOL = 'https://www.canada.ca/en/employment-social-development/programs/pension-plan-disability-benefits/reports/toolkit.html';
const RECON = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/request-reconsideration.html';
const SST = 'https://www.sst-tss.gc.ca/en';
const T4 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html';
const ACT = 'https://laws-lois.justice.gc.ca/eng/acts/C-8/section-42.html';
const CDBA = 'https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount.html';
const CDBP = 'https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/payments.html';
const DTC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html';

const disclaimer = `General education, not tax, medical, insurance or benefits advice. Eligibility rules, form names, processing times and dollar amounts come from Service Canada, the Canada Pension Plan statute, the Canada Revenue Agency and the Canada Disability Benefit pages, read on December 1, 2026. The 2026 maximum and the July 2026 average are for the Canada Pension Plan disability benefit as the payment-amounts page states them. The flat-rate piece subtracted from that maximum, and the yearly totals, are our arithmetic, not a second published figure and not your award. A group long-term disability offset is a contract term. This page does not state a national offset percentage. Quebec contributors use the Quebec Pension Plan. Confirm the file with Service Canada and the return with the CRA.`;

const content = `<div class="container">

    <div class="hook">
        A Canada Pension Plan disability benefit is a monthly pension for a disability that stops regular work. It is not the disability tax credit, and it is not the Canada Disability Benefit. <span class="highlight">For 2026 the maximum is $1,741.20 a month.</span> The rules, the forms and the appeal path are in our <a href="${HUB}">disability benefits hub</a>.
    </div>

    <p>You qualify if you are between 18 and 65, the disability is severe and prolonged, and your Canada Pension Plan contributions meet the test <a href="${ELIG}">Service Canada</a> applies to the years before work stopped. For 2026 the maximum is $1,741.20 a month. The average for new beneficiaries in July 2026 is $1,236.32, on the <a href="${PAY}">payment-amounts page</a>. The benefit is taxable. It is a different program from the Canada Disability Benefit and from the disability tax credit.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Severe means you cannot regularly do any substantially gainful work. Prolonged means the disability is long-term and of indefinite duration, or likely to result in death.</li>
            <li>The usual contribution test, on the <a href="${TOOL}">toolkit</a>, is 4 of the last 6 years, or 3 of those 6 years with at least 25 years of contributions in total. A late applicant is tested on the date the disability began.</li>
            <li>The 2026 payment is a flat $610.46, on the <a href="${AMT}">amount page</a>, plus an amount tied to contributions. At the maximum, that second piece is $1,130.74, our subtraction.</li>
            <li>A terminal illness, defined on the <a href="${APPLY}">apply page</a> as likely to result in death within 6 months, is aimed at a decision in 5 business days. Other files are aimed at 120 calendar days.</li>
            <li>At 65 the disability benefit becomes a retirement pension on its own. You ask for a reconsideration within 90 days of receiving the decision, on the <a href="${RECON}">reconsideration page</a>, then appeal to the Social Security Tribunal within 90 days of the new decision.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#qualify">Who qualifies</a></li>
            <li><a href="#amount">The 2026 amount</a></li>
            <li><a href="#compare">Four disability programs</a></li>
            <li><a href="#prdb">After a retirement pension has started</a></li>
            <li><a href="#children">A child's payment</a></li>
            <li><a href="#apply">How to apply</a></li>
            <li><a href="#no">A refusal</a></li>
            <li><a href="#tax">Tax on the 2025 return</a></li>
            <li><a href="#work">Working while paid</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="qualify">Who qualifies for the CPP disability benefit?</h2>
    <p>Three tests, all of them, on <a href="${ELIG}">Service Canada's eligibility page</a>: age, the disability, and contributions. The age band on that page is between 18 and 65. The <a href="${OVER}">overview</a> says the payment is for someone over 18 and under 65 who is unable to work because of a disability. A person who recently turned 65 is still encouraged to apply, because a retroactive payment may remain. Someone already on a CPP retirement pension for less than 15 months may still qualify for this benefit. Someone who has been on that pension for more than 15 months is pointed to the post-retirement disability benefit, and an application for the disability benefit is also considered for that other payment.</p>
    <p>The disability test is stated in plain words on the eligibility page and in statute on <a href="${ACT}">section 42 of the Canada Pension Plan</a>. The statute says a person is disabled only if they have a severe and prolonged mental or physical disability. Severe means the person is incapable regularly of pursuing any substantially gainful occupation. Prolonged means the disability is likely to be long continued and of indefinite duration, or is likely to result in death. The <a href="${TOOL}">toolkit glossary</a> uses the same pair: severe only if it usually or always prevents any substantially gainful work, and prolonged only if it is likely to be long-term and of indefinite duration or likely to result in death. Section 42 says "substantially gainful" has the meaning that may be prescribed, and that section does not print a dollar. The toolkit's eligibility text does. It says a substantially gainful job is work where a person earns, or is capable of earning, an amount equal to or more than the maximum annual CPP disability pension, and for 2026 it prints $20,971.45. The glossary on the same page describes the test as more than 12 times the maximum monthly amount and does not multiply that out. That product is not stated as $20,971.45, and this article does not treat twelve times the January monthly maximum as the toolkit's line.</p>
    <p>Contributions are counted in the 6 years before the disability stopped you from working. <a href="${TOOL}">The CPP disability toolkit</a> says you have enough if you contributed in 4 of the last 6 years, or for at least 25 years including 3 of the last 6 years, or you received CPP disability benefits in the past, are reapplying, and contributed every year since that benefit ended. The eligibility page states the first two of those routes and then points to the late-applicant provision, child-rearing, work in another country, and a division of contributions after a divorce or separation. The toolkit says the late-applicant provision looks at the years before the disability began, rather than only the last 6 years, if you had enough contributions when the disability began, the disability has been severe and prolonged since that date, and you are still unable to work at any substantially gainful occupation. You do not file a separate late-applicant form. It is considered when you apply. The toolkit glossary says an incapacity provision lets the program treat an application as received earlier if you were mentally or physically incapable of forming or expressing the intent to apply. That glossary entry does not print a time limit or a form name.</p>
    <p>If you live in Quebec and worked there, or you live outside Canada and Quebec was the last place you lived in Canada, the eligibility page says to apply for the Quebec Pension Plan disability benefit instead. Contributions to one plan count toward the other. This page does not state Quebec amounts. The retirement pension, which is a different benefit built from the same contributions, is <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>. How to file for that pension, including the automatic change at 65 from a disability benefit, is <a href="/blog/how-to-apply-for-cpp/">how to apply for CPP</a>.</p>

    <h2 id="amount">How much is the CPP disability benefit in 2026?</h2>
    <p>Two parts, on the <a href="${AMT}">amount page</a>: a basic monthly amount of $610.46 for 2026, plus an additional amount based on how much you contributed. The maximum monthly payment for 2026 is $1,741.20. The same page lists an average monthly amount for new beneficiaries, as of October 2025, of $1,236.32, and it says neither the maximum nor the average is guaranteed. The <a href="${PAY}">CPP payment-amounts page</a>, which is the table this article treats as the current published pair, labels the average for new beneficiaries as July 2026 and prints $1,236.32, with a 2026 maximum of $1,741.20. The <a href="${OVER}">overview</a> prints the same pair and calls the average the July 2026 figure. The dollar matches across the three pages. The date label on the amount page does not. The next payment date on the overview is December 22, 2026.</p>
    <p>Subtracting the flat $610.46 from the $1,741.20 maximum leaves $1,130.74. That difference is our arithmetic for the earnings-related piece at the 2026 maximum. It is not a third figure Service Canada prints. Twelve times $1,741.20 is $20,894.40, also our multiplication, for a year at the maximum. The payment-amounts page says maximum amounts in its table are for benefits beginning in January 2026, and that maximums increase every month because of the CPP enhancement. A benefit that begins later than January 2026 can have a different maximum. Use the award letter, not this ceiling, for the month you actually start.</p>
    <p>A disability benefit and a survivor's pension are paid as one combined monthly amount. The amount page states a maximum of $1,756.14 as of January 2026. The payment-amounts table shows the same $1,756.14 as the 2026 maximum for a combined survivor's pension and disability benefit. Who receives a survivor's pension on its own is <a href="/blog/cpp-survivor-benefit-canada/">the CPP survivor benefit</a>.</p>
    <p>The amount page also says CPP disability does not cover medications, devices or other health costs, and that disability income from a private insurer or a province may continue alongside it. Those other payers may change their own payment if CPP disability is approved. The page tells you to ask the insurer or the social-assistance program. It does not print an offset percentage.</p>

    <h2 id="compare">How does CPP disability compare with the Canada Disability Benefit, the DTC and group LTD?</h2>
    <p>They answer different questions, and approval for one is not approval for the others. The comparison below uses only amounts those programs publish. A group long-term disability plan has no national amount.</p>
    <p class="did-you-know" data-info-gain>At the 2026 CPP disability maximum, $1,741.20 is the flat $610.46 plus $1,130.74 from contributions, our subtraction, or $20,894.40 over 12 months. The Canada Disability Benefit maximum for July 2026 to June 2027 is $204.20 a month and is not taxable. The disability tax credit is a non-refundable credit, not a monthly pension. A group LTD payment is set by the contract, which may drop once CPP disability is approved.</p>
    <div class="table-wrapper">
        <table>
            <caption>CPP disability, the Canada Disability Benefit, the disability tax credit and group long-term disability</caption>
            <thead>
                <tr><th>Program</th><th>Test</th><th>Amount published for this period</th><th>Who pays</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>CPP disability benefit</td>
                    <td>Severe and prolonged. Cannot regularly do substantially gainful work. Contribution test. Between 18 and 65.</td>
                    <td>2026 maximum $1,741.20 a month. July 2026 average for new beneficiaries $1,236.32. Flat piece $610.46.</td>
                    <td>Service Canada. Taxable. Reported on a T4A(P).</td>
                </tr>
                <tr>
                    <td>Canada Disability Benefit</td>
                    <td>Disability tax credit already approved. Age, residence and a filed return. Income-tested.</td>
                    <td>Maximum $204.20 a month for July 2026 to June 2027, from 2025 family net income.</td>
                    <td>Service Canada. Not taxable, and the payments page says no tax slip is issued.</td>
                </tr>
                <tr>
                    <td>Disability tax credit</td>
                    <td>A severe and prolonged impairment, certified and approved. The credit guide is the form itself.</td>
                    <td>A non-refundable credit. This table does not restate the credit's dollar amount.</td>
                    <td>The CRA. It reduces tax. It is not a monthly pension.</td>
                </tr>
                <tr>
                    <td>Group or private long-term disability</td>
                    <td>The definition in the insurance contract.</td>
                    <td>Not published as a national rate. The contract sets the monthly benefit.</td>
                    <td>The insurer. Service Canada says that payer may change its payment if CPP disability is approved.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>The Canada Disability Benefit figures are on the <a href="${CDBA}">amount page</a>: $204.20 a month for July 2026 to June 2027, calculated from the 2025 return. The <a href="${CDBP}">payments page</a> says the benefit is non-taxable, does not have to be reported as income, and does not produce a tax slip. Who qualifies, and why the estimator can still show an older maximum, is the <a href="/blog/canada-disability-benefit-guide/">Canada Disability Benefit guide</a>. The <a href="${DTC}">disability tax credit page</a> calls the credit non-refundable and says you may apply if you have a severe and prolonged impairment, then claim it at tax time if the CRA approves. The certification, the refusals and the Registered Disability Savings Plan that hangs off an approval are the <a href="/blog/disability-tax-credit-canada-guide/">disability tax credit guide</a> and <a href="/blog/rdsp-grants-bonds-canada/">RDSP grants and bonds</a>. A private plan's own-occupation or any-occupation wording, and the way an offset is written, are the <a href="/blog/disability-insurance-canada-guide/">disability insurance guide</a>. Employment Insurance sickness benefits are a shorter, different test, covered in <a href="/blog/employment-insurance-benefits-canada/">employment insurance</a>.</p>

    <h2 id="prdb">What if you are already receiving a CPP retirement pension?</h2>
    <p>The post-retirement disability benefit is the flat-rate piece, not a second copy of the full disability pension. <a href="${PRDB}">Service Canada's post-retirement disability page</a> says it is for someone under 65 who is already receiving the CPP retirement pension and then becomes disabled, and that the other eligibility criteria match the disability pension. For 2026 the amount is $610.46. It is paid on top of the retirement pension until 65. At 65 the post-retirement disability payment stops and the retirement pension continues. There is no separate application. You complete a CPP disability application, and Service Canada checks this benefit. A dependent child can receive a disabled contributor's child benefit. The same page says CPP income can change the Guaranteed Income Supplement, the Allowance, the Allowance for the Survivor, Employment Insurance, provincial social assistance and most workers' compensation, and that it may also change an employer pension or private disability insurance. Ages 60 to 64 on the Allowance are <a href="/blog/oas-allowance-60-64-canada/">the Allowance and the Allowance for the Survivor</a>.</p>

    <h2 id="children">Can a child receive a payment?</h2>
    <p>Yes, a flat monthly amount, if you qualify and the child is a dependant. The <a href="${CHILD}">children's benefits page</a> describes a disabled contributor's child benefit for a child of someone on the CPP disability benefit or the post-retirement disability benefit, separate from the surviving child's benefit. For 2026 the maximum is $307.81 a month under 18, $307.81 for a student aged 18 to 25 in school full time, and $153.91 for a student in that age range attending part time. The payment-amounts page shows those three figures as both the average and the maximum. A child can be paid a maximum of 2 children's benefits. Include the children on the disability application. Under 18, the person with decision-making responsibility applies, using the form for children of a disabled contributor, ISP-1152, or the online path inside the disability application. From 18 to 25 the student applies and files school attendance on ISP-1402. The payment goes to the disabled contributor for a child under 18 who lives with them, and directly to the student from 18 to 25. If the disability benefit stops, the child's payment can stop too, with one exception the receiving page states: if you turn 65 and the child's benefit is still active when the disability benefit converts to a retirement pension, it may continue while the child remains eligible.</p>

    <h2 id="apply">How do you apply, including for a terminal illness?</h2>
    <p>Apply as soon as the disability is severe and prolonged. The <a href="${APPLY}">apply page</a> says the date Service Canada receives the application can affect when the benefit starts. The <a href="${RECV}">receiving page</a> says that if you qualify, the benefit starts 4 months after the disability was found to be severe and prolonged, and that you may receive up to 11 months of payments retroactively from the date the application was received. Two steps: the application, then the medical form.</p>
    <p>Online, use My Service Canada Account, open Canada Pension Plan, and choose the disability application. On paper, terminal illness uses the Terminal Illness Application for Disability Benefits under the Canada Pension Plan, ISP-2530A. A severe and prolonged disability that is not a terminal illness uses the Application for Canada Pension Plan Disability Benefits, ISP-1151. The medical form follows the same split: ISP-2530B, the Terminal Illness Medical Attestation, or ISP-2519, the medical report. Complete sections 1 and 2 before the form goes to the practitioner. If an insurer or a provincial agency is already paying a disability benefit, you can ask them to mail the most recent medical report instead. Service Canada pays up to $175 to the practitioner for the medical form. Anything above $175 is yours to pay. The consent form for Service Canada to collect personal information is ISP-2502. Someone who only needs to talk to Service Canada for you uses ISP-1603, which does not authorize them to apply, change the payment address, or change tax withholding. Someone who must administer the benefit uses the certificate of incapability, ISP-3505, and then ISP-3506 or ISP-3507.</p>
    <p>Service Canada aims to decide within 120 calendar days, which the apply page also calls 4 months. A terminal illness is faster. The apply page defines a terminal illness as a disease that cannot be cured or adequately treated and is likely to result in death within 6 months, and it aims to process that file within 5 business days once the illness is confirmed. A grave condition, described as a rapidly progressive medical condition with a high probability of meeting the eligibility criteria, is aimed at 30 calendar days. The <a href="${AFTER}">after-you-apply page</a> summarizes the same three tracks as 120 days, 5 days for a terminal illness, and 30 days for a grave condition, and it says priority processing is only for files that are eligible. The apply page's "5 business days" is the more specific of the two terminal-illness statements. The grave-condition list on the apply page is:</p>
    <ul>
        <li>Acute lymphoblastic leukemia, acute myeloid leukemia, adrenocortical cancer, amyloidosis, anal cancer, appendiceal cancer, bladder cancer that is metastatic or stage IV, brain cancer, breast cancer that is metastatic or recurrent, cervical carcinoma, colorectal cancer, endometrial cancer, esophageal cancer, follicular lymphoma, gallbladder cancer, kidney cancer, liver cancer, lung cancer, malignant melanoma, malignant tumours of the small intestine, multiple myeloma, ovarian cancer, pancreatic cancer, stomach cancer, thymus cancer, uterine sarcoma.</li>
        <li>Chronic kidney disease, chronic liver disease, idiopathic pulmonary fibrosis, post-inflammatory pulmonary fibrosis.</li>
        <li>Alzheimer's disease with early onset under 60, amyotrophic lateral sclerosis, frontotemporal dementia, Huntington disease, muscular dystrophy with adult onset, Parkinson's disease, primary cerebellar degeneration, progressive polyneuropathy, quadriplegia and quadriparesis, schizophrenia, vascular dementia.</li>
    </ul>
    <ul class="checklist">
        <li>Apply in My Service Canada Account, or mail ISP-1151, or mail ISP-2530A if the illness is terminal.</li>
        <li>Send the matching medical form, ISP-2519 or ISP-2530B, after sections 1 and 2 are filled in.</li>
        <li>Ask an insurer or a province that already pays you to mail its latest medical report, if that route applies.</li>
        <li>Upload ISP-2502 if the application asks for consent to collect personal information.</li>
        <li>Add each dependent child so the children's benefit is on the same file.</li>
        <li>Keep a copy of every page, and the name and time of any call.</li>
        <li>Expect a decision letter with the monthly amount and the first payment date, or the reason for a refusal. The after-you-apply page says to allow the processing time before you follow up, and that status appears in My Service Canada Account after a decision.</li>
    </ul>

    <h2 id="no">What if the decision is no?</h2>
    <p>You have 90 days from the date you receive the decision letter to ask for a reconsideration. The <a href="${AFTER}">after-you-apply page</a> states that deadline, and the <a href="${RECON}">reconsideration page</a> repeats it for CPP disability benefits among other CPP decisions. A Service Canada employee who did not make the first decision reviews the file. For a disability or post-retirement disability decision the paper form is ISP-1145. Other CPP decisions use ISP-1238. You can also submit the request in My Service Canada Account or in a signed letter that includes your name, address, telephone number, social insurance number or client number, why you disagree, any new information, and the date. Reconsiderations can take several months. The new decision arrives by mail. If you disagree with that new decision, you have 90 days to appeal to the <a href="${SST}">Social Security Tribunal</a>. The reconsideration page says the tribunal is independent of Service Canada. A representative at the tribunal is a separate appointment from the consent form that lets someone speak to Service Canada.</p>

    <h2 id="tax">How is the benefit taxed?</h2>
    <p>It is income. The <a href="${RECV}">receiving page</a> says that if you live in Canada, tax is not taken off the monthly payment automatically, and that you can ask for monthly tax deductions so the balance is not all due at filing. Tax slips are downloaded in My Service Canada Account. For benefits received in 2025, the CRA's <a href="${T4}">line 11400 page</a> says you get a T4A(P). Box 20 is total CPP or QPP benefits and goes on line 11400 of the 2025 return. Box 16 is the disability benefit, it is already inside box 20, and it goes on line 11410. The page says not to add box 16 into line 11400 a second time. Box 17 is the child benefit and is also inside box 20. A lump sum received in 2025 that includes earlier years is reported in full on line 11400 of that 2025 return, with a letter from Service Canada if the slip does not break the years out. This article does not restate a 2026 slip instruction the line 11400 page does not print.</p>

    <h2 id="work">What happens if you work, go to school, or turn 65?</h2>
    <p>Report work, and some volunteering and school, or the payment can be reviewed and some of it repaid. The receiving page says to contact Service Canada when you return to work and earn over $7,400 before tax in 2026. Its 2026 earnings table has three rows. Below $7,400 there is no impact. At $20,971.45 or above you are likely no longer eligible, because that level shows a capacity to work regularly. The middle row is printed in the page source as the characters "$7,400-$20,971.54.09" and is described as a range that may affect benefits. Those two upper figures are not the same number. This article does not repair the cell. A return to work on a regular basis can include a 3-month work trial while benefits continue, so Service Canada can see whether the work lasts. Benefits that stopped because of work, volunteering or school can be restarted without the usual application if the same or a related disability returns. The page's reinstatement example uses a return within 2 years.</p>
    <p>Volunteering or school of more than 15 hours a week for 4 months or longer has to be reported, including study time. Under 15 hours a week does not, on that page, even if it lasts longer than 4 months. Finishing a school, trade or rehabilitation program also has to be reported. Most people can study or volunteer and keep the benefit. The activity can still be read as evidence of a capacity to work.</p>
    <p>The benefit stops if you can work or study or volunteer on a regular basis, if you no longer meet the severe-and-prolonged test, or when you turn 65. At 65 it changes to a CPP retirement pension automatically, and that pension will be less than the disability benefit. The post-retirement disability benefit stops at 65 and the retirement pension continues. You can also apply for Old Age Security and the Guaranteed Income Supplement. You can cancel the disability benefit up to 12 months after the first payment, by a signed letter. Tell Service Canada when someone who is being paid dies, so the estate is not left with an overpayment. A survivor's pension, the one-time death benefit and a child's benefit are separate applications.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the CPP disability benefit the same as the disability tax credit?</h3>
    <p>No. CPP disability asks whether you can work regularly at any substantially gainful occupation, and it requires contributions. The disability tax credit asks whether a severe and prolonged impairment exists, and it is a non-refundable credit on the return. An approval for one is not an approval for the other.</p>
    <h3>Does a Canada Disability Benefit approval replace this application?</h3>
    <p>No. The Canada Disability Benefit uses the disability tax credit as its gate and pays a maximum of $204.20 a month for July 2026 to June 2027. CPP disability uses the work test and the contribution test and pays up to $1,741.20 a month in 2026. Each application stands on its own.</p>
    <h3>What is the 2026 maximum if my contributions were not at the ceiling?</h3>
    <p>There is no personal maximum other than the national one. The amount page says your payment is the $610.46 flat amount plus an additional amount from your own contributions, and that $1,741.20 is the 2026 ceiling, not a promise. The estimate is the decision letter.</p>
    <h3>Can someone apply years after work stopped?</h3>
    <p>Yes. The late-applicant provision on the toolkit looks at contributions on the date the disability began, if the disability has stayed severe and prolonged and you still cannot do substantially gainful work. It is considered inside the ordinary application. The date the application is received still affects when payments start, including the limit of 11 months of retroactive payments.</p>
    <h3>Will a private disability plan keep paying the same amount?</h3>
    <p>Not necessarily. Service Canada says a private insurer or a provincial program may change its payment if CPP disability is approved, and that you should ask that payer. No national offset percentage is published on the pages read for this article.</p>
    <h3>What happens at 65?</h3>
    <p>The receiving page says the disability benefit automatically changes to a CPP retirement pension, and that the retirement pension is less than the disability benefit. The page does not describe a separate retirement application for that change. Old Age Security and the Guaranteed Income Supplement are separate.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OVER}">Service Canada: Canada Pension Plan disability benefits, overview</a>, reviewed December 1, 2026</li>
        <li><a href="${ELIG}">Service Canada: CPP disability benefits, do you qualify</a>, reviewed December 1, 2026</li>
        <li><a href="${AMT}">Service Canada: CPP disability benefits, how much you could receive</a>, reviewed December 1, 2026</li>
        <li><a href="${PAY}">Service Canada: Canada Pension Plan pensions and benefits, monthly payment amounts</a>, reviewed December 1, 2026</li>
        <li><a href="${APPLY}">Service Canada: CPP disability benefits, apply</a>, reviewed December 1, 2026</li>
        <li><a href="${AFTER}">Service Canada: CPP disability benefits, after you apply</a>, reviewed December 1, 2026</li>
        <li><a href="${RECV}">Service Canada: CPP disability benefits, receiving your benefit</a>, reviewed December 1, 2026</li>
        <li><a href="${PRDB}">Service Canada: Canada Pension Plan post-retirement disability benefit</a>, reviewed December 1, 2026</li>
        <li><a href="${CHILD}">Service Canada: Canada Pension Plan benefits for children under 25</a>, reviewed December 1, 2026</li>
        <li><a href="${TOOL}">Employment and Social Development Canada: CPP disability benefit toolkit</a>, reviewed December 1, 2026</li>
        <li><a href="${RECON}">Service Canada: request a reconsideration of a CPP decision</a>, reviewed December 1, 2026</li>
        <li><a href="${SST}">Social Security Tribunal of Canada</a>, reviewed December 1, 2026</li>
        <li><a href="${ACT}">Justice Laws: Canada Pension Plan, section 42</a>, reviewed December 1, 2026</li>
        <li><a href="${T4}">Canada Revenue Agency: line 11400, CPP or QPP benefits, including the T4A(P)</a>, reviewed December 1, 2026</li>
        <li><a href="${CDBA}">Service Canada: Canada Disability Benefit, how much you could receive</a>, reviewed December 1, 2026</li>
        <li><a href="${CDBP}">Service Canada: Canada Disability Benefit, payments, including the tax note</a>, reviewed December 1, 2026</li>
        <li><a href="${DTC}">Canada Revenue Agency: disability tax credit</a>, reviewed December 1, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/canada-disability-benefit-guide/">Canada Disability Benefit</a></li>
        <li><a href="/blog/disability-tax-credit-canada-guide/">Disability tax credit</a></li>
        <li><a href="/blog/rdsp-grants-bonds-canada/">RDSP grants and bonds</a></li>
        <li><a href="/blog/disability-insurance-canada-guide/">Disability insurance</a></li>
        <li><a href="/blog/employment-insurance-benefits-canada/">Employment insurance</a></li>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for the CPP retirement pension</a></li>
        <li><a href="/blog/cpp-survivor-benefit-canada/">CPP survivor's pension and death benefit</a></li>
        <li><a href="/blog/oas-allowance-60-64-canada/">The Allowance and the Allowance for the Survivor</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>CPP disability is one application. The credit and the Canada Disability Benefit are two more.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much, how to apply and what happens next for each major federal benefit, including CPP disability. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cpp-disability-vs-dtc-vs-ltd/">CPP disability vs the disability tax credit vs long-term disability</a> &middot; <a href="/blog/long-term-disability-benefits-taxable-canada/">Are long-term disability benefits taxable in Canada?</a> &middot; <a href="/blog/short-term-disability-vs-ei-sickness-canada/">Short-term disability vs EI sickness: which pays and when</a> &middot; <a href="/blog/cpp-childrens-benefit-canada/">CPP children's benefit: amounts, age limits and student rules</a> &middot; <a href="/blog/cpp-death-benefit-canada/">CPP death benefit: who gets it and how to apply</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/cpp-post-retirement-disability-benefit-canada/">CPP Post-Retirement Disability Benefit</a></li>
        <li><a href="/blog/odsp-ontario-disability-support-program-canada/">Ontario Disability Support Program (ODSP)</a></li>
        <li><a href="/blog/bc-disability-assistance-pwd-guide/">BC Disability Assistance (PWD)</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const cppDisabilityBenefitCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'disability',
  slug: 'cpp-disability-benefit-canada',
  title: 'CPP Disability Benefit: Who Qualifies, How Much and How to Apply',
  excerpt:
    'Who qualifies for the CPP disability benefit, the 2026 maximum of $1,741.20 a month, the contribution and late-applicant tests, terminal-illness processing, and how it differs from the Canada Disability Benefit.',
  content,
});
