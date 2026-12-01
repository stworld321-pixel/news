import type { Metadata } from 'next';
import { CategoryArchiveView } from '@/components/CategoryArchiveView';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'English News Wire & Breaking Dispatches',
  description:
    'Real-time English breaking news across Entertainment, Politics, Sports, Trending, Gadgets, Business, and World desks.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/news`,
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}/news`,
    title: 'English News Wire & Breaking Dispatches | Media For News',
    description:
      'Real-time English breaking news across Entertainment, Politics, Sports, Trending, Gadgets, Business, and World desks.',
  },
};

export default function EnglishNewsIndexPage() {
  return (
    <CategoryArchiveView
      lang="en"
      badge="ENGLISH NEWS WIRE"
      title="Latest Breaking Dispatches"
      subtitle="Verified, fast-loading English reporting across Entertainment, Politics, Sports, Trending, Gadgets, Business, and World affairs."
      onlyKind="news"
    />
  );
}
