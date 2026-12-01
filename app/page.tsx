import type { Metadata } from 'next';
import { NewsroomHome } from '@/components/NewsroomHome';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | Entertainment, Politics, Sports, Trending & Gadgets`,
  description:
    'Breaking English news across Entertainment, Politics, Sports, Trending, Gadgets, Business, and World desks—built for Google News, AEO, and GEO.',
  alternates: {
    canonical: SITE_CONFIG.url,
    languages: {
      en: SITE_CONFIG.url,
      ta: `${SITE_CONFIG.url}/tamil`,
      'x-default': SITE_CONFIG.url,
    },
  },
};

export default function HomePage() {
  return <NewsroomHome lang="en" />;
}
