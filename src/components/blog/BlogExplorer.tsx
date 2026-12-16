'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import ArticleCard from '@/components/ui/ArticleCard';

export type BlogSummary = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  author: string;
  date: string;
  dateLabel: string;
  image: string;
};

type CategoryOption = {
  slug: string;
  name: string;
  count: number;
};

const PAGE_SIZE = 18;

export default function BlogExplorer({
  posts,
  categories,
}: {
  posts: BlogSummary[];
  categories: CategoryOption[];
}) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      const cat = params.get('category');
      if (q) setQuery(q);
      if (cat && categories.some((c) => c.slug === cat)) {
        setSelectedCategory(cat);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, [categories]);

  const filtered = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    const terms = cleanQuery ? cleanQuery.split(/\s+/).filter(Boolean) : [];

    const matched = posts.filter((post) => {
      if (selectedCategory !== 'all' && post.categorySlug !== selectedCategory) return false;
      if (terms.length === 0) return true;
      const haystack = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });

    if (sortOrder === 'oldest') {
      return [...matched].reverse();
    }
    return matched;
  }, [posts, query, selectedCategory, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const pagePosts = filtered.slice(start, start + PAGE_SIZE);

  const pageNumbers = useMemo(() => {
    const pages: (number | 'ellipsis')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i += 1) pages.push(i);
      return pages;
    }
    pages.push(1);
    if (safePage > 3) pages.push('ellipsis');
    for (let i = Math.max(2, safePage - 1); i <= Math.min(totalPages - 1, safePage + 1); i += 1) {
      pages.push(i);
    }
    if (safePage < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);
    return pages;
  }, [safePage, totalPages]);

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-10 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-grow">
            <label htmlFor="blog-filter-search" className="sr-only">
              Search all guides
            </label>
            <input
              id="blog-filter-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Filter articles by topic (e.g., TFSA, RRSP, CPP, Ontario, ETF)..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-canadian-red/20 focus:border-canadian-red"
            />
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <label htmlFor="blog-sort-select" className="text-sm font-medium text-gray-600">
              Sort:
            </label>
            <select
              id="blog-sort-select"
              value={sortOrder}
              onChange={(event) => {
                setSortOrder(event.target.value as 'newest' | 'oldest');
                setPage(1);
              }}
              className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium text-charcoal focus:outline-none focus:border-canadian-red"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setPage(1);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-canadian-red text-white'
                : 'bg-light-slate text-gray-700 border border-gray-200 hover:border-canadian-red hover:text-canadian-red'
            }`}
          >
            All ({posts.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.slug);
                setPage(1);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === cat.slug
                  ? 'bg-canadian-red text-white'
                  : 'bg-light-slate text-gray-700 border border-gray-200 hover:border-canadian-red hover:text-canadian-red'
              }`}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 pt-1 border-t border-gray-100">
          <span>
            Showing {filtered.length === 0 ? 0 : start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)} of{' '}
            <strong className="text-charcoal">{filtered.length}</strong> guides
          </span>
          {(query || selectedCategory !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
                setPage(1);
              }}
              className="text-canadian-red font-semibold hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Blog Posts Grid */}
      {pagePosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {pagePosts.map((post) => (
            <ArticleCard
              key={post.slug}
              slug={post.slug}
              title={post.title}
              excerpt={post.excerpt}
              category={post.category}
              author={post.author}
              date={post.dateLabel}
              imageUrl={post.image}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center mb-12">
          <h2 className="text-xl font-bold text-charcoal mb-2">No articles matched that search</h2>
          <p className="text-gray-600 mb-6">
            Try a broader term like &ldquo;TFSA&rdquo;, &ldquo;RRSP&rdquo;, or &ldquo;CPP&rdquo;, or browse by category below.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
              setPage(1);
            }}
            className="bg-canadian-red text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-canadian-red-hover transition-colors"
          >
            Show all {posts.length} articles
          </button>
        </div>
      )}

      {/* Working Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 mb-14">
          <nav className="inline-flex rounded-md shadow-sm bg-white" aria-label="Pagination">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => goToPage(safePage - 1)}
              className="relative inline-flex items-center rounded-l-md px-4 py-2 text-sm font-semibold ring-1 ring-inset ring-gray-300 enabled:text-charcoal enabled:hover:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            {pageNumbers.map((item, index) =>
              item === 'ellipsis' ? (
                <span
                  key={`ellipsis-${index}`}
                  className="relative inline-flex items-center px-3 py-2 text-sm font-semibold text-gray-500 ring-1 ring-inset ring-gray-300"
                >
                  &hellip;
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  aria-current={item === safePage ? 'page' : undefined}
                  onClick={() => goToPage(item)}
                  className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ring-1 ring-inset ${
                    item === safePage
                      ? 'bg-canadian-red text-white ring-canadian-red z-10'
                      : 'text-gray-900 ring-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {item}
                </button>
              )
            )}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => goToPage(safePage + 1)}
              className="relative inline-flex items-center rounded-r-md px-4 py-2 text-sm font-semibold ring-1 ring-inset ring-gray-300 enabled:text-charcoal enabled:hover:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </nav>
        </div>
      )}

      {/* Crawlable Category Hubs Directory */}
      <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-xl font-bold text-charcoal mb-2">Browse by Category Hub</h2>
        <p className="text-sm text-gray-600 mb-5">
          Every category hub groups guides by sub-topic so you can follow a complete Canadian strategy path.
        </p>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}/`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-light-slate text-charcoal border border-gray-200 hover:border-canadian-red hover:text-canadian-red transition-colors"
            >
              <span>{cat.name}</span>
              <span className="text-xs text-gray-500">({cat.count})</span>
            </Link>
          ))}
          <Link
            href="/calculators/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-red-50 text-canadian-red border border-red-200 hover:bg-canadian-red hover:text-white transition-colors"
          >
            2027 Calculators &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
