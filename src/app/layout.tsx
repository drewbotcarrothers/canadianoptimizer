import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FavoriteButton from '@/components/layout/FavoriteButton';
import AnalyticsTracker from '@/components/analytics/AnalyticsTracker';
import Script from 'next/script';
import { SITE_URL } from '@/lib/site';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Canadian Optimizer | Tax, Investing, and Retirement Strategies for Canadians',
    template: '%s | Canadian Optimizer',
  },
  description:
    'Practical tax, investing, retirement, and credit-card strategies for Canadians who want to keep more of what they earn and put it to work.',
  alternates: {
    types: {
      'application/rss+xml': `${SITE_URL}/rss.xml`,
    },
  },
  verification: {
    google: 'uKSOZZKDif-3svSxtPibw_otl90IZ__U4dDMe-L03IM',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-F9J729SEZS"
          strategy="afterInteractive"
        />
        {/* Google "Add to favorites" button library: https://developers.google.com/search/docs/appearance/favorites */}
        <Script
          src="https://news.google.com/swg/js/v1/publisher.js"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());

            gtag('config', 'G-F9J729SEZS');
          `}
        </Script>
      </head>
      <body className={`${inter.variable} antialiased min-h-screen flex flex-col font-sans text-charcoal bg-white`}>
        <AnalyticsTracker />
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <FavoriteButton />
        <Footer />
      </body>
    </html>
  );
}
