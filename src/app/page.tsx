import type { Metadata } from 'next';
import Link from 'next/link';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import HomeInteractiveExperience from '@/components/home/HomeInteractiveExperience';
import HomeEditorialHub, {
  type HomeEditorialItem,
  type HomeEditorialTab,
} from '@/components/home/HomeEditorialHub';
import HomeEbookSpotlight, {
  type HomeEbookSpotlightItem,
} from '@/components/home/HomeEbookSpotlight';
import { posts } from '@/data/posts';
import { BUNDLES, EBOOKS, formatPrice } from '@/data/ebooks';
import { buildPageMetadata, homeSchema } from '@/lib/site';

type PostItem = (typeof posts)[number];

export const metadata: Metadata = buildPageMetadata({
  title: 'Canadian Optimizer | Tax, Investing, and Retirement Strategies for Canadians',
  description:
    'Practical tax, investing, retirement, and credit-card strategies plus free 2027 Canadian tax and TFSA/RRSP/FHSA calculators.',
  path: '/',
  absoluteTitle: true,
});

function formatShortDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return iso;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-CA', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function toEditorialItem(post: PostItem): HomeEditorialItem {
  return {
    id: post.slug,
    title: post.title,
    category: post.category,
    dateLabel: formatShortDate(post.date),
    excerpt: post.excerpt,
    href: `/blog/${post.slug}/`,
    image: post.image,
  };
}

function buildEditorialTabs(): HomeEditorialTab[] {
  const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const bySlug = new Map(posts.map((p) => [p.slug, p]));

  const curatedSlugs = [
    'rrsp-contribution-receipt-explained-canada',
    'canadian-dividend-stocks-vs-etfs-tax-and-income',
    'two-player-credit-card-strategy-canada',
  ];
  const curatedPosts = curatedSlugs
    .map((slug) => bySlug.get(slug))
    .filter((p): p is PostItem => Boolean(p))
    .map(toEditorialItem);

  const startHereItems: HomeEditorialItem[] = [
    {
      id: '2027-combined-marginal-tax-rates',
      title: '2027 Combined Marginal Tax Rates by Province & Territory',
      category: 'Taxes · Pillar',
      dateLabel: 'Updated for 2027',
      excerpt:
        'Official CRA T4127 2027 federal and provincial brackets for all 13 jurisdictions, including Ontario surtax tiers and the 16.5% Quebec abatement.',
      href: '/2027-combined-marginal-tax-rates/',
      image: '/images/blog/canada-income-tax-calculator.png',
    },
    {
      id: '2027-contribution-limits',
      title: '2027 TFSA, RRSP, FHSA & RESP Contribution Limits',
      category: 'Investing',
      dateLabel: '2027 Limits',
      excerpt:
        'Confirmed $7,500 TFSA room ($116,500 cumulative since 2009), $35,390 RRSP cap, $8,000 FHSA room, and RESP grant rules.',
      href: '/2027-contribution-limits/',
    },
    ...curatedPosts,
  ];

  const topicTabs: Array<{ id: string; label: string; category: string }> = [
    { id: 'taxes', label: 'Taxes', category: 'Taxes' },
    { id: 'investing', label: 'Investing', category: 'Investing' },
    { id: 'retirement', label: 'Retirement', category: 'Retirement' },
    { id: 'real-estate', label: 'Real Estate', category: 'Real Estate' },
    { id: 'credit-cards', label: 'Credit Cards', category: 'Credit Cards' },
  ];

  const builtTopicTabs: HomeEditorialTab[] = topicTabs
    .map((tab) => ({
      id: tab.id,
      label: tab.label,
      items: sortedPosts
        .filter((p) => p.category === tab.category)
        .slice(0, 5)
        .map(toEditorialItem),
    }))
    .filter((tab) => tab.items.length > 0);

  return [
    {
      id: 'start-here',
      label: '★ Start Here',
      items: startHereItems.slice(0, 5),
    },
    ...builtTopicTabs,
    {
      id: 'latest',
      label: 'Latest',
      items: sortedPosts.slice(0, 5).map(toEditorialItem),
    },
  ];
}

function buildSpotlightEbooks(): HomeEbookSpotlightItem[] {
  const featuredBookSlugs = ['tax-guide', 'retirement-guide', 'investing-guide'] as const;
  const bookItems: HomeEbookSpotlightItem[] = featuredBookSlugs
    .map((slug) => EBOOKS.find((b) => b.slug === slug))
    .filter((b): b is (typeof EBOOKS)[number] => Boolean(b))
    .map((book) => ({
      slug: book.slug,
      tabLabel: `${book.shortTitle} (${formatPrice(book.slug).replace(' CAD', '')})`,
      badge: `Featured Ebook · ${book.edition}`,
      title: book.title,
      priceLabel: formatPrice(book.slug),
      metaLine: `${book.pages} pages · ${book.chapterCount} chapters · ${book.formats}`,
      pitch: book.pitch,
      highlights: book.highlights.slice(0, 3),
      cover: book.cover,
      href: `/ebooks/${book.slug}/`,
    }));

  const bundle = BUNDLES[0];
  if (bundle) {
    bookItems.push({
      slug: bundle.slug,
      tabLabel: `${bundle.shortTitle} (${formatPrice(bundle.slug).replace(' CAD', '')})`,
      badge: '3-Book Value Bundle · Save $28',
      title: bundle.title,
      priceLabel: formatPrice(bundle.slug),
      metaLine: '3 complete Earn More guides · Instant download · 30-day guarantee',
      pitch: bundle.pitch,
      highlights: bundle.whoFor.slice(0, 3),
      cover: bundle.cover,
      href: `/ebooks/${bundle.slug}/`,
    });
  }

  return bookItems;
}

export default function Home() {
  const editorialTabs = buildEditorialTabs();
  const spotlightEbooks = buildSpotlightEbooks();

  return (
    <>
      <SchemaMarkup data={[homeSchema()]} />

      {/* Sections 1–3: Split Hero + 2027 Mini Tax Widget, 2027 CRA Numbers Bar, 5-Tab Goal Router */}
      <HomeInteractiveExperience totalPosts={posts.length} />

      {/* Section 4: Tabbed Editorial Hub (Start Here Evergreen + Topic Tabs + Latest) */}
      <HomeEditorialHub tabs={editorialTabs} totalPosts={posts.length} />

      {/* Section 5: Mid-Page Retention Block (2027 CRA Key Dates + Compact Newsletter Checklist) */}
      <section className="py-14 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 max-w-6xl space-y-6">
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
            data-ga-section="deadlines_strip"
          >
            <Link
              href="/calculators/tfsa-contribution-room-calculator/"
              className="group flex items-center gap-3.5 p-4 rounded-xl bg-red-50/60 border border-red-100 hover:border-canadian-red transition-colors"
            >
              <div className="shrink-0 w-12 h-12 rounded-lg bg-white border border-red-200 flex flex-col items-center justify-center">
                <span className="text-[11px] font-extrabold text-canadian-red leading-none">JAN</span>
                <span className="text-base font-black text-charcoal leading-tight">1</span>
              </div>
              <div>
                <div className="text-sm font-bold text-charcoal group-hover:text-canadian-red transition-colors">
                  TFSA Room Resets
                </div>
                <div className="text-xs text-gray-600">+$7,500 new 2027 room + 2026 withdrawals</div>
              </div>
            </Link>

            <Link
              href="/calculators/rrsp-tax-refund-calculator/"
              className="group flex items-center gap-3.5 p-4 rounded-xl bg-amber-50/70 border border-amber-200/70 hover:border-amber-400 transition-colors"
            >
              <div className="shrink-0 w-12 h-12 rounded-lg bg-white border border-amber-200 flex flex-col items-center justify-center">
                <span className="text-[11px] font-extrabold text-amber-700 leading-none">MAR</span>
                <span className="text-base font-black text-charcoal leading-tight">1</span>
              </div>
              <div>
                <div className="text-sm font-bold text-charcoal group-hover:text-canadian-red transition-colors">
                  RRSP Contribution Deadline
                </div>
                <div className="text-xs text-gray-600">Last day to deduct on your 2026 T1 return</div>
              </div>
            </Link>

            <Link
              href="/2027-tax-checklist/"
              className="group flex items-center gap-3.5 p-4 rounded-xl bg-light-slate border border-gray-200 hover:border-canadian-red transition-colors"
            >
              <div className="shrink-0 w-12 h-12 rounded-lg bg-white border border-gray-200 flex flex-col items-center justify-center">
                <span className="text-[11px] font-extrabold text-gray-600 leading-none">APR</span>
                <span className="text-base font-black text-charcoal leading-tight">30</span>
              </div>
              <div>
                <div className="text-sm font-bold text-charcoal group-hover:text-canadian-red transition-colors">
                  T1 Filing &amp; Balance Due
                </div>
                <div className="text-xs text-gray-600">File and pay balance owing to avoid CRA interest</div>
              </div>
            </Link>
          </div>

          <NewsletterSignup variant="compact" />
        </div>
      </section>

      {/* Section 6: Ebook Spotlight Switcher + Editorial Sources Trust Strip */}
      <HomeEbookSpotlight items={spotlightEbooks} />
    </>
  );
}
