import type { MetadataRoute } from 'next';
import { posts } from '@/data/posts';
import { CATEGORIES, SITE_URL } from '@/lib/site';
import { ALL_PRODUCTS } from '@/data/ebooks';
import { ALL_DYNAMIC_CALCULATOR_PAGES } from '@/data/calculators';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    '/',
    '/blog/',
    '/calculators/',
    '/about/',
    '/how-we-use-ai/',
    '/ebooks/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/disclaimer/',
    '/disclosure/',
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: path === '/' || path === '/blog/' || path === '/calculators/' ? '2026-12-15' : '2026-09-26',
  }));

  const referenceEntries: MetadataRoute.Sitemap = [
    '/calculators/hourly-to-salary-calculator/',
    '/calculators/cpp-ei-oas-clawback-calculator/',
    '/calculators/rrsp-tax-refund-calculator/',
    '/calculators/tfsa-contribution-room-calculator/',
    '/2027-tax-checklist/',
    '/2027-contribution-limits/',
    '/2027-combined-marginal-tax-rates/',
    '/tfsa-rrsp-fhsa-calculator/',
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: '2026-12-21',
  }));

  const inflationCalculatorEntry: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/calculators/inflation-calculator/`,
      lastModified: '2026-12-22',
    },
  ];

  const calculatorEntries: MetadataRoute.Sitemap = ALL_DYNAMIC_CALCULATOR_PAGES.map((page) => ({
    url: `${SITE_URL}${page.href}`,
    lastModified: '2026-12-22',
  }));

  // Sales pages only; thank-you pages are noindex and stay out of the sitemap.
  const ebookEntries: MetadataRoute.Sitemap = ALL_PRODUCTS.map((product) => ({
    url: `${SITE_URL}/ebooks/${product.slug}/`,
    lastModified: '2026-11-12',
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${SITE_URL}/category/${category.slug}/`,
    lastModified: '2026-09-26',
  }));

  const subcategoryEntries: MetadataRoute.Sitemap = CATEGORIES.flatMap((category) =>
    (category.subcategories ?? []).flatMap((sub) => {
      const hubPosts = posts.filter((post) => post.categorySlug === category.slug && post.subcategory === sub.slug);
      // Hubs with fewer than 3 posts are noindex until they fill in (see the hub page).
      if (hubPosts.length < 3) return [];
      const newest = hubPosts
        .map((post) => post.updated || post.date)
        .sort()
        .pop();
      return [
        {
          url: `${SITE_URL}/category/${category.slug}/${sub.slug}/`,
          lastModified: newest ?? '2026-11-12',
        },
      ];
    })
  );

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: post.updated || post.date,
  }));

  return [
    ...staticEntries,
    ...referenceEntries,
    ...inflationCalculatorEntry,
    ...calculatorEntries,
    ...ebookEntries,
    ...categoryEntries,
    ...subcategoryEntries,
    ...postEntries,
  ];
}
