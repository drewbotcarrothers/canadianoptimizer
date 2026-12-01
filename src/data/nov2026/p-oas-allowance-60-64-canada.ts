import { batchFooter, batchPost } from './types';

const D = '2026-12-01';
const HUB = '/category/government-benefits/seniors-cpp-oas/';
const PAY = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html';
const ALLOW = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance.html';
const AELIG = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/eligibility.html';
const AAMT = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/benefit-amount.html';
const AAPP = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/apply.html';
const AWHILE = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/while-receiving.html';
const SURV = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor.html';
const SELIG = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor/eligibility.html';
const SAPP = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor/apply.html';
const SWHILE = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor/while-receiving.html';
const L146 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-14600-net-federal-supplements.html';

const disclaimer = `General education, not tax or benefits advice. Age rules, residence rules, income cut-offs and maximums come from Service Canada and the Canada Revenue Agency, read on December 1, 2026. Dollar maximums are for the October to December 2026 quarter. January to March 2027 dollar amounts are not published on the payment page read that day. Pat, Jordan and Sam are labelled examples. Their incomes were chosen for the arithmetic. They are not a real household and not a quote of what Service Canada will pay at that income. The yearly ceilings and the employment-earnings reduction are our multiplication of published figures. Confirm the payment with the Old Age Security estimator or the decision letter.`;

const content = `<div class="container">

    <div class="hook">
        Old Age Security is an age-65 pension. The Allowance is the payment for the years just before that, and only for some households. <span class="highlight">For October to December 2026 it is up to $1,448.06 a month.</span> The rules for both the Allowance and the Allowance for the Survivor are in our <a href="${HUB}">CPP, OAS and GIS hub</a>.
    </div>

    <p>The Allowance is a tax-free payment at ages 60 to 64 when a spouse or partner receives Old Age Security and can receive the Guaranteed Income Supplement, with 10 years in Canada since age 18. For October to December 2026 the maximum is $1,448.06 a month under $42,768, and the Allowance for the Survivor pays up to $1,726.18 under $31,152, on the <a href="${PAY}">payment-amounts page</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The Allowance needs a spouse or common-law partner on Old Age Security who is eligible for the Guaranteed Income Supplement. The survivor benefit needs a death, and no new spouse or partner.</li>
            <li>Both require age 60 to 64 and 10 years in Canada after age 18, unless a social security agreement fills a shorter residence record. The Allowance eligibility page also requires Canadian citizenship or legal residence. The survivor eligibility page says you live in Canada. The payment-amounts page states Canadian citizenship or legal residence for the survivor as well.</li>
            <li>October to December 2026 ceilings and cut-offs are in the table below. The January to March 2027 dollar amounts are not on that page. The page does say benefits will rise 0.4% that quarter.</li>
            <li>You apply. A spouse's death while you are already on the Allowance converts the file to the survivor benefit without a new application.</li>
            <li>File a return by April 30. The July letter renews, cuts or stops the payment from the prior year's net income. The slip still has to be reported, then deducted when income is low enough.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who qualifies</a></li>
            <li><a href="#quarter">This quarter's cut-offs</a></li>
            <li><a href="#couple">A labelled couple</a></li>
            <li><a href="#earn">Employment earnings</a></li>
            <li><a href="#sixtyfive">What happens at 65</a></li>
            <li><a href="#apply">Applying</a></li>
            <li><a href="#renew">The July renewal</a></li>
            <li><a href="#tax">Tax and the slip</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who can get the Allowance or the Allowance for the Survivor?</h2>
    <p>The Allowance is for a couple. <a href="${AELIG}">The eligibility page</a> requires every one of these: your spouse or common-law partner receives the Old Age Security pension and is eligible for the Guaranteed Income Supplement; you are 60 to 64; you are a Canadian citizen or a legal resident; you have lived in Canada at least 10 years since age 18; neither of you is under a sponsorship agreement that still blocks the benefit; and your combined annual net income is under the threshold. The <a href="${ALLOW}">overview</a> shortens the partner test to someone who receives Old Age Security and is eligible for the supplement, and it says to apply 6 to 11 months before you turn 60, or as soon as possible if you are already in that age band. The <a href="${PAY}">payment-amounts page</a> states the partner test as receiving the Guaranteed Income Supplement, and its table row is "receives the GIS and the full OAS pension." Read the eligibility page and the table together: a partial Old Age Security pension is a reason the payment page tells you not to use the maximum tables.</p>
    <p>The Allowance for the Survivor is for one person. <a href="${SELIG}">Its eligibility page</a> requires that your spouse or common-law partner has died and you have not remarried or entered a new common-law relationship, that you are 60 to 64, that you live in Canada, that you have lived in Canada at least 10 years since age 18, that you are not under a sponsorship agreement, and that your annual income is less than $31,152. The payment-amounts page states Canadian citizenship or legal residence for the same benefit. The eligibility page says that you live in Canada, and it does not use the citizenship words. The <a href="${SURV}">overview</a> says you have to apply, and that the application cannot be sent earlier than 11 months before your 60th birthday. If you were already receiving the Allowance and your spouse or partner dies, that same overview says the file is converted to the Allowance for the Survivor automatically.</p>
    <p>Sponsored immigrants cannot receive the Allowance, the Allowance for the Survivor or the Guaranteed Income Supplement for the length of the sponsorship, unless the sponsor has died, is imprisoned for more than 6 months, has been convicted of an offence against you, or declares personal bankruptcy. The eligibility page says that since October 1, 2025, parent and grandparent sponsorships run 20 years rather than 10 in every province except Quebec. Someone who was not sponsored can qualify if the other tests are met. Fewer than 10 years of residence since age 18 can still produce a partial benefit if you lived or worked in a country that has a social security agreement with Canada. The page does not print that partial amount.</p>
    <p>Net income for the test adds private and public pensions, including retirement and disability pensions, Employment Insurance, workers' compensation, salaries, rent, RRSP withdrawals, and taxable interest, dividends and capital gains. It does not add Old Age Security, the Guaranteed Income Supplement, the Allowance, the Allowance for the Survivor, RDSP payments, or GST/HST credit payments. A CPP retirement pension therefore counts. The pension itself is <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>. A CPP survivor's pension, which is a different payment from this Allowance, is <a href="/blog/cpp-survivor-benefit-canada/">the CPP survivor benefit</a>.</p>

    <h2 id="quarter">What are the maximums and income cut-offs this quarter?</h2>
    <p>October to December 2026, on the <a href="${PAY}">Old Age Security payment-amounts page</a>. The page says the tables are maximums only, and that a payment at a specific income comes from the Old Age Security estimator. It also says not to use the tables for a partial Old Age Security pension, which is what you receive with at least 10 and fewer than 40 years in Canada after age 18.</p>
    <div class="table-wrapper">
        <table>
            <caption>Income cut-offs and maximum monthly payments, October to December 2026</caption>
            <thead>
                <tr><th>Benefit and situation</th><th>Annual net income must be</th><th>Maximum monthly payment</th></tr>
            </thead>
            <tbody>
                <tr><td>Allowance. Partner receives the GIS and the full OAS pension.</td><td>Less than $42,768, combined</td><td>Up to $1,448.06</td></tr>
                <tr><td>GIS for the partner in that same couple</td><td>Less than $42,768, combined</td><td>Up to $685.56</td></tr>
                <tr><td>Allowance for the Survivor</td><td>Less than $31,152, the survivor's own income</td><td>Up to $1,726.18</td></tr>
                <tr><td>GIS, single, widowed or divorced, for comparison once someone is 65</td><td>Less than $23,112</td><td>Up to $1,138.90</td></tr>
            </tbody>
        </table>
    </div>
    <p>The <a href="${AAMT}">Allowance amount page</a> repeats the couple row: less than $42,768 of combined annual income, up to $1,448.06, and it says the maximum is not guaranteed. The <a href="${ALLOW}">Allowance overview</a> prints "up to $1,448.06/month" where the partner receives the supplement and full Old Age Security. The <a href="${SURV}">survivor overview</a> prints "up to $1,726.18/month." Both overviews list the next payment date as December 22, 2026. The same payment page says these three benefits, unlike the Old Age Security pension, are not considered taxable income, and that each July the amount is recalculated from net income in the previous calendar year. Payments can rise, fall or stop when that income changes.</p>
    <p>The quarter itself moved with prices. The payment page says Old Age Security benefits increased by 1.4% for October to December 2026, which is 3.0% from October 2025 to October 2026. It says they will increase by 0.4% for January to March 2027, which is 3.1% from January 2026 to January 2027. It does not print the January to March 2027 dollar maximums. Those amounts are not published on the page read for this article. Amounts are reviewed in January, April, July and October, and they do not fall when the index falls.</p>
    <p class="did-you-know" data-info-gain>For October to December 2026 the Allowance ceiling is $1,448.06 a month under $42,768 of combined income, and the partner's GIS ceiling on that same row is $685.56. Added, the two ceilings are $2,133.62 a month, or $25,603.44 a year, our arithmetic. The Allowance for the Survivor ceiling is $1,726.18 a month under $31,152, or $20,714.16 a year. A labelled couple under the cut-off is not automatically paid the ceiling.</p>

    <h2 id="couple">What do the ceilings look like for a labelled couple?</h2>
    <p>The ceilings are not the cheque. The payment page says your amount depends on income. The rows below use incomes chosen for this page so the cut-off test is easy to see. They are not a Service Canada calculation at that income.</p>
    <div class="example-box">
        <div class="example-title">Illustration: Pat, 62, and Jordan, 67</div>
        <p>Pat is 62. Jordan is 67, receives a full Old Age Security pension, and is eligible for the Guaranteed Income Supplement. Their combined annual net income in this example is $28,000. That figure is under $42,768, so the October to December 2026 income test for the Allowance is met, and the GIS row for a partner who receives the Allowance uses the same combined cut-off. The published ceilings are $1,448.06 and $685.56. This example does not turn $28,000 into a monthly award, because the payment page does not print the amount at $28,000. If the same couple's combined income were $42,768, the test on the page is "less than $42,768," so that row would not apply.</p>
    </div>
    <div class="example-box">
        <div class="example-title">Illustration: Sam, 63, widowed</div>
        <p>Sam is 63, has not remarried, and has not started a new common-law relationship. Sam's annual net income in this example is $18,000, which is under $31,152, so the Allowance for the Survivor income test is met for October to December 2026. The ceiling is $1,726.18 a month. Twelve times that ceiling is $20,714.16, our multiplication, not the payment at $18,000. The estimator, not this paragraph, is where a reduced amount would come from.</p>
    </div>
    <p>Twelve times $1,448.06 is $17,376.72. Twelve times $685.56 is $8,226.72. Those two yearly ceilings add to the $25,603.44 already stated. The arithmetic is ours. It describes a year in which every month paid the October to December 2026 maximum, which a real year will not do, because the amounts are reset each quarter and the July review uses the tax return.</p>

    <h2 id="earn">How do employment earnings change the payment?</h2>
    <p>The first slice of work income is ignored, and the next slice is not. The <a href="${AAPP}">Allowance application page</a> says that if you are employed or self-employed and you receive the Guaranteed Income Supplement, the Allowance, or the Allowance for the Survivor, you can earn up to $5,000 and still receive the full benefit. For earnings between $5,000 and $15,000, the benefit is reduced by 50 cents for every dollar. The page does not print a worked dollar. Reading the two sentences together, the first $5,000 does not reduce the benefit, and earnings inside the band reduce it at 50 cents per dollar.</p>
    <div class="example-box">
        <div class="example-title">Illustration: $8,000 of employment earnings</div>
        <p>Take $8,000 of employment or self-employment earnings, a figure chosen for this page. The first $5,000 is inside the amount that still leaves the full benefit. The remaining $3,000 sits between $5,000 and $15,000. Fifty cents per dollar of that $3,000 is $1,500 for the year, or $125 a month. The $3,000, the $1,500 and the $125 are our arithmetic on the application page's rule. They are not a second table Service Canada prints, and they are not a couple's actual award.</p>
    </div>
    <p>Other income does not get that description. The eligibility page's list of what counts, including a CPP pension, an RRSP withdrawal and taxable investment income, is outside the employment sentence. Whose income hits which test in a household that also has a TFSA is <a href="/blog/oas-gis-income-stacking-canada/">OAS and GIS income stacking</a>. How to file for the supplement once someone is 65 is <a href="/blog/how-to-apply-for-gis/">how to apply for the GIS</a>.</p>

    <h2 id="sixtyfive">What happens at 65?</h2>
    <p>The age test is 60 to 64, so the Allowance and the Allowance for the Survivor are not age-65 pensions. The receiving pages do not print a sentence that says the payment converts into Old Age Security on a birthday. The <a href="${ALLOW}">Allowance overview</a> points a person who is 65 or older to Old Age Security, including someone who never worked, and it points an Old Age Security recipient with low income to the Guaranteed Income Supplement. Those are separate benefits with their own applications. Whether a letter at 64 enrols you without a form is <a href="/blog/how-to-apply-for-oas/">how to apply for OAS</a>. Whether deferring Old Age Security is useful, and why a household that needs the supplement should not defer, is <a href="/blog/oas-eligibility-deferral-canada/">OAS eligibility and deferral</a>.</p>
    <p>One conversion is automatic, and it is not the birthday. If you are already on the Allowance and your spouse or common-law partner dies, the overview says you are converted to the Allowance for the Survivor. A widowed person who was not already on the Allowance still applies. The survivor eligibility page uses the same 60 to 64 age test. The single GIS row in the table above, less than $23,112 and up to $1,138.90 for October to December 2026, is the comparison once a widowed person is an Old Age Security pensioner. It is not a promise that the Allowance for the Survivor turns into that GIS amount.</p>
    <p>The Old Age Security pension is taxable. The payment page says it is subject to a recovery tax when individual net world income is higher than the threshold for the year, and it prints $93,454 for 2025. The same page places that pension at 65 or older. The Allowance and the Allowance for the Survivor are in the group it calls not taxable, and it places them at 60 to 64. The recovery tax itself is <a href="/blog/oas-gis-clawback-canada/">the OAS clawback</a>.</p>

    <h2 id="apply">Do you have to apply?</h2>
    <p>Yes for the Allowance, and yes for the Allowance for the Survivor if you are not already being converted from the Allowance. The <a href="${AAPP}">application page</a> says you need to apply. Online is available in My Service Canada Account if you live in Canada, you have not already applied or the application is still being assessed, and no power of attorney or trustee manages the account. Otherwise use paper. The paper set is the Application for the Allowance or Allowance for the Survivor, ISP3008, and the Statement of income for the renewal of the Guaranteed Income Supplement, the Allowance or the Allowance for the Survivor, ISP3026. The information sheet is ISP3008A. The <a href="${SAPP}">survivor application page</a> uses the same two forms. Have your social insurance number, your partner's social insurance number and date of birth, foreign income in Canadian dollars, the countries you have lived in since age 18, direct-deposit details, and the date any employment or pension income stopped or fell, with the new monthly rate if you have it.</p>
    <p>What you report on that application is wider than the eligibility page's short list, and the exempt list is wider too. You report CPP or QPP benefits, other pensions, RRSP withdrawals, Employment Insurance, interest and investments, capital gains and taxable dividends, net rent, net employment or self-employment income, workers' compensation, and some support. You do not report Old Age Security, the supplement, either Allowance, retroactive CPP or QPP for earlier years, some government assistance, certain war-service and ex gratia payments, tax-exempt income of Aboriginal people as the form describes it, lottery winnings, inheritances, a TFSA, the CPP death benefit or children's benefits, or wage-loss replacement from a private insurance plan. Deductions the page lists include CPP or QPP contributions, EI premiums, an elected pension split, union dues, RRSP and pension contributions, moving and other employment expenses, and the disability supports deduction. The page is the list to follow. This article does not add items it does not print.</p>
    <p>The first payment, on the <a href="${AWHILE}">Allowance receiving page</a> and the <a href="${SWHILE}">survivor receiving page</a>, is the month you turn 60 or the date on the decision letter, and then monthly while you still qualify. Cheques are mailed in the last 3 business days of the month. Direct deposit is changed in My Service Canada Account only after you call the phone number printed on that page, once, to turn the feature on. Someone who only communicates for you can be given consent in the account. That consent does not let them apply, change the payment address, or change tax withholding. The application pages, not the receiving pages, name the certificate of incapability, ISP-3505, and then ISP-3506 or ISP-3507, for a person who must administer the benefit.</p>

    <h2 id="renew">How does the payment renew each year?</h2>
    <p>From the tax return, every July. Both receiving pages say you do not pay tax on the payment, and that you must file by April 30 every year or the payments can be disrupted. In July a letter says the benefit is renewed at a new amount, stopped, starting or resuming, or that more income information is needed. If July arrives with no payment, call with your social insurance number and last year's income. The Allowance call also needs your partner's income. A drop because of retirement, or because another pension was reduced or stopped, can be estimated for the current year instead of using last year's income. Tell Service Canada if income goes up or down by a lot, and if marital status or address changes, or an overpayment can follow.</p>
    <p>A couple who live apart for reasons beyond their control, such as long-term care, may receive a higher Allowance. The form is the Statement, Spouses or Common-law Partners Living Apart for Reasons Beyond Their Control, ISP3040. A federal prison sentence of 2 years or more stops the payment until you write to Service Canada about the release. Payments restart the month you are released. If your partner is in a federal prison, the Allowance receiving page says the payment may increase, and you have to report it. You cannot collect either benefit while outside Canada for more than 6 months. Call before a longer absence and again when you return. The receiving pages say they compare information with the Canada Border Service Agency, which is the name printed there.</p>
    <p>You can cancel within 6 months of the first payment, by a signed letter. On the Allowance receiving page, the sample sentence in that letter list uses the words "Allowance for Survivor." The survivor receiving page uses the same phrase for its own cancellation. If you are cancelling the Allowance and not the survivor benefit, say the benefit you actually receive. The sample line on the Allowance page does not rename the benefit for you.</p>

    <h2 id="tax">If it is not taxable, why is it on the return?</h2>
    <p>Because the slip still has to be entered, and then a deduction takes it back out when income is under a threshold. The <a href="${L146}">CRA's line 14600 page</a> says the Guaranteed Income Supplement you received, and the net amount of a spouse's allowance, are in box 21 of the T4A(OAS) and must be reported as income. Enter box 21 on line 14600. If the amount is negative, enter 0. If net income before adjustments on line 23400 is $93,454 or less, claim a deduction on line 25000 for the net federal supplements you reported on line 14600. If line 23400 is more than $93,454, that page says to see line 25000 and does not restate the rule. The $93,454 figure matches the 2025 recovery threshold the Old Age Security payment page prints for the pension. The line 14600 page names a spouse's allowance. It does not, in the sentences read for this article, use the words "Allowance for the Survivor." The survivor receiving page is the one that says you do not pay tax on that payment. Do not skip the slip because a blog called the payment tax-free.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does the Allowance require the Guaranteed Income Supplement?</h3>
    <p>Yes. The eligibility page requires that your spouse or common-law partner receives Old Age Security and is eligible for the Guaranteed Income Supplement. The payment table's Allowance row is the couple where that partner receives the supplement and the full pension.</p>
    <h3>Is the Allowance for the Survivor automatic when my spouse dies?</h3>
    <p>Only if you were already receiving the Allowance. The overview says that file converts on its own. If you were not on the Allowance, you apply, and not earlier than 11 months before your 60th birthday.</p>
    <h3>What is the maximum for October to December 2026?</h3>
    <p>Up to $1,448.06 a month for the Allowance when combined income is under $42,768, and up to $1,726.18 a month for the Allowance for the Survivor when income is under $31,152. Your payment can be lower. The January to March 2027 dollar amounts are not published on the page that announced a 0.4% increase.</p>
    <h3>Does the Allowance have to be reapplied for every year?</h3>
    <p>No. You file a tax return by April 30. Service Canada reviews the benefit from that return and writes in July. You apply again only if the benefit stopped and has to be restarted, or if you never applied.</p>
    <h3>Does a CPP cheque reduce the Allowance?</h3>
    <p>CPP is in the income the eligibility page says to add. Old Age Security, the supplement and the Allowances are on the list of what not to add. The employment exemption of $5,000, and the 50-cent reduction up to $15,000, is described for employment and self-employment earnings, not for a CPP pension.</p>
    <h3>Can the Allowance be paid outside Canada?</h3>
    <p>Not for more than 6 months. The receiving pages say to contact Service Canada before a longer absence and again when you return, because an unreported absence can become an overpayment.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${PAY}">Service Canada: Old Age Security payment amounts, October to December 2026</a>, reviewed December 1, 2026</li>
        <li><a href="${ALLOW}">Service Canada: Allowance, overview</a>, reviewed December 1, 2026</li>
        <li><a href="${AELIG}">Service Canada: Allowance, do you qualify</a>, reviewed December 1, 2026</li>
        <li><a href="${AAMT}">Service Canada: Allowance, how much you could receive</a>, reviewed December 1, 2026</li>
        <li><a href="${AAPP}">Service Canada: Allowance, apply</a>, reviewed December 1, 2026</li>
        <li><a href="${AWHILE}">Service Canada: Allowance, receiving your benefits</a>, reviewed December 1, 2026</li>
        <li><a href="${SURV}">Service Canada: Allowance for the Survivor, overview</a>, reviewed December 1, 2026</li>
        <li><a href="${SELIG}">Service Canada: Allowance for the Survivor, do you qualify</a>, reviewed December 1, 2026</li>
        <li><a href="${SAPP}">Service Canada: Allowance for the Survivor, apply</a>, reviewed December 1, 2026</li>
        <li><a href="${SWHILE}">Service Canada: Allowance for the Survivor, receiving your benefits</a>, reviewed December 1, 2026</li>
        <li><a href="${L146}">Canada Revenue Agency: line 14600, net federal supplements</a>, reviewed December 1, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/how-to-apply-for-gis/">How to apply for the GIS</a></li>
        <li><a href="/blog/how-to-apply-for-oas/">How to apply for OAS</a></li>
        <li><a href="/blog/oas-eligibility-deferral-canada/">OAS eligibility and deferral</a></li>
        <li><a href="/blog/oas-gis-income-stacking-canada/">OAS and GIS income stacking</a></li>
        <li><a href="/blog/oas-gis-clawback-canada/">The OAS clawback and GIS</a></li>
        <li><a href="/blog/cpp-survivor-benefit-canada/">CPP survivor's pension</a></li>
        <li><a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a></li>
        <li><a href="/blog/cpp-disability-benefit-canada/">CPP disability benefit</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The years from 60 to 64 are a different benefit from the pension at 65.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much, how to apply and what happens next for each major federal benefit, including the Allowance and the Allowance for the Survivor. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const oasAllowance6064CanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'seniors-cpp-oas',
  slug: 'oas-allowance-60-64-canada',
  title: 'The Allowance and Allowance for the Survivor: OAS Money at 60 to 64',
  excerpt:
    'Who can get the Allowance or the Allowance for the Survivor at 60 to 64, the October to December 2026 maximums and income cut-offs, and how the payment ends when OAS begins.',
  content,
});
