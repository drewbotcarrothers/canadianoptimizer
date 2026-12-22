import { batchFooter, batchPost } from './types';

const D = '2026-12-22';
const B74 = 'https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-7-4-facts-a-seller-has-a-legal-obligation-to-disclose/';
const CHECK = 'https://www.reco.on.ca/consumers/information-for-sellers/sellers-checklist/';
const FSBO = 'https://www.getsmarteraboutmoney.ca/invest/investment-products/real-estate/selling-your-home-without-an-agent/';
const SELL = 'https://www.canada.ca/en/financial-consumer-agency/services/selling-home.html';

const disclaimer = `General education, not legal, tax, or real estate advice. Commission ranges, private-sale costs and disclosure guidance are from the Financial Consumer Agency of Canada, Ontario Securities Commission (GetSmarterAboutMoney) and Real Estate Council of Ontario pages cited in Sources, read December 22, 2026. Provincial rules differ, and labelled examples use illustration amounts unless they are attributed to a cited source. Confirm current terms with your lawyer or real estate professional before relying on them.`;

const content = `<div class="container">
<div class="hook">
    Skipping the agent looks like an easy way to keep the commission. <span class="highlight">Selling your home yourself can lower selling costs, but it moves the pricing, showings, negotiation and paperwork onto you, and a buyer's agent may still expect to be paid.</span> This guide compares the two routes using what federal and Ontario sources say. It is part of the <a href="/category/real-estate/selling-downsizing/">selling, moving and downsizing hub</a>.</div>

<p>Some people choose to sell their home themselves, and by doing so they do not have to pay a commission to a realtor, according to the Financial Consumer Agency of Canada. The trade-off is that the seller takes on all the responsibility, which may include showings, price negotiation and paperwork. Whether the saving is worth it depends on price, time, skills and the state of the market.</p>

<div class="callout">
    <strong>Key takeaways:</strong>
    <ul>
        <li>Selling yourself avoids paying a commission to a realtor, but you take on the showings, negotiation and paperwork.</li>
        <li>The FCAC says realtor commissions may be negotiable but typically range from 2% to 6%, depending on location.</li>
        <li>The Ontario Securities Commission's GetSmarterAboutMoney site notes that a buyer may still use an agent and expect the seller to pay that agent's fees.</li>
        <li>Other costs, such as staging, advertising, legal fees and a mortgage discharge fee, can still apply either way.</li>
        <li>Conditional offers, disclosure duties and closing documents apply whether or not an agent is involved.</li>
    </ul>
</div>

<nav aria-label="On this page">
    <ul>
        <li><a href="#what">What does selling your home yourself mean?</a></li>
        <li><a href="#save">How much can selling without an agent save?</a></li>
        <li><a href="#buyer-agent">What if the buyer uses an agent?</a></li>
        <li><a href="#compare">How do the two routes compare?</a></li>
        <li><a href="#price">How do you set the sale price yourself?</a></li>
        <li><a href="#tasks">Which jobs does the seller take on?</a></li>
        <li><a href="#conditional">How do conditional offers work for a private seller?</a></li>
        <li><a href="#documents">Which documents should a seller gather?</a></li>
        <li><a href="#disclosure">Do disclosure duties change without an agent?</a></li>
        <li><a href="#costs">Which selling costs remain either way?</a></li>
        <li><a href="#example">Labelled example: comparing the two routes</a></li>
        <li><a href="#faq">Frequently asked questions</a></li>
    </ul>
</nav>

<h2 id="what">What does selling your home yourself mean?</h2>
<p>Selling your home yourself means handling the sale without hiring a realtor to represent you. The FCAC says some people choose this route, and that it means taking on all the responsibility for selling yourself. Responsibilities may include taking care of the showings, the price negotiation and the paperwork yourself. The FCAC advises sellers to make sure they understand their responsibilities before deciding how to sell.</p>
<p>GetSmarterAboutMoney, the investor education site of the Ontario Securities Commission, describes the same route as selling privately, without a real estate agent, and says the main reason people do it is to save on costs associated with sales commissions. It also notes there are websites that help people sell privately, often called for sale by owner (FSBO) websites, and that a seller can pay a discount broker a small flat fee to advertise on the Multiple Listing Service (MLS) site.</p>
<div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 22, 2026 comparison of selling a home yourself and selling with an agent, built from the FCAC's selling a home page and the Ontario Securities Commission's GetSmarterAboutMoney guidance, including the buyer's-agent fee point that private sellers often miss.</div>

<h2 id="save">How much can selling without an agent save?</h2>
<p>The saving is the commission you would otherwise pay, less any costs you take on yourself. If you use a realtor, the FCAC says you pay a commission based on the home's sale price, and that realtor commissions may be negotiable but typically range from 2% to 6%, depending on your location. GetSmarterAboutMoney says paying an agent's commission fees may cost about 5% of the sales price.</p>
<p>Those ranges are not a quote. The actual commission is set in the agreement with the brokerage, and the range depends on location. A seller comparing routes should get the actual commission terms in writing before deciding, then compare them with the costs of selling privately.</p>
<p>GetSmarterAboutMoney points out that selling yourself can bring other costs, such as paying for home staging services and advertising the listing, that otherwise would have been provided by a real estate agent. So the gross saving is not the same as the net saving.</p>

<h2 id="buyer-agent">What if the buyer uses an agent?</h2>
<p>A buyer may still bring an agent, and that can affect the saving. GetSmarterAboutMoney says that even when a seller sells privately, it is still likely that the buyer will use an agent and expect the seller to pay that agent's fees. A private seller should therefore ask early whether a buyer is represented and how any fee for the buyer's agent would be handled, and put the answer in writing in the agreement.</p>
<p>This is one reason the headline saving can shrink. A seller who assumes that selling without an agent means paying no commission at all may be surprised when a represented buyer arrives.</p>

<h2 id="compare">How do the two routes compare?</h2>
<p>The two routes trade cost against convenience, expertise and time. GetSmarterAboutMoney sets out the comparison this way.</p>
<div class="table-wrapper">
    <table>
        <caption>Selling yourself versus selling with an agent, summarized from GetSmarterAboutMoney, read December 22, 2026.</caption>
        <thead>
            <tr><th>Factor</th><th>Selling yourself</th><th>Selling with an agent</th></tr>
        </thead>
        <tbody>
            <tr><td>Costs</td><td>Lower sales cost because there is no agent's commission fee, though staging and advertising costs may arise</td><td>Commission fees may cost about 5% of the sales price</td></tr>
            <tr><td>Selling price</td><td>The seller controls the listing price, but it may be difficult to set without knowledge of the market</td><td>An agent may get a higher price and may know when it is most suitable to sell</td></tr>
            <tr><td>Time</td><td>It may take longer to sell, and the seller sorts through buyers to find serious, qualified ones</td><td>An agent may sell faster through a network and advertising, and handles finding a suitable buyer</td></tr>
            <tr class="highlight-row"><td>Commitment</td><td>Complete control, but the seller shows the home and negotiates with buyers</td><td>Convenience, because the agent handles the sales process</td></tr>
        </tbody>
    </table>
</div>
<p>GetSmarterAboutMoney lists five questions to ask before deciding, including whether you are confident you can sell for a price close to what an agent would get, whether you want to be highly involved, whether you will have time to show the home, whether you are comfortable showing it, and whether you are comfortable negotiating with buyers and their agents. If the answer to any of those questions is no, it says the process may take longer and require more of your own time and effort, and using an agent may be worth considering. It also notes that selling your own home can be easier when the market is active, while finding a buyer yourself may not be so easy when sales are slower.</p>

<h2 id="price">How do you set the sale price yourself?</h2>
<p>Setting the right sale price matters on either route. The FCAC says that to set it, you can compare current listings of similar homes in your neighbourhood, ask a realtor to suggest a price, or hire a professional appraiser to determine the house value. It also reminds sellers to factor selling costs into the sale price.</p>
<p>A private seller loses the agent's pricing advice, so the other two methods carry more weight. Comparing similar listings shows what buyers are being asked to pay, while an appraisal gives an independent estimate. Whichever method is used, the price has to leave room for the costs of selling, which are listed in <a href="/blog/cost-of-selling-a-house-canada/">the cost of selling a house in Canada</a>.</p>

<h2 id="tasks">Which jobs does the seller take on?</h2>
<p>Without an agent, the jobs an agent would normally handle fall to the seller. The FCAC lists what a realtor can do: give tips to prepare the house for showings, arrange showings and open houses, negotiate with potential buyers and complete the necessary paperwork. A realtor can also help choose the right time to sell, list the home on real estate sales websites, identify ways to increase the home's value before selling and determine an appropriate sale price.</p>
<p>A private seller has to cover those tasks, or pay someone for parts of them. That includes:</p>
<ul>
    <li>preparing the home for showings and deciding how to protect valuables and personal information;</li>
    <li>advertising the listing, whether on FSBO websites or through a flat-fee listing service;</li>
    <li>screening potential buyers to find those who are serious and qualified;</li>
    <li>negotiating price and conditions; and</li>
    <li>completing the paperwork, usually with a lawyer or notary for the closing.</li>
</ul>
<p>Ontario's regulator, the Real Estate Council of Ontario, publishes a seller's checklist that covers choosing an agent, understanding a listing agreement and preparing for showings. Even a private seller can use it as a list of the steps involved.</p>

<h2 id="conditional">How do conditional offers work for a private seller?</h2>
<p>Offers can come with conditions on either route. The FCAC says potential buyers can make an offer with conditions, which lets them withdraw the offer if certain terms are not met. Examples include the buyer not being satisfied with the home inspection results, not being able to get a mortgage, or not being able to sell their current property. These conditions usually include specific time limits, and the FCAC advises reading the offer carefully before agreeing to anything.</p>
<p>A private seller negotiates those conditions directly with the buyer or the buyer's agent. Because conditions have deadlines, it helps to track each one and to have a lawyer or notary review the agreement before signing.</p>

<h2 id="documents">Which documents should a seller gather?</h2>
<p>Gathering documents early makes the sale smoother. Once the home is on the market, the FCAC suggests gathering documents that will help with the selling process, including:</p>
<ul>
    <li>deeds;</li>
    <li>survey plans;</li>
    <li>property tax receipts;</li>
    <li>renovation contracts;</li>
    <li>transferable warranties; and</li>
    <li>inspection reports.</li>
</ul>
<p>A private seller may be asked for these directly by buyers, so having them ready avoids delays. Renovation contracts and permits can also support statements about improvements made to the property.</p>

<h2 id="disclosure">Do disclosure duties change without an agent?</h2>
<p>The seller's legal duties about the condition of the property come from the law, not from whether an agent is hired. In Ontario, RECO explains that the law on property defects sets out patent defects and latent defects, and that a seller must disclose latent defects. A latent defect is one that would make a property unfit for habitation, dangerous or potentially dangerous, and is generally not apparent to someone exercising reasonable care in inspecting the property. RECO notes that the seller's obligation to disclose is based on current case law, not on the real estate services legislation.</p>
<p>Without an agent, there is nobody to prompt the seller about these duties, so a private seller should consider getting legal advice about what must be disclosed. The details are covered in <a href="/blog/seller-disclosure-defects-home-sale-ontario/">seller disclosure of defects when selling a home in Ontario</a>.</p>

<h2 id="costs">Which selling costs remain either way?</h2>
<p>Some costs do not depend on whether an agent is involved. The FCAC lists standard costs a seller can expect, including legal fees for services such as a statement of adjustment, and a mortgage discharge fee to remove the collateral hold on the home. Other potential costs include repairs or renovations, inspection costs, appraisal costs, moving costs, staging fees, cleaning fees, and mortgage prepayment penalties if the home is sold before the end of the mortgage term.</p>
<p>The discharge step is explained in <a href="/blog/mortgage-discharge-when-selling-home-canada/">mortgage discharge when selling a home</a>. On taxes, the FCAC says that in most cases you will not pay tax on the money made from selling your home if it was your principal residence every year since you bought it. If you generated income with the home, for example by renting part or all of it, the sale must be reported and tax may apply.</p>

<h2 id="example">Labelled example: comparing the two routes</h2>
<p><em>Labelled example with illustration amounts, not a quote.</em> Suppose a seller compares two routes for the same home. On the agent route, the seller pays a commission within the FCAC's typical range of 2% to 6%, plus legal fees and a discharge fee. On the private route, the seller pays no commission to a listing agent, but pays for advertising and staging, and may be asked to pay a buyer's agent fee. Both routes still carry legal fees and the discharge fee.</p>
<div class="table-wrapper">
    <table>
        <caption>Labelled example. The commission percentages are the FCAC's typical range; other amounts are not estimated here.</caption>
        <thead>
            <tr><th>Cost</th><th>With an agent</th><th>Selling yourself</th></tr>
        </thead>
        <tbody>
            <tr><td>Listing commission</td><td>Typically 2% to 6% of the sale price, depending on location</td><td>None paid to a listing agent</td></tr>
            <tr><td>Buyer's agent fee</td><td>Depends on the agreement</td><td>May be expected if the buyer uses an agent</td></tr>
            <tr><td>Staging and advertising</td><td>May be provided by the agent</td><td>May be paid by the seller</td></tr>
            <tr><td>Legal fees and discharge fee</td><td>Apply</td><td>Apply</td></tr>
        </tbody>
    </table>
</div>
<p>The useful comparison is the net amount left after all costs, not just the commission. A private sale that saves the listing commission but leads to a lower sale price, extra staging costs or a buyer's agent fee may save less than expected.</p>

<h2 id="timing">How does timing affect a private sale?</h2>
<p>Timing matters because a seller may also be buying. The FCAC notes that buyers can make offers conditional on selling their current property, and a private seller may face buyers with that condition. If the seller is buying another home, the closing dates of the sale and the purchase need to line up, or a plan is needed for the gap. Options for a gap are discussed in <a href="/blog/bridge-financing-canada/">bridge financing</a> and <a href="/blog/mortgage-porting-canada/">porting a mortgage</a>.</p>
<p>GetSmarterAboutMoney notes that selling your own home can be easier when the real estate market is active, and that finding a buyer yourself may not be so easy when home sales are slower. A longer selling period can also extend carrying costs such as mortgage payments, property taxes and utilities, which belong in the comparison.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Does selling without an agent mean paying no commission at all?</h3>
<p>Not necessarily. Selling yourself avoids paying a commission to a realtor for the listing, but GetSmarterAboutMoney notes that a buyer may still use an agent and expect the seller to pay that agent's fees.</p>
<h3>What commission range does the FCAC give?</h3>
<p>The FCAC says realtor commissions may be negotiable but typically range from 2% to 6%, depending on location.</p>
<h3>Can a private seller list on MLS?</h3>
<p>GetSmarterAboutMoney says a seller can pay a discount broker a small flat fee to advertise on the Multiple Listing Service site.</p>
<h3>How can a seller set a price without an agent?</h3>
<p>The FCAC says sellers can compare current listings of similar homes in the neighbourhood or hire a professional appraiser, and should factor selling costs into the price.</p>
<h3>Are legal fees avoided by selling privately?</h3>
<p>No. The FCAC lists legal fees among the standard costs of selling, and a lawyer or notary usually handles the closing.</p>
<h3>Is a private sale reported differently for tax?</h3>
<p>The tax treatment depends on the property, not on whether an agent was used. The FCAC says a home that was your principal residence every year since purchase generally does not create tax on the gain, while income-producing use can change that.</p>

<h2>Sources</h2>
<ul>
    <li><a href="${SELL}">Financial Consumer Agency of Canada: Selling a home</a>, reviewed December 22, 2026</li>
    <li><a href="${FSBO}">GetSmarterAboutMoney (Ontario Securities Commission): Selling your home without an agent</a>, reviewed December 22, 2026</li>
    <li><a href="${B74}">Real Estate Council of Ontario: Bulletin 7.4, Facts a seller has a legal obligation to disclose</a>, reviewed December 22, 2026</li>
    <li><a href="${CHECK}">Real Estate Council of Ontario: Seller's checklist</a>, reviewed December 22, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
    <li><a href="/blog/cost-of-selling-a-house-canada/">The cost of selling a house in Canada</a></li>
    <li><a href="/blog/mortgage-discharge-when-selling-home-canada/">Mortgage discharge when selling a home</a></li>
    <li><a href="/blog/seller-disclosure-defects-home-sale-ontario/">Seller disclosure of defects in Ontario</a></li>
    <li><a href="/blog/downsizing-home-retirement-canada/">Downsizing a home in retirement</a></li>
</ul>

<div class="cta-section">
    <p><strong>Know the tax side of a home sale before you list.</strong></p>
    <p>The Canadian Tax Optimization Guide explains the principal residence rules and how selling costs fit into a return.</p>
    <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Optimization Guide</a>
</div>

<p><strong>Related:</strong> <a href="/blog/cost-of-selling-a-house-canada/">Cost of selling a house</a> &middot; <a href="/blog/competing-offers-home-sellers-ontario/">Competing offers for sellers</a> &middot; <a href="/blog/bridge-financing-canada/">Bridge financing</a></p>

${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const sellingYourHomeYourselfCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'selling-downsizing',
  slug: 'selling-your-home-yourself-canada',
  title: 'Selling Your Home Yourself in Canada: Costs and Disclosure',
  excerpt:
    'What selling without an agent involves in Canada, the commission the OSC\'s GetSmarterAboutMoney describes, disclosure duties, and a seller checklist.',
  content,
});
