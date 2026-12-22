import Link from 'next/link';
import {
  CASH_BACK_HUB_CARDS,
  CASH_BACK_HUB_PICKS,
  CASH_BACK_HUB_SOURCES,
  CASH_BACK_HUB_SPOKES,
} from '@/data/cash-back-hub';

export default function CashBackHub() {
  return (
    <div className="space-y-12 mb-12">
      <section
        aria-labelledby="cash-back-summary"
        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
      >
        <h2 id="cash-back-summary" className="text-2xl font-bold text-charcoal mb-4">
          Best cash back credit cards in Canada, by spending job
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          There is no single highest cash back credit card in Canada. On issuer pages checked December
          22, 2026, the top grocery cash rates with a fee near $120 are 4% on Amex
          SimplyCash Preferred, CIBC Dividend Visa Infinite and Scotia Momentum Visa Infinite+. The
          strongest no-fee flat rate in this set is Rogers Red World Elite at 2% with an eligible
          Rogers, Fido, Shaw or Comwave service, otherwise 1.5%, on the first $61,000 a year. Rogers
          also lists 5% on eligible Rogers purchases inside that cap.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Match the card to groceries and recurring bills, a $0 fee, gas and transit, or everyday
          spend. Then confirm the store takes the card. Costco Canada warehouses list Mastercard,
          debit, cash, Shop Card, cheque and Apple Pay. They do not list Visa or American Express
          credit. This hub is the comparison table. The worked budget lives on the spending-category
          guide.
        </p>
        <p className="text-sm text-gray-500">
          Figures below are from issuer pages reviewed December 22, 2026. Pay the statement in full.
          A carried balance at about 21% to 22% costs more than these rates return.
        </p>
      </section>

      <section
        aria-labelledby="cash-back-picks"
        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
      >
        <h2 id="cash-back-picks" className="text-2xl font-bold text-charcoal mb-4">
          Top picks by spending category
        </h2>
        <p className="mb-3 text-sm text-gray-500">
          Cash-back card picks by spending category, issuer pages reviewed December 22, 2026.
          <span className="md:hidden"> Swipe sideways to see every column.</span>
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <caption className="sr-only">
              Cash-back card picks by spending category, issuer pages reviewed December 22, 2026
            </caption>
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 pr-4 font-semibold text-charcoal">Spending job</th>
                <th className="py-3 pr-4 font-semibold text-charcoal">What the issuer pages support</th>
                <th className="py-3 font-semibold text-charcoal">Read next</th>
              </tr>
            </thead>
            <tbody>
              {CASH_BACK_HUB_PICKS.map((row) => (
                <tr key={row.job} className="border-b border-gray-100 align-top">
                  <td className="py-3 pr-4 font-semibold text-charcoal whitespace-nowrap">{row.job}</td>
                  <td className="py-3 pr-4 text-gray-700">{row.pick}</td>
                  <td className="py-3">
                    <Link href={row.spoke.href} className="text-canadian-red hover:underline">
                      {row.spoke.label}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        aria-labelledby="cash-back-table"
        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
      >
        <h2 id="cash-back-table" className="text-2xl font-bold text-charcoal mb-4">
          Compare cash back rates, fees and income rules
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Rank the card on the rate you can actually earn, after the cap and the annual fee. A 4%
          grocery headline does nothing at a warehouse that will not take the card, or at a store
          that codes as something other than grocery.
        </p>
        <p className="mb-3 text-sm text-gray-500">
          Canadian cash-back cards, issuer pages reviewed December 22, 2026.
          <span className="md:hidden"> Swipe sideways to see every column.</span>
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse min-w-[56rem]">
            <caption className="sr-only">
              Canadian cash-back cards, issuer pages reviewed December 22, 2026
            </caption>
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 pr-3 font-semibold text-charcoal">Card</th>
                <th className="py-3 pr-3 font-semibold text-charcoal">Annual fee</th>
                <th className="py-3 pr-3 font-semibold text-charcoal">Groceries / bills</th>
                <th className="py-3 pr-3 font-semibold text-charcoal">Gas / transit</th>
                <th className="py-3 pr-3 font-semibold text-charcoal">Everyday</th>
                <th className="py-3 font-semibold text-charcoal">Income and catches</th>
              </tr>
            </thead>
            <tbody>
              {CASH_BACK_HUB_CARDS.map((card) => (
                <tr key={card.name} className="border-b border-gray-100 align-top">
                  <td className="py-3 pr-3 font-semibold">
                    <a href={card.href} className="text-canadian-red hover:underline" rel="noopener noreferrer">
                      {card.name}
                    </a>
                  </td>
                  <td className="py-3 pr-3 text-gray-700">{card.fee}</td>
                  <td className="py-3 pr-3 text-gray-700">{card.grocery}</td>
                  <td className="py-3 pr-3 text-gray-700">{card.gasTransit}</td>
                  <td className="py-3 pr-3 text-gray-700">{card.everyday}</td>
                  <td className="py-3 text-gray-700">
                    {card.income} {card.catch}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        aria-labelledby="cash-back-spokes"
        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
      >
        <h2 id="cash-back-spokes" className="text-2xl font-bold text-charcoal mb-4">
          Cash back guides in this hub
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Start with the category comparison, then open the spoke that matches the next question.
          Each guide keeps its own dated figures. This hub does not repeat the $30,000 worked
          example.
        </p>
        <ul className="space-y-3">
          {CASH_BACK_HUB_SPOKES.map((spoke) => (
            <li key={spoke.href}>
              <Link href={spoke.href} className="font-semibold text-canadian-red hover:underline">
                {spoke.title}
              </Link>
              <span className="text-gray-600"> — {spoke.blurb}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cash-back-sources" className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h2 id="cash-back-sources" className="text-2xl font-bold text-charcoal mb-4">
          Sources checked December 22, 2026
        </h2>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          {CASH_BACK_HUB_SOURCES.map((source) => (
            <li key={source.href}>
              <a href={source.href} className="text-canadian-red hover:underline" rel="noopener noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-gray-500">
          By Andrew. General education, not a recommendation to apply. Confirm the live earn table,
          fee, cap and income rule on the issuer page before you apply.
        </p>
      </section>
    </div>
  );
}
