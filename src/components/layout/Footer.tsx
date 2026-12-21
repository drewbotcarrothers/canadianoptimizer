import Link from 'next/link';
import Image from 'next/image';

const CATEGORIES = [
  { name: 'Investing', slug: '/category/investing/' },
  { name: 'Taxes', slug: '/category/taxes/' },
  { name: 'Real Estate', slug: '/category/real-estate/' },
  { name: 'Credit Cards', slug: '/category/credit-cards/' },
  { name: 'Retirement', slug: '/category/retirement/' },
  { name: 'Budgeting & Saving', slug: '/category/budgeting-saving/' },
  { name: 'Earning More', slug: '/category/earning-more/' },
  { name: 'Insurance', slug: '/category/insurance/' },
  { name: 'Government Benefits', slug: '/category/government-benefits/' },
];

const CALCULATOR_LINKS = [
  { name: 'All Calculators', href: '/calculators/' },
  { name: 'RRSP Tax Refund Calculator', href: '/calculators/rrsp-tax-refund-calculator/' },
  { name: '2027 TFSA Room Calculator', href: '/calculators/tfsa-contribution-room-calculator/' },
  { name: 'Free 2027 Tax Checklist', href: '/2027-tax-checklist/' },
  { name: '2027 Income Tax Calculator', href: '/blog/canada-income-tax-calculator/' },
  { name: 'TFSA vs RRSP vs FHSA', href: '/tfsa-rrsp-fhsa-calculator/' },
  { name: '2027 Marginal Tax Rates', href: '/2027-combined-marginal-tax-rates/' },
  { name: '2027 Contribution Limits', href: '/2027-contribution-limits/' },
  { name: 'Retirement Calculator', href: '/blog/canadian-retirement-calculator/' },
];

const SITES = [
  { name: 'Canadian Credit Card Finder', url: 'https://canadiancreditcardfinder.com' },
  { name: 'Canadian Data Insights', url: 'https://canadiandatainsights.com' },
  { name: 'Latest Mortgage Rates', url: 'https://latestmortgagerates.ca' },
  { name: 'Make Money Optimizer', url: 'https://makemoneyoptimizer.com' },
  { name: 'Saving Optimizer', url: 'https://savingoptimizer.com' },
  { name: 'AI Tools Optimizer', url: 'https://aitoolsoptimizer.com' },
  { name: 'Stock Summarizer', url: 'https://stocksummarizer.com' },
  { name: 'Canadian Optimizer on YouTube', url: 'https://www.youtube.com/@canadianoptimizer' },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-8">
      <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Col */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
            <Image
              src="/assets/logo.png"
              alt="Canadian Optimizer Logo"
              width={36}
              height={36}
              className="h-8 w-8 object-contain brightness-0 invert"
            />
            <span className="text-base font-extrabold tracking-tight text-white">
              Canadian Optimizer
            </span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Actionable strategies, 2027 tax calculators, and practical tips to minimize taxes and build wealth in Canada.
          </p>
        </div>

        {/* Calculators & Reference Col */}
        <div>
          <h3 className="text-white font-semibold mb-4 border-b border-gray-700 pb-2">
            Calculators &amp; 2027 Rates
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            {CALCULATOR_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories Col */}
        <div>
          <h3 className="text-white font-semibold mb-4 border-b border-gray-700 pb-2">Strategies</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link href={cat.slug} className="hover:text-canadian-red transition-colors">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links Col */}
        <div>
          <h3 className="text-white font-semibold mb-4 border-b border-gray-700 pb-2">Company</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/about/" className="hover:text-white transition-colors">About Andrew</Link></li>
            <li><Link href="/how-we-use-ai/" className="hover:text-white transition-colors">How We Use AI</Link></li>
            <li><Link href="/blog/" className="hover:text-white transition-colors">Read the Blog</Link></li>
            <li><Link href="/ebooks/" className="hover:text-white transition-colors">Ebooks</Link></li>
            <li><Link href="/contact/" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link href="/privacy/" className="hover:text-white transition-colors mt-4 block">Privacy Policy</Link></li>
            <li><Link href="/terms/" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link href="/disclaimer/" className="hover:text-white transition-colors">Disclaimer</Link></li>
            <li><Link href="/disclosure/" className="hover:text-white transition-colors">Affiliate Disclosure</Link></li>
          </ul>
        </div>

        {/* More Sites Col */}
        <div>
          <h3 className="text-white font-semibold mb-4 border-b border-gray-700 pb-2">More Sites</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            {SITES.map((site) => (
              <li key={site.url}>
                <a
                  href={site.url}
                  target="_blank"
                  rel={site.url.includes('youtube.com') ? 'noopener noreferrer' : 'nofollow noopener noreferrer'}
                  className="hover:text-white transition-colors"
                >
                  {site.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 max-w-6xl mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Canadian Optimizer. All rights reserved.</p>
        <p className="mt-2 text-xs max-w-2xl mx-auto">
          The content provided on this website is for informational and educational purposes only and does not constitute financial, investment, or tax advice. Always consult with a qualified professional before making any financial decisions.
        </p>
      </div>
    </footer>
  );
}
