import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import AffiliateDisclosure from '@/components/ui/AffiliateDisclosure';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import RelatedPosts from '@/components/blog/RelatedPosts';
import RelatedCalculatorsForPost from '@/components/blog/RelatedCalculatorsForPost';
import ClientBlogContent from './ClientBlogContent';
import LiteYouTube from '@/components/blog/LiteYouTube';
import IncomeTaxCalculator from '@/components/tools/IncomeTaxCalculator';
import RewardsCalculator from '@/components/tools/RewardsCalculator';
import RetirementCalculator from '@/components/tools/RetirementCalculator';
import RentVsBuyCalculator from '@/components/tools/RentVsBuyCalculator';
import MortgagePrepaymentCalculator from '@/components/tools/MortgagePrepaymentCalculator';
import EmergencyFundCalculator from '@/components/tools/EmergencyFundCalculator';
import EbookCTA from '@/components/ebooks/EbookCTA';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import { ebookForPost, type ProductSlug } from '@/data/ebooks';
import { posts } from '@/data/posts';
import { getPostVideo, videoObjectSchema, type PostVideo } from '@/lib/post-video';
import { renderOffers } from '@/lib/offers';
import {
  articleSchema,
  AUTHOR_NAME,
  breadcrumbSchema,
  buildPageMetadata,
  findSubcategory,
  extractFaq,
  faqSchema,
  formatMonthYear,
  blogHeroSrc,
  toMetaDescription,
  webApplicationSchema,
} from '@/lib/site';
import '../blog-content.css';

const CALCULATOR_MARKERS = [
  { marker: '<div id="income-tax-calculator"></div>', Component: IncomeTaxCalculator },
  { marker: '<div id="credit-card-rewards-calculator"></div>', Component: RewardsCalculator },
  { marker: '<div id="canadian-retirement-calculator"></div>', Component: RetirementCalculator },
  { marker: '<div id="rent-vs-buy-canada"></div>', Component: RentVsBuyCalculator },
  { marker: '<div id="mortgage-prepayment-calculator"></div>', Component: MortgagePrepaymentCalculator },
  { marker: '<div id="emergency-fund-calculator"></div>', Component: EmergencyFundCalculator },
] as const;

const VIDEO_MARKER = '<div id="post-video-embed"></div>';
/** Optional: put this marker in a post's HTML to show the compact ebook box at that spot. */
const EBOOK_MARKER = '<div id="ebook-cta"></div>';

/**
 * Places the video marker right after the hook (and the hero image that follows it).
 * Falls back to just before the first H2, then to the top of the content.
 */
function insertVideoMarker(content: string): string {
  const afterHook = content.match(
    /<div class="hook">[\s\S]*?<\/div>(\s*<img [^>]*class="post-featured-image"[^>]*\/>)?/
  );
  if (afterHook && afterHook.index !== undefined) {
    const end = afterHook.index + afterHook[0].length;
    return `${content.slice(0, end)}${VIDEO_MARKER}${content.slice(end)}`;
  }
  const firstH2 = content.indexOf('<h2');
  if (firstH2 >= 0) {
    return `${content.slice(0, firstH2)}${VIDEO_MARKER}${content.slice(firstH2)}`;
  }
  return `${VIDEO_MARKER}${content}`;
}

function PostVideoSection({ video }: { video: PostVideo }) {
  return (
    <section aria-labelledby="watch-the-video" className="post-video" style={{ marginBottom: 32 }}>
      <h2 id="watch-the-video" className="mb-4 text-2xl font-bold text-charcoal">
        Watch the video
      </h2>
      <LiteYouTube id={video.id} title={video.title} />
    </section>
  );
}

function BlogBody({
  content,
  video,
  ebook,
  postSlug,
}: {
  content: string;
  video?: PostVideo | null;
  ebook?: ProductSlug | null;
  postSlug?: string;
}) {
  const active = CALCULATOR_MARKERS.filter((tool) => content.includes(tool.marker));
  const hasVideo = Boolean(video && content.includes(VIDEO_MARKER));
  const hasEbook = content.includes(EBOOK_MARKER);
  if (active.length === 0 && !hasVideo && !hasEbook) {
    return (
      <div className="blog-content-exact">
        <div className="container mx-auto py-8">
          <ClientBlogContent>
            <div className="blog-content-exact" dangerouslySetInnerHTML={{ __html: content }} />
          </ClientBlogContent>
        </div>
      </div>
    );
  }

  const markers = [
    ...active.map((tool) => tool.marker),
    ...(hasVideo ? [VIDEO_MARKER] : []),
    ...(hasEbook ? [EBOOK_MARKER] : []),
  ];
  const pattern = new RegExp(`(${markers.map((marker) => marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`);
  const parts = content.split(pattern);

  return (
    <>
      {parts.map((part, index) => {
        if (part === EBOOK_MARKER) {
          if (!ebook) return null;
          return (
            <div key={`ebook-inline-${index}`} className="mx-auto w-full max-w-[800px] px-5">
              <EbookCTA slug={ebook} variant="inline" context={postSlug ?? 'post'} />
            </div>
          );
        }
        if (part === VIDEO_MARKER) {
          if (!video) return null;
          return (
            <div key="post-video" className="blog-content-exact">
              <div className="container mx-auto pt-2">
                <PostVideoSection video={video} />
              </div>
            </div>
          );
        }
        const tool = active.find((item) => item.marker === part);
        if (tool) {
          const Tool = tool.Component;
          return (
            <div key={tool.marker} className="mx-auto w-full max-w-[800px] px-4 sm:px-5">
              <Tool />
            </div>
          );
        }
        if (!part.trim()) return null;
        return (
          <div key={`copy-${index}`} className="blog-content-exact">
            <div className="container mx-auto py-8">
              <ClientBlogContent>
                <div className="blog-content-exact" dangerouslySetInnerHTML={{ __html: part }} />
              </ClientBlogContent>
            </div>
          </div>
        );
      })}
    </>
  );
}

export function generateStaticParams() {
  const seenSlugs = new Set<string>();
  return posts
    .filter((post) => {
      if (!post || seenSlugs.has(post.slug)) return false;
      seenSlugs.add(post.slug);
      return true;
    })
    .map((post) => ({
      slug: post.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) {
    return { title: 'Post not found' };
  }

  const description = toMetaDescription(post.excerpt);
  return {
    ...buildPageMetadata({
      title: post.title,
      description,
      path: `/blog/${post.slug}/`,
      image: post.image,
      imageAlt: post.title,
      article: {
        publishedTime: post.date,
        modifiedTime: post.updated || post.date,
      },
    }),
    authors: [{ name: AUTHOR_NAME, url: '/about/' }],
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = posts.find((item) => item !== undefined && item.slug === resolvedParams.slug);

  if (!post) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h1 className="text-2xl font-bold">Post not found</h1>
        <Link href="/blog/" className="text-canadian-red hover:underline mt-4 inline-block">
          Back to Blog
        </Link>
      </div>
    );
  }

  const words = post.content ? post.content.split(/\s+/).length : 0;
  const readTime = Math.ceil(words / 225);
  const publishedLabel = `Published ${formatMonthYear(post.date)}`;
  const showUpdated = Boolean(post.updated && post.updated !== post.date);

  const heroSrc = post.image ? blogHeroSrc(post.image) : '';
  const renderedContent = renderOffers(post.content, post.slug);
  let contentWithImage = renderedContent;
  if (heroSrc && renderedContent.includes('class="hook"')) {
    contentWithImage = renderedContent.replace(
      /(<div class="hook">[\s\S]*?<\/div>)/,
      `$1<img src="${heroSrc}" alt="${post.title.replace(/"/g, '&quot;')}" width="1024" height="1024" fetchpriority="high" class="post-featured-image" />`
    );
  }

  const video = getPostVideo(post);
  if (video) {
    contentWithImage = insertVideoMarker(contentWithImage);
  }

  const subcategory = findSubcategory(post.categorySlug, post.subcategory);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: post.category, path: `/category/${post.categorySlug}/` },
    ...(subcategory
      ? [
          {
            name: subcategory.name,
            path: `/category/${post.categorySlug}/${subcategory.slug}/`,
          },
        ]
      : []),
    { name: post.title, path: `/blog/${post.slug}/` },
  ];
  const breadcrumbItems = [
    { label: post.category, href: `/category/${post.categorySlug}/` },
    ...(subcategory
      ? [
          {
            label: subcategory.name,
            href: `/category/${post.categorySlug}/${subcategory.slug}/`,
          },
        ]
      : []),
    { label: post.title },
  ];

  const ebook = ebookForPost(post.categorySlug, post.subcategory);

  const faq = extractFaq(post.content);
  const videoSchema = video ? videoObjectSchema(post, video) : null;
  const hasCalculator = CALCULATOR_MARKERS.some((tool) => post.content.includes(tool.marker));
  const schemas = [
    articleSchema(post),
    breadcrumbSchema(crumbs),
    ...(hasCalculator
      ? [
          webApplicationSchema({
            name: post.title,
            description: toMetaDescription(post.excerpt),
            path: `/blog/${post.slug}/`,
            dateModified: post.updated || post.date,
          }),
        ]
      : []),
    ...(faq ? [faqSchema(faq)] : []),
    ...(videoSchema ? [videoSchema] : []),
  ];

  const isExactLayout = [
    'taxes',
    'retirement',
    'credit-cards',
    'investing',
    'real-estate',
    'insurance',
    'government-benefits',
    'budgeting-saving',
    'earning-more',
  ].includes(post.categorySlug);

  if (isExactLayout) {
    return (
      <>
        <SchemaMarkup data={schemas} />
        <div className="bg-light-slate border-b border-gray-100">
          <div className="container mx-auto px-4 pt-6 max-w-6xl">
            <Breadcrumbs items={breadcrumbItems} />
          </div>
        </div>
        <article
          className="pb-4"
          data-post-slug={post.slug}
          data-post-category={post.categorySlug}
        >
          <header className="exact-header" data-testid="blog-header">
            <div className="container mx-auto">
              <h1 id="blog-post-title" className="text-white">
                {post.title}
              </h1>
              <div className="meta">
                <span>
                  By{' '}
                  <Link href="/about/">{post.author}</Link>
                </span>
                <span>{publishedLabel}</span>
                {showUpdated ? <span>Updated {formatMonthYear(post.updated)}</span> : null}
                <span>{readTime} min read</span>
              </div>
            </div>
          </header>

          <BlogBody content={contentWithImage} video={video} ebook={ebook} postSlug={post.slug} />

          <RelatedCalculatorsForPost
            slug={post.slug}
            title={post.title}
            categorySlug={post.categorySlug}
            subcategory={post.subcategory}
          />

          {ebook ? <EbookCTA slug={ebook} variant="end" context={post.slug} /> : null}

          <div className="mx-auto w-full max-w-[800px] px-5 pt-2 pb-6">
            <NewsletterSignup variant="compact" />
          </div>

          <div className="mx-auto w-full max-w-[800px] px-5 pb-8">
            <AffiliateDisclosure />
          </div>
        </article>
        <RelatedPosts slug={post.slug} categorySlug={post.categorySlug} subcategory={post.subcategory} />
      </>
    );
  }

  return (
    <>
      <SchemaMarkup data={schemas} />
      <article className="pb-8">
        <section className="bg-light-slate py-16 mb-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <Breadcrumbs
              items={[{ label: 'Blog', href: '/blog/' }, ...breadcrumbItems]}
            />
            <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-canadian-red text-white flex items-center justify-center font-bold text-sm" aria-hidden="true">
                  {post.author.charAt(0)}
                </div>
                <Link href="/about/" className="font-semibold text-charcoal hover:text-canadian-red">
                  {post.author}
                </Link>
              </div>
              <span>{publishedLabel}</span>
              {showUpdated ? <span>Updated {formatMonthYear(post.updated)}</span> : null}
              <span className="bg-red-50 text-canadian-red px-3 py-1 rounded-full font-bold uppercase tracking-wider text-[10px]">
                {post.category}
              </span>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 max-w-4xl">
          <div className="relative aspect-video rounded-2xl overflow-hidden mb-10 shadow-xl">
            <Image src={heroSrc} alt={post.title} fill className="object-cover" />
          </div>
          {video ? (
            <div className="mb-10">
              <PostVideoSection video={video} />
            </div>
          ) : null}
          <div
            className="prose prose-lg prose-red max-w-none prose-headings:text-charcoal prose-blockquote:border-canadian-red prose-blockquote:bg-red-50 prose-blockquote:p-6 prose-blockquote:rounded-r-lg prose-img:rounded-2xl blog-content"
            dangerouslySetInnerHTML={{ __html: renderedContent }}
          />
          {ebook ? <EbookCTA slug={ebook} variant="end" context={post.slug} /> : null}
          <div className="mt-10">
            <NewsletterSignup variant="compact" />
          </div>
          <div className="mt-10">
            <AffiliateDisclosure />
          </div>
        </div>
      </article>
      <RelatedPosts slug={post.slug} categorySlug={post.categorySlug} subcategory={post.subcategory} />
    </>
  );
}
