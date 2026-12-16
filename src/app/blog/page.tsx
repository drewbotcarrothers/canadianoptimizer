import type { Metadata } from 'next';
import Link from 'next/link';
import BlogExplorer, { type BlogSummary } from '@/components/blog/BlogExplorer';
import { posts } from '@/data/posts';
import { buildPageMetadata, CATEGORIES } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Financial Strategies and Guides',
  description:
    'Canadian tax, retirement, investing, credit-card, and real-estate guides, written so you can apply the idea to your own accounts.',
  path: '/blog/',
});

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

export default function Blog() {
  const sortedPosts: BlogSummary[] = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      categorySlug: post.categorySlug,
      author: post.author,
      date: post.date,
      dateLabel: formatDisplayDate(post.date),
      image: post.image,
    }));

  const categories = CATEGORIES.map((cat) => ({
    slug: cat.slug,
    name: cat.name,
    count: sortedPosts.filter((post) => post.categorySlug === cat.slug).length,
  })).filter((cat) => cat.count > 0);

  return (
    <div className="bg-light-slate min-h-screen py-14">
      <div className="container mx-auto px-4 max-w-6xl">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-3">
              Optimization Strategies
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              {sortedPosts.length} practical Canadian guides on taxes, registered accounts, investing, retirement, and credit cards.
            </p>
          </div>
          <Link
            href="/calculators/"
            className="inline-flex items-center justify-center rounded-lg bg-canadian-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-canadian-red-hover transition-colors flex-shrink-0"
          >
            Try 2027 Calculators &rarr;
          </Link>
        </header>

        <BlogExplorer posts={sortedPosts} categories={categories} />
      </div>
    </div>
  );
}
