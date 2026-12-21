import { batchFooter, batchPost } from './types';

const D = '2026-12-10';
const HUB = '/category/earning-more/creator-online-income/';
const FORM = 'https://www.irs.gov/pub/irs-pdf/fw8ben.pdf';
const INST = 'https://www.irs.gov/pub/irs-pdf/iw8ben.pdf';
const TABLE = 'https://www.irs.gov/pub/irs-lbi/tax-treaty-table-1.pdf';
const TABLES = 'https://www.irs.gov/individuals/international-taxpayers/tax-treaty-tables';
const TREATY = 'https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html';
const YT = 'https://support.google.com/youtube/answer/10391362?hl=en';
const KDP = 'https://kdp.amazon.com/en_US/help/topic/G201274690';
const FTC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40500-federal-foreign-tax-credit.html';
const SIN = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-address-information/social-insurance-number.html';

const disclaimer = `General education, not tax, legal, or accounting advice. Form lines, the 30% statutory rate, the validity example, and the foreign-TIN rules are from the IRS Instructions for Form W-8BEN (Rev. October 2021) and the form itself (Rev. October 2021), read December 10, 2026. Treaty rates are from Finance Canada's consolidated Canada–United States convention and from IRS tax-treaty Table 1 (Rev. May 2023), read the same day. YouTube and Kindle Direct Publishing statements are from those companies' public help pages, read December 10, 2026. The foreign tax credit description is the CRA's line 40500 page for the 2025 tax year, read December 10, 2026. The $1,000 royalty figures are a labelled illustration, not a real payment and not your withholding rate. A platform's tax interview can apply a different article than the one you expect. Confirm the rate the payer shows you, and talk to a tax professional about your own file.`;

const content = `<div class="container">

    <div class="hook">
        A US platform will not assume you live in Canada. <span class="highlight">Form W-8BEN is the certificate you give the payer, not a form you mail to the IRS.</span> This page, in the <a href="${HUB}">creator and online income hub</a>, follows the current IRS instructions line by line and puts each income type next to the treaty article and the rate those primary pages actually print.
    </div>

    <p>Form W-8BEN is the certificate an individual gives a US payer to show foreign status and, in Part II, to claim a Canada–US treaty rate. The IRS instructions set the default tax on US-source royalties at 30%. IRS treaty Table 1, revised May 2023, lists Canada's copyright-royalty rate at 0% and its film and television royalty rate at 10%. YouTube and Amazon do not print a Canada percentage on their help pages.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Individuals use Form W-8BEN. A company, partnership, or other entity uses Form W-8BEN-E. A US citizen uses Form W-9, even if they also live in Canada.</li>
            <li>Give the form to the platform or other payer. The instructions say not to send it to the IRS.</li>
            <li>Line 9 names Canada. Line 10 is required for royalties, because the Canada convention uses more than one royalty rate. Ordinary interest and ordinary dividends generally stay off line 10.</li>
            <li>Without a valid form, the instructions say the payer may have to withhold at 30%. YouTube's help page describes a harsher backup result, up to 24% of worldwide earnings, if an individual does not submit tax info.</li>
            <li>A lower US rate does not remove the royalty from a Canadian return. The 2025 foreign tax credit, when US tax was actually withheld, is line 40500.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the form does</a></li>
            <li><a href="#who">Who should use a different form</a></li>
            <li><a href="#part1">Identification lines</a></li>
            <li><a href="#tin">The foreign TIN and the SIN</a></li>
            <li><a href="#part2">Part II, the treaty claim</a></li>
            <li><a href="#rates">Which article and which rate</a></li>
            <li><a href="#platforms">What YouTube and Amazon print</a></li>
            <li><a href="#validity">How long it lasts</a></li>
            <li><a href="#credit">The Canadian foreign tax credit</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="what">What does Form W-8BEN actually do?</h2>
    <p>It tells the withholding agent two things: that the person named on line 1 is a foreign individual, and, if Part II is filled in, which treaty benefit that person claims. The <a href="${INST}">Instructions for Form W-8BEN (Rev. October 2021)</a> say foreign persons are subject to US tax at a 30% rate on US-source income that includes interest, dividends, rents, royalties, premiums, annuities, compensation for services, and certain other fixed or determinable income. That tax is on the gross amount and is generally collected by withholding under section 1441.</p>
    <p>The <a href="${FORM}">form itself (Rev. October 2021)</a> is titled a certificate of foreign status of the beneficial owner for United States tax withholding and reporting, and it says it is for individuals. The instructions say to give it to the person who is requesting it, usually the person who pays you, before the payment is made or credited. Do not send it to the IRS.</p>
    <p>A royalty from YouTube or Kindle Direct Publishing is a different problem from a dividend inside a brokerage account. The investment-account version, including registered plans, is <a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account</a>. A salary from a US employer, while you live here, is <a href="/blog/remote-work-us-company-from-canada/">remote work for a US company</a>. This page stays on the form a creator or author gives a platform.</p>

    <h2 id="who">Who should use a different form?</h2>
    <p>Use a different form when the W-8BEN cover says you are in one of its "do not use" rows. The October 2021 form lists them.</p>
    <ul>
        <li>You are not an individual. Use Form W-8BEN-E. A corporation, even a Canadian one owned by one person, is not this form.</li>
        <li>You are a US citizen or other US person, including a resident alien. Use Form W-9. The instructions add that a US citizen should not complete W-8BEN even if they also hold citizenship somewhere else.</li>
        <li>You are claiming the income is effectively connected with a US trade or business, other than personal services. Use Form W-8ECI.</li>
        <li>You are receiving compensation for personal services performed in the United States. Use Form 8233 or Form W-4, as the cover directs.</li>
        <li>You are acting as an intermediary. Use Form W-8IMY.</li>
    </ul>
    <p>The instructions also say that if you own the account jointly, the payer treats the payment as made to a foreign beneficial owner only if every owner provides a W-8BEN or W-8BEN-E. One Form W-9 from any joint owner makes the payment a US-person payment.</p>

    <h2 id="part1">How do you fill in the identification lines?</h2>
    <p>The identification block, which the form heads with a Roman numeral, names the beneficial owner. The instructions for the October 2021 revision describe each line. Nothing below adds a box the form does not have.</p>
    <div class="step-section">
        <div class="step"><span class="step-number">1</span><span class="step-title">Line 1, name.</span> The individual who is the beneficial owner. The instructions say a hybrid entity claiming treaty benefits should use Form W-8BEN-E instead.</div>
        <div class="step"><span class="step-number">2</span><span class="step-title">Line 2, country of citizenship.</span> If you are a dual citizen, enter the country where you are both a citizen and a resident when you complete the form. If you are not a resident in any country of citizenship, enter the country where you were most recently a resident.</div>
        <div class="step"><span class="step-number">3</span><span class="step-title">Line 3, permanent residence address.</span> The address in the country where you claim to be a resident for that country's income tax. Do not use a financial institution, a post office box, or an address used only for mail. If you claim a treaty rate, residency is determined the way the treaty requires.</div>
        <div class="step"><span class="step-number">4</span><span class="step-title">Line 4, mailing address.</span> Only if it differs from line 3.</div>
        <div class="step"><span class="step-number">5</span><span class="step-title">Line 5, US taxpayer identification number.</span> A social security number or an ITIN, if required. See the next section before you apply for a US number you may not need.</div>
        <div class="step"><span class="step-number">6</span><span class="step-title">Line 6, foreign tax identifying number.</span> Line 6a is the number issued by the country of residence on line 3. Line 6b is a checkbox, only in the case the instructions describe.</div>
        <div class="step"><span class="step-number">7</span><span class="step-title">Line 7, reference numbers.</span> Optional. The instructions say a beneficial owner can use it for the account number the form belongs to. Platforms often hide this line inside their interview.</div>
        <div class="step"><span class="step-number">8</span><span class="step-title">Line 8, date of birth.</span> The instructions require it when you are documenting yourself as an account holder of a financial account at a US office of a financial institution, in the situation they describe for line 6. The format they specify is MM-DD-YYYY.</div>
    </div>
    <p>Part III is the signature. You declare, under penalties of perjury, that you are the beneficial owner (or are allowed to sign for that person), that the person on line 1 is not a US person, and that the income fits one of the four connections the form lists, including income not effectively connected with a US trade or business. If you filled in line 9, you also certify residence in that treaty country. The form says you will submit a new form within 30 days if any certification becomes incorrect. The instructions repeat that 30-day notice when circumstances change, including a move to the United States or out of the country where you have been claiming treaty benefits.</p>

    <h2 id="tin">Does a Canadian SIN go on the foreign TIN line?</h2>
    <p>The instructions do not print the words "social insurance number." Line 6a asks for the foreign tax identifying number issued by the jurisdiction of tax residence on line 3, in the account-holder case they describe, unless you live in a US territory or your country is on the IRS list of jurisdictions that do not issue foreign TINs. The same instructions say you may provide that foreign number on line 6a in order to claim treaty benefits, rather than a US number on line 5, if a US number would otherwise be required.</p>
    <p>The CRA's <a href="${SIN}">social insurance number page</a> says the SIN is a unique 9-digit number issued by Service Canada and that it identifies you for income tax purposes under section 237 of the Income Tax Act. Canada is not described, on the pages read for this article, as a country that does not issue a tax number. Line 6b, the box for "FTIN not legally required," is for someone who is not legally required to obtain a foreign TIN, including where the country does not issue one. Checking that box because typing a SIN feels optional is not what the instructions say.</p>
    <p>A US ITIN is a separate number. The instructions say you are generally required to provide an ITIN if you claim treaty benefits and you do not provide the tax number your country of residence issued. They then list income for which an ITIN is not required: dividends and interest from stocks and debt that are actively traded; dividends from a mutual fund registered under the Investment Company Act of 1940; dividends, interest, or royalties from units of a publicly offered unit investment trust; and income from loans of those securities. A royalty from a video platform or a book store is not on that list. For that income, the choice the instructions describe is a foreign TIN on line 6 or a US TIN on line 5.</p>
    <p>Kindle Direct Publishing's <a href="${KDP}">tax withholding page</a> says the same thing in its own words: if you have a US TIN you must provide it, and if you do not, you may enter the income tax identification number issued by the tax authority in your country of residence. That page also does not print "SIN."</p>

    <h2 id="part2">How do you complete the treaty claim in Part II?</h2>
    <p>Line 9 is the country. The form's sentence is that the beneficial owner is a resident of that country within the meaning of the income tax treaty between the United States and that country. For a Canadian resident claiming this convention, the country is Canada. The instructions say a person is a resident of a treaty country if they are a resident under the terms of the treaty.</p>
    <p>Line 10 is the special-rates line: the article and paragraph, the percentage rate of withholding, the type of income, and the additional conditions you meet. The instructions say line 10 is only for treaty benefits that need conditions not already covered by line 9 and Part III. They say it is generally not applicable to treaty benefits under an interest article or a dividends article, other than dividends with a preferential rate based on ownership. They then list cases that must use line 10. Two of them matter for platform income. Persons claiming treaty benefits on royalties must complete line 10 if the treaty contains different withholding rates for different types of royalties. Persons claiming treaty benefits on business profits or gains that are not attributable to a permanent establishment must complete line 10, state that the profits or gains are not attributable to a permanent establishment, and include the relevant article.</p>
    <p>The Canada convention does contain different royalty rates. That is why a royalty claim does not stop at writing "Canada" on line 9. The article, the paragraph, the rate, and the type of income all go on line 10. The <a href="${TABLES}">IRS tax treaty tables page</a> says the tables help a person filing Form W-8BEN determine the rate to claim and the article, and it warns that the tables are not a complete guide to every treaty provision. The withholding agent is told to consult the treaty itself if there is any reason to question the documentation.</p>
    <p>One more instructions threshold, easy to miss because platforms rarely mention it: if you are related to the withholding agent within the meaning of section 267(b) or 707(b) and the aggregate amount subject to withholding in the calendar year exceeds $500,000, you are generally required to file Form 8833. A typical creator payment is nowhere near that figure. The line is in the instructions so it is not skipped here.</p>

    <h2 id="rates">Which treaty article and which rate apply?</h2>
    <p>Use the row that matches the income, not a single "Canada rate." The figures below are the Canada row of <a href="${TABLE}">IRS Table 1 (Rev. May 2023)</a>, which lists rates on income other than personal-service income, and the matching paragraphs of the <a href="${TREATY}">consolidated Canada–United States convention</a> published by the Department of Finance. The table's own caution says it is not a comprehensive guide to every eligibility requirement, and that in most cases a net-basis tax applies if the income is attributable to a permanent establishment in the United States under the business-profits article, rather than the gross rate in the table.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an income-type table that pairs each relevant Canada–United States treaty paragraph with the rate printed for Canada on IRS Table 1 (Rev. May 2023), plus a labelled illustration of the same US-source royalty with and without a treaty claim.</p>
    <div class="table-wrapper">
        <table>
            <caption>Canada row: income type, treaty paragraph, and the rate printed for that type</caption>
            <thead>
                <tr><th>Income type</th><th>What the convention says</th><th>Rate on IRS Table 1 for Canada</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Copyright royalties for a literary, dramatic, musical, or artistic work, other than motion pictures and works on film, videotape, or other means of reproduction for use in connection with television</td>
                    <td>Article XII, paragraph 3(a): taxable only in the country of residence</td>
                    <td>0% in the copyrights column. The table cites article 12(2), (3), as amended by the fifth protocol</td>
                </tr>
                <tr>
                    <td>Computer software, and patents or industrial, commercial, or scientific information that is not provided under a rental or franchise agreement</td>
                    <td>Article XII, paragraphs 3(b) and 3(c): taxable only in the country of residence</td>
                    <td>0% in the patents column and in the know-how and other industrial royalties column</td>
                </tr>
                <tr>
                    <td>Motion pictures and works on film, videotape, or other means of reproduction for use in connection with television</td>
                    <td>Left under Article XII, paragraph 2, which caps the source-country tax at 10% of the gross amount when the beneficial owner is a resident of the other country</td>
                    <td>10% in the film and television column</td>
                </tr>
                <tr>
                    <td>Royalties for the use of tangible personal property, which is the industrial-equipment column on the IRS table</td>
                    <td>Inside the Article XII definition of royalties, and not in the paragraph 3 list, so the paragraph 2 cap applies</td>
                    <td>10% in the industrial-equipment column</td>
                </tr>
                <tr>
                    <td>Interest, general</td>
                    <td>Article XI, paragraph 1: taxable only in the country of residence. Paragraph 6(a) lets the United States tax contingent interest that does not qualify as portfolio interest, at a rate not exceeding the rate in Article X, paragraph 2(b)</td>
                    <td>0% in the general interest column, with footnote jj. That footnote puts contingent interest that does not qualify as portfolio interest at 15%</td>
                </tr>
                <tr>
                    <td>Dividends from a US corporation, general case for an individual</td>
                    <td>Article X, paragraph 2(b): 15% of the gross amount. Paragraph 2(a) is 5%, and only if the beneficial owner is a company that owns at least 10% of the voting stock. Paragraph 7 sets further limits for regulated investment companies and real estate investment trusts</td>
                    <td>15% in the general dividends column and 5% in the direct-dividend column. Footnote mm restates limits for regulated investment companies and real estate investment trusts</td>
                </tr>
                <tr>
                    <td>Business profits that are not royalties dealt with in Article XII</td>
                    <td>Article VII, paragraph 1: taxable only in the country of residence unless the resident carries on business in the other country through a permanent establishment there. Paragraph 6 says items dealt with in other articles, including royalties, are not displaced by this article</td>
                    <td>Not a column on Table 1. The table is for income other than personal-service income, and it does not print a services percentage for Canada</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>Article XII, paragraph 5, switches royalties that are effectively connected with a permanent establishment over to Article VII. A creator working from a home in Canada, with no fixed place of business in the United States, is the ordinary case these gross rates were written for. This page does not decide whether a particular channel has a permanent establishment. The instructions put that representation on line 10 when you claim the business-profits article.</p>
    <div class="example-box">
        <strong>Illustration, not a real payment and not your rate.</strong>
        <p>Take an illustration amount of $1,000 of US-source copyright royalties for a literary work, the category Article XII, paragraph 3(a), describes.</p>
        <p>In this illustration, no treaty claim is on file, so the 30% rate in the IRS instructions applies: 30% of $1,000 is $300 withheld, and $700 is paid.</p>
        <p>In this illustration, a claim at the 0% copyright rate on the Canada row of IRS Table 1 leaves $0 withheld and $1,000 paid.</p>
        <p>In this illustration, the same $1,000 treated as film or television royalties, under the 10% cap in Article XII, paragraph 2, produces $100 withheld and $900 paid.</p>
        <p>The gap between $700 and $1,000 in this illustration is US withholding only. It is not Canadian income tax. The gross royalty is still reported in Canada, in Canadian dollars, on the return for the year you received it. How a creator reports platform income on a T2125 is <a href="/blog/content-creator-income-canada/">the creator-income guide</a>, and the return mechanics are the <a href="/blog/self-employed-tax-guide/">self-employed tax guide</a>.</p>
    </div>

    <h2 id="platforms">What do YouTube and Amazon say on their own pages?</h2>
    <p>YouTube's <a href="${YT}">US tax requirements page</a> does not print a Canada rate, a treaty article, or the words "Form W-8BEN." It does say Google withholds under Chapter 3 when a YouTube Partner Program creator earns royalty revenue from viewers in the United States, on ad views, YouTube Premium, Super Chat, Super Stickers, Super Thanks, and Channel Memberships. It tells creators to claim a treaty benefit, if eligible, for two income types it names: "Other Copyright Royalties (such as YouTube Partner Program and Google Play)" and "Services (such as Google AdSense)." It says the exact withholding rate is determined by the tax info you submit, and that you can view that rate in AdSense for YouTube once the form is submitted. It does not say which paragraph of Article XII Google will attach to a Canadian channel.</p>
    <p>That gap matters because the convention splits copyright. Paragraph 3(a) exempts copyright royalties for a literary, dramatic, musical, or artistic work at source, and it carves out motion pictures and works on film, videotape, or other means of reproduction for use in connection with television, which stay under the 10% cap in paragraph 2. YouTube's label, "Other Copyright Royalties," is YouTube's label. It is not a sentence in the convention. Do not type 0% on line 10 merely because the copyrights column of the IRS table says 0%, unless the income you are certifying is the paragraph 3(a) kind. Do not type 10% merely because a video might be "film." The form asks you to specify the type of income. The rate you can view in AdSense, once the form is submitted, is the rate YouTube shows. YouTube does not tell you to match that rate to a treaty article.</p>
    <p>For creators outside the United States who have submitted tax info, YouTube says withholding rates are between 0% and 30% on earnings from US viewers, depending on whether the country has a treaty and on whether the account is an individual or a business. If no US tax info is provided, YouTube says an individual account is subject to backup withholding of 24% of total earnings worldwide, and a business account outside the United States is subject to a default rate of 30% of US earnings. YouTube also says that if tax info is not provided by December 10, Google may have to deduct up to 24% of total earnings worldwide. Those are YouTube's missing-form rules. They are harsher than "30% of the US portion," and they are not a Canada treaty rate.</p>
    <p>YouTube prints its own hypothetical, and the creator in it is in India, not Canada. Of a hypothetical YouTube sets at $1,000 of earnings, $100 comes from US viewers. With no tax info, YouTube's deduction in the hypothetical is $240, which it ties to a rate of up to 24% of worldwide earnings. With a treaty benefit, YouTube's deduction in the hypothetical is $15, which it ties to a 15% rate on the US portion under the India relationship. With tax info but no treaty benefit, the deduction in the hypothetical is $30, which it ties to 30% of the US portion. Copying the 15% line onto a Canadian channel is a misreading of YouTube's own example. Canada's copyrights column is 0%, and its film and television column is 10%, on the IRS table cited above.</p>
    <p>YouTube also says tax forms expire at the end of the third full calendar year after the year of signing, that creators should submit tax info and claim a treaty benefit by December 10 each year, and that Google may refund withholding if an updated W-8 with a lower rate is provided in time. It says valid tax info must be received by the end of the calendar year in which the tax was withheld, and that after that you file a refund request with the IRS. Year-end forms such as Form 1042-S are described as arriving on or before April 14 for the previous year's withholding. None of that tells a Canadian which article to type.</p>
    <p>Amazon's Kindle Direct Publishing page is more numeric and still not Canada-specific. It says royalty payments for eBook sales on Amazon.com, and for print book sales on Amazon.com, Amazon.co.jp, Amazon.com.au, and Amazon.ca, are subject to 30% US tax withholding, including payments from the KDP Select Global Fund. It says you may be eligible for a reduced rate if your country of permanent residence has an income tax treaty with the United States, and it points you to the IRS list of treaties and the IRS table of treaty rates. The rate that will apply "will be provided in your tax profile" based on the W-8 review page, and Amazon says to make sure that rate is consistent with the IRS treaty rates if you are claiming treaty benefits. A book royalty is the literary-work category in Article XII, paragraph 3(a). The IRS table's copyrights column for Canada is 0%. Amazon's page does not print that 0%. If the profile shows something else, Amazon's own instruction is to review the inputs.</p>
    <p>The same KDP page describes separate Brazilian withholding on Amazon.com.br and Singaporean withholding on Amazon.in. For non-Singapore publishers it states a 10% Singaporean withholding, with a possible treaty reduction that is not the Canada–United States convention. That 10% is not the film-and-television rate in Article XII. Read the store the payment comes from before you treat every Amazon deduction as US tax.</p>
    <p>This page did not find a public Amazon Associates or Merch help page that states a Canada withholding percentage. Where a platform page does not say the rate, the rate is the one in that platform's tax interview, checked against the table above. Other payers are in the same position: the form is theirs to collect, and the convention is the rate schedule.</p>

    <h2 id="validity">How long does the form last, and what happens with no form?</h2>
    <p>The instructions say a Form W-8BEN generally remains in effect for establishing foreign status from the date it is signed through the last day of the third succeeding calendar year, unless a change in circumstances makes any information incorrect. Their example: a form signed on September 30, 2015, remains valid through December 31, 2018. KDP uses the same rule and its own example: a Form W-8 signed on September 30, 2018, is valid through December 31, 2021. KDP then says a reduced country rate defaults back to 30% if you let the form expire.</p>
    <p>YouTube's wording is "the end of the third full calendar year, after the year of signing," and it adds the December 10 practical deadline described above. The instructions and the two platforms are describing one expiry rule. They are not describing a form that lasts forever because nothing about your address changed.</p>
    <p>If you do not provide the form, the instructions say the withholding agent may have to withhold at the 30% rate under chapters 3 and 4, at the backup withholding rate, or at the rate under section 1446. YouTube's page is the place that puts a number on backup withholding for an individual who does not submit tax info: 24% of worldwide earnings. KDP's page puts the no-treaty result at 30% for the royalties it lists. Neither page says the CRA will fix the US deduction for you.</p>
    <p>A change of address to the United States is a change in circumstances if you used the form to certify you are a foreign person. The instructions say a move within the same foreign country, or to another foreign country, is generally not a change in circumstances. If you are claiming treaty benefits, a move outside the country where you have been claiming those benefits is a change in circumstances. Becoming a US citizen or resident alien means you are no longer on this form. The instructions say to notify the payer within 30 days and that you may have to provide Form W-9.</p>

    <h2 id="credit">How do you claim a foreign tax credit for the US tax?</h2>
    <p>US withholding, if any, does not replace Canadian tax on the royalty. A Canadian resident reports world income. The platform income itself, including gifts and other non-cash amounts, is <a href="/blog/influencer-gifts-free-products-tax-canada/">free products and barter</a>. Whether a platform also sends the CRA an information return is <a href="/blog/platform-reporting-rules-canada/">platform reporting</a>, which is a Canadian filing rule, not a W-8BEN.</p>
    <p>The CRA's <a href="${FTC}">line 40500 page</a>, headed as the 2025 tax year, says you may be able to claim a foreign tax credit if you paid foreign income or profit taxes on income you earned outside Canada and reported on your Canadian return. It says a tax treaty may affect whether you are eligible. For the 2025 federal credit you complete Form T2209, and in most cases, for each foreign country, you claim whichever amount is less: the foreign income tax you actually paid, or the tax otherwise payable in Canada on your net income from that country. The page says to enter the amount from line 12 of Form T2209 on line 40500. Provinces and territories other than Quebec use Form T2036. Quebec uses Revenu Québec's credit, not T2036.</p>
    <p>Foreign income and foreign tax are converted to Canadian dollars. The page says to use the Bank of Canada rate in effect on the day the amount arose, and the average annual rate if you received multiple payments at different times during the year. It does not publish a rate in US dollars for a royalty, so this page does not either. If you deducted an amount on line 25600 for income that is not taxable in Canada under a treaty, the page says not to report that income, or any tax withheld from it, in the foreign tax credit calculation.</p>
    <p>Two limits follow from those sentences, without adding a rule the page does not print. First, a 0% treaty claim that results in no US tax produces no credit, because there is no foreign tax you actually paid. Second, the page does not say the CRA refunds US tax that was withheld above the treaty rate. YouTube says a missed calendar year is a refund request to the IRS. Keep the Form 1042-S or the payments report that shows the tax. The 2025 page says electronic filers keep those documents in case the CRA asks, and paper filers attach Form T2209, official receipts, and a note of the calculations. GST/HST registration is a separate account: the small-supplier test is <a href="/blog/gst-hst-registration-small-supplier-canada/">the GST/HST registration guide</a>, and side income on the T1 is <a href="/blog/side-hustle-taxes-canada/">side-hustle taxes</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does Form W-8BEN go to the IRS?</h3>
    <p>No. The October 2021 form says to give it to the withholding agent or payer and not to send it to the IRS. The platform's tax interview is that delivery.</p>
    <h3>Can my corporation sign Form W-8BEN?</h3>
    <p>No. The form says individuals use W-8BEN and anyone who is not an individual uses Form W-8BEN-E. A Canadian corporation is the second form.</p>
    <h3>Which form does a US citizen living in Canada use?</h3>
    <p>Form W-9. The instructions say a US citizen should not complete Form W-8BEN, even with another citizenship. Treaty claims on W-8BEN are for a person who is not a US person.</p>
    <h3>What percentage goes on the form for a Kindle book?</h3>
    <p>Article XII, paragraph 3(a), covers copyright royalties for a literary work, other than the film and television carve-out, and the IRS table's copyrights column for Canada is 0%. KDP does not print that 0% itself. It tells you to compare the rate in the tax profile with the IRS treaty table.</p>
    <h3>What percentage does YouTube publish for Canadians?</h3>
    <p>None. YouTube says creators outside the United States who have filed tax info are between 0% and 30% on US-viewer earnings, and it tells you to read the rate in AdSense. It does not publish a Canada figure.</p>
    <h3>What happens if the form is never submitted?</h3>
    <p>The IRS instructions say the payer may withhold at 30%. YouTube says an individual who does not submit tax info can have 24% of worldwide earnings withheld. KDP says the royalties it lists are subject to 30% until a treaty rate is in the profile, and that an expired reduced rate goes back to 30%.</p>
    <h3>Does a treaty claim make the royalty tax-free in Canada?</h3>
    <p>No. The convention limits US withholding. A resident of Canada still reports the income. US tax actually withheld may qualify for the 2025 foreign tax credit on line 40500, limited to the Canadian tax on that net income.</p>
    <h3>When does a new form have to be signed?</h3>
    <p>Generally by the end of the third calendar year after the year you signed, using the IRS example of a September 30, 2015 signature lasting through December 31, 2018. Also within 30 days after a change that makes the certificate wrong, including leaving the treaty country you named.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FORM}">IRS: Form W-8BEN (Rev. October 2021)</a>, reviewed December 10, 2026</li>
        <li><a href="${INST}">IRS: Instructions for Form W-8BEN (Rev. October 2021)</a>, reviewed December 10, 2026</li>
        <li><a href="${TABLE}">IRS: Table 1, tax rates on income other than personal service income under income tax treaties (Rev. May 2023)</a>, reviewed December 10, 2026</li>
        <li><a href="${TABLES}">IRS: Tax treaty tables</a>, reviewed December 10, 2026</li>
        <li><a href="${TREATY}">Department of Finance Canada: Convention between Canada and the United States, consolidated</a>, reviewed December 10, 2026</li>
        <li><a href="${YT}">YouTube Help: US tax requirements for YouTube earnings</a>, reviewed December 10, 2026</li>
        <li><a href="${KDP}">Kindle Direct Publishing Help: Tax withholding</a>, reviewed December 10, 2026</li>
        <li><a href="${FTC}">CRA: Line 40500, federal foreign tax credit, 2025 tax year</a>, reviewed December 10, 2026</li>
        <li><a href="${SIN}">CRA: Social insurance number</a>, reviewed December 10, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/influencer-gifts-free-products-tax-canada/">When a free product or a comped trip is income</a></li>
        <li><a href="/blog/content-creator-income-canada/">How creator income is reported in Canada</a></li>
        <li><a href="/blog/us-withholding-tax-by-account-canada/">US withholding on investments, by account type</a></li>
        <li><a href="/blog/side-hustle-taxes-canada/">Side-hustle tax once the payment is in Canada</a></li>
        <li><a href="/blog/platform-reporting-rules-canada/">When a platform also reports you to the CRA</a></li>
        <li><a href="/blog/influencer-disclosure-rules-canada/">Influencer disclosure rules in Canada</a></li>
        <li><a href="/blog/youtube-partner-program-requirements-canada/">YouTube Partner Program requirements</a></li>
        <li><a href="/blog/digital-creator-funding-canada-media-fund/">Canada Media Fund digital creators program</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The form lowers US withholding. The Canadian return still has to include the income.</strong></p>
        <p>The Earn More Bundle is the side-income, raise, and self-employment set. $59 CAD.</p>
        <a href="/ebooks/earn-more-bundle/" class="cta-button">Get the Earn More Bundle — $59 CAD</a>
    </div>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const w8benFormCanadiansPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'creator-online-income',
  slug: 'w-8ben-form-canadians',
  title: 'W-8BEN for Canadians: YouTube, Amazon and US Platforms',
  excerpt:
    'Form W-8BEN is the certificate a Canadian individual gives a US platform. The IRS default on royalties is 30%. The Canada treaty splits copyright at 0% and film and television at 10%. YouTube and Amazon do not print the Canada rate.',
  content,
});
