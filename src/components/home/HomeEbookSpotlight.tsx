'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { trackHomeTabSwitch } from '@/lib/analytics';

export type HomeEbookSpotlightItem = {
  slug: string;
  tabLabel: string;
  badge: string;
  title: string;
  priceLabel: string;
  metaLine: string;
  pitch: string;
  highlights: string[];
  cover: string;
  href: string;
};

type HomeEbookSpotlightProps = {
  items: HomeEbookSpotlightItem[];
};

export default function HomeEbookSpotlight({ items }: HomeEbookSpotlightProps) {
  const [activeSlug, setActiveSlug] = useState<string>(items[0]?.slug ?? 'tax-guide');
  const activeBook = items.find((item) => item.slug === activeSlug) ?? items[0];

  if (!activeBook) return null;

  const handleSelectBook = (slug: string) => {
    setActiveSlug(slug);
    trackHomeTabSwitch({
      tab_group: 'ebook_spotlight',
      tab_name: slug,
    });
  };

  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div
          className="bg-charcoal rounded-2xl overflow-hidden p-6 sm:p-10 text-white"
          data-ga-section="ebook_spotlight"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-7 border-b border-gray-700">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-red-400">
                Deep-Dive Canadian Playbooks
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                Go Further With Our Complete Guides
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Featured ebooks">
              {items.map((item) => {
                const active = item.slug === activeBook.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectBook(item.slug)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs transition-colors ${
                      active
                        ? 'font-bold bg-canadian-red text-white shadow-sm'
                        : 'font-semibold bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
            <div className="lg:w-3/5 space-y-4">
              <span className="text-red-400 font-bold tracking-wider uppercase text-xs block">
                {activeBook.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
                {activeBook.title}
              </h3>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                {activeBook.pitch}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                {activeBook.metaLine}
              </p>
              <ul className="space-y-2.5 pt-1 pb-2 text-sm sm:text-base text-gray-200">
                {activeBook.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="text-canadian-red font-bold shrink-0">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  variant="primary"
                  href={activeBook.href}
                  className="px-7 py-3 font-semibold"
                >
                  Get It Now for {activeBook.priceLabel}
                </Button>
                <Link
                  href="/ebooks/"
                  className="text-sm font-semibold text-gray-300 hover:text-white underline"
                >
                  Browse all 9 guides &amp; bundle &rarr;
                </Link>
              </div>
            </div>

            <div className="lg:w-2/5 flex justify-center">
              <Link
                href={activeBook.href}
                className="relative w-56 sm:w-64 aspect-[3/4] rounded-xl overflow-hidden shadow-2xl bg-white block hover:scale-[1.02] transition-transform"
              >
                <Image
                  src={activeBook.cover}
                  alt={`Cover of ${activeBook.title}`}
                  fill
                  sizes="(max-width: 1024px) 256px, 288px"
                  className="object-cover"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Editorial Sources & Trust Strip */}
        <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-gray-500">
          <span>
            <strong className="text-charcoal">Official Sources:</strong> CRA T4127 (124th Ed., Jan 2027), Revenu Québec, ESDC, and Statistics Canada CPI.
          </span>
          <span>30-day refund guarantee on all ebooks &middot; Built for Canadians</span>
        </div>
      </div>
    </section>
  );
}
