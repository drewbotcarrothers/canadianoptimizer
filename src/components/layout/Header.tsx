'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { SearchIndexItem } from '@/app/search-index.json/route';
import { trackSiteSearchSelect } from '@/lib/analytics';

const NAV_LINKS = [
  { name: 'Calculators', href: '/calculators/' },
  { name: 'Topics', href: '#', isDropdown: true },
  { name: 'Ebooks', href: '/ebooks/' },
  { name: 'Blog', href: '/blog/' },
  { name: 'About', href: '/about/' },
];

const TOPICS_LINKS = [
  { name: 'Investing', href: '/category/investing/' },
  { name: 'Taxes', href: '/category/taxes/' },
  { name: 'Real Estate', href: '/category/real-estate/' },
  { name: 'Credit Cards', href: '/category/credit-cards/' },
  { name: 'Retirement', href: '/category/retirement/' },
  { name: 'Budgeting & Saving', href: '/category/budgeting-saving/' },
  { name: 'Earning More', href: '/category/earning-more/' },
  { name: 'Insurance', href: '/category/insurance/' },
  { name: 'Government Benefits', href: '/category/government-benefits/' },
];

let cachedSearchIndex: SearchIndexItem[] | null = null;
let searchIndexPromise: Promise<SearchIndexItem[]> | null = null;

function loadSearchIndex(): Promise<SearchIndexItem[]> {
  if (cachedSearchIndex) return Promise.resolve(cachedSearchIndex);
  if (!searchIndexPromise) {
    searchIndexPromise = fetch('/search-index.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: SearchIndexItem[]) => {
        if (Array.isArray(data) && data.length > 0) {
          cachedSearchIndex = data;
          return data;
        }
        searchIndexPromise = null;
        return [];
      })
      .catch(() => {
        searchIndexPromise = null;
        return [];
      });
  }
  return searchIndexPromise;
}

function scoreItem(item: SearchIndexItem, terms: string[]): number {
  const title = item.title.toLowerCase();
  const category = item.category.toLowerCase();
  const excerpt = item.excerpt.toLowerCase();
  let score = 0;

  for (const term of terms) {
    if (title.includes(term)) score += 10;
    else if (category.includes(term)) score += 5;
    else if (excerpt.includes(term)) score += 2;
    else return 0;
  }

  if (item.type === 'Calculator') score += 4;
  if (item.type === 'Reference') score += 2;
  return score;
}

export default function Header() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchItems, setSearchItems] = useState<SearchIndexItem[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const ensureIndexLoaded = () => {
    if (searchItems.length > 0) return;
    loadSearchIndex().then((items) => setSearchItems(items));
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const results = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();
    if (clean.length < 2 || searchItems.length === 0) return [];
    const terms = clean.split(/\s+/).filter(Boolean);
    return searchItems
      .map((item) => ({ item, score: scoreItem(item, terms) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 7)
      .map((entry) => entry.item);
  }, [searchQuery, searchItems]);

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const clean = searchQuery.trim();
    if (!clean) return;
    if (activeIndex >= 0 && results[activeIndex]) {
      const selected = results[activeIndex];
      trackSiteSearchSelect({
        search_term: clean,
        result_type: selected.type,
        result_url: selected.url,
      });
      setIsSearchOpen(false);
      setIsMenuOpen(false);
      router.push(selected.url);
      return;
    }
    const fallbackUrl = `/blog/?q=${encodeURIComponent(clean)}`;
    trackSiteSearchSelect({
      search_term: clean,
      result_type: 'blog_query',
      result_url: fallbackUrl,
    });
    setIsSearchOpen(false);
    setIsMenuOpen(false);
    router.push(fallbackUrl);
  };

  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isSearchOpen || results.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
    } else if (event.key === 'Escape') {
      setIsSearchOpen(false);
      setActiveIndex(-1);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <Image
            src="/assets/logo.png"
            alt="Canadian Optimizer Logo"
            width={40}
            height={40}
            className="h-9 w-9 object-contain"
            priority
          />
          <span className="text-lg font-extrabold tracking-tight text-charcoal group-hover:text-canadian-red transition-colors">
            Canadian <span className="text-canadian-red">Optimizer</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <div key={link.name} className="relative group/item">
              {link.isDropdown ? (
                <>
                  <button
                    type="button"
                    aria-expanded={isCategoriesOpen}
                    className="font-semibold text-gray-700 hover:text-canadian-red transition-colors text-sm flex items-center gap-1 py-4"
                    onClick={() => setIsCategoriesOpen((open) => !open)}
                    onMouseEnter={() => setIsCategoriesOpen(true)}
                    onMouseLeave={() => setIsCategoriesOpen(false)}
                  >
                    {link.name}
                    <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                  {isCategoriesOpen && (
                    <div
                      className="absolute top-full left-0 w-64 bg-white shadow-2xl border border-gray-100 rounded-b-xl py-3 z-50"
                      onMouseEnter={() => setIsCategoriesOpen(true)}
                      onMouseLeave={() => setIsCategoriesOpen(false)}
                    >
                      {TOPICS_LINKS.map((sLink) => (
                        <Link
                          key={sLink.name}
                          href={sLink.href}
                          className="block px-5 py-2.5 text-sm text-gray-700 hover:bg-light-slate hover:text-canadian-red transition-colors font-medium border-l-2 border-transparent hover:border-canadian-red"
                          onClick={() => setIsCategoriesOpen(false)}
                        >
                          {sLink.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={link.href}
                  className="font-semibold text-gray-700 hover:text-canadian-red transition-colors text-sm py-4 block"
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop Search */}
        <div ref={searchBoxRef} className="hidden lg:flex items-center flex-grow justify-end max-w-xs relative">
          <form onSubmit={handleSearchSubmit} role="search" className="relative group w-full max-w-[260px]">
            <label htmlFor="desktop-site-search" className="sr-only">
              Search guides and calculators
            </label>
            <input
              id="desktop-site-search"
              type="search"
              placeholder="Search tax, TFSA, calculators..."
              autoComplete="off"
              className="w-full bg-gray-50 border border-gray-200 rounded-full py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-canadian-red/20 focus:border-canadian-red transition-all"
              value={searchQuery}
              onFocus={() => {
                ensureIndexLoaded();
                setIsSearchOpen(true);
              }}
              onChange={(e) => {
                ensureIndexLoaded();
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
                setActiveIndex(-1);
              }}
              onKeyDown={handleSearchKeyDown}
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-canadian-red transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </button>
          </form>

          {isSearchOpen && searchQuery.trim().length >= 2 && (
            <div
              role="listbox"
              aria-label="Search results"
              className="absolute top-full right-0 mt-2 w-[380px] max-w-[90vw] bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50"
            >
              {results.length > 0 ? (
                <>
                  <ul className="divide-y divide-gray-100 max-h-[380px] overflow-y-auto">
                    {results.map((item, idx) => (
                      <li key={item.url}>
                        <Link
                          href={item.url}
                          onClick={() => {
                            trackSiteSearchSelect({
                              search_term: searchQuery.trim(),
                              result_type: item.type,
                              result_url: item.url,
                            });
                            setIsSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className={`block px-4 py-3 transition-colors ${
                            idx === activeIndex ? 'bg-red-50' : 'hover:bg-light-slate'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-0.5">
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                item.type === 'Calculator'
                                  ? 'bg-red-50 text-canadian-red'
                                  : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {item.type}
                            </span>
                            <span className="text-xs text-gray-500">{item.category}</span>
                          </div>
                          <p className="text-sm font-semibold text-charcoal line-clamp-1">{item.title}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="bg-light-slate px-4 py-2.5 border-t border-gray-100">
                    <Link
                      href={`/blog/?q=${encodeURIComponent(searchQuery.trim())}`}
                      onClick={() => {
                        trackSiteSearchSelect({
                          search_term: searchQuery.trim(),
                          result_type: 'blog_query',
                          result_url: `/blog/?q=${encodeURIComponent(searchQuery.trim())}`,
                        });
                        setIsSearchOpen(false);
                      }}
                      className="text-xs font-semibold text-canadian-red hover:underline"
                    >
                      View all results for &ldquo;{searchQuery.trim()}&rdquo; &rarr;
                    </Link>
                  </div>
                </>
              ) : (
                <div className="px-4 py-4 text-sm text-gray-500">
                  No direct matches yet. Press Enter to filter all guides for &ldquo;{searchQuery.trim()}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          className="lg:hidden text-charcoal hover:text-canadian-red p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ease-in-out absolute w-full shadow-2xl ${
          isMenuOpen ? 'max-h-[95vh] opacity-100 py-8 text-center overflow-y-auto' : 'max-h-0 opacity-0 py-0 pointer-events-none'
        }`}
      >
        <div className="px-6 space-y-6">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} role="search" className="relative group max-w-sm mx-auto">
            <label htmlFor="mobile-site-search" className="sr-only">
              Search guides and calculators
            </label>
            <input
              id="mobile-site-search"
              type="search"
              placeholder="Search tax, TFSA, calculators..."
              autoComplete="off"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-base focus:outline-none focus:ring-2 focus:ring-canadian-red/20 focus:border-canadian-red transition-all"
              value={searchQuery}
              onFocus={() => ensureIndexLoaded()}
              onChange={(e) => {
                ensureIndexLoaded();
                setSearchQuery(e.target.value);
              }}
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-canadian-red transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </button>
          </form>

          {searchQuery.trim().length >= 2 && results.length > 0 && (
            <ul className="max-w-sm mx-auto text-left bg-gray-50 rounded-xl border border-gray-200 divide-y divide-gray-200">
              {results.slice(0, 5).map((item) => (
                <li key={item.url}>
                  <Link
                    href={item.url}
                    onClick={() => {
                      trackSiteSearchSelect({
                        search_term: searchQuery.trim(),
                        result_type: item.type,
                        result_url: item.url,
                      });
                      setIsMenuOpen(false);
                      setSearchQuery('');
                    }}
                    className="block px-4 py-2.5 text-sm font-semibold text-charcoal hover:text-canadian-red"
                  >
                    <span className="text-[10px] uppercase tracking-wider text-canadian-red mr-2">
                      {item.type}
                    </span>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-col gap-4">
            {NAV_LINKS.filter((l) => !l.isDropdown).map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-2xl font-black text-charcoal hover:text-canadian-red transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-6 border-t border-gray-100">
            <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-4 block">
              Explore Topics
            </span>
            <div className="grid grid-cols-2 gap-3">
              {TOPICS_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-bold text-charcoal/80 hover:text-canadian-red transition-colors p-3 bg-gray-50 rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
