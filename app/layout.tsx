import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { MobileBottomDock } from '@/components/MobileBottomDock';
import { NewsroomProvider } from '@/components/NewsroomProvider';
import { ReadingProgressBar } from '@/components/ReadingProgressBar';
import { SearchModal } from '@/components/SearchModal';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { buildOrganizationAndWebsiteJsonLd } from '@/lib/seo';
import { getServerArticlesByLang } from '@/lib/server-articles';
import { SITE_CONFIG } from '@/lib/site-config';
import './globals.css';

export const dynamic = 'force-dynamic';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: SITE_CONFIG.themeColor,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | Entertainment, Politics, Sports, Trending & Gadgets`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    'Media For News delivers breaking coverage across Entertainment, Politics, Sports, Trending, Gadgets, Business, and World news with strictly separated English and Tamil editions engineered for Google News, AEO, and GEO.',
  keywords: [
    'Media For News',
    'Entertainment News',
    'Politics News',
    'Sports News',
    'Trending News',
    'Gadgets Review',
    'Tamil News',
    'Google News',
  ],
  authors: [{ name: 'Media For News Editorial Desk' }],
  creator: SITE_CONFIG.name,
  publisher: `${SITE_CONFIG.name} Media Group`,
  applicationName: SITE_CONFIG.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_CONFIG.url,
    languages: {
      en: SITE_CONFIG.url,
      ta: `${SITE_CONFIG.url}/tamil`,
      'x-default': SITE_CONFIG.url,
    },
    types: {
      'application/rss+xml': `${SITE_CONFIG.url}/feed.xml`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Breaking Entertainment, Politics, Sports, Trending & Gadgets`,
    description: SITE_CONFIG.taglineEn,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Media For News Masthead',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: SITE_CONFIG.twitterHandle,
    creator: SITE_CONFIG.twitterHandle,
    title: `${SITE_CONFIG.name} | Breaking Global & Tamil News`,
    description: SITE_CONFIG.taglineEn,
  },
  manifest: '/site.webmanifest',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerLang = (await headers()).get('x-mfn-lang');
  const htmlLang = headerLang === 'ta' ? 'ta-IN' : 'en-IN';
  const orgJsonLd = buildOrganizationAndWebsiteJsonLd();
  const initialEnglishArticles = getServerArticlesByLang('en');
  const initialTamilArticles = getServerArticlesByLang('ta');

  return (
    <html lang={htmlLang} className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400..800;1,6..72,400..800&family=Noto+Sans+Tamil:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900 dark:bg-[#070A10] dark:text-slate-100 relative pb-20 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <NewsroomProvider
          initialEnglishArticles={initialEnglishArticles}
          initialTamilArticles={initialTamilArticles}
        >
          <ReadingProgressBar />
          <SiteHeader />
          {children}
          <SiteFooter />
          <SearchModal />
          <MobileBottomDock />
        </NewsroomProvider>
      </body>
    </html>
  );
}
