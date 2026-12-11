import { batchFooter, batchPost } from './types';

const D = '2026-12-04';
const HUB = '/category/taxes/investment-tax/';
const FLIP = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/residential-property-flipping-rule.html';
const EFFECTS = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/real-estate-sector/effects-buying-real-estate-sell-for-profit.html';
const REPORT = 'https://www.canada.ca/en/revenue-agency/campaigns/report-your-real-estate-income.html';
const GI120 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/gi-120/assignment-a-purchase-sale-agreement-a-new-house-condominium-unit.html';
const S12 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-12.html';
const S248 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html';

const disclaimer = `General education, not tax or legal advice. The deeming rule, the 365-day test, the life events, the nil loss, and the January 1, 2023 start come from the Canada Revenue Agency's residential property flipping rule page, read on December 4, 2026. Subsections 12(12) to 12(14) and the definition of eligible relocation come from the Income Tax Act, current to November 12, 2026, read the same day. The business-versus-capital examples and the audit factors come from the CRA page on buying real estate to sell for a profit, read the same day. GST/HST on assignment sales is from that page and from GST/HST Info Sheet GI-120, read the same day. GI-120 is dated July 2011 and says it has not been rewritten for the May 7, 2022 change. The five sale stories, the day counts, and the houses are illustrations, not assessments. Confirm the sale with the CRA or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        A house sold before the first anniversary is not automatically a tax-free home. <span class="highlight">Owned for less than 365 days, the profit can be business income, and the principal residence exemption is off.</span> This page, in the <a href="${HUB}">investment and capital gains tax</a> hub, is that deeming rule: the holding period, the life events, assignment sales, and how the rule differs from the older intention test.
    </div>

    <p>The profit is business income when the unit is flipped property. The <a href="${FLIP}">Canada Revenue Agency flipping-rule page</a> says that for 2023 and later years a housing unit in Canada owned for less than 365 consecutive days produces profit that is fully taxable as business income, unless a listed life event explains the sale. That profit does not qualify for the principal residence exemption, and a loss is deemed to be nil.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The deeming rule applies to transactions on or after January 1, 2023. Profit on flipped property is business income. It is not a capital gain, and the principal residence exemption is not available.</li>
            <li>Flipped property is a housing unit in Canada, or a right to acquire one, held for less than 365 consecutive days, that was not already inventory, unless a listed life event reasonably explains the sale.</li>
            <li>A loss on flipped property is deemed to be nil. The deeming rule does not manufacture a deductible loss.</li>
            <li>If a life event applies, or you held the property for at least 365 consecutive days, the profit can still be business income. That is a question of fact. The 365-day rule is not the only test.</li>
            <li>An assignment of a right to buy is inside the Act's definition. GST/HST on a new-build assignment is a separate tax, taxable for assignments of newly built or substantially renovated housing from May 7, 2022.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#deem">What the rule deems</a></li>
            <li><a href="#defined">What counts as flipped property</a></li>
            <li><a href="#events">The life events</a></li>
            <li><a href="#loss">A loss is nil</a></li>
            <li><a href="#assign">Assignment sales and GST/HST</a></li>
            <li><a href="#report">How the profit is reported</a></li>
            <li><a href="#facts">The older intention test</a></li>
            <li><a href="#five">Five sale stories</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="deem">What does the residential property flipping rule deem?</h2>
    <p>It is an income-tax rule for the 2023 tax year and later years. It deems the activity to be a business, the property to be inventory, and the property not to be capital property, for the whole time you owned it, if you would have had a gain without that deeming and without the principal residence exemption. <a href="${S12}">Subsection 12(12)</a> of the Income Tax Act, in the consolidation current to November 12, 2026, says that where, absent that subsection and paragraph 40(2)(b), the taxpayer would have had a gain from the disposition of a flipped property, then throughout the period the taxpayer owned the flipped property the taxpayer is deemed to carry on a business that is an adventure or concern in the nature of trade, the flipped property is deemed to be inventory of that business, and it is deemed not to be capital property.</p>
    <p>The <a href="${FLIP}">flipping-rule page</a> states the result in filing language. For 2023 and subsequent taxation years, Budget 2022 introduced the deeming rule so that profits from flipped property are taxed as business income. The profit is fully taxable as business income. It does not qualify for the 50-per-cent capital gains inclusion rate or the principal residence exemption. Starting on January 1, 2023, profits are subject to full income inclusion. The page also says the deeming rule applies to transactions occurring on or after January 1, 2023. Housing in that introduction includes rental property, not only a house you live in.</p>
    <p>Paragraph 40(2)(b) is the principal residence rule the deeming provision tells you to ignore when asking whether there would have been a gain. The exemption cannot be used to say there was no gain and therefore no flipped property. The designation rules for a real principal residence, when this deeming rule does not apply, are the <a href="/blog/principal-residence-exemption-canada/">principal residence exemption guide</a>. A rental's expenses, once the property is a rental rather than inventory, are the <a href="/blog/rental-property-tax-deductions-canada/">rental deductions guide</a>.</p>

    <h2 id="defined">What property is flipped property?</h2>
    <p>A housing unit in Canada, or a right to acquire one, that you owned or held for less than 365 consecutive days before the disposition, that would not already have been inventory, unless a listed life event reasonably explains the sale. <a href="${S12}">Subsection 12(13)</a> is the definition. It excludes a property, or a right to acquire property, that would be inventory even if the inventory definition were read without subsection 12(12). A builder's spec house that was inventory before this rule was invented is not pulled into the definition by the 365-day clock. It was already inventory. The flipping-rule page uses the same idea in shorter words: a housing unit located in Canada that is not already inventory and was owned for less than 365 consecutive days, unless a life event applies. The page calls that period a 12-month holding period.</p>
    <p>The statute's definition includes a right to acquire a housing unit, held for less than 365 consecutive days. The flipping-rule page's question-and-answer still describes the assignment extension as a proposal. It says the 2022 Fall Economic Statement proposed that profits from assigning a right to purchase would be business income if the rights were assigned before the end of the 12-month holding period, and that the holding period would reset once the buyer secures ownership. The Act, current to November 12, 2026, has already put the right to acquire a housing unit inside subsection 12(13). The reset sentence is on the CRA page. The inclusion of the right is in the statute. A reader who stops at the word "proposed" on the FAQ will miss the definition that is in force in the consolidated Act.</p>
    <p>Ownership for the purpose of the clock is consecutive days before the disposition, not the number of nights you slept there. The page does not print a rule that occupancy days replace calendar days. A property you owned for 365 consecutive days or more is outside the deeming rule whether or not you moved in. It is not outside the older test, which is the section further down.</p>

    <h2 id="events">Which life events keep a short hold out of the deeming rule?</h2>
    <p>A disposition that can reasonably be considered to occur because of, or in anticipation of, one of the events the CRA and the Act both list. The deeming rule then does not apply. The profit is not automatically business income, and it is not automatically a capital gain either. The <a href="${FLIP}">flipping-rule page</a> prints the events in this order.</p>
    <div class="table-wrapper">
        <table>
            <caption>Life events on the CRA flipping-rule page. The sale has to be reasonably because of, or in anticipation of, the event.</caption>
            <thead><tr><th>Event, as the CRA page states it</th><th>What the Act adds on the same point</th></tr></thead>
            <tbody>
                <tr><td>The death of the taxpayer or a person related to the taxpayer.</td><td>Subsection 12(13) uses the same death event.</td></tr>
                <tr><td>A related person joining the taxpayer's household, or the taxpayer joining a related person's household. The page's examples are the birth of a child, an adoption, and care of an elderly parent.</td><td>The statute states the household change and does not repeat the examples.</td></tr>
                <tr><td>The breakdown of the taxpayer's marriage or common-law partnership, where the taxpayer has been living separate and apart from their spouse or common-law partner for at least 90 days prior to the disposition.</td><td>The 90-day separation is in the statute as well.</td></tr>
                <tr><td>A threat to the personal safety of the taxpayer or a related person. The page's example is the threat of domestic violence.</td><td>The statute states the threat and does not add the example.</td></tr>
                <tr><td>The taxpayer or a related person is suffering from a serious disability or illness.</td><td>The statute says a serious illness or disability. The two phrases name the same event.</td></tr>
                <tr><td>An involuntary termination of the employment of the taxpayer or the taxpayer's spouse or common-law partner.</td><td>Same event in the statute. A resignation is not the word the provision uses.</td></tr>
                <tr><td>An eligible relocation of the taxpayer or the taxpayer's spouse or common-law partner. The page says this is generally a relocation that lets the person carry on business, be employed, or attend full-time post-secondary education.</td><td>The statute tells you to read the definition of eligible relocation without the requirements that the new work location and the new residence be in Canada. <a href="${S248}">Section 248</a> still requires that the distance between the old residence and the new work location be at least 40 kilometres greater than the distance between the new residence and the new work location. The FAQ does not print that 40-kilometre test.</td></tr>
                <tr><td>The insolvency of the taxpayer. The page's example is an accumulation of debts.</td><td>The statute states the insolvency.</td></tr>
                <tr><td>The destruction or expropriation of the property. The page's example is destruction from a natural or man-made disaster.</td><td>The statute states destruction or expropriation and does not add the disaster example.</td></tr>
            </tbody>
        </table>
    </div>
    <p>The test is reasonable connection, not a checkbox that any of these words appeared in the same year. The sale has to be one that can reasonably be considered to occur due to, or in anticipation of, the event. A job loss in another year, or a separation that has not reached 90 days before the disposition, is not the event as written. The page does not publish a form on which you elect into an exception. Whether the exception fits is part of how the disposition is characterized.</p>

    <h2 id="loss">What if the short hold produces a loss?</h2>
    <p>The loss from a business in respect of a flipped property is deemed to be nil. <a href="${S12}">Subsection 12(14)</a> says that in those words. The <a href="${FLIP}">flipping-rule page</a> says any loss resulting from the sale of a flipped property is deemed to be nil. You do not get a business loss to put against salary because a flipped property sold for less than it cost. The deeming rule that forces the profit into business income also turns the loss off.</p>
    <p>That nil result is about flipped property, which is the defined term. A property that was already inventory, and is therefore outside the definition, is not given this nil result by subsection 12(14). A property held for 365 consecutive days or more, or sold because of a listed life event, is also outside the definition, so subsection 12(14) is not what denies the loss. A loss on that other property follows the ordinary business-loss or capital-loss rules, which this page does not restate. Capital losses that survive those rules are the <a href="/blog/capital-loss-carryforward-canada/">net capital loss guide</a>. A house you lived in and that was personal-use property is a different denial, and it is not subsection 12(14).</p>

    <h2 id="assign">How are assignment sales taxed, including GST/HST?</h2>
    <p>For income tax, assigning the right before you have held it for 365 consecutive days can be a disposition of flipped property, unless a life event applies. Subsection 12(13) includes a right to acquire a housing unit located in Canada. The flipping-rule page says property flipping includes reselling the rights to purchase a property before its official sale, and that once you actually take ownership the 12-month holding period resets. Profit on the assignment, when the deeming rule applies, is business income. It is not a capital gain with a one-half inclusion. The flipping-rule page says that profit from property flipping, which includes reselling the rights to purchase, does not qualify for the principal residence exemption.</p>
    <p>GST/HST is a second tax, and it does not use the 365-day income-tax test. <a href="${GI120}">GST/HST Info Sheet GI-120</a>, Assignment of a Purchase and Sale Agreement for a New House or Condominium Unit, says that effective May 7, 2022, all assignment sales in respect of newly constructed or substantially renovated residential housing are taxable for GST/HST purposes. The sheet is dated July 2011. It says the publication will be updated to reflect that legislative change and points to GST/HST Notice 323 for the amendment. It does not print one national GST/HST rate. It points readers to the GST/HST calculator for rates. A single national rate is not published on that sheet.</p>
    <p>The CRA's <a href="${EFFECTS}">page on buying real estate to sell for a profit</a> is more specific about the amount. For an assignment of a new build that is not yet occupied, the total amount received from the assignment sale, including any deposit paid, is subject to GST/HST. The <a href="${REPORT}">report-your-real-estate-income page</a> says that in all cases the sale of a newly constructed or substantially renovated residential house is taxable for GST/HST, regardless of your motive when you first bought it. A resale of a home that is not a new build or a substantial renovation is not given that sentence. This page does not extend the GST/HST rule to every resale house.</p>

    <h2 id="report">How is the profit reported?</h2>
    <p>As business income, when the deeming rule or the intention test makes it business income. The <a href="${EFFECTS}">tax-effects page</a> says you must report any profit from an assignment sale as business income in the tax year in which you assigned your rights, and that you must report any profit when buying to flip as business income. It also says it is mandatory to report all property sold in 2016 or later, including a principal residence. The <a href="${REPORT}">reporting page</a> says that if you sell a property, even your principal residence, you report the sale, and that a property bought with the intention of reselling at a profit produces profit that is fully taxable, including a renovate-and-resell and an assignment before the building is finished.</p>
    <p>Neither of those pages, nor the flipping-rule page, names a line on Form T2125. This guide does not invent one. When the profit is business income, it is reported as business income. When the deeming rule does not apply and the facts support a capital gain, the gain is a capital gain. How a capital gain is calculated and put on Schedule 3 is the <a href="/blog/capital-gains-tax-canada/">capital gains guide</a>. A sale you lived in, that is not flipped property, and that you designate, is the principal residence guide, not a business schedule.</p>

    <h2 id="facts">How is the 365-day rule different from the business-versus-capital test?</h2>
    <p>The 365-day rule deems the result. The older test decides the result from the facts, and it still applies when the deeming rule does not. The <a href="${FLIP}">flipping-rule page</a> says that where the property is not flipped property, because of a life event or because you owned it for at least 365 consecutive days, it remains a question of fact whether the profit is business income or a capital gain. Passing 365 days does not convert a flip into a capital gain. It only turns off the deeming rule.</p>
    <p>The <a href="${EFFECTS}">tax-effects page</a> is the facts page. If you buy with the main intention of selling, you owe tax on the gain. The gain is the difference between what the property is sold for and its cost. Sometimes that is business income. Sometimes it is a capital gain. The page's examples sort four patterns. Buying to assign: profit is business income. Buying to flip, including living in the property while you renovate: profit is business income, and living there does not entitle you to the principal residence exemption when the intention was always to buy, improve, and sell. Buying land to build and sell, or buying a house to renovate substantially or replace, is the same business-income result even if you lived there during the work. Buying to earn rental income, and later selling, is the pattern the page says to report as a capital gain.</p>
    <p>If the return is audited, the same page lists the factors the CRA will look at: the type of property sold, how long you owned it, your history of selling similar properties, whether you did any work on the property, why you sold, and your intention when you bought. Those factors are not a score. They are the question of fact that remains after the deeming rule is off. Holding a rental for years and then selling is the pattern the page treats as a capital gain, which is a different file from a house bought to resell. Living in a house as your home, and selling it after years, is the principal residence file when the designation rules are met. The <a href="/blog/primary-residence-vs-rental-property-canada/">principal residence versus rental guide</a> is that choice. It is not a substitute for the 365-day deeming rule, and the deeming rule is not a substitute for it.</p>

    <h2 id="five">How is each of these five sales treated?</h2>
    <p>The day counts below are illustration facts, not a CRA example. The treatment in each row is the rule that those facts land on. No sale price is assumed, so the table does not compute tax.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> five illustration sales, with made-up holding periods of 200, 400, 180, 120, and 800 days, sorted into the deeming rule, a life-event exception, an assignment, or the older intention test.</p>
    <div class="example-calculation">
        <div class="table-wrapper">
            <table>
                <caption>Illustration only. Five sales. The day counts are not a real file. No dollar profit is calculated.</caption>
                <thead><tr><th>Illustration sale</th><th>Treatment</th></tr></thead>
                <tbody>
                    <tr><td>Illustration: a housing unit in Canada, bought and sold 200 days later. No listed life event. Not already inventory. The owner lived in it.</td><td>Flipped property. Subsection 12(12) deems a business and inventory. Profit is business income. The principal residence exemption is not available. A loss would be deemed nil.</td></tr>
                    <tr><td>Illustration: the same sort of home, sold 400 days after purchase. The owner lived in it and the facts do not show an intention to buy in order to sell.</td><td>The deeming rule is off, because the hold is not under 365 consecutive days. The principal residence exemption can apply if the designation rules are met. The intention test can still recharacterize the profit if the facts are a flip. These illustration facts are not that flip.</td></tr>
                    <tr><td>Illustration: sold 180 days after purchase because the owner's employment was involuntarily terminated, and the sale can reasonably be tied to that termination.</td><td>Not flipped property, if that connection holds. The deeming rule and the nil-loss rule do not apply. Business income versus a capital gain is still a question of fact. The exemption is not denied by the flipping rule. It still has to meet the principal residence tests.</td></tr>
                    <tr><td>Illustration: a right to buy a condo, assigned 120 days after the purchase agreement, before the buyer takes ownership. No life event. The condo is a new build and is not yet occupied.</td><td>The right can be flipped property under subsection 12(13), so the profit is business income. Separately, the tax-effects page subjects the total assignment amount, including any deposit, to GST/HST. GI-120 dates that taxability to May 7, 2022 for newly constructed or substantially renovated housing. The income-tax clock is not the GST clock.</td></tr>
                    <tr><td>Illustration: bought to renovate and resell, lived in during the work, and sold 800 days later.</td><td>The 365-day deeming rule does not apply. The tax-effects page still treats buying to flip as business income, and it says living there does not entitle you to the principal residence exemption when the intention was always to buy, improve, and sell for a profit. Length of ownership is one audit factor. It is not a safe harbour once the deeming rule is off.</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    <p>The first row is the rule this page is about. The second and third rows are why a short hold is not the whole story, and why a long hold is not a free pass. The fourth row is the assignment, where income tax and GST/HST answer different questions. The fifth row is the intention test surviving a hold that is past 365 days. None of the rows is a ruling. A real sale still has to be matched to the statute and to the facts the CRA page lists.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does the rule apply to a sale in 2022?</h3>
    <p>No. The flipping-rule page says the deeming rule applies to transactions occurring on or after January 1, 2023, and that it is for 2023 and subsequent taxation years. A 2022 sale is the question-of-fact test only.</p>
    <h3>If you live in the house, does the exemption survive the illustration's 200-day hold?</h3>
    <p>Not when the property is flipped property. The flipping-rule page says the profit does not qualify for the principal residence exemption. Living there is not one of the listed life events. A life event, or a hold of at least 365 consecutive days, is what takes the sale out of the deeming rule. The exemption then depends on the principal residence rules, and on whether the profit is still business income on the facts.</p>
    <h3>Is a rental that you owned for eight months flipped property?</h3>
    <p>It can be. The flipping-rule page introduces the deeming rule for residential real estate including rental property. A housing unit includes a rental. The 365-day test does not ask whether you lived there. A rental held for less than 365 consecutive days, with no life event, is flipped property unless it was already inventory.</p>
    <h3>Does GST/HST apply to every house you sell within a year?</h3>
    <p>The pages read today do not say that. They say assignment sales of newly constructed or substantially renovated housing are taxable for GST/HST from May 7, 2022, and that the sale of a newly constructed or substantially renovated residential house is taxable for GST/HST regardless of motive. A resale that is neither is not given that sentence on those pages.</p>
    <h3>Can you deduct a loss on a flipped property?</h3>
    <p>No. Subsection 12(14) deems a loss from a business in respect of a flipped property to be nil. The flipping-rule page says the same thing. The nil result does not automatically extend to a property that is outside the definition.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FLIP}">Canada Revenue Agency: Residential property flipping rule</a>, page date October 21, 2024, reviewed December 4, 2026</li>
        <li><a href="${EFFECTS}">Canada Revenue Agency: Tax effects of buying real estate to sell for a profit</a>, page date September 4, 2025, reviewed December 4, 2026</li>
        <li><a href="${REPORT}">Canada Revenue Agency: Report your real estate income</a>, page date April 26, 2024, reviewed December 4, 2026</li>
        <li><a href="${GI120}">Canada Revenue Agency: GST/HST Info Sheet GI-120, Assignment of a purchase and sale agreement for a new house or condominium unit</a>, sheet dated July 2011, page date July 7, 2022, reviewed December 4, 2026</li>
        <li><a href="${S12}">Justice Laws: Income Tax Act, section 12, including subsections 12(12) to 12(14)</a>, current to 2026-11-12, reviewed December 4, 2026</li>
        <li><a href="${S248}">Justice Laws: Income Tax Act, section 248, definition of eligible relocation</a>, current to 2026-11-12, reviewed December 4, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/principal-residence-exemption-canada/">Principal residence exemption</a></li>
        <li><a href="/blog/primary-residence-vs-rental-property-canada/">Principal residence versus a rental</a></li>
        <li><a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada</a></li>
        <li><a href="/blog/rental-property-tax-deductions-canada/">Rental property deductions</a></li>
        <li><a href="/blog/capital-loss-carryforward-canada/">Net capital losses</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The holding period is a clock. The intention test is still a file.</strong></p>
        <p>Designations, business income, and the rest of the return are the filing problem. The 2026 tax guide is that companion, $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/principal-residence-exemption-canada/">Principal residence exemption: how it works and how to report a sale</a> &middot; <a href="/blog/primary-residence-vs-rental-property-canada/">Principal residence versus a rental</a> &middot; <a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada</a> &middot; <a href="/blog/rental-property-tax-deductions-canada/">Rental property tax deductions</a> &middot; <a href="/blog/selling-rental-property-tax-canada/">Selling a rental property: gain, recapture, and terminal loss</a> &middot; <a href="/blog/cost-of-selling-a-house-canada/">The cost of selling a house, when the sale is not a flip</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const propertyFlippingRuleCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'investment-tax',
  slug: 'property-flipping-rule-canada',
  title: 'The Residential Property Flipping Rule: Selling a Home Within 365 Days',
  excerpt:
    'Profit on a Canadian home owned for less than 365 days is business income from 2023, unless a listed life event applies. The exemption is denied, losses are nil, and assignment sales are a separate GST question.',
  content,
});
