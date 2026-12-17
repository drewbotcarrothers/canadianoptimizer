import type { Metadata } from 'next';
import Button from '@/components/ui/Button';
import ArticleCard from '@/components/ui/ArticleCard';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import Link from 'next/link';
import Image from 'next/image';
import { posts } from '@/data/posts';
import { EBOOKS, formatPrice } from '@/data/ebooks';
import { CORE_CALCULATORS, PROVINCIAL_CALCULATOR_PAGES, REFERENCE_HUBS } from '@/data/calculators';
import { buildPageMetadata, homeSchema } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Canadian Optimizer | Tax, Investing, and Retirement Strategies for Canadians',
  description:
    'Practical tax, investing, retirement, and credit-card strategies plus free 2027 Canadian tax and TFSA/RRSP/FHSA calculators.',
  path: '/',
  absoluteTitle: true,
});

const FOCUS_AREAS = [
  { name: 'Investing', icon: '🏦', desc: 'Portfolio optimization and long-term wealth building', slug: '/category/investing/' },
  { name: 'Taxes', icon: '🧾', desc: 'Advanced tax minimization and planning strategies', slug: '/category/taxes/' },
  { name: 'Real Estate', icon: '🏠', desc: 'Property investment and mortgage optimization', slug: '/category/real-estate/' },
  { name: 'Credit Cards', icon: '💳', desc: 'Strategic travel hacking and rewards maximization', slug: '/category/credit-cards/' },
  { name: 'Retirement', icon: '🏖️', desc: 'Secure your future with withdrawal and income strategies', slug: '/category/retirement/' },
  { name: 'Budgeting & Saving', icon: '📊', desc: 'High-performance cash flow and cost reduction', slug: '/category/budgeting-saving/' },
  { name: 'Earning More', icon: '🚀', desc: 'Raises, a business, and side hustles that pay', slug: '/category/earning-more/' },
  { name: 'Insurance', icon: '🛡️', desc: 'Optimizing risk management and protection', slug: '/category/insurance/' },
  { name: 'Government Benefits', icon: '🇨🇦', desc: 'Maximizing grants, credits, and provincial programs', slug: '/category/government-benefits/' },
];

function formatDisplayDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return iso;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-CA', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function Home() {
  const latestPosts = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  const featuredBook = EBOOKS.find((item) => item.slug === 'tax-guide') ?? EBOOKS[0];
  const featuredTools = [...CORE_CALCULATORS.slice(0, 2), ...REFERENCE_HUBS.slice(0, 2)];
  const topProvinces = PROVINCIAL_CALCULATOR_PAGES.filter((p) =>
    ['ON', 'BC', 'AB', 'QC'].includes(p.provinceCode)
  );

  return (
    <>
      <SchemaMarkup data={[homeSchema()]} />

      {/* Hero Section */}
      <section className="bg-light-slate py-12 lg:py-18 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <p className="inline-block bg-red-50 text-canadian-red text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-5">
            Updated for 2027 CRA Tax Brackets &amp; Limits
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal mb-5 leading-tight">
            Optimize Your Finances.<br />Maximize Your Wealth.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Actionable tax, investing, and retirement strategies—plus free 2027 calculators built on official CRA and provincial rules.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button variant="primary" href="/calculators/" className="w-full sm:w-auto text-base px-8 py-3.5">
              Open 2027 Calculators
            </Button>
            <Button variant="secondary" href="/blog/" className="w-full sm:w-auto text-base px-8 py-3.5">
              Read the Latest Strategies
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-gray-500 font-medium mr-1">Popular 2027 tools:</span>
            <Link
              href="/blog/canada-income-tax-calculator/"
              className="bg-white border border-gray-200 hover:border-canadian-red hover:text-canadian-red text-charcoal font-semibold px-3 py-1.5 rounded-full transition-colors"
            >
              2027 Income Tax Calculator
            </Link>
            <Link
              href="/tfsa-rrsp-fhsa-calculator/"
              className="bg-white border border-gray-200 hover:border-canadian-red hover:text-canadian-red text-charcoal font-semibold px-3 py-1.5 rounded-full transition-colors"
            >
              TFSA vs RRSP vs FHSA
            </Link>
            <Link
              href="/2027-combined-marginal-tax-rates/"
              className="bg-white border border-gray-200 hover:border-canadian-red hover:text-canadian-red text-charcoal font-semibold px-3 py-1.5 rounded-full transition-colors"
            >
              2027 Tax Brackets
            </Link>
            <Link
              href="/2027-contribution-limits/"
              className="bg-white border border-gray-200 hover:border-canadian-red hover:text-canadian-red text-charcoal font-semibold px-3 py-1.5 rounded-full transition-colors"
            >
              2027 TFSA &amp; RRSP Limits
            </Link>
          </div>
        </div>
      </section>

      {/* Featured 2027 Calculators & Reference Tools */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-2">
                Free 2027 Canadian Calculators
              </h2>
              <p className="text-gray-600 max-w-2xl">
                Run your own numbers with official CRA T4127 2027 brackets, CPP/EI maximums, and confirmed registered account caps.
              </p>
            </div>
            <Link
              href="/calculators/"
              className="text-canadian-red font-semibold hover:text-canadian-red-hover inline-flex items-center gap-1 group"
            >
              View All Calculators
              <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredTools.map((tool) => (
              <Link
                key={tool.id}
                href={tool.href}
                className="group p-6 rounded-xl border border-gray-200 bg-light-slate/60 hover:bg-white hover:shadow-md hover:border-canadian-red/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-canadian-red bg-red-50 px-2.5 py-1 rounded-full mb-3">
                    {tool.badge}
                  </span>
                  <h3 className="text-lg font-bold text-charcoal group-hover:text-canadian-red transition-colors mb-2">
                    {tool.shortTitle}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{tool.description}</p>
                </div>
                <span className="mt-4 text-sm font-semibold text-canadian-red inline-flex items-center gap-1">
                  Open tool &rarr;
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 bg-light-slate rounded-xl px-5 py-4 border border-gray-100">
            <span className="font-semibold text-charcoal mr-1">Jump to provincial 2027 tax calculators:</span>
            {topProvinces.map((prov) => (
              <Link
                key={prov.slug}
                href={prov.href}
                className="text-canadian-red font-semibold hover:underline px-2 py-0.5"
              >
                {prov.provinceName}
              </Link>
            ))}
            <Link href="/calculators/#provincial-tax-calculators" className="text-gray-700 font-semibold hover:text-canadian-red px-2 py-0.5">
              All 13 provinces &amp; territories &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Focus Areas Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-3">Core Optimization Areas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose a category to dive deep into targeted financial strategies tailored for Canadians.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOCUS_AREAS.map((area) => (
              <Link
                key={area.name}
                href={area.slug}
                className="group p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-canadian-red/30 transition-all bg-white flex flex-col items-center text-center"
              >
                <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform" aria-hidden="true">
                  {area.icon}
                </div>
                <h3 className="text-xl font-semibold text-charcoal group-hover:text-canadian-red mb-2 transition-colors">
                  {area.name}
                </h3>
                <p className="text-gray-500 text-sm">{area.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Posts Section */}
      <section className="py-16 bg-light-slate">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-2">Latest Strategies</h2>
              <p className="text-gray-600">Our most recent Canadian financial guides and rule breakdowns.</p>
            </div>
            <Link
              href="/blog/"
              className="text-canadian-red font-semibold hover:text-canadian-red-hover inline-flex items-center gap-1 group"
            >
              View All {posts.length} Articles
              <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <ArticleCard
                key={post.slug}
                slug={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                category={post.category}
                author={post.author}
                date={formatDisplayDate(post.date)}
                imageUrl={post.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Free 2027 Tax Checklist & Newsletter Section */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <NewsletterSignup />
        </div>
      </section>

      {/* Featured Ebook Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-10 bg-charcoal rounded-2xl overflow-hidden p-8 lg:p-12 text-white">
            <div className="lg:w-3/5">
              <span className="text-canadian-red font-bold tracking-wider uppercase text-sm mb-3 block">
                Featured Ebook &middot; {featuredBook.edition}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{featuredBook.title}</h2>
              <p className="text-gray-300 mb-6 text-lg">{featuredBook.pitch}</p>
              <ul className="space-y-2.5 mb-8 text-gray-200">
                <li className="flex items-start gap-3">
                  <span className="text-canadian-red font-bold">✓</span>
                  <span>{featuredBook.pages} pages across {featuredBook.chapterCount} chapters ({featuredBook.formats})</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-canadian-red font-bold">✓</span>
                  <span>Separate playbooks for employed (T4) and self-employed (T2125) Canadians</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-canadian-red font-bold">✓</span>
                  <span>RRSP, TFSA, and FHSA sequencing with a 12-month planning calendar</span>
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" href={`/ebooks/${featuredBook.slug}/`} className="px-8 font-semibold">
                  Get it Now for {formatPrice(featuredBook.slug)}
                </Button>
                <Link href="/ebooks/" className="text-sm font-semibold text-gray-300 hover:text-white underline">
                  Browse all 9 guides &amp; bundle
                </Link>
              </div>
            </div>
            <div className="lg:w-2/5 flex justify-center">
              <div className="relative w-64 sm:w-72 aspect-[3/4] rounded-lg overflow-hidden shadow-2xl bg-white">
                <Image
                  src={featuredBook.cover}
                  alt={`Cover of ${featuredBook.title}`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
