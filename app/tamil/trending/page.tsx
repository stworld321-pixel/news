import type { Metadata } from 'next';
import { TrendingRadarView } from '@/components/TrendingRadarView';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'தமிழ் டிரெண்டிங் ரேடார்',
  description: 'தமிழ் சினிமா, அரசியல், விளையாட்டு மற்றும் தொழில்நுட்ப உலகின் நேரலை டிரெண்டிங் செய்திகள்.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/tamil/trending`,
    languages: {
      ta: `${SITE_CONFIG.url}/tamil/trending`,
      en: `${SITE_CONFIG.url}/trending`,
      'x-default': `${SITE_CONFIG.url}/trending`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ta_IN',
    url: `${SITE_CONFIG.url}/tamil/trending`,
    title: 'தமிழ் டிரெண்டிங் ரேடார் | Media For News',
    description: 'தமிழ் சினிமா, அரசியல், விளையாட்டு மற்றும் தொழில்நுட்ப உலகின் நேரலை டிரெண்டிங் செய்திகள்.',
  },
};

export default function TamilTrendingPage() {
  return <TrendingRadarView lang="ta" />;
}
