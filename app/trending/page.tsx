import type { Metadata } from 'next';
import { TrendingRadarView } from '@/components/TrendingRadarView';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Trending Radar Console | Live News Velocity Tracker',
  description:
    'Live tracker following viral entertainment, breaking politics, sports surges, and next-gen gadget launches.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/trending`,
    languages: {
      en: `${SITE_CONFIG.url}/trending`,
      ta: `${SITE_CONFIG.url}/tamil/trending`,
      'x-default': `${SITE_CONFIG.url}/trending`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}/trending`,
    title: 'Trending Radar | Live News Velocity Tracker | Media For News',
    description:
      'Live tracker following viral entertainment, breaking politics, sports surges, and next-gen gadget launches.',
  },
};

export default function EnglishTrendingPage() {
  return <TrendingRadarView lang="en" />;
}
