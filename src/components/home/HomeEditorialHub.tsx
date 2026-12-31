'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { blogHeroSrc } from '@/lib/site';
import { trackHomeTabSwitch } from '@/lib/analytics';

export type HomeEditorialItem = {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  excerpt: string;
  href: string;
  image?: string;
};

export type HomeEditorialTab = {
  id: string;
  label: string;
  items: HomeEditorialItem[];
};

type HomeEditorialHubProps = {
  tabs: HomeEditorialTab[];
  totalPosts: number;
};

export default function HomeEditorialHub({
  tabs,
  totalPosts,
}: HomeEditorialHubProps) {
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0]?.id ?? 'start-here');
  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  if (!activeTab || activeTab.items.length === 0) return null;

  const [lead, ...rest] = activeTab.items;

  const handleSelectTab = (tabId: string) => {
    setActiveTabId(tabId);
    trackHomeTabSwitch({
      tab_group: 'editorial_hub',
      tab_name: tabId,
    });
  };

  return (
    <section className="py-14 bg-light-slate border-b border-gray-200">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-canadian-red">
              {totalPosts} Canadian Guides
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mt-1">
              Actionable Strategies by Topic
            </h2>
          </div>
          <Link
            href="/blog/"
            data-ga-section="editorial_hub_all"
            className="text-sm font-semibold text-canadian-red hover:text-canadian-red-hover inline-flex items-center gap-1 group"
          >
            Browse all {totalPosts} articles
            <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
          </Link>
        </div>

        <div
          className="flex gap-2 overflow-x-auto pb-3 mb-6"
          role="tablist"
          aria-label="Guide topics"
        >
          {tabs.map((tab) => {
            const active = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTab(tab.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm transition-colors ${
                  active
                    ? 'font-bold bg-charcoal text-white shadow-sm'
                    : 'font-semibold bg-white border border-gray-200 text-gray-700 hover:border-canadian-red hover:text-canadian-red'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-5"
          data-ga-section={`editorial_${activeTab.id}`}
        >
          {/* Featured Pillar Card */}
          <div className="lg:col-span-6">
            <Link
              href={lead.href}
              className="group h-full bg-white rounded-2xl border border-gray-200 hover:border-canadian-red/50 hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                {lead.image ? (
                  <div className="relative h-48 sm:h-52 w-full bg-gray-100 overflow-hidden">
                    <Image
                      src={blogHeroSrc(lead.image)}
                      alt={lead.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                ) : null}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-canadian-red bg-red-50 px-2.5 py-1 rounded-full">
                      {lead.category}
                    </span>
                    <span className="text-xs text-gray-500">{lead.dateLabel}</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-charcoal group-hover:text-canadian-red transition-colors leading-snug mb-3">
                    {lead.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {lead.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 py-3.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-canadian-red">
                <span>Read complete guide</span>
                <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
              </div>
            </Link>
          </div>

          {/* 4 Compact Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rest.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group bg-white rounded-xl border border-gray-200 hover:border-canadian-red/50 hover:shadow-sm p-4 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-canadian-red">{item.category}</span>
                    <span className="text-xs text-gray-400 shrink-0">{item.dateLabel}</span>
                  </div>
                  <h4 className="text-sm font-bold text-charcoal group-hover:text-canadian-red transition-colors leading-snug mb-1.5 line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>
                <span className="mt-3 text-xs font-semibold text-gray-700 group-hover:text-canadian-red">
                  Read &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
