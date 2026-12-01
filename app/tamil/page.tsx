import type { Metadata } from 'next';
import { NewsroomHome } from '@/components/NewsroomHome';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  // No brand here: this is a child segment, so the root layout's title template appends it.
  title: 'தமிழ் செய்திகள் — சினிமா, அரசியல், விளையாட்டு & கேட்ஜெட்ஸ்',
  description:
    'Media For News தமிழ் பதிப்பு: தமிழ் சினிமா, அரசியல், விளையாட்டு, டிரெண்டிங் மற்றும் கேட்ஜெட்ஸ் செய்திகள் கலப்பற்ற தூய தமிழ் வடிவில்.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/tamil`,
    languages: {
      ta: `${SITE_CONFIG.url}/tamil`,
      en: SITE_CONFIG.url,
      'x-default': SITE_CONFIG.url,
    },
    types: {
      'application/rss+xml': `${SITE_CONFIG.url}/tamil/feed.xml`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ta_IN',
    url: `${SITE_CONFIG.url}/tamil`,
    title: `தமிழ் செய்திகள் | ${SITE_CONFIG.name}`,
    description: SITE_CONFIG.taglineTa,
  },
};

export default function TamilHomePage() {
  return <NewsroomHome lang="ta" />;
}
