import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/site';

const SUPPORT_EMAIL = 'contact@canadianoptimizer.com';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'How Canadian Optimizer handles information you share, including email signups and cookies, and what the site does not sell.',
  path: '/privacy/',
});

export default function PrivacyPolicy() {
  return (
    <div className="bg-white min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-3xl prose prose-lg text-gray-700">
        <h1 className="text-4xl font-bold text-charcoal mb-8">Privacy Policy</h1>
        <p className="mb-4">Last Updated: December 2026</p>
        
        <h2 className="text-2xl font-bold text-charcoal mt-8 mb-4">1. Information We Collect</h2>
        <p>
          We only collect information you voluntarily provide to us, such as your email address and optional first name when you subscribe to our newsletter or free checklists, or when you email us directly.
        </p>

        <h2 className="text-2xl font-bold text-charcoal mt-8 mb-4">2. Use of Information &amp; Newsletter</h2>
        <p>
          Any information we collect from you may be used to personalize your experience, improve our website, or send periodic emails containing Canadian tax, investing, and personal finance strategies. Email subscriptions are managed through Hostinger Reach, and every newsletter email includes a one-click unsubscribe link so you can opt out at any time.
        </p>

        <h2 className="text-2xl font-bold text-charcoal mt-8 mb-4">3. Third-Party Disclosure</h2>
        <p>
          We do not sell, trade, or otherwise transfer to outside parties your Personally Identifiable Information unless we provide users with advance notice. This does not include website hosting and email-delivery partners (such as Hostinger) who assist us in operating our website and newsletter.
        </p>

        <h2 className="text-2xl font-bold text-charcoal mt-8 mb-4">4. Cookies</h2>
        <p>
          We use cookies to compile aggregate data about site traffic and site interactions in order to offer better site experiences and tools in the future.
        </p>
        <p>
          This site uses Google Analytics to measure traffic. It also loads Google&apos;s &quot;Add to favorites&quot; publisher script (<code>news.google.com/swg/js/v1/publisher.js</code>) so readers can favourite Canadian Optimizer in Google Search.
        </p>
        
        <h2 className="text-2xl font-bold text-charcoal mt-8 mb-4">5. Contacting Us</h2>
        <p>
          If there are any questions regarding this privacy policy, email{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-canadian-red hover:underline">{SUPPORT_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
